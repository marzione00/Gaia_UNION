/** Più studi sulla stessa domanda, ognuno con la sua stima e la sua incertezza, e la stima che li mette insieme. Toccando uno
 * studio lo si esclude. */
import { numero } from '../../calcolo.js';
import { unisci } from '../../statistica.js';
import { casella, sv } from '../comune.js';
import { LARGO, toccato } from '../piano.js';
import { assi, fila, finestraDi, percento, scriviP } from '../punti.js';

export const titolo = 'Combinazione di più studi: media pesata';
export const predefiniti = {
    studi: [
        { nome: 'A', stima: 2.1, errore: 1.2 },
        { nome: 'B', stima: 0.8, errore: 0.6 },
        { nome: 'C', stima: 1.5, errore: 0.9 }
    ],
    neutro: 0,
    grandezza: 'effetto',
    fra: false
};
const Z = 1.959964,
    PASSO = 30;

export function apri(q) {
    const { conf } = q;
    let fuori = new Set(),
        fra = conf.fra;
    q.aggiungi(
        casella('Ammetti che gli studi differiscano davvero', fra, v => {
            fra = v;
            q.mostra();
        })
    );
    const dentro = () => conf.studi.filter((_, i) => !fuori.has(i)),
        insieme = () => unisci(dentro(), { fra });
    return {
        disegna() {
            const U = insieme(),
                n = conf.studi.length,
                P = fila(
                    finestraDi([
                        conf.neutro,
                        ...conf.studi.flatMap(s => [s.stima - Z * s.errore, s.stima + Z * s.errore])
                    ]),
                    8,
                    26 + (n + 1) * PASSO,
                    { sinistra: 132 }
                ),
                peso = new Map(dentro().map((s, i) => [s, U.pesi[i]])),
                contiene = U.intervallo[0] <= conf.neutro && conf.neutro <= U.intervallo[1];
            q.conti([
                [conf.grandezza, numero(U.stima, 3)],
                ['intervallo al 95%', `da ${numero(U.intervallo[0], 3)} a ${numero(U.intervallo[1], 3)}`],
                ['disaccordo fra gli studi', `${numero(U.Q, 2)} con ${U.gradi} gradi`],
                ['p del disaccordo', U.gradi ? scriviP(U.p) : 'uno studio solo'],
                ['studi usati', `${dentro().length} su ${n}`]
            ]);
            const y = 24 + n * PASSO,
                meta = 9;
            return {
                figura: [
                    P.verticale(conf.neutro, 'guida'),
                    ...conf.studi.flatMap((s, i) => {
                        const w = peso.get(s) ?? 0,
                            alto = 20 + i * PASSO,
                            lato = 5 + 15 * Math.sqrt(w),
                            spento = fuori.has(i) ? ' spento' : '';
                        return [
                            sv('text', { x: 6, y: alto + 4, class: 'tacca sinistra' + spento }, s.nome),
                            sv('line', {
                                x1: P.X(s.stima - Z * s.errore),
                                y1: alto,
                                x2: P.X(s.stima + Z * s.errore),
                                y2: alto,
                                class: 'baffo' + spento
                            }),
                            sv('rect', {
                                x: P.X(s.stima) - lato / 2,
                                y: alto - lato / 2,
                                width: lato,
                                height: lato,
                                class: 'studio' + spento
                            })
                        ];
                    }),
                    sv('text', { x: 6, y: y + 4, class: 'tacca sinistra' }, 'insieme'),
                    sv('path', {
                        d: `M${P.X(U.intervallo[0])} ${y}L${P.X(U.stima)} ${y - meta}L${P.X(U.intervallo[1])} ${y}L${P.X(U.stima)} ${y + meta}Z`,
                        class: 'rombo'
                    }),
                    ...assi(P, { quante: 6 })
                ],
                alto: 50 + (n + 1) * PASSO,
                frase: `${contiene ? 'L’intervallo comune comprende il valore neutro' : 'L’intervallo comune lascia fuori il valore neutro'}, ${numero(conf.neutro, 2)}. Lo studio più pesante conta per il ${percento(Math.max(...U.pesi), 0)}.`,
                toccato: {
                    valori(svg, evento) {
                        const [x, alto] = toccato(svg, evento),
                            i = Math.floor((alto - 5) / PASSO);
                        return x >= 0 && x <= LARGO && i >= 0 && i < n ? [i] : null;
                    }
                }
            };
        },
        riparti() {
            fuori = new Set();
        },
        tocca([i]) {
            if (fuori.has(i)) fuori.delete(i);
            else if (dentro().length > 2) fuori.add(i);
        },
        stato: () => ({ usati: dentro().length, fra, ...insieme() })
    };
}
