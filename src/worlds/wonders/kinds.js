/** The kinds of rare places: where each can form, its text and its numbers. */
import { METRE } from '../explorer.js';

export const RARE_GAP = 300,
    RARE_INNER = 380,
    MOST_RARE = 9;

export const CORE_EDGE = 112;

export const it = (x, d = 1) =>
    x
        .toFixed(d)
        .replace('.', ',')
        .replace(/^-(?=[\d,]*[1-9])/, '−')
        .replace(/^-/, '');

export const m = (units, d = 0) => it(units / METRE, d);

export const C = t => t - 273.15;

const water = (p, s) => p.pressure >= 0.3 && s.seaY !== null;

/** Kinds of rare place. biomes: where it forms; when: what the planet needs; r: radius of its ground (units);
 * rise: largest change of height allowed at 0.7 r; shore: at the waterline; relief: it shapes the ground. */
export const RARE_KINDS = Object.freeze({
    arco: {
        label: 'arco di roccia',
        biomes: [
            'mesa',
            'canyon',
            'yardang',
            'gradoni',
            'scogliera',
            'hamada',
            'calanchi',
            'fiordi',
            'altopiano',
            'scarpate',
            'dorsali',
            'colonnato'
        ],
        when: () => true,
        r: 34,
        rise: 5
    },
    camini: {
        label: 'camini delle fate',
        biomes: ['canyon', 'mesa', 'calanchi', 'yardang', 'cenere', 'gradoni', 'hamada'],
        when: p => p.pressure >= 0.01,
        r: 28,
        rise: 5
    },
    sorgente: {
        label: 'sorgente calda colorata',
        biomes: [
            'altopiano-vulcanico',
            'caldera',
            'fumarole',
            'vulcani',
            'colline',
            'prateria',
            'steppa',
            'tundra',
            'foresta-cenere',
            'criovulcani',
            'brughiera'
        ],
        when: (p, s) =>
            s.species.length > 0 && p.pressure >= 0.5 && p.pressure <= 150 && C(p.ts) < boiling(p.pressure) - 30,
        r: 32,
        rise: 1.8,
        relief: true
    },
    travertino: {
        label: 'terrazze di travertino',
        biomes: [
            'gradoni',
            'colline',
            'altopiano-vulcanico',
            'caldera',
            'canyon',
            'scogliera',
            'fiordi',
            'foresta-cenere',
            'brughiera'
        ],
        when: p => p.pressure >= 0.3 && p.ts > 260 && p.ts < 360,
        r: 34,
        rise: 9,
        slope: 1.6
    },
    cratere: {
        label: 'cratere giovane',
        biomes: [
            'crateri',
            'regolite',
            'bacino',
            'reg',
            'hamada',
            'mare-basaltico',
            'altopiano',
            'dorsali',
            'scarpate',
            'cenere',
            'steppa',
            'erg',
            'nevaio',
            'tundra',
            'prateria'
        ],
        when: p => p.pressure < 3,
        r: 68,
        rise: 4,
        relief: true
    },
    cristalli: {
        label: 'cristalli giganti',
        biomes: [
            'canyon',
            'hamada',
            'salina',
            'mesa',
            'altopiano',
            'scarpate',
            'crepacci',
            'fumarole',
            'caldera',
            'dorsali',
            'calanchi'
        ],
        when: () => true,
        r: 22,
        rise: 4
    },
    penitenti: {
        label: 'campo di penitenti',
        biomes: ['nevaio', 'ghiacciaio', 'ghiaccio-azzurro', 'crepacci', 'criovulcani', 'morene', 'tundra'],
        when: p => p.ts < 275,
        r: 30,
        rise: 3
    },
    ragni: {
        label: 'ragni di anidride carbonica',
        biomes: [
            'regolite',
            'crateri',
            'nevaio',
            'dorsali',
            'altopiano',
            'reg',
            'hamada',
            'mare-basaltico',
            'scarpate',
            'bacino',
            'ghiaccio-azzurro'
        ],
        when: p => p.pressure > 0.001 && p.pressure < 0.2 && p.ts < 245,
        r: 30,
        rise: 2.5
    },
    stromatoliti: {
        label: 'banco di stromatoliti',
        biomes: [
            'laguna',
            'salmastra',
            'atollo',
            'arcipelago',
            'palude',
            'dune-costiere',
            'prateria',
            'fiordi',
            'scogliera',
            'colline',
            'steppa',
            'tundra'
        ],
        when: (p, s) => s.species.length > 0 && water(p, s) && p.ts > 273 && p.ts < 330,
        r: 24,
        rise: 2.5,
        shore: true
    },
    poligoni: {
        label: 'crosta di sale poligonale',
        biomes: ['salina'],
        when: () => true,
        r: 32,
        rise: 1.2,
        relief: true
    },
    inselberg: {
        label: 'monolite di granito',
        biomes: [
            'steppa',
            'prateria',
            'reg',
            'erg',
            'hamada',
            'regolite',
            'tundra',
            'mare-basaltico',
            'cenere',
            'brughiera',
            'nevaio',
            'crateri'
        ],
        when: () => true,
        r: 105,
        rise: 12
    },
    masso: {
        label: 'masso in bilico',
        biomes: [
            'massi',
            'morene',
            'reg',
            'hamada',
            'steppa',
            'brughiera',
            'nevaio',
            'tundra',
            'ghiacciaio',
            'colline',
            'prateria',
            'regolite'
        ],
        when: () => true,
        r: 16,
        rise: 2.5
    },
    fossili: {
        label: 'foresta pietrificata',
        biomes: [
            'steppa',
            'reg',
            'calanchi',
            'erg',
            'mesa',
            'cenere',
            'canyon',
            'colline',
            'prateria',
            'foresta-cenere',
            'gradoni'
        ],
        when: (p, s) => s.species.some(sp => sp.kind === 'plant'),
        r: 30,
        rise: 3
    },
    lava: {
        label: 'lago di lava',
        biomes: ['vulcani', 'colate', 'caldera', 'cenere', 'fumarole', 'colonnato'],
        when: (p, s) => s.genome.family === 'volcanic',
        r: 30,
        rise: 4,
        relief: true
    },
    seracchi: {
        label: 'seracchi di ghiaccio azzurro',
        biomes: ['ghiacciaio', 'crepacci', 'ghiaccio-azzurro', 'morene', 'nevaio', 'banchisa'],
        when: p => p.ts < 273,
        r: 26,
        rise: 6
    },
    barcane: {
        label: 'campo di barcane',
        biomes: ['erg', 'dune-costiere', 'reg', 'cenere', 'salina', 'regolite', 'nevaio'],
        when: p => p.pressure >= 0.005,
        r: 64,
        rise: 3,
        relief: true
    }
});

export const NAMES = {
    arco: 'Arcus',
    camini: 'Obelisci',
    sorgente: 'Scaturigo',
    travertino: 'Scalae',
    cratere: 'Crater',
    cristalli: 'Crystalli',
    penitenti: 'Paenitentes',
    ragni: 'Aranei',
    stromatoliti: 'Crustae',
    poligoni: 'Polygona',
    inselberg: 'Monolithus',
    masso: 'Saxum',
    fossili: 'Silva lapidea',
    lava: 'Lacus ignis',
    seracchi: 'Scopuli',
    barcane: 'Arenae'
};

export const SYL = [
    'al',
    'be',
    'cor',
    'da',
    'fen',
    'gi',
    'ler',
    'mi',
    'nor',
    'os',
    'pe',
    'qua',
    'sil',
    'ter',
    'ul',
    'vel',
    'za',
    'rin',
    'sa',
    'ton'
];

const WIND = ['nord', 'nord-est', 'est', 'sud-est', 'sud', 'sud-ovest', 'ovest', 'nord-ovest'];

export const windName = b => WIND[Math.round((((b % 360) + 360) % 360) / 45) % 8];

/** Boiling point of water (°C) at pressure p (bar), from the Clausius–Clapeyron relation with a latent heat of
 * 40.66 kJ/mol and 100 °C at 1.01325 bar. */
export function boiling(p) {
    return 1 / (1 / 373.15 - (8.314 / 40660) * Math.log(p / 1.01325)) - 273.15;
}

/** Frost point of carbon dioxide (°C) at pressure p (bar): latent heat of sublimation 25.2 kJ/mol, −78.5 °C at
 * 1.01325 bar. */
export function frost(p) {
    return 1 / (1 / 194.65 - (8.314 / 25200) * Math.log(p / 1.01325)) - 273.15;
}

/** Power radiated by a square metre of lava at 1400 K (W), from the Stefan–Boltzmann law. */
export const LAVA_POWER = 5.670374e-8 * 1400 ** 4;
