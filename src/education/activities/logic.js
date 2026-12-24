/** Statements to prove or to refute with a counterexample. */
import { fmt } from './shared.js';

// ---------- Statements with quantifiers ----------
const isPrime = n => {
    if (!Number.isInteger(n) || n < 2) return false;
    for (let d = 2; d * d <= n; d++) if (n % d === 0) return false;
    return true;
};

export const STATEMENTS = Object.freeze([
    {
        id: 'sq-ge',
        text: 'Per ogni numero naturale n, n² ≥ n.',
        kind: 'all',
        truth: true,
        values: [0, 1, 2, 3, 5, 10],
        holds: n => n * n >= n,
        show: n => `${fmt(n)}² = ${fmt(n * n)}`,
        reason: 'Vale per ogni naturale: n² − n = n(n − 1), prodotto di due naturali, non è mai negativo. Gli esempi provati non bastavano: serve questo argomento.'
    },
    {
        id: 'sq-gt',
        text: 'Per ogni numero intero n, n² > n.',
        kind: 'all',
        truth: false,
        values: [-3, -1, 0, 1, 2, 5],
        holds: n => n * n > n,
        show: n => `${fmt(n)}² = ${fmt(n * n)}`,
        reason: 'Per n = 0 e per n = 1 si ottiene un’uguaglianza, e l’enunciato chiede una disuguaglianza stretta.'
    },
    {
        id: 'even-square',
        text: 'Per ogni intero n, se n è pari allora n² è pari.',
        kind: 'all',
        truth: true,
        values: [-4, -1, 0, 2, 3, 6],
        holds: n => n % 2 !== 0 || (n * n) % 2 === 0,
        show: n => `n² = ${fmt(n * n)}`,
        reason: 'Se n è pari si scrive n = 2k e n² = 4k² = 2(2k²), che è pari. I valori dispari non contano: l’ipotesi non è soddisfatta.'
    },
    {
        id: 'even-four',
        text: 'Per ogni intero n, se n è pari allora n è divisibile per 4.',
        kind: 'all',
        truth: false,
        values: [-4, 0, 2, 4, 6, 8],
        holds: n => n % 2 !== 0 || n % 4 === 0,
        show: n => `${fmt(n)} : 4 = ${fmt(n / 4)}`,
        reason: 'È l’inversa di una proposizione vera («se n è divisibile per 4 allora è pari»). L’inversa va controllata a parte: n = 2 la smentisce.'
    },
    {
        id: 'euler',
        text: 'Per ogni numero naturale n, n² + n + 41 è un numero primo.',
        kind: 'all',
        truth: false,
        values: [0, 1, 2, 10, 39, 40],
        holds: n => isPrime(n * n + n + 41),
        show: n => `n² + n + 41 = ${fmt(n * n + n + 41)}`,
        reason: 'Vale da n = 0 a n = 39, ma per n = 40 si ottiene 1681 = 41 · 41. Quaranta casi favorevoli non dimostravano nulla.'
    },
    {
        id: 'square-sum',
        text: 'Per ogni numero reale x, (x + 1)² = x² + 1.',
        kind: 'all',
        truth: false,
        values: [-1, 0, 0.5, 1, 2, 3],
        holds: x => (x + 1) ** 2 === x * x + 1,
        show: x => `(x + 1)² = ${fmt((x + 1) ** 2)}, x² + 1 = ${fmt(x * x + 1)}`,
        reason: 'Manca il doppio prodotto: (x + 1)² = x² + 2x + 1. L’uguaglianza vale solo per x = 0.'
    },
    {
        id: 'even-prime',
        text: 'Esiste un numero primo pari.',
        kind: 'exists',
        truth: true,
        values: [2, 3, 4, 5, 6, 9],
        holds: n => isPrime(n) && n % 2 === 0,
        show: n => `${fmt(n)}: ${isPrime(n) ? 'primo' : 'non primo'}, ${n % 2 === 0 ? 'pari' : 'dispari'}`,
        reason: 'Basta un testimone: 2 è primo ed è pari. Per una proposizione esistenziale un solo esempio è una dimostrazione.'
    },
    {
        id: 'odd-even',
        text: 'Esiste un numero naturale n tale che 2n + 1 è pari.',
        kind: 'exists',
        truth: false,
        values: [0, 1, 2, 3, 7, 10],
        holds: n => (2 * n + 1) % 2 === 0,
        show: n => `2n + 1 = ${fmt(2 * n + 1)}`,
        reason: 'Nessun valore funziona: 2n + 1 lascia sempre resto 1 nella divisione per 2. Per negare un’esistenziale serve un argomento valido per tutti i casi.'
    }
]);

export const statementIds = new Set(STATEMENTS.map(s => s.id));

export function testValue(statement, v) {
    return { value: v, holds: statement.holds(v), text: statement.show(v) };
}

/** verdict: 'vera' | 'falsa'; counter: a value chosen to refute a universal statement. */
export function checkStatement(statement, verdict, counter = null) {
    if (!['vera', 'falsa'].includes(verdict)) throw Error('Verdetto non valido');
    if (verdict === 'vera' && statement.truth) return { ok: true, message: 'Esatto. ' + statement.reason };
    if (verdict === 'vera')
        return {
            ok: false,
            message:
                statement.kind === 'all'
                    ? 'C’è almeno un caso in cui l’enunciato non vale. Prova altri valori, anche lo zero e i numeri negativi.'
                    : 'Nessuno dei valori possibili rende vero l’enunciato. Cerca il motivo.'
        };
    if (statement.truth)
        return {
            ok: false,
            message:
                statement.kind === 'all'
                    ? 'Nessun valore smentisce l’enunciato. Riesci a spiegare perché vale sempre?'
                    : 'Prova i valori del banco: uno di essi è un testimone.'
        };
    if (statement.kind === 'exists') return { ok: true, message: 'Esatto. ' + statement.reason };
    if (counter === null)
        return {
            ok: false,
            message: 'Per dire che un’affermazione «per ogni» è falsa scegli un controesempio tra i valori provati.'
        };
    if (!statement.values.includes(counter)) throw Error('Valore non previsto');
    return statement.holds(counter)
        ? { ok: false, message: `Con ${fmt(counter)} l’enunciato vale: un controesempio deve renderlo falso.` }
        : { ok: true, message: `Esatto: ${fmt(counter)} è un controesempio. ${statement.reason}` };
}
