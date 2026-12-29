/** Coppie di misure nel piano, con la retta dei minimi quadrati e la correlazione: gli stessi riassunti possono nascondere
 * disegni molto diversi. Toccando si aggiunge o si toglie un punto. */
import { numero } from '../../calcolo.js';
import { correlazione, deviazione, retta } from '../../statistica.js';
import { casella } from '../comune.js';
import { Piano } from '../piano.js';
import { aggiungiOTogli, finestraDi, mediaDi, pallino } from '../punti.js';

export const titolo = 'Correlazione e retta dei minimi quadrati';
export const predefiniti = {
    coppie: [
        [1, 2],
        [2, 3],
        [3, 5],
        [4, 4],
        [5, 6]
    ],
    x: null,
    y: null,
    visibile: true
};

export function apri(q) {
    const { conf } = q;
    let coppie = conf.coppie,
        visibile = conf.visibile;
    const comando = casella('Mostra il disegno', visibile, v => {
        visibile = v;
        q.mostra();
    });
    q.aggiungi(comando);
    const colonna = k => coppie.map(p => p[k]),
        numeri = () => {
            const [x, y] = [colonna(0), colonna(1)];
            return { r: correlazione(x, y), linea: retta(x, y), sx: deviazione(x), sy: deviazione(y) };
        };
    return {
        disegna() {
            const { r, linea, sx, sy } = numeri(),
                P = new Piano(
                    conf.x || finestraDi(conf.coppie.map(p => p[0])),
                    conf.y || finestraDi(conf.coppie.map(p => p[1]))
                );
            q.conti([
                ['quante coppie', String(coppie.length)],
                ['media di x', numero(mediaDi(coppie, 0), 2)],
                ['media di y', numero(mediaDi(coppie, 1), 2)],
                ['deviazione di x', numero(sx, 2)],
                ['deviazione di y', numero(sy, 2)],
                ['correlazione', numero(r, 3)],
                [
                    'retta dei minimi quadrati',
                    `${numero(linea[0], 2)} ${linea[1] < 0 ? '−' : '+'} ${numero(Math.abs(linea[1]), 3)}x`
                ]
            ]);
            return {
                figura: visibile
                    ? [
                          ...P.assi(),
                          ...P.dentro(
                              P.linea(
                                  [P.x0, linea[0] + linea[1] * P.x0],
                                  [P.x1, linea[0] + linea[1] * P.x1],
                                  'migliore'
                              )
                          ),
                          ...coppie.map(([x, y]) => pallino({ x: P.X(x), y: P.Y(y), r: 5.5 }, 'due'))
                      ]
                    : null,
                frase: visibile
                    ? `Correlazione ${numero(r, 3)}. Tocca il piano per aggiungere un punto, tocca un punto per toglierlo.`
                    : 'Il disegno è nascosto. Prova a immaginarlo a partire dai numeri.',
                alto: 316,
                toccato: P
            };
        },
        riparti() {
            coppie = conf.coppie;
        },
        tocca(dove) {
            const P = new Piano(
                conf.x || finestraDi(conf.coppie.map(p => p[0])),
                conf.y || finestraDi(conf.coppie.map(p => p[1]))
            );
            coppie = aggiungiOTogli(P, coppie, dove);
        },
        stato: () => ({ quante: coppie.length, ...numeri() })
    };
}
