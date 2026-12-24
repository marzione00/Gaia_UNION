/** Checks and numbers shared by the activities. */

export const plain = x => !!x && typeof x === 'object' && !Array.isArray(x);

export const ids = (list, allowed, max) =>
    Array.isArray(list) ? [...new Set(list.filter(id => typeof id === 'string' && allowed.has(id)))].slice(0, max) : [];

export const fmt = v => String(v).replace('.', ',').replace('-', '−');

// ---------- Bisection: existence of a zero and its localisation ----------
export const num = (x, d = 5) =>
    Number(x.toFixed(d)).toLocaleString('it-IT', { maximumFractionDigits: d }).replace('-', '−');

// ---------- Cards: classification and ordering rounds written in the unit file ----------
export const slug = x => typeof x === 'string' && /^[a-z0-9-]{1,40}$/.test(x);

export const words = (x, max) => typeof x === 'string' && x.trim().length > 0 && x.length <= max;
