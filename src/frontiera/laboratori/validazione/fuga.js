/** Colonne di numeri a caso ed etichette a caso: scegliendo le colonne migliori prima di dividere i dati, l'esame risulta
 * superato. Rifacendo la scelta dentro ogni giro si torna alla moneta. */
import { guarda } from '../../apprendimento.js';
import { numero } from '../../calcolo.js';
import { media } from '../../statistica.js';
import { PER_POTENZE, pulsante, sv } from '../comune.js';
import { fila, percento, assi } from '../punti.js';

export const titolo = 'Fuga di informazione nella scelta delle colonne';
export const predefiniti = { n: 50, colonne: 1000, tenute: 20, k: 5, volte: 8 };

export function apri(q) {
    const { conf } = q;
    let { colonne, tenute } = conf,
        prove = [];
    const rifai = quante => {
            for (let i = 0; i < quante; i++)
                prove.push(guarda({ n: conf.n, colonne, tenute, k: conf.k, seme: 1 + prove.length }));
        },
        daCapo = () => {
            prove = [];
            rifai(conf.volte);
        };
    daCapo();
    const cc = q.corsa('colonne di numeri a caso', colonne, {
            min: 1,
            max: 3.4,
            passo: 0.1,
            ...PER_POTENZE,
            da: x => Math.round(10 ** x),
            al: v => {
                colonne = v;
                tenute = Math.min(tenute, colonne);
                daCapo();
                ct.scrivi(tenute);
            }
        }),
        ct = q.corsa('colonne scelte', tenute, {
            min: 1,
            max: 50,
            al: v => {
                tenute = Math.min(v, colonne);
                daCapo();
            }
        });
    q.aggiungi(
        pulsante('Rifai otto volte', () => {
            rifai(8);
            q.mostra();
        })
    );
    return {
        disegna() {
            const [furbe, oneste] = ['furba', 'onesta'].map(v => prove.map(p => p[v])),
                P = fila([0.2, 1], 20, 190, { sinistra: 24 }),
                riga = (valori, y, tinta, nome) => [
                    sv('text', { x: 24, y: y - 26, class: `tacca sinistra nome-${tinta}` }, nome),
                    sv('line', { x1: P.sinistra, y1: y, x2: P.destra, y2: y, class: 'fine' }),
                    sv('line', { x1: P.X(0.5), y1: y - 18, x2: P.X(0.5), y2: y + 18, class: 'livella' }),
                    ...valori.map((v, i) =>
                        sv('circle', {
                            cx: P.X(v).toFixed(1),
                            cy: y - 6 + (i % 4) * 4,
                            r: 4,
                            class: `dato pallido ${tinta}`
                        })
                    ),
                    sv('line', {
                        x1: P.X(media(valori)),
                        y1: y - 16,
                        x2: P.X(media(valori)),
                        y2: y + 16,
                        class: `media-${tinta}`
                    })
                ];
            q.conti([
                ['scelta prima di dividere', percento(media(furbe))],
                ['scelta dentro ogni giro', percento(media(oneste))],
                ['valore vero di ogni regola', percento(0.5, 0)],
                ['esperimenti', String(prove.length)]
            ]);
            return {
                figura: [
                    ...riga(furbe, 64, 'due', 'colonne scelte una volta, su tutti i dati'),
                    ...riga(oneste, 146, 'uno', 'colonne scelte di nuovo, senza la parte esclusa'),
                    ...assi(P, { segni: [0.2, 0.4, 0.5, 0.6, 0.8, 1], scrivi: v => percento(v, 0) })
                ],
                alto: 214,
                frase: `Etichette tirate a sorte: nessuna regola può indovinare più di metà delle volte. Scegliendo prima dell’esame le colonne migliori, ${tenute} su ${numero(colonne, 0)}, il risultato apparente è ${percento(media(furbe), 0)}.`
            };
        },
        riparti() {
            ({ colonne, tenute } = conf);
            cc.scrivi(colonne);
            ct.scrivi(tenute);
            daCapo();
        },
        stato: () => ({
            colonne,
            tenute,
            furba: media(prove.map(p => p.furba)),
            onesta: media(prove.map(p => p.onesta)),
            prove: prove.length
        })
    };
}
