/** Una domanda sola: si sceglie la variabile, si sposta la soglia e si legge quanto disordine toglie. Sotto, il guadagno per
 * ogni soglia possibile. */
import { DISORDINE, guadagno, taglioMigliore } from '../../apprendimento.js';
import { numero } from '../../calcolo.js';
import { somma } from '../../statistica.js';
import { pulsante, scelta, sv } from '../comune.js';
import { Piano } from '../piano.js';
import { assi, nomiAssi, pallino } from '../punti.js';
import { legenda, nuvola, pianoDi, RACCOLTE } from '../zone.js';

export const titolo = 'Scelta di una suddivisione: guadagno';
export const predefiniti = { dati: 'petali', variabile: 0, soglia: 5, misura: 'gini' };
const MISURE = [
    ['gini', 'indice di Gini'],
    ['entropia', 'entropia, in bit'],
    ['errore', 'quota di errori']
];

export function apri(q) {
    const { conf } = q;
    let { variabile, soglia, misura } = conf,
        D = RACCOLTE[conf.dati]();
    const estremi = () => D.finestra[variabile],
        nomi = () => D.assi ?? ['x', 'y'],
        campoV = scelta(
            'Domanda su',
            [
                [0, nomi()[0]],
                [1, nomi()[1]]
            ],
            variabile,
            v => {
                variabile = Number(v);
                soglia = (estremi()[0] + estremi()[1]) / 2;
                cs.scrivi(soglia);
                q.mostra();
            }
        ),
        campoM = scelta('Disordine', MISURE, misura, v => {
            misura = v;
            q.mostra();
        }),
        cs = q.corsa('soglia', soglia, {
            min: 0,
            max: 100,
            da: k => estremi()[0] + (k / 100) * (estremi()[1] - estremi()[0]),
            a: v => (100 * (v - estremi()[0])) / (estremi()[1] - estremi()[0]),
            scritto: v => numero(v, 2),
            al: v => (soglia = v)
        });
    q.comandi.append(campoV, campoM);
    q.aggiungi(
        pulsante('Trova il taglio migliore', () => {
            const T = migliore();
            ({ variabile, soglia } = T);
            campoV.querySelector('select').value = variabile;
            cs.scrivi(soglia);
            q.mostra();
        })
    );
    const migliore = () =>
            taglioMigliore(
                D.X,
                D.y,
                D.X.map((_, i) => i),
                { classi: 2, misura }
            ),
        lati = t =>
            [true, false].map(sotto =>
                [0, 1].map(c => D.X.filter((x, i) => D.y[i] === c && x[variabile] <= t === sotto).length)
            ),
        vale = t => {
            const [a, b] = lati(t);
            return somma(a) && somma(b) ? guadagno(a, b, misura) : 0;
        };
    return {
        disegna() {
            const P = pianoDi(D, { alto: 26, basso: 226 }),
                [a, b] = lati(soglia),
                g = vale(soglia),
                top = migliore(),
                f = DISORDINE[misura],
                G = new Piano(estremi(), [0, top.guadagno * 1.15], { alto: 276, basso: 352 }),
                valori = Array.from({ length: 141 }, (_, k) => {
                    const t = estremi()[0] + (k / 140) * (estremi()[1] - estremi()[0]);
                    return [t, vale(t)];
                }),
                colmo = g > top.guadagno - 1e-9;
            q.conti([
                ['da una parte', `${a[0]} e ${a[1]}`],
                ['dall’altra', `${b[0]} e ${b[1]}`],
                ['disordine prima', numero(f(a.map((v, k) => v + b[k])), 3)],
                ['disordine dopo', numero(f(a.map((v, k) => v + b[k])) - g, 3)],
                ['guadagno', numero(g, 3)]
            ]);
            return {
                figura: [
                    variabile
                        ? P.rettangolo(P.x0, P.x1, P.y0, Math.max(P.y0, soglia), 'meta-scelta')
                        : P.rettangolo(P.x0, Math.max(P.x0, soglia), P.y0, P.y1, 'meta-scelta'),
                    ...P.assi(),
                    ...nuvola(P, D.X, D.y),
                    variabile ? P.orizzontale(soglia, 'livella') : P.verticale(soglia, 'livella'),
                    ...(D.assi ? nomiAssi(P, D.assi) : []),
                    ...legenda(D.nomi ?? ['prima classe', 'seconda classe']),
                    sv(
                        'text',
                        { x: 46, y: 270, class: 'tacca sinistra' },
                        `guadagno di ogni soglia su ${nomi()[variabile]}`
                    ),
                    ...assi(G),
                    ...G.dentro(G.spezzata(valori, 'spezzata tre')),
                    G.verticale(soglia, 'livella'),
                    pallino({ x: G.X(soglia), y: G.Y(g), r: 5 }, 'forte')
                ],
                alto: 376,
                bene: colmo,
                frase: colmo
                    ? `È la domanda migliore fra tutte: guadagno ${numero(g, 3)}.`
                    : `«${nomi()[variabile]}» fino a ${numero(soglia, 2)}? La risposta toglie ${numero(g, 3)} di disordine; il massimo possibile, con una domanda sola, è ${numero(top.guadagno, 3)}.`
            };
        },
        riparti() {
            ({ variabile, soglia, misura } = conf);
            D = RACCOLTE[conf.dati]();
            campoV.querySelector('select').value = variabile;
            campoM.querySelector('select').value = misura;
            cs.scrivi(soglia);
        },
        stato: () => ({ variabile, soglia, misura, guadagno: vale(soglia), migliore: migliore().guadagno })
    };
}
