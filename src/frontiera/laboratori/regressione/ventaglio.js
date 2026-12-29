/** La stessa legge vera, molti campioni: ogni campione dà una retta, e il ventaglio delle rette mostra l'errore standard della
 * pendenza prima ancora di calcolarlo. */
import { numero } from '../../calcolo.js';
import { deviazione, estraiNormale, generatore, media, retta, somma } from '../../statistica.js';
import { pulsante } from '../comune.js';
import { Piano } from '../piano.js';
import { pallino } from '../punti.js';

export const titolo = 'Variabilità della pendenza fra campioni';
export const predefiniti = { intercetta: 2, pendenza: 0.8, rumore: 1.5, n: 10, ampiezza: 1, y: [-2, 14] };

const QUANTE = 400,
    MOSTRATE = 40;

export function apri(q) {
    const { conf } = q;
    let { rumore, n, ampiezza } = conf,
        seme = 1;
    const cn = q.corsa('osservazioni per campione', n, { min: 4, max: 60, al: v => (n = v) }),
        cs = q.corsa('dispersione σ', rumore, {
            min: 0.2,
            max: 4,
            passo: 0.1,
            scritto: v => numero(v, 1),
            al: v => (rumore = v)
        }),
        ca = q.corsa('quanto sono sparse le x', ampiezza, {
            min: 0.2,
            max: 1,
            passo: 0.1,
            scritto: v => `${numero(5 - 5 * v, 1)} … ${numero(5 + 5 * v, 1)}`,
            al: v => (ampiezza = v)
        });
    q.aggiungi(
        pulsante('Altri campioni', () => {
            seme++;
            q.mostra();
        })
    );
    /** Le x sono le stesse in tutti i campioni, a distanze uguali; cambiano soltanto gli scarti. */
    const conto = () => {
        const x = Array.from({ length: n }, (_, k) => 5 + 5 * ampiezza * ((2 * k) / (n - 1) - 1)),
            r = generatore(seme * 31),
            campioni = Array.from({ length: QUANTE }, () =>
                x.map(v => conf.intercetta + conf.pendenza * v + rumore * estraiNormale(r))
            ),
            rette = campioni.map(y => retta(x, y)),
            m = media(x);
        return {
            x,
            y: campioni[0],
            rette,
            prevista: rumore / Math.sqrt(somma(x.map(v => (v - m) ** 2))),
            trovata: deviazione(rette.map(b => b[1]))
        };
    };
    return {
        disegna() {
            const C = conto(),
                P = new Piano([-0.5, 10.5], conf.y),
                linea = ([a, b], classe) => P.linea([P.x0, a + b * P.x0], [P.x1, a + b * P.x1], classe);
            q.conti([
                ['pendenza vera', numero(conf.pendenza, 2)],
                ['media delle pendenze stimate', numero(media(C.rette.map(b => b[1])), 3)],
                ['deviazione delle pendenze stimate', numero(C.trovata, 3)],
                ['errore standard dalla formula', numero(C.prevista, 3)]
            ]);
            return {
                figura: [
                    ...P.assi(),
                    ...P.dentro(
                        ...C.rette.slice(0, MOSTRATE).map(b => linea(b, 'stecca')),
                        linea([conf.intercetta, conf.pendenza], 'migliore')
                    ),
                    ...C.x.map((v, i) =>
                        C.y[i] > P.y0 && C.y[i] < P.y1 ? pallino({ x: P.X(v), y: P.Y(C.y[i]), r: 4 }, 'due') : null
                    )
                ],
                frase: `Quaranta rette, ognuna da un campione diverso. La pendenza oscilla di circa ${numero(C.trovata, 3)}; la formula prevede ${numero(C.prevista, 3)}.`
            };
        },
        riparti() {
            ({ rumore, n, ampiezza } = conf);
            seme = 1;
            cn.scrivi(n);
            cs.scrivi(rumore);
            ca.scrivi(ampiezza);
        },
        stato: () => {
            const { prevista, trovata } = conto();
            return { n, rumore, ampiezza, prevista, trovata };
        }
    };
}
