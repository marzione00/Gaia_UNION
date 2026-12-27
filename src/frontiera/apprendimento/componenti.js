/** Le componenti principali (3.14.0): autovalori di una matrice simmetrica di ogni grandezza, punteggi, ricostruzioni, quante
 * tenerne. */
import { generatore } from '../probabilita.js';
import { media, somma } from '../statistica/descrivi.js';
import { mescola } from '../statistica/estrai.js';
import { scalare } from './classifica.js';

/** Autovalori e autovettori di una matrice simmetrica con le rotazioni di Jacobi, dal più grande. Ogni autovettore ha positiva
 * la sua coordinata più lunga. */
export function assiDi(S) {
    const n = S.length,
        A = S.map(r => [...r]),
        V = S.map((_, i) => S.map((__, j) => +(i === j)));
    for (let giro = 0; giro < 60; giro++) {
        let fuori = 0;
        for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) fuori += A[p][q] ** 2;
        if (fuori < 1e-22 * somma(A.map((r, i) => r[i] ** 2))) break;
        for (let p = 0; p < n; p++)
            for (let q = p + 1; q < n; q++) {
                if (Math.abs(A[p][q]) < 1e-300) continue;
                const theta = (A[q][q] - A[p][p]) / (2 * A[p][q]),
                    t = Math.sign(theta || 1) / (Math.abs(theta) + Math.hypot(theta, 1)),
                    c = 1 / Math.hypot(t, 1),
                    s = t * c;
                for (let k = 0; k < n; k++) {
                    const [a, b] = [A[k][p], A[k][q]];
                    A[k][p] = c * a - s * b;
                    A[k][q] = s * a + c * b;
                }
                for (let k = 0; k < n; k++) {
                    const [a, b] = [A[p][k], A[q][k]];
                    A[p][k] = c * a - s * b;
                    A[q][k] = s * a + c * b;
                    const [u, v] = [V[k][p], V[k][q]];
                    V[k][p] = c * u - s * v;
                    V[k][q] = s * u + c * v;
                }
            }
    }
    return A.map((r, i) => {
        const v = V.map(x => x[i]),
            capo = v.reduce((a, b) => (Math.abs(b) > Math.abs(a) + 1e-12 ? b : a), 0);
        return { valore: r[i], asse: v.map(x => (capo < 0 ? -x : x)) };
    }).sort((a, b) => b.valore - a.valore);
}
/** La matrice delle covarianze, con divisore n − 1. */
export function covarianze(X) {
    const m = X[0].map((_, j) => media(X.map(r => r[j])));
    return m.map((_, j) => m.map((__, k) => somma(X.map(r => (r[j] - m[j]) * (r[k] - m[k]))) / (X.length - 1)));
}
/** Le componenti di una tabella; con `pari` ogni colonna si divide prima per la sua deviazione. */
export function componenti(X, { pari = false } = {}) {
    const medie = X[0].map((_, j) => media(X.map(r => r[j]))),
        scale = medie.map((m, j) => (pari ? Math.sqrt(somma(X.map(r => (r[j] - m) ** 2)) / (X.length - 1)) || 1 : 1)),
        Z = X.map(r => r.map((v, j) => (v - medie[j]) / scale[j])),
        assi = assiDi(covarianze(Z)),
        totale = somma(assi.map(a => a.valore));
    return {
        medie,
        scale,
        assi: assi.map(a => a.asse),
        valori: assi.map(a => Math.max(0, a.valore)),
        quote: assi.map(a => Math.max(0, a.valore) / totale),
        punteggi: Z.map(z => assi.map(a => scalare(z, a.asse)))
    };
}
export const punteggiIn = (M, x) => {
    const z = x.map((v, j) => (v - M.medie[j]) / M.scale[j]);
    return M.assi.map(a => scalare(z, a));
};
/** La riga rifatta con le sole prime `quante` componenti. */
export const ricostruisci = (M, punteggi, quante) =>
    M.medie.map((m, j) => m + M.scale[j] * somma(M.assi.slice(0, quante).map((a, k) => punteggi[k] * a[j])));
/** La varianza lungo una direzione del piano, data in gradi. */
export const varianzaLungo = (P, gradi) => {
    const t = (gradi * Math.PI) / 180,
        s = P.map(([x, y]) => x * Math.cos(t) + y * Math.sin(t)),
        m = media(s);
    return somma(s.map(v => (v - m) ** 2)) / (s.length - 1);
};
/** Gli autovalori di tabelle senza legami, ottenute mescolando ogni colonna per conto suo: per ogni posto, il valore superato
 * da una su venti. */
export function dalCaso(X, { volte = 40, seme = 1, livello = 0.95 } = {}) {
    const r = generatore(seme),
        prove = Array.from({ length: volte }, () => {
            const colonne = X[0].map((_, j) =>
                mescola(
                    X.map(x => x[j]),
                    r
                )
            );
            return componenti(
                X.map((_, i) => colonne.map(c => c[i])),
                { pari: true }
            ).valori;
        });
    return X[0].map((_, k) => {
        const v = prove.map(p => p[k]).sort((a, b) => a - b);
        return v[Math.min(volte - 1, Math.ceil(livello * volte) - 1)];
    });
}
