/** Le leggi dell'inferenza (3.13.0): normale, Student, chi quadrato e F di Fisher. Densità, ripartizione e quantili si
 * appoggiano a due funzioni speciali, la gamma e la beta incomplete, calcolate con serie e frazioni continue. */
import { lgamma, phi } from '../probabilita.js';

const PRECISIONE = 1e-15,
    MINIMO = 1e-300;

/** P(a, x): l'area fino a x della legge gamma di forma a. */
function gammaFino(a, x) {
    if (x <= 0) return 0;
    const testa = Math.exp(-x + a * Math.log(x) - lgamma(a));
    if (x < a + 1) {
        let t = 1 / a,
            s = t;
        for (let k = 1; k < 2000 && t > s * PRECISIONE; k++) s += t *= x / (a + k);
        return s * testa;
    }
    let b = x + 1 - a,
        c = 1 / MINIMO,
        d = 1 / b,
        h = d;
    for (let k = 1; k < 2000; k++) {
        const n = -k * (k - a);
        b += 2;
        d = 1 / (n * d + b || MINIMO);
        c = b + n / c || MINIMO;
        h *= d * c;
        if (Math.abs(d * c - 1) < PRECISIONE) break;
    }
    return 1 - testa * h;
}
/** La frazione continua della beta incompleta, con il metodo di Lentz. */
function frazioneBeta(x, a, b) {
    let c = 1,
        d = 1 / (1 - ((a + b) * x) / (a + 1) || MINIMO),
        h = d;
    for (let m = 1; m < 2000; m++) {
        const pari = (m * (b - m) * x) / ((a + 2 * m - 1) * (a + 2 * m)),
            dispari = (-(a + m) * (a + b + m) * x) / ((a + 2 * m) * (a + 2 * m + 1));
        for (const n of [pari, dispari]) {
            d = 1 / (1 + n * d || MINIMO);
            c = 1 + n / c || MINIMO;
            h *= d * c;
        }
        if (Math.abs(d * c - 1) < PRECISIONE) break;
    }
    return h;
}
/** I(x; a, b): l'area fino a x della legge beta. */
export function betaFino(x, a, b) {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    const testa = Math.exp(lgamma(a + b) - lgamma(a) - lgamma(b) + a * Math.log(x) + b * Math.log(1 - x));
    return x < (a + 1) / (a + b + 2)
        ? (testa * frazioneBeta(x, a, b)) / a
        : 1 - (testa * frazioneBeta(1 - x, b, a)) / b;
}
export const betaDensita = (x, a, b) =>
    x < 0 || x > 1 || (x === 0 && a > 1) || (x === 1 && b > 1)
        ? 0
        : Math.exp(
              lgamma(a + b) -
                  lgamma(a) -
                  lgamma(b) +
                  (a === 1 ? 0 : (a - 1) * Math.log(x)) +
                  (b === 1 ? 0 : (b - 1) * Math.log(1 - x))
          );

export const normale = { f: z => Math.exp((-z * z) / 2) / Math.sqrt(2 * Math.PI), F: phi };
export const student = {
    f: (t, g) =>
        Math.exp(lgamma((g + 1) / 2) - lgamma(g / 2) - ((g + 1) / 2) * Math.log(1 + (t * t) / g)) /
        Math.sqrt(g * Math.PI),
    F: (t, g) => {
        const coda = betaFino(g / (g + t * t), g / 2, 0.5) / 2;
        return t > 0 ? 1 - coda : coda;
    }
};
export const chi = {
    f: (x, g) => (x <= 0 ? 0 : Math.exp((g / 2 - 1) * Math.log(x) - x / 2 - (g / 2) * Math.LN2 - lgamma(g / 2))),
    F: (x, g) => gammaFino(g / 2, x / 2)
};
export const effe = {
    f: (x, g, h) =>
        x <= 0
            ? 0
            : Math.exp(
                  lgamma((g + h) / 2) -
                      lgamma(g / 2) -
                      lgamma(h / 2) +
                      (g / 2) * Math.log(g / h) +
                      (g / 2 - 1) * Math.log(x) -
                      ((g + h) / 2) * Math.log(1 + (g * x) / h)
              ),
    F: (x, g, h) => (x <= 0 ? 0 : betaFino((g * x) / (g * x + h), g / 2, h / 2))
};

/** Il valore con area p alla sua sinistra, per dimezzamenti: `F` è una ripartizione crescente di una sola variabile. */
export function quantile(F, p, [a, b] = [-1, 1]) {
    for (let k = 0; F(a) > p && k < 60; k++) a = a < 0 ? 2 * a : a / 2;
    for (let k = 0; F(b) < p && k < 60; k++) b = b > 0 ? 2 * b : b + 1;
    for (let k = 0; k < 200 && b - a > 1e-13 * Math.max(1, Math.abs(a)); k++) {
        const m = (a + b) / 2;
        if (F(m) < p) a = m;
        else b = m;
    }
    return (a + b) / 2;
}
/** I moltiplicatori degli intervalli: quanto allargarsi dal centro per raccogliere `livello`. */
export const zDi = livello => quantile(normale.F, (1 + livello) / 2, [0, 10]);
export const tDi = (livello, g) => quantile(t => student.F(t, g), (1 + livello) / 2, [0, 10]);
