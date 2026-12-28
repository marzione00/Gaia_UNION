/** I pesi già pronti delle reti piccole (3.15.0), scritti da tools/neurali/addestra.py: due segni per numero, su 4096 livelli.
 * Qui si leggono e si trasformano in reti. */
import CIFRE from './pesi/cifre.js';
import CODICE from './pesi/codice.js';
import DENSA from './pesi/densa.js';
import FILTRI from './pesi/filtri.js';
import INDUZIONE from './pesi/induzione.js';

const SEGNI = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/',
    POSTO = Object.fromEntries(Array.from(SEGNI, (s, k) => [s, k]));
function numeri({ testo, grande }) {
    const v = new Float64Array(testo.length / 2);
    for (let k = 0; k < v.length; k++)
        v[k] = (((POSTO[testo[2 * k]] * 64 + POSTO[testo[2 * k + 1]]) / 4095) * 2 - 1) * grande;
    return v;
}
/** Le righe di una tabella: in numpy la prima misura conta gli ingressi, la seconda le uscite. */
const righe = p => {
    const [n, m] = p.forma,
        v = numeri(p);
    return Array.from({ length: n }, (_, i) => v.slice(i * m, (i + 1) * m));
};
/** Uno strato denso nella forma di densa.js, che vuole una riga per neurone. */
function strato(tabella, spinte) {
    const T = righe(tabella),
        [entrano, escono] = tabella.forma,
        W = new Float64Array(entrano * escono);
    T.forEach((r, i) => r.forEach((v, j) => (W[j * entrano + i] = v)));
    return { entrano, escono, W, b: numeri(spinte) };
}
const una = f => {
    let pronta = null;
    return () => (pronta ??= f());
};
/** Legge una cifra di 64 toni fra 0 e 1. */
export const reteDelleCifre = una(() => ({
    larghe: [64, 32, 10],
    attivazione: 'relu',
    strati: [strato(CIFRE.W1, CIFRE.b1), strato(CIFRE.W2, CIFRE.b2)]
}));
/** Legge un foglio di 12 per 12, ma ha visto le cifre soltanto al centro. */
export const reteDelFoglio = una(() => ({
    larghe: [144, 24, 10],
    attivazione: 'relu',
    strati: [strato(DENSA.W1, DENSA.b1), strato(DENSA.W2, DENSA.b2)]
}));
/** Tre strati di filtri, il massimo di ogni mappa, dieci uscite. */
export const reteDeiFiltri = una(() => ({
    strati: [
        [FILTRI.F1, FILTRI.c1],
        [FILTRI.F2, FILTRI.c2],
        [FILTRI.F3, FILTRI.c3]
    ].map(([F, c]) => {
        const [escono, entrano, k] = F.forma;
        return { escono, entrano, k, F: numeri(F), b: numeri(c) };
    }),
    fine: strato(FILTRI.U, FILTRI.u)
}));
/** Un codificatore da 64 toni a due numeri e un disegnatore che torna indietro. */
export const reteDelCodice = una(() => ({
    codifica: {
        larghe: [64, 40, 2],
        attivazione: 'tanh',
        strati: [strato(CODICE.A1, CODICE.a1), strato(CODICE.M, CODICE.m)]
    },
    disegna: {
        larghe: [2, 40, 64],
        attivazione: 'tanh',
        strati: [strato(CODICE.D1, CODICE.d1), strato(CODICE.D2, CODICE.d2)]
    }
}));
/** Due strati di sola attenzione che continuano un pezzo già visto. */
export const reteDelSeguito = una(() => ({
    simboli: righe(INDUZIONE.E),
    posti: righe(INDUZIONE.P),
    teste: ['1', '2'].map(k => ({
        Q: righe(INDUZIONE['Q' + k]),
        K: righe(INDUZIONE['K' + k]),
        V: righe(INDUZIONE['V' + k]),
        O: righe(INDUZIONE['O' + k])
    })),
    fine: righe(INDUZIONE.U)
}));
