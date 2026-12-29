/** La retta stimata con due fasce: dove sta la media vera, e dove cadrà una osservazione nuova. Toccando si aggiunge o si
 * toglie un punto. */
import { numero } from '../../calcolo.js';
import { adatta, colonneDi, fascia } from '../../statistica.js';
import { Piano } from '../piano.js';
import { aggiungiOTogli, banda, finestraDi, nomiAssi, pallino, scriviP } from '../punti.js';

export const titolo = 'Retta di regressione: fasce di incertezza';
export const predefiniti = {
    coppie: [
        [1, 3.1],
        [2, 3.8],
        [3, 5.4],
        [4, 5.2],
        [5, 7.1],
        [6, 7.4]
    ],
    x: null,
    y: null,
    nomi: null,
    guarda: 4
};

export function apri(q) {
    const { conf } = q;
    let coppie = conf.coppie,
        guarda = conf.guarda;
    const finestre = () => [
            conf.x ||
                finestraDi(
                    conf.coppie.map(p => p[0]),
                    0.15
                ),
            conf.y ||
                finestraDi(
                    conf.coppie.map(p => p[1]),
                    0.2
                )
        ],
        c = q.corsa('previsione in x =', guarda, {
            min: 0,
            max: 1,
            passo: 0.01,
            da: k => {
                const [[a, b]] = finestre();
                return a + k * (b - a);
            },
            a: v => {
                const [[a, b]] = finestre();
                return (v - a) / (b - a);
            },
            scritto: v => numero(v, 2),
            al: v => (guarda = v)
        }),
        modello = () =>
            adatta(
                colonneDi(coppie.map(p => p[0])),
                coppie.map(p => p[1])
            );
    return {
        disegna() {
            const M = modello(),
                P = new Piano(...finestre());
            if (!M)
                return {
                    figura: [...P.assi()],
                    frase: 'Con tutti i punti sulla stessa verticale la retta manca.',
                    toccato: P
                };
            const griglia = Array.from({ length: 61 }, (_, k) => P.x0 + ((P.x1 - P.x0) * k) / 60),
                F = griglia.map(x => [x, fascia(M, [1, x])]),
                bordo = (k, segno) => F.map(([x, f]) => [x, f.y + segno * f[k]]),
                qui = fascia(M, [1, guarda]);
            q.conti([
                ['pendenza', `${numero(M.b[1], 3)}, errore ${numero(M.errori[1], 3)}`],
                ['intercetta', `${numero(M.b[0], 3)}, errore ${numero(M.errori[0], 3)}`],
                ['p della pendenza', scriviP(M.p[1])],
                ['dispersione attorno alla retta', numero(M.s, 3)],
                ['R²', numero(M.R2, 3)]
            ]);
            return {
                figura: [
                    ...P.assi(),
                    ...P.dentro(
                        banda(P, bordo('dato', 1), bordo('dato', -1), 'fascia-dato'),
                        banda(P, bordo('media', 1), bordo('media', -1), 'fascia-media'),
                        P.linea([P.x0, F[0][1].y], [P.x1, F.at(-1)[1].y], 'migliore'),
                        P.linea([guarda, qui.y - qui.dato], [guarda, qui.y + qui.dato], 'guida')
                    ),
                    ...coppie.map(([x, y]) => pallino({ x: P.X(x), y: P.Y(y), r: 5 }, 'due')),
                    P.punto(guarda, qui.y, 'punto', 5),
                    ...(conf.nomi ? nomiAssi(P, conf.nomi) : [])
                ],
                frase: `In x = ${numero(guarda, 2)} la media prevista è ${numero(qui.y, 2)}, più o meno ${numero(qui.media, 2)}; un dato nuovo cade entro ${numero(qui.dato, 2)}, con fiducia del 95%.`,
                toccato: P
            };
        },
        riparti() {
            ({ coppie, guarda } = conf);
            c.scrivi(guarda);
        },
        tocca(dove) {
            coppie = aggiungiOTogli(new Piano(...finestre()), coppie, dove, 4);
        },
        stato: () => {
            const M = modello();
            return {
                quante: coppie.length,
                b: M?.b,
                errori: M?.errori,
                p: M?.p,
                guarda,
                qui: M && fascia(M, [1, guarda])
            };
        }
    };
}
