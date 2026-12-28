/** La sfera di un qubit dentro un disegno più grande: contorno, cerchi, nomi dei punti, l'asse di un giro, le strade percorse e
 * lo stato. Le coordinate sono quelle di bloch.js, viste di fronte. */
import { proietta } from '../../bloch.js';
import { freccia, sv } from '../comune.js';

const NOMI = [
        [[0, 0, 1], '|0⟩'],
        [[0, 0, -1], '|1⟩'],
        [[1, 0, 0], '|+⟩', 1.5],
        [[0, 1, 0], '|i⟩']
    ],
    cerchio = f => Array.from({ length: 61 }, (_, k) => f((k * Math.PI) / 30));

export class Palla {
    constructor(cx, cy, r) {
        Object.assign(this, { cx, cy, r });
    }
    punto = (v, k = 1) => {
        const [x, y] = proietta(v);
        return [this.cx + k * this.r * x, this.cy - k * this.r * y];
    };
    /** Una strada sulla superficie, per punti. */
    via = (punti, classe) =>
        sv('path', {
            d:
                'M' +
                punti
                    .map(v =>
                        this.punto(v)
                            .map(x => x.toFixed(1))
                            .join(' ')
                    )
                    .join('L'),
            class: classe
        });
    fondo({ nomi = true } = {}) {
        return [
            sv('circle', { cx: this.cx, cy: this.cy, r: this.r, class: 'palla-giro' }),
            this.via(
                cerchio(t => [Math.cos(t), Math.sin(t), 0]),
                'cerchio-giro'
            ),
            this.via(
                cerchio(t => [0, Math.sin(t), Math.cos(t)]),
                'cerchio-giro'
            ),
            ...(nomi
                ? NOMI.map(([v, nome, quanto = 1.17]) => {
                      const [x, y] = this.punto(v, quanto);
                      return sv('text', { x, y: y + 4, class: 'tacca' }, nome);
                  })
                : [])
        ];
    }
    /** L'asse attorno a cui gira una porta: attraversa la sfera ed esce da entrambe le parti. */
    asse(v, classe = '') {
        const [a, b] = [this.punto(v, 1.12), this.punto(v, -1.12)],
            [c, d] = this.punto(v, 1);
        return [
            sv('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], class: `asse-giro ${classe}` }),
            sv('circle', { cx: c, cy: d, r: 3.4, class: `perno-giro ${classe}` })
        ];
    }
    stato = (v, classe = 'freccia-q') => {
        const [x, y] = this.punto(v);
        return freccia(this.cx, this.cy, x, y, { classe });
    };
    pallino = (v, classe, r = 5) => {
        const [x, y] = this.punto(v);
        return sv('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r, class: classe });
    };
}
/** Una barra con il suo nome a sinistra e la quota a destra. */
export const barraQuota = ({ x, y, nome, quota, classe, larga = 100, scritta }) => [
    sv('text', { x, y: y + 13, class: 'tacca destra cifre-q' }, nome),
    sv('rect', { x: x + 6, y, width: larga, height: 18, rx: 3, class: 'corsia-q' }),
    quota > 1e-4
        ? sv('rect', { x: x + 6, y, width: larga * quota, height: 18, rx: 3, class: `barra-q ${classe}` })
        : null,
    sv('text', { x: x + larga + 12, y: y + 13, class: 'tacca sinistra' }, scritta)
];
