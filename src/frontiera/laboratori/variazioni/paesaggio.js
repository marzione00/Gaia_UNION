/** Un paesaggio di energia con due angoli. Si sceglie la partenza, si scende lungo il gradiente misurato, e con poche
 * esecuzioni la strada trema. */
import { numero } from '../../calcolo.js';
import { discesaDue, ising, paesaggio } from '../../quantistica.js';
import { PER_POTENZE, scelta, sv } from '../comune.js';
import { Piano } from '../piano.js';
import { assi, pallino, quote } from '../punti.js';
import { dipingi } from '../zone.js';

export const titolo = 'Discesa del gradiente su un circuito a due angoli';
export const predefiniti = { a: 2.4, b: 0.4, passo: 0.2, colpi: 0, campo: 0.7 };
const QUANTI = 40,
    ESECUZIONI = [
        [0, 'infinite'],
        [1000, '1000'],
        [100, '100'],
        [10, '10']
    ];

export function apri(q) {
    const { conf } = q;
    let { a, b, passo, colpi, campo } = conf,
        posti;
    const P = q.passi({ nome: 'Passi della discesa', ritmo: 260 }),
        H = () => ({ J: 1, h: campo }),
        fondo = () => -Math.hypot(1, 2 * campo),
        rifai = (da = 0) => {
            posti = discesaDue(ising(2, 1, campo), [a, b], { passo, quanti: QUANTI, colpi, seme: 7 });
            P.nuovi(QUANTI + 1, da);
        };
    rifai();
    const cp = q.corsa('lunghezza del passo η', passo, {
            min: -1.5,
            max: 0.3,
            passo: 0.1,
            ...PER_POTENZE,
            scritto: v => numero(v, 2),
            al: v => {
                passo = v;
                rifai(P.i);
            }
        }),
        cc = scelta('Esecuzioni per misura', ESECUZIONI, colpi, v => {
            colpi = Number(v);
            rifai(P.i);
            q.mostra();
        });
    q.comandi.append(cc);
    return {
        disegna() {
            const F = new Piano([-Math.PI, Math.PI], [-Math.PI, Math.PI], {
                    alto: 30,
                    basso: 250,
                    sinistra: 40,
                    destra: 260
                }),
                G = new Piano([0, QUANTI], [fondo(), -fondo()], { alto: 30, basso: 250, sinistra: 316, destra: 444 }),
                qui = posti[P.i],
                e = paesaggio(H(), qui),
                strada = posti.slice(0, P.i + 1);
            q.conti([
                ['energia vera del punto', numero(e, 4)],
                ['energia più bassa possibile', numero(fondo(), 4)],
                ['circuiti eseguiti fin qui', colpi ? numero(P.i * 6 * 2 * colpi, 0) : 'misure ideali']
            ]);
            return {
                figura: [
                    ...dipingi(
                        F,
                        x => {
                            const v = paesaggio(H(), x) / fondo();
                            return [v > 0 ? 0 : 1, Math.abs(v) ** 0.8 * 2.2 - 0.3];
                        },
                        9
                    ),
                    sv('text', { x: 40, y: 18, class: 'tacca sinistra' }, 'energia: blu bassa, arancio alta'),
                    F.spezzata(strada, 'spezzata grigia'),
                    pallino({ x: F.X(posti[0][0]), y: F.Y(posti[0][1]), r: 5 }, 'spento'),
                    pallino({ x: F.X(qui[0]), y: F.Y(qui[1]), r: 6 }, 'forte'),
                    ...assi(F, { segni: [-Math.PI, 0, Math.PI], scrivi: v => (v ? (v < 0 ? '−π' : 'π') : '0') }),
                    sv('text', { x: 316, y: 18, class: 'tacca sinistra' }, 'energia a ogni passo'),
                    ...quote(G, [-1, 0, 1], v => numero(v, 0)),
                    G.orizzontale(fondo(), 'limite-q vera'),
                    G.spezzata(
                        strada.length > 1
                            ? strada.map((p, k) => [k, paesaggio(H(), p)])
                            : [
                                  [0, e],
                                  [0.01, e]
                              ],
                        'spezzata uno'
                    ),
                    ...assi(G, { segni: [0, 20, 40] })
                ],
                alto: 280,
                toccato: F,
                bene: e < 0.99 * fondo(),
                frase:
                    e < 0.99 * fondo()
                        ? 'Arrivati in fondo alla valle: l’energia è entro l’uno per cento della più bassa.'
                        : P.i === 0
                          ? 'Tocca il piano per scegliere la partenza, poi fai avanzare la discesa.'
                          : P.i === QUANTI
                            ? 'La discesa si è fermata altrove: una valle minore, un passo troppo corto o misure troppo incerte.'
                            : 'Ogni passo segue la pendenza misurata nel punto in cui ci si trova.'
            };
        },
        tocca([x, y]) {
            [a, b] = [x, y].map(v => Math.max(-3.14, Math.min(3.14, v)));
            rifai();
        },
        riparti() {
            ({ a, b, passo, colpi, campo } = conf);
            rifai();
            cp.scrivi(passo);
            cc.querySelector('select').value = String(colpi);
        },
        stato: () => ({ a, b, passo, colpi, i: P.i, energia: paesaggio(H(), posti[P.i]), fondo: fondo() })
    };
}
