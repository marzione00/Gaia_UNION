/** Distances, shares and colours used by the parts of the World. */
import { CHAIN_STATIONS } from '../../craft/esercizi-catene.js';
import { half as groundHalf, LEVELS as GROUND_LEVELS } from '../../worlds/clipmap.js';
import { CORE, RINGS } from '../../worlds/field.js';
import { droneMesh } from './meshes.js';

/** Instance mode, motion uniform and PBR of each form of the species (src/worlds/species.js); every species
 * has its own two meshes, built from its body plan (src/worlds/bodyplan.js). For walking animals the fourth
 * motion value, the height of the legs in the mesh, is written per species and makes the legs swing. */
export const LIFE = {
    ciuffo: [1, [0, 0, 0.06, 0], [0, 0.8, 0.02, 3]],
    felce: [1, [0, 0, 0.03, 0], [0, 0.75, 0.02, 3]],
    albero: [1, [0, 0, 0.012, 0], [0, 0.8, 0.02, 3]],
    arbusto: [1, [0, 0, 0.02, 0], [0, 0.8, 0.02, 3]],
    canneto: [1, [0, 0, 0.05, 0], [0, 0.7, 0.02, 3]],
    colonna: [1, [0, 0, 0, 0], [0, 0.6, 0.02, 3]],
    cuscino: [1, [0, 0, 0, 0], [0, 0.85, 0.02, 3]],
    calice: [1, [0, 0, 0.02, 0], [0, 0.6, 0.12, 3]],
    crosta: [1, [0, 0, 0, 0], [0, 0.9, 0, 3]],
    fungo: [1, [0, 0, 0, 0], [0, 0.7, 0.06, 3]],
    // Since 1.65.0 the animals are moved by the ecosystem (src/worlds/ecosystem.js) and drawn with mode 8: the
    // third motion value makes the wings flap, the fourth is the height of the legs.
    pascolatore: [8, [0, 0, 0, 0], [0, 0.7, 0, 0]],
    cacciatore: [8, [0, 0, 0, 0], [0, 0.6, 0, 0]],
    bipede: [8, [0, 0, 0, 0], [0, 0.6, 0, 0]],
    saltatore: [8, [0, 0, 0, 0], [0, 0.75, 0, 0]],
    esapode: [8, [0, 0, 0, 0], [0, 0.45, 0, 0]],
    ottopode: [8, [0, 0, 0, 0], [0, 0.5, 0, 0]],
    serpentino: [8, [0, 0, 0, 0], [0, 0.4, 0, 0]],
    volatore: [8, [0, 0, 1, 0], [0, 0.6, 0, 0]],
    medusa: [8, [0, 0, 0, 0], [0, 0.35, 0.05, 0]]
};

export const LEGS = {
    pascolatore: p => p.legs,
    cacciatore: p => p.legs,
    bipede: p => p.height * 0.55,
    esapode: p => p.legs * 0.9,
    ottopode: p => p.legs * 0.7
};

/** Distances of the levels of detail of the species (1.63.0): detailed shapes within LIFE_NEAR of the camera,
 * light ones up to LIFE_FAR, none beyond; the split is made again when the camera moves by LIFE_STEP. */
export const LIFE_NEAR = 40,
    LIFE_FAR = 260,
    LIFE_STEP = 6;

/** Share of the individuals drawn at each graphics setting; the golden ratio spreads the kept ones evenly. */
export const LIFE_SHARE = Object.freeze({ high: 1, balanced: 0.7, low: 0.4 });

/** The detailed shapes come closer to the camera at the lighter settings, chosen on phones. */
export const LIFE_NEAR_SHARE = Object.freeze({ high: 1, balanced: 0.8, low: 0.6 });

export const kept = (i, share) => share >= 1 || (i * 0.6180339887) % 1 < share;

/** Settlements (1.64.0): buildings in two levels of detail within TOWN_NEAR and up to TOWN_FAR, inhabitants
 * within FOLK_NEAR and up to FOLK_FAR. Walkers go back and forth along a stretch of street (shader mode 7):
 * the slope of the stretch travels in the heading, as whole hundredths, seven units apart. */
export const TOWN_NEAR = 70,
    TOWN_FAR = 900,
    FOLK_NEAR = 26,
    FOLK_FAR = 180,
    WALK_SPEED = 0.9;

/** The explorer of 1.68.0: a colonist with a backpack in the gear of the colony of the planet, drawn in this
 * colour; the stations keep it out within STATION_CLEAR units of their centre. */
export const EXPLORER_TINT = Object.freeze([0.93, 0.52, 0.2]),
    STATION_CLEAR = 2.6;

/** Grids of the ground built when a surface opens, and milliseconds a frame for the others (1.77.0). */
export const GROUND_EAGER = 3,
    GROUND_MS = 10;

/** The finest grid of the ground drawn for a ship `over` units over the ground (1.96.0): about one cell of the
 * finest grid for every 40 to 60 units of height, up to the fifth grid; between the two the grid stays as it is. */
let finestNow = 0;

export const finestFor = over => {
    const up = Math.floor(Math.log2(Math.max(1, over) / 60)),
        down = Math.floor(Math.log2(Math.max(1, over) / 40));
    finestNow = Math.max(0, Math.min(4, finestNow < up ? up : finestNow > down ? down : finestNow));
    return finestNow;
};

/** Reach of the ground in the flight of the ship (1.96.0): the outer edge of the coarsest grid. */
export const FLIGHT_REACH = groundHalf(GROUND_LEVELS - 1);

/** Sites (1.73.0) and rare places (1.74.0) of the zone: the light model is built when the camera comes within
 * SITE_REACH, the detailed one within SITE_DETAIL; the detailed model is drawn within ZONE_NEAR of the camera (it
 * returns to the light one beyond ZONE_NEAR + 12), and the light models of each quarter of the zone are merged
 * in one mesh, so they cost one draw call a quarter. A marker floats over those within SITE_MARK. */
export const SITE_REACH = 1050,
    SITE_DETAIL = 200,
    SITE_MARK = 450,
    ZONE_NEAR = 70;

/** Jobs of the zone at most at the worker or waiting for it (1.81.0): a new model is asked only below this, so the
 * nearest places are asked again as the camera moves instead of waiting behind a long queue. */
export const ZONE_ASK = 4;

/** Colour of the marker of each kind of place. */
export const PLACE_TINTS = {
    vetta: [0.95, 0.82, 0.45, 1],
    forma: [0.55, 0.82, 0.98, 1],
    costa: [0.45, 0.9, 0.85, 1],
    evento: [0.95, 0.55, 0.85, 1],
    colonia: [1, 0.62, 0.3, 1],
    villaggio: [0.75, 0.95, 0.45, 1]
};

/** Markers of the sites of the zone (1.73.0), by state: inhabited, abandoned, wreck, ruin. */
export const SITE_TINTS = {
    abitato: [1, 0.74, 0.36, 1],
    abbandonato: [0.72, 0.7, 0.66, 1],
    relitto: [0.95, 0.45, 0.35, 1],
    rovina: [0.78, 0.66, 0.95, 1]
};

/** Colour of the marks of the rare places of the zone (1.74.0). */
export const RARE_TINT = [0.42, 0.95, 0.78, 1];

/** Colour of the marks of the minor places of the zone (1.78.0), and the distance within which their names show. */
export const FIND_TINT = [0.86, 0.9, 0.62, 1],
    FIND_MARK = 260;

/** Weather of the zone (1.79.0): side of the box of particles in front of the eye (units), particles at full strength
 * for each graphics setting, and how each kind is drawn (mesh, material, colour, opacity, sway in units). */
export const WEATHER_BOX = 18,
    WEATHER_COUNT = { high: 1500, balanced: 1000, low: 600 };

export const WEATHER_LOOK = Object.freeze({
    pioggia: { mesh: 'weather-streak', material: 17, color: [0.82, 0.86, 0.92], opacity: 0.85, size: 1, sway: 0 },
    neve: { mesh: 'weather-flake', material: 19, color: [0.96, 0.97, 1], opacity: 0.95, size: 1.6, sway: 0.35 },
    polvere: { mesh: 'weather-flake', material: 19, color: null, opacity: 0.7, size: 0.8, sway: 0.5 },
    cenere: { mesh: 'weather-flake', material: 19, color: [0.3, 0.29, 0.28], opacity: 0.9, size: 1.2, sway: 0.25 }
});

/** Drawn radius: the scale is illustrative, so planets of the units are enlarged to be read and
 * picked, ambient bodies slightly. Orbits keep their computed spacing. */
export const clock = () => globalThis.performance?.now() ?? Date.now();

/** Half side of the terrain of a landing surface with its rings (1.62.0): 1792 units. */
export const HORIZON = (CORE / 2) * 2 ** RINGS.length;

export const displayRadius = body => body.radius * (body.explorable ? 1.55 : 1.1);

/** Seed of the life of the systems: it changes with every run of the site, so routes and stocks differ. */
export const SESSION =
    (globalThis.crypto?.getRandomValues
        ? globalThis.crypto.getRandomValues(new Uint32Array(1))[0]
        : Math.floor(Math.random() * 2 ** 32)) >>> 0;

/** Free drone (1.50.0): the same body in pale grey with a green core, once the key has cut its link. */
export const FREE_CORE = [0.55, 1, 0.6, 1],
    freeMesh = () =>
        droneMesh(FREE_CORE, [
            [0.5, 0.54, 0.56, 1],
            [0.62, 0.66, 0.68, 1],
            [0.42, 0.46, 0.48, 1]
        ]);

/** Places of the ships of a formation (1.47.0), in sizes of the leader: side and distance behind. */
export const WINGMEN = [
    [0, 0],
    [1, 1],
    [-1, 1]
];

/** Glow of a far station or ship, in the colour of its construction style (src/craft/styles.js). */
export const IDENTITY = new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);

/** What the docked ships are doing, for the panel «Che cosa succede» (1.58.0). */
export const TASKS = {
    carica: 'Carica merci',
    scarica: 'Scarica merci',
    sosta: 'Sosta',
    osserva: 'Osserva il pianeta',
    varo: 'Appena varata',
    intercetta: 'In posizione di tiro',
    arrivo: 'Arrivo alla porta',
    partenza: 'Partenza'
};

/** Distance of the camera from a followed object, in radii of the object, when the follow starts. */
export const FOLLOW_ZOOM = Object.freeze({
        service: 9,
        ship: 8,
        station: 6,
        planet: 5,
        star: 3.6,
        comet: 7,
        belt: 3.2
    }),
    FOLLOW_LIMITS = Object.freeze([2.2, 40]);

export const CHAIN_IDS = new Set(CHAIN_STATIONS.map(e => e.id));

/** Running light of each kind of service craft (1.57.0), seen from afar. */
export const SERVICE_LIGHT = {
    navetta: [1, 0.86, 0.62],
    chiatta: [1, 0.78, 0.5],
    rimorchiatore: [1, 0.7, 0.45],
    container: [0.9, 0.8, 0.6],
    minatore: [1, 0.62, 0.32],
    cisterna: [0.75, 1, 0.8],
    scorta: [1, 0.45, 0.38],
    manutenzione: [0.75, 0.88, 1]
};

export const CRAFT_TINTS = {
    matematica: [0.95, 0.72, 0.4, 1],
    fisica: [0.5, 0.7, 1, 1],
    chimica: [0.71, 0.61, 1, 1],
    biologia: [0.44, 0.83, 0.63, 1],
    civile: [1, 0.58, 0.4, 1],
    difesa: [0.91, 0.4, 0.35, 1]
};

// Earth maps become fictional worlds: mirrored in both directions and shifted in hue.
export const DISGUISE = { earth: 1, 'earth-winter': 2 };

export const RESEARCH = [
    { id: 'gaia', label: 'GAIA', discipline: 4, pos: [0, 0, 2], module: 'gaia' },
    { id: 'functions', label: 'FUNZIONI', discipline: 0, pos: [-8, 2, 0], module: 'math-c08' },
    { id: 'systems', label: 'SISTEMI', discipline: 0, pos: [-11, -2, -1], module: 'math-c04' },
    { id: 'probability', label: 'PROBABILITÀ', discipline: 0, pos: [-7, -5, 0], module: 'math-c10' },
    { id: 'iterations', label: 'ITERAZIONI', discipline: 0, pos: [-5, 6, -1], module: 'math-p08' },
    { id: 'radiation', label: 'RADIAZIONE', discipline: 1, pos: [6, 6, 0], module: 'physics-01' },
    { id: 'energy', label: 'BILANCIO ENERGETICO', discipline: 1, pos: [4, 2, 1], module: 'gaia', section: 1 },
    { id: 'albedo', label: 'ALBEDO', discipline: 1, pos: [1, -3, 1], module: 'gaia', section: 1 },
    { id: 'atmosphere', label: 'ATMOSFERA', discipline: 2, pos: [9, 1, -1], module: 'chemistry-01' },
    { id: 'carbon', label: 'CICLO DEL CARBONIO', discipline: 2, pos: [9, -5, 0], module: 'chemistry-02' },
    { id: 'populations', label: 'POPOLAZIONI', discipline: 3, pos: [-3, -4, 1], module: 'gaia', section: 2 },
    { id: 'ecosystem', label: 'ZONA ABITABILE', discipline: 3, pos: [3, -6, -1], module: 'biology-22' },
    { id: 'biodiversity', label: 'BIOFIRME', discipline: 3, pos: [-1, 7, -1], module: 'biology-33' },
    { id: 'feedback', label: 'RETROAZIONI', discipline: 4, pos: [0, 3, 1.5], module: 'gaia', section: 0 },
    { id: 'daisyworld', label: 'DAISYWORLD', discipline: 4, pos: [4, -1, 2], lab: 'daisyworld' },
    { id: 'exp', label: 'ESPONENZIALI', discipline: 0, pos: [-10, 6, -2], module: 'math-c06' }
];

export const EDGES = [
    [0, 13],
    [0, 14],
    [13, 1],
    [13, 6],
    [13, 12],
    [14, 6],
    [14, 7],
    [14, 10],
    [10, 11],
    [7, 8],
    [8, 9],
    [1, 2],
    [1, 3],
    [1, 4],
    [6, 5],
    [10, 15],
    [3, 12],
    [11, 9]
];

export const TINTS = [
    [0.93, 0.78, 0.47, 1],
    [0.38, 0.82, 0.91, 1],
    [0.69, 0.57, 0.89, 1],
    [0.59, 0.83, 0.56, 1],
    [0.72, 0.95, 0.91, 1]
];

/** Quarter of the zone of a point (0 to 3), for the merged light models of the sites and rare places. */
export const farTile = o => (o.x >= 0 ? 1 : 0) + (o.z >= 0 ? 2 : 0);

export const dec1 = v => v.toFixed(1).replace('.', ','),
    dec2 = v => (v < 10 ? v.toFixed(2) : v.toFixed(1)).replace('.', ',');
