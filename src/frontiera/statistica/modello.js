/** Il modello lineare (3.13.0): i minimi quadrati con più colonne, l'errore di ogni coefficiente, le fasce attorno alla
 * retta, quanto pesa ogni osservazione. */
import { media, somma } from './descrivi.js';
import { effe, student, tDi } from './distribuzioni.js';

/** La fattorizzazione QR con le riflessioni di Householder, applicata a X e a y insieme. */
function riduci(X, y) {
    const n = X.length,
        p = X[0].length,
        A = X.map((r, i) => [...r, y[i]]);
    for (let j = 0; j < p; j++) {
        const norma = Math.hypot(...A.slice(j).map(r => r[j]));
        if (norma < 1e-10) return null;
        const segno = A[j][j] > 0 ? -norma : norma,
            v = A.map((r, i) => (i < j ? 0 : i === j ? r[j] - segno : r[j])),
            vv = somma(v.map(x => x * x));
        if (vv < 1e-300) continue;
        for (let k = j; k <= p; k++) {
            const c = (2 * somma(v.map((x, i) => x * A[i][k]))) / vv;
            for (let i = j; i < n; i++) A[i][k] -= c * v[i];
        }
    }
    return A.slice(0, p);
}
/** L'inversa di una matrice triangolare superiore. */
function inversa(R) {
    const p = R.length,
        U = R.map(() => new Array(p).fill(0));
    for (let j = 0; j < p; j++) {
        U[j][j] = 1 / R[j][j];
        for (let i = j - 1; i >= 0; i--) {
            let s = 0;
            for (let k = i + 1; k <= j; k++) s += R[i][k] * U[k][j];
            U[i][j] = -s / R[i][i];
        }
    }
    return U;
}
/** Adatta y = Xb. `X` ha una riga per osservazione e contiene anche la colonna di uno. Restituisce null se le colonne sono
 * dipendenti. Le leve dicono quanto un dato attira la previsione verso di sé, Cook quanto sposta tutte le altre. */
export function adatta(X, y) {
    const R = riduci(X, y);
    if (!R) return null;
    const n = X.length,
        p = X[0].length,
        U = inversa(R.map(r => r.slice(0, p))),
        b = U.map(r => somma(r.map((u, k) => u * R[k][p]))),
        attesi = X.map(r => somma(r.map((x, j) => x * b[j]))),
        residui = y.map((v, i) => v - attesi[i]),
        gradi = n - p,
        sqe = somma(residui.map(e => e * e)),
        s2 = gradi > 0 ? sqe / gradi : NaN,
        // l'inversa di X'X è U per la sua trasposta
        C = U.map(r => U.map(q => somma(r.map((u, k) => u * q[k])))),
        errori = C.map((r, j) => Math.sqrt(s2 * r[j])),
        t = b.map((v, j) => v / errori[j]),
        m = media(y),
        sqt = somma(y.map(v => (v - m) ** 2)),
        F = p > 1 ? (sqt - sqe) / (p - 1) / s2 : null,
        leve = X.map(r => somma(C.map((c, i) => r[i] * somma(c.map((x, j) => x * r[j])))));
    return {
        b,
        attesi,
        residui,
        gradi,
        sqe,
        sqt,
        s: Math.sqrt(s2),
        C,
        errori,
        t,
        p: t.map(x => 2 * student.F(-Math.abs(x), gradi)),
        R2: 1 - sqe / sqt,
        R2c: 1 - s2 / (sqt / (n - 1)),
        F,
        pF: F === null ? null : 1 - effe.F(F, p - 1, gradi),
        leve,
        standard: residui.map((e, i) => e / Math.sqrt(s2 * (1 - leve[i]))),
        cook: residui.map((e, i) => (e * e * leve[i]) / (p * s2 * (1 - leve[i]) ** 2))
    };
}
/** Le colonne di una retta o di un polinomio. */
export const colonneDi = (x, grado = 1) => x.map(v => Array.from({ length: grado + 1 }, (_, k) => v ** k));
/** In un punto: la previsione, quanto è incerta la media, quanto è incerto un dato nuovo. */
export function fascia(M, riga, livello = 0.95) {
    const q = tDi(livello, M.gradi),
        v = somma(M.C.map((c, i) => riga[i] * somma(c.map((x, j) => x * riga[j]))));
    return {
        y: somma(riga.map((x, j) => x * M.b[j])),
        media: q * M.s * Math.sqrt(v),
        dato: q * M.s * Math.sqrt(1 + v)
    };
}
/** Quanto si gonfia la varianza di ogni coefficiente perché le colonne si somigliano. La prima colonna è quella di uno. */
export const gonfiature = X =>
    X[0].slice(1).map((_, k) => {
        const M = adatta(
            X.map(r => r.filter((_, j) => j !== k + 1)),
            X.map(r => r[k + 1])
        );
        return M ? 1 / (1 - M.R2) : Infinity;
    });
