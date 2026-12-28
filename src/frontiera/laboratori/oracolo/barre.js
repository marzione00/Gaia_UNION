/** Colonne per i laboratori sugli algoritmi: una per configurazione, sopra o sotto lo zero, con il nome sotto. */
import { etichetta } from '../../circuiti.js';
import { sv } from '../comune.js';
import { Piano } from '../piano.js';

/** Un piano con un posto per ogni configurazione. */
export const postiPer = (N, [y0, y1], { alto, basso, sinistra = 44, destra = 446 }) =>
    new Piano([-0.5, N - 0.5], [y0, y1], { alto, basso, sinistra, destra });
/** Le colonne. `classe(i)` ne sceglie il colore. */
export const colonneQ = (P, valori, { classe = () => 'zero', larga = 0.72 } = {}) =>
    valori.map((v, i) => {
        const [zero, cima] = [P.Y(0), P.Y(v)],
            w = Math.max(1, larga * (P.X(1) - P.X(0)));
        return sv('rect', {
            x: (P.X(i) - w / 2).toFixed(1),
            y: Math.min(zero, cima).toFixed(1),
            width: w.toFixed(1),
            height: Math.max(0.6, Math.abs(zero - cima)).toFixed(1),
            class: `barra-q ${classe(i)}`
        });
    });
/** I nomi sotto le colonne: in base due fino a otto, uno per uno fino a sedici, poi qualche numero. */
export function nomiSotto(P, n, y, { classe = () => '', ogni = 2 ** Math.max(0, n - 3) } = {}) {
    const N = 2 ** n,
        passo = n <= 4 ? 1 : ogni;
    return Array.from({ length: Math.ceil(N / passo) }, (_, k) => k * passo).map(i =>
        sv(
            'text',
            { x: P.X(i).toFixed(1), y, class: `tacca ${n <= 3 ? 'cifre-q' : ''} ${classe(i)}` },
            n <= 3 ? etichetta(n, i) : String(i)
        )
    );
}
/** Il posto toccato, da 0 a N − 1, dentro un elenco, o null. */
export const postoToccato = (P, N, alto, basso) => (disegno, evento) => {
    const p = new DOMPoint(evento.clientX, evento.clientY).matrixTransform(disegno.getScreenCTM().inverse()),
        i = Math.round(P.x0 + ((p.x - P.sinistra) / (P.destra - P.sinistra)) * (P.x1 - P.x0));
    return p.y >= alto && p.y <= basso && i >= 0 && i < N ? [i] : null;
};
