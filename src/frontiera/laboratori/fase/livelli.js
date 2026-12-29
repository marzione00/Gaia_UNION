/** Uno stato fatto di più stati propri: ogni lettura ne sceglie uno e ne dice la fase. Così si leggono i livelli di energia
 * di un sistema, e con il passo di Grover il numero delle soluzioni. */
import { numero } from '../../calcolo.js';
import { generatore } from '../../probabilita.js';
import { estrai, leggiLivelli, livelliConteggio, soluzioniLette } from '../../quantistica.js';
import { pulsante, sv } from '../comune.js';
import { colonneQ, nomiSotto, postiPer } from '../oracolo/barre.js';
import { percento, quote } from '../punti.js';

export const titolo = 'Stima di fase su una sovrapposizione di stati propri';
export const predefiniti = {
    qubit: 6,
    livelli: [
        [0.2, 0.64],
        [0.55, 0.28],
        [0.8, 0.08]
    ],
    casi: 0,
    buoni: 0,
    seme: 1
};

export function apri(q) {
    const { conf } = q;
    let { qubit, buoni, seme } = conf,
        letta = null;
    const ct = q.corsa('qubit di controllo', qubit, {
            min: 3,
            max: 9,
            al: v => {
                qubit = v;
                letta = null;
            }
        }),
        cb = q.corsa('soluzioni fra i casi', buoni, {
            min: 0,
            max: 32,
            al: v => {
                buoni = v;
                letta = null;
            }
        }),
        livelli = () => (conf.casi ? livelliConteggio(conf.casi, buoni) : conf.livelli),
        vedi = () => (cb.nodo.hidden = !conf.casi);
    vedi();
    q.comandi.append(
        pulsante('Prepara e leggi', () => {
            seme++;
            letta = estrai(leggiLivelli(qubit, livelli()), generatore(seme));
            q.mostra();
        })
    );
    return {
        disegna() {
            const N = 2 ** qubit,
                p = leggiLivelli(qubit, livelli()),
                F = postiPer(N, [0, Math.max(0.2, ...p)], { alto: 34, basso: 226 });
            q.conti([
                ['passo fra due letture vicine', numero(1 / N, 4)],
                ['ultima lettura', letta === null ? '?' : `${letta} su ${N}, cioè ${numero(letta / N, 3)}`],
                conf.casi
                    ? ['soluzioni stimate', letta === null ? '?' : numero(soluzioniLette(conf.casi, qubit, letta), 1)]
                    : [
                          'livelli presenti',
                          livelli()
                              .map(([f]) => numero(f, 2))
                              .join('; ')
                      ]
            ]);
            return {
                figura: [
                    sv('text', { x: 14, y: 18, class: 'tacca sinistra' }, 'probabilità di ogni lettura'),
                    ...quote(F, [0, F.y1], v => percento(v, 0)),
                    ...livelli().map(([f]) => {
                        const x = F.X(f * N);
                        return sv('line', { x1: x, y1: 28, x2: x, y2: 226, class: 'limite-q vera' });
                    }),
                    ...colonneQ(F, p, { classe: i => (i === letta ? 'uno' : 'zero') }),
                    ...nomiSotto(F, qubit, 246)
                ],
                alto: 258,
                frase:
                    letta === null
                        ? conf.casi
                            ? 'Il passo di ricerca gira di un angolo che dipende dal numero di soluzioni: le due righe sono i due versi.'
                            : 'Ogni livello ha il suo gruppo di letture, alto quanto il suo peso nello stato.'
                        : conf.casi
                          ? `La lettura dice circa ${numero(soluzioniLette(conf.casi, qubit, letta), 1)} soluzioni su ${conf.casi}, senza averne trovata nessuna.`
                          : 'Una preparazione, una lettura: è uscito uno solo dei livelli, e lo stato è rimasto quello.'
            };
        },
        riparti() {
            ({ qubit, buoni, seme } = conf);
            letta = null;
            ct.scrivi(qubit);
            cb.scrivi(buoni);
            vedi();
        },
        stato: () => ({ qubit, buoni, letta, livelli: livelli() })
    };
}
