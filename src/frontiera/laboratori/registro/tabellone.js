/** Dove finisce ogni configurazione: un filo per ciascuna, e ogni porta ne scambia alcune. Si posano X e CNOT finché tutte
 * arrivano dove le manda il circuito cercato. */
import { circuito, daTesto, etichetta } from '../../circuiti.js';
import { destini, tragitti } from '../../quantistica.js';
import { el, pulsante, sv } from '../comune.js';

export const titolo = 'Permutazione delle configurazioni con X e CNOT';
export const predefiniti = {
    qubit: 2,
    porte: '',
    mosse: ['X 1', 'X 0', 'CNOT 1 0', 'CNOT 0 1'],
    meta: 'SWAP 1 0',
    scelta: 1
};
const MASSIMO = 8;

export function apri(q) {
    const { conf } = q;
    let C, meta, scelta;
    const parti = () => {
        C = daTesto(conf.qubit, conf.porte);
        meta = destini(daTesto(conf.qubit, conf.meta));
        ({ scelta } = conf);
    };
    parti();
    const tavola = q.aggiungi(el('div', { class: 'lab-riga' })),
        rifai = () =>
            tavola.replaceChildren(
                ...conf.mosse.map(m =>
                    pulsante(m, () => {
                        if (C.porte.length >= MASSIMO) return;
                        C = circuito(C.n, [...C.porte, ...daTesto(C.n, m).porte]);
                        q.mostra();
                    })
                )
            );
    rifai();
    const annulla = pulsante('Annulla l’ultima', () => {
            C = circuito(C.n, C.porte.slice(0, -1));
            q.mostra();
        }),
        ricomincia = pulsante('Ricomincia', () => {
            C = circuito(C.n, []);
            q.mostra();
        });
    q.comandi.append(annulla, ricomincia);
    const giuste = via => via.filter((v, i) => v === meta[i]).length;
    return {
        disegna() {
            const T = tragitti(C),
                n = T[0].length,
                riga = Math.min(34, 250 / n),
                Y = i => 44 + (i + 0.5) * riga,
                largo = Math.min(66, 296 / Math.max(1, C.porte.length)),
                X = k => 66 + k * largo,
                fine = X(C.porte.length),
                arrivo = T.at(-1),
                fatto = giuste(arrivo) === n,
                nome = g => `${g.con.length ? 'CNOT' : 'X'} ${[...g.con, ...g.su].join(' ')}`;
            annulla.disabled = ricomincia.disabled = !C.porte.length;
            tavola.querySelectorAll('button').forEach(b => (b.disabled = C.porte.length >= MASSIMO));
            q.conti([
                ['porte usate', String(C.porte.length)],
                ['configurazioni al posto cercato', `${giuste(arrivo)} su ${n}`]
            ]);
            return {
                figura: [
                    ...C.porte.map((g, k) =>
                        sv(
                            'text',
                            {
                                x: X(k) + largo / 2,
                                y: C.porte.length > 4 && k % 2 ? 14 : 28,
                                class: 'tacca nome-tappa'
                            },
                            nome(g)
                        )
                    ),
                    ...T[0].flatMap(i => {
                        const via = T.map(r => r[i]),
                            classe = i === scelta ? 'filo-c scelto' : 'filo-c',
                            d = via.reduce(
                                (s, v, k) =>
                                    k
                                        ? `${s}C${X(k - 0.5)} ${Y(via[k - 1])} ${X(k - 0.5)} ${Y(v)} ${X(k)} ${Y(v)}`
                                        : `M${X(0)} ${Y(v)}`,
                                ''
                            );
                        return [
                            C.porte.length ? sv('path', { d, class: classe }) : null,
                            sv('text', { x: 54, y: Y(i) + 5, class: `tacca destra cifre-q` }, etichetta(C.n, i)),
                            sv('circle', { cx: X(0), cy: Y(i), r: 4, class: `capo-c ${i === scelta ? 'scelto' : ''}` }),
                            sv('circle', {
                                cx: fine,
                                cy: Y(arrivo[i]),
                                r: 4,
                                class: `capo-c ${i === scelta ? 'scelto' : ''}`
                            })
                        ];
                    }),
                    // a destra, chi dovrebbe arrivare su quella riga
                    sv('text', { x: Math.min(fine + 14, 372), y: 28, class: 'tacca sinistra' }, 'cercato'),
                    ...meta.map((dove, i) =>
                        sv(
                            'text',
                            {
                                x: fine + 14,
                                y: Y(dove) + 5,
                                class: `tacca sinistra cifre-q ${arrivo[i] === dove ? 'esito-si' : 'esito-no'}`
                            },
                            etichetta(C.n, i)
                        )
                    )
                ],
                alto: 60 + n * riga,
                toccato: { valori: (disegno, e) => righe(disegno, e, Y, n) },
                bene: fatto && C.porte.length > 0,
                frase: fatto
                    ? C.porte.length
                        ? 'Ogni configurazione arriva dove deve: il circuito cercato è questo.'
                        : 'Il circuito cercato lascia tutto al suo posto.'
                    : C.porte.length >= MASSIMO
                      ? 'Otto porte bastano e avanzano: togline qualcuna.'
                      : 'Verdi le righe a posto, rosse le altre. Tocca una riga per seguirne il filo.'
            };
        },
        tocca([i]) {
            scelta = i;
        },
        riparti() {
            parti();
            rifai();
        },
        stato: () => ({ porte: C.porte.length, giuste: giuste(tragitti(C).at(-1)), scelta })
    };
}
/** La riga toccata, contata dall'alto. */
function righe(disegno, evento, Y, n) {
    const p = new DOMPoint(evento.clientX, evento.clientY).matrixTransform(disegno.getScreenCTM().inverse()),
        i = Math.round((p.y - Y(0)) / (Y(1) - Y(0)));
    return i >= 0 && i < n ? [i] : null;
}
