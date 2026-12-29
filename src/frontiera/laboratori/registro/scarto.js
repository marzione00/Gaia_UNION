/** Un valore calcolato in un qubit di servizio, usato, e poi disfatto oppure dimenticato. In fondo i due ingressi si leggono
 * dopo una H ciascuno: lo scarto rimasto in giro cambia la risposta. */
import { etichetta, finale } from '../../circuiti.js';
import { conScarto, SCARTI, soltanto } from '../../quantistica.js';
import { casella, scelta, sv } from '../comune.js';
import { percento } from '../punti.js';
import { schema } from './schema.js';

export const titolo = 'Annullamento del calcolo sul qubit di servizio';
export const predefiniti = { funzione: 'parita', disfa: false };
const FUNZIONI = [
    ['parita', 'i due bit sono diversi'],
    ['entrambi', 'i due bit sono entrambi 1'],
    ['sinistro', 'il bit di sinistra']
];

export function apri(q) {
    const { conf } = q;
    let { funzione, disfa } = conf;
    const menu = q.aggiungi(
            scelta('Che cosa si calcola', FUNZIONI, funzione, v => {
                funzione = v;
                q.mostra();
            })
        ),
        spunta = q.aggiungi(
            casella('disfa lo scarto', disfa, v => {
                disfa = v;
                q.mostra();
            })
        );
    const esito = d => soltanto(finale(conScarto(funzione, d)), [3, 2]);
    return {
        disegna() {
            const C = conScarto(funzione, disfa),
                s = finale(C),
                P = soltanto(s, [3, 2]),
                sporco = soltanto(s, [1])[1],
                n = SCARTI[funzione].length,
                // le prime quattro porte preparano, le n seguenti calcolano, una consegna, poi si disfa
                parte = k => (k >= 4 && k < 4 + n ? 'qui' : disfa && k > 4 + n && k <= 4 + 2 * n ? 'ritocco' : '');
            q.conti([
                ['scarto trovato acceso alla fine', percento(sporco)],
                [
                    'risposta con lo scarto disfatto',
                    esito(true)
                        .map(p => percento(p, 0))
                        .join(', ')
                ]
            ]);
            return {
                figura: [
                    schema(C, { alto: 24, passo: 36, classe: parte }),
                    ...P.flatMap((p, i) => {
                        const x = 34 + 104 * i;
                        return [
                            sv('text', { x: x + 40, y: 178, class: 'tacca cifre-q' }, etichetta(2, i)),
                            sv('rect', { x, y: 186, width: 80, height: 18, rx: 3, class: 'corsia-q' }),
                            p > 1e-6
                                ? sv('rect', { x, y: 186, width: 80 * p, height: 18, rx: 3, class: 'barra-q uno' })
                                : null,
                            sv('text', { x: x + 40, y: 222, class: 'tacca' }, percento(p))
                        ];
                    })
                ],
                alto: 234,
                bene: disfa,
                frase: disfa
                    ? 'Lo scarto è tornato a 0: i due ingressi rispondono come se il calcolo fosse passato in silenzio.'
                    : 'Lo scarto ricorda qualcosa degli ingressi: una parte dell’interferenza è perduta.'
            };
        },
        riparti() {
            ({ funzione, disfa } = conf);
            menu.querySelector('select').value = funzione;
            spunta.querySelector('input').checked = disfa;
        },
        stato: () => ({ funzione, disfa, risposta: esito(disfa) })
    };
}
