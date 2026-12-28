/** Misurare un qubit solo di un registro: le configurazioni si dividono in due mucchi, uno per esito; quello che esce resta,
 * con i suoi rapporti intatti, e l'altro sparisce. */
import { daTesto, etichetta, finale, ketTeX, probabilita } from '../../circuiti.js';
import { misuraUno } from '../../quantistica.js';
import { generatore } from '../../probabilita.js';
import { el, pulsante, scelta, sv } from '../comune.js';
import { percento } from '../punti.js';

export const titolo = 'Misura: un qubit alla volta';
export const predefiniti = { qubit: 2, porte: 'RY(pi/3) 1; H 0', quale: 1, seme: 1 };

export function apri(q) {
    const { conf } = q;
    let quale = conf.quale,
        stato,
        storia,
        caso;
    const prepara = () => {
        stato = finale(daTesto(conf.qubit, conf.porte));
        storia = [];
    };
    const ricomincia = () => {
        caso = generatore(conf.seme);
        quale = Math.min(conf.quale, conf.qubit - 1);
        prepara();
    };
    ricomincia();
    const menu = q.aggiungi(el('div', { class: 'lab-riga' })),
        rifaiMenu = () =>
            menu.replaceChildren(
                scelta(
                    'Qubit da misurare',
                    Array.from({ length: conf.qubit }, (_, k) => conf.qubit - 1 - k).map(k => [k, String(k)]),
                    quale,
                    v => {
                        quale = +v;
                        q.mostra();
                    }
                )
            );
    rifaiMenu();
    q.comandi.append(
        pulsante('Misura', () => {
            const [zero, uno] = misuraUno(stato, quale),
                m = caso() < zero.p ? zero : uno;
            storia.push([quale, m.esito, m.p]);
            stato = m.stato;
            q.mostra();
        }),
        pulsante('Prepara di nuovo lo stato', () => {
            prepara();
            q.mostra();
        })
    );
    return {
        disegna() {
            const n = conf.qubit,
                quote = probabilita(stato),
                rami = misuraUno(stato, quale),
                alta = Math.min(30, 236 / quote.length),
                colonna = (x, p, classe, nome) => [
                    sv('text', { x: x + 4, y: 22, class: `tacca sinistra ${nome[1]}` }, nome[0]),
                    ...p.map((v, i) => {
                        const y = 34 + i * alta;
                        return [
                            sv('rect', { x: x + 40, y: y + 4, width: 78, height: alta - 8, rx: 3, class: 'corsia-q' }),
                            v > 1e-9
                                ? sv('rect', {
                                      x: x + 40,
                                      y: y + 4,
                                      width: 78 * v,
                                      height: alta - 8,
                                      rx: 3,
                                      class: `barra-q ${classe(i)}`
                                  })
                                : null,
                            sv(
                                'text',
                                {
                                    x: x + 36,
                                    y: y + alta / 2 + 4,
                                    class: `tacca destra cifre-q${v > 1e-9 ? '' : ' spente'}`
                                },
                                etichetta(n, i)
                            )
                        ];
                    })
                ],
                tinta = i => ((i >> quale) & 1 ? 'uno' : 'zero'),
                certo = rami.find(r => r.p > 1 - 1e-9);
            q.conti([
                [`probabilità di leggere 0 sul qubit ${quale}`, percento(rami[0].p)],
                [`probabilità di leggere 1 sul qubit ${quale}`, percento(rami[1].p)],
                ['misure già fatte', storia.length ? storia.map(([k, e]) => `${k}: ${e}`).join(', ') : 'nessuna']
            ]);
            return {
                figura: [
                    ...colonna(4, quote, tinta, ['adesso', 'nome-tappa']),
                    ...rami.flatMap((r, k) =>
                        colonna(166 + 148 * k, r.stato ? probabilita(r.stato) : quote.map(() => 0), tinta, [
                            r.stato ? `se esce ${k}` : `${k} è impossibile`,
                            k ? 'nome-due' : 'nome-uno'
                        ])
                    )
                ],
                alto: 48 + quote.length * alta,
                bene: Boolean(certo),
                frase: certo
                    ? `Il qubit ${quale} risponderà ${certo.esito} con certezza: misurarlo ancora non cambia nulla.`
                    : storia.length
                      ? 'Restano le configurazioni d’accordo con gli esiti già usciti, negli stessi rapporti di prima.'
                      : `La misura del qubit ${quale} terrà un mucchio e cancellerà l’altro.`
            };
        },
        scritta: () => `\\ket{\\psi}=${ketTeX(stato, 8)}`,
        riparti() {
            ricomincia();
            rifaiMenu();
        },
        stato: () => ({ quale, storia: storia.length, quote: probabilita(stato) })
    };
}
