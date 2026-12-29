/** Una tabella di conteggi: le quote di ogni riga, quelle che si avrebbero se la riga non contasse, e quanto ogni casella
 * contribuisce alla distanza. Con le stesse quote e più dati la distanza cresce. */
import { numero } from '../../calcolo.js';
import { tabella } from '../../statistica.js';
import { scelta, sv } from '../comune.js';
import { percento, scriviP, tabellina, TINTE } from '../punti.js';

export const titolo = 'Test chi quadro su una tabella di conteggi';
export const predefiniti = {
    righe: ['A', 'B'],
    colonne: ['sì', 'no'],
    T: [
        [30, 20],
        [18, 32]
    ],
    mostra: 'visti',
    volte: 1
};

const VOLTE = [0.2, 0.5, 1, 2, 5, 10],
    COSA = [
        ['visti', 'conteggi visti'],
        ['attesi', 'conteggi attesi'],
        ['parti', 'contributi alla distanza']
    ];

export function apri(q) {
    const { conf } = q;
    let { mostra, volte } = conf;
    const tavola = document.createElement('div'),
        c = q.corsa('dati, a parità di quote', volte, {
            min: 0,
            max: VOLTE.length - 1,
            da: k => VOLTE[k],
            a: v => VOLTE.indexOf(v),
            scritto: v => `per ${numero(v, 1)}`,
            al: v => (volte = v)
        }),
        campo = scelta('Nella tabella', COSA, mostra, v => {
            mostra = v;
            q.mostra();
        });
    q.comandi.append(campo);
    q.aggiungi(tavola, 'sotto');
    const conto = () => tabella(conf.T.map(r => r.map(x => x * volte)));
    return {
        disegna() {
            const X = conto(),
                visti = conf.T.map(r => r.map(x => x * volte)),
                celle = { visti, attesi: X.attesi, parti: X.parti }[mostra],
                largo = 300,
                da = 124;
            q.conti([
                ['totale dei dati', numero(X.totale, 0)],
                ['chi quadrato', numero(X.X, 3)],
                ['gradi di libertà', String(X.gradi)],
                ['p', scriviP(X.p)]
            ]);
            tavola.replaceChildren(
                tabellina(
                    ['', ...conf.colonne, 'totale'],
                    [
                        ...celle.map((r, i) => [
                            conf.righe[i],
                            ...r.map(v => numero(v, 2)),
                            mostra === 'parti' ? '' : numero(X.righe[i], 1)
                        ]),
                        ...(mostra === 'parti'
                            ? []
                            : [['totale', ...X.colonne.map(v => numero(v, 1)), numero(X.totale, 1)]])
                    ]
                )
            );
            /** Una barra divisa in proporzione alle quote. */
            const barra = (quote, y, nome, classe) => {
                let x = da;
                return [
                    sv('text', { x: 6, y: y + 20, class: 'tacca sinistra' }, nome),
                    ...quote.flatMap((p, j) => {
                        const w = p * largo,
                            pezzo = [
                                sv('rect', {
                                    x: x.toFixed(1),
                                    y,
                                    width: Math.max(0, w - 1).toFixed(1),
                                    height: 30,
                                    class: `quota ${TINTE[j % 5]} ${classe}`
                                }),
                                w > 38
                                    ? sv(
                                          'text',
                                          { x: (x + w / 2).toFixed(1), y: y + 20, class: 'tacca chiara' },
                                          percento(p, 0)
                                      )
                                    : null
                            ];
                        x += w;
                        return pezzo;
                    })
                ];
            };
            const n = conf.righe.length;
            return {
                figura: [
                    ...conf.colonne.flatMap((nome, j) => [
                        sv('rect', {
                            x: 16 + (j % 3) * 146,
                            y: 8 + Math.floor(j / 3) * 20,
                            width: 11,
                            height: 11,
                            class: `quota ${TINTE[j % 5]}`
                        }),
                        sv(
                            'text',
                            { x: 32 + (j % 3) * 146, y: 18 + Math.floor(j / 3) * 20, class: 'tacca sinistra' },
                            nome
                        )
                    ]),
                    ...conf.righe.flatMap((nome, i) =>
                        barra(
                            visti[i].map(x => x / X.righe[i]),
                            50 + i * 40,
                            nome,
                            ''
                        )
                    ),
                    ...barra(
                        X.colonne.map(x => x / X.totale),
                        62 + n * 40,
                        'tutti insieme',
                        'media-riga'
                    )
                ],
                alto: 104 + n * 40,
                frase: `Se la riga non contasse, tutte le barre somiglierebbero all’ultima. Una distanza di almeno ${numero(X.X, 2)} uscirebbe allora con probabilità ${scriviP(X.p)}.`
            };
        },
        riparti() {
            ({ mostra, volte } = conf);
            c.scrivi(volte);
            campo.querySelector('select').value = mostra;
        },
        stato: () => {
            const { X, gradi, p, totale } = conto();
            return { X, gradi, p, totale, volte };
        }
    };
}
