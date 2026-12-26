/** Un albero binario disegnato: i nodi nell'ordine delle chiavi da sinistra a destra, un piano sotto l'altro. */
import { sv } from '../comune.js';
import { LARGO } from '../piano.js';

/** I posti dei nodi di un albero con i rami `s` e `d`: ogni nodo ha la sua colonna. */
export function disponi(radice, { alto = 20, passo = 56 } = {}) {
    const nodi = [];
    const visita = (n, p, padre) => {
        if (!n) return;
        const mio = { n, p, padre };
        visita(n.s, p + 1, mio);
        nodi.push(mio);
        visita(n.d, p + 1, mio);
    };
    visita(radice, 0, null);
    const colonna = Math.min(46, (LARGO - 40) / Math.max(1, nodi.length)),
        sinistra = (LARGO - colonna * (nodi.length - 1)) / 2,
        piani = Math.max(0, ...nodi.map(x => x.p)),
        y = Math.min(passo, 270 / Math.max(1, piani));
    nodi.forEach((x, k) => Object.assign(x, { x: sinistra + k * colonna, y: alto + x.p * y }));
    return { nodi, piani, raggio: Math.min(17, colonna * 0.62), basso: alto + piani * y };
}
/** `classe(chiave)` accende un nodo, `sopra(n)` scrive qualcosa accanto. */
export function albero(radice, { classe = () => '', accanto, misure } = {}) {
    const D = disponi(radice, misure);
    return {
        ...D,
        figura: [
            D.nodi.map(
                ({ x, y, padre, n }) =>
                    padre &&
                    sv('line', {
                        x1: padre.x,
                        y1: padre.y,
                        x2: x,
                        y2: y,
                        class: `ramo-albero ${classe(n.k) && classe(padre.n.k) ? 'qui' : ''}`
                    })
            ),
            D.nodi.map(({ x, y, n }) =>
                sv(
                    'g',
                    { class: `nodo-albero ${classe(n.k)}` },
                    sv('circle', { cx: x, cy: y, r: D.raggio }),
                    sv('text', { x, y: y + 4.5, class: D.raggio < 13 ? 'stretto' : '' }, n.k),
                    accanto && sv('text', { x: x + D.raggio + 2, y: y - D.raggio + 5, class: 'accanto' }, accanto(n))
                )
            )
        ]
    };
}
