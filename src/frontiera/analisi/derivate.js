/** Tutte le derivate in un punto, senza formule e senza approssimazioni: ogni espressione si calcola sulle serie troncate.
 *
 * Una serie è l'elenco dei coefficienti di 1, h, h², … fino al grado scelto. Somme, prodotti e funzioni di serie danno
 * altre serie; il coefficiente di posto j del risultato è la derivata j-esima divisa per j!. */
import { leggi, potenzaDi } from './espressioni.js';

const costante = (c, grado) => {
    const s = new Array(grado + 1).fill(0);
    s[0] = c;
    return s;
};
const piu = (a, b, segno = 1) => a.map((x, k) => x + segno * b[k]);
/** La somma di f(j) per j da `da` a `a`. */
const sommatoria = (da, a, f) => {
    let s = 0;
    for (let j = da; j <= a; j++) s += f(j);
    return s;
};
/** Una serie costruita un coefficiente alla volta: il successivo può usare quelli già trovati. */
const costruisci = (primo, grado, successivo) => {
    const c = [primo];
    for (let k = 1; k <= grado; k++) c.push(successivo(k, c));
    return c;
};
const grado = a => a.length - 1;

const per = (a, b) => a.map((_, k) => sommatoria(0, k, j => a[j] * b[k - j]));
function diviso(a, b) {
    if (b[0] === 0) return a.map(() => NaN);
    return costruisci(a[0] / b[0], grado(a), (k, c) => (a[k] - sommatoria(1, k, j => b[j] * c[k - j])) / b[0]);
}
const esponenziale = a =>
    costruisci(Math.exp(a[0]), grado(a), (k, c) => sommatoria(1, k, j => j * a[j] * c[k - j]) / k);
const logaritmo = a =>
    costruisci(
        Math.log(a[0]),
        grado(a),
        (k, c) => (k * a[k] - sommatoria(1, k - 1, j => j * c[j] * a[k - j])) / k / a[0]
    );
/** Seno e coseno si costruiscono insieme, perché ciascuno è la derivata dell'altro. */
function senoCoseno(a) {
    const seno = [Math.sin(a[0])],
        coseno = [Math.cos(a[0])];
    for (let k = 1; k <= grado(a); k++) {
        seno.push(sommatoria(1, k, j => j * a[j] * coseno[k - j]) / k);
        coseno.push(-sommatoria(1, k, j => j * a[j] * seno[k - j]) / k);
    }
    return [seno, coseno];
}
/** L'arcotangente ha per derivata a′/(1+a²). */
function arcotangente(a) {
    const primo = a.map((_, j) => (j + 1) * (a[j + 1] ?? 0)),
        d = diviso(primo, piu(costante(1, grado(a)), per(a, a)));
    return costruisci(Math.atan(a[0]), grado(a), k => d[k - 1] / k);
}
function elevata(a, p) {
    if (Number.isInteger(p) && p >= 0) {
        let r = costante(1, grado(a));
        for (let k = 0; k < p; k++) r = per(r, a);
        return r;
    }
    return costruisci(potenzaDi(a[0], p), grado(a), (k, c) =>
        a[0] === 0 ? NaN : sommatoria(1, k, j => (p * j - (k - j)) * a[j] * c[k - j]) / k / a[0]
    );
}

const FUNZIONI = {
    sin: a => senoCoseno(a)[0],
    cos: a => senoCoseno(a)[1],
    tan: a => diviso(...senoCoseno(a)),
    exp: esponenziale,
    ln: logaritmo,
    sqrt: a => elevata(a, 0.5),
    arctan: arcotangente,
    abs: a => (a[0] === 0 ? a.map((_, k) => (k ? NaN : 0)) : a.map(z => z * Math.sign(a[0]))),
    sgn: a => costante(Math.sign(a[0]), grado(a))
};

const OPERAZIONI = {
    '+': piu,
    '-': (a, b) => piu(a, b, -1),
    '*': per,
    '/': diviso,
    '^': (a, b) => (b.slice(1).every(z => z === 0) ? elevata(a, b[0]) : esponenziale(per(b, logaritmo(a))))
};

/** La serie dell'espressione quando ogni variabile è una serie nello stesso incremento h. */
export function serie(A, variabili, quanto) {
    if (A.n !== undefined) return costante(A.n, quanto);
    if (A.v) return variabili[A.v];
    const a = serie(A.a, variabili, quanto);
    if (A.o === 'neg') return a.map(z => -z);
    if (A.o) return OPERAZIONI[A.o](a, serie(A.b, variabili, quanto));
    if (!FUNZIONI[A.f]) throw new Error(`«${A.f}» è senza derivata`);
    return FUNZIONI[A.f](a);
}

/** I coefficienti di Taylor in c fino al grado k: quello di posto j è la derivata j-esima divisa per j!. */
export function taylor(testo, c, k, nome = 'x') {
    const variabile = costante(c, k);
    if (k) variabile[1] = 1;
    return serie(typeof testo === 'string' ? leggi(testo) : testo, { [nome]: variabile }, k);
}
/** Il polinomio che ha quei coefficienti attorno a c. */
export const polinomio = (coefficienti, c) => x => coefficienti.reduceRight((s, a) => s * (x - c) + a, 0);

export function derivata(testo, c, ordine = 1) {
    let fattoriale = 1;
    for (let k = 2; k <= ordine; k++) fattoriale *= k;
    return taylor(testo, c, ordine)[ordine] * fattoriale;
}

/** Le derivate parziali di un'espressione in più variabili, nel punto dato come { x: 1, y: 2 }. */
export function gradiente(testo, punto) {
    const A = typeof testo === 'string' ? leggi(testo) : testo;
    return Object.fromEntries(
        Object.keys(punto).map(nome => {
            const variabili = Object.fromEntries(
                Object.entries(punto).map(([altro, v]) => [altro, [v, altro === nome ? 1 : 0]])
            );
            return [nome, serie(A, variabili, 1)[1]];
        })
    );
}

/** Le derivate seconde in x e y: { xx, xy, yy }. La mista si ricava dalla derivata seconda lungo la diagonale. */
export function hessiana(testo, { x, y }) {
    const A = typeof testo === 'string' ? leggi(testo) : testo,
        lungo = (dx, dy) => 2 * serie(A, { x: [x, dx, 0], y: [y, dy, 0] }, 2)[2],
        xx = lungo(1, 0),
        yy = lungo(0, 1);
    return { xx, yy, xy: (lungo(1, 1) - xx - yy) / 2 };
}
