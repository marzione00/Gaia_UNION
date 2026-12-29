/** Con t qubit di controllo la lettura è un numero fra 0 e 2^t − 1. Se la fase ha più cifre di quelle disponibili, la
 * probabilità si divide fra le letture vicine. */
import { numero } from '../../calcolo.js';
import { entroErrore, leggiFase } from '../../quantistica.js';
import { sv } from '../comune.js';
import { colonneQ, nomiSotto, postiPer } from '../oracolo/barre.js';
import { percento, quote } from '../punti.js';

export const titolo = 'Distribuzione delle letture attorno alla fase';
export const predefiniti = { qubit: 4, fase: 0.3 };

export function apri(q) {
    const { conf } = q;
    let { qubit, fase } = conf;
    const cf = q.corsa('fase, in giri', fase, {
            min: 0,
            max: 0.999,
            passo: 0.001,
            scritto: v => numero(v, 3),
            al: v => (fase = v)
        }),
        ct = q.corsa('qubit di controllo', qubit, { min: 2, max: 8, al: v => (qubit = v) });
    return {
        disegna() {
            const N = 2 ** qubit,
                p = leggiFase(qubit, fase),
                cima = p.indexOf(Math.max(...p)),
                F = postiPer(N, [0, 1], { alto: 34, basso: 226 }),
                x = F.X(fase * N);
            q.conti([
                ['lettura più probabile', `${cima} su ${N}, cioè ${numero(cima / N, 4)}`],
                ['la sua probabilità', percento(p[cima])],
                ['entro un posto dalla fase vera', percento(entroErrore(qubit, fase, 1 / N))],
                ['volte che la porta agisce', String(N - 1)]
            ]);
            return {
                figura: [
                    sv('text', { x: 14, y: 18, class: 'tacca sinistra' }, 'probabilità di ogni lettura'),
                    ...quote(F, [0, 0.5, 1], v => percento(v, 0)),
                    ...colonneQ(F, p, { classe: i => (i === cima ? 'uno' : 'zero') }),
                    sv('line', { x1: x, y1: 28, x2: x, y2: 226, class: 'limite-q vera' }),
                    sv(
                        'text',
                        { x: x > 330 ? x - 6 : x + 6, y: 42, class: `tacca ${x > 330 ? 'destra' : 'sinistra'}` },
                        'la fase vera'
                    ),
                    ...nomiSotto(F, qubit, 246)
                ],
                alto: 258,
                bene: p[cima] > 0.999,
                frase:
                    p[cima] > 0.999
                        ? 'La fase si scrive esattamente con queste cifre: la lettura è certa.'
                        : `La fase cade fra due posti: la lettura più vicina esce il ${percento(p[cima], 0)} delle volte, mai meno del 40%.`
            };
        },
        riparti() {
            ({ qubit, fase } = conf);
            cf.scrivi(fase);
            ct.scrivi(qubit);
        },
        stato: () => ({ qubit, fase, cima: Math.max(...leggiFase(qubit, fase)) })
    };
}
