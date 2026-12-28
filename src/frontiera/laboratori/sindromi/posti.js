/** Qubit da colpire con un tocco: il disegno di un qubit con il suo errore, la luce di una domanda, il qubit più vicino al
 * dito. */
import { sv } from '../comune.js';
import { toccato } from '../piano.js';

/** Che cosa ha colpito un qubit, dalle due liste di errori. */
export const lettera = (x, z) => ['', 'Z', 'X', 'Y'][2 * x + z];
/** Un qubit: un cerchio con il suo numero, o con la lettera dell'errore; un anello se il rimedio lo riguarda. */
export const qubit = ([x, y], { nome = '', errore = '', rimedio = false, r = 15, titolo = '' }) => [
    rimedio ? sv('circle', { cx: x, cy: y, r: r + 5, class: 'anello-s' }) : null,
    sv(
        'circle',
        { cx: x, cy: y, r, class: `qubit-s ${errore ? 'colpito' : ''}` },
        titolo ? sv('title', {}, titolo) : null
    ),
    errore || nome
        ? sv('text', { x, y: y + 4.5, class: `tacca ${errore ? 'colpo-s' : 'cifre-q'}` }, errore || nome)
        : null
];
/** Una domanda: spenta se la parità è pari, accesa se è dispari. */
export const luce = ([x, y], accesa, r = 9) =>
    sv('circle', { cx: x, cy: y, r, class: `luce-s ${accesa ? 'accesa' : ''}` });
/** Per `toccato` di un disegno: il posto più vicino al dito, se è abbastanza vicino. */
export const vicinoAlDito = (posti, raggio = 24) => ({
    valori(disegno, evento) {
        const [x, y] = toccato(disegno, evento),
            lontano = posti.map(([a, b]) => Math.hypot(a - x, b - y)),
            i = lontano.indexOf(Math.min(...lontano));
        return lontano[i] <= raggio ? [i] : null;
    }
});
