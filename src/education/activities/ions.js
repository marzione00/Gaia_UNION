/** Formulas of the ionic compounds. */

// ---------- Ionic compounds: charges from the periodic group, neutral formula ----------
const SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };

export const chargeText = q => (Math.abs(q) === 1 ? '' : SUP[Math.abs(q)]) + (q > 0 ? '⁺' : '⁻');

export const signed = q => (q > 0 ? '+' : '−') + Math.abs(q);

const ELEMENTS = {
    Li: { article: 'il ', name: 'litio', group: 1, charge: 1 },
    Na: { article: 'il ', name: 'sodio', group: 1, charge: 1 },
    K: { article: 'il ', name: 'potassio', group: 1, charge: 1 },
    Mg: { article: 'il ', name: 'magnesio', group: 2, charge: 2 },
    Ca: { article: 'il ', name: 'calcio', group: 2, charge: 2 },
    Al: { article: 'l’', name: 'alluminio', group: 13, charge: 3 },
    N: { article: 'l’', name: 'azoto', group: 15, charge: -3 },
    O: { article: 'l’', name: 'ossigeno', group: 16, charge: -2 },
    S: { article: 'lo ', name: 'zolfo', group: 16, charge: -2 },
    F: { article: 'il ', name: 'fluoro', group: 17, charge: -1 },
    Cl: { article: 'il ', name: 'cloro', group: 17, charge: -1 }
};

const POLYATOMIC = {
    NH4: { symbol: 'NH₄', name: 'ammonio', charge: 1 },
    NO3: { symbol: 'NO₃', name: 'nitrato', charge: -1 },
    SO4: { symbol: 'SO₄', name: 'solfato', charge: -2 },
    OH: { symbol: 'OH', name: 'idrossido', charge: -1 }
};

export function ion(key) {
    if (Object.hasOwn(ELEMENTS, key)) return { key, symbol: key, polyatomic: false, ...ELEMENTS[key] };
    if (Object.hasOwn(POLYATOMIC, key)) return { key, polyatomic: true, group: null, ...POLYATOMIC[key] };
    throw Error('Ione sconosciuto');
}

export const ionLabel = i => i.symbol + chargeText(i.charge);

export const IONIC_CHALLENGES = Object.freeze(
    [
        { id: 'nacl', cation: 'Na', anion: 'Cl', name: 'cloruro di sodio' },
        { id: 'mgcl2', cation: 'Mg', anion: 'Cl', name: 'cloruro di magnesio' },
        { id: 'k2o', cation: 'K', anion: 'O', name: 'ossido di potassio' },
        { id: 'cao', cation: 'Ca', anion: 'O', name: 'ossido di calcio' },
        { id: 'al2o3', cation: 'Al', anion: 'O', name: 'ossido di alluminio' },
        { id: 'caf2', cation: 'Ca', anion: 'F', name: 'fluoruro di calcio' },
        { id: 'na2s', cation: 'Na', anion: 'S', name: 'solfuro di sodio' },
        { id: 'mg3n2', cation: 'Mg', anion: 'N', name: 'nitruro di magnesio' },
        { id: 'alf3', cation: 'Al', anion: 'F', name: 'fluoruro di alluminio' },
        { id: 'nh4cl', cation: 'NH4', anion: 'Cl', name: 'cloruro di ammonio' },
        { id: 'cano32', cation: 'Ca', anion: 'NO3', name: 'nitrato di calcio' },
        { id: 'al2so43', cation: 'Al', anion: 'SO4', name: 'solfato di alluminio' }
    ].map(c => Object.freeze(c))
);

export const ionicIds = new Set(IONIC_CHALLENGES.map(c => c.id));

const SUBS = '₀₁₂₃₄₅₆₇₈₉';

export function ionicFormula(cation, n, anion, m) {
    const part = (i, k) =>
        (i.polyatomic && k > 1 ? '(' + i.symbol + ')' : i.symbol) +
        (k > 1
            ? String(k)
                  .split('')
                  .map(d => SUBS[d])
                  .join('')
            : '');
    return part(cation, n) + part(anion, m);
}

const gcd = (a, b) => (b ? gcd(b, a % b) : a);

const GROUP_RULE = {
    1: 'ha un elettrone di valenza e lo cede: forma ioni +1',
    2: 'ha due elettroni di valenza e li cede: forma ioni +2',
    13: 'ha tre elettroni di valenza e li cede: forma ioni +3',
    15: 'ha cinque elettroni di valenza e ne acquista tre: forma ioni −3',
    16: 'ha sei elettroni di valenza e ne acquista due: forma ioni −2',
    17: 'ha sette elettroni di valenza e ne acquista uno: forma ioni −1'
};

/** qc, qa: charges chosen for cation and anion; n, m: how many of each in the formula unit. */
export function checkIonic(challenge, qc, qa, n, m) {
    const c = ion(challenge.cation),
        a = ion(challenge.anion);
    if (![n, m].every(k => Number.isInteger(k) && k >= 1 && k <= 4)) throw Error('Numero di ioni non valido');
    const why = i =>
        i.polyatomic
            ? `lo ione ${i.name} ${ionLabel(i)} ha carica ${signed(i.charge)}; la carica di uno ione poliatomico si impara insieme alla sua formula`
            : `${i.article}${i.name} (gruppo ${i.group}) ${GROUP_RULE[i.group]}`;
    if (qc !== c.charge) return { ok: false, message: `Carica del catione: ${why(c)}.` };
    if (qa !== a.charge) return { ok: false, message: `Carica dell’anione: ${why(a)}.` };
    const total = n * qc + m * qa;
    if (total !== 0)
        return {
            ok: false,
            message: `Carica totale: ${n} · (${signed(qc)}) + ${m} · (${signed(qa)}) = ${total > 0 ? '+' : '−'}${Math.abs(total)}. ${total > 0 ? 'Prevale la carica positiva: servono più anioni o meno cationi.' : 'Prevale la carica negativa: servono più cationi o meno anioni.'}`
        };
    const g = gcd(n, m);
    if (g > 1)
        return {
            ok: false,
            message: `Il composto è neutro, ma la formula di un composto ionico riporta il rapporto minimo fra gli ioni: dividi ${n} e ${m} per ${g}.`
        };
    const count = (k, i, q) =>
            `${k === 1 ? 'uno ione' : k + ' ioni'} ${ionLabel(i)} ${k === 1 ? 'porta' : 'portano'} ${signed(k * q)}`,
        first = count(n, c, qc);
    return {
        ok: true,
        formula: ionicFormula(c, n, a, m),
        message: `Esatto: ${ionicFormula(c, n, a, m)}, ${challenge.name}. ${first[0].toUpperCase() + first.slice(1)}, ${count(m, a, qa)}: la somma è zero.`
    };
}
