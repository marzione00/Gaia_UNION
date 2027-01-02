/** La stessa cifra, spostata di uno o due quadretti, davanti a due reti che hanno visto solo cifre al centro: una con uno
 * strato denso, l'altra con i filtri. */
import { morbide } from '../../apprendimento.js';
import { NUOVE } from '../../apprendimento/cifre.js';
import { guardaFoglio, posa, reteDelFoglio, uscite, vince } from '../../neurali.js';
import { sv } from '../comune.js';
import { percento } from '../punti.js';
import { cifra, foglio } from './foglio.js';

export const titolo = 'Strato denso e filtri davanti a uno spostamento';
export const predefiniti = { quale: 0, dx: 0, dy: 0 };
/** Quante delle duecento cifre nuove riconosce ogni rete, per ogni spostamento da −2 a 2: riga dy, colonna dx. */
export const GIUSTE = {
    densa: [
        [15, 7, 16, 21, 21],
        [22, 39, 100, 47, 26],
        [24, 90, 191, 70, 20],
        [17, 54, 75, 16, 8],
        [25, 31, 20, 8, 9]
    ],
    filtri: [
        [161, 161, 162, 162, 166],
        [191, 190, 190, 189, 189],
        [189, 190, 189, 189, 190],
        [187, 189, 188, 188, 189],
        [188, 190, 190, 190, 190]
    ]
};

export function apri(q) {
    const { conf } = q;
    let { quale, dx, dy } = conf;
    const cq = q.corsa('campione numero', quale, {
            min: 0,
            max: NUOVE.length - 1,
            scritto: v => String(v + 1),
            al: v => (quale = v)
        }),
        cx = q.corsa('spostata a destra di', dx, { min: -2, max: 2, al: v => (dx = v) }),
        cy = q.corsa('spostata in basso di', dy, { min: -2, max: 2, al: v => (dy = v) });
    const risposte = () => {
        const F = posa(cifra(quale), dx, dy);
        return {
            F,
            densa: morbide(Array.from(uscite(reteDelFoglio(), F.flat()))),
            filtri: morbide(guardaFoglio(F).punteggi)
        };
    };
    const barre = (p, x, vera, nome) => [
        sv('text', { x: x + 14, y: 24, class: 'tacca sinistra' }, nome),
        ...p.flatMap((v, c) => [
            sv('text', { x: x + 6, y: 46 + c * 17, class: 'tacca destra' }, String(c)),
            sv('rect', {
                x: x + 14,
                y: 36 + c * 17,
                width: Math.max(0.5, 80 * v).toFixed(1),
                height: 12,
                class: `quota ${c === vera ? 'tre' : c === vince(p) ? 'cinque' : 'spento'}`
            })
        ])
    ];
    return {
        disegna() {
            const { F, densa, filtri } = risposte(),
                vera = NUOVE[quale].cifra,
                [a, b] = [vince(densa), vince(filtri)],
                quota = rete => percento(GIUSTE[rete][dy + 2][dx + 2] / NUOVE.length);
            q.conti([
                ['rete densa, su questa cifra', `${a}, sicurezza ${percento(densa[a], 0)}`],
                ['rete a filtri, su questa cifra', `${b}, sicurezza ${percento(filtri[b], 0)}`],
                ['rete densa, su 200 cifre spostate così', quota('densa')],
                ['rete a filtri, su 200 cifre spostate così', quota('filtri')]
            ]);
            return {
                figura: [
                    ...foglio(F, 20, 34, 15),
                    sv('rect', { x: 20 + 30, y: 34 + 30, width: 120, height: 120, class: 'posto-visto' }),
                    ...barre(densa, 232, vera, 'rete densa'),
                    ...barre(filtri, 350, vera, 'rete a filtri')
                ],
                alto: 226,
                bene: a === vera && b === vera,
                frase:
                    dx || dy
                        ? a === vera
                            ? 'Questa cifra spostata resta leggibile per tutte e due. Le percentuali dicono quanto è raro.'
                            : b === vera
                              ? 'La rete densa cerca l’inchiostro nei posti in cui lo ha visto. I filtri lo cercano ovunque.'
                              : 'Con questo spostamento sbagliano tutte e due.'
                        : 'Al centro, dove hanno imparato, le due reti si equivalgono.'
            };
        },
        riparti() {
            ({ quale, dx, dy } = conf);
            cq.scrivi(quale);
            cx.scrivi(dx);
            cy.scrivi(dy);
        },
        stato: () => {
            const { densa, filtri } = risposte();
            return { quale, dx, dy, vera: NUOVE[quale].cifra, densa: vince(densa), filtri: vince(filtri) };
        }
    };
}
