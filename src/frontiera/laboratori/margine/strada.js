/** Una retta da ruotare e spostare fra due gruppi: la strada si allarga finché tocca i primi punti da una parte e
 * dall'altra. */
import { pesiDi, vettoriDiSupporto } from '../../apprendimento.js';
import { numero } from '../../calcolo.js';
import { pulsante } from '../comune.js';
import { Piano } from '../piano.js';
import { pallino, TINTE } from '../punti.js';

export const titolo = 'Margine massimo fra due gruppi';
export const predefiniti = {
    punti: [
        [
            [1, 1.6],
            [1.6, 3],
            [2.4, 1],
            [2.6, 2.4],
            [0.8, 4],
            [3.4, 1.4]
        ],
        [
            [4.2, 4.8],
            [5, 3.2],
            [5.8, 4.4],
            [3.8, 6],
            [6.4, 2.6],
            [5.4, 5.8]
        ]
    ],
    finestra: [
        [0, 7.4],
        [0, 7]
    ],
    angolo: 100,
    posto: 0
};
const RAD = Math.PI / 180;

export function apri(q) {
    const { conf } = q;
    let { angolo, posto } = conf,
        M,
        X,
        y;
    const prepara = () => {
        X = conf.punti.flat();
        y = conf.punti.flatMap((g, k) => g.map(() => (k ? 1 : -1)));
        M = vettoriDiSupporto(X, y, { C: 1e6, tolleranza: 1e-6 });
    };
    prepara();
    // la retta passa a distanza `posto` dal centro del disegno; il suo versore perpendicolare ha l'angolo meno un retto
    const centro = () => conf.finestra.map(([a, b]) => (a + b) / 2),
        verso = () => [Math.sin(angolo * RAD), -Math.cos(angolo * RAD)],
        distanza = ([a, b]) => (a - centro()[0]) * verso()[0] + (b - centro()[1]) * verso()[1] - posto,
        // la parte larga: quanto manca al primo punto di ogni gruppo; negativa se un punto è dalla parte sbagliata
        libera = () => {
            const d = X.map((x, i) => y[i] * distanza(x)),
                segno = d.reduce((s, v) => s + v, 0) < 0 ? -1 : 1,
                m = d.map(v => v * segno);
            return {
                minima: Math.min(...m),
                toccati: m
                    .map((v, i) => [v, i])
                    .filter(([v]) => v < Math.min(...m) + 0.02)
                    .map(([, i]) => i),
                sbagliati: m.filter(v => v < 0).length
            };
        };
    const ca = q.corsa('direzione, in gradi', angolo, { min: 0, max: 179, al: v => (angolo = v) }),
        cp = q.corsa('spostamento', posto, {
            min: -3,
            max: 3,
            passo: 0.05,
            scritto: v => numero(v, 2),
            al: v => (posto = v)
        });
    q.aggiungi(
        pulsante('Trova la strada più larga', () => {
            const w = pesiDi(X, y, M),
                n = Math.hypot(...w);
            angolo = (((Math.atan2(w[0], -w[1]) / RAD) % 180) + 180) % 180;
            const v = verso(),
                s = Math.sign(v[0] * w[0] + v[1] * w[1]);
            // w·x + b = 0 riscritta come distanza dal centro del disegno
            posto = (-s * (M.b + w[0] * centro()[0] + w[1] * centro()[1])) / n;
            ca.scrivi(angolo);
            cp.scrivi(posto);
            q.mostra();
        })
    );
    return {
        disegna() {
            const P = new Piano(...conf.finestra, { alto: 10, basso: 300 }),
                L = libera(),
                v = verso(),
                retta = d => {
                    const p = centro().map((c, j) => c + (posto + d) * v[j]),
                        t = [v[1], -v[0]];
                    return [
                        [p[0] - 20 * t[0], p[1] - 20 * t[1]],
                        [p[0] + 20 * t[0], p[1] + 20 * t[1]]
                    ];
                },
                larga = Math.max(0, L.minima),
                ottima = larga > M.margine - 0.012;
            q.conti([
                ['larghezza della strada', L.minima > 0 ? numero(2 * larga, 2) : 'nessuna'],
                ['la più larga possibile', numero(2 * M.margine, 2)],
                ['punti dalla parte sbagliata', String(L.sbagliati)]
            ]);
            return {
                figura: [
                    ...P.assi(),
                    ...P.dentro(
                        larga > 0
                            ? P.spezzata([...retta(larga), ...[...retta(-larga)].reverse()], 'strada', { chiusa: true })
                            : null,
                        P.linea(...retta(0), 'migliore')
                    ),
                    ...X.map(([a, b], i) =>
                        pallino(
                            { x: P.X(a), y: P.Y(b), r: 6 },
                            `${TINTE[y[i] > 0 ? 1 : 0]}${larga > 0 && L.toccati.includes(i) ? ' votante' : ''}`
                        )
                    )
                ],
                alto: 322,
                bene: ottima,
                frase: ottima
                    ? `La strada è larga ${numero(2 * larga, 2)} e poggia su ${L.toccati.length} punti: spostare gli altri non la cambierebbe.`
                    : L.sbagliati
                      ? 'Questa retta lascia almeno un punto dalla parte sbagliata: la strada manca.'
                      : `La retta divide i gruppi, con ${numero(larga, 2)} di spazio per lato. Si può fare di meglio.`
            };
        },
        riparti() {
            ({ angolo, posto } = conf);
            prepara();
            ca.scrivi(angolo);
            cp.scrivi(posto);
        },
        stato: () => ({ angolo, posto, larga: 2 * libera().minima, massima: 2 * M.margine })
    };
}
