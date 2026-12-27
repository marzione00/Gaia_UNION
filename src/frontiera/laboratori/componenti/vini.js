/** Tredici misure chimiche di centosettantotto vini: quante direzioni contano, che cosa pesa in ciascuna, che cosa cambia se
 * ogni misura parla nella propria unità. */
import { componenti, dalCaso } from '../../apprendimento.js';
import { MISURE, VINI, VITIGNI, VITIGNO } from '../../apprendimento/vini.js';
import { numero } from '../../calcolo.js';
import { somma } from '../../statistica.js';
import { casella, sv } from '../comune.js';
import { Piano } from '../piano.js';
import { assi, finestraDi, pallino, percento, TINTE } from '../punti.js';
import { legenda } from '../zone.js';

export const titolo = 'Componenti principali: quante tenerne';
export const predefiniti = { tenute: 2, asse: 1, pari: true };

const pronti = new Map(),
    modello = pari => pronti.get(pari) ?? pronti.set(pari, componenti(VINI, { pari })).get(pari);
let soglie = null;

export function apri(q) {
    const { conf } = q;
    let { tenute, asse, pari } = conf;
    soglie ??= dalCaso(VINI, { volte: 40, seme: 1 });
    q.corsa('componenti tenute', tenute, { min: 1, max: MISURE.length, al: v => (tenute = v) });
    q.corsa('pesi della componente', asse, { min: 1, max: 4, al: v => (asse = v) });
    q.aggiungi(
        casella('Ogni misura divisa per la sua deviazione', pari, v => {
            pari = v;
            q.mostra();
        })
    );
    const oltre = () => {
        const v = modello(true).valori;
        return { uno: v.filter(x => x > 1).length, caso: v.findIndex((x, k) => x <= soglie[k]) };
    };
    return {
        disegna() {
            const M = modello(pari),
                quota = k => somma(M.quote.slice(0, k)),
                S = M.punteggi,
                P = new Piano(finestraDi(S.map(s => s[0])), finestraDi(S.map(s => s[1])), {
                    alto: 30,
                    basso: 214,
                    sinistra: 12,
                    destra: 236
                }),
                forte = M.valori[0],
                B = new Piano([0.4, 13.6], [0, forte * 1.05], { alto: 30, basso: 214, sinistra: 272, destra: 452 }),
                pesi = M.assi[asse - 1],
                O = oltre();
            q.conti([
                [`varianza tenuta con ${tenute}`, percento(quota(tenute))],
                ['la prima e la seconda', `${percento(M.quote[0])} e ${percento(M.quote[1])}`],
                ['più lunghe di una misura sola', pari ? String(O.uno) : 'serve la scala comune'],
                ['più lunghe di quelle nate dal caso', pari ? String(O.caso) : 'serve la scala comune']
            ]);
            return {
                figura: [
                    ...legenda(VITIGNI, 16, 14, 84),
                    ...S.map((s, i) => pallino({ x: P.X(s[0]), y: P.Y(s[1]), r: 3.4 }, TINTE[VITIGNO[i]])),
                    sv('text', { x: 236, y: 232, class: 'tacca destra' }, 'prima componente'),
                    sv('text', { x: 272, y: 16, class: 'tacca sinistra' }, 'varianza di ogni componente'),
                    ...assi(B, { segni: [1, 3, 5, 7, 9, 11, 13] }),
                    ...M.valori.map((v, k) =>
                        sv('rect', {
                            x: B.X(k + 0.62).toFixed(1),
                            y: Math.min(B.Y(v), B.basso - 0.8).toFixed(1),
                            width: (B.X(1.76) - B.X(1)).toFixed(1),
                            height: Math.max(0.8, B.basso - B.Y(v)).toFixed(1),
                            class: `quota ${k < tenute ? 'tre' : 'spento'}`
                        })
                    ),
                    pari
                        ? B.spezzata(
                              soglie.map((v, k) => [k + 1, v]),
                              'spezzata due'
                          )
                        : null,
                    sv('text', { x: 12, y: 258, class: 'tacca sinistra' }, `pesi della componente ${asse}`),
                    sv('line', { x1: 318, y1: 266, x2: 318, y2: 266 + 13 * 15, class: 'asse' }),
                    ...pesi.flatMap((w, j) => [
                        sv('text', { x: 178, y: 277 + j * 15, class: 'tacca destra' }, MISURE[j]),
                        sv('rect', {
                            x: (318 + Math.min(0, w) * 128).toFixed(1),
                            y: 268 + j * 15,
                            width: Math.max(0.6, Math.abs(w) * 128).toFixed(1),
                            height: 11,
                            class: `quota ${w < 0 ? 'cinque' : 'uno'}`
                        })
                    ])
                ],
                alto: 470,
                bene: pari && tenute === O.caso,
                frase: !pari
                    ? `Senza scala comune la prolina, misurata a centinaia, si prende da sola ${percento(M.quote[0])} della varianza: le altre dodici misure spariscono.`
                    : tenute === O.caso
                      ? `Tre componenti superano la riga di ciò che nasce dal caso: insieme tengono ${percento(quota(tenute))} della varianza.`
                      : `Con ${tenute} ${tenute === 1 ? 'componente' : 'componenti'} si tiene ${percento(quota(tenute))} della varianza. La riga dice quanto sarebbero lunghe con misure senza legami.`
            };
        },
        stato: () => ({ tenute, pari, ...oltre(), quote: modello(pari).quote, pesi: modello(pari).assi[asse - 1] })
    };
}
