/** Il cuore dell'algoritmo di Shor: letto il secondo registro, nel primo resta un pettine con il passo giusto e una partenza
 * a caso; la trasformata toglie la partenza e lascia picchi vicino ai multipli di Q/r. */
import { generatore } from '../../probabilita.js';
import { daPeriodo, eleva, estrai, quotePicchi } from '../../quantistica.js';
import { pulsante, sv } from '../comune.js';
import { colonneQ, nomiSotto, postiPer } from '../oracolo/barre.js';
import { percento, quote } from '../punti.js';

export const titolo = 'Trasformata di uno stato periodico: posizione dei picchi';
export const predefiniti = { n: 21, base: 2, qubit: 7, seme: 1 };

export function apri(q) {
    const { conf } = q;
    let { qubit, seme } = conf,
        inizio,
        letta;
    const parti = () => {
            inizio = 1;
            letta = null;
        },
        ct = q.corsa('qubit del primo registro', qubit, {
            min: 5,
            max: 9,
            al: v => {
                qubit = v;
                letta = null;
            }
        }),
        r = () => daPeriodo(conf.n, conf.base).r;
    parti();
    q.comandi.append(
        pulsante('Leggi il secondo registro', () => {
            inizio = Math.floor(generatore(++seme)() * r());
            letta = null;
            q.mostra();
        }),
        pulsante('Trasforma e leggi il primo', () => {
            letta = estrai(quotePicchi(2 ** qubit, r(), inizio), generatore(++seme));
            q.mostra();
        })
    );
    return {
        disegna() {
            const Q = 2 ** qubit,
                p = quotePicchi(Q, r(), inizio),
                denti = Array.from({ length: Q }, (_, x) => (x >= inizio && (x - inizio) % r() === 0 ? 1 : 0)),
                A = postiPer(Q, [0, 1], { alto: 30, basso: 86 }),
                B = postiPer(Q, [0, Math.max(...p)], { alto: 146, basso: 240 }),
                vicini = Array.from({ length: r() }, (_, j) => Math.round((j * Q) / r())),
                buona = vicini.reduce((s, y) => s + p[y % Q], 0);
            q.conti([
                ['valore letto nel secondo registro', String(eleva(conf.base, inizio, conf.n))],
                ['posti del primo registro', String(Q)],
                ['probabilità di un posto accanto a un multiplo', percento(buona)],
                ['lettura del primo registro', letta === null ? '?' : `${letta} su ${Q}`]
            ]);
            return {
                figura: [
                    sv(
                        'text',
                        { x: 14, y: 18, class: 'tacca sinistra nome-uno' },
                        `gli x per cui ${conf.base} elevato a x dà ${eleva(conf.base, inizio, conf.n)}`
                    ),
                    ...colonneQ(A, denti, { larga: 0.6 }),
                    ...nomiSotto(A, qubit, 102),
                    sv(
                        'text',
                        { x: 14, y: 132, class: 'tacca sinistra nome-due' },
                        'che cosa si legge dopo la trasformata'
                    ),
                    ...quote(B, [Math.max(...p)], v => percento(v)),
                    ...vicini.map(y =>
                        sv('line', { x1: B.X(y), y1: 240, x2: B.X(y), y2: 246, class: 'limite-q vera' })
                    ),
                    ...colonneQ(B, p, { classe: y => (y === letta ? 'terzo' : 'uno'), larga: 0.8 }),
                    ...nomiSotto(B, qubit, 260)
                ],
                alto: 270,
                bene: letta !== null && vicini.includes(letta),
                frase:
                    letta === null
                        ? `Il pettine ha passo ${r()}: cambiando il valore letto cambia la prima battuta, e i picchi restano fermi.`
                        : vicini.includes(letta)
                          ? `La lettura ${letta} è accanto a un multiplo di ${Q}/${r()}: contiene il periodo, da estrarre.`
                          : `La lettura ${letta} è lontana dai multipli di ${Q}/${r()}: capita, e si ripete.`
            };
        },
        riparti() {
            ({ qubit, seme } = conf);
            ct.scrivi(qubit);
            parti();
        },
        stato: () => ({ qubit, inizio, letta, periodo: r() })
    };
}
