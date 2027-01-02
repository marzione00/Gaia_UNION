/** Un'opinione su una quota, prima e dopo i dati: la legge beta di partenza, quella finale, la quota osservata. */
import { numero } from '../../calcolo.js';
import { aggiorna } from '../../statistica.js';
import { sv } from '../comune.js';
import { Piano } from '../piano.js';
import { assi, percento, sottoLaCurva } from '../punti.js';

export const titolo = 'Stima bayesiana di una proporzione';
export const predefiniti = { prima: [2, 2], successi: 7, prove: 10, massimo: 100 };

export function apri(q) {
    const { conf } = q;
    let [a, b] = conf.prima,
        { successi, prove } = conf;
    const ca = q.corsa('successi immaginati prima', a, { min: 1, max: 40, al: v => (a = v) }),
        cb = q.corsa('insuccessi immaginati prima', b, { min: 1, max: 40, al: v => (b = v) }),
        cp = q.corsa('prove', prove, {
            min: 0,
            max: conf.massimo,
            al: v => {
                prove = v;
                successi = Math.min(successi, prove);
                cs.scrivi(successi);
            }
        }),
        cs = q.corsa('successi visti', successi, {
            min: 0,
            max: conf.massimo,
            al: v => {
                successi = v;
                if (successi > prove) cp.scrivi((prove = successi));
            }
        }),
        conto = () => aggiorna([a, b], successi, prove);
    return {
        disegna() {
            const O = conto(),
                griglia = Array.from({ length: 201 }, (_, k) => k / 200),
                picco = Math.min(30, Math.max(...griglia.map(O.densita), ...griglia.map(O.prima)) * 1.08),
                P = new Piano([0, 1], [0, picco], { alto: 24, basso: 262, sinistra: 16, destra: 444 }),
                peso = (a + b) / (a + b + prove);
            q.conti([
                ['media prima', numero(a / (a + b), 3)],
                ['quota osservata', prove ? numero(O.quota, 3) : 'nessun dato'],
                ['media dopo', numero(O.media, 3)],
                ['intervallo al 95%', `${numero(O.intervallo[0], 3)}; ${numero(O.intervallo[1], 3)}`],
                ['probabilità che superi la metà', percento(O.oltre(0.5))]
            ]);
            return {
                figura: [
                    sottoLaCurva(P, O.densita, ...O.intervallo, 'sotto'),
                    P.curva(O.prima, 'curva seconda pallida', { a: 0.001, b: 0.999 }),
                    P.curva(O.densita, 'curva', { a: 0.001, b: 0.999 }),
                    ...assi(P),
                    prove ? P.verticale(O.quota, 'livella') : null,
                    prove
                        ? sv(
                              'text',
                              {
                                  x: P.X(O.quota) + (O.quota > 0.85 ? 4 : O.quota < 0.15 ? -4 : 0),
                                  y: 16,
                                  class: `tacca${O.quota > 0.85 ? ' destra' : O.quota < 0.15 ? ' sinistra' : ''}`
                              },
                              'quota osservata'
                          )
                        : null
                ],
                alto: 284,
                frase: prove
                    ? `L’opinione di partenza vale come ${a + b} prove e pesa per il ${percento(peso, 0)}; i dati pesano per il resto. La media finale sta fra le due.`
                    : 'Senza dati resta l’opinione di partenza.'
            };
        },
        riparti() {
            [a, b] = conf.prima;
            ({ successi, prove } = conf);
            ca.scrivi(a);
            cb.scrivi(b);
            cp.scrivi(prove);
            cs.scrivi(successi);
        },
        stato: () => {
            const { dopo, media, intervallo } = conto();
            return { dopo, media, intervallo };
        }
    };
}
