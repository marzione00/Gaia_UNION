/** Otto valori di una funzione scritti in uno stato solo, e una misura che ne consegna uno. I valori si cambiano toccando le
 * caselle. */
import { etichetta } from '../../circuiti.js';
import { generatore } from '../../probabilita.js';
import { tuttiIValori } from '../../quantistica.js';
import { pulsante, sv } from '../comune.js';
import { percento } from '../punti.js';

export const titolo = 'Parallelismo quantistico: calcolo e misura';
export const predefiniti = { valori: [0, 1, 1, 0, 1, 0, 0, 1], seme: 1 };
const LARGA = 48,
    [X0, Y0] = [46, 62];

export function apri(q) {
    const { conf } = q;
    let valori, caso, letta, visti, prove;
    const parti = () => {
        valori = [...conf.valori];
        caso = generatore(conf.seme);
        letta = null;
        visti = new Set();
        prove = 0;
    };
    parti();
    q.comandi.append(
        pulsante('Prepara e misura', () => {
            letta = Math.floor(caso() * valori.length);
            visti.add(letta);
            prove++;
            q.mostra();
        }),
        pulsante('Prepara soltanto', () => {
            letta = null;
            q.mostra();
        })
    );
    return {
        disegna() {
            const s = tuttiIValori(valori, 1),
                r = LARGA / 2 - 5;
            q.conti([
                ['configurazioni presenti nello stato', letta === null ? '8' : '1'],
                ['probabilità di ciascuna', percento(letta === null ? 1 / 8 : 1)],
                ['stati preparati e misurati', String(prove)],
                ['valori diversi letti finora', `${visti.size} su 8`]
            ]);
            return {
                figura: [
                    sv('text', { x: X0, y: 20, class: 'tacca sinistra' }, 'ingresso x'),
                    ...[0, 1].map(y =>
                        sv('text', { x: X0 - 8, y: Y0 + (y + 0.5) * LARGA + 5, class: 'tacca destra' }, `f = ${y}`)
                    ),
                    ...valori.flatMap((f, x) => {
                        const viva = letta === null || letta === x,
                            cx = X0 + x * (LARGA + 2);
                        return [
                            sv(
                                'text',
                                {
                                    x: cx + LARGA / 2,
                                    y: Y0 - 10,
                                    class: `tacca cifre-q ${visti.has(x) ? 'esito-si' : ''}`
                                },
                                etichetta(3, x)
                            ),
                            ...[0, 1].map(y =>
                                sv('rect', {
                                    x: cx,
                                    y: Y0 + y * (LARGA + 2),
                                    width: LARGA,
                                    height: LARGA,
                                    class: 'cella-q'
                                })
                            ),
                            viva
                                ? sv('circle', {
                                      cx: cx + LARGA / 2,
                                      cy: Y0 + f * (LARGA + 2) + LARGA / 2,
                                      r: letta === null ? r * Math.sqrt(8) * s.re[(x << 1) | f] * 0.55 : r,
                                      class: 'ampiezza-q'
                                  })
                                : null
                        ];
                    })
                ],
                alto: 180,
                toccato: { valori: caselle },
                bene: visti.size === 8,
                frase:
                    letta === null
                        ? 'Nello stato ci sono tutti gli otto valori, ognuno con probabilità un ottavo.'
                        : `È uscito x = ${etichetta(3, letta)}, con f(x) = ${valori[letta]}. Gli altri sette valori sono spariti dallo stato.`
            };
        },
        tocca([x, y]) {
            valori[x] = y;
            letta = null;
            visti.clear();
            prove = 0;
        },
        riparti: parti,
        stato: () => ({ valori: [...valori], letta, visti: visti.size, prove })
    };
}
/** La casella toccata: colonna e riga. */
function caselle(disegno, evento) {
    const p = new DOMPoint(evento.clientX, evento.clientY).matrixTransform(disegno.getScreenCTM().inverse()),
        [x, y] = [Math.floor((p.x - X0) / (LARGA + 2)), Math.floor((p.y - Y0) / (LARGA + 2))];
    return x >= 0 && x < 8 && y >= 0 && y < 2 ? [x, y] : null;
}
