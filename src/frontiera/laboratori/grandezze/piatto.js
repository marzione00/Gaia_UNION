/** Il cerchio in cui sta uno stato con longitudine zero, visto di fronte: |0⟩ in alto, |+⟩ a destra. Lo usano gli strumenti di
 * questo laboratorio per mostrare lo stato e gli assi. */
import { freccia, sv } from '../comune.js';

export const inPiano = g => [Math.sin((g * Math.PI) / 180), 0, Math.cos((g * Math.PI) / 180)];
/** Il cerchio con centro in (cx, cy) e raggio r, lo stato a `stato` gradi e gli assi elencati, ognuno con il suo nome. */
export function piatto({ cx, cy, r, stato, assi = [] }) {
    const punto = (g, k) => {
        const [x, , z] = inPiano(g);
        return [cx + k * r * x, cy - k * r * z];
    };
    return [
        sv('circle', { cx, cy, r, class: 'piatto-q' }),
        ...assi.flatMap(({ gradi, nome, classe = '' }) => {
            const [a, b] = [punto(gradi, 1), punto(gradi + 180, 1)],
                [x, y] = punto(gradi, 1.17);
            return [
                sv('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], class: `asse-misura ${classe}` }),
                nome ? sv('text', { x, y: y + 4, class: 'tacca nome-tappa' }, nome) : null
            ];
        }),
        freccia(cx, cy, ...punto(stato, 1), { classe: 'freccia-q totale' })
    ];
}
