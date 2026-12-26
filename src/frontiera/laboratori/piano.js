/** Il piano dei laboratori di analisi (3.7.0): assi con le tacche, curve che si interrompono dove la funzione manca o
 * salta, punti e rette tagliati al bordo. */
import { numero } from '../calcolo.js';
import { sv } from './comune.js';
import { tacche } from './leggi.js';

export const LARGO = 460;
/** Quanto un tracciato può uscire dal riquadro, in alto e in basso, prima di essere fermato. */
const OLTRE = 400;
const cifre = v => v.toFixed(1);

/** Le coordinate, nelle misure del disegno, del punto toccato. */
export function toccato(disegno, { clientX, clientY }) {
    const p = new DOMPoint(clientX, clientY).matrixTransform(disegno.getScreenCTM().inverse());
    return [p.x, p.y];
}

/** Un riquadro con le sue due finestre di valori: x da x0 a x1, y da y0 a y1, disegnato fra `alto` e `basso`. */
export class Piano {
    constructor([x0, x1], [y0, y1], { alto = 12, basso = 292, sinistra = 40, destra = LARGO - 12 } = {}) {
        Object.assign(this, { x0, x1, y0, y1, alto, basso, sinistra, destra });
        this.ritaglio = 'ritaglio-' + Math.random().toString(36).slice(2, 10);
    }
    X = x => this.sinistra + ((x - this.x0) / (this.x1 - this.x0)) * (this.destra - this.sinistra);
    Y = y => this.basso - ((y - this.y0) / (this.y1 - this.y0)) * (this.basso - this.alto);

    linea([xa, ya], [xb, yb], classe) {
        const Y = y => cifre(Math.max(this.alto - OLTRE, Math.min(this.basso + OLTRE, this.Y(y))));
        return sv('line', { x1: cifre(this.X(xa)), y1: Y(ya), x2: cifre(this.X(xb)), y2: Y(yb), class: classe });
    }
    /** Una retta verticale o orizzontale da un bordo all'altro. */
    verticale = (x, classe) => this.linea([x, this.y0], [x, this.y1], classe);
    orizzontale = (y, classe) => this.linea([this.x0, y], [this.x1, y], classe);

    /** Griglia, assi e numeri. */
    assi({ nx = 7, ny = 6 } = {}) {
        const zero = v => (Math.abs(v) < 1e-9 ? 'asse' : 'fine');
        return [
            ...tacche(this.x0, this.x1, nx).flatMap(x => [
                this.verticale(x, zero(x)),
                sv('text', { x: cifre(this.X(x)), y: this.basso + 16, class: 'tacca' }, numero(x, 3))
            ]),
            ...tacche(this.y0, this.y1, ny).flatMap(y => [
                this.orizzontale(y, zero(y)),
                sv('text', { x: this.sinistra - 6, y: cifre(this.Y(y) + 4), class: 'tacca destra' }, numero(y, 3))
            ])
        ];
    }

    /** Il tracciato di una funzione fra a e b, diviso dove manca, esce troppo dal riquadro o salta più di `salto`, in
     * parti dell'altezza. */
    via(f, { a = this.x0, b = this.x1, passi = 480, salto = 0.55 } = {}) {
        const altezza = this.y1 - this.y0;
        let tracciato = '',
            prima = null;
        for (let k = 0; k <= passi; k++) {
            const x = a + ((b - a) * k) / passi,
                y = f(x);
            if (!Number.isFinite(y) || y > this.y1 + 2 * altezza || y < this.y0 - 2 * altezza) {
                prima = null;
                continue;
            }
            const stacca = prima === null || Math.abs(y - prima) > altezza * salto;
            tracciato += `${stacca ? 'M' : 'L'}${cifre(this.X(x))} ${cifre(this.Y(y))}`;
            prima = y;
        }
        return tracciato || 'M0 0';
    }
    curva(f, classe, opzioni) {
        return sv('path', { d: this.via(f, opzioni), class: classe });
    }
    /** Una spezzata per punti [x, y]; con `chiusa` torna al primo. */
    spezzata(punti, classe, { chiusa = false } = {}) {
        const via = punti.map(([x, y]) => `${cifre(this.X(x))} ${cifre(this.Y(y))}`).join('L');
        return sv('path', { d: `M${via}${chiusa ? 'Z' : ''}`, class: classe });
    }
    rettangolo(x0, x1, y0, y1, classe) {
        return sv('rect', {
            x: this.X(x0),
            y: this.Y(y1),
            width: Math.max(0, this.X(x1) - this.X(x0)),
            height: Math.max(0, this.Y(y0) - this.Y(y1)),
            class: classe
        });
    }
    /** Un punto, se sta nella finestra. */
    punto(x, y, classe, r = 5.5) {
        if (!(y >= this.y0 - 1e-9 && y <= this.y1 + 1e-9)) return null;
        return sv('circle', { cx: cifre(this.X(x)), cy: cifre(this.Y(y)), r, class: classe });
    }
    scritta(x, y, testo, classe = 'tacca sinistra') {
        return sv('text', { x, y, class: classe }, testo);
    }

    /** I valori [x, y] del punto toccato nel disegno, o null se è fuori dal riquadro. */
    valori(disegno, { clientX, clientY }) {
        const [px, py] = toccato(disegno, { clientX, clientY }),
            x = this.x0 + ((px - this.sinistra) / (this.destra - this.sinistra)) * (this.x1 - this.x0),
            y = this.y0 + ((this.basso - py) / (this.basso - this.alto)) * (this.y1 - this.y0);
        return x >= this.x0 && x <= this.x1 && y >= this.y0 && y <= this.y1 ? [x, y] : null;
    }

    /** Ciò che sta dentro il riquadro, tagliato al bordo. */
    dentro(...figli) {
        const { sinistra: x, alto: y } = this;
        return [
            sv('clipPath', { id: this.ritaglio }, sv('rect', { x, y, width: this.destra - x, height: this.basso - y })),
            sv('g', { 'clip-path': `url(#${this.ritaglio})` }, ...figli)
        ];
    }
}

/** La finestra verticale che contiene una funzione, lasciando fuori gli estremi più lontani. */
export function altezza(f, a, b, margine = 0.12) {
    const valori = Array.from({ length: 301 }, (_, k) => f(a + ((b - a) * k) / 300))
        .filter(Number.isFinite)
        .sort((p, q) => p - q);
    let basso = valori[Math.floor(valori.length * 0.02)] ?? -1,
        alto = valori[Math.ceil(valori.length * 0.98) - 1] ?? 1;
    if (alto - basso < 1e-9) {
        basso -= 1;
        alto += 1;
    }
    const bordo = (alto - basso) * margine;
    return [basso - bordo, alto + bordo];
}
