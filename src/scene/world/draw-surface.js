/** The surface of a planet as it is drawn: ground, sea, living things, buildings, explorer and sky. Each method draws
 * one layer; drawSurface() calls them in the order the translucent parts need. */
import { lookAt, mul, transform } from '../../renderer/math.js';
import { CHUNK } from '../../worlds/biomes/rocks.js';
import { SCAN_RANGE } from '../../worlds/compass.js';
import { gaitHeading } from '../../worlds/ecosystem.js';
import { roverMatrix } from '../../worlds/explorer.js';
import { seaRing } from '../../worlds/geometry.js';
import { pilotWorld } from '../../worlds/pilots.js';
import { bendDirection } from '../bend.js';
import {
    EXPLORER_TINT,
    finestFor,
    FLIGHT_REACH,
    GROUND_EAGER,
    GROUND_MS,
    HORIZON,
    IDENTITY,
    TINTS
} from './constants.js';
import { basisMatrix, normal, xyToObj } from './meshes.js';

export const drawSurfaceMethods = {
    drawSurface(s, data) {
        const flying = !!s.flight,
            // In flight (1.96.0) the ground follows the point under the ship, otherwise the point the camera looks at.
            focus = flying && s.flight.focus ? [s.flight.focus[0], 0, s.flight.focus[1]] : this.target || [2, 0, 2];
        this.followGround(s, flying, focus);
        const view = this.surfaceView(s, data, flying, focus);
        this.drawGround(view);
        this.drawLife(view);
        this.drawZone(view);
        this.drawExplorer(s, view);
        this.drawLander(s, view.light, view.lightColor);
        this.drawGeysers(view);
        this.drawMeteors(s);
        this.drawAurora(s);
        this.drawRocks(view);
        this.drawMoons(view);
        this.drawPhenomenon(s, view);
        this.drawSurfaceStations(s, view);
        if (s.explore) this.drawMarks(s, view);
        // Signals of the teaching modules (1.91.0, src/moduli/segnali.js): a golden column of light over each place
        // with modules still to read, a pale and lower one where all are read, sparks rising along the golden ones;
        // three draw calls for the whole zone, at the stations and in the exploration.
        this.drawSignals(s);
        // In flight (1.97.0) a column of light over each site and rare place of the region (src/app/flight/regions.js).
        if (s.flight && s.flightBeacons) this.drawBeacons(s.flightBeacons);
        // Rain, snow, dust or ash around the eye (1.79.0), after everything else, since they are translucent.
        this.drawWeather(view.light);
    },

    /** Moves the grids of the ground, the stones and the detailed models to the point looked at. While the camera flies
     * across the zone (a quick travel) the ground waits: it moves again once that point shifts by less than 8 units a
     * frame, so a flight never rebuilds every grid each frame. The higher the ship, the coarser its finest grid
     * (src/worlds/clipmap.js, setFinest). */
    followGround(s, flying, focus) {
        const R = this.R,
            S0 = this.surface,
            last = this.groundFocus,
            jump = last && !flying ? Math.hypot(focus[0] - last[0], focus[2] - last[1]) : 0;
        this.groundFocus = [focus[0], focus[2]];
        if (this.ground) {
            this.ground.full = flying || this.ground.full;
            for (const k of this.ground.setFinest(flying ? finestFor(s.flight.over) : 0))
                R.makeMesh('planet-ground-' + k, this.ground.levels[k].mesh);
        }
        if (this.ground && jump < 8)
            for (const k of this.ground.update(focus[0], focus[2], GROUND_EAGER))
                R.makeMesh('planet-ground-' + k, this.ground.levels[k].mesh);
        this.fillGround(GROUND_MS);
        const rk = Math.floor(focus[0] / CHUNK) + ',' + Math.floor(focus[2] / CHUNK);
        if (S0.field && jump < 8 && rk !== this.rockKey && R.makeInstances && !(flying && s.flight.over > 150)) {
            this.rockKey = rk;
            this.zoneChunks(focus);
        }
        if (this.features?.length && jump < 8) this.zoneModels(focus);
    },

    /** What the layers share in a frame: the light, its shadows, the near sea and the phenomenon of the planet. The
     * shadows of the two finest grids cover a square of 120 units; the sea moves by whole steps of its waves. */
    surfaceView(s, data, flying, focus) {
        const R = this.R,
            S0 = this.surface,
            sun = this.sunNow,
            ortho = new Float32Array([1 / 60, 0, 0, 0, 0, 1 / 60, 0, 0, 0, 0, -2 / 180, 0, 0, 0, -1, 1]);
        const sc = [Math.round(focus[0] / 8) * 8, Math.round(focus[2] / 8) * 8],
            cy = S0.heightAt ? S0.heightAt(sc[0], sc[1]) : 0,
            sea = [Math.round(focus[0] / 320) * 320, Math.round(focus[2] / 320) * 320],
            seaM = transform(sea[0], 0, sea[1]);
        const light = sun ? sun.light : S0.light.direction,
            lightColor = sun ? sun.color : S0.light.color,
            lightVP = mul(
                ortho,
                lookAt([sc[0] + light[0] * 90, cy + light[1] * 90, sc[1] + light[2] * 90], [sc[0], cy, sc[1]])
            );
        R.renderShadow(
            this.biome + ':' + sc.join(','),
            [0, 1].filter(k => !this.ground || this.ground.drawn().includes(k)).map(k => 'planet-ground-' + k),
            lightVP
        );
        // Prototype worlds draw their phenomenon on top of the generated surface (src/worlds/pilots.js).
        const unit = data?.modules?.[s.selected]?.id,
            world = unit && s.worldState ? pilotWorld(unit) : null;
        return { S0, light, lightColor, flying, focus, sea, seaM, unit, world };
    },

    drawGround({ S0, light, lightColor, flying, focus, sea, seaM, world }) {
        const R = this.R;
        for (const k of this.ground ? this.ground.drawn() : [])
            R.drawMesh('planet-ground-' + k, this.vp, IDENTITY, { eye: this.eye, light, lightColor, material: 10 });
        if (S0.seaY !== null && !world?.hidesWater)
            R.drawMesh('planet-sea', this.vp, seaM, {
                eye: this.eye,
                light,
                lightColor,
                material: 18,
                tint: [...S0.water.map(v => Math.min(1, v * 1.6)), 1],
                motion: [S0.seaY, 0.12, sea[0], sea[1]],
                opacity: 0.96,
                depthBias: 8
            });
        if (S0.seaY !== null && S0.field && !world?.hidesWater)
            R.drawMesh('planet-sea-far', this.vp, seaM, {
                eye: this.eye,
                light,
                lightColor,
                material: 18,
                tint: [...S0.water.map(v => Math.min(1, v * 1.6)), 1],
                motion: [S0.seaY, 0.12, sea[0], sea[1]],
                opacity: 0.96,
                depthBias: 8
            });
        // The sea out to the edge of the ground in flight (1.96.0), centred on the ship by steps of 512 units.
        if (flying && S0.seaY !== null && S0.field && !world?.hidesWater) {
            if (!R.meshes.has('planet-sea-sky'))
                R.makeMesh('planet-sea-sky', seaRing(FLIGHT_REACH + 1024, HORIZON - 600, 256));
            const q = [Math.round(focus[0] / 512) * 512, Math.round(focus[2] / 512) * 512];
            R.drawMesh('planet-sea-sky', this.vp, transform(q[0], -0.3, q[1]), {
                eye: this.eye,
                light,
                lightColor,
                material: 18,
                tint: [...S0.water.map(v => Math.min(1, v * 1.6)), 1],
                motion: [S0.seaY, 0, q[0], q[1]],
                opacity: 0.96,
                depthBias: 8
            });
        }
    },

    drawLife({ light, lightColor }) {
        const R = this.R;
        // Species in two levels of detail (1.63.0); lower graphics settings draw a share of the individuals.
        this.lifeSplit();
        for (const L of this.groups || [])
            for (const l of [0, 1])
                if (L.drawn[l])
                    R.drawMesh(L.meshes[l], this.vp, IDENTITY, {
                        eye: this.eye,
                        light,
                        lightColor,
                        material: 10,
                        instances: L.sets[l],
                        instanceMode: L.mode,
                        motion: L.motion,
                        pbr: L.pbr
                    });
    },

    drawZone({ S0, light, lightColor }) {
        const R = this.R;
        // Sites and rare places of the zone (1.73.0, 1.74.0): one mesh a quarter for the light models, one draw call
        // for each detailed model near the camera.
        this.zoneSplit();
        this.farTiles?.forEach((on, t) => {
            if (on) R.drawMesh('zone-far-' + t, this.vp, IDENTITY, { eye: this.eye, light, lightColor, material: 10 });
        });
        for (const j of this.nearOn || []) {
            const o = this.features[j].o;
            R.drawMesh('zone-near-' + j, this.vp, transform(o.x, o.y, o.z), {
                eye: this.eye,
                light,
                lightColor,
                material: 10
            });
        }
        // Streets and paths of the settlements (1.64.0).
        if (S0.settlements && this.groups)
            R.drawMesh('planet-streets', this.vp, IDENTITY, {
                eye: this.eye,
                light,
                lightColor,
                material: 10,
                pbr: [0, 0.92, 0, 0]
            });
        if (S0.settlements && this.groups && R.meshes.has('planet-works'))
            R.drawMesh('planet-works', this.vp, IDENTITY, { eye: this.eye, light, lightColor, material: 10 });
    },

    drawExplorer(s, { S0, light, lightColor }) {
        const R = this.R;
        // The explorer on foot (mode 8 with the biped flag) and its rover, parked or driven (1.68.0).
        const A = s.avatar && (s.explore || s.exploreBlend > 0) ? s.avatar : null;
        if (A && R.instanceSets?.has('explorer')) {
            // The flames of the jetpack while it burns (1.76.0), flickering in length.
            if (A.boosting && A.mode !== 'rover' && !A.aboard && R.meshes.has('jet-flame')) {
                const c = Math.cos(A.h),
                    sn = Math.sin(A.h),
                    k = 0.85 + 0.15 * Math.sin(s.time * 53) + 0.1 * Math.sin(s.time * 31),
                    m = new Float32Array([c, 0, -sn, 0, 0, k, 0, 0, sn, 0, c, 0, A.x, A.y + this.jetAt[1], A.z, 1]);
                R.drawMesh('jet-flame', this.vp, m, { eye: this.eye, light, lightColor, material: 10 });
                R.drawMesh('jet-plume', this.vp, m, { eye: this.eye, material: 17, blend: true, opacity: 0.85 });
            }
            if (A.mode !== 'rover' && !A.aboard) {
                this.explorerData.set([A.x, A.y, A.z, 1, ...EXPLORER_TINT, gaitHeading(A.h, A.gait)]);
                R.updateInstances('explorer', this.explorerData);
                R.drawMesh('explorer-mesh', this.vp, IDENTITY, {
                    eye: this.eye,
                    light,
                    lightColor,
                    material: 10,
                    instances: 'explorer',
                    instanceMode: 8,
                    motion: [0, 1, 0, this.explorerFigure.legs],
                    pbr: [0, 0.75, 0, 0]
                });
            }
            const v = A.rover;
            if (v && R.meshes.has('planet-rover'))
                R.drawMesh(
                    'planet-rover',
                    this.vp,
                    roverMatrix(v.x, v.y ?? S0.heightAt(v.x, v.z), v.z, v.h, v.pitch || 0, v.roll || 0),
                    { eye: this.eye, light, lightColor, material: 10 }
                );
            if (s.scanTarget) {
                const c = s.scanTarget;
                R.drawMesh('ring', this.vp, transform(c[0], c[1] + 0.3, c[2], 1.6 + 0.5 * Math.sin(s.time * 4)), {
                    eye: this.eye,
                    tint: [0.55, 0.95, 1, 1],
                    emission: 0.8,
                    opacity: 0.7
                });
            }
            // The impulse of the scanner (1.74.0): two rings spread from the explorer to SCAN_RANGE in 1.8 s.
            if (s.scanPulse) {
                const p = s.scanPulse,
                    t = (Date.now() - p.t) / 1800;
                if (t < 1)
                    for (const lag of [0, 0.07])
                        R.drawMesh(
                            'ring',
                            this.vp,
                            transform(p.x, p.y + 0.6, p.z, 6 + Math.max(0, t - lag) * (p.r || SCAN_RANGE)),
                            { eye: this.eye, tint: [0.55, 0.95, 1, 1], emission: 0.9, opacity: 0.65 * (1 - t) }
                        );
            }
        }
    },

    drawGeysers({ light }) {
        const R = this.R;
        if (R.instanceSets?.has('planet-geyser'))
            R.drawMesh('lowSphere', this.vp, IDENTITY, {
                eye: this.eye,
                light,
                material: 19,
                instances: 'planet-geyser',
                instanceMode: 2,
                motion: [0.16, 10, 0.7, 0],
                opacity: 0.32
            });
    },

    drawMeteors(s) {
        const R = this.R;
        // Shooting stars (1.60.0) on worlds with an atmosphere: a sporadic one every 7 s, one every 0.8 s while
        // the planet crosses the stream of a comet, radiating from one point of the sky.
        for (const m of this.meteors(s))
            R.drawMesh('comet-ion', this.vp, basisMatrix(m.head, m.back, [0, 1, 0], m.length), {
                eye: this.eye,
                material: 14,
                tint: [1, 1, 0.92, 1],
                opacity: m.opacity
            });
    },

    drawAurora(s) {
        const R = this.R;
        // Aurora in sky coordinates around the eye, swaying slowly; drawn after the ground, so the relief hides it.
        if (this.aurora) {
            const m = transform(...this.eye, 1, Math.sin(s.time * 0.05) * 0.03);
            R.drawMesh('planet-aurora', this.vp, m, {
                eye: this.eye,
                material: 16,
                tint: [0.35, 1, 0.62, 1],
                opacity: 0.4
            });
            const m2 = transform(this.eye[0], this.eye[1] + 18, this.eye[2], 1.04, Math.sin(s.time * 0.05 + 1) * 0.03);
            R.drawMesh('planet-aurora', this.vp, m2, {
                eye: this.eye,
                material: 16,
                tint: [1, 0.35, 0.5, 1],
                opacity: 0.18
            });
        }
    },

    drawRocks({ light, lightColor }) {
        const R = this.R;
        if (R.instanceSets?.has('planet-rocks'))
            R.drawMesh('world-rock', this.vp, IDENTITY, {
                eye: this.eye,
                light,
                lightColor,
                material: 10,
                instances: 'planet-rocks',
                instanceMode: 1,
                pbr: [0, 0.9, 0, 1]
            });
        ['world-rock', 'world-slab', 'world-spire'].forEach((mesh, k) => {
            if (R.instanceSets?.get('biome-rocks-' + k)?.n)
                R.drawMesh(mesh, this.vp, IDENTITY, {
                    eye: this.eye,
                    light,
                    lightColor,
                    material: 10,
                    instances: 'biome-rocks-' + k,
                    instanceMode: 1,
                    pbr: [0, 0.9, 0, 1]
                });
        });
    },

    drawMoons({ S0, light, flying }) {
        const R = this.R;
        // Moons above the horizon, right of the default view, where the sky is clear of the title.
        // Moons beyond the horizon (1.62.0), with the same apparent size as before at 320 units.
        // In flight (1.96.0) the moons keep their direction from the eye, as the sky does, drawn upright with it.
        for (const m of S0.moons) {
            const az = Math.atan2(-Math.cos(0.6), -Math.sin(0.6)) + m.azimuth,
                d = S0.field ? 3200 : 320,
                pos = [Math.cos(az) * d, Math.tan(m.elevation * 0.7) * d + 6, Math.sin(az) * d];
            if (flying) {
                const u = bendDirection(this.bend, normal(pos)),
                    pr = this.eyeR.map((v, i) => v + u[i] * d),
                    back = u.map(v => -v),
                    moonLight = normal(bendDirection(this.bend, light).map((v, i) => v + back[i] * 0.7));
                R.drawMesh('sphere', this.vp, transform(...pr, (m.size * d) / 320), {
                    eye: this.eyeR,
                    light: moonLight,
                    material: 12,
                    texture: this.textures.moon,
                    bend: false
                });
                continue;
            }
            const back = normal(this.eye.map((v, i) => v - pos[i])),
                moonLight = normal(light.map((v, i) => v + back[i] * 0.7));
            R.drawMesh('sphere', this.vp, transform(...pos, (m.size * d) / 320), {
                eye: this.eye,
                light: moonLight,
                material: 12,
                texture: this.textures.moon
            });
        }
    },

    drawPhenomenon(s, { S0, light, lightColor, unit, world }) {
        const R = this.R;
        if (world) {
            if (this.builtWorld !== unit) {
                world.build(R, S0);
                this.builtWorld = unit;
            }
            world.update(R, s.worldState);
            world.draw(
                R,
                { vp: this.vp, eye: this.eye, target: this.target, light, sun: light, lightColor, identity: IDENTITY },
                s.worldState,
                this.textures
            );
            this.worldLabels = world.labels
                ? world.labels(s.worldState).map(l => ({ ...l, screen: this.proj(l.position) }))
                : [];
        } else this.worldLabels = [];
    },

    drawSurfaceStations(s, { S0, light, lightColor }) {
        const R = this.R;
        for (const station of S0.stations) {
            const p = station.position,
                label = station.labelPosition,
                selected = station.index === s.station;
            R.drawMesh('planet-station', this.vp, transform(p[0], p[1], p[2], 0.68, 0.4 * station.index), {
                eye: this.eye,
                light,
                lightColor,
                material: 10,
                pbr: [0.1, 0.5, 0.05, 4]
            });
            if (selected)
                R.drawMesh('ring', this.vp, transform(p[0], p[1] + 0.35, p[2], station.radius * 1.08), {
                    eye: this.eye,
                    tint: TINTS[station.index],
                    emission: 0.7,
                    opacity: 0.7
                });
            if (!s.explore)
                this.projections.push({
                    type: 'station',
                    index: station.index,
                    ...xyToObj(this.proj(label)),
                    r: 28,
                    position: p,
                    worldRadius: station.radius
                });
        }
    }
};
