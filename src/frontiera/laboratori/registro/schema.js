/** Un circuito fermo dentro un disegno: i fili con il numero del qubit, dal più alto al più basso, e le porte in colonna. Lo
 * stile è quello del laboratorio «Circuiti quantistici». */
import { colonne } from '../../circuiti.js';
import { faseTeX, numero } from '../../calcolo.js';
import { sv } from '../comune.js';

const NOMI = { RX: 'Rx', RY: 'Ry', RZ: 'Rz', Sdg: 'S†', Tdg: 'T†', SX: '√X', SXdg: '√X†' };
export const nomeDi = p => NOMI[p] || p;
const angoloCorto = a => (faseTeX(a) || numero(a)).replace('\\pi', 'π').replace('-', '−');

/** Il segno di una porta sul suo filo. */
function corpo(g, x, y) {
    if (g.p === 'SWAP')
        return [
            sv('path', {
                d: `M${x - 7} ${y - 7}L${x + 7} ${y + 7}M${x + 7} ${y - 7}L${x - 7} ${y + 7}`,
                class: 'legame'
            })
        ];
    if (g.p === 'X' && g.con?.length)
        return [
            sv('circle', { cx: x, cy: y, r: 10.5, class: 'bersaglio' }),
            sv('path', { d: `M${x - 10.5} ${y}H${x + 10.5}M${x} ${y - 10.5}V${y + 10.5}`, class: 'legame' })
        ];
    if (g.p === 'Z' && g.con?.length) return [sv('circle', { cx: x, cy: y, r: 5, class: 'controllo' })];
    return [
        sv('rect', { x: x - 15, y: y - 14, width: 30, height: 28, rx: 5 }),
        sv('text', { x, y: y + ('a' in g ? -1 : 5) }, g.nome || nomeDi(g.p)),
        'a' in g ? sv('text', { x, y: y + 10, class: 'angolo' }, angoloCorto(g.a)) : null
    ];
}
/** `C` è il circuito; `alto` la quota del primo filo, `passo` la distanza fra i fili, `da` e `a` gli estremi in orizzontale.
 * `classe(k)` dice come colorare la porta k: «qui», «dopo», «ritocco». Una porta può avere un `nome` tutto suo. */
export function schema(
    C,
    { da = 12, a = 448, alto = 26, passo = 38, stretto = 38, classe = () => '', ket = true } = {}
) {
    const col = colonne(C),
        dove = [],
        inizio = da + (ket ? 46 : 22),
        largo = Math.min(stretto, (a - inizio) / Math.max(1, col.length)),
        // un circuito lungo si stringe: le porte rimpiccioliscono con la distanza fra le colonne
        scala = Math.min(1, largo / 33),
        X = k => inizio + (k + 0.5) * largo,
        Y = q => alto + (C.n - 1 - q) * passo;
    col.forEach((l, k) => l.forEach(g => (dove[g] = k)));
    return sv(
        'g',
        { class: 'lab-fili fermo' },
        ...Array.from({ length: C.n }, (_, q) => [
            sv('line', { x1: inizio - 4, y1: Y(q), x2: a, y2: Y(q), class: 'filo' }),
            sv('text', { x: da, y: Y(q) + 4, class: 'numero-filo' }, String(q)),
            ket ? sv('text', { x: da + 14, y: Y(q) + 5, class: 'ket' }, '|0⟩') : null
        ]),
        ...C.porte.map((g, k) => {
            const x = X(dove[k]),
                fili = [...(g.con || []), ...g.su].map(Y);
            return sv(
                'g',
                { class: `porta ${classe(k)}` },
                fili.length > 1
                    ? sv('line', { x1: x, y1: Math.min(...fili), x2: x, y2: Math.max(...fili), class: 'legame' })
                    : null,
                ...(g.con || []).map(q => sv('circle', { cx: x, cy: Y(q), r: 5, class: 'controllo' })),
                ...g.su.map(q =>
                    sv('g', { transform: `translate(${x} ${Y(q)}) scale(${scala.toFixed(3)})` }, ...corpo(g, 0, 0))
                )
            );
        })
    );
}
/** L'altezza che serve a uno schema con `n` fili. */
export const altezzaSchema = (n, passo = 38) => 2 * 26 + (n - 1) * passo;
