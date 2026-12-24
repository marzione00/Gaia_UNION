/** From a building of a settlement to its measures and colours. */
import { archMesh } from '../architecture.js';
import { round } from './parts.js';

export const TYPOLOGIES = Object.freeze({
    sigillato: 'avamposto sigillato',
    simbiotico: 'insediamento simbiotico',
    adattato: 'città adattata'
});

/** Building types of each kind of settlement, with the Italian name used in the diary. */
export const ARCH_TYPES = Object.freeze({
    sigillato: {
        hub: 'nodo di comando',
        modulo: 'moduli abitativi',
        schermato: 'moduli sotto regolite',
        cupola: 'cupole geodetiche',
        pila: 'torri di moduli',
        serra: 'serre pressurizzate',
        radiatori: 'radiatori',
        solare: 'campi solari',
        reattore: 'reattore',
        estrattore: 'impianto della regolite',
        piattaforma: 'piattaforme di atterraggio',
        antenna: 'antenne per lo spazio profondo'
    },
    simbiotico: {
        cuore: 'sala centrale',
        baccello: 'baccelli abitativi',
        gemelli: 'baccelli gemelli',
        torreviva: 'torri vive',
        membrana: 'serre a membrana',
        bioreattore: 'bioreattori',
        regolatore: 'regolatori di albedo',
        foglia: 'piattaforme a foglia',
        ramo: 'antenne ramificate'
    },
    adattato: {
        centrale: 'centro di controllo',
        piloni: 'blocchi su piloni',
        terrazza: 'blocchi a gradoni',
        processore: 'processori atmosferici',
        energia: 'impianti di energia',
        sfere: 'serbatoi sferici',
        capannone: 'serre industriali',
        hangar: 'hangar',
        container: 'depositi di container',
        piattaforma: 'piattaforme di atterraggio',
        antenna: 'antenne per lo spazio profondo'
    }
});

/** Typology of the settlement of a planet from its identity card: sealed where the air is too thin to breathe,
 * symbiotic where the biosphere is rich and the air dense, adapted elsewhere. */
export function typologyOf(g, speciesCount) {
    const d = g.atmosphere.density;
    return d < 0.3 ? 'sigillato' : speciesCount >= 15 && d >= 0.45 ? 'simbiotico' : 'adattato';
}

const mixc = (a, b, t) => a.map((x, i) => x + (b[i] - x) * t);

/** Colour with its saturation (max − min) / max limited to `top`, and alpha 1. */
export function tame(c, top) {
    const M = Math.max(...c.slice(0, 3)),
        m = Math.min(...c.slice(0, 3)),
        sat = M > 0 ? (M - m) / M : 0,
        k = sat > top ? top / sat : 1;
    return [...c.slice(0, 3).map(v => Math.round(Math.max(0, Math.min(1, M - (M - v) * k)) * 1000) / 1000), 1];
}

/** Limits of saturation: hulls and frames stay close to grey, the accent of the colony may be stronger. */
export const SATURATION = Object.freeze({
    hull: 0.22,
    trim: 0.25,
    steel: 0.15,
    dark: 0.3,
    soil: 0.6,
    glass: 0.5,
    accent: 0.8,
    window: 0.5
});

/** Colours of a settlement: hull and frames from the local soil or biomass, one accent, glass and lights. */
export function archPalette(g, typology) {
    const rock = g.palette.rock,
        pig = g.palette.pigment,
        soil = rock.map(v => v * 0.6),
        c =
            typology === 'sigillato'
                ? {
                      hull: mixc([0.84, 0.85, 0.86], rock, 0.1),
                      trim: [0.6, 0.61, 0.63],
                      steel: [0.46, 0.48, 0.52],
                      dark: [0.14, 0.15, 0.17],
                      accent: mixc([0.92, 0.46, 0.14], pig, 0.25),
                      glass: [0.2, 0.28, 0.34],
                      window: [0.64, 0.52, 0.34]
                  }
                : typology === 'simbiotico'
                  ? {
                        hull: mixc([0.66, 0.6, 0.48], pig, 0.22),
                        trim: mixc([0.3, 0.25, 0.18], pig, 0.1),
                        steel: [0.42, 0.4, 0.36],
                        dark: [0.12, 0.11, 0.09],
                        accent: mixc(pig, [0.35, 1, 0.8], 0.55),
                        glass: mixc([0.42, 0.58, 0.46], pig, 0.25),
                        window: [0.52, 0.6, 0.38]
                    }
                  : {
                        hull: mixc([0.66, 0.63, 0.58], rock, 0.45),
                        trim: [0.46, 0.46, 0.45],
                        steel: [0.45, 0.47, 0.5],
                        dark: [0.15, 0.15, 0.16],
                        accent: mixc([0.86, 0.52, 0.2], pig, 0.3),
                        glass: [0.18, 0.24, 0.3],
                        window: [0.62, 0.5, 0.32]
                    };
    c.soil = soil;
    for (const [key, top] of Object.entries(SATURATION)) c[key] = tame(c[key], top);
    return c;
}

/** Spec of building `type` for a settlement with parameters P (src/worlds/settlements.js), drawn with the dice
 * `d`. `radius` is the half diagonal of the footprint and `height` the top above the ground. */
export function archSpec(type, d, P) {
    const tall = Math.pow(1 / P.gravity, 0.5),
        s = { type, typology: P.typology };
    switch (type) {
        case 'hub':
            Object.assign(s, { r: d.range(6, 7.5), tower: d.range(7, 9) * tall, locks: d.int(3, 4) });
            break;
        case 'modulo':
        case 'schermato':
            Object.assign(s, {
                len: d.range(6.5, 9.5),
                r: d.range(1.3, 1.6),
                bands: d.int(3, 5),
                roof: d.pick(['radiatore', 'tubi', 'antenna'])
            });
            break;
        case 'cupola':
            Object.assign(s, { r: d.range(3.2, 4.2), glass: d.range(0.3, 0.5), lock: d.range(1.6, 2.2) });
            break;
        case 'pila':
            Object.assign(s, {
                r: d.range(1.5, 1.8),
                levels: Math.max(2, Math.min(5, Math.round(d.range(2.6, 4.4) * tall))),
                platform: d.chance(0.6)
            });
            break;
        case 'serra':
            Object.assign(s, { len: d.range(8, 12), r: d.range(1.8, 2.3), ribs: d.int(6, 9) });
            break;
        case 'radiatori':
            Object.assign(s, { n: d.int(5, 8), h: d.range(2.4, 3.2) });
            break;
        case 'solare':
            Object.assign(s, { rows: d.int(2, 3), cols: d.int(3, 4), tilt: d.range(0.35, 0.7) });
            break;
        case 'reattore':
            Object.assign(s, { r: d.range(1.8, 2.2), h: d.range(2.6, 3.4) });
            break;
        case 'estrattore':
            Object.assign(s, { h: d.range(4, 5.5) * tall });
            break;
        case 'piattaforma':
            Object.assign(s, { r: d.range(4.2, 5), lander: d.chance(0.65), organic: P.typology === 'simbiotico' });
            break;
        case 'antenna':
            Object.assign(s, { dish: d.range(2.2, 3), h: d.range(3.5, 4.5) });
            break;
        case 'cuore':
            Object.assign(s, {
                R: d.range(6.4, 7.6),
                H: d.range(4.6, 5.6) * Math.pow(tall, 0.5),
                lobes: d.int(3, 4),
                twist: d.range(0.9, 1.3),
                ribs: d.int(11, 14)
            });
            break;
        case 'baccello':
        case 'gemelli':
            Object.assign(s, {
                w: d.range(4.2, 5),
                h: d.range(2.7, 3.1),
                stem: d.range(1.7, 2.4) * tall,
                n: type === 'gemelli' ? 2 : 1
            });
            break;
        case 'torreviva':
            Object.assign(s, {
                h: d.range(12, 16) * tall,
                r: d.range(1.3, 1.7),
                strands: d.int(3, 4),
                twist: d.range(0.35, 0.6),
                leaves: d.int(2, 3)
            });
            break;
        case 'membrana':
            Object.assign(s, { len: d.range(9, 12), w: d.range(6, 7.5), h: d.range(3.2, 4), ribs: d.int(5, 7) });
            break;
        case 'bioreattore':
            Object.assign(s, { n: d.int(6, 9), h: d.range(3.5, 5) * tall, r: d.range(2, 2.6) });
            break;
        case 'regolatore':
            Object.assign(s, { rings: d.int(2, 3), mast: d.range(6, 8) * tall });
            break;
        case 'foglia':
            Object.assign(s, { len: d.range(9, 11), w: d.range(6, 7) });
            break;
        case 'ramo':
            Object.assign(s, { h: d.range(9, 12) * tall, depth: 3 });
            break;
        case 'centrale':
            Object.assign(s, { R: d.range(5.2, 6.2), tiers: P.low ? 1 : 2, tower: d.range(7, 9.5) * tall });
            break;
        case 'piloni':
            Object.assign(s, {
                w: d.range(5.5, 7.5),
                dz: d.range(3.6, 4.4),
                floors: Math.max(1, Math.min(P.floorsMax, d.int(2, 4))),
                lift: P.volcanic || P.cold ? d.range(1.8, 2.6) : d.range(1.2, 1.8)
            });
            break;
        case 'terrazza':
            Object.assign(s, {
                w: d.range(6, 8),
                dz: d.range(5, 6.5),
                steps: Math.max(2, Math.min(P.floorsMax + 1, d.int(3, 4)))
            });
            break;
        case 'processore':
            Object.assign(s, { r: d.range(2.6, 3.2), h: d.range(11, 15) * tall, fans: 4 });
            break;
        case 'energia':
            Object.assign(s, { kind: P.power, h: P.power === 'vento' ? d.range(14, 18) * tall : d.range(7, 9) });
            break;
        case 'sfere':
            Object.assign(s, { n: d.int(2, 3), r: d.range(1.5, 2) });
            break;
        case 'capannone':
            Object.assign(s, { len: d.range(10, 13), w: d.range(5.4, 6.6), h: d.range(2.8, 3.3), bays: d.int(5, 7) });
            break;
        case 'hangar':
            Object.assign(s, { len: d.range(9, 12), r: d.range(3.4, 4.2) });
            break;
        case 'container':
            Object.assign(s, { rows: d.int(2, 3), cols: d.int(3, 4), colors: [0, 1, 2, 3, 4].map(() => d.int(0, 5)) });
            break;
        default:
            throw new Error('Tipo di edificio sconosciuto: ' + type);
    }
    for (const key of Object.keys(s)) if (typeof s[key] === 'number') s[key] = round(s[key]);
    // The footprint and the height are measured on the detailed model, so the layout never lets two buildings
    // overlap and the camera never passes through a roof.
    const spec = { ...s, palette: P.colors },
        m = archMesh(spec, 0);
    let radius = 0,
        height = 0;
    for (let i = 0; i < m.v.length; i += 16)
        if (m.v[i + 1] > -0.05) {
            radius = Math.max(radius, Math.hypot(m.v[i], m.v[i + 2]));
            height = Math.max(height, m.v[i + 1]);
        }
    return { ...spec, radius: round(radius + 0.2), height: round(height) };
}
