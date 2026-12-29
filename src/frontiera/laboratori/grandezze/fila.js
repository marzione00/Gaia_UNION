/** Tre strumenti in fila: il primo e il terzo fanno la stessa domanda, quello di mezzo ne fa un'altra. Quando la seconda è in
 * disaccordo con la prima, la terza risposta può smentire la prima. */
import { storie } from '../../quantistica.js';
import { sv } from '../comune.js';
import { percento } from '../punti.js';
import { inPiano, piatto } from './piatto.js';

export const titolo = 'Misure in successione di grandezze incompatibili';
export const predefiniti = { stato: 60, mezzo: 90 };

export function apri(q) {
    const { conf } = q;
    let { stato, mezzo } = conf;
    const cs = q.corsa('direzione dello stato', stato, {
            min: 0,
            max: 180,
            passo: 5,
            scritto: v => `${v}°`,
            al: v => (stato = v)
        }),
        cm = q.corsa('asse dello strumento di mezzo', mezzo, {
            min: 0,
            max: 180,
            passo: 5,
            scritto: v => `${v}°`,
            al: v => (mezzo = v)
        });
    const tutte = () => storie(inPiano(stato), [inPiano(0), inPiano(mezzo), inPiano(0)]),
        smentita = () => tutte().reduce((s, h) => s + (h.storia[0] !== h.storia[2] ? h.p : 0), 0);
    return {
        disegna() {
            const S = tutte(),
                p = inizio => S.filter(h => h.storia.startsWith(inizio)).reduce((s, h) => s + h.p, 0),
                X = [196, 268, 340, 412],
                Y = (livello, k) => 150 - 118 + ((k + 0.5) * 236) / 2 ** livello,
                nodi = [''],
                rami = [];
            for (let l = 1; l <= 3; l++)
                for (let k = 0; k < 2 ** l; k++) {
                    const nome = Array.from({ length: l }, (_, j) => ((k >> (l - 1 - j)) & 1 ? '−' : '+')).join('');
                    nodi.push(nome);
                    rami.push(
                        sv('line', {
                            x1: X[l - 1],
                            y1: Y(l - 1, k >> 1),
                            x2: X[l],
                            y2: Y(l, k),
                            class: 'ramo-q',
                            style: `--spesso:${(1 + 9 * p(nome)).toFixed(2)}px;--vivo:${p(nome) > 1e-9 ? 1 : 0.12}`
                        })
                    );
                }
            const smentite = smentita();
            q.conti([
                ['prima risposta +', percento(p('+'))],
                ['la terza smentisce la prima', percento(smentite)],
                ['probabilità di + + +', percento(p('+++'))]
            ]);
            return {
                figura: [
                    ...piatto({
                        cx: 88,
                        cy: 150,
                        r: 62,
                        stato,
                        assi: [
                            { gradi: 0, nome: 'A' },
                            { gradi: mezzo, nome: mezzo % 180 ? 'B' : '', classe: 'seconda' }
                        ]
                    }),
                    ...['A', 'B', 'A'].map((n, k) => sv('text', { x: X[k + 1], y: 18, class: 'tacca nome-tappa' }, n)),
                    ...rami,
                    ...nodi.slice(1).map(nome => {
                        const l = nome.length,
                            k = [...nome].reduce((s, c) => 2 * s + (c === '−'), 0),
                            diversa = l === 3 && nome[0] !== nome[2];
                        return [
                            sv('circle', {
                                cx: X[l],
                                cy: Y(l, k),
                                r: 8,
                                class: `nodo-q${diversa ? ' smentita' : ''}${p(nome) > 1e-9 ? '' : ' spento'}`
                            }),
                            sv('text', { x: X[l], y: Y(l, k) + 4, class: 'tacca segno-q' }, nome.at(-1)),
                            l === 3
                                ? sv(
                                      'text',
                                      { x: X[l] + 12, y: Y(l, k) + 4, class: 'tacca sinistra' },
                                      percento(p(nome), 0)
                                  )
                                : null
                        ];
                    })
                ],
                alto: 292,
                bene: smentite < 1e-9,
                frase:
                    smentite < 1e-9
                        ? 'Le due domande vanno d’accordo: la terza risposta ripete sempre la prima.'
                        : Math.abs(smentite - 0.5) < 1e-9
                          ? 'B è perpendicolare ad A: dopo B la vecchia risposta è cancellata del tutto.'
                          : 'B disturba A: in una parte dei casi la terza risposta smentisce la prima.'
            };
        },
        riparti() {
            ({ stato, mezzo } = conf);
            cs.scrivi(stato);
            cm.scrivi(mezzo);
        },
        stato: () => ({ stato, mezzo, smentita: smentita() })
    };
}
