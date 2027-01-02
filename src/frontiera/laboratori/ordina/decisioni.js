/** L'albero dei confronti: ogni domanda ha due risposte, ogni foglia è un ordine. Con tre elementi servono sei foglie, quindi
 * almeno tre piani di domande. */
import { decisioni, foglie, minimoConfronti, profonditaMassima, strada } from '../../algoritmi.js';
import { numero } from '../../calcolo.js';
import { el, pulsante, sv } from '../comune.js';
import { LARGO } from '../piano.js';

export const titolo = 'Albero di decisione su tre elementi';
export const predefiniti = { valori: [20, 10, 30] };
const LETTERE = 'abc';

export function apri(q) {
    const { conf } = q,
        D = decisioni(3);
    let v = [...conf.valori];
    const campo = el('div', { class: 'lab-riga' });
    q.aggiungi(campo);
    const scambi = [
        [0, 1],
        [1, 2]
    ].map(([i, j]) =>
        pulsante(`Scambia ${LETTERE[i]} e ${LETTERE[j]}`, () => {
            [v[i], v[j]] = [v[j], v[i]];
            q.mostra();
        })
    );
    campo.append(...scambi);
    return {
        disegna() {
            const via = strada(D, v),
                F = foglie(D),
                W = (LARGO - 12) / F.length,
                Y = k => 26 + k * 74;
            let quale = 0;
            const linee = [],
                nodi = [];
            // le foglie prendono la loro colonna, ogni domanda sta in mezzo alle sue
            const metti = (n, piano) => {
                const acceso = via.includes(n) ? 'qui' : '';
                if (n.ordine) {
                    const x = 6 + (quale++ + 0.5) * W;
                    nodi.push(
                        sv(
                            'g',
                            { class: `foglia-ordine ${acceso}` },
                            sv('rect', { x: x - W / 2 + 3, y: Y(piano) - 15, width: W - 6, height: 30, rx: 6 }),
                            sv('text', { x, y: Y(piano) + 5 }, n.ordine.map(i => LETTERE[i]).join(' < '))
                        )
                    );
                    return x;
                }
                const a = metti(n.minore, piano + 1),
                    b = metti(n.maggiore, piano + 1),
                    x = (a + b) / 2;
                for (const [xf, f, t] of [
                    [a, n.minore, 'sì'],
                    [b, n.maggiore, 'no']
                ]) {
                    const suo = acceso && via.includes(f) ? 'qui' : '';
                    linee.push(
                        sv('line', { x1: x, y1: Y(piano), x2: xf, y2: Y(piano + 1), class: `ramo-albero ${suo}` }),
                        sv(
                            'text',
                            {
                                x: (x + xf) / 2 + (xf < x ? -11 : 11),
                                y: (Y(piano) + Y(piano + 1)) / 2 - 2,
                                class: 'tacca centro'
                            },
                            t
                        )
                    );
                }
                nodi.push(
                    sv(
                        'g',
                        { class: `domanda-ordine ${acceso}` },
                        sv('ellipse', { cx: x, cy: Y(piano), rx: 34, ry: 16 }),
                        sv('text', { x, y: Y(piano) + 5 }, `${LETTERE[n.a]} < ${LETTERE[n.b]} ?`)
                    )
                );
                return x;
            };
            metti(D, 0);
            q.conti([
                ['valori', v.map((x, i) => `${LETTERE[i]} = ${x}`).join(', ')],
                ['domande fatte', String(via.length - 1)],
                ['ordini possibili', String(F.length)],
                ['domande nel caso peggiore', String(profonditaMassima(D))]
            ]);
            return {
                figura: [linee, nodi],
                alto: Y(3) + 26,
                bene: false,
                frase: `Tre domande distinguono al più otto casi, due soltanto quattro: con sei ordini il minimo è ${minimoConfronti(3)}. Il logaritmo in base due di 6 vale ${numero(Math.log2(6), 2)}.`
            };
        },
        riparti: () => (v = [...conf.valori]),
        stato: () => ({ v: [...v], ordine: strada(D, v).at(-1).ordine, domande: strada(D, v).length - 1 })
    };
}
