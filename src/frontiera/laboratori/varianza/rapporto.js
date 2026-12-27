/** La legge F: quali rapporti escono quando i gruppi sono uguali, al variare del numero dei gruppi e dei dati. L'area a
 * destra del rapporto visto è p. */
import { numero } from '../../calcolo.js';
import { effe, quantile } from '../../statistica.js';
import { sv } from '../comune.js';
import { Piano } from '../piano.js';
import { assi, scriviP, sottoLaCurva } from '../punti.js';

export const titolo = 'Varianza: la legge del rapporto F';
export const predefiniti = { gruppi: 3, dati: 5, F: 4.2 };

export function apri(q) {
    const { conf } = q;
    let { gruppi, dati, F } = conf;
    const cg = q.corsa('gruppi', gruppi, { min: 2, max: 10, al: v => (gruppi = v) }),
        cd = q.corsa('dati per gruppo', dati, { min: 2, max: 40, al: v => (dati = v) }),
        cf = q.corsa('rapporto visto', F, {
            min: 0,
            max: 10,
            passo: 0.05,
            scritto: v => numero(v, 2),
            al: v => (F = v)
        }),
        gradi = () => [gruppi - 1, gruppi * (dati - 1)],
        soglia = () => quantile(x => effe.F(x, ...gradi()), 0.95, [0, 10]);
    return {
        disegna() {
            const [g, h] = gradi(),
                s = soglia(),
                f = x => effe.f(x, g, h),
                x1 = Math.max(6, Math.min(12, F * 1.25)),
                P = new Piano([0, x1], [0, 1.05], { alto: 24, basso: 262, sinistra: 16, destra: 444 }),
                p = 1 - effe.F(F, g, h);
            q.conti([
                ['gradi di libertà', `${g} e ${h}`],
                ['soglia al 5%', numero(s, 3)],
                ['p del rapporto visto', scriviP(p)]
            ]);
            return {
                figura: [
                    ...P.dentro(
                        sottoLaCurva(P, f, F, x1, 'area-errore'),
                        P.curva(f, 'curva seconda', { a: 0.004, salto: 3 })
                    ),
                    P.verticale(Math.min(s, x1), 'guida'),
                    s < x1 ? sv('text', { x: P.X(s), y: 16, class: 'tacca' }, '5%') : null,
                    P.verticale(F, 'livella'),
                    ...assi(P)
                ],
                alto: 284,
                bene: F > s,
                frase:
                    F > s
                        ? `${numero(F, 2)} supera la soglia ${numero(s, 2)}: con gruppi uguali un rapporto simile esce meno di una volta su venti.`
                        : `${numero(F, 2)} resta sotto la soglia ${numero(s, 2)}: rapporti simili escono spesso anche con gruppi uguali.`
            };
        },
        riparti() {
            ({ gruppi, dati, F } = conf);
            cg.scrivi(gruppi);
            cd.scrivi(dati);
            cf.scrivi(F);
        },
        stato: () => ({ gradi: gradi(), F, soglia: soglia(), p: 1 - effe.F(F, ...gradi()) })
    };
}
