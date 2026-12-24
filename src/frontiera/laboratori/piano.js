/** Il piano dei laboratori di analisi (3.7.0): assi con le tacche, curve che si interrompono dove la funzione manca o salta. */
import { numero } from '../calcolo.js';
import { sv } from './comune.js';
import { tacche } from './leggi.js';

export const W = 460;
/** Un riquadro fra y in alto `alto` e in basso `basso`, con le due finestre di valori. */
export function piano([x0, x1], [y0, y1], { alto = 12, basso = 292, sinistra = 40, destra = W - 12, chiave = 'p' } = {}) {
    const X = x => sinistra + (x - x0) / (x1 - x0) * (destra - sinistra), Y = y => basso - (y - y0) / (y1 - y0) * (basso - alto), stretto = v => Math.max(alto - 400, Math.min(basso + 400, v)), n = v => v.toFixed(1), id = `ritaglio-${chiave}-${Math.random().toString(36).slice(2, 8)}`;
    const linea = (a, b, c) => sv('line', { x1: n(X(a[0])), y1: n(stretto(Y(a[1]))), x2: n(X(b[0])), y2: n(stretto(Y(b[1]))), class: c });
    return {
        X, Y, linea, x0, x1, y0, y1, alto, basso,
        /** Griglia, assi e numeri; `interi` tiene soltanto le tacche intere. */
        assi({ nx = 7, ny = 6 } = {}) {
            const g = []; for (const x of tacche(x0, x1, nx)) g.push(linea([x, y0], [x, y1], Math.abs(x) < 1e-9 ? 'asse' : 'fine'), sv('text', { x: n(X(x)), y: basso + 16, class: 'tacca' }, numero(x, 3)));
            for (const y of tacche(y0, y1, ny)) g.push(linea([x0, y], [x1, y], Math.abs(y) < 1e-9 ? 'asse' : 'fine'), sv('text', { x: sinistra - 6, y: n(Y(y) + 4), class: 'tacca destra' }, numero(y, 3))); return g;
        },
        /** Il tracciato di una funzione fra a e b, diviso dove manca, esce dal riquadro o salta. */
        via(f, a = x0, b = x1, passi = 480, salto = .55) {
            let d = '', prima = null; const largo = y1 - y0; for (let k = 0; k <= passi; k++) { const x = a + (b - a) * k / passi, y = f(x); if (!Number.isFinite(y) || y > y1 + 2 * largo || y < y0 - 2 * largo) { prima = null; continue; } const salta = prima !== null && Math.abs(y - prima) > largo * salto; d += `${prima === null || salta ? 'M' : 'L'}${n(X(x))} ${n(Y(y))}`; prima = y; } return d || 'M0 0';
        },
        curva(f, classe, a, b, passi, salto) { return sv('path', { d: this.via(f, a, b, passi, salto), class: classe }); },
        punto(x, y, classe, r = 5.5) { return y < y0 - 1e-9 || y > y1 + 1e-9 ? null : sv('circle', { cx: n(X(x)), cy: n(Y(y)), r, class: classe }); },
        /** Tutto ciò che sta dentro il riquadro, tagliato al bordo. */
        dentro(...figli) { return [sv('clipPath', { id }, sv('rect', { x: sinistra, y: alto, width: destra - sinistra, height: basso - alto })), sv('g', { 'clip-path': `url(#${id})` }, ...figli)]; }
    };
}
/** La finestra verticale che contiene una funzione, lasciando fuori gli estremi più lontani. */
export function altezza(f, a, b, margine = .12) { const v = []; for (let k = 0; k <= 300; k++) { const y = f(a + (b - a) * k / 300); if (Number.isFinite(y)) v.push(y); } v.sort((p, q) => p - q); let lo = v[Math.floor(v.length * .02)] ?? -1, hi = v[Math.ceil(v.length * .98) - 1] ?? 1; if (hi - lo < 1e-9) { lo -= 1; hi += 1; } const m = (hi - lo) * margine; return [lo - m, hi + m]; }
