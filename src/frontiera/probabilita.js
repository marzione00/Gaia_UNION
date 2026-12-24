/** I conti del caso (3.6.0): leggi discrete e continue, un generatore ripetibile, il teorema di Bayes, le tabelle congiunte,
 * l'entropia e il codice di Huffman. Funzioni pure, provate da tests/frontiera-motori.test.mjs. */

/** Numeri fra 0 e 1, sempre gli stessi con lo stesso seme. */
export function generatore(seme = 1) {
    let a = seme >>> 0;
    return () => {
        a = (a + 0x6d2b79f5) >>> 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

// ---------- Bayes ----------
/** La fiducia in un'ipotesi dopo un segnale: a priori, probabilità del segnale se l'ipotesi è vera e se è falsa. */
export function bayes(priore, vero, falso) {
    const si = priore * vero,
        no = (1 - priore) * falso,
        segnale = si + no;
    return {
        segnale,
        dopo: segnale ? si / segnale : 0,
        senza: 1 - segnale ? (priore * (1 - vero)) / (1 - segnale) : 0,
        rapporto: falso ? vero / falso : Infinity
    };
}

// ---------- Leggi ----------
const COEFF = [
    76.18009172947146, -86.50532032941677, 24.01409824083091, -1.231739572450155, 0.001208650973866179,
    -5.395239384953e-6
];
/** Il logaritmo di Γ(x), per x > 0. */
export function lgamma(x) {
    if (Number.isInteger(x) && x > 0 && x < 171) {
        let s = 0;
        for (let k = 2; k < x; k++) s += Math.log(k);
        return s;
    }
    let s = 1.000000000190015;
    COEFF.forEach((c, j) => {
        s += c / (x + 1 + j);
    });
    return -(x + 5.5) + (x + 0.5) * Math.log(x + 5.5) + Math.log((2.5066282746310005 * s) / x);
}
/** La ripartizione della normale standard, con dodici cifre: serie al centro, frazione continua nelle code. */
export function phi(z) {
    const d = Math.exp((-z * z) / 2) / Math.sqrt(2 * Math.PI),
        a = Math.abs(z);
    if (a > 38) return z < 0 ? 0 : 1;
    if (a < 4) {
        let t = z,
            s = z;
        for (let k = 1; k < 200 && Math.abs(t) > 1e-17; k++) {
            t *= (z * z) / (2 * k + 1);
            s += t;
        }
        return 0.5 + d * s;
    }
    let f = a;
    for (let k = 60; k > 0; k--) f = a + k / f;
    return z < 0 ? d / f : 1 - d / f;
}
const binomio = (n, k) => Math.exp(lgamma(n + 1) - lgamma(k + 1) - lgamma(n - k + 1)),
    intero = k => Number.isInteger(k);
/** Le leggi del laboratorio. `f` è la probabilità di un valore o la densità, `F` la ripartizione. */
export const LEGGI = {
    binomiale: {
        discreta: true,
        parametri: { n: 10, p: 0.5 },
        f: (k, { n, p }) =>
            !intero(k) || k < 0 || k > n
                ? 0
                : p <= 0
                  ? +(k === 0)
                  : p >= 1
                    ? +(k === n)
                    : binomio(n, k) * p ** k * (1 - p) ** (n - k),
        media: ({ n, p }) => n * p,
        varianza: ({ n, p }) => n * p * (1 - p),
        fine: ({ n }) => n
    },
    geometrica: {
        discreta: true,
        inizio: 1,
        parametri: { p: 0.25 },
        f: (k, { p }) => (!intero(k) || k < 1 ? 0 : p * (1 - p) ** (k - 1)),
        media: ({ p }) => 1 / p,
        varianza: ({ p }) => (1 - p) / p ** 2
    },
    poisson: {
        discreta: true,
        parametri: { m: 3 },
        f: (k, { m }) => (!intero(k) || k < 0 ? 0 : Math.exp(k * Math.log(m) - m - lgamma(k + 1))),
        media: ({ m }) => m,
        varianza: ({ m }) => m
    },
    uniforme: {
        parametri: { a: 0, b: 1 },
        f: (x, { a, b }) => (x >= a && x <= b ? 1 / (b - a) : 0),
        F: (x, { a, b }) => Math.min(1, Math.max(0, (x - a) / (b - a))),
        media: ({ a, b }) => (a + b) / 2,
        varianza: ({ a, b }) => (b - a) ** 2 / 12
    },
    esponenziale: {
        parametri: { m: 2 },
        f: (x, { m }) => (x < 0 ? 0 : Math.exp(-x / m) / m),
        F: (x, { m }) => (x < 0 ? 0 : 1 - Math.exp(-x / m)),
        media: ({ m }) => m,
        varianza: ({ m }) => m * m
    },
    normale: {
        parametri: { m: 0, s: 1 },
        f: (x, { m, s }) => Math.exp(-(((x - m) / s) ** 2) / 2) / (s * Math.sqrt(2 * Math.PI)),
        F: (x, { m, s }) => phi((x - m) / s),
        media: ({ m }) => m,
        varianza: ({ s }) => s * s
    }
};
/** P(X ≤ x). */
export function ripartizione(legge, x, q) {
    const L = LEGGI[legge];
    if (!L.discreta) return L.F(x, q);
    let s = 0;
    for (let k = L.inizio || 0; k <= Math.min(x, L.fine?.(q) ?? 1e5); k++) {
        const f = L.f(k, q);
        s += f;
        if (k > L.media(q) && f < 1e-17) break;
    }
    return Math.min(1, s);
}
/** P(da ≤ X ≤ a), con gli estremi compresi. */
export const fra = (legge, da, a, q) =>
    a < da
        ? 0
        : LEGGI[legge].discreta
          ? ripartizione(legge, Math.floor(a), q) - ripartizione(legge, Math.ceil(da) - 1, q)
          : LEGGI[legge].F(a, q) - LEGGI[legge].F(da, q);

// ---------- Estrazioni ----------
/** Le sorgenti delle medie: come si estrae un valore, media e scarto quadratico quando esistono. */
export const SORGENTI = {
    moneta: { estrai: r => +(r() < 0.5), media: 0.5, sigma: 0.5 },
    dado: { estrai: r => 1 + Math.floor(r() * 6), media: 3.5, sigma: Math.sqrt(35 / 12) },
    attesa: { estrai: r => -Math.log(1 - r()), media: 1, sigma: 1 },
    raro: { estrai: r => +(r() < 0.05), media: 0.05, sigma: Math.sqrt(0.0475) },
    pesante: { estrai: r => Math.tan(Math.PI * (r() - 0.5)), media: null, sigma: null }
};
/** Le medie progressive di una corsa: dopo 1, 2, … n estrazioni. */
export function corsa(sorgente, n, seme) {
    const r = generatore(seme),
        S = SORGENTI[sorgente];
    let s = 0;
    return Array.from({ length: n }, (_, k) => (s += S.estrai(r)) / (k + 1));
}
/** `quante` medie, ciascuna di n estrazioni. */
export function medie(sorgente, n, quante, seme) {
    const r = generatore(seme),
        S = SORGENTI[sorgente];
    return Array.from({ length: quante }, () => {
        let s = 0;
        for (let k = 0; k < n; k++) s += S.estrai(r);
        return s / n;
    });
}

// ---------- Due variabili ----------
/** Tutto ciò che una tabella congiunta dice: marginali, medie, varianze, covarianza, correlazione, indipendenza. */
export function congiunta(T, xs = T.map((_, i) => i), ys = T[0].map((_, j) => j)) {
    const tot = T.flat().reduce((a, b) => a + b, 0),
        P = T.map(r => r.map(p => p / tot)),
        px = P.map(r => r.reduce((a, b) => a + b, 0)),
        py = P[0].map((_, j) => P.reduce((a, r) => a + r[j], 0)),
        E = (v, p) => v.reduce((a, x, i) => a + x * p[i], 0);
    const mx = E(xs, px),
        my = E(ys, py),
        vx = E(
            xs.map(x => (x - mx) ** 2),
            px
        ),
        vy = E(
            ys.map(y => (y - my) ** 2),
            py
        ),
        cov = P.reduce((a, r, i) => a + r.reduce((b, p, j) => b + p * (xs[i] - mx) * (ys[j] - my), 0), 0);
    return {
        P,
        px,
        py,
        mx,
        my,
        vx,
        vy,
        cov,
        rho: vx * vy > 1e-15 ? cov / Math.sqrt(vx * vy) : 0,
        indipendenti: P.every((r, i) => r.every((p, j) => Math.abs(p - px[i] * py[j]) < 1e-9))
    };
}

// ---------- Informazione, in bit ----------
export const normalizza = p => {
    const s = p.reduce((a, b) => a + b, 0);
    return p.map(x => x / s);
};
export const entropia = p => p.reduce((s, x) => (x > 0 ? s - x * Math.log2(x) : s), 0);
/** Le cifre spese in media codificando con q ciò che segue p; infinite quando q dà zero a un esito possibile. */
export const incrociata = (p, q) => p.reduce((s, x, i) => (x > 0 ? s - x * Math.log2(q[i]) : s), 0);
export const divergenza = (p, q) => incrociata(p, q) - entropia(p);
export const mutua = T => {
    const { P, px, py } = congiunta(T);
    return entropia(px) + entropia(py) - entropia(P.flat());
};
/** Il codice di Huffman: le parole, una per simbolo. A parità di peso si uniscono i gruppi nati prima. */
export function huffman(p) {
    if (p.length === 1) return ['0'];
    let G = p.map((x, i) => ({ x, ordine: i, foglie: [i] })),
        n = p.length;
    const parole = p.map(() => '');
    while (G.length > 1) {
        G.sort((a, b) => a.x - b.x || a.ordine - b.ordine);
        const [a, b, ...resto] = G;
        for (const i of b.foglie) parole[i] = '0' + parole[i];
        for (const i of a.foglie) parole[i] = '1' + parole[i];
        G = [...resto, { x: a.x + b.x, ordine: n++, foglie: [...a.foglie, ...b.foglie] }];
    }
    return parole;
}
export const lunghezza = (p, parole) => p.reduce((s, x, i) => s + x * parole[i].length, 0);
