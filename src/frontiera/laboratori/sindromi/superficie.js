/** Una superficie di qubit. Le X accendono le domande agli estremi delle loro file; il decodificatore vede soltanto le luci, le
 * collega con meno passi possibile, e a volte chiude la fila dalla parte sbagliata. */
import { generatore } from '../../probabilita.js';
import { correggiSuperficie, provaSuperficie, qubitSuperficie, superficie } from '../../quantistica.js';
import { pulsante, sv } from '../comune.js';
import { percento } from '../punti.js';
import { luce, qubit, vicinoAlDito } from './posti.js';

export const titolo = 'Codice di superficie: decodifica delle sindromi';
export const predefiniti = { distanza: 5, errori: [], p: 0.05, seme: 1 };
const DISTANZE = [3, 5, 7],
    PROVE = 2000,
    LATO = 264;

export function apri(q) {
    const { conf } = q;
    let { distanza, p, seme } = conf,
        S,
        errori,
        // quante volte il dato si è rovesciato, per ogni distanza, con la probabilità di adesso
        tabella = null;
    const nuova = quali => {
        S = superficie(distanza);
        errori = Array.from({ length: distanza ** 2 }, (_, k) => +quali.includes(k));
    };
    nuova(conf.errori);
    const cd = q.corsa('distanza', distanza, {
            min: 3,
            max: 7,
            passo: 2,
            al: v => {
                distanza = v;
                nuova([]);
            }
        }),
        cp = q.corsa('probabilità di una X su ogni qubit', p, {
            min: 0.01,
            max: 0.2,
            passo: 0.01,
            scritto: v => percento(v, 0),
            al: v => {
                p = v;
                tabella = null;
            }
        });
    q.comandi.append(
        pulsante('Errori a caso', () => {
            const caso = generatore(++seme);
            errori = errori.map(() => +(caso() < p));
            q.mostra();
        }),
        pulsante('Duemila prove', () => {
            tabella = DISTANZE.map(d => provaSuperficie(superficie(d), p, PROVE, seme) / PROVE);
            q.mostra();
        })
    );
    return {
        disegna() {
            const d = distanza,
                passo = (LATO - 44) / (d - 1),
                posto = (r, c) => [36 + passo * c, 36 + passo * r],
                posti = errori.map((_, k) => posto(Math.floor(k / d), k % d)),
                // le domande sul bordo hanno due qubit soli e sporgono di poco
                sporge = Math.min(22, passo / 2),
                riquadro = ({ i, j }) => {
                    const [x0, y0] = posto(Math.max(0, i - 1), Math.max(0, j - 1)),
                        [x1, y1] = posto(Math.min(d - 1, i), Math.min(d - 1, j));
                    return [
                        x0 - (j === 0 ? sporge : 0),
                        y0 - (i === 0 ? sporge : 0),
                        x1 + (j === d ? sporge : 0),
                        y1 + (i === d ? sporge : 0)
                    ];
                },
                centro = D => {
                    const [x0, y0, x1, y1] = riquadro(D);
                    return [(x0 + x1) / 2, (y0 + y1) / 2];
                },
                C = correggiSuperficie(S, errori),
                quanti = errori.reduce((s, v) => s + v, 0),
                piastra = (D, classe) => {
                    const [x0, y0, x1, y1] = riquadro(D);
                    return sv('rect', {
                        x: x0.toFixed(1),
                        y: y0.toFixed(1),
                        width: (x1 - x0).toFixed(1),
                        height: (y1 - y0).toFixed(1),
                        class: `piastra-s ${classe}`
                    });
                },
                r = d === 7 ? 11 : 14;
            q.conti([
                ['qubit in tutto, con quelli che domandano', String(qubitSuperficie(d))],
                ['errori che si correggono sempre', String((d - 1) / 2)],
                ['errori adesso', String(quanti)],
                ['luci accese', String(C.luci.length)]
            ]);
            return {
                figura: [
                    ...S.altre.map(D => piastra(D, 'altra')),
                    ...S.domande.map(D => piastra(D, '')),
                    ...S.domande.map((D, k) => luce(centro(D), C.luci.includes(k), d === 7 ? 6 : 8)),
                    ...posti.flatMap((P, k) =>
                        qubit(P, { errore: errori[k] ? 'X' : '', rimedio: C.rimedio[k] === 1, r })
                    ),
                    sv('text', { x: 312, y: 30, class: 'tacca sinistra' }, 'il dato si rovescia'),
                    ...DISTANZE.flatMap((n, k) => [
                        sv('text', { x: 312, y: 62 + 46 * k, class: 'tacca sinistra' }, `distanza ${n}`),
                        sv('rect', { x: 312, y: 68 + 46 * k, width: 84, height: 15, rx: 3, class: 'corsia-q' }),
                        tabella?.[k]
                            ? sv('rect', {
                                  x: 312,
                                  y: 68 + 46 * k,
                                  width: Math.min(84, 84 * 2 * tabella[k]).toFixed(1),
                                  height: 15,
                                  rx: 3,
                                  class: `barra-q ${['zero', 'uno', 'terzo'][k]}`
                              })
                            : null,
                        sv(
                            'text',
                            { x: 402, y: 80 + 46 * k, class: 'tacca sinistra' },
                            tabella ? percento(tabella[k], 1) : '?'
                        )
                    ]),
                    sv('circle', { cx: 320, cy: 222, r: 8, class: 'anello-s' }),
                    sv('text', { x: 336, y: 226, class: 'tacca sinistra' }, 'rimedio')
                ],
                alto: LATO + 34,
                toccato: vicinoAlDito(posti, Math.max(16, passo / 2)),
                bene: quanti > 0 && C.giusto,
                frase:
                    quanti === 0
                        ? 'Tocca i qubit per colpirli con una X, oppure lasciane cadere qualcuna a caso.'
                        : C.giusto
                          ? 'Il rimedio chiude ogni fila di errori dalla parte giusta: il dato è salvo.'
                          : 'Errori e rimedio, insieme, formano una fila che attraversa la superficie da un bordo all’altro: il dato è cambiato.'
            };
        },
        tocca([k]) {
            errori[k] = 1 - errori[k];
        },
        riparti() {
            ({ distanza, p, seme } = conf);
            tabella = null;
            nuova(conf.errori);
            cd.scrivi(distanza);
            cp.scrivi(p);
        },
        stato: () => ({ distanza, p, errori: [...errori], tabella, giusto: correggiSuperficie(S, errori).giusto })
    };
}
