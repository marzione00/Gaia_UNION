/** Zeros of a function by halving the interval. */
import { num } from './shared.js';

export const BISECTION_TASKS = Object.freeze([
    {
        id: 'radice-due',
        label: 'f(x) = x² − 2',
        a: 1,
        b: 2,
        f: x => x * x - 2,
        guaranteed: true,
        steps: 5,
        note: 'La radice è √2 ≈ 1,41421: ogni intervallo trovato la contiene.'
    },
    {
        id: 'reciproco',
        label: 'f(x) = 1/x',
        a: -1,
        b: 1,
        f: x => 1 / x,
        guaranteed: false,
        why: 'f(−1) = −1 e f(1) = 1 hanno segni opposti, ma f non è definita in x = 0, che sta dentro l’intervallo. Senza continuità il teorema non si applica, e infatti 1/x non vale mai zero.'
    },
    {
        id: 'cubica',
        label: 'f(x) = x³ − x − 1',
        a: 1,
        b: 2,
        f: x => x ** 3 - x - 1,
        guaranteed: true,
        steps: 5,
        note: 'La radice è circa 1,32472. Per le equazioni di terzo grado esiste una formula risolutiva, ma la bisezione arriva prima a un valore utilizzabile.'
    },
    {
        id: 'parabola',
        label: 'f(x) = x² − 0,25',
        a: -1,
        b: 1,
        f: x => x * x - 0.25,
        guaranteed: false,
        why: 'f(−1) e f(1) valgono entrambe 0,75: senza cambio di segno il teorema non garantisce nulla. Le radici esistono (−0,5 e 0,5), ma l’ipotesi non le rivela, e la bisezione non saprebbe quale metà tenere.'
    },
    {
        id: 'coseno',
        label: 'f(x) = cos x − x (x in radianti)',
        a: 0,
        b: 1,
        f: x => Math.cos(x) - x,
        guaranteed: true,
        steps: 5,
        note: 'La radice è circa 0,73909: l’unico numero uguale al proprio coseno. Non se ne conosce un’espressione con radici o frazioni, e la si calcola per approssimazione.'
    }
]);

export const bisectionIds = new Set(BISECTION_TASKS.map(t => t.id));

export const signWord = y => (y > 0 ? 'positivo' : y < 0 ? 'negativo' : 'zero');

const bothWord = y => (y > 0 ? 'positivi' : 'negativi');

export function formatNumber(x, d = 5) {
    return num(x, d);
}

/** answer: true if the student claims the theorem guarantees a zero in [a, b]. */
export function checkGuarantee(task, answer) {
    const fa = task.f(task.a),
        fb = task.f(task.b);
    if (answer === task.guaranteed)
        return task.guaranteed
            ? {
                  ok: true,
                  message: `Esatto: f è continua su [${num(task.a)}; ${num(task.b)}], f(${num(task.a)}) = ${num(fa)} e f(${num(task.b)}) = ${num(fb)} hanno segni opposti. Ora dimezza l’intervallo.`
              }
            : { ok: true, message: 'Esatto. ' + task.why };
    return task.guaranteed
        ? {
              ok: false,
              message:
                  'Controlla le due ipotesi: la funzione è continua su tutto l’intervallo e ai due estremi ha segni opposti. Quando valgono entrambe, il teorema garantisce almeno uno zero.'
          }
        : {
              ok: false,
              message:
                  'Non basta guardare i segni agli estremi: servono segni opposti e continuità su tutto l’intervallo. Controlla quale ipotesi manca.'
          };
}

/** side: 'left' keeps [a, m], 'right' keeps [m, b]. The kept half must show a change of sign. */
export function bisectionStep(task, a, b, side) {
    if (!['left', 'right'].includes(side) || !(a < b)) throw Error('Passo non valido');
    const m = (a + b) / 2,
        fa = task.f(a),
        fm = task.f(m),
        right = fa * fm <= 0 ? 'left' : 'right';
    if (fm === 0)
        return { ok: true, a: m, b: m, exact: true, message: `f(${num(m)}) = 0: il punto medio è la radice.` };
    if (side !== right)
        return {
            ok: false,
            a,
            b,
            message:
                side === 'left'
                    ? `f(${num(a)}) e f(${num(m)}) sono entrambi ${bothWord(fm)}: in [${num(a)}; ${num(m)}] non c’è cambio di segno e il teorema non garantisce nulla. Il cambio di segno è nell’altra metà.`
                    : `f(${num(m)}) e f(${num(b)}) sono entrambi ${bothWord(fm)}: in [${num(m)}; ${num(b)}] non c’è cambio di segno. Tieni la metà in cui i segni agli estremi sono opposti.`
        };
    const next = side === 'left' ? [a, m] : [m, b];
    return {
        ok: true,
        a: next[0],
        b: next[1],
        message: `Giusto: f(${num(m)}) = ${num(fm)}, ${signWord(fm)}. Il cambio di segno è in [${num(next[0])}; ${num(next[1])}], ampio ${num(next[1] - next[0])}.`
    };
}
