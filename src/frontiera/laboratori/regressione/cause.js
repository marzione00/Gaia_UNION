/** Due cause insieme: una quantità e un gruppo. Con la sola quantità la retta mescola i gruppi; aggiungendo il gruppo le
 * rette diventano parallele, e con l'interazione ognuna prende la sua pendenza. */
import { numero } from '../../calcolo.js';
import { adatta } from '../../statistica.js';
import { scelta, sv } from '../comune.js';
import { Piano } from '../piano.js';
import { finestraDi, pallino, scriviP, tabellina, TINTE } from '../punti.js';

export const titolo = 'Due variabili esplicative e interazione';
export const predefiniti = {
    gruppi: [
        {
            nome: 'A',
            coppie: [
                [1, 5],
                [2, 4.6],
                [3, 4.1],
                [4, 3.2]
            ]
        },
        {
            nome: 'B',
            coppie: [
                [5, 8.9],
                [6, 8.2],
                [7, 7.9],
                [8, 7.1]
            ]
        }
    ],
    nomi: ['x', 'y'],
    modello: 'sola',
    zoom: null
};

const MODELLI = [
    ['sola', 'soltanto x'],
    ['parallele', 'x e il gruppo'],
    ['libere', 'x, il gruppo e il loro prodotto']
];

export function apri(q) {
    const { conf } = q;
    let modello = conf.modello;
    const tavola = document.createElement('div'),
        campo = scelta('Modello', MODELLI, modello, v => {
            modello = v;
            q.mostra();
        });
    q.comandi.append(campo);
    q.aggiungi(tavola, 'sotto');
    const righe = () => conf.gruppi.flatMap((g, k) => g.coppie.map(([x, y]) => ({ x, y, k }))),
        colonne = {
            sola: ({ x }) => [1, x],
            parallele: ({ x, k }) => [1, x, k],
            libere: ({ x, k }) => [1, x, k, x * k]
        },
        conto = nome => {
            const R = righe();
            return adatta(
                R.map(colonne[nome]),
                R.map(r => r.y)
            );
        };
    return {
        disegna() {
            const M = conto(modello),
                R = righe(),
                P = new Piano(
                    finestraDi(
                        R.map(r => r.x),
                        0.12
                    ),
                    finestraDi(
                        R.map(r => r.y),
                        0.15
                    )
                ),
                valore = (x, k) => colonne[modello]({ x, k }).reduce((s, v, j) => s + v * M.b[j], 0),
                linea = (k, classe) => P.linea([P.x0, valore(P.x0, k)], [P.x1, valore(P.x1, k)], classe),
                nomi = [
                    'costante',
                    conf.nomi[0],
                    `gruppo «${conf.gruppi[1].nome}»`,
                    `${conf.nomi[0]} nel gruppo «${conf.gruppi[1].nome}»`
                ];
            q.conti([
                [`effetto di ${conf.nomi[0]}`, numero(M.b[1], 3)],
                ['dispersione attorno al modello', numero(M.s, 3)],
                ['R² corretto', numero(M.R2c, 3)]
            ]);
            tavola.replaceChildren(
                tabellina(
                    ['termine', 'coefficiente', 'errore standard', 't', 'p'],
                    M.b.map((b, j) => [
                        nomi[j],
                        numero(b, 3),
                        numero(M.errori[j], 3),
                        numero(M.t[j], 2),
                        scriviP(M.p[j])
                    ]),
                    { qui: j => j === 1 }
                )
            );
            return {
                figura: [
                    ...P.assi(),
                    ...P.dentro(
                        ...(modello === 'sola'
                            ? [linea(0, 'migliore')]
                            : [linea(0, 'retta-gruppo uno'), linea(1, 'retta-gruppo due')])
                    ),
                    ...R.map(({ x, y, k }) => pallino({ x: P.X(x), y: P.Y(y), r: 5 }, TINTE[k])),
                    ...conf.gruppi.flatMap((g, k) => [
                        pallino({ x: 54 + k * 190, y: 21, r: 5 }, TINTE[k]),
                        sv('text', { x: 64 + k * 190, y: 25, class: 'tacca sinistra' }, g.nome)
                    ])
                ],
                frase:
                    modello === 'sola'
                        ? `Ignorando il gruppo, l’effetto di ${conf.nomi[0]} risulta ${numero(M.b[1], 3)}.`
                        : modello === 'parallele'
                          ? `A parità di gruppo, l’effetto di ${conf.nomi[0]} è ${numero(M.b[1], 3)}. Fra i due gruppi c’è una distanza di ${numero(M.b[2], 2)}.`
                          : `Ogni gruppo ha la sua pendenza: ${numero(M.b[1], 3)} e ${numero(M.b[1] + M.b[3], 3)}.`
            };
        },
        riparti() {
            modello = conf.modello;
            campo.querySelector('select').value = modello;
        },
        stato: () => ({ modello, b: conto(modello).b, p: conto(modello).p, R2c: conto(modello).R2c })
    };
}
