/** Curve, campi e superfici: velocità e curvatura, lavoro lungo un percorso, vortici e sorgenti, piccoli pezzi di
 * superficie. Le curve e le superfici sono elenchi di espressioni nel parametro t oppure in u e v. */
import { gradiente, taylor } from './derivate.js';
import { funzione, leggi } from './espressioni.js';
import { integrale } from './integrali.js';

/** Posizione, velocità e accelerazione di una curva nel piano, con rapidità e curvatura. */
export function moto([X, Y], t) {
    const [x, y] = [X, Y].map(c => taylor(c, t, 2, 't')),
        velocita = [x[1], y[1]],
        accelerazione = [2 * x[2], 2 * y[2]],
        rapidita = Math.hypot(...velocita),
        incrocio = velocita[0] * accelerazione[1] - velocita[1] * accelerazione[0];
    return { punto: [x[0], y[0]], velocita, accelerazione, rapidita, curvatura: incrocio / rapidita ** 3 };
}
/** La lunghezza di una curva fra due valori del parametro. */
export const lunghezza = (curva, a, b, quante = 60) => integrale(t => moto(curva, t).rapidita, a, b, quante);

/** Un campo piano pronto per i conti: il vettore in ogni punto, la divergenza e il rotore. */
export function campo([P, Q]) {
    const alberi = [P, Q].map(leggi),
        [p, q] = alberi.map(A => funzione(A, 'x', 'y')),
        derivate = (x, y) => alberi.map(A => gradiente(A, { x, y }));
    return {
        in: (x, y) => [p(x, y), q(x, y)],
        divergenza(x, y) {
            const [a, b] = derivate(x, y);
            return a.x + b.y;
        },
        rotore(x, y) {
            const [a, b] = derivate(x, y);
            return b.x - a.y;
        }
    };
}

/** Quanto lavoro fa il campo a ogni unità di parametro: F(r(t)) · r′(t). */
export function potenza(F, curva) {
    const alberi = curva.map(leggi);
    return t => {
        const { punto, velocita } = moto(alberi, t),
            [p, q] = F.in(...punto);
        return p * velocita[0] + q * velocita[1];
    };
}
export const lavoro = (F, curva, a, b, quante = 120) => integrale(potenza(F, curva), a, b, quante);

/** Un giro antiorario su un cerchio: quanto il campo accompagna il moto e quanto ne esce. */
export function giro(F, [x0, y0], r) {
    const lungo = parte =>
        integrale(
            a => {
                const n = [Math.cos(a), Math.sin(a)],
                    [p, q] = F.in(x0 + r * n[0], y0 + r * n[1]);
                return r * parte(p, q, n);
            },
            0,
            2 * Math.PI,
            60
        );
    return {
        circolazione: lungo((p, q, n) => q * n[0] - p * n[1]),
        flusso: lungo((p, q, n) => p * n[0] + q * n[1])
    };
}

export const vettoriale = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

/** Il punto di una superficie, le due direzioni tangenti e il vettore perpendicolare, lungo quanto si allarga lì un
 * quadratino del piano dei parametri. */
export function pezzo(superficie, u, v) {
    const derivate = superficie.map(s => gradiente(s, { u, v })),
        lungoU = derivate.map(d => d.u),
        lungoV = derivate.map(d => d.v),
        normale = vettoriale(lungoU, lungoV);
    return { lungoU, lungoV, normale, fattore: Math.hypot(...normale) };
}
/** L'area di una superficie sul rettangolo dei parametri. */
export const estensione = (superficie, [u0, u1], [v0, v1], quante = 24) =>
    integrale(u => integrale(v => pezzo(superficie, u, v).fattore, v0, v1, quante), u0, u1, quante);
