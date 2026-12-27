/** Estrazioni a caso ripetibili (3.13.0). Ogni funzione riceve `r`, un generatore di numeri fra 0 e 1. */
import { generatore } from '../probabilita.js';

export { generatore };
export const estraiNormale = (r, m = 0, s = 1) =>
    m + s * Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());
export const estraiAttesa = (r, m = 1) => -m * Math.log(1 - r());
export const estraiArrivi = (r, m) => {
    let k = 0,
        p = r();
    for (const fine = Math.exp(-m); p > fine; k++) p *= r();
    return k;
};
/** Un campione da una delle forme usate nei laboratori, tutte con media 0 e deviazione 1, tranne `code`, più larga. */
export const FORME = {
    campana: r => estraiNormale(r),
    piatta: r => Math.sqrt(12) * (r() - 0.5),
    storta: r => estraiAttesa(r) - 1,
    code: r => (r() < 0.9 ? estraiNormale(r) : estraiNormale(r, 0, 6))
};
export const campione = (r, n, estrai) => Array.from({ length: n }, () => estrai(r));
/** Una copia in ordine casuale. */
export function mescola(v, r) {
    const o = [...v];
    for (let k = o.length - 1; k > 0; k--) {
        const j = Math.floor(r() * (k + 1));
        [o[k], o[j]] = [o[j], o[k]];
    }
    return o;
}
/** n valori ripescati con ripetizione. */
export const ripesca = (v, r, n = v.length) => Array.from({ length: n }, () => v[Math.floor(r() * v.length)]);
/** k numeri diversi fra 1 e N, in ordine crescente. */
export function senzaRipetere(r, N, k) {
    const presi = new Set();
    while (presi.size < k) presi.add(1 + Math.floor(r() * N));
    return [...presi].sort((a, b) => a - b);
}
