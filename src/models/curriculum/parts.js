/** What the teaching models share: constants, controls of the parameters and small functions. */
export const pi = Math.PI,
    /** Gas constant, J/(mol K). */
    R = 8.31446261815324;

/** A parameter the student changes: its key, its name and unit, the interval with its step, the first value. */
const control = (key, label, unit, min, max, step, value) => ({ key, label, unit, min, max, step, value });
/** The first and the second parameter of a model. */
export const A = (label, unit, min, max, step, value) => control('a', label, unit, min, max, step, value);
export const B = (label, unit, min, max, step, value) => control('b', label, unit, min, max, step, value);

/** Binomial coefficient. */
export const choose = (n, k) => {
    if (!Number.isInteger(k) || k < 0 || k > n) return 0;
    let v = 1;
    for (let i = 1; i <= k; i++) v = (v * (n - i + 1)) / i;
    return v;
};
/** Entropy of a choice between two cases, of probability p and 1 - p. */
export const entropy = (p, base = 2) =>
    p <= 0 || p >= 1 ? 0 : -(p * Math.log(p) + (1 - p) * Math.log1p(-p)) / Math.log(base);
/** Applies `fn` n times to `initial`. */
export const iterate = (n, initial, fn) => {
    let v = initial;
    for (let i = 0; i < n; i++) v = fn(v);
    return v;
};
