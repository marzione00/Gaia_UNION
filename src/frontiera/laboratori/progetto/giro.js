/** Un giro fra le città: il primo tentativo, i miglioramenti uno alla volta, e il confronto con il giro migliore. */
import { alPiuVicino, giroMigliore, lungo, perAlbero, raddrizza } from '../../algoritmi.js';
import { numero } from '../../calcolo.js';
import { scelta, sv } from '../comune.js';
import { LARGO, toccato } from '../piano.js';

export const titolo = 'Commesso viaggiatore: soluzioni approssimate';
export const predefiniti = {
    citta: [
        [50, 50],
        [20, 80],
        [80, 85],
        [15, 25],
        [85, 20],
        [45, 10],
        [60, 70],
        [30, 55],
        [75, 45]
    ],
    metodo: 'vicino',
    passo: 0
};
const METODI = [
    ['vicino', 'sempre alla più vicina'],
    ['albero', 'lungo l’albero minimo']
];

export function apri(q) {
    const { conf } = q;
    let { metodo } = conf,
        citta = conf.citta.map(p => [...p]),
        giri = [],
        migliore = 0;
    const P = q.passi({ ritmo: 1300, nome: 'Incroci sciolti' }),
        campo = scelta('Si parte andando', METODI, metodo, v => {
            metodo = v;
            calcola(0);
            q.mostra();
        });
    q.comandi.append(campo);
    function calcola(passo) {
        giri = raddrizza(metodo === 'vicino' ? alPiuVicino(citta) : perAlbero(citta).giro, citta);
        migliore = lungo(giroMigliore(citta), citta);
        P.nuovi(giri.length, Math.min(passo, giri.length - 1));
    }
    calcola(conf.passo);
    const X = x => 14 + (x / 100) * (LARGO - 28),
        Y = y => 14 + (1 - y / 100) * 272;
    return {
        disegna() {
            const g = giri[P.i],
                prima = giri[P.i - 1],
                l = lungo(g, citta),
                coppie = giro => giro.map((x, k) => [x, giro[(k + 1) % giro.length]].sort((a, b) => a - b).join()),
                nuovi = prima ? coppie(g).filter(c => !coppie(prima).includes(c)) : [],
                ottimo = l < migliore + 1e-6;
            q.conti([
                ['lunghezza del giro', numero(l, 1)],
                ['il giro più corto', numero(migliore, 1)],
                ['in più', `${numero(100 * (l / migliore - 1), 1)}%`]
            ]);
            return {
                figura: [
                    g.map((x, k) => {
                        const y = g[(k + 1) % g.length],
                            [a, b] = [citta[x], citta[y]];
                        return sv('line', {
                            x1: X(a[0]),
                            y1: Y(a[1]),
                            x2: X(b[0]),
                            y2: Y(b[1]),
                            class: `tratto-giro ${nuovi.includes([x, y].sort((p, q) => p - q).join()) ? 'nuovo' : ''}`
                        });
                    }),
                    citta.map(([x, y], k) =>
                        sv('circle', { cx: X(x), cy: Y(y), r: k ? 6 : 9, class: `citta ${k ? '' : 'partenza'}` })
                    )
                ],
                alto: 300,
                bene: ottimo,
                frase: ottimo
                    ? 'Questo è il giro più corto: lo conferma la ricerca su tutti i sottoinsiemi di città.'
                    : P.i === giri.length - 1
                      ? 'Nessuno scambio di due tratti accorcia più il giro, e un giro migliore esiste ancora: ci si è fermati in un minimo locale.'
                      : prima
                        ? 'Due tratti sono stati sostituiti con altri due più corti.'
                        : 'Il primo tentativo. Vai avanti per scambiare due tratti alla volta; tocca il piano per spostare la città più vicina.',
                toccato: {
                    valori(svg, evento) {
                        const [x, y] = toccato(svg, evento);
                        return [((x - 14) / (LARGO - 28)) * 100, (1 - (y - 14) / 272) * 100];
                    }
                }
            };
        },
        riparti() {
            ({ metodo } = conf);
            campo.querySelector('select').value = metodo;
            citta = conf.citta.map(p => [...p]);
            calcola(conf.passo);
        },
        tocca([x, y]) {
            const dentro = v => Math.round(Math.max(0, Math.min(100, v))),
                k = citta.reduce(
                    (m, c, i) =>
                        Math.hypot(c[0] - x, c[1] - y) < Math.hypot(citta[m][0] - x, citta[m][1] - y) ? i : m,
                    0
                );
            citta[k] = [dentro(x), dentro(y)];
            calcola(0);
        },
        stato: () => ({ metodo, passo: P.i, quanti: giri.length, lungo: lungo(giri[P.i], citta), migliore })
    };
}
