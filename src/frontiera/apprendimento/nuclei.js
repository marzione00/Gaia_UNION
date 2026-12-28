/** Somiglianze al posto delle coordinate (3.14.0): i kernel, la strada più larga fra due classi, le previsioni con la loro
 * incertezza. */
import { somma } from '../statistica/descrivi.js';
import { avanti, cholesky, indietro, scalare } from './classifica.js';

/** Ogni kernel riceve i suoi numeri e restituisce una funzione di due punti. */
export const KERNEL = {
    lineare: () => (a, b) => scalare(a, b),
    polinomio:
        ({ grado = 2, costante = 1 } = {}) =>
        (a, b) =>
            (scalare(a, b) + costante) ** grado,
    gauss:
        ({ gamma = 1 } = {}) =>
        (a, b) =>
            Math.exp(-gamma * somma(a.map((v, j) => (v - b[j]) ** 2)))
};
export const tabella = (X, k) => X.map(a => X.map(b => k(a, b)));

/** La macchina a vettori di supporto, con etichette 1 e −1. A ogni passo si spostano insieme i due pesi che violano di più le
 * condizioni di ottimo, finché la violazione scende sotto `tolleranza`. `C` è il prezzo di un errore; con un valore enorme
 * gli errori sono vietati. */
export function vettoriDiSupporto(X, y, { C = 1, kernel = KERNEL.lineare(), tolleranza = 1e-4, giri = 200000 } = {}) {
    const n = X.length,
        K = tabella(X, kernel),
        a = new Array(n).fill(0),
        G = new Array(n).fill(-1);
    let fatti = 0,
        alto = 0,
        basso = 0;
    for (; fatti < giri; fatti++) {
        let i = -1,
            j = -1;
        alto = -Infinity;
        basso = Infinity;
        for (let t = 0; t < n; t++) {
            const v = -y[t] * G[t];
            if ((y[t] > 0 ? a[t] < C : a[t] > 0) && v > alto) [alto, i] = [v, t];
            if ((y[t] > 0 ? a[t] > 0 : a[t] < C) && v < basso) [basso, j] = [v, t];
        }
        if (i < 0 || j < 0 || alto - basso < tolleranza) break;
        const curva = Math.max(1e-12, K[i][i] + K[j][j] - 2 * K[i][j]);
        let d = (alto - basso) / curva;
        d = Math.min(d, y[i] > 0 ? C - a[i] : a[i], y[j] > 0 ? a[j] : C - a[j]);
        a[i] += y[i] * d;
        a[j] -= y[j] * d;
        for (let t = 0; t < n; t++) G[t] += y[t] * d * (K[t][i] - K[t][j]);
    }
    const b = (alto + basso) / 2,
        minimo = 1e-6 * Math.max(...a),
        supporto = a.map((v, t) => [v, t]).filter(([v]) => v > minimo),
        f = x => somma(supporto.map(([v, t]) => v * y[t] * kernel(X[t], x))) + b,
        // il quadrato della lunghezza del vettore perpendicolare alla strada
        lungo = somma(supporto.map(([v, t]) => v * y[t] * (f(X[t]) - b)));
    return {
        a,
        b,
        f,
        supporto: supporto.map(([, t]) => t),
        margine: 1 / Math.sqrt(lungo),
        giri: fatti,
        sbagliati: X.map((x, t) => [y[t] * f(x), t])
            .filter(([m]) => m < 0)
            .map(([, t]) => t)
    };
}
/** I pesi di una frontiera dritta, dai vettori di supporto. */
export const pesiDi = (X, y, M) => X[0].map((_, j) => somma(M.a.map((v, t) => v * y[t] * X[t][j])));

/** Il kernel dei processi gaussiani: due valori vicini, rispetto a `lunga`, si somigliano. */
export const liscio =
    ({ lunga = 1, alta = 1 } = {}) =>
    (a, b) =>
        alta ** 2 * Math.exp(-((a - b) ** 2) / (2 * lunga ** 2));
/** Una funzione sconosciuta vista in pochi punti: la previsione media e la deviazione dovunque, più quanto i dati sono
 * credibili con questi parametri. */
export function processo(x, y, { lunga = 1, alta = 1, rumore = 0.1, kernel = liscio({ lunga, alta }) } = {}) {
    const n = x.length,
        K = x.map((u, i) => x.map((v, j) => kernel(u, v) + (i === j ? rumore ** 2 + 1e-9 : 0))),
        L = cholesky(K),
        w = n ? indietro(L, avanti(L, y)) : [],
        credibile =
            -0.5 * somma(w.map((v, i) => v * y[i])) -
            somma(L.map((r, i) => Math.log(r[i]))) -
            (n / 2) * Math.log(2 * Math.PI);
    return {
        pesi: w,
        credibile,
        in(v) {
            const k = x.map(u => kernel(u, v)),
                z = avanti(L, k);
            return {
                media: somma(k.map((c, i) => c * w[i])),
                deviazione: Math.sqrt(Math.max(0, kernel(v, v) - somma(z.map(c => c * c))))
            };
        }
    };
}
