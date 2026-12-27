/** Una serie in cui ogni valore conserva una parte del precedente. Sotto, quanto la serie somiglia a sé stessa spostata di
 * uno, due, tre passi: la memoria si legge lì. */
import { numero } from '../../calcolo.js';
import { autocorrelazione, genera, media, valgono } from '../../statistica.js';
import { pulsante, sv } from '../comune.js';
import { Piano } from '../piano.js';
import { altezze, assi, finestraDi } from '../punti.js';

export const titolo = 'Serie: quanto ricorda una serie';
export const predefiniti = { memoria: 0.8, n: 120, ritardi: 20 };

export function apri(q) {
    const { conf } = q;
    let { memoria, n } = conf,
        seme = 1;
    const cm = q.corsa('memoria φ', memoria, {
            min: -0.9,
            max: 1,
            passo: 0.05,
            scritto: v => numero(v, 2),
            al: v => (memoria = v)
        }),
        cn = q.corsa('lunghezza', n, { min: 40, max: 400, passo: 20, al: v => (n = v) });
    q.aggiungi(
        pulsante('Un’altra serie', () => {
            seme++;
            q.mostra();
        })
    );
    const serie = () => genera({ memoria, n, seme });
    return {
        disegna() {
            const x = serie(),
                ro = autocorrelazione(x, conf.ritardi),
                bordo = 1.96 / Math.sqrt(n),
                P = new Piano([0, n - 1], finestraDi(x, 0.08), { alto: 10, basso: 136, sinistra: 40, destra: 448 }),
                R = new Piano([-0.6, conf.ritardi + 0.6], [Math.min(-0.45, ...ro), 1.05], {
                    alto: 178,
                    basso: 290,
                    sinistra: 40,
                    destra: 448
                }),
                oltre = ro.slice(1).filter(v => Math.abs(v) > bordo).length,
                vaga = memoria >= 1;
            q.conti([
                ['somiglianza a un passo', numero(ro[1], 3)],
                ['ritardi oltre la fascia', `${oltre} su ${conf.ritardi}`],
                ['media della serie', numero(media(x), 2)],
                ['osservazioni equivalenti', vaga ? 'nessun valore stabile' : numero(valgono(n, memoria), 0)]
            ]);
            return {
                figura: [
                    ...altezze(P, 4),
                    P.spezzata(
                        x.map((v, i) => [i, v]),
                        'corsa'
                    ),
                    ...assi(P, { quante: 6 }),
                    sv('text', { x: 40, y: 172, class: 'tacca sinistra' }, 'autocorrelazione, per ritardo'),
                    R.rettangolo(R.x0, R.x1, -bordo, bordo, 'fascia-credibile'),
                    R.orizzontale(0, 'asse'),
                    ...ro.map((v, k) =>
                        R.linea([k, 0], [k, v], `asticella ${k && Math.abs(v) > bordo ? 'forte' : ''}`)
                    ),
                    ...assi(R, { quante: 7 })
                ],
                alto: 312,
                frase: vaga
                    ? 'Con memoria 1 nulla riporta la serie indietro: vaga, e la sua media dipende da quanto la si osserva.'
                    : Math.abs(memoria) < 0.05
                      ? 'Senza memoria ogni valore ignora il precedente: quasi tutte le asticelle restano nella fascia.'
                      : `Ogni valore conserva ${numero(memoria, 2)} del precedente: ${n} osservazioni valgono, per la media, circa ${numero(valgono(n, memoria), 0)} indipendenti.`
            };
        },
        riparti() {
            ({ memoria, n } = conf);
            seme = 1;
            cm.scrivi(memoria);
            cn.scrivi(n);
        },
        stato: () => ({ memoria, n, uno: autocorrelazione(serie(), 1)[1], valgono: valgono(n, memoria) })
    };
}
