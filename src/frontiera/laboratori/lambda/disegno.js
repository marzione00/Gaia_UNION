/** L'albero di un termine: una funzione porta il suo nome e ha sotto il corpo, un'applicazione è un punto con sotto la funzione
 * e l'argomento. */
import { eFunzione, eNome } from '../../teorica.js';
import { sv } from '../comune.js';
import { LARGO } from '../piano.js';

export function disegnaTermine(t, strada) {
    const nodi = [],
        rami = [];
    let colonna = 0,
        fondo = 0;
    /** Mette un nodo e restituisce il suo posto; `zona` è il colore della parte che si riduce. */
    const metti = (t, piano, qui, zona) => {
        fondo = Math.max(fondo, piano);
        const n = { t, piano, zona };
        if (qui === '') n.taglio = true;
        if (eNome(t)) n.c = colonna++;
        else if (eFunzione(t)) {
            const s = metti(t.corpo, piano + 1, qui?.[0] === 'c' ? qui.slice(1) : null, zona);
            n.c = s.c;
            rami.push([n, s]);
        } else {
            const a = metti(t.f, piano + 1, qui?.[0] === 'f' ? qui.slice(1) : null, n.taglio ? 'funzione' : zona),
                b = metti(t.a, piano + 1, qui?.[0] === 'a' ? qui.slice(1) : null, n.taglio ? 'argomento' : zona);
            n.c = (a.c + b.c) / 2;
            rami.push([n, a], [n, b]);
        }
        nodi.push(n);
        return n;
    };
    metti(t, 0, strada, '');
    const c = Math.min(48, (LARGO - 40) / Math.max(1, colonna)),
        h = Math.min(38, 260 / Math.max(1, fondo)),
        X = n => LARGO / 2 + (n.c - (colonna - 1) / 2) * c,
        Y = n => 20 + n.piano * h;
    return {
        figura: [
            rami.map(([a, b]) =>
                sv('line', { x1: X(a), y1: Y(a), x2: X(b), y2: Y(b), class: `ramo-albero ${b.zona || ''}` })
            ),
            nodi.map(n => {
                const nome = eNome(n.t) ? n.t.x : eFunzione(n.t) ? `λ${n.t.x}` : '',
                    larga = Math.max(22, 9 * [...nome].length + 8);
                return sv(
                    'g',
                    { class: `nodo-termine ${n.zona} ${n.taglio ? 'taglio' : ''}` },
                    nome
                        ? sv('rect', { x: X(n) - larga / 2, y: Y(n) - 11, width: larga, height: 22, rx: 7 })
                        : sv('circle', { cx: X(n), cy: Y(n), r: n.taglio ? 8 : 5 }),
                    nome && sv('text', { x: X(n), y: Y(n) + 5 }, nome)
                );
            })
        ],
        alto: 20 + fondo * h + 20
    };
}
