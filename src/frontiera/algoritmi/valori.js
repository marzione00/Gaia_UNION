/** I valori del piccolo Python (3.10.0) e i conti che ammettono. Gli interi sono esatti quanto si vuole, i numeri con la
 * virgola quelli della macchina; liste, tuple e dizionari sono oggetti con un'identità, che due nomi possono condividere. */
import { Sbaglio } from './leggi.js';

export class Oggetto {
    constructor(tipo, v) {
        this.tipo = tipo;
        this.v = v;
    }
}
export const lista = v => new Oggetto('lista', v),
    tupla = v => new Oggetto('tupla', v),
    /** Un dizionario tiene, per ogni chiave scritta, la chiave e il valore, nell'ordine in cui sono entrati. */
    dizionario = () => new Oggetto('dizionario', new Map());
export const eIntero = x => typeof x === 'bigint' || typeof x === 'boolean',
    eNumero = x => eIntero(x) || typeof x === 'number',
    eTesto = x => typeof x === 'string';
const intero = x => (typeof x === 'boolean' ? BigInt(x) : x);

/** Un numero con la virgola scritto come fa Python: `4.0`, `0.1`, `1e+16`. */
function reale(x) {
    if (Number.isNaN(x)) return 'nan';
    if (!Number.isFinite(x)) return x > 0 ? 'inf' : '-inf';
    const a = Math.abs(x);
    if (a && (a >= 1e16 || a < 1e-4)) return x.toExponential().replace(/e([+-])(\d)$/, 'e$10$2');
    return Number.isInteger(x) ? (Object.is(x, -0) ? '-0.0' : x.toFixed(1)) : String(x);
}
function fraVirgolette(s) {
    const t = s.replaceAll('\\', '\\\\').replaceAll('\n', '\\n').replaceAll('\t', '\\t');
    return s.includes("'") && !s.includes('"') ? `"${t}"` : `'${t.replaceAll("'", "\\'")}'`;
}
/** Il valore come lo stampa Python; dentro liste e dizionari i testi hanno le virgolette. */
export function scritto(x, dentro = false) {
    if (x === null) return 'None';
    if (x === true) return 'True';
    if (x === false) return 'False';
    if (typeof x === 'bigint') return String(x);
    if (typeof x === 'number') return reale(x);
    if (typeof x === 'string') return dentro ? fraVirgolette(x) : x;
    const v = () => x.v.map(y => scritto(y, true)).join(', ');
    switch (x.tipo) {
        case 'lista':
            return `[${v()}]`;
        case 'tupla':
            return `(${v()}${x.v.length === 1 ? ',' : ''})`;
        case 'dizionario':
            return `{${[...x.v.values()].map(([k, y]) => `${scritto(k, true)}: ${scritto(y, true)}`).join(', ')}}`;
        case 'intervallo':
            return `range(${x.da}, ${x.fino}${x.passo === 1n ? '' : `, ${x.passo}`})`;
    }
    return `<${x.nome}>`;
}
/** La chiave di un dizionario: due valori uguali danno la stessa scritta. Una lista può cambiare, e quindi non vale. */
export function comeChiave(x) {
    if (x instanceof Oggetto && x.tipo !== 'tupla') throw new Sbaglio('una lista o un dizionario come chiave');
    if (x instanceof Oggetto) return `(${x.v.map(comeChiave).join('|')})`;
    if (eNumero(x)) return `n${Number.isInteger(Number(x)) ? BigInt(x) : x}`;
    return typeof x + scritto(x);
}
export const vero = x => {
    if (x === null || x === false || x === '' || x === 0 || x === 0n) return false;
    if (!(x instanceof Oggetto)) return true;
    return x.tipo === 'dizionario' ? x.v.size > 0 : x.tipo === 'intervallo' ? quanti(x) > 0 : x.v.length > 0;
};
export function uguali(a, b) {
    if (eNumero(a) && eNumero(b))
        return Number(a) === Number(b) && (!eIntero(a) || !eIntero(b) || intero(a) === intero(b));
    if (!(a instanceof Oggetto) || !(b instanceof Oggetto) || a === b) return a === b;
    if (a.tipo !== b.tipo) return false;
    if (a.tipo === 'dizionario')
        return a.v.size === b.v.size && [...a.v].every(([k, [, y]]) => b.v.has(k) && uguali(y, b.v.get(k)[1]));
    return a.v.length === b.v.length && a.v.every((y, k) => uguali(y, b.v[k]));
}
/** -1, 0 o 1; le liste si confrontano dal primo elemento diverso. */
export function confronta(a, b) {
    if (eNumero(a) && eNumero(b)) return a < b ? -1 : a > b ? 1 : 0;
    if (eTesto(a) && eTesto(b)) {
        const [x, y] = [[...a], [...b]];
        for (let k = 0; k < Math.min(x.length, y.length); k++)
            if (x[k] !== y[k]) return x[k].codePointAt(0) < y[k].codePointAt(0) ? -1 : 1;
        return Math.sign(x.length - y.length);
    }
    if (a instanceof Oggetto && b instanceof Oggetto && a.tipo === b.tipo && Array.isArray(a.v)) {
        for (let k = 0; k < Math.min(a.v.length, b.v.length); k++)
            if (!uguali(a.v[k], b.v[k])) return confronta(a.v[k], b.v[k]);
        return Math.sign(a.v.length - b.v.length);
    }
    throw new Sbaglio(`${scritto(a, true)} e ${scritto(b, true)} si possono confrontare soltanto con ==`);
}
const perDifetto = (a, b) => {
    const q = a / b;
    return a % b !== 0n && a < 0n !== b < 0n ? q - 1n : q;
};
function fraInteri(segno, a, b) {
    switch (segno) {
        case '+':
            return a + b;
        case '-':
            return a - b;
        case '*':
            return a * b;
        case '//':
            return perDifetto(a, b);
        case '%':
            return a - b * perDifetto(a, b);
        case '/':
            return Number(a) / Number(b);
    }
    if (b > 4096n) throw new Sbaglio('una potenza troppo grande per questo laboratorio');
    return b < 0n ? Number(a) ** Number(b) : a ** b;
}
const fraReali = {
    '+': (a, b) => a + b,
    '-': (a, b) => a - b,
    '*': (a, b) => a * b,
    '/': (a, b) => a / b,
    '//': (a, b) => Math.floor(a / b),
    '%': (a, b) => a - b * Math.floor(a / b),
    '**': (a, b) => a ** b
};
/** Un'operazione aritmetica, o l'unione e la ripetizione di testi e liste. */
export function conto(segno, a, b) {
    if (eNumero(a) && eNumero(b)) {
        if (['/', '//', '%'].includes(segno) && Number(b) === 0) throw new Sbaglio('divisione per zero');
        return eIntero(a) && eIntero(b)
            ? fraInteri(segno, intero(a), intero(b))
            : fraReali[segno](Number(a), Number(b));
    }
    if (segno === '+' && eTesto(a) && eTesto(b)) return a + b;
    const stessi = a instanceof Oggetto && b instanceof Oggetto && a.tipo === b.tipo && Array.isArray(a.v);
    if (segno === '+' && stessi) return new Oggetto(a.tipo, [...a.v, ...b.v]);
    if (segno === '*' && eIntero(b)) {
        const n = Math.max(0, Number(b));
        if (eTesto(a)) return a.repeat(n);
        if (a.tipo === 'lista') return lista(Array.from({ length: n }, () => a.v).flat());
    }
    throw new Sbaglio(`${scritto(a, true)} ${segno} ${scritto(b, true)} manca di significato`);
}
/** Gli interi da `da` fino a `fino`, escluso. */
export function intervallo(...x) {
    const [da, fino, passo] = x.length === 1 ? [0n, x[0], 1n] : [x[0], x[1], x[2] ?? 1n];
    if (![da, fino, passo].every(eIntero)) throw new Sbaglio('range vuole numeri interi');
    if (passo === 0n) throw new Sbaglio('range con passo zero');
    return Object.assign(new Oggetto('intervallo', null), { da: intero(da), fino: intero(fino), passo: intero(passo) });
}
function quanti({ da, fino, passo }) {
    const n = passo > 0n ? perDifetto(fino - da + passo - 1n, passo) : perDifetto(da - fino - passo - 1n, -passo);
    return n < 0n ? 0 : Number(n);
}
export function lunghezza(x) {
    if (eTesto(x)) return [...x].length;
    if (x instanceof Oggetto && x.v !== undefined)
        return x.tipo === 'dizionario' ? x.v.size : x.tipo === 'intervallo' ? quanti(x) : x.v.length;
    throw new Sbaglio(`${scritto(x, true)} è senza lunghezza`);
}
/** Gli elementi uno dopo l'altro: di una lista si guarda sempre lo stato attuale, che il ciclo può cambiare. */
export function* elementi(x) {
    if (eTesto(x)) yield* x;
    else if (x instanceof Oggetto && x.tipo === 'intervallo')
        for (let k = 0, n = quanti(x); k < n; k++) yield x.da + BigInt(k) * x.passo;
    else if (x instanceof Oggetto && x.tipo === 'dizionario') for (const [k] of [...x.v.values()]) yield k;
    else if (x instanceof Oggetto && Array.isArray(x.v)) for (let k = 0; k < x.v.length; k++) yield x.v[k];
    else throw new Sbaglio(`${scritto(x, true)} è senza elementi da percorrere`);
}
/** Il posto indicato da un indice, che può contare dal fondo. */
export function indice(x, i) {
    if (!eIntero(i)) throw new Sbaglio(`un posto è un numero intero: ${scritto(i, true)}`);
    const n = lunghezza(x),
        k = Number(i) < 0 ? Number(i) + n : Number(i);
    if (k < 0 || k >= n) throw new Sbaglio(`posto ${i} fuori: gli elementi sono ${n}`);
    return k;
}
