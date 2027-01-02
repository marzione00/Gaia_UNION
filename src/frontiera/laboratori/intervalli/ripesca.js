/** Ripescare dal campione come se fosse la popolazione: ogni nuovo campione dà un valore della statistica, e la loro
 * dispersione dice quanto è incerta. */
import { numero } from '../../calcolo.js';
import {
    deviazione,
    generatore,
    istogramma,
    media,
    mediana,
    quantileDi,
    ricampiona,
    ripesca
} from '../../statistica.js';
import { pulsante, scelta, sv } from '../comune.js';
import { Piano } from '../piano.js';
import { assi, colonne, fila, finestraDi, impila, pallino } from '../punti.js';

export const titolo = 'Ricampionamento: distribuzione di una statistica';
export const predefiniti = { valori: [3, 5, 6, 7, 7, 9, 12, 14, 21, 38], statistica: 'mediana', quante: 1000 };

const STATISTICHE = {
        media,
        mediana,
        deviazione,
        quartile: v => quantileDi(v, 0.75)
    },
    NOMI = [
        ['media', 'la media'],
        ['mediana', 'la mediana'],
        ['deviazione', 'la deviazione standard'],
        ['quartile', 'il terzo quartile']
    ],
    QUANTE = [1, 2, 5, 10, 50, 200, 1000, 4000];

export function apri(q) {
    const { conf } = q;
    let { statistica, quante } = conf,
        seme = 1,
        R = null;
    const cq = q.corsa('campioni ripescati', quante, {
            min: 0,
            max: QUANTE.length - 1,
            da: k => QUANTE[k],
            a: v => QUANTE.indexOf(v),
            scritto: v => numero(v, 0),
            al: v => (quante = v)
        }),
        campo = scelta('Statistica', NOMI, statistica, v => {
            statistica = v;
            q.mostra();
        });
    q.comandi.append(campo);
    q.aggiungi(
        pulsante('Ripesca di nuovo', () => {
            seme++;
            q.mostra();
        })
    );
    return {
        disegna() {
            R = ricampiona(conf.valori, STATISTICHE[statistica], { quante, seme });
            // il primo campione ripescato, per vedere quali dati compaiono più volte
            const uno = ripesca(conf.valori, generatore(seme)),
                volte = conf.valori.map(v => uno.filter(x => x === v).length),
                P = fila(finestraDi(conf.valori), 20, 92),
                [a, b] = finestraDi([...R.valori, R.stima], 0.12),
                diversi = [...new Set(R.valori.map(v => +v.toFixed(6)))].sort((x, y) => x - y),
                largo = Math.max(
                    (b - a) / 45,
                    Math.min(...diversi.slice(1).map((v, i) => v - diversi[i]), (b - a) / 20)
                ),
                I = istogramma(R.valori, largo, R.stima - largo / 2),
                H = new Piano([a, b], [0, Math.max(...I.map(c => c.quanti)) * 1.06], {
                    alto: 146,
                    basso: 276,
                    sinistra: 16,
                    destra: 444
                }),
                molti = quante >= 50;
            q.conti([
                ['valore sul campione', numero(R.stima, 3)],
                ['errore standard stimato', molti ? numero(R.errore, 3) : 'ancora pochi'],
                [
                    'il 95% centrale',
                    molti ? `da ${numero(R.intervallo[0], 3)} a ${numero(R.intervallo[1], 3)}` : 'ancora pochi'
                ]
            ]);
            return {
                figura: [
                    sv(
                        'text',
                        { x: 16, y: 13, class: 'tacca sinistra' },
                        'il campione; più grandi i dati ripescati più volte'
                    ),
                    ...impila(P, conf.valori, { r: 4.5 }).map((p, i) =>
                        pallino({ ...p, r: 3 + 1.8 * Math.min(4, volte[i]) }, volte[i] ? 'due' : 'spento')
                    ),
                    ...assi(P),
                    sv(
                        'text',
                        { x: 16, y: 136, class: 'tacca sinistra' },
                        'i valori della statistica, uno per campione'
                    ),
                    ...colonne(H, I, { scelta: c => !molti || (c.a > R.intervallo[0] && c.da < R.intervallo[1]) }),
                    H.verticale(R.stima, 'livella'),
                    ...assi(H)
                ],
                alto: 298,
                frase: molti
                    ? `Su ${numero(quante, 0)} campioni ripescati, il 95% centrale dei valori va da ${numero(R.intervallo[0], 2)} a ${numero(R.intervallo[1], 2)}.`
                    : 'Aumenta il numero dei campioni: la forma compare dopo qualche decina.'
            };
        },
        riparti() {
            ({ statistica, quante } = conf);
            seme = 1;
            cq.scrivi(quante);
            campo.querySelector('select').value = statistica;
        },
        stato: () => ({ statistica, quante, stima: R.stima, errore: R.errore, intervallo: R.intervallo })
    };
}
