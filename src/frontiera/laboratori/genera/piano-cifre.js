/** Ogni punto di un piano è una cifra: la rete che disegna ha imparato ad aprire due numeri in sessantaquattro toni, e fra due
 * cifre conosciute ne trova di mai scritte. */
import { IMPARATE } from '../../apprendimento/cifre.js';
import { numero } from '../../calcolo.js';
import { codifica, disegna } from '../../neurali.js';
import { media } from '../../statistica.js';
import { sv } from '../comune.js';
import { foglio, righe } from '../filtri/foglio.js';
import { Piano } from '../piano.js';
import { pallino } from '../punti.js';

export const titolo = 'Generare: una cifra per ogni punto del piano';
export const predefiniti = { x: 0.4, y: 0.9, da: 1, a: 7 };
let posti = null;
/** Dove cadono le trecento cifre imparate, e il centro di ogni cifra. */
export function mappa() {
    if (!posti) {
        const punti = IMPARATE.map(({ cifra, toni }) => ({ cifra, z: codifica(toni.map(t => t / 16)) }));
        posti = {
            punti,
            centri: Array.from({ length: 10 }, (_, c) => {
                const g = punti.filter(p => p.cifra === c);
                return [0, 1].map(j => media(g.map(p => p.z[j])));
            })
        };
    }
    return posti;
}
const F = new Piano([-3.2, 3.2], [-3.2, 3.2], { alto: 12, basso: 252, sinistra: 34, destra: 274 });

export function apri(q) {
    const { conf } = q;
    let { x, y } = conf;
    const forma = { min: -3, max: 3, passo: 0.05, scritto: v => numero(v, 2) },
        cx = q.corsa('primo numero', x, { ...forma, al: v => (x = v) }),
        cy = q.corsa('secondo numero', y, { ...forma, al: v => (y = v) }),
        vicini = () =>
            mappa()
                .punti.map(p => ({ cifra: p.cifra, d: Math.hypot(p.z[0] - x, p.z[1] - y) }))
                .sort((a, b) => a.d - b.d);
    return {
        disegna() {
            const { punti, centri } = mappa(),
                v = vicini(),
                quanti = Array.from({ length: 10 }, (_, c) => v.slice(0, 9).filter(p => p.cifra === c).length),
                capo = quanti.indexOf(Math.max(...quanti)),
                tratto = Array.from({ length: 8 }, (_, k) =>
                    [0, 1].map(j => centri[conf.da][j] + ((centri[conf.a][j] - centri[conf.da][j]) * k) / 7)
                );
            q.conti([
                ['esempio imparato più vicino', String(v[0].cifra)],
                ['distanza da quell’esempio', numero(v[0].d, 2)],
                [`fra i nove più vicini, quanti ${capo}`, String(quanti[capo])]
            ]);
            return {
                figura: [
                    ...F.assi({ nx: 6, ny: 6 }),
                    ...punti.map(p =>
                        sv(
                            'text',
                            {
                                x: F.X(p.z[0]).toFixed(1),
                                y: (F.Y(p.z[1]) + 4).toFixed(1),
                                class: `cifra-mappa t${p.cifra % 5}`
                            },
                            String(p.cifra)
                        )
                    ),
                    F.linea(centri[conf.da], centri[conf.a], 'retta-neurone'),
                    pallino({ x: F.X(x), y: F.Y(y), r: 6 }, 'forte'),
                    sv('text', { x: 292, y: 26, class: 'tacca sinistra' }, 'cifra disegnata qui'),
                    ...foglio(righe(disegna([x, y]), 8), 292, 36, 19),
                    sv(
                        'text',
                        { x: 34, y: 296, class: 'tacca sinistra' },
                        `lungo il tratteggio, dal centro di ${conf.da} al centro di ${conf.a}`
                    ),
                    ...tratto.flatMap((z, k) => foglio(righe(disegna(z), 8), 34 + k * 52, 306, 6))
                ],
                alto: 364,
                toccato: F,
                frase:
                    v[0].d > 0.6
                        ? 'Qui la rete si trova lontano da ogni esempio: disegna lo stesso, e il risultato può essere illeggibile.'
                        : quanti[capo] >= 7
                          ? `Zona della cifra ${capo}: il disegno segue i suoi vicini.`
                          : 'Zona di confine fra cifre diverse: ne esce una via di mezzo.'
            };
        },
        tocca([a, b]) {
            [x, y] = [a, b].map(v => Math.max(-3, Math.min(3, v)));
            cx.scrivi(x);
            cy.scrivi(y);
        },
        riparti() {
            ({ x, y } = conf);
            cx.scrivi(x);
            cy.scrivi(y);
        },
        stato: () => ({ x, y, vicina: vicini()[0].cifra, distanza: vicini()[0].d })
    };
}
