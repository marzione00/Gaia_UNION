/** I conti dell'analisi (3.7.0): espressioni scritte a mano, derivate di ogni ordine con le serie troncate, soglie dei
 * limiti, somme e integrali, armoniche. Funzioni pure, provate da tests/frontiera-motori.test.mjs. */
import { numeroTeX } from './calcolo.js';

// ---------- Espressioni ----------
const FUNZIONI = { sin: Math.sin, cos: Math.cos, tan: Math.tan, exp: Math.exp, ln: Math.log, sqrt: Math.sqrt, abs: Math.abs, arctan: Math.atan, sgn: Math.sign, fact: x => { if (!Number.isInteger(x) || x < 0) return NaN; let p = 1; for (let k = 2; k <= x; k++) p *= k; return p; } };
const COSTANTI = { pi: Math.PI, e: Math.E };
/** Legge un'espressione come "x^2*sin(1/x)" e ne restituisce l'albero. Un testo sbagliato produce un errore spiegato. */
export function leggi(testo) {
    const G = testo.match(/\s*(\d+\.?\d*|\.\d+|[a-z]+|[-+*/^()])/gy)?.map(t => t.trim()) || []; if (G.join('') !== testo.replace(/\s+/g, '')) throw new Error(`segno inatteso in «${testo}»`); let i = 0;
    const somma = () => { let a = prodotto(); while (G[i] === '+' || G[i] === '-') { const o = G[i++]; a = { o, a, b: prodotto() }; } return a; };
    const prodotto = () => { let a = segno(); while (G[i] === '*' || G[i] === '/') { const o = G[i++]; a = { o, a, b: segno() }; } return a; };
    const segno = () => { if (G[i] === '-') { i++; return { o: 'neg', a: segno() }; } return potenza(); };
    const potenza = () => { const a = atomo(); if (G[i] !== '^') return a; i++; return { o: '^', a, b: segno() }; };
    const atomo = () => { const t = G[i++]; if (t === undefined) throw new Error(`espressione incompleta: «${testo}»`); if (/^[\d.]/.test(t)) return { n: Number(t) }; if (t === '(') { const a = somma(); if (G[i++] !== ')') throw new Error(`parentesi aperta in «${testo}»`); return a; }
        if (FUNZIONI[t]) { if (G[i++] !== '(') throw new Error(`«${t}» vuole le parentesi`); const a = somma(); if (G[i++] !== ')') throw new Error(`parentesi aperta in «${testo}»`); return { f: t, a }; } if (/^[a-z]+$/.test(t)) return t in COSTANTI ? { n: COSTANTI[t], c: t } : { v: t }; throw new Error(`segno inatteso «${t}»`); };
    const A = somma(); if (i < G.length) throw new Error(`segno inatteso «${G[i]}»`); return A;
}
/** Il valore in un punto; NaN dove l'espressione è priva di senso. */
export function valore(A, x) {
    if (A.n !== undefined) return A.n; if (A.v) return x[A.v]; if (A.f) return FUNZIONI[A.f](valore(A.a, x)); const a = valore(A.a, x); if (A.o === 'neg') return -a; const b = valore(A.b, x);
    return A.o === '+' ? a + b : A.o === '-' ? a - b : A.o === '*' ? a * b : A.o === '/' ? (b === 0 ? NaN : a / b) : potenzaDi(a, b);
}
/** Le radici dispari di un numero negativo hanno senso: x^(1/3) vale -1 in -1. */
function potenzaDi(a, b) { if (a < 0 && !Number.isInteger(b)) { const q = 1 / b; if (Math.abs(q - Math.round(q)) < 1e-12 && Math.round(q) % 2) return -((-a) ** b); return NaN; } return a === 0 && b < 0 ? NaN : a ** b; }
export const funzione = (testo, nome = 'x') => { const A = typeof testo === 'string' ? leggi(testo) : testo, o = {}; return x => { o[nome] = x; return valore(A, o); }; };
const PESO = { '+': 1, '-': 1, neg: 2, '*': 3, '/': 5, '^': 4 }, peso = A => A.o ? PESO[A.o] : 6;
/** L'espressione in LaTeX. */
export function inTeX(A) {
    if (typeof A === 'string') A = leggi(A); const t = inTeX, par = (B, p) => peso(B) < p ? `\\left(${t(B)}\\right)` : t(B);
    if (A.c) return A.c === 'pi' ? '\\pi' : A.c; if (A.n !== undefined) return numeroTeX(A.n, 4); if (A.v) return A.v;
    if (A.f) return A.f === 'sqrt' ? `\\sqrt{${t(A.a)}}` : A.f === 'abs' ? `\\left|${t(A.a)}\\right|` : A.f === 'exp' ? `e^{${t(A.a)}}` : A.f === 'fact' ? `${par(A.a, 6)}!` : A.f === 'sgn' ? `\\operatorname{sgn}${par(A.a, 7)}` : /^(sin|cos|tan|ln|arctan)$/.test(A.f) && (A.a.v || A.a.n !== undefined) ? `\\${A.f} ${t(A.a)}` : `\\${A.f}\\left(${t(A.a)}\\right)`;
    if (A.o === 'neg') return `-${par(A.a, 3)}`; if (A.o === '/') return `\\frac{${t(A.a)}}{${t(A.b)}}`;
    if (A.o === '^') { if (A.b.o === '/' && A.b.a.n === 1 && A.b.b.n === 2) return `\\sqrt{${t(A.a)}}`; if (A.b.o === '/' && A.b.a.n === 1 && Number.isInteger(A.b.b.n)) return `\\sqrt[${A.b.b.n}]{${t(A.a)}}`; return (A.a.f && A.a.f !== 'abs' && A.a.f !== 'sqrt') || A.a.o ? `\\left(${t(A.a)}\\right)^{${t(A.b)}}` : `${t(A.a)}^{${t(A.b)}}`; }
    if (A.o === '*') { const punto = A.b.n !== undefined && !A.b.c || (A.b.o === '^' && A.b.a.n !== undefined && !A.b.a.c); return `${par(A.a, 3)}${punto ? '\\cdot ' : '\\,'}${par(A.b, 3)}`; }
    return `${t(A.a)}${A.o}${par(A.b, A.o === '-' ? 2 : 1)}`;
}

// ---------- Serie troncate: tutte le derivate in un punto ----------
const zeri = k => new Array(k + 1).fill(0), costante = (c, k) => { const o = zeri(k); o[0] = c; return o; };
const piu = (a, b, s = 1) => a.map((x, i) => x + s * b[i]), per = (a, b) => a.map((_, k) => { let s = 0; for (let j = 0; j <= k; j++) s += a[j] * b[k - j]; return s; });
const diviso = (a, b) => { const c = []; for (let k = 0; k < a.length; k++) { let s = a[k]; for (let j = 1; j <= k; j++) s -= b[j] * c[k - j]; c.push(b[0] === 0 ? NaN : s / b[0]); } return c; };
const esponenziale = a => { const c = [Math.exp(a[0])]; for (let k = 1; k < a.length; k++) { let s = 0; for (let j = 1; j <= k; j++) s += j * a[j] * c[k - j]; c.push(s / k); } return c; };
const logaritmo = a => { const c = [Math.log(a[0])]; for (let k = 1; k < a.length; k++) { let s = k * a[k]; for (let j = 1; j < k; j++) s -= j * c[j] * a[k - j]; c.push(s / k / a[0]); } return c; };
const senoCoseno = a => { const s = [Math.sin(a[0])], c = [Math.cos(a[0])]; for (let k = 1; k < a.length; k++) { let u = 0, w = 0; for (let j = 1; j <= k; j++) { u += j * a[j] * c[k - j]; w -= j * a[j] * s[k - j]; } s.push(u / k); c.push(w / k); } return [s, c]; };
function elevata(a, p) { if (Number.isInteger(p) && p >= 0) { let r = costante(1, a.length - 1); for (let k = 0; k < p; k++) r = per(r, a); return r; } const c = [potenzaDi(a[0], p)]; for (let k = 1; k < a.length; k++) { let s = 0; for (let j = 1; j <= k; j++) s += (p * j - (k - j)) * a[j] * c[k - j]; c.push(a[0] === 0 ? NaN : s / k / a[0]); } return c; }
/** La serie dell'espressione quando ogni variabile è una serie nello stesso incremento h. */
export function serie(A, x, k) {
    if (A.n !== undefined) return costante(A.n, k); if (A.v) return x[A.v]; const a = serie(A.a, x, k);
    if (A.f) switch (A.f) {
        case 'sin': return senoCoseno(a)[0]; case 'cos': return senoCoseno(a)[1]; case 'tan': return diviso(...senoCoseno(a)); case 'exp': return esponenziale(a); case 'ln': return logaritmo(a); case 'sqrt': return elevata(a, .5);
        case 'abs': return a[0] === 0 ? costante(NaN, k).fill(NaN, 1) : a.map(z => z * Math.sign(a[0])); case 'sgn': return costante(Math.sign(a[0]), k);
        case 'arctan': { const d = diviso(a.map((_, j) => (j + 1) * (a[j + 1] ?? 0)), piu(costante(1, k), per(a, a))), c = [Math.atan(a[0])]; for (let j = 1; j <= k; j++) c.push(d[j - 1] / j); return c; } default: throw new Error(`«${A.f}» è senza derivata`);
    }
    if (A.o === 'neg') return a.map(z => -z); const b = serie(A.b, x, k); if (A.o === '+') return piu(a, b); if (A.o === '-') return piu(a, b, -1); if (A.o === '*') return per(a, b); if (A.o === '/') return diviso(a, b);
    if (b.slice(1).every(z => z === 0)) return elevata(a, b[0]); return esponenziale(per(b, logaritmo(a)));
}
const lungo = (c, d, k) => { const o = costante(c, k); if (k) o[1] = d; return o; };
/** I coefficienti di Taylor in c fino al grado k: il termine j è la derivata j-esima divisa per j!. */
export const taylor = (testo, c, k, nome = 'x') => serie(typeof testo === 'string' ? leggi(testo) : testo, { [nome]: lungo(c, 1, k) }, k);
export const polinomio = (C, c) => x => { let s = 0; for (let j = C.length - 1; j >= 0; j--) s = s * (x - c) + C[j]; return s; };
export const derivata = (testo, c, ordine = 1) => { let f = 1; for (let k = 2; k <= ordine; k++) f *= k; return taylor(testo, c, ordine)[ordine] * f; };

// ---------- Limiti ----------
/** Il più grande δ, fino a `raggio`, per cui |f(x) - L| < ε in ogni x diverso da c e distante meno di δ; zero se manca. */
export function delta(f, c, L, eps, raggio, lato = 0) {
    const N = 4000, buono = d => [lato >= 0 ? c + d : null, lato <= 0 ? c - d : null].every(x => { if (x === null) return true; const y = f(x); return Number.isFinite(y) && Math.abs(y - L) < eps; });
    // Metà dei punti cresce per potenze, per vedere anche ciò che accade vicinissimo a c.
    const passi = [...Array.from({ length: N }, (_, k) => raggio * 10 ** (-9 * (1 - k / N))), ...Array.from({ length: N }, (_, k) => raggio * (k + 1) / N)].sort((a, b) => a - b); let prima = 0;
    for (const d of passi) { if (buono(d)) { prima = d; continue; } let a = prima, b = d; if (!a) return 0; for (let k = 0; k < 50; k++) { const m = (a + b) / 2; buono(m) ? a = m : b = m; } return a; } return raggio;
}
/** I termini di una successione, oppure le sue somme parziali, da n = `da`. */
export function termini(testo, quanti, { da = 1, somme = false } = {}) { const f = funzione(testo, 'n'), o = []; let s = 0; for (let k = 0; k < quanti; k++) { const a = f(da + k); s += a; o.push(somme ? s : a); } return o; }
/** Il primo indice da cui tutti i termini calcolati distano da L meno di ε; null se l'ultimo ne resta fuori. */
export function soglia(T, L, eps, da = 1) { let k = T.length; while (k > 0 && Math.abs(T[k - 1] - L) < eps) k--; return k === T.length ? null : k + da; }

// ---------- Integrali ----------
const NODI = [[0, .5688888888888889], [.5384693101056831, .47862867049936647], [-.5384693101056831, .47862867049936647], [.906179845938664, .23692688505618908], [-.906179845938664, .23692688505618908]];
/** L'integrale fra a e b, con cinque punti di Gauss in ogni striscia. */
export function integrale(f, a, b, strisce = 400) { const h = (b - a) / strisce; let s = 0; for (let k = 0; k < strisce; k++) { const m = a + (k + .5) * h; for (const [x, w] of NODI) s += w * f(m + x * h / 2); } return s * h / 2; }
/** Le n strisce di una somma: base, altezza (due per i trapezi) e area. */
export function strisce(f, a, b, n, regola = 'centro') { const h = (b - a) / n; return Array.from({ length: n }, (_, k) => { const x = a + k * h, s = f(x), d = f(x + h), y = regola === 'sinistra' ? [s, s] : regola === 'destra' ? [d, d] : regola === 'trapezi' ? [s, d] : [f(x + h / 2), f(x + h / 2)]; return { x, h, y, area: h * (y[0] + y[1]) / 2 }; }); }
export const somma = S => S.reduce((s, r) => s + r.area, 0);

// ---------- Fourier ----------
/** Onde di periodo 2π: la funzione e i coefficienti di 1/2·a0, cos(nx) e sin(nx); `media2` è la media del quadrato. */
export const ONDE = {
    quadra: { f: x => Math.sign(Math.sin(x)), a: () => 0, b: n => n % 2 ? 4 / (Math.PI * n) : 0, media2: 1 },
    dente: { f: x => { const y = x - 2 * Math.PI * Math.floor((x + Math.PI) / (2 * Math.PI)); return Math.abs(Math.abs(y) - Math.PI) < 1e-9 ? 0 : y; }, a: () => 0, b: n => 2 * (n % 2 ? 1 : -1) / n, media2: Math.PI ** 2 / 3 },
    triangolo: { f: x => Math.abs(x - 2 * Math.PI * Math.floor((x + Math.PI) / (2 * Math.PI))), a: n => n === 0 ? Math.PI : n % 2 ? -4 / (Math.PI * n * n) : 0, b: () => 0, media2: Math.PI ** 2 / 3 },
    impulso: { f: x => { const y = Math.abs(x - 2 * Math.PI * Math.round(x / (2 * Math.PI))); return Math.abs(y - Math.PI / 6) < 1e-9 ? .5 : +(y < Math.PI / 6); }, a: n => n === 0 ? 1 / 3 : 2 * Math.sin(n * Math.PI / 6) / (n * Math.PI), b: () => 0, media2: 1 / 6 }
};
export const armoniche = (onda, N) => x => { const O = ONDE[onda]; let s = O.a(0) / 2; for (let n = 1; n <= N; n++) s += O.a(n) * Math.cos(n * x) + O.b(n) * Math.sin(n * x); return s; };
/** La parte della media del quadrato raccolta dalle prime N armoniche. */
export const quota = (onda, N) => { const O = ONDE[onda]; let s = O.a(0) ** 2 / 4; for (let n = 1; n <= N; n++) s += (O.a(n) ** 2 + O.b(n) ** 2) / 2; return s / O.media2; };
