/** Una rete di due strati di sola attenzione, addestrata a indovinare il simbolo che segue. Alla seconda comparsa di un motivo
 * lo riconosce: il primo strato guarda il simbolo appena passato, il secondo quello che era venuto dopo la volta prima. */
import { continua, vince } from '../../neurali.js';
import { generatore } from '../../probabilita.js';
import { mescola } from '../../statistica/estrai.js';
import { pulsante, scelta, sv } from '../comune.js';
import { percento } from '../punti.js';

export const titolo = 'Attenzione su due strati: riconoscimento di un motivo';
export const predefiniti = { lungo: 7, seme: 1, posto: 10, strato: 2 };
const QUANTI = 20;
/** Un motivo di simboli tutti diversi, ripetuto fino a riempire venti posti. */
export function sequenza(lungo, seme) {
    const m = mescola([0, 1, 2, 3, 4, 5, 6, 7, 8, 9], generatore(seme)).slice(0, lungo);
    return Array.from({ length: QUANTI }, (_, i) => m[i % lungo]);
}

export function apri(q) {
    const { conf } = q;
    let { lungo, seme, strato } = conf,
        S,
        R;
    const conta = () => {
        S = sequenza(lungo, seme);
        R = continua(S);
    };
    conta();
    const P = q.passi({ ritmo: 700 });
    P.nuovi(QUANTI, conf.posto);
    const cl = q.corsa('lunghezza del motivo', lungo, {
            min: 5,
            max: 10,
            al: v => {
                lungo = v;
                conta();
            }
        }),
        menu = scelta(
            'Strato',
            [
                [1, 'primo'],
                [2, 'secondo']
            ],
            strato,
            v => {
                strato = +v;
                q.mostra();
            }
        );
    q.aggiungi(menu);
    q.comandi.append(
        pulsante('Un altro motivo', () => {
            seme++;
            conta();
            q.mostra();
        })
    );
    return {
        disegna() {
            const i = P.i,
                quote = R.quote[i],
                detto = vince(quote),
                A = R.mappe[strato - 1],
                sguardo = vince(Array.from(A[i])),
                vero = i + 1 < QUANTI ? S[i + 1] : S[(i + 1) % lungo],
                L = 12.2,
                [X0, Y0] = [22, 76],
                noti = i >= lungo;
            q.conti([
                ['simbolo in questo posto', String(S[i])],
                ['simbolo previsto', `${detto}, sicurezza ${percento(quote[detto], 0)}`],
                ['simbolo che arriva davvero', String(vero)],
                [`lo strato ${strato} guarda soprattutto`, `${S[sguardo]}, al posto ${sguardo + 1}`]
            ]);
            return {
                figura: [
                    ...S.flatMap((s, k) => [
                        sv('rect', {
                            x: 12 + k * 22,
                            y: 14,
                            width: 20,
                            height: 26,
                            rx: 4,
                            class: `tessera ${k > i ? 'futuro' : k === i ? 'ora' : ''} ${k === sguardo ? 'guardato' : ''}`
                        }),
                        sv(
                            'text',
                            { x: 22 + k * 22, y: 32, class: `tacca lettere ${k > i ? 'futuro' : ''}` },
                            String(s)
                        )
                    ]),
                    sv('text', { x: 12, y: 60, class: 'tacca sinistra' }, 'chi guarda chi: riga il posto che chiede'),
                    ...A.flatMap((r, a) =>
                        Array.from(r)
                            .slice(0, a + 1)
                            .map((v, b) =>
                                sv('rect', {
                                    x: X0 + b * L,
                                    y: Y0 + a * L,
                                    width: L - 1,
                                    height: L - 1,
                                    class: 'peso-attenzione',
                                    style: `--quanto:${v.toFixed(3)}`
                                })
                            )
                    ),
                    sv('rect', {
                        x: X0 - 1.5,
                        y: Y0 + i * L - 1.5,
                        width: (i + 1) * L + 2,
                        height: L + 2,
                        class: 'finestra-filtro'
                    }),
                    sv('text', { x: 300, y: 60, class: 'tacca sinistra' }, 'quote del prossimo'),
                    ...Array.from(quote).flatMap((v, k) => [
                        sv('text', { x: 306, y: 88 + k * 24, class: 'tacca' }, String(k)),
                        sv('rect', {
                            x: 318,
                            y: 77 + k * 24,
                            width: Math.max(0.5, 90 * v).toFixed(1),
                            height: 14,
                            class: `quota ${k === vero ? 'tre' : k === detto ? 'cinque' : 'spento'}`
                        }),
                        sv(
                            'text',
                            { x: 324 + 90 * v, y: 88 + k * 24, class: 'tacca sinistra' },
                            v > 0.02 ? percento(v, 0) : ''
                        )
                    ])
                ],
                alto: 332,
                bene: noti && detto === vero,
                frase: !noti
                    ? 'Il motivo passa per la prima volta: la rete scommette quasi sempre sul primo simbolo.'
                    : detto === vero
                      ? `La rete ha già visto passare ${S[i]}, e ricorda che dopo veniva ${vero}.`
                      : 'La rete ha già visto questo simbolo, e questa volta sbaglia la continuazione.'
            };
        },
        riparti() {
            ({ lungo, seme, strato } = conf);
            conta();
            cl.scrivi(lungo);
            menu.querySelector('select').value = String(strato);
            P.nuovi(QUANTI, conf.posto);
        },
        stato: () => ({
            lungo,
            strato,
            posto: P.i,
            detto: vince(R.quote[P.i]),
            sguardo: vince(Array.from(R.mappe[strato - 1][P.i])),
            giuste: S.slice(1).filter((s, k) => vince(R.quote[k]) === s).length
        })
    };
}
