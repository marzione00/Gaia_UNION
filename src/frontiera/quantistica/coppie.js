/** Due e tre qubit (3.16.0): la tabella delle ampiezze e il suo legame, le coppie misurate lontano, il gioco di Clauser, Horne,
 * Shimony e Holt, le tre domande di Greenberger, Horne e Zeilinger nella versione di Mermin. */
import { generatore } from '../probabilita.js';

/** Quanto due qubit con ampiezze reali [a, b, c, d] sono legati: due volte il determinante della tabella, da 0 a 1. Con il
 * legame vengono la lunghezza del vettore di Bloch di ognuno e i due pesi della scomposizione di Schmidt. */
export function legame([a, b, c, d]) {
    const quanto = Math.min(1, 2 * Math.abs(a * d - b * c)),
        lunghezza = Math.sqrt(1 - quanto * quanto);
    return { quanto, lunghezza, pesi: [(1 + lunghezza) / 2, (1 - lunghezza) / 2] };
}
/** I due fattori di una tabella senza legame, oppure null. */
export function fattori([a, b, c, d]) {
    if (Math.abs(a * d - b * c) > 1e-9) return null;
    const riga = Math.hypot(a, b) > Math.hypot(c, d) ? [a, b] : [c, d],
        destra = riga.map(v => v / Math.hypot(...riga)),
        sinistra = [a * destra[0] + b * destra[1], c * destra[0] + d * destra[1]];
    return { sinistra, destra };
}
/** Le quattro probabilità ++, +−, −+, −− per due qubit con ampiezze reali, misurati nel piano x z con strumenti girati di α e β
 * gradi sulla sfera. */
export function esitiCoppia([a, b, c, d], alfa, beta) {
    const base = g => {
            const t = (g * Math.PI) / 360;
            return [
                [Math.cos(t), Math.sin(t)],
                [-Math.sin(t), Math.cos(t)]
            ];
        },
        [A, B] = [base(alfa), base(beta)];
    return [0, 1].flatMap(i =>
        [0, 1].map(j => (A[i][0] * (B[j][0] * a + B[j][1] * b) + A[i][1] * (B[j][0] * c + B[j][1] * d)) ** 2)
    );
}
/** La correlazione: quanto spesso concordano meno quanto spesso discordano. */
export const correlazione = ([pp, pm, mp, mm]) => pp + mm - pm - mp;
export const COPPIA = [Math.SQRT1_2, 0, 0, Math.SQRT1_2];
/** `quante` coppie misurate una alla volta: i quattro conteggi. */
export function misuraCoppie(quote, quante, seme = 1) {
    const r = generatore(seme),
        conti = [0, 0, 0, 0];
    for (let k = 0; k < quante; k++) {
        let x = r(),
            i = 0;
        while (i < 3 && x >= quote[i]) x -= quote[i++];
        conti[i]++;
    }
    return conti;
}

// ---------- il gioco ----------
/** Le domande sono due bit; si vince se le risposte sono diverse quando le domande sono 1 e 1, uguali altrimenti. */
export const DOMANDE = [
    [0, 0],
    [0, 1],
    [1, 0],
    [1, 1]
];
/** Una strategia fissata in anticipo: [a0, a1, b0, b1], una risposta per ogni domanda. Dice in quali casi vince. */
export const vinceConAccordo = ([a0, a1, b0, b1]) =>
    DOMANDE.map(([x, y]) => ([a0, a1][x] !== [b0, b1][y]) === (x === 1 && y === 1));
/** Le sedici strategie possibili, dalla migliore. */
export const STRATEGIE_GIOCO = Array.from({ length: 16 }, (_, k) => [3, 2, 1, 0].map(j => (k >> j) & 1))
    .map(s => ({ s, vinte: vinceConAccordo(s).filter(Boolean).length }))
    .sort((p, q) => q.vinte - p.vinte);
/** Una coppia intrecciata, misurata con strumenti girati di a0 o a1 e di b0 o b1 gradi sulla sfera: la probabilità di
 * vincere per ogni domanda. */
export const vinceConCoppia = ([a0, a1, b0, b1]) =>
    DOMANDE.map(([x, y]) => {
        const E = Math.cos((([a0, a1][x] - [b0, b1][y]) * Math.PI) / 180);
        return (1 + (x && y ? -E : E)) / 2;
    });
/** Il limite di chi si accorda in anticipo e quello della meccanica quantistica. */
export const LIMITI_GIOCO = [0.75, Math.cos(Math.PI / 8) ** 2];

// ---------- tre lontani ----------
/** Le quattro prove ammesse: ogni strumento ha un interruttore su 1 (la misura lungo x) o su 2 (lungo y). Con due
 * interruttori su 2 le luci rosse sono sempre dispari, con 1 1 1 sono sempre pari. */
export const PROVE_A_TRE = [
    [1, 1, 1],
    [1, 2, 2],
    [2, 1, 2],
    [2, 2, 1]
];
/** Quante prove rispetta chi ha deciso prima le sei risposte, scritte come rosso (1) o verde (0) per ogni interruttore:
 * [[prima con 1, prima con 2], ...]. */
export const rispetta = risposte =>
    PROVE_A_TRE.map((prova, k) => {
        const rossi = prova.reduce((s, i, j) => s + risposte[j][i - 1], 0);
        return rossi % 2 === (k === 0 ? 0 : 1);
    });
/** Gli esiti possibili di una prova su uno stato GHZ, tutti e quattro ugualmente probabili. */
export const esitiTre = prova =>
    Array.from({ length: 8 }, (_, k) => [(k >> 2) & 1, (k >> 1) & 1, k & 1]).filter(
        e => (e[0] + e[1] + e[2]) % 2 === (prova.join('') === '111' ? 0 : 1)
    );
