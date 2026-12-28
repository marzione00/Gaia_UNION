/** Porte su più qubit (3.17.0): dove un circuito reversibile manda ogni configurazione, chi cambia davvero sotto un CNOT, che
 * cosa succede a uno scarto dimenticato, tutti i valori di una funzione in uno stato solo. Gli stati sono di circuiti.js. */
import { ampiezza, circuito, finale, probabilita } from '../circuiti.js';
import { c, cx } from '../calcolo.js';

/** Dove finisce ogni configurazione di partenza: la fila dei loro numeri, null se il circuito ne mescola qualcuna. */
export function destini(C) {
    const via = Array.from({ length: 2 ** C.n }, (_, i) => probabilita(finale(C, i)).findIndex(p => p > 1 - 1e-9));
    return via.includes(-1) ? null : via;
}
/** Dopo ogni porta, la configurazione in cui si trova chi è partito da ciascuna; la prima fila è la partenza. */
export const tragitti = C =>
    Array.from({ length: C.porte.length + 1 }, (_, k) => destini({ n: C.n, porte: C.porte.slice(0, k) }));

const R = Math.SQRT1_2;
/** Gli stati di un qubit con un nome, come coppie di ampiezze. */
export const STATI = {
    0: [c(1), c(0)],
    1: [c(0), c(1)],
    '+': [c(R), c(R)],
    '-': [c(R), c(-R)]
};
/** Due qubit indipendenti: il nome dello stato di quello di sinistra e di quello di destra. */
export function coppiaDi(sinistra, destra) {
    const v = STATI[sinistra].flatMap(a => STATI[destra].map(b => cx.per(a, b)));
    return { n: 2, re: v.map(z => z.re), im: v.map(z => z.im) };
}
/** I nomi dei due qubit, se lo stato è il prodotto di due stati con un nome, a meno di una fase comune; altrimenti null. */
export function nomiDi(s) {
    for (const a of Object.keys(STATI))
        for (const b of Object.keys(STATI)) {
            const v = coppiaDi(a, b),
                somma = v.re.reduce((t, x, i) => cx.piu(t, cx.per(c(x, -v.im[i]), ampiezza(s, i))), c(0));
            if (cx.modulo(somma) > 1 - 1e-9) return [a, b];
        }
    return null;
}

/** Le funzioni di due bit con cui si prova lo scarto: le porte che ne scrivono il valore nel qubit 1, partendo dai qubit 3
 * e 2, che portano gli ingressi. */
export const SCARTI = {
    parita: [
        { p: 'X', con: [3], su: 1 },
        { p: 'X', con: [2], su: 1 }
    ],
    entrambi: [{ p: 'X', con: [3, 2], su: 1 }],
    sinistro: [{ p: 'X', con: [3], su: 1 }]
};
/** Il valore passa dallo scarto al qubit 0, preparato in |−⟩; poi lo scarto si disfa oppure resta com'è, e i due ingressi si
 * leggono dopo una H ciascuno. */
export function conScarto(quale, disfa) {
    const calcola = SCARTI[quale],
        H = q => ({ p: 'H', su: q });
    return circuito(4, [
        { p: 'X', su: 0 },
        H(3),
        H(2),
        H(0),
        ...calcola,
        { p: 'X', con: [1], su: 0 },
        ...(disfa ? calcola.toReversed() : []),
        H(3),
        H(2)
    ]);
}
/** Le probabilità dei soli qubit elencati, dal più a sinistra. */
export function soltanto(s, quali) {
    const out = new Array(2 ** quali.length).fill(0);
    probabilita(s).forEach((p, i) => {
        out[quali.reduce((k, q) => 2 * k + ((i >> q) & 1), 0)] += p;
    });
    return out;
}

/** Tutti i valori di una funzione: `valori[x]` è f(x), con `uscita` bit; lo stato è la somma di |x⟩|f(x)⟩. */
export function tuttiIValori(valori, uscita) {
    const n = Math.log2(valori.length),
        re = new Float64Array(2 ** (n + uscita));
    valori.forEach((y, x) => {
        re[(x << uscita) | y] = 1 / Math.sqrt(valori.length);
    });
    return { n: n + uscita, re, im: new Float64Array(re.length) };
}
/** Il confronto di due stati con uno scambio controllato: la probabilità di leggere 0 sul controllo. */
export const confronto = ricoprimento => (1 + ricoprimento ** 2) / 2;
