/** Reticoli e crittografia (3.24.0): basi nel piano e la loro riduzione, sistemi lineari con un errore piccolo, il cifrario di
 * Regev con la probabilità esatta di sbagliare, i polinomi e le misure di ML-KEM. */
import { resto } from '../discreta/modulare.js';
import { generatore } from '../probabilita.js';

const punto = (u, v) => u[0] * v[0] + u[1] * v[1],
    meno = (u, m, v) => [u[0] - m * v[0], u[1] - m * v[1]],
    intero = x => Math.round(x) + 0;
export const lunghezzaDi = v => Math.hypot(...v);
/** L'area della maglia: la stessa per ogni base dello stesso reticolo. */
export const maglia = (u, v) => Math.abs(u[0] * v[1] - u[1] * v[0]);
/** Quanto una base è storta: 1 se è ad angolo retto, di più se i vettori sono lunghi e quasi allineati. */
export const storta = (u, v) => (lunghezzaDi(u) * lunghezzaDi(v)) / maglia(u, v);
/** La riduzione di Lagrange e Gauss: al più lungo si toglie il multiplo intero del più corto che lo accorcia di più. */
export function riduci(u, v) {
    const passi = [{ u, v, m: null }];
    for (let k = 0; k < 60; k++) {
        if (lunghezzaDi(u) > lunghezzaDi(v)) [u, v] = [v, u];
        const m = intero(punto(u, v) / punto(u, u));
        if (!m) {
            passi.push({ u, v, m: 0 });
            break;
        }
        v = meno(v, m, u);
        passi.push({ u, v, m });
    }
    return passi;
}
/** Il punto del reticolo ottenuto arrotondando le coordinate del bersaglio nella base data. */
export function arrotonda(u, v, t) {
    const d = u[0] * v[1] - u[1] * v[0],
        x = intero((t[0] * v[1] - t[1] * v[0]) / d),
        y = intero((u[0] * t[1] - u[1] * t[0]) / d);
    return { x, y, p: [x * u[0] + y * v[0], x * u[1] + y * v[1]] };
}
/** Il punto davvero più vicino: si cerca attorno all'arrotondamento fatto con la base ridotta. */
export function vicino(u, v, t) {
    const { u: a, v: b } = riduci(u, v).at(-1),
        { p } = arrotonda(a, b, t);
    let meglio = p;
    for (let i = -2; i <= 2; i++)
        for (let j = -2; j <= 2; j++) {
            const q = [p[0] + i * a[0] + j * b[0], p[1] + i * a[1] + j * b[1]];
            if (Math.hypot(q[0] - t[0], q[1] - t[1]) < Math.hypot(meglio[0] - t[0], meglio[1] - t[1]) - 1e-9)
                meglio = q;
        }
    return meglio;
}

/** Il rappresentante di a fra −q/2 e q/2. */
export const centrato = (a, q) => {
    const r = resto(a, q);
    return r > q / 2 ? r - q : r;
};
/** L'errore piccolo: `eta` monete con segno più meno altre `eta`, fra −eta ed eta. */
export const errorePiccolo = (caso, eta) => {
    let e = 0;
    for (let k = 0; k < eta; k++) e += +(caso() < 0.5) - +(caso() < 0.5);
    return e;
};
/** `quanti` equazioni a·s + e ≡ b modulo q su un segreto dato. */
export function campioni({ q, segreto, eta, quanti, seme = 1 }) {
    const caso = generatore(seme);
    return Array.from({ length: quanti }, () => {
        const a = segreto.map(() => Math.floor(caso() * q)),
            e = errorePiccolo(caso, eta);
        return {
            a,
            e,
            b: resto(
                a.reduce((s, x, k) => s + x * segreto[k], e),
                q
            )
        };
    });
}
/** Gli scarti di un segreto provato: piccoli tutti insieme soltanto per quello vero. */
export const residui = (equazioni, prova, q) =>
    equazioni.map(({ a, b }) => centrato(b - a.reduce((s, x, k) => s + x * prova[k], 0), q));
/** Per ogni coppia (s₁, s₂) la somma dei quadrati degli scarti e se tutti stanno entro eta. */
export function graduatoria(equazioni, q, eta) {
    return Array.from({ length: q * q }, (_, k) => {
        const s = [k % q, Math.floor(k / q)],
            r = residui(equazioni, s, q);
        return { s, somma: r.reduce((t, x) => t + x * x, 0), regge: r.every(x => Math.abs(x) <= eta) };
    });
}

/** Una chiave di Regev: m equazioni pubbliche e il segreto che le spiega. */
export function chiaveRegev({ q, n, m, eta, seme = 1 }) {
    const caso = generatore(seme + 1000),
        segreto = Array.from({ length: n }, () => Math.floor(caso() * q));
    return { q, segreto, pubblica: campioni({ q, segreto, eta, quanti: m, seme }) };
}
/** Un bit cifrato: la somma di un gruppo di equazioni scelto a sorte, più mezzo giro se il bit è 1. */
export function cifraRegev({ q, pubblica }, bit, caso) {
    const scelte = pubblica.map(() => caso() < 0.5),
        u = pubblica[0].a.map((_, j) =>
            resto(
                pubblica.reduce((s, { a }, i) => s + (scelte[i] ? a[j] : 0), 0),
                q
            )
        ),
        v = resto(pubblica.reduce((s, { b }, i) => s + (scelte[i] ? b : 0), 0) + bit * Math.floor(q / 2), q);
    return { u, v, scelte };
}
/** Chi ha il segreto toglie u·s: resta l'errore, oppure l'errore più mezzo giro. */
export function decifraRegev({ q, segreto }, { u, v }) {
    const resta = resto(v - u.reduce((s, x, j) => s + x * segreto[j], 0), q);
    return { resta, bit: +(Math.abs(centrato(resta, q)) > q / 4) };
}
/** La legge della somma di m errori, ciascuno preso con probabilità un mezzo: le probabilità da −m·eta a m·eta. */
export function leggeSomma(m, eta) {
    const binomiale = Array.from({ length: 2 * eta + 1 }, (_, k) => {
            let c = 1;
            for (let j = 0; j < k; j++) c = (c * (2 * eta - j)) / (j + 1);
            return c / 4 ** eta;
        }),
        uno = binomiale.map((p, k) => p / 2 + (k === eta ? 0.5 : 0));
    let legge = [1];
    for (let i = 0; i < m; i++) {
        const nuova = new Array(legge.length + 2 * eta).fill(0);
        legge.forEach((p, a) => uno.forEach((r, b) => (nuova[a + b] += p * r)));
        legge = nuova;
    }
    return legge;
}
/** La probabilità che la somma degli errori superi un quarto di giro e il bit venga letto male. */
export const guastoRegev = ({ q, m, eta }) =>
    leggeSomma(m, eta).reduce((s, p, k) => s + (Math.abs(k - m * eta) > q / 4 ? p : 0), 0);

/** Il prodotto di due polinomi modulo xⁿ + 1, con i coefficienti modulo q: una potenza che supera n rientra cambiata di segno. */
export function perPolinomi(a, b, q) {
    const n = a.length,
        r = new Array(n).fill(0);
    a.forEach((x, i) =>
        b.forEach((y, j) => {
            const k = (i + j) % n;
            r[k] = resto(r[k] + (i + j < n ? 1 : -1) * x * y, q);
        })
    );
    return r;
}
/** La matrice di «moltiplica per a»: ogni colonna è la precedente spinta in giù, con un segno cambiato. */
export const matriceDelPolinomio = a =>
    a.map((_, i) => a.map((_, j) => (i >= j ? { k: i - j, segno: 1 } : { k: a.length + i - j, segno: -1 })));
/** Le tre taglie di ML-KEM (FIPS 203): k polinomi per lato, ampiezze degli errori, bit tenuti nel messaggio cifrato. `fallisce`
 * è l'esponente in base due della probabilità di un errore di decifratura. */
export const MLKEM = [
    { nome: 'ML-KEM-512', k: 2, eta1: 3, du: 10, dv: 4, categoria: 1, fallisce: -138.8 },
    { nome: 'ML-KEM-768', k: 3, eta1: 2, du: 10, dv: 4, categoria: 3, fallisce: -164.8 },
    { nome: 'ML-KEM-1024', k: 4, eta1: 2, du: 11, dv: 5, categoria: 5, fallisce: -174.8 }
];
/** I byte della chiave pubblica, di quella segreta e del messaggio cifrato, e quanti ne servirebbero per la matrice intera senza la
 * struttura dei polinomi. */
export const misureMlkem = ({ k, du, dv }) => ({
    pubblica: 384 * k + 32,
    segreta: 768 * k + 96,
    cifrato: 32 * (du * k + dv),
    semplice: ((256 * k) ** 2 * 12) / 8
});
