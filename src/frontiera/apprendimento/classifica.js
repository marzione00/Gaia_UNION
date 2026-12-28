/** Dividere in classi (3.14.0): il voto dei vicini, la regressione logistica, la soglia con i suoi errori, più classi
 * insieme, probabilità da tarare. */
import { media, somma } from '../statistica/descrivi.js';

export const distanza = (a, b) => Math.hypot(...a.map((v, j) => v - b[j]));
export const sigmoide = z => (z >= 0 ? 1 / (1 + Math.exp(-z)) : Math.exp(z) / (1 + Math.exp(z)));
/** log(1 + e^z) senza traboccare. */
export const addolcita = z => (z > 0 ? z + Math.log1p(Math.exp(-z)) : Math.log1p(Math.exp(z)));
export const scalare = (a, b) => somma(a.map((v, j) => v * b[j]));

/** Il voto dei k punti più vicini: quanti per ogni classe. A pari distanza vale l'ordine dei dati. */
export function vicini(X, y, x, k, { classi = 2, tranne = -1 } = {}) {
    const voti = new Array(classi).fill(0),
        chi = X.map((p, i) => [distanza(p, x), i])
            .filter(([, i]) => i !== tranne)
            .sort((a, b) => a[0] - b[0] || a[1] - b[1])
            .slice(0, k)
            .map(([, i]) => i);
    for (const i of chi) voti[y[i]]++;
    return { voti, chi, classe: voti.indexOf(Math.max(...voti)) };
}
/** La quota di errori lasciando fuori un punto alla volta. */
export const erroreVicini = (X, y, k) => media(X.map((x, i) => +(vicini(X, y, x, k, { tranne: i }).classe !== y[i])));
export const erroreSuiVisti = (X, y, k) => media(X.map((x, i) => +(vicini(X, y, x, k).classe !== y[i])));

/** Risolve un sistema simmetrico e definito positivo con la fattorizzazione di Cholesky. */
export function cholesky(A) {
    const n = A.length,
        L = A.map(() => new Array(n).fill(0));
    for (let i = 0; i < n; i++)
        for (let j = 0; j <= i; j++) {
            let s = A[i][j];
            for (let k = 0; k < j; k++) s -= L[i][k] * L[j][k];
            if (i === j) {
                if (s <= 0) return null;
                L[i][i] = Math.sqrt(s);
            } else L[i][j] = s / L[j][j];
        }
    return L;
}
/** Le due sostituzioni: prima L z = b, poi la trasposta. */
export const avanti = (L, b) => {
    const z = [];
    for (let i = 0; i < b.length; i++) z.push((b[i] - somma(z.map((v, k) => v * L[i][k]))) / L[i][i]);
    return z;
};
export const indietro = (L, z) => {
    const n = z.length,
        x = new Array(n).fill(0);
    for (let i = n - 1; i >= 0; i--) {
        let s = z[i];
        for (let k = i + 1; k < n; k++) s -= L[k][i] * x[k];
        x[i] = s / L[i][i];
    }
    return x;
};
export const risolviPositivo = (A, b) => {
    const L = cholesky(A);
    return L && indietro(L, avanti(L, b));
};

/** La sorpresa media di un modello logistico, in nat, senza il freno. */
export const sorpresa = (X, y, b) =>
    media(
        X.map((x, i) => {
            const z = scalare(x, b);
            return addolcita(z) - y[i] * z;
        })
    );
/** Regressione logistica con il metodo di Newton. `X` contiene la colonna di uno; il freno la lascia libera. Se le classi si
 * separano con una retta e il freno è zero i coefficienti crescono senza fine: ci si ferma e lo si dice. */
export function logistica(X, y, { freno = 0, giri = 60 } = {}) {
    const p = X[0].length;
    let b = new Array(p).fill(0),
        fermo = false,
        fatti = 0;
    const obiettivo = v => X.length * sorpresa(X, y, v) + (freno / 2) * somma(v.slice(1).map(c => c * c));
    for (; fatti < giri && !fermo; fatti++) {
        const q = X.map(x => sigmoide(scalare(x, b))),
            g = b.map((c, j) => somma(X.map((x, i) => (q[i] - y[i]) * x[j])) + (j ? freno * c : 0)),
            H = b.map((_, j) =>
                b.map(
                    (__, k) =>
                        somma(X.map((x, i) => q[i] * (1 - q[i]) * x[j] * x[k])) +
                        (j === k ? (j ? freno : 0) + 1e-10 : 0)
                )
            ),
            passo = risolviPositivo(H, g);
        if (!passo) break;
        let quanto = 1;
        const prima = obiettivo(b),
            prova = () => b.map((c, j) => c - quanto * passo[j]);
        while (quanto > 1e-6 && obiettivo(prova()) > prima + 1e-12) quanto /= 2;
        b = prova();
        fermo = Math.max(...passo.map(Math.abs)) < 1e-9;
    }
    return { b, fermo, giri: fatti, sorpresa: sorpresa(X, y, b), p: x => sigmoide(scalare(x, b)) };
}

/** Le quattro caselle a una soglia, con le quote che se ne ricavano. Chi raggiunge la soglia viene dichiarato positivo. */
export function caselle(punteggi, y, soglia) {
    let [VP, FP, FN, VN] = [0, 0, 0, 0];
    punteggi.forEach((s, i) => (s >= soglia ? (y[i] ? VP++ : FP++) : y[i] ? FN++ : VN++));
    const quota = (a, b) => (a + b ? a / (a + b) : NaN),
        precisione = quota(VP, FP),
        richiamo = quota(VP, FN);
    return {
        VP,
        FP,
        FN,
        VN,
        precisione,
        richiamo,
        falsi: quota(FP, VN),
        giuste: (VP + VN) / y.length,
        F1: (2 * VP) / (2 * VP + FP + FN)
    };
}
/** I punti [falsi allarmi, richiamo] della curva, una soglia dopo l'altra, da «nessuno» a «tutti». */
export function curvaRoc(punteggi, y) {
    const soglie = [...new Set(punteggi)].sort((a, b) => b - a);
    return [
        [0, 0],
        ...soglie.map(s => {
            const c = caselle(punteggi, y, s);
            return [c.falsi, c.richiamo];
        })
    ];
}
/** La probabilità che un positivo abbia un punteggio più alto di un negativo, con i pari a metà: l'area sotto la curva. */
export function area(punteggi, y) {
    const P = punteggi.filter((_, i) => y[i]),
        N = punteggi.filter((_, i) => !y[i]);
    return somma(P.flatMap(p => N.map(q => (p > q ? 1 : p === q ? 0.5 : 0)))) / (P.length * N.length);
}
/** Il costo medio per caso di una soglia, e la soglia che lo rende minimo fra i punteggi visti. */
export const costo = (punteggi, y, soglia, { allarme, mancato }) => {
    const { FP, FN } = caselle(punteggi, y, soglia);
    return (FP * allarme + FN * mancato) / y.length;
};
export function sogliaMigliore(punteggi, y, costi) {
    const prove = [...new Set(punteggi), Infinity].map(s => [costo(punteggi, y, s, costi), s]);
    return prove.sort((a, b) => a[0] - b[0] || b[1] - a[1])[0][1];
}

/** Dai punteggi alle probabilità di più classi; la temperatura le avvicina o le allontana. */
export function morbide(z, temperatura = 1) {
    const m = Math.max(...z),
        e = z.map(v => Math.exp((v - m) / temperatura)),
        s = somma(e);
    return e.map(v => v / s);
}
/** Un classificatore a più classi lineare, addestrato con la discesa del gradiente su tutti i dati, con inerzia. Restituisce
 * una matrice con una riga di pesi per classe, la costante in fondo. */
export function piuClassi(X, y, classi, { freno = 0.01, passo = 0.5, giri = 150, inerzia = 0.9 } = {}) {
    const n = X.length,
        p = X[0].length + 1,
        R = X.map(x => [...x, 1]),
        W = Array.from({ length: classi }, () => new Array(p).fill(0)),
        V = W.map(r => [...r]);
    for (let g = 0; g < giri; g++) {
        const G = W.map(r => r.map((w, j) => (j < p - 1 ? freno * w : 0)));
        for (let i = 0; i < n; i++) {
            const q = morbide(W.map(r => scalare(r, R[i])));
            for (let c = 0; c < classi; c++) {
                const e = (q[c] - (y[i] === c)) / n;
                for (let j = 0; j < p; j++) G[c][j] += e * R[i][j];
            }
        }
        for (let c = 0; c < classi; c++)
            for (let j = 0; j < p; j++) {
                V[c][j] = inerzia * V[c][j] - passo * G[c][j];
                W[c][j] += V[c][j];
            }
    }
    return W;
}
export const punteggiDi = (W, x) => W.map(r => scalare(r, [...x, 1]));
/** Righe: la classe vera. Colonne: quella dichiarata. */
export function confusione(vere, dette, classi) {
    const T = Array.from({ length: classi }, () => new Array(classi).fill(0));
    vere.forEach((v, i) => T[v][dette[i]]++);
    return T;
}
/** Le previsioni divise secondo quanto si dicono sicure: per ogni fascia la sicurezza media e la quota di risposte giuste.
 * `scarto` è la distanza media fra le due, pesata con il numero dei casi. */
export function taratura(sicurezze, giuste, fasce = 10) {
    const F = Array.from({ length: fasce }, (_, k) => {
        const chi = sicurezze.map((_, i) => i).filter(i => Math.min(fasce - 1, Math.floor(sicurezze[i] * fasce)) === k);
        return {
            da: k / fasce,
            a: (k + 1) / fasce,
            quanti: chi.length,
            detta: chi.length ? media(chi.map(i => sicurezze[i])) : NaN,
            vera: chi.length ? media(chi.map(i => +giuste[i])) : NaN
        };
    });
    return {
        fasce: F,
        scarto: somma(F.filter(f => f.quanti).map(f => f.quanti * Math.abs(f.detta - f.vera))) / sicurezze.length
    };
}
