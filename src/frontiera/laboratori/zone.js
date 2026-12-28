/** Ciò che i laboratori sull'apprendimento hanno in comune (3.14.0): il piano dipinto con le risposte di un classificatore, le
 * nuvole di punti, i dati da scegliere. */
import { anelli, lune, macchie, PETALI, SPECIE } from '../apprendimento.js';
import { sv } from './comune.js';
import { Piano } from './piano.js';
import { finestraDi, pallino, TINTE } from './punti.js';

/** Dipinge il piano a quadretti: `chi([x, y])` dice la classe e, se vuole, quanto è sicura fra 0 e 1. I quadretti uguali e
 * vicini diventano una striscia sola. */
export function dipingi(P, chi, lato = 6) {
    const strisce = [],
        nx = Math.round((P.destra - P.sinistra) / lato),
        ny = Math.round((P.basso - P.alto) / lato),
        [w, h] = [(P.destra - P.sinistra) / nx, (P.basso - P.alto) / ny];
    for (let r = 0; r < ny; r++) {
        let qui = null;
        for (let k = 0; k < nx; k++) {
            const x = P.x0 + ((k + 0.5) / nx) * (P.x1 - P.x0),
                y = P.y1 - ((r + 0.5) / ny) * (P.y1 - P.y0),
                v = chi([x, y]),
                [classe, forza] = Array.isArray(v) ? [v[0], Math.round(v[1] * 8) / 8] : [v, 1];
            if (qui && qui.classe === classe && qui.forza === forza) qui.quanti++;
            else strisce.push((qui = { classe, forza, r, k, quanti: 1 }));
        }
    }
    return strisce.map(s =>
        sv('rect', {
            x: (P.sinistra + s.k * w).toFixed(1),
            y: (P.alto + s.r * h).toFixed(1),
            width: (s.quanti * w).toFixed(1),
            height: h.toFixed(1),
            'fill-opacity': (0.08 + 0.2 * s.forza).toFixed(3),
            class: `zona ${TINTE[s.classe]}`
        })
    );
}
/** I punti con il colore della loro classe; `segna(i)` aggiunge una parola alla classe del disegno. */
export const nuvola = (P, X, y, { r = 4.6, segna = () => '' } = {}) =>
    X.map(([a, b], i) => pallino({ x: P.X(a), y: P.Y(b), r }, `${TINTE[y[i]] ?? 'spento'} ${segna(i)}`));

const unisci = gruppi => ({ X: gruppi.flat(), y: gruppi.flatMap((g, k) => g.map(() => k)) });
/** Le raccolte di punti a due classi: quelle su cui si impara e, se sono inventate, altre mai viste. */
export const RACCOLTE = {
    petali: () => ({
        ...unisci(PETALI),
        nomi: SPECIE,
        assi: ['lunghezza (cm)', 'larghezza (cm)'],
        finestra: [
            [2.8, 7.1],
            [0.85, 2.65]
        ]
    }),
    lune: () => ({
        ...unisci(lune(50, 0.28, 4)),
        nuovi: unisci(lune(500, 0.28, 99)),
        finestra: [
            [-1.7, 2.7],
            [-1.25, 1.75]
        ]
    }),
    anelli: () => ({
        ...unisci(anelli(45, 0.22, 3)),
        nuovi: unisci(anelli(500, 0.22, 98)),
        finestra: [
            [-2.5, 2.5],
            [-2.3, 2.3]
        ]
    }),
    /** Quattro nuvole agli angoli, con le classi alternate come le caselle di una scacchiera. */
    scacchi: () => {
        const quattro = (quanti, seme) => {
            const [a, b, c, d] = macchie(
                [
                    [-1, -1],
                    [1, 1],
                    [-1, 1],
                    [1, -1]
                ].map(centro => ({ centro, larga: [0.38, 0.38], quanti })),
                seme
            );
            return unisci([
                [...a, ...b],
                [...c, ...d]
            ]);
        };
        return {
            ...quattro(22, 3),
            nuovi: quattro(250, 96),
            finestra: [
                [-2.4, 2.4],
                [-2.2, 2.2]
            ]
        };
    },
    macchie: () => {
        const due = [
            { centro: [-0.9, -0.4], larga: [0.8, 0.8] },
            { centro: [0.9, 0.5], larga: [0.8, 0.8] }
        ];
        return {
            ...unisci(
                macchie(
                    due.map(d => ({ ...d, quanti: 45 })),
                    6
                )
            ),
            nuovi: unisci(
                macchie(
                    due.map(d => ({ ...d, quanti: 500 })),
                    97
                )
            ),
            finestra: [
                [-3.5, 3.5],
                [-3, 3]
            ]
        };
    }
};
/** Il piano di una raccolta, con la sua finestra. */
export const pianoDi = (D, misure) =>
    new Piano(
        D.finestra?.[0] ?? finestraDi(D.X.map(p => p[0])),
        D.finestra?.[1] ?? finestraDi(D.X.map(p => p[1])),
        misure
    );
/** Il nome delle classi accanto al loro colore, in una riga. */
export const legenda = (nomi, y = 16, x0 = 54, passo = 130) =>
    nomi.flatMap((nome, k) => [
        pallino({ x: x0 + k * passo, y: y - 4, r: 4.6 }, TINTE[k]),
        sv('text', { x: x0 + 10 + k * passo, y, class: 'tacca sinistra' }, nome)
    ]);
