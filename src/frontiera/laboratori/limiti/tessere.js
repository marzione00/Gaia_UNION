/** Le tessere di Post: se ne accostano quante se ne vuole, anche ripetute, finché sopra e sotto si legge la stessa parola. */
import { accosta, cercaTessere } from '../../teorica.js';
import { el, pulsante, sv } from '../comune.js';
import { LARGO } from '../piano.js';

export const titolo = 'Problema della corrispondenza di Post';
export const predefiniti = {
    tessere: [
        ['b', 'ca'],
        ['a', 'ab'],
        ['ca', 'a'],
        ['abc', 'c']
    ]
};
const LETTERA = 17;

/** Una fila di lettere divise per tessera, dal posto x0 in poi. */
function fila(pezzi, x0, y, c, quanteUguali) {
    let i = 0;
    return pezzi.map((p, k) =>
        [...p].map(t => {
            const x = x0 + i * c,
                va = i++ < quanteUguali;
            return sv(
                'g',
                { class: `lettera-post tinta-${k % 2} ${va ? '' : 'stacca'}` },
                sv('rect', { x: x + 0.5, y, width: c - 1, height: 26, rx: 3 }),
                sv('text', { x: x + c / 2, y: y + 18 }, t)
            );
        })
    );
}
export function apri(q) {
    const { conf } = q;
    let ordine = [],
        esito = null;
    const mazzo = q.aggiungi(el('div', { class: 'lab-tessere' }));
    q.aggiungi(
        el(
            'div',
            { class: 'lab-riga' },
            pulsante('Togli l’ultima', () => {
                ordine = ordine.slice(0, -1);
                esito = null;
                q.mostra();
            }),
            pulsante('Ricomincia', () => {
                parti();
                q.mostra();
            }),
            pulsante('Fai cercare la macchina', () => {
                esito = cercaTessere(conf.tessere, 4000);
                ordine = esito.ordine ?? [];
                q.mostra();
            })
        )
    );
    function parti() {
        ordine = [];
        esito = null;
        mazzo.replaceChildren(
            ...conf.tessere.map(([a, b], k) =>
                pulsante(
                    '',
                    () => {
                        if (accosta(conf.tessere, [...ordine, k]).sopra.length > 60) return;
                        ordine = [...ordine, k];
                        esito = null;
                        q.mostra();
                    },
                    { class: 'lab-tessera', 'aria-label': `Tessera ${k + 1}: sopra ${a}, sotto ${b}` }
                )
            )
        );
        [...mazzo.children].forEach((b, k) => {
            const [sopra, sotto] = conf.tessere[k];
            b.append(el('span', {}, sopra), el('span', {}, sotto));
        });
    }
    parti();
    return {
        disegna() {
            const { sopra, sotto, accordo, uguali } = accosta(conf.tessere, ordine),
                lunga = Math.max(sopra.length, sotto.length, 1),
                c = Math.min(LETTERA, (LARGO - 20) / lunga),
                pari = [...sopra].findIndex((t, k) => t !== sotto[k]),
                buone = pari < 0 ? Math.min(sopra.length, sotto.length) : pari;
            q.conti([
                ['tessere usate', String(ordine.length)],
                ...(esito ? [['situazioni diverse provate', String(esito.guardati)]] : [])
            ]);
            return {
                figura: [
                    // prima della prima tessera si vedono i due posti da riempire
                    !ordine.length &&
                        [14, 46].map(y =>
                            sv('rect', { x: 10, y, width: 2 * c, height: 26, rx: 5, class: 'posto-libero' })
                        ),
                    fila(
                        ordine.map(k => conf.tessere[k][0]),
                        10,
                        14,
                        c,
                        buone
                    ),
                    fila(
                        ordine.map(k => conf.tessere[k][1]),
                        10,
                        46,
                        c,
                        buone
                    )
                ],
                alto: 86,
                bene: uguali,
                frase: uguali
                    ? `Sopra e sotto si legge ${sopra}: con le tessere ${ordine.map(k => k + 1).join(', ')} il gioco riesce.`
                    : esito && !esito.ordine
                      ? esito.finita
                          ? 'La macchina ha provato ogni situazione possibile: nessuna fila riesce, e questa volta è certo.'
                          : `Dopo ${esito.guardati} situazioni la macchina non ha trovato nulla. Forse serve una fila più lunga, forse non esiste.`
                      : !ordine.length
                        ? 'Tocca le tessere per accostarle: puoi ripeterle quante volte vuoi.'
                        : accordo
                          ? `Fin qui vanno d’accordo, e avanza un pezzo ${sopra.length > sotto.length ? 'sopra' : 'sotto'}.`
                          : `Al posto ${buone + 1} le due file sono diverse: da qui non si rimedia, togli l’ultima.`
            };
        },
        riparti: parti,
        stato: () => ({ ordine, ...accosta(conf.tessere, ordine), finita: esito?.finita ?? null })
    };
}
