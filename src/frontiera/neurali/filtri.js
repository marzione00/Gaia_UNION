/** Filtri che scorrono su un'immagine (3.15.0): la somma pesata di una finestra, le misure che ne escono, i conti di una fila
 * di strati, la rete addestrata sulle cifre. Un'immagine è un elenco di righe. */
import { reteDeiFiltri } from './pesi.js';
import { uscite } from './densa.js';

/** I filtri scritti a mano, con ciò che cercano. */
export const FILTRI = {
    verticali: [
        [-1, 0, 1],
        [-2, 0, 2],
        [-1, 0, 1]
    ],
    orizzontali: [
        [-1, -2, -1],
        [0, 0, 0],
        [1, 2, 1]
    ],
    contorno: [
        [-1, -1, -1],
        [-1, 8, -1],
        [-1, -1, -1]
    ],
    media: [
        [1 / 9, 1 / 9, 1 / 9],
        [1 / 9, 1 / 9, 1 / 9],
        [1 / 9, 1 / 9, 1 / 9]
    ],
    identita: [
        [0, 0, 0],
        [0, 1, 0],
        [0, 0, 0]
    ]
};
/** Quanto resta di un lato lungo `n` dopo una finestra di `k`, con `bordo` zeri per parte e un passo di `passo`. */
export const resta = (n, k, { bordo = 0, passo = 1 } = {}) => Math.floor((n + 2 * bordo - k) / passo) + 1;

/** I prodotti di una sola posizione, uno per casella del filtro. Fuori dal foglio c'è zero. */
export const finestra = (I, F, r, c) =>
    F.flatMap((riga, i) => riga.map((peso, j) => ({ peso, tono: I[r + i]?.[c + j] ?? 0 })));
/** Il filtro scorre su tutto il foglio e scrive una mappa. */
export function scorri(I, F, { bordo = 0, passo = 1 } = {}) {
    const k = F.length;
    return Array.from({ length: resta(I.length, k, { bordo, passo }) }, (_, r) =>
        Array.from({ length: resta(I[0].length, k, { bordo, passo }) }, (_, c) =>
            finestra(I, F, r * passo - bordo, c * passo - bordo).reduce((s, { peso, tono }) => s + peso * tono, 0)
        )
    );
}
/** Il valore più alto (o la media) di ogni riquadro di lato k. */
export const riduci = (I, k = 2, modo = 'massimo') =>
    Array.from({ length: Math.floor(I.length / k) }, (_, r) =>
        Array.from({ length: Math.floor(I[0].length / k) }, (_, c) => {
            const v = Array.from({ length: k * k }, (_, q) => I[r * k + Math.floor(q / k)][c * k + (q % k)]);
            return modo === 'massimo' ? Math.max(...v) : v.reduce((a, b) => a + b, 0) / v.length;
        })
    );

/** Una fila di strati su un'immagine: per ognuno le misure, i pesi, le moltiplicazioni, quanto foglio vede un'uscita. Uno
 * strato è { tipo: 'filtri', k, quanti, bordo, passo } oppure { tipo: 'riduci', k } oppure { tipo: 'densa', quanti }. */
export function misura({ alto, largo, canali }, strati) {
    let [h, l, c] = [alto, largo, canali],
        vede = 1,
        salto = 1;
    return strati.map(s => {
        const prima = [h, l, c];
        let pesi = 0,
            conti = 0;
        if (s.tipo === 'densa') {
            pesi = (h * l * c + 1) * s.quanti;
            conti = h * l * c * s.quanti;
            [h, l, c] = [1, 1, s.quanti];
            vede = Math.max(alto, largo);
        } else {
            const { k, passo = s.tipo === 'riduci' ? k : 1, bordo = 0 } = s;
            [h, l] = [resta(h, k, { bordo, passo }), resta(l, k, { bordo, passo })];
            if (s.tipo === 'filtri') {
                pesi = (k * k * c + 1) * s.quanti;
                conti = k * k * c * s.quanti * h * l;
                c = s.quanti;
            }
            vede += (k - 1) * salto;
            salto *= passo;
        }
        return { tipo: s.tipo, prima, dopo: [h, l, c], pesi, conti, vede: Math.min(vede, Math.max(alto, largo)) };
    });
}

/** Mette una cifra di otto per otto (toni fra 0 e 1) in un foglio di dodici, spostata dal centro di dx e dy. */
export function posa(toni, dx = 0, dy = 0, lato = 12) {
    const F = Array.from({ length: lato }, () => new Array(lato).fill(0)),
        b = (lato - 8) / 2;
    toni.forEach((t, k) => {
        const r = b + dy + Math.floor(k / 8),
            c = b + dx + (k % 8);
        if (r >= 0 && r < lato && c >= 0 && c < lato) F[r][c] = t;
    });
    return F;
}
/** Il passaggio in avanti della rete a filtri: le mappe di ogni strato e i dieci punteggi. */
export function guardaFoglio(foglio, rete = reteDeiFiltri()) {
    const n = foglio.length;
    let mappe = [Float64Array.from(foglio.flat())];
    const tutte = [];
    for (const { escono, k, F, b } of rete.strati) {
        const entrano = mappe.length;
        mappe = Array.from({ length: escono }, (_, f) => {
            const m = new Float64Array(n * n);
            for (let r = 0; r < n; r++)
                for (let c = 0; c < n; c++) {
                    let s = b[f];
                    for (let e = 0; e < entrano; e++)
                        for (let i = 0; i < k; i++) {
                            const y = r + i - 1;
                            if (y < 0 || y >= n) continue;
                            for (let j = 0; j < k; j++) {
                                const x = c + j - 1;
                                if (x >= 0 && x < n) s += F[((f * entrano + e) * k + i) * k + j] * mappe[e][y * n + x];
                            }
                        }
                    m[r * n + c] = s > 0 ? s : 0;
                }
            return m;
        });
        tutte.push(mappe);
    }
    const massimi = mappe.map(m => Math.max(...m)),
        punteggi = Array.from(uscite({ strati: [rete.fine], attivazione: 'lineare' }, massimi));
    return { mappe: tutte, massimi, punteggi };
}
/** Il posto del valore più alto. */
export const vince = v => v.indexOf(Math.max(...v));
