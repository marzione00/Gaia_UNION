/** Dai valori ai posti in fila: sopra i dati sul loro asse, sotto gli stessi dati in ordine, uno per posto. Spostare il più
 * grande cambia la media e lascia fermi i posti. */
import { numero } from '../../calcolo.js';
import { mannWhitney, media, ranghi, STUDENT } from '../../statistica.js';
import { sv } from '../comune.js';
import { assi, fila, finestraDi, pallino, scriviP } from '../punti.js';

export const titolo = 'Test sui ranghi: dai valori ai posti';
export const predefiniti = {
    gruppi: [
        [3.1, 4.2, 5.0, 6.4, 7.7],
        [5.6, 6.9, 8.1, 9.3, 12]
    ],
    nomi: ['A', 'B'],
    estremo: null,
    massimo: 60
};

export function apri(q) {
    const { conf } = q;
    const primo = () => conf.estremo ?? Math.max(...conf.gruppi.flat());
    let estremo = primo();
    const c = q.corsa('dato più grande', estremo, {
            min: 0,
            max: conf.massimo,
            passo: 0.5,
            scritto: v => numero(v, 1),
            al: v => (estremo = v)
        }),
        /** Il più grande dei dati di partenza prende il valore del cursore. */
        dati = () => {
            const m = Math.max(...conf.gruppi.flat());
            let fatto = false;
            return conf.gruppi.map(g => g.map(v => (v === m && !fatto ? ((fatto = true), estremo) : v)));
        };
    return {
        disegna() {
            const G = dati(),
                tutti = G.flat(),
                R = ranghi(tutti),
                [a, b] = G,
                U = mannWhitney(b, a),
                t = STUDENT.gruppi(b, a),
                P = fila(finestraDi(tutti), 24, 78),
                Q = fila([0.4, tutti.length + 0.6], 190, 232),
                gruppo = i => (i < a.length ? 'uno' : 'due'),
                posti = [R.slice(0, a.length), R.slice(a.length)];
            q.conti([
                ['medie', `${numero(media(a), 2)}; ${numero(media(b), 2)}`],
                ['posti medi', `${numero(media(posti[0]), 2)}; ${numero(media(posti[1]), 2)}`],
                [`«${conf.nomi[1]}» supera «${conf.nomi[0]}»`, `${numero(U.U, 1)} volte su ${a.length * b.length}`],
                ['p sui posti', scriviP(U.p)],
                ['p sui valori, con Student', scriviP(t.p)]
            ]);
            return {
                figura: [
                    ...conf.nomi.flatMap((nome, i) => [
                        pallino({ x: 24 + i * 150, y: 12, r: 5 }, i ? 'due' : 'uno'),
                        sv('text', { x: 34 + i * 150, y: 16, class: 'tacca sinistra' }, nome)
                    ]),
                    ...assi(P),
                    ...tutti.map((v, i) =>
                        sv('line', { x1: P.X(v), y1: 104, x2: Q.X(R[i]), y2: 212, class: `filo-posto ${gruppo(i)}` })
                    ),
                    ...tutti.map((v, i) => pallino({ x: P.X(v), y: 66, r: 5.5 }, gruppo(i))),
                    ...tutti.map((_, i) => pallino({ x: Q.X(R[i]), y: 220, r: 5.5 }, gruppo(i))),
                    ...assi(Q, { quante: Math.min(12, tutti.length) }),
                    sv('text', { x: 444, y: 266, class: 'tacca destra' }, 'posto in fila')
                ],
                alto: 276,
                frase: `Sui posti p vale ${scriviP(U.p)}, sui valori ${scriviP(t.p)}. Spostando il dato più grande cambia soltanto il secondo, finché l’ordine resta uguale.`
            };
        },
        riparti() {
            estremo = primo();
            c.scrivi(estremo);
        },
        stato: () => {
            const [a, b] = dati();
            return { estremo, U: mannWhitney(b, a).U, p: mannWhitney(b, a).p, student: STUDENT.gruppi(b, a).p };
        }
    };
}
