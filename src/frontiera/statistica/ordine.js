/** Usare soltanto l'ordine dei dati (3.13.0): ranghi, test di Mann e Whitney, di Wilcoxon, di Kruskal e Wallis, correlazione
 * fra ranghi. Le probabilità esatte vengono contando tutti gli ordini possibili. */
import { phi } from '../probabilita.js';
import { correlazione, media, ordinati, somma } from './descrivi.js';
import { chi, student } from './distribuzioni.js';

/** Il posto di ogni dato nella fila; chi è alla pari divide i posti. */
export function ranghi(v) {
    const o = ordinati(v);
    return v.map(x => (o.indexOf(x) + o.lastIndexOf(x)) / 2 + 1);
}
const pari = v => {
    const conta = new Map();
    for (const x of v) conta.set(x, (conta.get(x) ?? 0) + 1);
    return somma([...conta.values()].map(t => t ** 3 - t));
};
/** Quante scelte di `n` posti fra `n + m` danno ogni valore di U. */
function modiU(n, m) {
    const W = Array.from({ length: n + 1 }, () => new Array(n * m + 1).fill(0));
    W[0][0] = 1;
    // si aggiunge un posto alla volta: preso dal primo gruppo, supera tutti quelli del secondo già passati
    for (let posto = 0; posto < n + m; posto++)
        for (let presi = Math.min(n, posto + 1); presi >= 1; presi--) {
            const altri = posto - (presi - 1);
            if (altri < 0 || altri > m) continue;
            for (let u = n * m; u >= altri; u--) W[presi][u] += W[presi - 1][u - altri];
        }
    return W[n];
}
/** Il test di Mann e Whitney. U conta le coppie in cui il primo gruppo supera il secondo, metà per ogni parità. */
export function mannWhitney(a, b) {
    const [n, m] = [a.length, b.length],
        U = somma(a.map(x => somma(b.map(y => (x > y ? 1 : x === y ? 0.5 : 0))))),
        N = n + m,
        T = pari([...a, ...b]),
        sigma = Math.sqrt(((n * m) / 12) * (N + 1 - T / (N * (N - 1)))),
        z = (Math.max(0, Math.abs(U - (n * m) / 2) - 0.5) * Math.sign(U - (n * m) / 2)) / sigma,
        campana = 2 * phi(-Math.abs(z));
    if (T || n * m > 900) return { U, quota: U / (n * m), z, p: campana, esatto: false };
    const modi = modiU(n, m),
        meno = Math.min(U, n * m - U),
        p = Math.min(1, (2 * somma(modi.slice(0, meno + 1))) / somma(modi));
    return { U, quota: U / (n * m), z, p, esatto: true };
}
/** Il test dei ranghi con segno di Wilcoxon sulle differenze di coppie. */
export function segnati(d) {
    const v = d.filter(x => x !== 0),
        n = v.length,
        R = ranghi(v.map(Math.abs)),
        W = somma(R.filter((_, i) => v[i] > 0)),
        massimo = (n * (n + 1)) / 2;
    if (new Set(v.map(Math.abs)).size < n) {
        const sigma = Math.sqrt((n * (n + 1) * (2 * n + 1)) / 24 - pari(v.map(Math.abs)) / 48),
            z = Math.max(0, Math.abs(W - massimo / 2) - 0.5) / sigma;
        return { W, n, p: 2 * phi(-z), esatto: false };
    }
    const modi = new Array(massimo + 1).fill(0);
    modi[0] = 1;
    for (let k = 1; k <= n; k++) for (let w = massimo; w >= k; w--) modi[w] += modi[w - k];
    const meno = Math.min(W, massimo - W);
    return { W, n, p: Math.min(1, (2 * somma(modi.slice(0, meno + 1))) / 2 ** n), esatto: true };
}
/** Kruskal e Wallis: l'analisi della varianza fatta sui ranghi. */
export function kruskal(gruppi) {
    const tutti = gruppi.flat(),
        N = tutti.length,
        R = ranghi(tutti);
    let da = 0;
    const medie = gruppi.map(g => media(R.slice(da, (da += g.length)))),
        H =
            ((12 / (N * (N + 1))) * somma(gruppi.map((g, i) => g.length * (medie[i] - (N + 1) / 2) ** 2))) /
            (1 - pari(tutti) / (N ** 3 - N));
    return { H, gradi: gruppi.length - 1, medie, p: 1 - chi.F(H, gruppi.length - 1) };
}
/** La correlazione fra i ranghi, di Spearman. */
export function spearman(x, y) {
    const rho = correlazione(ranghi(x), ranghi(y)),
        g = x.length - 2,
        t = rho * Math.sqrt(g / (1 - rho * rho));
    return { rho, t, p: Math.abs(rho) > 1 - 1e-12 ? 0 : 2 * student.F(-Math.abs(t), g) };
}
