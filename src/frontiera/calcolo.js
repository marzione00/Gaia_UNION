/** Il calcolo delle lezioni di frontiera (3.2.0): frazioni esatte, numeri complessi, matrici, e la loro scrittura in
 * TeX. Funzioni pure, senza pagina: i laboratori e i test usano le stesse. */
import { inglese } from '../lingua.js';

const mcd = (a, b) => {
    a = Math.abs(a);
    b = Math.abs(b);
    while (b) [a, b] = [b, a % b];
    return a;
};
/** Il numero con la virgola o il punto della lingua del sito, con al più `cifre` decimali e il segno tipografico. */
export function numero(x, cifre = 2) {
    if (!Number.isFinite(x)) return '';
    const s = String(Math.abs(Number(x.toFixed(cifre)))),
        meno = Number(x.toFixed(cifre)) < 0 ? '−' : '';
    return meno + (inglese ? s : s.replace('.', ','));
}
/** Lo stesso numero dentro una formula: la virgola decimale vuole le graffe e il segno resta quello di TeX. */
export const numeroTeX = (x, cifre = 2) => numero(x, cifre).replace('−', '-').replace(',', '{,}');

// ---------- Frazioni: i passaggi dell'eliminazione di Gauss restano esatti ----------
export const frazione = (p, q = 1) => {
    if (!Number.isInteger(p) || !Number.isInteger(q) || !q) throw Error('Frazione non valida');
    const g = mcd(p, q) || 1,
        s = q < 0 ? -1 : 1;
    return { p: (s * p) / g || 0, q: (s * q) / g };
};
export const fr = {
    piu: (a, b) => frazione(a.p * b.q + b.p * a.q, a.q * b.q),
    meno: (a, b) => frazione(a.p * b.q - b.p * a.q, a.q * b.q),
    per: (a, b) => frazione(a.p * b.p, a.q * b.q),
    diviso: (a, b) => frazione(a.p * b.q, a.q * b.p),
    valore: a => a.p / a.q,
    testo: a => (a.p < 0 ? '−' : '') + Math.abs(a.p) + (a.q === 1 ? '' : '/' + a.q),
    tex: a => (a.q === 1 ? String(a.p) : `${a.p < 0 ? '-' : ''}\\tfrac{${Math.abs(a.p)}}{${a.q}}`)
};
/** Un numero decimale con poche cifre come frazione: 0,5 diventa 1/2. */
export function daNumero(x) {
    for (const q of [1, 2, 3, 4, 5, 6, 8, 10, 20, 50, 100, 1000])
        if (Math.abs(x * q - Math.round(x * q)) < 1e-9) return frazione(Math.round(x * q), q);
    throw Error('Numero senza una frazione semplice');
}

/** La forma esatta di un numero, quando è una frazione semplice o la sua radice: ±p/q oppure ±√(p/q). Altrimenti null. */
export function esatto(x, qmax = 16) {
    const segno = x < -1e-9 ? '-' : '',
        a = Math.abs(x);
    if (a < 1e-9) return '0';
    for (let q = 1; q <= qmax; q++) {
        const p = Math.round(a * q);
        if (p && Math.abs(a * q - p) < 1e-8 * q) return segno + (q === 1 ? String(p) : `\\frac{${p}}{${q}}`);
    }
    for (let q = 1; q <= 64; q++) {
        const p = Math.round(a * a * q);
        if (!p || Math.abs(a * a * q - p) > 1e-8 * q || mcd(p, q) !== 1) continue;
        const radice = n => {
            let k = 1;
            for (let i = 2; i * i <= n; i++)
                while (n % (i * i) === 0) {
                    n /= i * i;
                    k *= i;
                }
            return n === 1 ? String(k) : (k === 1 ? '' : k) + `\\sqrt{${n}}`;
        };
        return segno + (q === 1 ? radice(p) : `\\frac{${radice(p)}}{${radice(q)}}`);
    }
    return null;
}
export const reale = (x, cifre = 3) => esatto(x) ?? numeroTeX(x, cifre);

// ---------- Numeri complessi ----------
export const c = (re, im = 0) => ({ re, im });
export const cx = {
    piu: (a, b) => c(a.re + b.re, a.im + b.im),
    meno: (a, b) => c(a.re - b.re, a.im - b.im),
    per: (a, b) => c(a.re * b.re - a.im * b.im, a.re * b.im + a.im * b.re),
    diviso: (a, b) => {
        const d = b.re * b.re + b.im * b.im;
        return c((a.re * b.re + a.im * b.im) / d, (a.im * b.re - a.re * b.im) / d);
    },
    coniugato: a => c(a.re, -a.im),
    modulo: a => Math.hypot(a.re, a.im),
    fase: a => Math.atan2(a.im, a.re),
    polare: (r, t) => c(r * Math.cos(t), r * Math.sin(t))
};
/** Una fase multipla di π/8 scritta come frazione di π; null per le altre. */
export function faseTeX(t) {
    const k = Math.round((t * 8) / Math.PI);
    if (Math.abs((t * 8) / Math.PI - k) > 1e-7) return null;
    if (!k) return '0';
    const f = frazione(k, 8),
        n = Math.abs(f.p) === 1 ? '\\pi' : Math.abs(f.p) + '\\pi';
    return (f.p < 0 ? '-' : '') + (f.q === 1 ? n : `${n}/${f.q}`);
}
/** Un numero complesso in TeX: forma algebrica esatta quando c'è, altrimenti forma esponenziale, altrimenti decimali. */
export function complessoTeX(z, cifre = 3) {
    const r = Math.abs(z.re) < 1e-9 ? 0 : z.re,
        i = Math.abs(z.im) < 1e-9 ? 0 : z.im;
    const conI = x => {
        const e = esatto(x) ?? numeroTeX(x, cifre);
        return e === '1'
            ? 'i'
            : e === '-1'
              ? '-i'
              : e
                    .replace(/^(-?)\\frac\{1\}/, '$1\\frac{i}')
                    .replace(/^(-?)(\d+|\\frac\{[^i].*)$/, '$1$2\\,i')
                    .replace(/^(-?)(\\sqrt.*|\d+\{,\}\d+|\d+\.\d+)$/, '$1$2\\,i');
    };
    if (!i) return reale(r, cifre);
    if (!r) return conI(i);
    const a = esatto(r),
        b = esatto(i);
    if (a === null || b === null) {
        const m = esatto(Math.hypot(r, i)),
            f = faseTeX(Math.atan2(i, r));
        if (m && f) return `${m === '1' ? '' : m}e^{${f.startsWith('-') ? '-' : ''}i${f.replace('-', '')}}`;
    }
    // Una parte esatta accanto a una approssimata confonderebbe: in quel caso tutte e due sono decimali.
    if (a === null || b === null)
        return numeroTeX(r, cifre) + (i < 0 ? '-' : '+') + numeroTeX(Math.abs(i), cifre) + '\\,i';
    const im = conI(i);
    return a + (im.startsWith('-') ? im : '+' + im);
}

// ---------- Matrici reali, come righe ----------
export const mat = {
    identita: n => Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 1 : 0))),
    per: (A, B) => A.map(r => B[0].map((_, j) => r.reduce((s, x, k) => s + x * B[k][j], 0))),
    vettore: (A, v) => A.map(r => r.reduce((s, x, k) => s + x * v[k], 0)),
    trasposta: A => A[0].map((_, j) => A.map(r => r[j])),
    traccia: A => A.reduce((s, r, i) => s + r[i], 0),
    det(A) {
        const M = A.map(r => r.slice()),
            n = M.length;
        let d = 1;
        for (let k = 0; k < n; k++) {
            let p = k;
            for (let i = k + 1; i < n; i++) if (Math.abs(M[i][k]) > Math.abs(M[p][k])) p = i;
            if (Math.abs(M[p][k]) < 1e-12) return 0;
            if (p !== k) {
                [M[p], M[k]] = [M[k], M[p]];
                d = -d;
            }
            d *= M[k][k];
            for (let i = k + 1; i < n; i++) {
                const f = M[i][k] / M[k][k];
                for (let j = k; j < n; j++) M[i][j] -= f * M[k][j];
            }
        }
        return d;
    }
};
export const vettoreTeX = v =>
    `\\begin{pmatrix}${v.map(x => (typeof x === 'object' ? complessoTeX(x) : reale(x))).join('\\\\')}\\end{pmatrix}`;
export const matriceTeX = A =>
    `\\begin{pmatrix}${A.map(r => r.map(x => (typeof x === 'object' ? ('q' in x ? fr.tex(x) : complessoTeX(x)) : reale(x))).join('&')).join('\\\\')}\\end{pmatrix}`;

/** I coefficienti del polinomio caratteristico det(λI − A), dal grado n al termine noto (Faddeev-LeVerrier). */
export function caratteristico(A) {
    const n = A.length,
        co = [1];
    let M = mat.identita(n);
    for (let k = 1; k <= n; k++) {
        const AM = mat.per(A, M),
            ck = -mat.traccia(AM) / k;
        co.push(ck);
        M = AM.map((r, i) => r.map((x, j) => x + (i === j ? ck : 0)));
    }
    return co;
}
/** Le radici complesse di un polinomio, tutte insieme (Durand-Kerner), ordinate per parte reale decrescente. */
export function radici(co) {
    const n = co.length - 1,
        p = z => co.reduce((s, a) => cx.piu(cx.per(s, z), c(a)), c(0)),
        raggio = 1 + Math.max(...co.slice(1).map(Math.abs));
    if (n < 1) return [];
    if (n === 1) return [c(-co[1])];
    if (n === 2) {
        const d = co[1] ** 2 - 4 * co[2];
        return d >= -1e-12
            ? [c((-co[1] + Math.sqrt(Math.max(0, d))) / 2), c((-co[1] - Math.sqrt(Math.max(0, d))) / 2)]
            : [c(-co[1] / 2, Math.sqrt(-d) / 2), c(-co[1] / 2, -Math.sqrt(-d) / 2)];
    }
    let z = Array.from({ length: n }, (_, k) => cx.polare(raggio * 0.6, (2 * Math.PI * k) / n + 0.4));
    for (let t = 0; t < 400; t++) {
        let mosso = 0;
        z = z.map((x, i) => {
            const den = z.reduce((s, y, j) => (i === j ? s : cx.per(s, cx.meno(x, y))), c(1)),
                d = cx.diviso(p(x), den);
            mosso = Math.max(mosso, cx.modulo(d));
            return cx.meno(x, d);
        });
        if (mosso < 1e-13) break;
    }
    return z
        .map(x => c(Math.abs(x.re) < 1e-9 ? 0 : x.re, Math.abs(x.im) < 1e-7 ? 0 : x.im))
        .sort((a, b) => b.re - a.re || b.im - a.im);
}
/** Autovalori e, per quelli reali di una matrice 2×2, le direzioni. `tutte` dice che ogni vettore è un autovettore. */
export function autovalori2(A) {
    const l = radici(caratteristico(A)),
        [[a, b], [cc, d]] = A;
    if (Math.abs(b) < 1e-12 && Math.abs(cc) < 1e-12 && Math.abs(a - d) < 1e-12)
        return { valori: l, direzioni: [], tutte: true };
    const direzioni = l.some(x => x.im)
        ? []
        : l
              .filter((x, i) => !i || Math.abs(x.re - l[0].re) > 1e-7)
              .map(({ re }) => {
                  // (A − λI)v = 0: v è ortogonale alla riga non nulla, presa la più grande per stabilità.
                  const r1 = [a - re, b],
                      r2 = [cc, d - re],
                      r = Math.hypot(...r1) >= Math.hypot(...r2) ? r1 : r2;
                  let v = [-r[1], r[0]];
                  const n = Math.hypot(...v);
                  v = v.map(x => x / n);
                  if (v[0] < -1e-9 || (Math.abs(v[0]) < 1e-9 && v[1] < 0)) v = v.map(x => -x);
                  return { valore: re, v };
              });
    return { valori: l, direzioni, tutte: false };
}

/**
 * L'eliminazione di Gauss-Jordan un'operazione alla volta, con le frazioni esatte. Ogni passo porta la matrice dopo
 * l'operazione e l'operazione stessa: `scambia` (i, j), `scala` (i, k) oppure `somma` (i, j, k) per R_i ← R_i + k R_j.
 */
export function elimina(A, { ridotta = true, colonne = A[0].length } = {}) {
    let M = A.map(r => r.map(x => (typeof x === 'object' ? x : daNumero(x))));
    const passi = [],
        pivot = [];
    let r = 0;
    const metti = (op, N) => {
        M = N;
        passi.push({ ...op, M: N });
    };
    for (let k = 0; k < colonne && r < M.length; k++) {
        let p = -1;
        for (let i = r; i < M.length; i++)
            if (M[i][k].p && (p < 0 || (Math.abs(fr.valore(M[i][k])) === 1 && Math.abs(fr.valore(M[p][k])) !== 1)))
                p = i;
        if (p < 0) continue;
        if (p !== r)
            metti(
                { op: 'scambia', i: r, j: p },
                M.map((x, i) => (i === r ? M[p] : i === p ? M[r] : x))
            );
        if (ridotta && (M[r][k].p !== 1 || M[r][k].q !== 1)) {
            const f = fr.diviso(frazione(1), M[r][k]);
            metti(
                { op: 'scala', i: r, k: f },
                M.map((x, i) => (i === r ? x.map(y => fr.per(y, f)) : x))
            );
        }
        for (let i = ridotta ? 0 : r + 1; i < M.length; i++) {
            if (i === r || !M[i][k].p) continue;
            const f = fr.meno(frazione(0), fr.diviso(M[i][k], M[r][k])),
                R = M[r];
            metti(
                { op: 'somma', i, j: r, k: f },
                M.map((x, h) => (h === i ? x.map((y, j) => fr.piu(y, fr.per(f, R[j]))) : x))
            );
        }
        pivot.push(k);
        r++;
    }
    return { M, passi, pivot, rango: pivot.length };
}
export function operazioneTeX(p) {
    const R = i => `R_{${i + 1}}`;
    if (p.op === 'scambia') return `${R(p.i)}\\leftrightarrow ${R(p.j)}`;
    const k = fr.tex(p.k);
    if (p.op === 'scala') return `${R(p.i)}\\leftarrow ${k === '-1' ? '-' : k + '\\,'}${R(p.i)}`;
    return `${R(p.i)}\\leftarrow ${R(p.i)}${p.k.p < 0 ? '-' : '+'}${Math.abs(p.k.p) === 1 && p.k.q === 1 ? '' : fr.tex(frazione(Math.abs(p.k.p), p.k.q)) + '\\,'}${R(p.j)}`;
}
