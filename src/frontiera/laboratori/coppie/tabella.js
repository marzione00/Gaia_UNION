/** Due qubit in una tabella due per due: le righe sono il qubit di sinistra, le colonne quello di destra. Se le righe sono in
 * proporzione lo stato si separa in due fattori, altrimenti i due qubit sono intrecciati. */
import { numero } from '../../calcolo.js';
import { fattori, legame } from '../../quantistica.js';
import { sv } from '../comune.js';

export const titolo = 'Stato di due qubit: tabella delle ampiezze';
export const predefiniti = { ampiezze: [1, 1, 1, 1] };
const NOMI = ['00', '01', '10', '11'],
    LATO = 78,
    [X0, Y0] = [64, 60];

export function apri(q) {
    const { conf } = q;
    let grezze = [...conf.ampiezze];
    const corse = NOMI.map((nome, k) =>
            q.corsa(`ampiezza di |${nome}⟩, prima di normalizzare`, grezze[k], {
                min: -4,
                max: 4,
                passo: 0.5,
                scritto: v => numero(v, 1),
                al: v => (grezze[k] = v)
            })
        ),
        normali = () => {
            const n = Math.hypot(...grezze);
            return n < 1e-9 ? null : grezze.map(v => v / n);
        };
    return {
        disegna() {
            const s = normali();
            if (!s)
                return {
                    figura: [
                        sv('text', { x: 230, y: 150, class: 'tacca' }, 'serve almeno un’ampiezza diversa da zero')
                    ],
                    alto: 300,
                    frase: 'Quattro zeri non sono uno stato.'
                };
            const { quanto, lunghezza } = legame(s),
                F = fattori(s),
                cella = (v, k) => {
                    const [x, y] = [X0 + (k % 2) * LATO, Y0 + (k >> 1) * LATO],
                        r = Math.abs(v) * (LATO / 2 - 5);
                    return [
                        sv('rect', { x, y, width: LATO, height: LATO, class: 'cella-q' }),
                        r > 0.4
                            ? sv('circle', {
                                  cx: x + LATO / 2,
                                  cy: y + LATO / 2,
                                  r,
                                  class: `ampiezza-q${v < 0 ? ' meno' : ''}`
                              })
                            : null,
                        sv('text', { x: x + LATO / 2, y: y + LATO / 2 + 5, class: 'tacca nome-tappa' }, numero(v, 2))
                    ];
                },
                sfera = (cx, nome) => [
                    sv('circle', { cx, cy: 118, r: 46, class: 'piatto-q' }),
                    sv('circle', { cx, cy: 118, r: Math.max(1.5, 46 * lunghezza), class: 'palla-q' }),
                    sv('text', { x: cx, y: 184, class: 'tacca' }, nome)
                ];
            q.conti([
                ['determinante a·d − b·c', numero(s[0] * s[3] - s[1] * s[2], 3)],
                ['legame, da 0 a 1', numero(quanto, 3)],
                ['lunghezza della freccia di ogni qubit da solo', numero(lunghezza, 3)],
                ...(F
                    ? [
                          ['qubit 1', `${numero(F.sinistra[0], 2)} |0⟩ ${segno(F.sinistra[1])} |1⟩`],
                          ['qubit 0', `${numero(F.destra[0], 2)} |0⟩ ${segno(F.destra[1])} |1⟩`]
                      ]
                    : [])
            ]);
            return {
                figura: [
                    ...s.flatMap(cella),
                    ...[0, 1].flatMap(k => [
                        sv('text', { x: X0 + (k + 0.5) * LATO, y: Y0 - 10, class: 'tacca cifre-q' }, String(k)),
                        sv('text', { x: X0 - 14, y: Y0 + (k + 0.5) * LATO + 5, class: 'tacca cifre-q' }, String(k))
                    ]),
                    sv('text', { x: X0 + LATO, y: 22, class: 'tacca' }, 'qubit 0'),
                    sv('text', { x: X0 + LATO, y: Y0 + 2 * LATO + 24, class: 'tacca' }, 'le righe: qubit 1'),
                    ...sfera(300, 'qubit 1 da solo'),
                    ...sfera(406, 'qubit 0 da solo'),
                    sv('rect', { x: 254, y: 216, width: 196, height: 14, rx: 7, class: 'corsia-q' }),
                    quanto > 1e-3
                        ? sv('rect', { x: 254, y: 216, width: 196 * quanto, height: 14, rx: 7, class: 'barra-q uno' })
                        : null,
                    sv('text', { x: 254, y: 208, class: 'tacca sinistra' }, 'legame')
                ],
                alto: 252,
                bene: quanto > 0.9999 || quanto < 1e-9,
                frase:
                    quanto < 1e-9
                        ? 'Le due righe sono in proporzione: lo stato è il prodotto di due qubit indipendenti.'
                        : quanto > 0.9999
                          ? 'Legame massimo: la freccia di ogni qubit, preso da solo, si è ridotta a zero.'
                          : 'I due qubit sono intrecciati: nessuna coppia di stati separati produce questa tabella.'
            };
        },
        riparti() {
            grezze = [...conf.ampiezze];
            corse.forEach((c, k) => c.scrivi(grezze[k]));
        },
        stato: () => ({ ampiezze: normali(), legame: normali() ? legame(normali()).quanto : null })
    };
}
const segno = v => `${v < 0 ? '−' : '+'} ${numero(Math.abs(v), 2)}`;
