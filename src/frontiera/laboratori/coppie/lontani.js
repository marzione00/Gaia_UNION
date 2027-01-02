/** Una coppia e due strumenti lontani. Girare uno dei due cambia l'accordo fra le risposte e lascia ferme le quote di ognuno
 * preso da solo. */
import { numero } from '../../calcolo.js';
import { COPPIA, correlazione, esitiCoppia, misuraCoppie } from '../../quantistica.js';
import { pulsante, sv } from '../comune.js';
import { Piano } from '../piano.js';
import { assi, pallino, percento } from '../punti.js';

export const titolo = 'Correlazioni di una coppia di Bell';
export const predefiniti = { stato: COPPIA, alfa: 0, beta: 60, quante: 1000 };
const ESITI = ['+ +', '+ −', '− +', '− −'];

export function apri(q) {
    const { conf } = q;
    let { alfa, beta } = conf,
        seme = 1;
    const gira = (nome, v, al) => q.corsa(nome, v, { min: 0, max: 360, passo: 5, scritto: g => `${g}°`, al }),
        ca = gira('strumento di Ada', alfa, v => (alfa = v)),
        cb = gira('strumento di Bruno', beta, v => (beta = v));
    q.comandi.append(
        pulsante('Altre mille coppie', () => {
            seme++;
            q.mostra();
        })
    );
    const quote = (b = beta) => esitiCoppia(conf.stato, alfa, b);
    return {
        disegna() {
            const p = quote(),
                conti = misuraCoppie(p, conf.quante, seme),
                E = correlazione(p),
                F = new Piano([0, 360], [-1, 1], { alto: 178, basso: 300, sinistra: 44, destra: 444 }),
                curva = Array.from({ length: 121 }, (_, k) => [3 * k, correlazione(quote(3 * k))]),
                quadrante = (cx, g, nome, classe) => {
                    const a = (g * Math.PI) / 180;
                    return [
                        sv('circle', { cx, cy: 78, r: 40, class: 'piatto-q' }),
                        sv('line', {
                            x1: cx - 40 * Math.sin(a),
                            y1: 78 + 40 * Math.cos(a),
                            x2: cx + 40 * Math.sin(a),
                            y2: 78 - 40 * Math.cos(a),
                            class: `ago-q ${classe}`
                        }),
                        sv('circle', {
                            cx: cx + 40 * Math.sin(a),
                            cy: 78 - 40 * Math.cos(a),
                            r: 5,
                            class: `punta-q ${classe}`
                        }),
                        sv('text', { x: cx, y: 24, class: 'tacca nome-tappa' }, nome)
                    ];
                },
                piu = [p[0] + p[1], p[0] + p[2]];
            q.conti([
                ['Ada legge +', percento(piu[0])],
                ['Bruno legge +', percento(piu[1])],
                ['le due risposte sono uguali', percento(p[0] + p[3])],
                [`uguali su ${conf.quante} coppie`, String(conti[0] + conti[3])],
                ['correlazione', numero(E, 3)]
            ]);
            return {
                figura: [
                    ...quadrante(62, alfa, 'Ada', 'uno'),
                    ...quadrante(398, beta, 'Bruno', 'due'),
                    ...ESITI.flatMap((nome, k) => {
                        const y = 36 + 24 * k;
                        return [
                            sv('text', { x: 158, y: y + 13, class: 'tacca destra cifre-q' }, nome),
                            sv('rect', { x: 166, y, width: 130, height: 16, rx: 3, class: 'corsia-q' }),
                            p[k] > 1e-4
                                ? sv('rect', {
                                      x: 166,
                                      y,
                                      width: 130 * p[k],
                                      height: 16,
                                      rx: 3,
                                      class: `barra-q ${k === 0 || k === 3 ? 'zero' : 'uno'}`
                                  })
                                : null,
                            sv('text', { x: 302, y: y + 13, class: 'tacca sinistra' }, String(conti[k]))
                        ];
                    }),
                    sv('text', { x: 44, y: 168, class: 'tacca sinistra' }, 'correlazione, secondo l’angolo di Bruno'),
                    ...[-1, 1].map(v => sv('text', { x: 38, y: F.Y(v) + 4, class: 'tacca destra' }, numero(v, 0))),
                    F.orizzontale(0, 'livella'),
                    F.spezzata(curva, 'spezzata due'),
                    ...assi(F, { segni: [0, 90, 180, 270, 360], scrivi: v => `${v}°` }),
                    pallino({ x: F.X(beta), y: F.Y(E), r: 5 }, 'due')
                ],
                alto: 328,
                bene: Math.abs(Math.abs(E) - 1) < 1e-9,
                frase:
                    E > 1 - 1e-9
                        ? 'Le due risposte sono sempre uguali, e nessuno sa in anticipo quale sarà.'
                        : E < -1 + 1e-9
                          ? 'Le due risposte sono sempre opposte.'
                          : Math.abs(E) < 1e-9
                            ? 'Uguali una volta su due: la risposta di Ada non dice nulla su quella di Bruno.'
                            : 'Girando uno strumento cambia l’accordo; le quote di Ada e di Bruno presi da soli restano ferme.'
            };
        },
        riparti() {
            ({ alfa, beta } = conf);
            ca.scrivi(alfa);
            cb.scrivi(beta);
        },
        stato: () => ({ alfa, beta, quote: quote(), correlazione: correlazione(quote()) })
    };
}
