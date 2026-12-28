/** Il circuito della trasformata, una porta alla volta: ogni H mette un qubit sull'equatore, ogni rotazione controllata
 * corregge la sua lancetta. Gli angoli più piccoli si possono tagliare. */
import { etichetta, probabilita } from '../../circuiti.js';
import { direzione, erroreTaglio, passiFourier, porteFourier } from '../../quantistica.js';
import { numero } from '../../calcolo.js';
import { sv } from '../comune.js';
import { altezzaSchema, schema } from '../registro/schema.js';
import { frazioneDiGiro, quadrante } from './quadrante.js';

export const titolo = 'Trasformata: il circuito, una porta alla volta';
export const predefiniti = { qubit: 4, x: 11, taglio: 4, passo: 0 };

export function apri(q) {
    const { conf } = q;
    let { x, taglio } = conf,
        C,
        via;
    const P = q.passi({ nome: 'Porte eseguite', ritmo: 1100 }),
        rifai = passo => {
            ({ C, via } = passiFourier(conf.qubit, x, { taglio }));
            P.nuovi(via.length, Math.min(passo, via.length - 1));
        },
        cx = q.corsa('numero x nel registro', x, {
            min: 0,
            max: 2 ** conf.qubit - 1,
            scritto: v => `${v}, cioè ${etichetta(conf.qubit, v)}`,
            al: v => {
                x = v;
                rifai(P.i);
            }
        }),
        ct = q.corsa('controlli tenuti, a distanza minore di', taglio, {
            min: 1,
            max: conf.qubit,
            al: v => {
                taglio = v;
                rifai(0);
            }
        });
    rifai(conf.passo);
    return {
        disegna() {
            const n = conf.qubit,
                s = via[P.i],
                alto = altezzaSchema(n, 56),
                g = C.porte[P.i - 1],
                conto = porteFourier(n, taglio);
            q.conti([
                ['porte H', String(conto.h)],
                ['rotazioni controllate', String(conto.giri)],
                ['scambi alla fine', String(conto.scambi)],
                ['errore del taglio, al più', numero(erroreTaglio(n, taglio), 3)]
            ]);
            return {
                figura: [
                    schema(C, {
                        a: 350,
                        passo: 56,
                        ket: false,
                        stretto: 40,
                        alto: 32,
                        classe: k => (k === P.i - 1 ? 'qui' : k >= P.i ? 'dopo' : '')
                    }),
                    ...Array.from({ length: n }, (_, k) => {
                        const cy = 32 + (n - 1 - k) * 56,
                            f = direzione(s, k),
                            p = probabilita(s).reduce((t, v, i) => t + ((i >> k) & 1 ? v : 0), 0);
                        return [
                            quadrante(380, cy, 20, f ?? 0, {
                                vuoto: f === null,
                                classe: g?.su.includes(k) ? 'due' : 'uno'
                            }),
                            sv(
                                'text',
                                {
                                    x: f === null ? 380 : 452,
                                    y: cy + 5,
                                    class: `tacca cifre-q ${f === null ? '' : 'destra'}`
                                },
                                f === null ? String(Math.round(p)) : frazioneDiGiro(f, 2 ** n)
                            )
                        ];
                    })
                ],
                alto: alto + 8,
                bene: P.i === C.porte.length && taglio === n,
                frase: !P.i
                    ? 'Il registro contiene un numero: ogni qubit vale 0 o 1, e nessuna lancetta gira.'
                    : g.p === 'H'
                      ? `Una H porta il qubit ${g.su[0]} sull’equatore: la sua lancetta segna 0 o mezzo giro.`
                      : g.p === 'P'
                        ? (x >> g.con[0]) & 1
                            ? `Il qubit ${g.con[0]} vale 1, e aggiunge ${frazioneDiGiro(g.a / (2 * Math.PI), 2 ** n)} di giro al qubit ${g.su[0]}.`
                            : `Il qubit ${g.con[0]} vale 0: la lancetta del qubit ${g.su[0]} resta dov’è.`
                        : 'Le lancette erano nell’ordine opposto: gli scambi le mettono a posto.'
            };
        },
        riparti() {
            ({ x, taglio } = conf);
            cx.scrivi(x);
            ct.scrivi(taglio);
            rifai(conf.passo);
        },
        stato: () => ({ x, taglio, passo: P.i, porte: C.porte.length })
    };
}
