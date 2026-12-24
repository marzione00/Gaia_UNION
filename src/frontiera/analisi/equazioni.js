/** Equazioni differenziali: soluzioni numeriche passo dopo passo e l'oscillatore smorzato e forzato.
 *
 * Un sistema è una funzione f(t, y) che riceve l'istante e l'elenco dei valori e restituisce l'elenco delle derivate. */

const piu = (y, k, h) => y.map((v, i) => v + h * k[i]);

/** Un passo di Runge e Kutta del quarto ordine. */
export function passo(f, t, y, h) {
    const k1 = f(t, y),
        k2 = f(t + h / 2, piu(y, k1, h / 2)),
        k3 = f(t + h / 2, piu(y, k2, h / 2)),
        k4 = f(t + h, piu(y, k3, h));
    return y.map((v, i) => v + (h / 6) * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]));
}

/** I punti [t, ...y] da t0 a t1, anche all'indietro. Si ferma quando un valore supera `tetto` o smette di esistere. */
export function traiettoria(f, t0, y0, t1, { passi = 400, tetto = 1e6 } = {}) {
    const h = (t1 - t0) / passi,
        punti = [[t0, ...y0]];
    let y = y0;
    for (let k = 0; k < passi; k++) {
        y = passo(f, t0 + k * h, y, h);
        if (!y.every(v => Math.abs(v) < tetto)) break;
        punti.push([t0 + (k + 1) * h, ...y]);
    }
    return punti;
}

/** I punti [x, y] del metodo di Eulero per y' = f(x, y): a ogni passo si segue la tangente. L'ultimo passo si accorcia
 * per arrivare esattamente in x1. */
export function eulero(f, x0, y0, h, x1) {
    const punti = [[x0, y0]];
    let x = x0,
        y = y0;
    while (x < x1 - 1e-9 && Number.isFinite(y)) {
        const d = Math.min(h, x1 - x);
        y += d * f(x, y);
        x += d;
        punti.push([x, y]);
    }
    return punti;
}

/** L'oscillatore x'' + 2γx' + ω²x = F cos(Ωt) come sistema [posizione, velocità]. */
export const oscillatore =
    ({ omega = 1, gamma = 0, forza = 0, frequenza = 0 }) =>
    (t, [x, v]) => [v, forza * Math.cos(frequenza * t) - 2 * gamma * v - omega ** 2 * x];

/** L'ampiezza a regime dell'oscillatore forzato. */
export const aRegime = ({ omega = 1, gamma = 0, forza = 1, frequenza = 0 }) =>
    forza / Math.hypot(omega ** 2 - frequenza ** 2, 2 * gamma * frequenza);
