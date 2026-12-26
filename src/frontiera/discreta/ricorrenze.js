/** Ricorrenze lineari del secondo ordine (3.8.0): a(n) = p·a(n−1) + q·a(n−2) + c, con la soluzione in forma chiusa. */

/** I primi `quanti` termini. */
export function ricorri({ p = 1, q = 0, c = 0, inizio }, quanti) {
    const a = [...inizio];
    while (a.length < quanti) a.push(p * a.at(-1) + (a.length > 1 ? q * a.at(-2) : 0) + c);
    return a.slice(0, quanti);
}
/** Le radici di x² = p·x + q: due reali, una doppia, oppure due complesse coniugate `{ parte, immaginaria }`. */
export function radici(p, q) {
    const delta = p * p + 4 * q;
    if (delta < 0)
        return { tipo: 'complesse', parte: p / 2, immaginaria: Math.sqrt(-delta) / 2, modulo: Math.sqrt(-q) };
    const r = Math.sqrt(delta);
    return delta < 1e-12
        ? { tipo: 'doppia', valori: [p / 2, p / 2] }
        : { tipo: 'reali', valori: [(p + r) / 2, (p - r) / 2] };
}
/** La forma chiusa di una ricorrenza senza termine noto: i coefficienti e la funzione di n. */
export function chiusa({ p, q, inizio: [a0, a1] }) {
    const r = radici(p, q);
    if (r.tipo === 'reali') {
        const [x, y] = r.valori,
            A = (a1 - a0 * y) / (x - y),
            B = a0 - A;
        return { ...r, A, B, f: n => A * x ** n + B * y ** n };
    }
    if (r.tipo === 'doppia') {
        const [x] = r.valori,
            B = x ? a1 / x - a0 : 0;
        return { ...r, A: a0, B, f: n => (a0 + B * n) * x ** n };
    }
    const angolo = Math.atan2(r.immaginaria, r.parte),
        B = (a1 / r.modulo - a0 * Math.cos(angolo)) / Math.sin(angolo);
    return {
        ...r,
        angolo,
        A: a0,
        B,
        f: n => r.modulo ** n * (a0 * Math.cos(n * angolo) + B * Math.sin(n * angolo))
    };
}
