/** The rules of a settlement: which world has one, its measures, its names and its colours. */
import { dice } from '../../craft/kit.js';
import { ARCH_TYPES, archPalette, archSpec, typologyOf } from '../architecture/spec.js';
import { buildingSpec, VILLAGE_TYPES } from '../buildings.js';

export const COLONY_ID = 'l8',
    VILLAGE_ID = 'l9';

/** Length of the stretch of street along which one inhabitant walks back and forth (shader mode 7). */
export const WALK = Object.freeze({ colonia: 6, villaggio: 4 });

/** A village needs liquid water, air that can carry a biosphere and a rich one. */
export const VILLAGE_RULE = Object.freeze({ sea: 0.15, density: 0.45, species: 15 });

export const VIEW = [
        [2, 2],
        [-4, 8]
    ],
    EYE = [37.4, 53.8],
    EDGE = 104;

export const comma = (x, d = 2) => x.toFixed(d).replace('.', ',');

export const mix = (a, b, t) => a.map((x, i) => x + (b[i] - x) * t);

export const rgba = c => [...c.slice(0, 3).map(v => Math.round(Math.max(0, Math.min(1, v)) * 1000) / 1000), 1];

export const SYL = [
    'ra',
    'ne',
    'to',
    'li',
    'va',
    'mo',
    'se',
    'ca',
    'du',
    'ri',
    'pa',
    'lo',
    'ten',
    'mar',
    'sol',
    'ver',
    'ar',
    'el',
    'ora',
    'is'
];

export const NATIVE_SYL = [
    'ka',
    'ru',
    'ti',
    'mo',
    'en',
    'sha',
    'lu',
    'ok',
    'ya',
    'zi',
    'ha',
    'no',
    'ur',
    'qe',
    'ma',
    'tal'
];

export const word = (d, list, n) => {
    let w = '';
    for (let k = 0; k < n; k++) w += d.pick(list);
    return w[0].toUpperCase() + w.slice(1);
};

/** Traits of the colony of a planet, read from its identity card (1.66.0): its kind of settlement, the gravity,
 * the climate, the source of power and the colours of its buildings. */
export function colonyParams(g, speciesCount = 0) {
    const d = g.atmosphere.density,
        typology = typologyOf(g, speciesCount),
        low = g.gravity > 1.15,
        tall = g.gravity < 0.85,
        cold = g.family === 'arctic',
        hot = g.family === 'desert' || g.family === 'volcanic';
    const power = g.family === 'volcanic' ? 'geotermia' : d > 0.6 ? 'vento' : 'sole';
    return {
        typology,
        sealed: typology === 'sigillato',
        low,
        tall,
        cold,
        hot,
        volcanic: g.family === 'volcanic',
        power,
        gravity: g.gravity,
        floorsMax: low ? 2 : tall ? 5 : 4,
        colors: archPalette(g, typology)
    };
}

/** Spec of the building type `type` in the colony of card `g` with parameters P: the same in every colony
 * plan and in the 3D catalogue (1.69.0), since it depends only on the card and the type. */
export function colonySpec(g, P, type) {
    return archSpec(
        type,
        dice((g.terrain.seed ^ 0xb11d) + Object.keys(ARCH_TYPES[P.typology]).indexOf(type) * 7919),
        P
    );
}

/** Parameters of the village of card `g`: gravity, shape of the huts and colours. The plan of the village
 * draws the shape of the huts first from its own dice, so it gets the same value. */
export function villageParams(g) {
    const d = dice(g.terrain.seed ^ 0x51ae);
    return {
        gravity: g.gravity,
        hutShape: d.chance(0.5) ? 'cono' : 'cupola',
        colors: {
            roof: rgba(mix(g.palette.pigment, [0.62, 0.5, 0.3], 0.55)),
            dark: rgba(g.palette.rock.map(v => v * 0.4)),
            steel: [0.5, 0.45, 0.4, 1],
            trim: [0.6, 0.5, 0.38, 1],
            accent: rgba(mix(g.palette.pigment, [0.9, 0.3, 0.2], 0.5)),
            glass: [0.3, 0.4, 0.5, 1],
            window: [1, 0.7, 0.4, 1],
            soil: rgba(g.palette.rock.map(v => v * 0.55))
        }
    };
}

/** Spec of the village building type `type` on card `g`, as for colonySpec. */
export function villageSpec(g, P, type) {
    return buildingSpec(type, dice((g.terrain.seed ^ 0x5eed) + Object.keys(VILLAGE_TYPES).indexOf(type) * 7919), P);
}

/** Number of buildings the colony of a planet aims at: more where the planet is easier to live on. */
const HOSPITALITY = { terrestrial: 1, oceanic: 0.85, volcanic: 0.45, desert: 0.35, arctic: 0.35, barren: 0.15 };

export const colonyTarget = (g, u) => Math.round(28 + 72 * HOSPITALITY[g.family] * (0.75 + 0.25 * u));

export const ZONE_NAMES = Object.freeze({
    nucleo: 'nucleo abitato',
    abitativo: 'abitazioni',
    agricolo: 'coltivazioni',
    industriale: 'industria',
    scientifico: 'ricerca'
});
