/** Il disegno di un grafo: archi con il loro peso, nodi con il nome e, accanto, un’annotazione. I posti vanno da 0 a 100. */
import { freccia, sv } from '../comune.js';
import { LARGO, toccato } from '../piano.js';

const ALTO = 330,
    RAGGIO = 18,
    X = x => 34 + (x / 100) * (LARGO - 68),
    Y = y => 38 + (y / 100) * (ALTO - 80);

/** Il cartellino di un peso si allarga con la sua scritta. */
const largoPeso = peso => Math.max(24, 8 + 8.5 * String(peso).length);
/** Dove scrivere accanto a un nodo: nel mezzo dello spazio più largo fra i suoi archi, di preferenza verso il basso. */
function largo(G, posti, k) {
    const [x, y] = posti[k],
        angoli = G.archi
            .filter(e => e.a === k || e.b === k)
            .map(e => posti[e.a === k ? e.b : e.a])
            .map(([a, b]) => Math.atan2(b - y, a - x)),
        // quanto è lontano dall'arco più vicino ciascuno degli otto versi
        verso = [2, 1, 3, 0, 4, 7, 5, 6]
            .map(i => (i * Math.PI) / 4)
            .map(t => [
                t,
                Math.min(Math.PI, ...angoli.map(a => Math.abs(Math.atan2(Math.sin(a - t), Math.cos(a - t)))))
            ])
            .reduce((m, v) => (v[1] > m[1] + 0.3 && m[1] < 0.75 ? v : m));
    return [x + (RAGGIO + 13) * Math.cos(verso[0]), y + (RAGGIO + 13) * Math.sin(verso[0]) + 5];
}
/** `arco(k)` e `nodo(k)` danno la classe di ciascuno, `nota(k)` ciò che si scrive accanto al nodo. */
export function disegno(G, { arco = () => '', nodo = () => '', nota = () => '', pesi = false }) {
    const [posti, uguali] = [G.posti.map(([x, y]) => [X(x), Y(y)]), {}];
    const annota = k => {
        const [x, y] = largo(G, posti, k);
        return sv('text', { x: x.toFixed(1), y: y.toFixed(1), class: 'nota' }, nota(k));
    };
    const archi = G.archi.map(({ a, b, peso }, k) => {
        const [[xa, ya], [xb, yb]] = [posti[a], posti[b]],
            d = Math.hypot(xb - xa, yb - ya),
            [ux, uy] = [(xb - xa) / d, (yb - ya) / d],
            chiave = [a, b].sort((p, q) => p - q).join('-'),
            quale = (uguali[chiave] = (uguali[chiave] || 0) + 1),
            doppio = G.archi.filter(x => [x.a, x.b].sort((p, q) => p - q).join('-') === chiave).length > 1,
            // due archi fra gli stessi nodi si piegano da parti opposte, sempre rispetto alla stessa direzione
            verso = a < b ? 1 : -1,
            piega = doppio ? (quale % 2 ? 26 : -26) * verso : 0,
            [mx, my] = [(xa + xb) / 2 - uy * piega, (ya + yb) / 2 + ux * piega],
            classe = `arco ${arco(k)}`;
        return {
            linea: G.orientato
                ? freccia(xa + ux * RAGGIO, ya + uy * RAGGIO, xb - ux * RAGGIO, yb - uy * RAGGIO, { classe, testa: 11 })
                : sv('path', { d: `M${xa} ${ya}Q${mx - uy * piega} ${my + ux * piega} ${xb} ${yb}`, class: classe }),
            peso:
                pesi &&
                sv(
                    'g',
                    { class: `peso ${arco(k)}` },
                    sv('rect', { x: mx - largoPeso(peso) / 2, y: my - 11, width: largoPeso(peso), height: 22, rx: 6 }),
                    sv('text', { x: mx, y: my + 5 }, peso)
                )
        };
    });
    return [
        archi.map(a => a.linea),
        archi.map(a => a.peso),
        posti.map(([x, y], k) => [
            sv(
                'g',
                { class: `elemento pieno ${nodo(k)}` },
                sv('circle', { cx: x, cy: y, r: RAGGIO }),
                sv('text', { x, y: y + 6 }, G.nomi[k])
            ),
            nota(k) !== '' && annota(k)
        ])
    ];
}
/** Il nodo toccato, o null. */
export const nodoToccato = (G, [x, y]) => {
    const k = G.posti.findIndex(([a, b]) => Math.hypot(X(a) - x, Y(b) - y) < RAGGIO * 1.5);
    return k < 0 ? null : k;
};
export const daToccare = { valori: toccato };
