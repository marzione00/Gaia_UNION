/** Una macchina che copia 0 e 1 perfettamente, provata su uno stato in mezzo: a confronto ciò che produce e le due copie che si
 * volevano. */
import { numero } from '../../calcolo.js';
import { copia } from '../../quantistica.js';
import { sv } from '../comune.js';
import { Piano } from '../piano.js';
import { assi, pallino, percento, quote } from '../punti.js';

export const titolo = 'Copia di uno stato: confronto con la non clonazione';
export const predefiniti = { stato: 30 };

export function apri(q) {
    const { conf } = q;
    let { stato } = conf;
    const cs = q.corsa('angolo dello stato da |0⟩', stato, {
        min: 0,
        max: 90,
        passo: 1,
        scritto: v => `${v}°`,
        al: v => (stato = v)
    });
    return {
        disegna() {
            const { ottenuta, voluta, somiglia } = copia(stato),
                B = new Piano([0, 4], [0, 1], { alto: 44, basso: 176, sinistra: 44, destra: 444 }),
                F = new Piano([0, 90], [0, 1], { alto: 226, basso: 312, sinistra: 44, destra: 444 }),
                curva = Array.from({ length: 91 }, (_, k) => [k, copia(k).somiglia]),
                barra = (k, v, dove, classe) =>
                    v > 1e-6
                        ? sv('rect', {
                              x: B.X(k + dove),
                              y: B.Y(v),
                              width: B.X(0.3) - B.X(0),
                              height: B.basso - B.Y(v),
                              rx: 3,
                              class: `barra-q ${classe}`
                          })
                        : null;
            q.conti([
                ['ampiezza di |0⟩', numero(Math.cos((stato * Math.PI) / 180), 3)],
                ['ampiezza di |1⟩', numero(Math.sin((stato * Math.PI) / 180), 3)],
                ['quanto il risultato somiglia a due copie', percento(somiglia)]
            ]);
            return {
                figura: [
                    sv('text', { x: 44, y: 22, class: 'tacca sinistra nome-uno' }, 'ampiezze ottenute'),
                    sv('text', { x: 180, y: 22, class: 'tacca sinistra nome-due' }, 'ampiezze di due copie vere'),
                    ...quote(B, [0, 0.5, 1]),
                    ...[0, 1, 2, 3].flatMap(k => [
                        barra(k, ottenuta[k], 0.17, 'zero'),
                        barra(k, voluta[k], 0.53, 'uno'),
                        sv(
                            'text',
                            { x: B.X(k + 0.5), y: 194, class: 'tacca cifre-q' },
                            `|${k.toString(2).padStart(2, '0')}⟩`
                        )
                    ]),
                    sv('text', { x: 44, y: 218, class: 'tacca sinistra' }, 'somiglianza, secondo lo stato di partenza'),
                    ...quote(F, [0.5, 1], v => percento(v, 0)),
                    F.spezzata(curva, 'spezzata due'),
                    ...assi(F, { segni: [0, 45, 90], scrivi: v => `${v}°` }),
                    pallino({ x: F.X(stato), y: F.Y(somiglia), r: 5 }, 'due')
                ],
                alto: 334,
                bene: somiglia > 0.9999,
                frase:
                    somiglia > 0.9999
                        ? 'Su |0⟩ e su |1⟩ la copia è perfetta.'
                        : 'Al posto di due copie nascono due qubit legati: mancano le configurazioni 01 e 10.'
            };
        },
        riparti() {
            ({ stato } = conf);
            cs.scrivi(stato);
        },
        stato: () => ({ stato, somiglia: copia(stato).somiglia })
    };
}
