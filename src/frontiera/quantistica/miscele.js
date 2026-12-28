/** Stati di cui si sa soltanto una parte (3.19.0). La matrice densità di un qubit è un punto dentro la sfera di Bloch: la media,
 * pesata, dei punti di una ricetta. Qui ci sono le ricette, la metà di una coppia, i rumori come deformazioni della palla e i
 * tempi con cui un qubit dimentica. */
import { normale, quantile } from '../statistica/distribuzioni.js';
import { lungo } from './osservabili.js';

/** Il punto che riassume una ricetta: coppie [peso, punto], con i pesi che sommano a uno. */
export const puntoDi = ricetta =>
    ricetta
        .reduce((s, [peso, v]) => s.map((x, k) => x + peso * v[k]), [0, 0, 0])
        .map(x => (Math.abs(x) < 1e-15 ? 0 : x));
/** Un punto della sezione che contiene |0⟩, |+⟩, |1⟩: gradi dalla verticale. */
export const sulBordo = gradi => {
    const a = (gradi * Math.PI) / 180;
    return [Math.sin(a), 0, Math.cos(a)];
};
/** La matrice densità del punto [x, y, z]: due quote sulla diagonale, l'accordo fra i due termini fuori. */
export const tabellaDi = ([x, y, z]) => ({ zero: (1 + z) / 2, uno: (1 - z) / 2, re: x / 2, im: y / 2 || 0 });
/** Quanto lo stato è nitido: 1 sulla superficie, un mezzo al centro. */
export const purezza = r => (1 + lungo(r) ** 2) / 2;
/** L'entropia in bit: nulla sulla superficie, un bit intero al centro. */
export function entropiaDi(r) {
    const p = Math.min(1, (1 + lungo(r)) / 2);
    return [p, 1 - p].reduce((s, q) => (q > 1e-15 ? s - q * Math.log2(q) : s), 0);
}
/** Quanto spesso, al meglio, si indovina quale di due stati ugualmente probabili è arrivato. */
export const siDistinguono = (r, s) => (1 + lungo(r.map((x, k) => x - s[k])) / 2) / 2;

/** La metà di sinistra di una coppia con ampiezze reali [a, b, c, d] per 00, 01, 10, 11. */
export const metaDi = ([a, b, c, d]) => [2 * (a * c + b * d), 0, a * a + b * b - c * c - d * d];
/** Chi ha l'altra metà la misura lungo una direzione: due esiti, ciascuno con la sua quota e lo stato che lascia a sinistra. */
export function ricettaLontana([a, b, c, d], gradi) {
    const t = (gradi * Math.PI) / 360;
    return [
        [Math.cos(t), Math.sin(t)],
        [-Math.sin(t), Math.cos(t)]
    ].map(([u, v]) => {
        const su = a * u + b * v,
            giu = c * u + d * v,
            quota = su * su + giu * giu;
        return [quota, quota < 1e-12 ? [0, 0, 0] : [(2 * su * giu) / quota, 0, (su * su - giu * giu) / quota]];
    });
}

/** Un rumore trasforma il punto r in k·r + t, coordinata per coordinata. `p` è la probabilità del guasto; per `caduta` è
 * quella di perdere l'energia. */
export const RUMORI = {
    /** X con probabilità p: 0 e 1 si scambiano. */
    scambio: p => ({ k: [1, 1 - 2 * p, 1 - 2 * p], t: [0, 0, 0] }),
    /** Z con probabilità p: il segno fra 0 e 1 si rovescia. */
    segno: p => ({ k: [1 - 2 * p, 1 - 2 * p, 1], t: [0, 0, 0] }),
    /** Con probabilità p lo stato si perde, e al suo posto resta il caso puro. */
    perdita: p => ({ k: [1 - p, 1 - p, 1 - p], t: [0, 0, 0] }),
    /** Con probabilità p chi sta in 1 cade in 0. */
    caduta: p => ({ k: [Math.sqrt(1 - p), Math.sqrt(1 - p), 1 - p], t: [0, 0, p] })
};
export const passaPer = ({ k, t }, r) => r.map((x, i) => k[i] * x + t[i]);
/** Lo stesso rumore, più volte di fila. */
export function ripeti(R, r, volte) {
    for (let i = 0; i < volte; i++) r = passaPer(R, r);
    return r;
}
/** La fedeltà media fra lo stato che entra e quello che esce, su tutta la superficie della sfera. */
export const fedeltaMedia = ({ k }) => 0.5 + (k[0] + k[1] + k[2]) / 6;

/** Un'attesa lunga t: l'energia si perde con il tempo T1, il segno con T2. */
export const attesa = (T1, T2, t) => {
    const g = Math.exp(-t / T1),
        f = Math.exp(-t / T2);
    return { k: [f, f, g], t: [0, 0, 1 - g] };
};
/** Il tempo dovuto ai soli disturbi del segno: 1/T2 = 1/(2·T1) + 1/Tφ. */
export const soloSegno = (T1, T2) => {
    const ritmo = 1 / T2 - 1 / (2 * T1);
    return ritmo > 1e-12 ? 1 / ritmo : Infinity;
};
export const insieme = (T1, Tsegno) => 1 / (1 / (2 * T1) + 1 / Tsegno);

/** Gli scarti di frequenza di n esecuzioni, disposti come una campana di larghezza uno. */
export const scarti = n => Array.from({ length: n }, (_, i) => quantile(normale.F, (i + 0.5) / n, [-8, 8]));
/** Gli angoli delle lancette dopo il tempo t: ognuna gira per conto suo. Con l'eco, a metà di `fine` un impulso le ribalta, e
 * chi correva davanti si trova dietro. */
export const ventaglio = (campana, larghezza, t, fine, eco) =>
    campana.map(z => {
        const d = z * larghezza;
        return eco && t > fine / 2 ? d * (t - fine / 2) - (d * fine) / 2 : d * t;
    });
/** Il contrasto che resta quando le lancette sono sparse a campana, e l'eco le riunisce soltanto alla fine. */
export const contrasto = (larghezza, t, fine, eco) => {
    const lontano = eco && t > fine / 2 ? fine - t : t;
    return Math.exp(-((larghezza * lontano) ** 2) / 2);
};
