/** Espressioni scritte a mano, come «x^2*sin(1/x)»: si leggono in un albero, si calcolano in un punto, si scrivono in LaTeX.
 *
 * Un nodo dell'albero è un numero `{ n }` (con `c` se è una costante con un nome), una variabile `{ v }`, una funzione
 * `{ f, a }` oppure un'operazione `{ o, a, b }`, con `o: 'neg'` per il segno meno davanti. */
import { numeroTeX } from '../calcolo.js';

function fattoriale(x) {
    if (!Number.isInteger(x) || x < 0) return NaN;
    let p = 1;
    for (let k = 2; k <= x; k++) p *= k;
    return p;
}

const FUNZIONI = {
    sin: Math.sin,
    cos: Math.cos,
    tan: Math.tan,
    exp: Math.exp,
    ln: Math.log,
    sqrt: Math.sqrt,
    abs: Math.abs,
    arctan: Math.atan,
    sgn: Math.sign,
    fact: fattoriale
};
const COSTANTI = { pi: Math.PI, e: Math.E };
const SEGNO = /\s*(\d+\.?\d*|\.\d+|[a-z]+|[-+*/^()])/gy;

/** Legge un'espressione e ne restituisce l'albero. Un testo sbagliato produce un errore spiegato. */
export function leggi(testo) {
    const segni = testo.match(SEGNO)?.map(t => t.trim()) || [];
    if (segni.join('') !== testo.replace(/\s+/g, '')) throw new Error(`segno inatteso in «${testo}»`);
    let i = 0;
    const chiudi = () => {
        if (segni[i++] !== ')') throw new Error(`parentesi aperta in «${testo}»`);
    };
    /** Una catena di operazioni dello stesso peso, da sinistra a destra. */
    const catena = (operazioni, parte) => {
        let a = parte();
        while (operazioni.includes(segni[i])) {
            const o = segni[i++];
            a = { o, a, b: parte() };
        }
        return a;
    };
    const somma = () => catena(['+', '-'], prodotto),
        prodotto = () => catena(['*', '/'], conSegno);
    function conSegno() {
        if (segni[i] !== '-') return potenza();
        i++;
        return { o: 'neg', a: conSegno() };
    }
    function potenza() {
        const a = atomo();
        if (segni[i] !== '^') return a;
        i++;
        return { o: '^', a, b: conSegno() };
    }
    function atomo() {
        const t = segni[i++];
        if (t === undefined) throw new Error(`espressione incompleta: «${testo}»`);
        if (/^[\d.]/.test(t)) return { n: Number(t) };
        if (t === '(') {
            const a = somma();
            chiudi();
            return a;
        }
        if (FUNZIONI[t]) {
            if (segni[i++] !== '(') throw new Error(`«${t}» vuole le parentesi`);
            const a = somma();
            chiudi();
            return { f: t, a };
        }
        if (/^[a-z]+$/.test(t)) return t in COSTANTI ? { n: COSTANTI[t], c: t } : { v: t };
        throw new Error(`segno inatteso «${t}»`);
    }
    const albero = somma();
    if (i < segni.length) throw new Error(`segno inatteso «${segni[i]}»`);
    return albero;
}

/** Una potenza. Le radici dispari di un numero negativo hanno senso: x^(1/3) vale −1 in −1. */
export function potenzaDi(a, b) {
    if (a < 0 && !Number.isInteger(b)) {
        const indice = 1 / b,
            intero = Math.round(indice);
        return Math.abs(indice - intero) < 1e-12 && intero % 2 ? -((-a) ** b) : NaN;
    }
    return a === 0 && b < 0 ? NaN : a ** b;
}

const OPERAZIONI = {
    '+': (a, b) => a + b,
    '-': (a, b) => a - b,
    '*': (a, b) => a * b,
    '/': (a, b) => (b === 0 ? NaN : a / b),
    '^': potenzaDi
};

/** Il valore dell'albero quando le variabili hanno i valori dati; NaN dove l'espressione è priva di senso. */
export function valore(A, variabili) {
    if (A.n !== undefined) return A.n;
    if (A.v) return variabili[A.v];
    const a = valore(A.a, variabili);
    if (A.f) return FUNZIONI[A.f](a);
    return A.o === 'neg' ? -a : OPERAZIONI[A.o](a, valore(A.b, variabili));
}

const albero = testo => (typeof testo === 'string' ? leggi(testo) : testo);

/** Un'espressione come funzione JavaScript delle variabili nominate: funzione('x*y', 'x', 'y')(2, 3) vale 6. */
export function funzione(testo, ...nomi) {
    const A = albero(testo),
        variabili = {};
    if (!nomi.length) nomi = ['x'];
    return (...valori) => {
        for (let k = 0; k < nomi.length; k++) variabili[nomi[k]] = valori[k];
        return valore(A, variabili);
    };
}

/* ---------- LaTeX ---------- */

/** Quanto lega un'operazione: chi lega meno del posto in cui si trova va fra parentesi. */
const PESO = { '+': 1, '-': 1, neg: 2, '*': 3, '/': 5, '^': 4 },
    ATOMO = 6,
    peso = A => (A.o ? PESO[A.o] : ATOMO),
    fraParentesi = t => `\\left(${t}\\right)`,
    conPeso = (A, minimo) => (peso(A) < minimo ? fraParentesi(scrivi(A)) : scrivi(A)),
    numerico = A => A.n !== undefined && !A.c;

const FUNZIONI_TEX = {
    sqrt: a => `\\sqrt{${scrivi(a)}}`,
    abs: a => `\\left|${scrivi(a)}\\right|`,
    exp: a => `e^{${scrivi(a)}}`,
    fact: a => `${conPeso(a, ATOMO)}!`,
    sgn: a => `\\operatorname{sgn}${fraParentesi(scrivi(a))}`
};

function funzioneTeX({ f, a }) {
    if (FUNZIONI_TEX[f]) return FUNZIONI_TEX[f](a);
    return a.v || a.n !== undefined ? `\\${f} ${scrivi(a)}` : `\\${f}${fraParentesi(scrivi(a))}`;
}

function potenzaTeX({ a, b }) {
    // Un esponente 1/n si scrive come radice.
    if (b.o === '/' && b.a.n === 1 && Number.isInteger(b.b.n))
        return `\\sqrt${b.b.n === 2 ? '' : `[${b.b.n}]`}{${scrivi(a)}}`;
    const chiusa = !a.o && (!a.f || a.f === 'abs' || a.f === 'sqrt');
    return `${chiusa ? scrivi(a) : fraParentesi(scrivi(a))}^{${scrivi(b)}}`;
}

/** Fra due numeri serve il punto; altrove basta uno spazio sottile. */
function prodottoTeX({ a, b }) {
    const punto = numerico(b) || (b.o === '^' && numerico(b.a));
    return `${conPeso(a, 3)}${punto ? '\\cdot ' : '\\,'}${conPeso(b, 3)}`;
}

function scrivi(A) {
    if (A.c) return A.c === 'pi' ? '\\pi' : A.c;
    if (A.n !== undefined) return numeroTeX(A.n, 4);
    if (A.v) return A.v;
    if (A.f) return funzioneTeX(A);
    switch (A.o) {
        case 'neg':
            return `-${conPeso(A.a, 3)}`;
        case '/':
            return `\\frac{${scrivi(A.a)}}{${scrivi(A.b)}}`;
        case '^':
            return potenzaTeX(A);
        case '*':
            return prodottoTeX(A);
        default:
            return `${scrivi(A.a)}${A.o}${conPeso(A.b, A.o === '-' ? 2 : 1)}`;
    }
}

/** L'espressione in LaTeX. */
export const inTeX = testo => scrivi(albero(testo));
