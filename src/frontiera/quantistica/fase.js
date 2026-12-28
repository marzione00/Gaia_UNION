/** Leggere una fase (3.18.0). Una porta U gira di 2πφ un suo stato proprio: con un qubit di controllo la fase diventa una
 * probabilità, con molti qubit diventa un numero scritto in base due. Le fasi sono in giri, da 0 a 1. */
import { generatore } from '../probabilita.js';
import { angoloRicerca } from './ricerca.js';

const GIRO = 2 * Math.PI,
    resto1 = v => ((v % 1) + 1) % 1;
/** La probabilità di leggere 0 sul controllo fra due H, dopo una rotazione di φ giri. Con `quarto` si gira prima di un
 * quarto indietro, e si legge il seno al posto del coseno. */
export const leggeZero = (fase, quarto = false) => (1 + Math.cos(GIRO * (fase - (quarto ? 0.25 : 0)))) / 2;
/** La distanza fra due fasi sul cerchio, in giri. */
export const lontanoDa = (a, b) => {
    const d = resto1(a - b);
    return Math.min(d, 1 - d);
};
/** La probabilità di leggere y con t qubit di controllo e fase φ: il quadrato di una somma geometrica. */
export function quotaFase(t, fase, y) {
    const N = 2 ** t,
        d = resto1(fase - y / N),
        s = Math.sin(Math.PI * d);
    return Math.abs(s) < 1e-12 ? 1 : (Math.sin(Math.PI * d * N) / (N * s)) ** 2;
}
export const leggiFase = (t, fase) => Array.from({ length: 2 ** t }, (_, y) => quotaFase(t, fase, y));
/** Con stati propri mescolati: ogni livello è [fase, peso], i pesi sommano a uno. */
export const leggiLivelli = (t, livelli) =>
    Array.from({ length: 2 ** t }, (_, y) => livelli.reduce((s, [f, p]) => s + p * quotaFase(t, f, y), 0));
/** Quanto spesso la lettura dista dalla fase meno di `errore` giri (o tanto quanto). */
export const entroErrore = (t, fase, errore) =>
    leggiFase(t, fase).reduce((s, p, y) => s + (lontanoDa(y / 2 ** t, fase) <= errore + 1e-12 ? p : 0), 0);
/** I qubit che bastano per avere m cifre giuste sbagliando al più con probabilità `rischio`. */
export const qubitPerCifre = (m, rischio) => m + Math.ceil(Math.log2(2 + 1 / (2 * rischio)));

/** Le cifre una alla volta con un solo controllo, dall'ultima: a ogni giro la fase si moltiplica per 2^j, si tolgono le
 * cifre già note e ciò che resta sta vicino a 0 o a mezzo giro. Restituisce i giri nell'ordine in cui si fanno. */
export function cifraPerCifra(m, fase, seme = 1) {
    const caso = generatore(seme),
        cifre = new Array(m).fill(0),
        giri = [];
    for (let j = m - 1; j >= 0; j--) {
        const grezza = resto1(fase * 2 ** j),
            // le cifre dopo la j-esima, già lette, valgono 0,0 c c c…
            nota = cifre.slice(j + 1).reduce((s, c, k) => s + c / 2 ** (k + 2), 0),
            corretta = resto1(grezza - nota),
            p0 = leggeZero(corretta),
            cifra = caso() < p0 ? 0 : 1;
        cifre[j] = cifra;
        giri.push({ j, potenza: 2 ** j, grezza, nota, corretta, p0, cifra });
    }
    return { cifre, giri, valore: cifre.reduce((s, c, k) => s + c / 2 ** (k + 1), 0) };
}
/** Le applicazioni di U: 2^t − 1 per la stima intera. */
export const usiDiU = t => 2 ** t - 1;

/** Contare le soluzioni senza cercarle: il passo di Grover gira di ±2θ, e la fase letta dà θ. */
export const livelliConteggio = (N, buoni) => {
    const f = angoloRicerca(N, buoni) / Math.PI;
    return [
        [f, 0.5],
        [resto1(-f), 0.5]
    ];
};
/** Il numero di soluzioni che corrisponde alla lettura y. */
export const soluzioniLette = (N, t, y) => N * Math.sin((Math.PI * y) / 2 ** t) ** 2;
