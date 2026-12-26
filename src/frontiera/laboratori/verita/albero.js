/** Una o più formule disegnate come alberi: le lettere in basso, il risultato in alto, acceso ciò che è vero. */
import { valuta } from '../../discreta.js';
import { sv } from '../comune.js';
import { LARGO } from '../piano.js';

const SEGNI = { non: '¬', e: '∧', o: '∨', xor: '⊕', se: '→', sse: '↔' },
    ALTO = 34,
    BASSO = 214;

/** Le foglie in fila e ogni operazione a metà fra i suoi figli. */
function disponi(f, da, passo, profondita, livelli) {
    const y = ALTO + (profondita * (BASSO - ALTO)) / Math.max(1, livelli);
    if (f.v) return { f, x: da + passo / 2, y, larga: passo, figli: [] };
    let x = da;
    const figli = f.figli.map(g => {
        const nodo = disponi(g, x, passo, profondita + 1, livelli);
        x += nodo.larga;
        return nodo;
    });
    return { f, x: figli.reduce((s, n) => s + n.x, 0) / figli.length, y, larga: x - da, figli };
}
const foglie = f => (f.v ? 1 : f.figli.reduce((s, g) => s + foglie(g), 0)),
    altezza = f => (f.v ? 0 : 1 + Math.max(...f.figli.map(altezza)));

export function alberi(formule, valori) {
    const margine = 14,
        passo = (LARGO - 2 * margine) / formule.reduce((s, f) => s + foglie(f) + 0.35, -0.35),
        livelli = Math.max(...formule.map(altezza));
    let da = margine;
    return formule.flatMap(f => {
        const radice = disponi(f, da, passo, 0, livelli),
            linee = [],
            nodi = [];
        da += radice.larga + 0.35 * passo;
        const raggio = Math.min(17, passo * 0.46);
        const percorri = n => {
            const vero = valuta(n.f, valori);
            for (const g of n.figli) {
                linee.push(
                    sv('line', {
                        x1: n.x,
                        y1: n.y,
                        x2: g.x,
                        y2: g.y,
                        class: valuta(g.f, valori) ? 'filo vero' : 'filo'
                    })
                );
                percorri(g);
            }
            nodi.push(
                sv(
                    'g',
                    { class: `nodo ${vero ? 'vero' : 'falso'}${n.f.v ? ' lettera' : ''}` },
                    sv('circle', { cx: n.x, cy: n.y, r: raggio }),
                    sv('text', { x: n.x, y: n.y + 6 }, n.f.v || SEGNI[n.f.op])
                )
            );
        };
        percorri(radice);
        return [...linee, ...nodi];
    });
}
