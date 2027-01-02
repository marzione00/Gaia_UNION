/** Venti corse dello stesso programma: la frequenza misurata si stringe attorno alla probabilità con la radice delle
 * esecuzioni. */
import { numero } from '../../calcolo.js';
import { corsaDi, quanteEsecuzioni, scartoTipico } from '../../quantistica.js';
import { PER_POTENZE, pulsante, sv } from '../comune.js';
import { Piano } from '../piano.js';
import { assi, percento, quote } from '../punti.js';

export const titolo = 'Frequenze e incertezza statistica';
export const predefiniti = { p: 0.3, colpi: 300, seme: 1 };
const CORSE = 20,
    MASSIMO = 3000;

export function apri(q) {
    const { conf } = q;
    let { p, colpi, seme } = conf,
        corse;
    const estrai = () => (corse = Array.from({ length: CORSE }, (_, k) => corsaDi(p, MASSIMO, 100 * seme + k)));
    estrai();
    const cp = q.corsa('probabilità vera dell’esito', p, {
            min: 0.05,
            max: 0.95,
            passo: 0.05,
            scritto: v => percento(v, 0),
            al: v => {
                p = v;
                estrai();
            }
        }),
        cc = q.corsa('esecuzioni', colpi, {
            min: 1,
            max: Math.log10(MASSIMO),
            passo: 0.02,
            da: x => Math.round(PER_POTENZE.da(x)),
            a: PER_POTENZE.a,
            al: v => (colpi = v)
        });
    q.comandi.append(
        pulsante('Altre venti corse', () => {
            seme++;
            estrai();
            q.mostra();
        })
    );
    return {
        disegna() {
            const s = scartoTipico(p, colpi),
                F = new Piano([1, Math.log10(MASSIMO)], [0, 1], { alto: 34, basso: 250, sinistra: 42, destra: 446 }),
                punti = Array.from({ length: 90 }, (_, k) =>
                    Math.round(10 ** (1 + ((Math.log10(MASSIMO) - 1) * k) / 89))
                ),
                finali = corse.map(c => c[colpi - 1]),
                dentro = finali.filter(f => Math.abs(f - p) <= s).length,
                bordo = segno =>
                    punti.map(n => [Math.log10(n), Math.min(1, Math.max(0, p + segno * scartoTipico(p, n)))]);
            q.conti([
                ['scarto tipico', numero(s, 4)],
                ['corse entro uno scarto', `${dentro} su ${CORSE}`],
                ['esecuzioni per uno scarto di 0,01', String(quanteEsecuzioni(p, 0.01))],
                ['esecuzioni per uno scarto di 0,001', String(quanteEsecuzioni(p, 0.001))]
            ]);
            return {
                figura: [
                    F.spezzata([...bordo(1), ...bordo(-1).reverse()], 'fascia-media', { chiusa: true }),
                    ...quote(F, [0, 0.5, 1], v => percento(v, 0)),
                    ...corse.map(c =>
                        F.spezzata(
                            punti.filter(n => n <= colpi).map(n => [Math.log10(n), c[n - 1]]),
                            'corsa-f'
                        )
                    ),
                    F.orizzontale(p, 'livella'),
                    F.verticale(Math.log10(colpi), 'livella'),
                    ...finali.map(f =>
                        sv('circle', { cx: F.X(Math.log10(colpi)), cy: F.Y(f), r: 3.2, class: 'dato due' })
                    ),
                    ...assi(F, { segni: [1, 2, 3], scrivi: v => numero(10 ** v, 0) }),
                    sv('text', { x: 42, y: 20, class: 'tacca sinistra' }, 'frequenza dell’esito, secondo le esecuzioni')
                ],
                alto: 278,
                frase: `Con ${colpi} esecuzioni la frequenza dista dalla probabilità vera circa ${numero(s, 3)}.`
            };
        },
        riparti() {
            ({ p, colpi, seme } = conf);
            cp.scrivi(p);
            cc.scrivi(colpi);
            estrai();
        },
        stato: () => ({ p, colpi, scarto: scartoTipico(p, colpi) })
    };
}
