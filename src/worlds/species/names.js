/** Scientific names and the words of their descriptions. */

export const ROOTS = {
    ciuffo: 'Grami',
    felce: 'Pteri',
    albero: 'Dendro',
    colonna: 'Stylo',
    cuscino: 'Pulvi',
    calice: 'Cyatho',
    crosta: 'Crusti',
    pascolatore: 'Pecu',
    esapode: 'Hexa',
    volatore: 'Ptero',
    medusa: 'Medu',
    arbusto: 'Thamno',
    canneto: 'Calamo',
    fungo: 'Myco',
    saltatore: 'Salto',
    serpentino: 'Ophi',
    cacciatore: 'Lyco',
    bipede: 'Dipo',
    ottopode: 'Octo'
};

export const SYLLABLES = ['la', 'ri', 'ne', 'ta', 'mo', 've', 'si', 'co', 'lu', 'ra', 'di', 'no', 'ca', 'te', 'po'];

export const ENDINGS = ['ria', 'lia', 'nia', 'ella', 'ina', 'ssa', 'ra', 'tia'];

export const PLACE_EPITHETS = {
    riva: 'litoralis',
    pianura: 'campestris',
    altura: 'alpestris',
    mare: 'pelagica',
    sfiati: 'thermalis',
    ovunque: 'vulgaris'
};

export const comma = (x, d = 2) => x.toFixed(d).replace('.', ',');

const hueOf = ([r, g, b]) => {
    const max = Math.max(r, g, b),
        min = Math.min(r, g, b),
        d = max - min;
    if (d < 1e-6) return 0;
    const h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
    return (h * 60 + 360) % 360;
};

export function colourEpithet(c) {
    const lum = 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2],
        spread = Math.max(...c) - Math.min(...c),
        h = hueOf(c);
    if (lum < 0.13) return 'nigra';
    if (spread < 0.08) return 'pallida';
    return h < 25 || h >= 330 ? 'rubra' : h < 70 ? 'aurea' : h < 165 ? 'viridis' : h < 265 ? 'caerulea' : 'purpurea';
}

export const mix = (a, b, t) => a.map((x, i) => x + (b[i] - x) * t);

export function shiftHue([r, g, b], deg) {
    const a = (deg * Math.PI) / 180,
        k = 1 / Math.sqrt(3),
        c = Math.cos(a),
        s = Math.sin(a),
        dot = k * (r + g + b);
    const cross = [k * (b - g), k * (r - b), k * (g - r)];
    return [r, g, b].map((v, i) => Math.max(0, Math.min(1, v * c + cross[i] * s + k * dot * (1 - c))));
}

export function shuffled(list, r) {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(r() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

export const names = list => (list.length < 2 ? list.join('') : list.slice(0, -1).join(', ') + ' e ' + list.at(-1));
