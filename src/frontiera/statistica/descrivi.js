/** Riassumere un gruppo di dati (3.13.0): centri, dispersioni, quantili, forma, colonne di un istogramma, curva di densità
 * e correlazione. */
import { normale } from './distribuzioni.js';

export const somma = v => v.reduce((a, b) => a + b, 0);
export const media = v => somma(v) / v.length;
/** Gli scarti al quadrato divisi per n − 1, oppure per n con `togli` 0. */
export const varianza = (v, togli = 1) => {
    const m = media(v);
    return somma(v.map(x => (x - m) ** 2)) / (v.length - togli);
};
export const deviazione = (v, togli = 1) => Math.sqrt(varianza(v, togli));
export const ordinati = v => [...v].sort((a, b) => a - b);

/** Il quantile p con l'interpolazione usata da R e da NumPy: posizione (n − 1)p fra i dati in fila. */
export function quantileDi(v, p) {
    const o = ordinati(v),
        k = (o.length - 1) * p,
        i = Math.floor(k);
    return i + 1 < o.length ? o[i] + (k - i) * (o[i + 1] - o[i]) : o[i];
}
export const mediana = v => quantileDi(v, 0.5);
/** La mediana delle distanze dalla mediana. */
export const scartoMediano = v => {
    const m = mediana(v);
    return mediana(v.map(x => Math.abs(x - m)));
};
export const asimmetria = v => {
    const m = media(v),
        s = deviazione(v, 0);
    return media(v.map(x => ((x - m) / s) ** 3));
};
/** I cinque numeri di una scatola, i baffi fermi a una volta e mezza la sua larghezza e i dati che restano oltre. */
export function scatola(v) {
    const [q1, q2, q3] = [0.25, 0.5, 0.75].map(p => quantileDi(v, p)),
        passo = 1.5 * (q3 - q1),
        dentro = ordinati(v).filter(x => x >= q1 - passo && x <= q3 + passo);
    return {
        q1,
        q2,
        q3,
        baffi: [dentro[0], dentro.at(-1)],
        oltre: v.filter(x => x < q1 - passo || x > q3 + passo)
    };
}

/** Le colonne di un istogramma: ogni classe comprende l'estremo sinistro. */
export function istogramma(v, largo, inizio = 0) {
    const classe = x => Math.floor((x - inizio) / largo + 1e-9),
        k = v.map(classe),
        [prima, ultima] = [Math.min(...k), Math.max(...k)];
    return Array.from({ length: ultima - prima + 1 }, (_, i) => ({
        da: inizio + (prima + i) * largo,
        a: inizio + (prima + i + 1) * largo,
        quanti: k.filter(x => x === prima + i).length
    }));
}
/** La larghezza suggerita da Freedman e Diaconis: due scarti fra quartili divisi per la radice cubica di n. */
export const larghezza = v => (2 * (quantileDi(v, 0.75) - quantileDi(v, 0.25))) / Math.cbrt(v.length);
/** Una campana di larghezza h su ogni dato, poi la media delle campane. */
export const densita = (v, h) => x => media(v.map(y => normale.f((x - y) / h))) / h;
/** La larghezza delle campane suggerita da Silverman. */
export const finestra = v =>
    0.9 *
    Math.min(deviazione(v), (quantileDi(v, 0.75) - quantileDi(v, 0.25)) / 1.34 || deviazione(v)) *
    v.length ** -0.2;

export function correlazione(x, y) {
    const [mx, my] = [media(x), media(y)],
        xy = somma(x.map((a, i) => (a - mx) * (y[i] - my)));
    return xy / Math.sqrt(somma(x.map(a => (a - mx) ** 2)) * somma(y.map(b => (b - my) ** 2)));
}
/** La retta dei minimi quadrati: intercetta e pendenza. */
export function retta(x, y) {
    const [mx, my] = [media(x), media(y)],
        b = somma(x.map((a, i) => (a - mx) * (y[i] - my))) / somma(x.map(a => (a - mx) ** 2));
    return [my - b * mx, b];
}
