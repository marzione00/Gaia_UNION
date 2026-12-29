/** Un sentiero lungo un precipizio, imparato camminando e cadendo: due regole quasi uguali finiscono su strade diverse. */
import { numero } from '../../calcolo.js';
import { impara, mondo, segui } from '../../neurali.js';
import { media } from '../../statistica.js';
import { sv } from '../comune.js';
import { Piano } from '../piano.js';
import { assi, percento, quote } from '../punti.js';
import { disegnaMondo } from './valori.js';

export const titolo = 'Q-learning e SARSA lungo un precipizio';
export const predefiniti = { regola: 'migliore', alfa: 0.2, epsilon: 0.1, seme: 1, partite: 0 };
export const PRECIPIZIO = () =>
    mondo(['............', '............', '............', 'P----------+'], {
        passo: -1,
        arrivo: 0,
        pericolo: -99,
        precipizio: true
    });
const [TUTTE, SALTO] = [500, 10];

export function apri(q) {
    const { conf } = q,
        M = PRECIPIZIO();
    let { alfa, epsilon } = conf,
        tutte;
    const gioca = episodi => impara(M, { regola: conf.regola, alfa, epsilon, seme: conf.seme, episodi }),
        conta = () => (tutte = gioca(TUTTE)),
        P = q.passi({ ritmo: 160 });
    conta();
    P.nuovi(TUTTE / SALTO + 1, conf.partite / SALTO);
    const ca = q.corsa('peso di ogni correzione', alfa, {
            min: 0.05,
            max: 1,
            passo: 0.05,
            scritto: v => numero(v, 2),
            al: v => {
                alfa = v;
                conta();
            }
        }),
        ce = q.corsa('mosse a caso', epsilon, {
            min: 0,
            max: 0.5,
            passo: 0.02,
            scritto: v => percento(v, 0),
            al: v => {
                epsilon = v;
                conta();
            }
        });
    const adesso = () => {
        const n = P.i * SALTO,
            { Q } = gioca(n),
            via = segui(M, Q);
        return { n, Q, via, arriva: M.fine(via.at(-1)) };
    };
    const mediaDi = n => (n ? media(tutte.raccolti.slice(Math.max(0, n - 50), n)) : null);
    return {
        disegna() {
            const { n, Q, via, arriva } = adesso(),
                lato = 35,
                F = new Piano([0, TUTTE], [-150, 0], { alto: 194, basso: 300 }),
                liscia = Array.from({ length: TUTTE / SALTO }, (_, k) => [(k + 1) * SALTO, mediaDi((k + 1) * SALTO)]);
            q.conti([
                ['partite giocate', String(n)],
                ['raccolto medio delle ultime 50', n ? numero(mediaDi(n), 1) : '…'],
                ['passi della strada preferita', arriva ? String(via.length - 1) : 'si perde']
            ]);
            const larga = arriva && via.length - 1 > 13;
            return {
                figura: [
                    ...disegnaMondo(M, {
                        lato,
                        via: n ? via : [],
                        colore: s => (n && M.stati.includes(s) ? Math.max(-0.7, Math.max(...Q[s]) / 30) : 0)
                    }),
                    sv('text', { x: 52, y: 182, class: 'tacca sinistra' }, 'raccolto medio, partita dopo partita'),
                    ...quote(F, [-150, -100, -50, 0]),
                    ...assi(F, { segni: [0, 100, 200, 300, 400, 500] }),
                    ...F.dentro(F.spezzata(liscia, 'spezzata due')),
                    F.verticale(n, 'livella')
                ],
                alto: 326,
                bene: arriva,
                frase: !n
                    ? 'Nessuna partita giocata: le strade si equivalgono tutte.'
                    : !arriva
                      ? 'La strada preferita gira ancora in tondo: servono altre partite.'
                      : larga
                        ? `La strada preferita gira al largo dell’orlo, ${via.length - 1} passi.`
                        : 'La strada preferita corre lungo l’orlo: 13 passi, la più breve.'
            };
        },
        riparti() {
            ({ alfa, epsilon } = conf);
            ca.scrivi(alfa);
            ce.scrivi(epsilon);
            conta();
            P.nuovi(TUTTE / SALTO + 1, conf.partite / SALTO);
        },
        stato: () => {
            const { n, via, arriva } = adesso();
            return {
                regola: conf.regola,
                alfa,
                epsilon,
                partite: n,
                strada: arriva ? via.length - 1 : null,
                ultime: mediaDi(TUTTE)
            };
        }
    };
}
