/** The surface of a planet: its zone, the wild regions and the ground around the explorer. */
import { archMesh } from '../../worlds/architecture.js';
import { archPalette, typologyOf } from '../../worlds/architecture/spec.js';
import { roverMesh, worksMesh } from '../../worlds/architecture/works.js';
import { bodyMesh } from '../../worlds/bodyplan.js';
import { buildingMesh } from '../../worlds/buildings.js';
import { GroundClipmap, LEVELS as GROUND_LEVELS } from '../../worlds/clipmap.js';
import { dayOf, ecosystem } from '../../worlds/ecosystem.js';
import { curtain, rock, seaPlane, seaRing, slab, spire, station as stationMesh, tuft } from '../../worlds/geometry.js';
import { adoptZone, currentShip, landerMeshes, padMesh, prepareZone } from '../../worlds/lander.js';
import { colonistMesh, colonistSpec, GEAR, nativeLegs, nativeMesh } from '../../worlds/people.js';
import { WALK } from '../../worlds/settlements.js';
import { GRID, planetGenomes, planetSurface, regionSurface, surfaceScatter } from '../../worlds/surface.js';
import { assemblages } from '../../worlds/zone-life.js';
import { planetProfile } from '../assets.js';
import { random } from '../data.js';
import {
    FOLK_FAR,
    FOLK_NEAR,
    GROUND_EAGER,
    HORIZON,
    LEGS,
    LIFE,
    LIFE_FAR,
    LIFE_NEAR,
    TOWN_FAR,
    TOWN_NEAR,
    WALK_SPEED
} from './constants.js';
import { jetMeshes, MESHES, packItems, streetMesh, walkHeading } from './meshes.js';

export const surfaceMethods = {
    activateBiome(index) {
        const key = planetProfile(index).biome;
        if (this.biome === key) return;
        this.biome = key;
        this.surface = this.biomes[key];
        this.terrain = { height: new Map(this.surface.grid.cells.map((p, i) => [String(i), p])) };
        this.towers = this.surface.stations.map(s => s.position);
        this.trees = Array.from({ length: this.surface.vegetationCount });
    },

    /** Asks the worker of the zone (1.81.0, src/worlds/zone-factory.js) for the surface of planet `index` while its
     * orbit is on screen, unless it is the surface already uploaded. */
    prefetchPlanet(index) {
        if (Number.isInteger(index) && planetGenomes()[index] && this.uploadedPlanet !== 'planet-' + index)
            this.zones?.wantSurface(index, GROUND_EAGER);
    },

    /** Landing surface generated from the planet's identity card; meshes are uploaded once per planet. Since 1.81.0
     * the surface, the first grids of the ground and the meshes of the landing may come made by the worker of the
     * zone (prefetchPlanet): the same data, without the wait of the main thread. */
    activatePlanet(index, region = null) {
        // A wild region of the planet in the flight of the ship (1.96.0, src/worlds/globe.js).
        if (region && region !== 'base') {
            this.activateRegion(index, region);
            return;
        }
        this.planetCache ||= new Map();
        let s = this.planetCache.get(index);
        const ready = this.uploadedPlanet !== 'planet-' + index ? this.zones?.takeSurface(index) : null;
        if (!s) {
            s = ready ? adoptZone(planetSurface(index, GRID, ready.pre), ready.zone) : planetSurface(index);
            this.planetCache.set(index, s);
            if (this.planetCache.size > 3) this.planetCache.delete(this.planetCache.keys().next().value);
        }
        this.surface = s;
        this.biome = s.key;
        if (this.uploadedPlanet !== s.key) {
            const R = this.R;
            this.zones?.forget(index);
            this.featureAsked = new Set();
            // Whether this landing found its surface made by the worker (read by the screenshots of the collaudo).
            this.madeAhead = !!ready;
            // Structures, wrecks and ruins (1.73.0) and rare places (1.74.0) of the zone, before the ground: the rare
            // places may shape it (craters, lava pits, hot springs, salt flats, dunes). Their models are built when
            // the camera comes near (zoneModels).
            // The pad of the base (1.75.0) is levelled after them, clear of both (src/worlds/lander.js).
            prepareZone(s);
            (this.featureNear || []).forEach((on, j) => {
                if (on) R.deleteMesh?.('zone-near-' + j);
            });
            // The minor places (1.78.0) follow, with the same two levels of detail.
            this.features = [
                ...s.sites.map((o, index) => ({ type: 'site', index, o })),
                ...s.rares.map((o, index) => ({ type: 'rare', index, o })),
                ...s.finds.map((o, index) => ({ type: 'find', index, o }))
            ];
            this.featureBuilt = this.features.map(() => 0);
            this.featureFar = [];
            this.featureNear = [];
            this.nearOn = new Set();
            this.farDirty = new Set();
            this.siteBlocks = [];
            for (const t of [0, 1, 2, 3]) R.deleteMesh?.('zone-far-' + t);
            this.farTiles = [0, 0, 0, 0];
            // The ground streamed around the camera (1.70.0, src/worlds/clipmap.js): six nested grids up to the
            // horizon, centred here on the view of the stations and moved with the camera at every frame.
            // Since 1.77.0 the three outer grids, beyond 256 units, are built in the next frames (GROUND_EAGER, GROUND_MS).
            for (let k = 0; k < GROUND_LEVELS; k++) R.deleteMesh?.('planet-ground-' + k);
            // Back over the base in flight (1.96.0) the ground comes prepared round the ship (prepareRegion).
            const back = this.prepared?.key === s.key ? this.prepared : null;
            this.prepared = null;
            this.ground = new GroundClipmap(s);
            for (const k of back?.ground
                ? this.ground.adopt(back.ground)
                : ready?.ground
                  ? this.ground.adopt(ready.ground)
                  : this.ground.update(2, 2, GROUND_EAGER))
                R.makeMesh('planet-ground-' + k, this.ground.levels[k].mesh);
            // Rocks (1.71.0), plants and animals (1.72.0) of the biomes around the camera, in chunks of 64 units, made
            // again when it changes chunk.
            this.rockChunks = new Map();
            this.rockKey = null;
            for (const k of [0, 1, 2]) R.deleteInstances?.('biome-rocks-' + k);
            if (!this.planetMeshes) {
                R.makeMesh('world-tuft', tuft());
                R.makeMesh('world-rock', rock());
                R.makeMesh('world-slab', slab());
                R.makeMesh('world-spire', spire());
                R.makeMesh('planet-station', stationMesh());
                R.makeMesh('planet-sea', seaPlane(900, 900, 180, 180));
                R.makeMesh('planet-sea-far', seaRing(HORIZON, 448));
                for (const [id, make] of Object.entries(MESHES)) R.makeMesh(id, make());
                this.planetMeshes = true;
            }
            // Species, rocks, geyser plume and aurora of this planet.
            const sc = surfaceScatter(s);
            // The endemic species of the biomes (1.72.0) follow those of the planet: they live only in the zone,
            // where zoneChunks places them with the other species of each biome.
            this.population = [
                ...sc.species,
                ...(s.endemics || []).map((sp, j) => ({
                    species: sp,
                    instances: [],
                    centre: null,
                    index: sc.species.length + j
                }))
            ];
            this.planetCounts = [sc.species.reduce((n, p) => n + p.instances.length, 0), sc.rocks.length];
            this.lifeAt = null;
            this.lifeSets = s.field?.biomes ? assemblages(s, this.population) : null;
            this.zoneAnimals = [];
            if (R.makeInstances) {
                for (const G of this.groups || [])
                    for (const l of [0, 1]) {
                        R.deleteInstances?.(G.sets[l]);
                        R.deleteMesh?.(G.meshes[l]);
                    }
                R.makeInstances('planet-rocks', 'world-rock', packItems(sc.rocks));
                // Groups drawn with instances in two levels of detail, each with two meshes and two instance sets
                // with room for all its items: the species, the buildings of each type, the inhabitants of each figure.
                // The meshes made by the worker of the zone (1.81.0, src/worlds/zone-jobs.js, landingMeshes) have the same names.
                const made = new Map(ready?.meshes || []),
                    groups = (this.groups = []),
                    group = (name, mesh, items, o) => {
                        const G = {
                            meshes: [0, 1].map(l => (o.meshIds ? o.meshIds[l] : `${name}-mesh-${l}`)),
                            sets: [0, 1].map(l => `${name}-${l}`),
                            all: packItems(items),
                            items,
                            n: items.length,
                            drawn: [0, 0],
                            ...o
                        };
                        // Back on the same planet (1.96.0) the meshes of its species and buildings are already there.
                        for (const l of [0, 1]) {
                            if (!(this.meshPlanet === s.index && R.meshes?.has(G.meshes[l])))
                                R.makeMesh(G.meshes[l], made.get(G.meshes[l]) || mesh(l));
                            if (items.length) R.makeInstances(G.sets[l], G.meshes[l], G.all);
                        }
                        groups.push(G);
                        return G;
                    };
                this.population.forEach((p, k) => {
                    const sp = p.species,
                        legs = LEGS[sp.form];
                    p.life = group(`life-${k}`, l => bodyMesh(sp.plan, l), p.instances, {
                        meshIds: [`life-mesh-${k}-0`, `life-mesh-${k}-1`],
                        mode: LIFE[sp.form][0],
                        motion: legs ? [...LIFE[sp.form][1].slice(0, 3), legs(sp.plan)] : LIFE[sp.form][1],
                        pbr: LIFE[sp.form][2],
                        near: LIFE_NEAR,
                        far: LIFE_FAR,
                        thin: true,
                        live: sp.kind === 'animal'
                    });
                });
                // Herds, packs, flocks and drifting colonies (1.65.0), and the day of the landing site.
                // The clock of the day starts at the landing on the planet; the regions of the same planet keep it (1.96.0).
                this.eco = ecosystem(s, sc.species);
                this.day = dayOf(s.genome, s.site, s.light.direction);
                if (this.dayPlanet !== s.index) {
                    this.landTime = null;
                    this.dayPlanet = s.index;
                }
                this.ecoTime = null;
                (s.settlements || []).forEach((t, a) => {
                    Object.entries(t.types).forEach(([type, spec], b) =>
                        group(
                            `town-${a}-${b}`,
                            l => (t.kind === 'colonia' ? archMesh(spec, l) : buildingMesh(spec, l)),
                            t.buildings
                                .filter(x => x.type === type)
                                .map(x => ({
                                    x: x.x,
                                    y: x.y,
                                    z: x.z,
                                    s: x.s,
                                    r: x.tint[0],
                                    g: x.tint[1],
                                    b: x.tint[2],
                                    h: x.h
                                })),
                            {
                                mode: 1,
                                motion: [0, 0, 0, 0],
                                pbr: [0.05, 0.8, 0, 4],
                                near: TOWN_NEAR,
                                far: TOWN_FAR,
                                thin: false
                            }
                        )
                    );
                    t.figures.forEach((f, b) =>
                        group(
                            `folk-${a}-${b}`,
                            l => (t.kind === 'colonia' ? colonistMesh(f, l) : nativeMesh(f, l)),
                            t.walkers
                                .filter(w => w.figure === b)
                                .map(w => ({
                                    x: w.x,
                                    y: w.y,
                                    z: w.z,
                                    s: w.s,
                                    r: w.tint[0],
                                    g: w.tint[1],
                                    b: w.tint[2],
                                    h: walkHeading(w.h, w.slope)
                                })),
                            {
                                mode: 7,
                                motion: [WALK_SPEED, WALK[t.kind], 0, t.kind === 'colonia' ? f.legs : nativeLegs(f)],
                                pbr: [0, 0.75, 0, 0],
                                near: FOLK_NEAR,
                                far: FOLK_FAR,
                                thin: true
                            }
                        )
                    );
                });
                // Streets in the material of each kind of colony (1.66.0): light rover tracks on the regolith of the
                // sealed outposts, packed soil with the colour of the biomass in the symbiotic settlements,
                // sintered regolith in the adapted towns; lamps and pipelines along them in one more mesh.
                const rock = s.genome.palette.rock,
                    pig = s.genome.palette.pigment,
                    colony = (s.settlements || []).find(t => t.kind === 'colonia'),
                    typ = colony?.typology;
                const road =
                    typ === 'sigillato'
                        ? rock.map(v => 0.35 + v * 0.25)
                        : typ === 'simbiotico'
                          ? rock.map((v, q) => (v * 0.7 + pig[q] * 0.3) * 0.5 + 0.08)
                          : rock.map(v => v * 0.45 + 0.12);
                R.makeMesh(
                    'planet-streets',
                    streetMesh(s.settlements || [], {
                        road: [...road, 1],
                        path: [...rock.map(v => v * 0.55 + 0.18), 1]
                    })
                );
                if (colony) R.makeMesh('planet-works', made.get('planet-works') || worksMesh(colony));
                // The explorer and its rover (1.68.0), in the style of the colony or of the colony the planet would have.
                const typ0 = typ || typologyOf(s.genome, s.species.length);
                this.explorerFigure = colonistSpec('zaino', GEAR[typ0], s.index % 4);
                this.explorerData = new Float32Array(8);
                const em = colonistMesh(this.explorerFigure, 0);
                R.makeMesh('explorer-mesh', em);
                R.makeInstances('explorer', 'explorer-mesh', this.explorerData);
                // The two nozzles of the jetpack (1.76.0) under the back of the pack, the rearmost part of the figure.
                const J = jetMeshes(em);
                R.makeMesh('jet-flame', J.flame);
                R.makeMesh('jet-plume', J.plume);
                this.jetAt = J.at;
                R.makeMesh('planet-rover', made.get('planet-rover') || roverMesh(archPalette(s.genome, typ0), typ0, 0));
                // The ship of the explorer and the pad of the base (1.75.0); the legs follow the ground of each landing.
                // The meshes of the ship of the hangar (1.99.0), made again when another ship is chosen.
                if (this.landerReady !== currentShip().key) {
                    const L = landerMeshes();
                    L.hulls.forEach((m, l) => R.makeMesh('lander-hull-' + l, m));
                    R.makeMesh('lander-ramp', L.ramp);
                    R.makeMesh('lander-plume', L.plume);
                    R.makeMesh('lander-flame', L.flame);
                    R.makeMesh('lander-exhaust', L.exhaust);
                    if (!this.landerReady) R.makeMesh('lander-pad', padMesh());
                    this.landerReady = L.key;
                }
                this.legKey = null;
                this.dustKey = null;
                R.deleteInstances?.('lander-dust');
                R.deleteInstances?.('planet-geyser');
                const geyser = s.places.find(p => p.event === 'eruzione di geyser');
                if (geyser) {
                    const r = random(s.index + 77),
                        q = geyser.position;
                    R.makeInstances(
                        'planet-geyser',
                        'lowSphere',
                        packItems(
                            Array.from({ length: 46 }, () => ({
                                x: q[0] + (r() - 0.5) * 1.2,
                                y: q[1] + 0.2,
                                z: q[2] + (r() - 0.5) * 1.2,
                                s: 0.7 + r() * 0.8,
                                r: 0.92,
                                g: 0.94,
                                b: 0.96,
                                h: r() * 6.283
                            }))
                        )
                    );
                }
            }
            if (s.genome.events.includes('aurora'))
                R.makeMesh(
                    'planet-aurora',
                    curtain(Math.atan2(-Math.cos(0.6), -Math.sin(0.6)) - 0.35, 1.5, s.index % 7)
                );
            this.aurora = s.genome.events.includes('aurora');
            this.uploadedPlanet = s.key;
            this.builtWorld = null;
            this.towers = s.stations.map(t => t.position);
            this.terrain = { height: new Map(s.grid.cells.map((p, i) => [String(i), p])) };
            this.meshPlanet = s.index;
            this.groundFocus = null;
        }
    },

    /** Prepares region `id` of planet `index` for the flight (1.96.0): its zone and every grid of its ground round the
     * point `focus` of its plane, from the grid `finest` out, by the worker of the zone when there is one, here
     * otherwise. True once ready: activatePlanet then takes it without waiting. */
    prepareRegion(index, id, focus, finest = 0) {
        const key = id === 'base' ? 'planet-' + index : 'planet-' + index + ':' + id;
        if (this.prepared?.key === key) return true;
        const Z = this.zones;
        if (Z?.worker) {
            if (this.regionJob?.key !== key) this.regionJob = { key, ask: Z.wantRegion(index, id, focus, finest) };
            const J = this.regionJob,
                r = J.ask ? Z.takeRegion(J.ask) : null;
            if (r) {
                this.prepared = { key, zone: r.zone, ground: r.ground };
                this.regionJob = null;
                return true;
            }
            if (J.ask && !Z.failedRegion(J.ask)) return false;
        }
        const s = this.regionSurfaceOf(index, id);
        prepareZone(s);
        const G = new GroundClipmap(s);
        G.full = true;
        G.finest = G.goal = finest;
        G.update(focus[0], focus[1]);
        this.prepared = { key, zone: null, ground: G.state() };
        this.regionJob = null;
        return true;
    },

    /** The surface of region `id` of planet `index`, made once and kept (three at most); the base from planetCache. */
    regionSurfaceOf(index, id) {
        if (id === 'base') {
            this.planetCache ||= new Map();
            let s = this.planetCache.get(index);
            if (!s) {
                s = planetSurface(index);
                this.planetCache.set(index, s);
            }
            return s;
        }
        const key = 'planet-' + index + ':' + id;
        this.regionCache ||= new Map();
        let s = this.regionCache.get(key);
        if (!s) {
            s = regionSurface(index, id);
            this.regionCache.set(key, s);
            if (this.regionCache.size > 3) this.regionCache.delete(this.regionCache.keys().next().value);
        }
        return s;
    },

    /** A wild region of the planet as the open surface (1.96.0): its ground, its sites, rare places and minor places, its
     * day and its rocks; its plants and animals come when the ship lands there (populateRegion). The meshes of the
     * planet made at the base stay. */
    activateRegion(index, id) {
        const s = this.regionSurfaceOf(index, id),
            P = this.prepared?.key === s.key ? this.prepared : null;
        if (!s.siteClear) {
            if (P?.zone) adoptZone(s, P.zone);
            else prepareZone(s);
        }
        this.surface = s;
        this.biome = s.key;
        if (this.uploadedPlanet === s.key) return;
        const R = this.R;
        this.prepared = null;
        this.featureAsked = new Set();
        this.madeAhead = false;
        (this.featureNear || []).forEach((on, j) => {
            if (on) R.deleteMesh?.('zone-near-' + j);
        });
        this.features = [
            ...s.sites.map((o, index) => ({ type: 'site', index, o })),
            ...s.rares.map((o, index) => ({ type: 'rare', index, o })),
            ...s.finds.map((o, index) => ({ type: 'find', index, o }))
        ];
        this.featureBuilt = this.features.map(() => 0);
        this.featureFar = [];
        this.featureNear = [];
        this.nearOn = new Set();
        this.farDirty = new Set();
        this.siteBlocks = [];
        for (const t of [0, 1, 2, 3]) R.deleteMesh?.('zone-far-' + t);
        this.farTiles = [0, 0, 0, 0];
        for (let k = 0; k < GROUND_LEVELS; k++) R.deleteMesh?.('planet-ground-' + k);
        this.ground = new GroundClipmap(s);
        this.ground.full = true;
        for (const k of P?.ground ? this.ground.adopt(P.ground) : this.ground.update(0, 0, GROUND_EAGER))
            R.makeMesh('planet-ground-' + k, this.ground.levels[k].mesh);
        this.rockChunks = new Map();
        this.rockKey = null;
        for (const k of [0, 1, 2]) R.deleteInstances?.('biome-rocks-' + k);
        // No plants, animals, buildings or inhabitants until the ship lands: the groups of the base are emptied.
        for (const G of this.groups || [])
            for (const l of [0, 1]) {
                R.deleteInstances?.(G.sets[l]);
                G.drawn[l] = 0;
            }
        this.groups = [];
        this.population = [];
        this.eco = null;
        this.lifeSets = null;
        this.zoneAnimals = [];
        this.planetCounts = [0, 0];
        this.lifeAt = null;
        this.populated = null;
        R.deleteInstances?.('planet-rocks');
        R.deleteInstances?.('planet-geyser');
        this.day = s.dayModel;
        if (this.dayPlanet !== index) {
            this.landTime = null;
            this.dayPlanet = index;
        }
        this.ecoTime = null;
        this.uploadedPlanet = s.key;
        this.builtWorld = null;
        this.towers = [];
        this.terrain = { height: new Map(s.grid.cells.map((p, i) => [String(i), p])) };
        this.groundFocus = null;
    },

    /** The plants and animals of the open wild region (1.96.0), once the ship has landed there: the species of the
     * planet placed round the middle of the region, the herds and flocks of the ecosystem and the life of the biomes. */
    populateRegion() {
        const s = this.surface,
            R = this.R;
        if (!s?.region || this.populated === s.key || !R.makeInstances) return;
        const sc = surfaceScatter(s),
            groups = (this.groups = []);
        this.population = [
            ...sc.species,
            ...(s.endemics || []).map((sp, j) => ({
                species: sp,
                instances: [],
                centre: null,
                index: sc.species.length + j
            }))
        ];
        this.planetCounts = [sc.species.reduce((n, p) => n + p.instances.length, 0), sc.rocks.length];
        this.lifeAt = null;
        this.lifeSets = s.field?.biomes ? assemblages(s, this.population) : null;
        this.zoneAnimals = [];
        R.makeInstances('planet-rocks', 'world-rock', packItems(sc.rocks));
        this.population.forEach((p, k) => {
            const sp = p.species,
                legs = LEGS[sp.form],
                G = {
                    meshes: [`life-mesh-${k}-0`, `life-mesh-${k}-1`],
                    sets: [0, 1].map(l => `life-${k}-${l}`),
                    all: packItems(p.instances),
                    items: p.instances,
                    n: p.instances.length,
                    drawn: [0, 0],
                    mode: LIFE[sp.form][0],
                    motion: legs ? [...LIFE[sp.form][1].slice(0, 3), legs(sp.plan)] : LIFE[sp.form][1],
                    pbr: LIFE[sp.form][2],
                    near: LIFE_NEAR,
                    far: LIFE_FAR,
                    thin: true,
                    live: sp.kind === 'animal'
                };
            for (const l of [0, 1]) {
                if (!(this.meshPlanet === s.index && R.meshes?.has(G.meshes[l])))
                    R.makeMesh(G.meshes[l], bodyMesh(sp.plan, l));
                if (G.n) R.makeInstances(G.sets[l], G.meshes[l], G.all);
            }
            p.life = G;
            groups.push(G);
        });
        this.eco = ecosystem(s, sc.species);
        this.ecoTime = null;
        this.rockKey = null;
        this.rockChunks = new Map();
        this.populated = s.key;
    },

    /** Builds the outer grids of the ground still pending for at most `ms` milliseconds and uploads those done
     * (1.77.0). Returns how many grids are still pending. */
    fillGround(ms) {
        if (!this.ground?.pending.size) return 0;
        for (const k of this.ground.fill(ms)) this.R.makeMesh('planet-ground-' + k, this.ground.levels[k].mesh);
        return this.ground.pending.size;
    }
};
