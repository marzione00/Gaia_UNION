/** Un campo di frecce sul piano: tutte della stessa lunghezza sullo schermo, più accese dove il campo è forte. */
import { sv, freccia } from '../comune.js';

const COLONNE = 15,
    RIGHE = 10;

export function frecce(P, campo) {
    const posti = [];
    for (let i = 0; i < COLONNE; i++)
        for (let j = 0; j < RIGHE; j++) {
            const x = P.x0 + ((P.x1 - P.x0) * (i + 0.5)) / COLONNE,
                y = P.y0 + ((P.y1 - P.y0) * (j + 0.5)) / RIGHE,
                [a, b] = campo.in(x, y),
                forza = Math.hypot(a, b);
            if (Number.isFinite(forza) && forza > 1e-9) posti.push({ x, y, a: a / forza, b: b / forza, forza });
        }
    const ordinate = posti.map(p => p.forza).sort((p, q) => p - q),
        piena = ordinate[Math.floor(ordinate.length * 0.9)] || 1;
    return posti.map(({ x, y, a, b, forza }) => {
        const [X, Y] = [P.X(x), P.Y(y)],
            nodo = freccia(X - a * 9, Y + b * 9, X + a * 9, Y - b * 9, { classe: 'campo', testa: 7 });
        nodo.setAttribute('opacity', (0.25 + 0.7 * Math.min(1, forza / piena)).toFixed(2));
        return nodo;
    });
}

/** Una freccia dal punto, lunga in proporzione al vettore e mai fuori misura. */
export function vettore(P, [x, y], [a, b], classe, { scala = 34, minima = 14, massima = 120 } = {}) {
    const norma = Math.hypot(a, b);
    if (!(norma > 1e-9)) return null;
    const lunga = Math.min(massima, Math.max(minima, norma * scala)),
        [X, Y] = [P.X(x), P.Y(y)];
    return freccia(X, Y, X + (a / norma) * lunga, Y - (b / norma) * lunga, { classe, testa: 12 });
}

/** Un cerchio nelle unità del piano. */
export const cerchio = (P, [x, y], r, classe) =>
    sv('circle', {
        cx: P.X(x).toFixed(1),
        cy: P.Y(y).toFixed(1),
        r: Math.abs(P.X(x + r) - P.X(x)).toFixed(1),
        class: classe
    });
