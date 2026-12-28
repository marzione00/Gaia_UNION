/** Un conto disegnato come un grafo (3.15.0): ogni nodo sa calcolare il proprio valore dagli ingressi e quanto ogni ingresso lo
 * fa cambiare. Percorrendolo all'indietro si ottengono le derivate del risultato rispetto a ogni nodo. */
import { sigmoide } from '../apprendimento/classifica.js';

/** Per ogni operazione il valore `f(ingressi)` e le derivate locali `d(ingressi, valore)`, una per ingresso. */
export const OPERAZIONI = {
    '+': { f: v => v.reduce((a, b) => a + b, 0), d: v => v.map(() => 1) },
    '×': { f: ([a, b]) => a * b, d: ([a, b]) => [b, a] },
    '−': { f: ([a, b]) => a - b, d: () => [1, -1] },
    '²': { f: ([a]) => a * a, d: ([a]) => [2 * a] },
    σ: { f: ([a]) => sigmoide(a), d: (_, s) => [s * (1 - s)] },
    tanh: { f: ([a]) => Math.tanh(a), d: (_, t) => [1 - t * t] },
    relu: { f: ([a]) => Math.max(0, a), d: ([a]) => [a > 0 ? 1 : 0] },
    exp: { f: ([a]) => Math.exp(a), d: (_, e) => [e] }
};
/** I nodi vanno elencati dopo i loro ingressi: `{ nome, valore }` per una foglia, `{ nome, op, da: [nomi] }` per un conto.
 * Il risultato è l'ultimo. Restituisce valori, derivate e il cammino all'indietro, freccia per freccia. */
export function calcola(nodi, sostituti = {}) {
    const valore = {},
        locali = {},
        derivata = {},
        cammino = [];
    for (const { nome, op, da, valore: v } of nodi) {
        if (!op) {
            valore[nome] = sostituti[nome] ?? v;
            continue;
        }
        const dentro = da.map(x => valore[x]);
        valore[nome] = OPERAZIONI[op].f(dentro);
        locali[nome] = OPERAZIONI[op].d(dentro, valore[nome]);
    }
    for (const { nome } of nodi) derivata[nome] = 0;
    derivata[nodi.at(-1).nome] = 1;
    for (const { nome, op, da } of nodi.toReversed())
        if (op)
            da.forEach((ingresso, k) => {
                const porta = derivata[nome] * locali[nome][k];
                derivata[ingresso] += porta;
                cammino.push({ da: nome, a: ingresso, locale: locali[nome][k], porta, somma: derivata[ingresso] });
            });
    return { valore, locali, derivata, cammino };
}
/** Le derivate rifatte per differenze: si sposta ogni foglia di poco nei due versi e si guarda il risultato. */
export function perDifferenze(nodi, h = 1e-5) {
    const fine = nodi.at(-1).nome,
        foglie = nodi.filter(n => !n.op);
    return Object.fromEntries(
        foglie.map(({ nome, valore }) => [
            nome,
            (calcola(nodi, { [nome]: valore + h }).valore[fine] - calcola(nodi, { [nome]: valore - h }).valore[fine]) /
                (2 * h)
        ])
    );
}
