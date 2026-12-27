/** Due fattori insieme: una spezzata per ogni livello del secondo. Se le spezzate sono parallele gli effetti si sommano; se
 * si incrociano, l'effetto dell'uno dipende dall'altro. Il cursore sposta una casella. */
import { numero } from '../../calcolo.js';
import { dueFattori } from '../../statistica.js';
import { casella, sv } from '../comune.js';
import { Piano } from '../piano.js';
import { altezze, finestraDi, pallino, scriviP, tabellina, TINTE } from '../punti.js';

export const titolo = 'Varianza: due fattori e la loro interazione';
export const predefiniti = {
    righe: ['a1', 'a2'],
    colonne: ['b1', 'b2'],
    fattori: ['primo', 'secondo'],
    C: [
        [
            [5, 6, 7],
            [8, 9, 10]
        ],
        [
            [6, 7, 8],
            [14, 15, 16]
        ]
    ],
    sposta: 0
};

export function apri(q) {
    const { conf } = q;
    let sposta = conf.sposta,
        scambia = false;
    const tavola = document.createElement('div'),
        ampiezza = () => {
            const v = conf.C.flat(2);
            return Math.max(...v) - Math.min(...v);
        },
        c = q.corsa('sposta l’ultima casella', sposta, {
            min: -100,
            max: 100,
            passo: 5,
            da: k => (k / 100) * ampiezza(),
            a: v => (100 * v) / ampiezza(),
            scritto: v => numero(v, 1),
            al: v => (sposta = v)
        });
    q.aggiungi(
        casella('Scambia i due fattori', scambia, v => {
            scambia = v;
            q.mostra();
        })
    );
    q.aggiungi(tavola, 'sotto');
    const dati = () =>
        conf.C.map((r, i) =>
            r.map((v, j) => (i === conf.C.length - 1 && j === r.length - 1 ? v.map(x => x + sposta) : v))
        );
    return {
        disegna() {
            const C = dati(),
                D = dueFattori(C),
                [asse, linee] = scambia ? [conf.righe, conf.colonne] : [conf.colonne, conf.righe],
                cella = (i, j) => (scambia ? [j, i] : [i, j]),
                P = new Piano([-0.4, asse.length - 0.6], finestraDi(C.flat(2), 0.12), {
                    alto: 34,
                    basso: 268,
                    sinistra: 40,
                    destra: 448
                }),
                voci = [
                    [conf.fattori[0], D.A],
                    [conf.fattori[1], D.B],
                    ['interazione', D.AB]
                ];
            q.conti(voci.map(([nome, v]) => [nome, `F ${numero(v.F, 2)}, p ${scriviP(v.p)}`]));
            tavola.replaceChildren(
                tabellina(
                    ['fonte', 'somma dei quadrati', 'gradi', 'media dei quadrati', 'F'],
                    [
                        ...voci.map(([nome, v]) => [
                            nome,
                            numero(v.sq, 2),
                            String(v.gradi),
                            numero(v.mq, 2),
                            numero(v.F, 2)
                        ]),
                        ['resto', numero(D.resto.sq, 2), String(D.resto.gradi), numero(D.resto.mq, 2), '']
                    ]
                )
            );
            return {
                figura: [
                    ...altezze(P),
                    ...asse.map((nome, j) => sv('text', { x: P.X(j), y: 286, class: 'tacca' }, nome)),
                    ...linee.flatMap((nome, i) => {
                        const medie = asse.map((_, j) => {
                            const [a, b] = cella(i, j);
                            return [j, D.celle[a][b]];
                        });
                        return [
                            P.spezzata(medie, `spezzata ${TINTE[i % 5]}`),
                            ...asse.flatMap((_, j) => {
                                const [a, b] = cella(i, j);
                                return C[a][b].map(v =>
                                    pallino(
                                        { x: P.X(j) + (i - (linee.length - 1) / 2) * 12, y: P.Y(v), r: 3 },
                                        `${TINTE[i % 5]} pallido`
                                    )
                                );
                            }),
                            ...medie.map(([x, y]) => pallino({ x: P.X(x), y: P.Y(y), r: 6 }, TINTE[i % 5])),
                            pallino({ x: 50 + i * 136, y: 15, r: 5 }, TINTE[i % 5]),
                            sv('text', { x: 60 + i * 136, y: 19, class: 'tacca sinistra' }, nome)
                        ];
                    })
                ],
                alto: 300,
                frase:
                    D.AB.p < 0.05
                        ? 'Le spezzate hanno andamenti diversi: l’effetto di un fattore dipende dall’altro, e va raccontato casella per casella.'
                        : 'Le spezzate sono quasi parallele: i due effetti si possono raccontare separatamente.'
            };
        },
        riparti() {
            sposta = conf.sposta;
            c.scrivi(sposta);
        },
        stato: () => {
            const { A, B, AB } = dueFattori(dati());
            return { sposta, F: [A.F, B.F, AB.F], p: [A.p, B.p, AB.p] };
        }
    };
}
