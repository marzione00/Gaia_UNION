/** La sezione verticale della sfera di Bloch, quella che contiene |0⟩, |+⟩, |1⟩ e |−⟩: un cerchio in cui gli stati certi stanno
 * sul bordo e le miscele dentro. Un punto è [x, y, z], e y resta nascosta. */
import { freccia, sv } from '../comune.js';

export class Sezione {
    constructor(cx, cy, r) {
        Object.assign(this, { cx, cy, r });
    }
    punto = ([x, , z], quanto = 1) => [this.cx + quanto * this.r * x, this.cy - quanto * this.r * z];
    fondo() {
        const { cx, cy, r } = this;
        return [
            sv('circle', { cx, cy, r, class: 'palla-giro' }),
            sv('line', { x1: cx - r, y1: cy, x2: cx + r, y2: cy, class: 'cerchio-giro' }),
            sv('line', { x1: cx, y1: cy - r, x2: cx, y2: cy + r, class: 'cerchio-giro' }),
            ...[
                [0, -r - 8, '|0⟩'],
                [0, r + 18, '|1⟩'],
                [r + 17, 4, '|+⟩'],
                [-r - 17, 4, '|−⟩']
            ].map(([x, y, nome]) => sv('text', { x: cx + x, y: cy + y, class: 'tacca' }, nome))
        ];
    }
    freccia(v, classe) {
        return freccia(this.cx, this.cy, ...this.punto(v), { classe: `freccia-q ${classe}` });
    }
    /** Un pallino di raggio `r`, grande a piacere. */
    pallino(v, classe, r = 5) {
        const [x, y] = this.punto(v);
        return sv('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: r.toFixed(1), class: `dato ${classe}` });
    }
    tratto(a, b, classe) {
        const [[x1, y1], [x2, y2]] = [this.punto(a), this.punto(b)];
        return sv('line', { x1, y1, x2, y2, class: classe });
    }
    /** L'immagine del cerchio: un'ellisse con semiassi k sulle due direzioni e centro in t. */
    ellisse({ k, t }, classe) {
        const [cx, cy] = this.punto(t);
        return sv('ellipse', {
            cx,
            cy,
            rx: Math.max(0.5, this.r * Math.abs(k[0])).toFixed(1),
            ry: Math.max(0.5, this.r * Math.abs(k[2])).toFixed(1),
            class: classe
        });
    }
}
