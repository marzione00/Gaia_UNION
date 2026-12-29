/** La stessa ricerca in due dimensioni: un asse per le soluzioni, uno per tutto il resto. Ogni passo gira la freccia dello
 * stesso angolo, e fermarsi al momento giusto vuol dire arrivare vicino alla verticale. */
import { numero } from '../../calcolo.js';
import { angoloRicerca, passiGiusti, riuscita } from '../../quantistica.js';
import { freccia, sv } from '../comune.js';
import { Piano } from '../piano.js';
import { assi, pallino, percento, quote } from '../punti.js';

export const titolo = 'Algoritmo di Grover: rotazione nel piano';
export const predefiniti = { qubit: 6, buoni: 1, passi: 2 };
const [CX, CY, R] = [128, 156, 108];

export function apri(q) {
    const { conf } = q;
    let { qubit, buoni, passi } = conf;
    const limiti = () => {
        buoni = Math.min(buoni, 2 ** qubit / 4);
        passi = Math.min(passi, massimo());
    };
    const massimo = () => Math.min(40, 2 * passiGiusti(2 ** qubit, buoni) + 3);
    const cq = q.corsa('casi possibili', qubit, {
            min: 2,
            max: 12,
            scritto: v => String(2 ** v),
            al: v => {
                qubit = v;
                limiti();
                cb.scrivi(buoni);
                cp.scrivi(passi);
            }
        }),
        cb = q.corsa('soluzioni', buoni, {
            min: 1,
            max: 16,
            al: v => {
                buoni = v;
                limiti();
                cp.scrivi(passi);
            }
        }),
        cp = q.corsa('passi', passi, { min: 0, max: 40, al: v => (passi = v) });
    return {
        disegna() {
            const N = 2 ** qubit,
                M = Math.min(buoni, N / 4),
                teta = angoloRicerca(N, M),
                a = k => (2 * k + 1) * teta,
                punta = (t, r = R) => [CX + r * Math.cos(t), CY - r * Math.sin(t)],
                giusti = passiGiusti(N, M),
                p = riuscita(N, M, passi),
                fino = Math.max(4, Math.min(40, 2 * giusti + 3)),
                F = new Piano([0, fino], [0, 1], { alto: 52, basso: 248, sinistra: 292, destra: 444 });
            q.conti([
                ['angolo di partenza', `${numero((teta * 180) / Math.PI, 2)}°`],
                ['ogni passo gira di', `${numero((2 * teta * 180) / Math.PI, 2)}°`],
                ['probabilità di riuscire', percento(p)],
                ['passi consigliati', String(giusti)]
            ]);
            return {
                figura: [
                    sv('circle', { cx: CX, cy: CY, r: R, class: 'cerchio-giro' }),
                    sv('line', { x1: CX - R - 8, y1: CY, x2: CX + R + 8, y2: CY, class: 'asse' }),
                    sv('line', { x1: CX, y1: CY + R + 8, x2: CX, y2: CY - R - 8, class: 'asse' }),
                    sv('text', { x: CX + 8, y: 34, class: 'tacca sinistra nome-due' }, 'soluzioni'),
                    sv('text', { x: CX + R + 8, y: CY + 20, class: 'tacca destra nome-uno' }, 'tutto il resto'),
                    ...Array.from({ length: Math.min(passi, 40) }, (_, k) => {
                        const [x, y] = punta(a(k));
                        return sv('line', { x1: CX, y1: CY, x2: x, y2: y, class: 'giro-q fatto' });
                    }),
                    freccia(CX, CY, ...punta(a(passi)), { classe: 'freccia-q totale' }),
                    sv('text', { x: 444, y: 34, class: 'tacca destra' }, 'riuscita, secondo i passi'),
                    ...quote(F, [0, 0.5, 1], v => percento(v, 0)),
                    F.spezzata(
                        Array.from({ length: fino + 1 }, (_, k) => [k, riuscita(N, M, k)]),
                        'spezzata uno'
                    ),
                    ...assi(F, { segni: [0, giusti] }),
                    passi <= fino ? pallino({ x: F.X(passi), y: F.Y(p), r: 5 }, 'due') : null
                ],
                alto: 284,
                bene: passi === giusti,
                frase:
                    passi === giusti
                        ? 'La freccia è vicina alla verticale: fermarsi qui dà la probabilità più alta.'
                        : passi > giusti
                          ? 'La freccia ha passato la verticale: i passi in più allontanano dalle soluzioni.'
                          : 'La freccia deve ancora salire: ogni passo la gira dello stesso angolo.'
            };
        },
        riparti() {
            ({ qubit, buoni, passi } = conf);
            cq.scrivi(qubit);
            cb.scrivi(buoni);
            cp.scrivi(passi);
        },
        stato: () => ({ qubit, buoni, passi, riuscita: riuscita(2 ** qubit, Math.min(buoni, 2 ** qubit / 4), passi) })
    };
}
