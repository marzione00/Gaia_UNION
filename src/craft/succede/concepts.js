/** The units each text refers to, the words for quantities, orbits, colours and stars. */
import { dec } from '../esercizi.js';

/** Units of the curriculum quoted by the panel, with their titles (checked against the catalogue). */
export const CONCEPT_UNITS = Object.freeze({
    'physics-02': 'Vettori e sistemi di riferimento',
    'physics-03': 'Moto rettilineo uniforme',
    'physics-04': 'Moto uniformemente accelerato',
    'physics-08': 'Lavoro ed energia',
    'physics-12': 'Gravitazione',
    'physics-13': 'Orbite circolari',
    'physics-26': 'Onde elettromagnetiche e pressione della luce',
    'biology-23': 'Atmosfere, effetto serra e clima',
    'physics-30': 'Radiazione termica e luce delle stelle',
    'chemistry-11': 'Stati della materia e transizioni',
    'chemistry-14': 'Stechiometria e reagente limitante',
    'chemistry-15': 'Resa e bilanci di materia',
    'chemistry-17': 'Velocità di reazione'
});

/** Units quoted only by the panel on the ground (1.65.0), besides physics-02, physics-03 and, for the jump of
 * the explorer (1.68.0), physics-04; the weather of the zone (1.79.0) quotes physics-07, physics-14, physics-18
 * and physics-19. */
export const GROUND_UNITS = Object.freeze({
    'physics-07': 'Attrito e vincoli',
    'physics-14': 'Fluidi e pressione',
    'physics-18': 'Gas ideali',
    'physics-19': 'Calore e capacità termica',
    'biology-20': 'Fotosintesi e luce di altre stelle',
    'math-c10': 'Combinatoria, probabilità e statistica',
    'math-p07': 'Probabilità, informazione e fenomeni collettivi'
});

/** Wien's constant in nm·K, the Sun's effective temperature in K and Earth's orbital speed in km/s. */
export const WIEN = 2.898e6,
    T_SUN = 5772,
    V_EARTH = 29.78;

export const YEAR = 365.25,
    TAU = Math.PI * 2;

export const secs = t => Math.max(0, Math.ceil(t)) + ' s';

export const qty = (v, unit, name) => `${dec(v, v >= 10 ? 1 : 2)} ${unit} di ${name}`;

export const concept = (unit, text) => ({ unit, title: CONCEPT_UNITS[unit], text });

/** Physical orbit of a planet: period in days, speed in km/s and light received relative to Earth, from the
 * distance `a` in au, the mass `M` and the luminosity `L` of the star in solar units. */
export function orbitOf(a, M, L) {
    const years = Math.sqrt(a ** 3 / M);
    return { years, days: years * YEAR, speed: V_EARTH * Math.sqrt(M / a), flux: L / a ** 2, kepler: 1 / M };
}

/** Colour of the light at dusk under a sky of colour `sky` (1.59.0): the light that crosses a long path of air
 * loses the colours the sky scatters, so the dusk takes the colours the sky lacks. The same formula tints
 * the twilight band of the planets (src/scene/shaders.js, materials 5, 6 and 12). */
export function twilightOf(sky) {
    const m = Math.max(...sky, 0.01),
        c = sky.map(v => Math.min(1, Math.max(0.05, 1.05 - (v / m) * 0.9))),
        top = Math.max(...c);
    return c.map(v => v / top);
}

/** Italian name of a colour, masculine or feminine; muted colours are pale, colours without a hue white when
 * bright and grey otherwise. */
export function colourName(rgb, feminine = false) {
    const [r, g, b] = rgb,
        hi = Math.max(r, g, b),
        lo = Math.min(r, g, b),
        sat = hi > 0 ? (hi - lo) / hi : 0;
    if (sat < 0.08) return hi > 0.95 ? (feminine ? 'bianca' : 'bianco') : feminine ? 'grigia' : 'grigio';
    const d = hi - lo,
        h = (hi === r ? ((g - b) / d + 6) % 6 : hi === g ? (b - r) / d + 2 : (r - g) / d + 4) * 60;
    const names = [
        [15, 'rosso', 'rossa'],
        [40, 'arancione', 'arancione'],
        [70, 'giallo', 'gialla'],
        [160, 'verde', 'verde'],
        [225, 'azzurro', 'azzurra'],
        [262, 'blu', 'blu'],
        [300, 'viola', 'viola'],
        [345, 'rosa', 'rosa'],
        [361, 'rosso', 'rossa']
    ];
    const [, m, f] = names.find(([edge]) => h < edge);
    return (feminine ? f : m) + (sat < 0.25 ? (feminine ? ' pallida' : ' pallido') : '');
}

/** Peak wavelength in nm and luminosity from radius and temperature, in solar units. */
export function starOf(teff, R) {
    return { peak: WIEN / teff, L: R ** 2 * (teff / T_SUN) ** 4 };
}

/** «Che cosa succede» on the ground (1.65.0): a herd, a predator, a flock, a drifting colony or the sun of the
 * landing site (src/worlds/ecosystem.js). Speeds are in units of the surface per second of the scene. */
export const STATES = {
    pascolo: 'pascola',
    cammino: 'cammina verso un altro pascolo',
    fuga: 'fugge',
    riposo: 'riposa',
    pattuglia: 'perlustra il territorio',
    agguato: 'si avvicina di soppiatto',
    scatto: 'scatta verso la preda',
    pasto: 'si nutre',
    sosta: 'riprende fiato dopo la caccia',
    volo: 'in volo',
    deriva: 'va alla deriva'
};

export const clock = h => {
    const m = Math.floor(Math.max(0, h) * 60);
    return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
};

export const times = (n, one, many) => `${n} ${n === 1 ? one : many}`;

export const signed = v => (v < 0 ? `(${dec(v, 2)})` : dec(v, 2));

export const speed = v => dec(v, 1) + ' u/s';
