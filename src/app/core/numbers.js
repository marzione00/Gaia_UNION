/** Numbers and words written the Italian way. */

export const hoursText = min =>
    min < 60 ? `${min} minuti` : `circa ${String(Math.round(min / 6) / 10).replace('.', ',')} ore`;

/** One number in Italian with `d` decimals at most. */
export const num = (v, d = 1) => (Math.round(v * 10 ** d) / 10 ** d).toLocaleString('it-IT');

/** Numbers of the laboratories in Italian (1.105.0): decimal comma and the minus sign. */
export const dec = (x, d) => (Number.isFinite(x) ? x.toFixed(d) : String(x)).replace('.', ',').replace(/^-/, '−');

/** `name − c` written with the sign of c: x − 2, x + 2, x. */
export const minus = (name, c, d = null) => {
    const t = d === null ? String(Math.abs(c)).replace('.', ',') : dec(Math.abs(c), d);
    return c === 0 ? name : c < 0 ? `${name} + ${t}` : `${name} − ${t}`;
};

/** `+ k` written with the sign of k. */
export const plus = (k, d = null) => {
    const t = d === null ? String(Math.abs(k)).replace('.', ',') : dec(Math.abs(k), d);
    return k === 0 ? '' : k < 0 ? ` − ${t}` : ` + ${t}`;
};

export const capital = s => s[0].toUpperCase() + s.slice(1);

/** The 3D catalogue of stations and ships (1.51.0, src/craft/registry.js): the model turns at the centre, the
 * list on the left filters by group and by system, the card on the right says what the model is and what
 * it does in the economy or in the defence. On phones the card sits under the model and the list takes its
 * place on request. */
export const fmtInt = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
