/** Sommare girando lancette: nel registro trasformato ogni qubit porta una fase, e aggiungere b vuol dire girarle tutte di
 * un angolo noto. Nessun riporto. */
import { etichetta } from '../../circuiti.js';
import { sommaConLeFasi } from '../../quantistica.js';
import { sv } from '../comune.js';
import { frazioneDiGiro, quadrante } from './quadrante.js';

export const titolo = 'Addizionatore di Draper: somma con le fasi';
export const predefiniti = { qubit: 4, x: 5, b: 6 };

export function apri(q) {
    const { conf } = q;
    let { x, b } = conf;
    const n = conf.qubit,
        N = 2 ** n,
        opzioni = al => ({ min: 0, max: N - 1, al }),
        cx = q.corsa(
            'numero x nel registro',
            x,
            opzioni(v => (x = v))
        ),
        cb = q.corsa(
            'numero b da aggiungere',
            b,
            opzioni(v => (b = v))
        );
    return {
        disegna() {
            const { prima, giri, dopo, somma } = sommaConLeFasi(n, x, b),
                righe = [
                    [prima, 'uno', 'x trasformato', 64],
                    [giri, 'due', 'di quanto si gira', 164],
                    [dopo, 'tre', 'x + b trasformato', 264]
                ];
            q.conti([
                ['x + b', String(x + b)],
                [`resto dopo ${N}`, `${somma}, cioè ${etichetta(n, somma)}`],
                ['rotazioni, una per qubit', String(n)],
                ['riporti', 'nessuno']
            ]);
            return {
                figura: righe.flatMap(([fasi, classe, nome, cy]) => [
                    sv('text', { x: 14, y: cy - 40, class: 'tacca sinistra' }, nome),
                    ...fasi.map((f, k) =>
                        quadrante(92 + 100 * (n - 1 - k), cy, 25, f, { classe, valore: frazioneDiGiro(f, N) })
                    )
                ]),
                alto: 318,
                frase:
                    x + b < N
                        ? 'Ogni qubit gira per conto suo di un angolo che dipende solo da b. La trasformata inversa legge x + b.'
                        : `La somma supera ${N - 1}: le lancette ricominciano da capo, e si legge il resto, ${somma}.`
            };
        },
        riparti() {
            ({ x, b } = conf);
            cx.scrivi(x);
            cb.scrivi(b);
        },
        stato: () => ({ x, b, somma: sommaConLeFasi(n, x, b).somma })
    };
}
