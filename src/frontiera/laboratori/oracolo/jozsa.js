/** Otto segni e un'interferenza sola: dopo le H finali la lettura 000 esce sempre se la funzione è costante, mai se è
 * divisa a metà. I segni si cambiano toccando le frecce. */
import { domandeCerte, dopoLeH, naturaDi } from '../../quantistica.js';
import { freccia, sv } from '../comune.js';
import { percento, quote } from '../punti.js';
import { colonneQ, nomiSotto, postiPer, postoToccato } from './barre.js';

export const titolo = 'Oracolo: costante o divisa a metà';
export const predefiniti = { valori: [0, 1, 1, 0, 1, 0, 0, 1] };

export function apri(q) {
    const { conf } = q;
    let valori = [...conf.valori];
    const F = postiPer(8, [-1, 1], { alto: 34, basso: 98 }),
        P = postiPer(8, [0, 1], { alto: 150, basso: 246 });
    return {
        disegna() {
            const p = dopoLeH(valori).map(a => a * a),
                natura = naturaDi(valori),
                uni = valori.reduce((s, v) => s + v, 0);
            q.conti([
                ['ingressi con valore 1', `${uni} su 8`],
                ['probabilità di leggere 000', percento(p[0])],
                ['domande, una alla volta, nel caso peggiore', String(domandeCerte(3))],
                ['domande al circuito quantistico', '1']
            ]);
            return {
                figura: [
                    sv('text', { x: 14, y: 20, class: 'tacca sinistra' }, 'il segno che la scatola dà a ogni ingresso'),
                    ...valori.map((v, x) =>
                        freccia(F.X(x), F.Y(v ? 0.85 : -0.85), F.X(x), F.Y(v ? -0.85 : 0.85), {
                            classe: `freccia-q ${v ? 'totale' : ''}`
                        })
                    ),
                    ...nomiSotto(F, 3, 116),
                    sv('text', { x: 14, y: 140, class: 'tacca sinistra' }, 'probabilità di ogni lettura'),
                    ...quote(P, [0, 0.5, 1], v => percento(v, 0)),
                    ...colonneQ(P, p, { classe: y => (y ? 'zero' : 'terzo') }),
                    ...nomiSotto(P, 3, 264)
                ],
                alto: 276,
                toccato: { valori: postoToccato(F, 8, 24, 122) },
                bene: natura !== 'altra',
                frase:
                    natura === 'costante'
                        ? 'Funzione costante: i segni sono tutti uguali, e si legge sempre 000.'
                        : natura === 'bilanciata'
                          ? 'Funzione divisa a metà: i segni si cancellano in 000, che non esce mai.'
                          : 'Né costante né divisa a metà: 000 esce qualche volta, e una lettura non decide.'
            };
        },
        tocca([x]) {
            valori[x] = 1 - valori[x];
        },
        riparti: () => (valori = [...conf.valori]),
        stato: () => ({ valori: [...valori], natura: naturaDi(valori), zero: dopoLeH(valori)[0] ** 2 })
    };
}
