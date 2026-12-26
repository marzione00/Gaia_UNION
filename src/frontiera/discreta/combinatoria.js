/** Contare (3.8.0): coefficienti binomiali, triangolo di Tartaglia, percorsi su una griglia, unioni di insiemi. */

/** C(n, k), esatto finché il risultato sta nei numeri interi del calcolatore. */
export function binomiale(n, k) {
    if (k < 0 || k > n) return 0;
    let c = 1;
    for (let i = 1; i <= Math.min(k, n - k); i++) c = Math.round((c * (n - i + 1)) / i);
    return c;
}
/** Le righe da 0 a n del triangolo, con i resti nella divisione per `modulo` se è dato. */
export function tartaglia(n, modulo = 0) {
    const righe = [[1]];
    while (righe.length <= n) {
        const prima = righe.at(-1);
        righe.push(
            Array.from({ length: prima.length + 1 }, (_, k) => {
                const somma = (prima[k - 1] || 0) + (prima[k] || 0);
                return modulo ? somma % modulo : somma;
            })
        );
    }
    return righe;
}
/** I percorsi dalla cima al posto k della riga n, ciascuno come elenco di passi: 0 a sinistra, 1 a destra. */
export function percorsi(n, k) {
    if (k < 0 || k > n) return [];
    if (!n) return [[]];
    return [...percorsi(n - 1, k).map(p => [...p, 0]), ...percorsi(n - 1, k - 1).map(p => [...p, 1])];
}
/** Gli elementi di tre insiemi divisi nelle sette zone, da quanti ne ha ciascuno e ciascuna intersezione. */
export function zone({ A, B, C, AB, AC, BC, ABC }) {
    const z = {
        soloAB: AB - ABC,
        soloAC: AC - ABC,
        soloBC: BC - ABC,
        ABC
    };
    z.soloA = A - z.soloAB - z.soloAC - ABC;
    z.soloB = B - z.soloAB - z.soloBC - ABC;
    z.soloC = C - z.soloAC - z.soloBC - ABC;
    z.unione = A + B + C - AB - AC - BC + ABC;
    z.possibile = Object.values(z).every(v => v >= 0);
    return z;
}
