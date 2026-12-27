/** The three-dimensional world, one frame at a time. The class World keeps the state; its methods live in world/, by
 * subject. */
import { compose } from '../compose.js';
import { Frontier } from '../craft/swarm.js';
import { project, TAU } from '../renderer/math.js';
import { sphereMesh } from '../renderer/meshes.js';
import { ZoneFactory } from '../worlds/zone-factory.js';
import { bendDirection } from './bend.js';
import { starGain, backgroundStars, random } from './data.js';
import { MIN_STARS } from './systems.js';
import { cameraMethods } from './world/camera.js';
import { EDGES, FLIGHT_REACH, RESEARCH, SESSION } from './world/constants.js';
import { drawSurfaceMethods } from './world/draw-surface.js';
import { explorerMethods } from './world/explorer.js';
import { followMethods } from './world/follow.js';
import { groundMethods } from './world/ground.js';
import { marksMethods } from './world/marks.js';
import { annulus, box, merge, tube, weatherFlake, weatherStreak, xyToObj } from './world/meshes.js';
import { orbitMethods } from './world/orbit.js';
import { pagesMethods } from './world/pages.js';
import { pickMethods } from './world/pick.js';
import { portsMethods } from './world/ports.js';
import { raidMethods } from './world/raid.js';
import { serviceMethods } from './world/service.js';
import { stationsMethods } from './world/stations.js';
import { surfaceMethods } from './world/surface.js';
import { systemMethods } from './world/system.js';
import { threatsMethods } from './world/threats.js';
import { viewerMethods } from './world/viewer.js';
import { weatherMethods } from './world/weather.js';
import { zoneMethods } from './world/zone.js';

export class World {
    constructor(gpu, textures, biomes) {
        this.R = gpu;
        this.textures = textures;
        this.biomes = biomes;
        this.biome = null;
        this.cameraScene = null;
        gpu.makeStars(backgroundStars(), true);
        this.systems = [];
        this.craft = { system: -1, list: [], models: [], instances: new Set() };
        this.cameraSpace = 'other';
        this.cameraSystem = 7;
        this.projections = [];
        this.eye = [0, 23, 54];
        this.target = [0, 0, 0];
        this.fov = 0.84;
        this.vp = null;
        this.activateBiome(7);
        // A raindrop streak and a flake of the weather (1.79.0): a thin box 0.6 units long and an octahedron.
        gpu.makeMesh('weather-streak', weatherStreak());
        gpu.makeMesh('weather-flake', weatherFlake());
        for (const [id, m] of [
            ['sphere', sphereMesh(48, 32)],
            ['lowSphere', sphereMesh(14, 10)],
            ['fineSphere', sphereMesh(144, 96)],
            ['box', box()],
            ['ring', annulus()],
            ['planet-rings', annulus(1.3, 2.35, true)]
        ])
            gpu.makeMesh(id, m);
        const r = random(123);
        this.debris = Array.from({ length: 180 }, () => {
            const a = r() * TAU,
                d = 6.4 + r() * 1.5;
            return {
                pos: [Math.cos(a) * d, (r() - 0.5) * 0.16 + Math.sin(a) * 0.55, Math.sin(a) * d],
                size: 0.018 + r() * 0.075,
                spin: r() * TAU
            };
        });
        EDGES.forEach(([i, j], k) => gpu.makeMesh('research-edge-' + k, tube(RESEARCH[i].pos, RESEARCH[j].pos, 0.032)));
        gpu.makeMesh('research-links', merge(EDGES.map(([i, j]) => tube(RESEARCH[i].pos, RESEARCH[j].pos, 0.022))));
        this.patches = Array.from({ length: 180 }, (_, i) => {
            const y = 1 - (2 * (i + 0.5)) / 180,
                a = i * Math.PI * (3 - Math.sqrt(5)),
                rr = Math.sqrt(1 - y * y);
            return [Math.cos(a) * rr, y, Math.sin(a) * rr];
        });
    }
    /** One frame of the scene, from the state `s` of the page and the catalogue of the units. */
    draw(scene, s, catalogue) {
        this.prepare(scene, s);
        this.drawBackdrop(scene, s);
        if (scene === 'galaxy') this.drawGalaxy(s);
        else if (scene === 'system' || scene === 'orbit') {
            this.drawSystem(s);
            if (scene === 'orbit' && s.hangar) this.drawHangar(s.hangar.pick);
        } else if (scene === 'craft') this.drawViewer(s);
        else if (scene === 'surface') this.drawSurface(s, catalogue);
        else if (scene === 'research') this.drawResearch(s);
        else if (scene === 'lab' && s.lab === 'daisyworld') this.drawDaisyworld(s);
        else this.drawEarth(s);
    }

    /** What goes on before drawing: the front, the workers, the open planet and the camera. */
    prepare(scene, s) {
        const inSpace = scene === 'system' || scene === 'orbit';
        // The front of the Sciame della Frontiera runs in every scene; the open system fights its incursions.
        this.frontier ??= new Frontier(SESSION, s.time);
        this.frontier.update(s.time, inSpace && !this.travelling ? (this.craft?.system ?? null) : null);
        // The worker of the zone (1.81.0) gets its next jobs; in the orbit of a planet it prepares the surface.
        this.zones ??= new ZoneFactory();
        if (scene === 'orbit') this.prefetchPlanet(s.selected);
        this.zones.pump();
        if (inSpace) this.orbitTick(6, scene === 'orbit' ? s.selected : -1);
        if (scene === 'surface') this.activatePlanet(s.selected, s.region);
        else this.activateBiome(s.selected);
        this.camera(scene, s);
        this.R.time = s.time;
        this.projections = [];
        const planet = scene === 'surface' && this.surface.genome;
        // Day and night on the landing site and the step of the ecosystem (1.65.0).
        if (planet && this.day) this.skyNow(s);
        else this.sunNow = null;
        // The weather of the zone (1.79.0) dims the light and the sky and thickens the fog.
        this.weatherNow = planet && this.sunNow ? this.weatherTick(s) : null;
    }

    /** The sky, the fog and the stars behind everything else. */
    drawBackdrop(scene, s) {
        const R = this.R,
            sun = this.sunNow,
            surface = scene === 'surface',
            planet = surface && this.surface.genome,
            cosmic = ['galaxy', 'system', 'orbit'].includes(scene);
        R.fogColor = sun ? sun.fog : planet ? this.surface.fog.color : this.surface.fog.color.map(x => x * 0.58);
        R.fogDensity = surface ? Math.max(this.surface.fog.density, this.weatherNow?.fog || 0) : 0;
        R.mist = false;
        // In flight (1.96.0) the air thins with the height of the ship and the haze moves out to the edge of the ground.
        const flying = surface && !!s.flight;
        R.haze = flying ? [FLIGHT_REACH * 0.55, FLIGHT_REACH * 1.05] : null;
        if (flying) R.fogDensity /= 1 + Math.max(0, s.flight.over || 0) / 150;
        // Inside a system the nebulae are dimmed, so the planets keep their contrast.
        const exposure = scene === 'system' ? 0.42 : scene === 'orbit' ? 0.55 : cosmic ? 0.72 : 1;
        this.exposure =
            s.paused || this.exposure === undefined ? exposure : this.exposure + (exposure - this.exposure) * 0.08;
        R.drawEnvironment(
            surface ? 2 : cosmic ? 1 : 0,
            cosmic ? this.galaxyEye : this.eyeR || this.eye,
            cosmic ? this.galaxyTarget : this.targetR || this.target,
            this.fov,
            bendDirection(surface ? this.bend : null, sun ? sun.dir : this.surface.light.direction),
            R.fogColor,
            this.exposure,
            planet ? sun?.sky || this.surface.sky : null,
            this.lens
        );
        if (cosmic) {
            if (R.starCount < MIN_STARS) throw Error('Rendering interrotto: meno di un milione di stelle');
            const distance = Math.hypot(...this.galaxyEye.map((v, i) => v - this.galaxyTarget[i]));
            R.drawStars(this.galaxyVP, R.starCount, 0, false, starGain(distance, R.h, R.sceneHeight / R.h));
        } else if (!surface) R.drawStars(this.vp, 6000, 0, true);
    }

    /** The galaxy: its stars are the backdrop, here come the points of the systems, or the system being entered. */
    drawGalaxy(s) {
        if (this.travelling) {
            this.drawSystem(s);
            return;
        }
        for (const system of this.systems)
            this.projections.push({
                type: 'system',
                index: system.id,
                ...xyToObj(project(system.position, this.vp, this.R.w, this.R.h)),
                r: 14,
                starIndex: system.starIndex
            });
    }
}

compose(
    World,
    followMethods,
    cameraMethods,
    surfaceMethods,
    zoneMethods,
    groundMethods,
    weatherMethods,
    orbitMethods,
    systemMethods,
    portsMethods,
    stationsMethods,
    threatsMethods,
    raidMethods,
    serviceMethods,
    viewerMethods,
    explorerMethods,
    pickMethods,
    drawSurfaceMethods,
    marksMethods,
    pagesMethods
);
