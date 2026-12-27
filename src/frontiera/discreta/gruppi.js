/** Strutture algebriche finite (3.8.0): resti, simmetrie di un poligono, campi con pⁿ elementi, tutte lette dalla loro
 * tabella. Gli elementi sono numeri da 0 a n − 1, ciascuno con il suo nome. */
import { mcd } from './modulare.js';

const ESPONENTI = ['', '', '²', '³', '⁴', '⁵', '⁶', '⁷', '⁸', '⁹'];
/** I polinomi irriducibili che costruiscono i campi non primi: coefficienti dal termine noto in su. */
const IRRIDUCIBILI = { 4: [2, [1, 1, 1]], 8: [2, [1, 1, 0, 1]], 9: [3, [1, 0, 1]], 16: [2, [1, 1, 0, 0, 1]] };

const cifre = (a, p, quante) => Array.from({ length: quante }, (_, k) => Math.floor(a / p ** k) % p);
const daCifre = (c, p) => c.reduce((s, x, k) => s + x * p ** k, 0);
/** Un polinomio come si scrive a mano: x² + 1, 2x + 1. */
export const polinomio = c =>
    c
        .map((x, k) => (x ? (x > 1 || !k ? x : '') + (k ? 'x' : '') + ESPONENTI[k] : ''))
        .filter(Boolean)
        .reverse()
        .join(' + ') || '0';
/** Prodotto di due polinomi a coefficienti in Z_p, ridotto con il polinomio `modulo`. */
export function prodotto(a, b, p, modulo) {
    const grado = modulo.length - 1,
        c = Array(a.length + b.length - 1).fill(0);
    a.forEach((x, i) => b.forEach((y, j) => (c[i + j] = (c[i + j] + x * y) % p)));
    for (let k = c.length - 1; k >= grado; k--) {
        const q = c[k];
        if (q) modulo.forEach((m, j) => (c[k - grado + j] = (((c[k - grado + j] - q * m) % p) + p) % p));
    }
    return Array.from({ length: grado }, (_, k) => c[k] || 0);
}

const numeri = n => Array.from({ length: n }, (_, k) => k);
const dallaTabella = (nomi, op) => ({ n: nomi.length, nomi, op });

function campo(q, segno) {
    const [p, modulo] = IRRIDUCIBILI[q] || [q, [0, 1]],
        grado = IRRIDUCIBILI[q] ? modulo.length - 1 : 1,
        c = a => cifre(a, p, grado),
        nomi = numeri(q).map(a => (grado === 1 ? String(a) : polinomio(c(a)))),
        piu = (a, b) =>
            daCifre(
                c(a).map((x, k) => (x + c(b)[k]) % p),
                p
            ),
        per = (a, b) => (grado === 1 ? (a * b) % p : daCifre(prodotto(c(a), c(b), p, modulo), p));
    /** `sigle`: i soli coefficienti, dal grado più alto, per scrivere in poco posto: 101 è x² + 1. */
    const sigle = numeri(q).map(a => c(a).reverse().join(''));
    if (segno === '+') return { ...dallaTabella(nomi, piu), sigle };
    if (segno !== '*') return { ...dallaTabella(nomi, per), sigle };
    // nel gruppo moltiplicativo lo zero resta fuori
    return { ...dallaTabella(nomi.slice(1), (a, b) => per(a + 1, b + 1) - 1), sigle: sigle.slice(1) };
}
/** Le simmetrie del poligono di n lati: prima le rotazioni, poi i ribaltamenti s·rᵏ. */
function diedrale(n) {
    const nomi = [
        ...numeri(n).map(k => (k ? 'r' + (ESPONENTI[k] || '') : '1')),
        ...numeri(n).map(k => 's' + (k ? 'r' + ESPONENTI[k] : ''))
    ];
    return dallaTabella(nomi, (a, b) => {
        const [sa, ka, sb, kb] = [a >= n, a % n, b >= n, b % n];
        // r·s = s·r⁻¹: passando un ribaltamento la rotazione cambia verso
        return (((sb ? -ka : ka) + kb + n) % n) + (sa !== sb ? n : 0);
    });
}
/** Una struttura dal suo nome: `Z6+`, `Z6.` (tutti i resti, con il prodotto), `Z7*` (gli invertibili), `D4`, `F8+`,
 * `F8.`, `F8*`. */
export function struttura(nome) {
    const [, tipo, cifra, segno] = nome.match(/^([ZDF])(\d+)([+.*]?)$/) || [],
        n = Number(cifra);
    if (tipo === 'D') return diedrale(n);
    if (tipo === 'F') return campo(n, segno);
    if (tipo !== 'Z') throw new Error('struttura sconosciuta: ' + nome);
    if (segno === '+') return dallaTabella(numeri(n).map(String), (a, b) => (a + b) % n);
    if (segno === '.') return dallaTabella(numeri(n).map(String), (a, b) => (a * b) % n);
    const unita = numeri(n).filter(a => mcd(a, n) === 1);
    return dallaTabella(unita.map(String), (a, b) => unita.indexOf((unita[a] * unita[b]) % n));
}
export const tabella = G => numeri(G.n).map(a => numeri(G.n).map(b => G.op(a, b)));

/** Quali richieste di un gruppo sono soddisfatte, e un esempio che smentisce le altre. */
export function assiomi(G) {
    const tutti = numeri(G.n),
        neutro = tutti.find(e => tutti.every(a => G.op(e, a) === a && G.op(a, e) === a)),
        senzaInverso = neutro === undefined ? tutti[0] : tutti.find(a => !tutti.some(b => G.op(a, b) === neutro));
    return {
        associativa: tutti.every(a => tutti.every(b => tutti.every(c => G.op(G.op(a, b), c) === G.op(a, G.op(b, c))))),
        neutro: neutro ?? null,
        inversi: neutro !== undefined && senzaInverso === undefined,
        senzaInverso: senzaInverso ?? null,
        commutativa: tutti.every(a => tutti.every(b => G.op(a, b) === G.op(b, a)))
    };
}
/** Le potenze di un elemento, dalla prima fino a quando si ripetono. */
export function potenze(G, a) {
    const via = [a];
    for (let x = G.op(a, a); !via.includes(x); x = G.op(x, a)) via.push(x);
    return via;
}
/** Il più piccolo insieme chiuso che contiene gli elementi dati: in un gruppo finito è un sottogruppo. */
export function generato(G, generatori) {
    const H = new Set(generatori);
    let prima = -1;
    while (H.size !== prima) {
        prima = H.size;
        for (const a of [...H]) for (const b of [...H]) H.add(G.op(a, b));
    }
    return [...H].sort((a, b) => a - b);
}
/** Le classi laterali a·H: dividono il gruppo in parti uguali. */
export function laterali(G, H) {
    const messi = new Set();
    return numeri(G.n).flatMap(a => {
        if (messi.has(a)) return [];
        const classe = H.map(h => G.op(a, h));
        classe.forEach(x => messi.add(x));
        return [classe];
    });
}
/** L'inverso di un elemento, o -1. */
export const inversoIn = (G, a) => {
    const { neutro } = assiomi(G);
    return numeri(G.n).findIndex(b => G.op(a, b) === neutro);
};
