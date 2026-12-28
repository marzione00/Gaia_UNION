/** Le funzioni e i metodi già pronti del piccolo Python (3.10.0): quelli che servono a contare, cercare, ordinare, leggere un
 * testo. */
import { Sbaglio } from './leggi.js';
import {
    comeChiave,
    confronta,
    conto,
    dizionario,
    eIntero,
    elementi,
    eNumero,
    eTesto,
    indice,
    intervallo,
    lista,
    lunghezza,
    Oggetto,
    scritto,
    tupla,
    uguali
} from './valori.js';

const tutti = x => [...elementi(x)],
    numeroDa = x => {
        const s = String(x).trim();
        if (!/^[+-]?\d+$/.test(s)) throw new Sbaglio(`${scritto(x, true)} non si legge come numero intero`);
        return BigInt(s);
    },
    estremo = (v, segno) => {
        const x = v.length === 1 ? tutti(v[0]) : v;
        if (!x.length) throw new Sbaglio('il massimo e il minimo di una raccolta vuota mancano');
        return x.reduce((m, y) => (confronta(y, m) * segno > 0 ? y : m));
    };
/** L'ordinamento di Python lascia nell'ordine di partenza gli elementi uguali. */
const inOrdine = x => tutti(x).toSorted(confronta);
/** Arrotonda alla cifra pari quando il numero sta esattamente a metà. */
function arrotonda(x, cifre = null) {
    if (eIntero(x)) return x;
    if (cifre !== null) return Number(x.toFixed(Number(cifre)));
    const b = Math.floor(x),
        d = x - b;
    return BigInt(d < 0.5 || (d === 0.5 && b % 2 === 0) ? b : b + 1);
}
export const INCLUSE = {
    len: x => BigInt(lunghezza(x)),
    range: intervallo,
    abs: x => (x < 0 ? conto('-', 0n, x) : x),
    min: (...v) => estremo(v, -1),
    max: (...v) => estremo(v, 1),
    sum: x => tutti(x).reduce((a, b) => conto('+', a, b), 0n),
    int: x => (eNumero(x) ? (eIntero(x) ? BigInt(x) : BigInt(Math.trunc(x))) : numeroDa(x)),
    float: x => {
        const n = Number(x);
        if (eTesto(x) && (x.trim() === '' || Number.isNaN(n)))
            throw new Sbaglio(`${scritto(x, true)} non si legge come numero`);
        return n;
    },
    str: x => scritto(x),
    round: arrotonda,
    list: (x = lista([])) => lista(tutti(x)),
    tuple: x => tupla(tutti(x)),
    sorted: x => lista(inOrdine(x)),
    ord: x => BigInt(x.codePointAt(0)),
    chr: x => String.fromCodePoint(Number(x)),
    enumerate: x => lista(tutti(x).map((y, k) => tupla([BigInt(k), y]))),
    zip: (...v) => {
        const R = v.map(tutti);
        return lista(Array.from({ length: Math.min(...R.map(r => r.length)) }, (_, k) => tupla(R.map(r => r[k]))));
    }
};
const posto = (l, x) => {
    const k = l.v.findIndex(y => uguali(y, x));
    if (k < 0) throw new Sbaglio(`${scritto(x, true)} manca dalla lista`);
    return k;
};
/** Che cosa sa fare un oggetto: il primo argomento è l'oggetto stesso. */
const METODI = {
    lista: {
        append: (l, x) => (l.v.push(x), null),
        pop: (l, i = -1n) => l.v.splice(indice(l, i), 1)[0],
        insert: (l, i, x) => (l.v.splice(Number(i), 0, x), null),
        extend: (l, x) => (l.v.push(...tutti(x)), null),
        remove: (l, x) => (l.v.splice(posto(l, x), 1), null),
        index: (l, x) => BigInt(posto(l, x)),
        count: (l, x) => BigInt(l.v.filter(y => uguali(y, x)).length),
        sort: l => ((l.v = inOrdine(l)), null),
        reverse: l => (l.v.reverse(), null),
        copy: l => lista([...l.v])
    },
    dizionario: {
        get: (d, k, altrimenti = null) => d.v.get(comeChiave(k))?.[1] ?? altrimenti,
        keys: d => lista([...d.v.values()].map(([k]) => k)),
        values: d => lista([...d.v.values()].map(([, y]) => y)),
        items: d => lista([...d.v.values()].map(x => tupla(x))),
        pop: (d, k) => {
            const c = comeChiave(k),
                x = d.v.get(c);
            if (!x) throw new Sbaglio(`la chiave ${scritto(k, true)} manca`);
            d.v.delete(c);
            return x[1];
        }
    },
    testo: {
        lower: s => s.toLowerCase(),
        upper: s => s.toUpperCase(),
        strip: s => s.trim(),
        split: (s, x) => lista(x === undefined ? s.trim().split(/\s+/).filter(Boolean) : s.split(x)),
        join: (s, x) => tutti(x).join(s),
        replace: (s, a, b) => s.replaceAll(a, b),
        count: (s, x) => BigInt(s.split(x).length - 1),
        find: (s, x) => BigInt(s.indexOf(x)),
        startswith: (s, x) => s.startsWith(x),
        isdigit: s => /^\d+$/.test(s),
        isalpha: s => /^\p{L}+$/u.test(s)
    }
};
/** Aggiunge un tipo di oggetti con i loro metodi: così un laboratorio può dare al piccolo Python cose nuove da comandare. */
export const insegna = (tipo, metodi) => {
    METODI[tipo] = metodi;
};
export function metodo(x, nome) {
    const tipo = eTesto(x) ? 'testo' : x instanceof Oggetto ? x.tipo : null,
        f = tipo && Object.hasOwn(METODI[tipo] ?? {}, nome) ? METODI[tipo][nome] : null;
    if (!f) throw new Sbaglio(`${scritto(x, true)} non sa fare ${nome}`);
    return (...v) => f(x, ...v);
}
export { dizionario };
