/** Due insiemi uno di fronte all'altro, con le frecce della relazione. */
import { freccia, sv } from '../comune.js';

const SINISTRA = 120,
    DESTRA = 340;
const altezza = (k, quanti) => 158 + (k - (quanti - 1) / 2) * Math.min(58, 262 / quanti);

/** `accese` sono le frecce in risalto, `spenti` i nodi rimasti soli: `{ x: [..], y: [..] }`. */
export function insiemi(R, nomiX, nomiY, { accese = [], spenti = { x: [], y: [] } } = {}) {
    const viva = (a, b) => accese.some(([p, q]) => p === a && q === b),
        nodo = (x, y, nome, solo, lato) =>
            sv(
                'g',
                { class: 'elemento' + (solo ? ' solo' : '') },
                sv('circle', { cx: x, cy: y, r: 7 }),
                sv('text', { x: x + lato * 14, y: y + 5, class: lato < 0 ? 'tacca destra' : 'tacca sinistra' }, nome)
            );
    return [
        sv('ellipse', { cx: SINISTRA - 26, cy: 158, rx: 84, ry: 148, class: 'insieme' }),
        sv('ellipse', { cx: DESTRA + 26, cy: 158, rx: 84, ry: 148, class: 'insieme' }),
        ...R.flatMap((riga, a) =>
            riga.flatMap((r, b) =>
                r
                    ? [
                          freccia(SINISTRA + 9, altezza(a, nomiX.length), DESTRA - 9, altezza(b, nomiY.length), {
                              classe: viva(a, b) ? 'legame vivo' : 'legame',
                              testa: 10
                          })
                      ]
                    : []
            )
        ),
        ...nomiX.map((n, a) => nodo(SINISTRA, altezza(a, nomiX.length), n, spenti.x.includes(a), -1)),
        ...nomiY.map((n, b) => nodo(DESTRA, altezza(b, nomiY.length), n, spenti.y.includes(b), 1))
    ];
}
