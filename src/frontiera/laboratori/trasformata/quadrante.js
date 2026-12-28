/** Un quadrante con la sua lancetta: la fase è in giri, zero sta a destra e si gira in senso antiorario, come per i numeri
 * complessi. */
import { sv } from '../comune.js';

export function quadrante(
    cx,
    cy,
    r,
    fase,
    { classe = 'uno', ombra = null, vuoto = false, nome = '', valore = '' } = {}
) {
    const punta = (f, m = 0.86) => [cx + m * r * Math.cos(2 * Math.PI * f), cy - m * r * Math.sin(2 * Math.PI * f)],
        lancetta = (f, tinta) => {
            const [x, y] = punta(f);
            return [
                sv('line', {
                    x1: cx,
                    y1: cy,
                    x2: x.toFixed(1),
                    y2: y.toFixed(1),
                    class: `lancetta-q ${tinta}`,
                    'stroke-width': Math.max(1.6, r / 11).toFixed(1)
                }),
                sv('circle', {
                    cx: x.toFixed(1),
                    cy: y.toFixed(1),
                    r: Math.max(1.6, r / 9).toFixed(1),
                    class: `punta-q ${tinta}`
                })
            ];
        };
    return sv(
        'g',
        {},
        sv('circle', { cx, cy, r, class: 'quadrante-q' }),
        r > 16 ? sv('line', { x1: cx + r - 5, y1: cy, x2: cx + r, y2: cy, class: 'zero-q' }) : null,
        ...(ombra === null ? [] : lancetta(ombra, 'ombra')),
        ...(vuoto ? [] : lancetta(fase, classe)),
        nome ? sv('text', { x: cx, y: cy - r - 7, class: 'tacca' }, nome) : null,
        valore ? sv('text', { x: cx, y: cy + r + 17, class: 'tacca cifre-q' }, valore) : null
    );
}
/** Una fase scritta come frazione di giro con denominatore `N`, ridotta: «3/8», «0». */
export function frazioneDiGiro(fase, N) {
    let a = Math.round((((fase % 1) + 1) % 1) * N) % N,
        b = N;
    if (!a) return '0';
    while (a % 2 === 0) {
        a /= 2;
        b /= 2;
    }
    return `${a}/${b}`;
}
