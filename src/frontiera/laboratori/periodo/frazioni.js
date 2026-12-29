/** Dalla lettura al periodo: y/Q è vicino a una frazione con denominatore r, e le frazioni continue la ritrovano. */
import { generatore } from '../../probabilita.js';
import { candidatoDa, daPeriodo, lettura } from '../../quantistica.js';
import { numero } from '../../calcolo.js';
import { el, pulsante, sv } from '../comune.js';
import { Piano } from '../piano.js';
import { assi, pallino, tabellina } from '../punti.js';
import { aDieci } from './misure.js';

export const titolo = 'Frazioni continue: dalla lettura al periodo';
export const predefiniti = { n: 21, base: 2, qubit: 9, lettura: 427, seme: 1 };

export function apri(q) {
    const { conf } = q;
    let { lettura: y, seme } = conf;
    const Q = 2 ** conf.qubit,
        cy = q.corsa('lettura y', y, { min: 0, max: Q - 1, al: v => (y = v) }),
        tavola = el('div', {});
    q.comandi.append(
        pulsante('Una lettura a sorte', () => {
            y = lettura(Q, daPeriodo(conf.n, conf.base).r, generatore(++seme));
            cy.scrivi(y);
            q.mostra();
        })
    );
    q.aggiungi(tavola, 'sotto');
    return {
        disegna() {
            const { n, base } = conf,
                { r } = daPeriodo(n, base),
                C = candidatoDa(y, Q, n, base),
                // il denominatore 1 compare con le letture vicine a 0 e a Q, e va bene per qualunque periodo
                trovato = C.q > 1 ? C.multiplo : null,
                scelta = C.righe.indexOf(C.scelta),
                F = new Piano([0, 1], [0, 1], { alto: 40, basso: 92, sinistra: 24, destra: 436 });
            q.conti([
                ['y diviso Q', `${y}/${Q}, cioè ${numero(y / Q, 4)}`],
                ['frazione scelta', `${C.scelta.p}/${C.q}`],
                [`${base} elevato a ${C.q}, resto diviso ${n}`, String(C.vero ? 1 : 'diverso da 1')],
                ['periodo trovato', trovato ? String(trovato) : 'non ancora']
            ]);
            tavola.replaceChildren(
                tabellina(
                    ['riga', 'parte intera', 'frazione', 'distanza da y/Q'],
                    C.righe
                        .slice(0, 8)
                        .map(({ c, p, q: d }, k) => [
                            String(k),
                            String(c),
                            `${p}/${d}`,
                            Math.abs(p / d - y / Q) < 1e-12 ? '0' : aDieci(Math.log10(Math.abs(p / d - y / Q)), 1)
                        ]),
                    { qui: k => k === scelta }
                )
            );
            return {
                figura: [
                    sv(
                        'text',
                        { x: 14, y: 20, class: 'tacca sinistra' },
                        'le frazioni con il denominatore giusto, e la lettura'
                    ),
                    ...Array.from({ length: r + 1 }, (_, j) => [
                        F.verticale(j / r, 'limite-q vera'),
                        sv('text', { x: F.X(j / r), y: 36, class: 'tacca' }, j % r ? `${j}/${r}` : String(j / r))
                    ]).flat(),
                    ...assi(F, { segni: [] }),
                    pallino({ x: F.X(y / Q), y: F.Y(0.35), r: 6 }, 'due'),
                    sv('text', { x: F.X(y / Q), y: 112, class: 'tacca nome-due' }, 'y/Q')
                ],
                alto: 124,
                bene: Boolean(trovato),
                frase:
                    C.q === 1
                        ? 'Il denominatore 1 non dice nulla sul periodo: la lettura è accanto a 0, e si ripete.'
                        : C.vero
                          ? `La frazione ${C.scelta.p}/${C.q} dà il periodo: ${C.q}.`
                          : trovato
                            ? `Il denominatore ${C.q} è solo un divisore del periodo: provando i suoi multipli si arriva a ${trovato}.`
                            : 'Da questa lettura il periodo non esce: è lontana dalle frazioni giuste, e si ripete.'
            };
        },
        riparti() {
            ({ lettura: y, seme } = conf);
            cy.scrivi(y);
        },
        stato: () => ({ y, candidato: candidatoDa(y, Q, conf.n, conf.base).multiplo })
    };
}
