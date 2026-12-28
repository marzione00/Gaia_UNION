/** La trasformata di un numero: sedici termini, ognuno con la sua lancetta, oppure quattro qubit, ognuno con la sua. Le due
 * file dicono la stessa cosa. */
import { etichetta } from '../../circuiti.js';
import { faseTermine, lancetta } from '../../quantistica.js';
import { sv } from '../comune.js';
import { frazioneDiGiro, quadrante } from './quadrante.js';

export const titolo = 'Trasformata: sedici lancette, o quattro';
export const predefiniti = { qubit: 4, x: 3, y: 5 };

export function apri(q) {
    const { conf } = q;
    let { x, y } = conf;
    const n = conf.qubit,
        N = 2 ** n,
        scritto = v => `${v}, cioè ${etichetta(n, v)}`,
        cx = q.corsa('numero x nel registro', x, { min: 0, max: N - 1, scritto, al: v => (x = v) }),
        cy = q.corsa('termine y da controllare', y, { min: 0, max: N - 1, scritto, al: v => (y = v) });
    return {
        disegna() {
            const passo = 432 / N,
                accesi = Array.from({ length: n }, (_, j) => n - 1 - j).filter(k => (y >> k) & 1);
            q.conti([
                ['fase del termine y', `${frazioneDiGiro(faseTermine(N, x, y), N)} di giro`],
                [
                    'lancette dei qubit accesi in y',
                    accesi.length ? accesi.map(k => frazioneDiGiro(lancetta(n, x, k), N)).join(' + ') : 'nessuna'
                ],
                ['da un termine al seguente si avanza di', `${frazioneDiGiro(x / N, N)} di giro`]
            ]);
            return {
                figura: [
                    sv('text', { x: 14, y: 20, class: 'tacca sinistra' }, 'una lancetta per ogni termine, da 0 a 15'),
                    ...Array.from({ length: N }, (_, k) => {
                        const c = 14 + (k + 0.5) * passo;
                        return [
                            k === y
                                ? sv('rect', {
                                      x: c - passo / 2,
                                      y: 30,
                                      width: passo,
                                      height: 50,
                                      rx: 4,
                                      class: 'scelto-q'
                                  })
                                : null,
                            quadrante(c, 46, 11, faseTermine(N, x, k), { classe: k === y ? 'due' : 'uno' }),
                            sv('text', { x: c, y: 74, class: `tacca ${k === y ? 'nome-due' : ''}` }, String(k))
                        ];
                    }),
                    sv('text', { x: 14, y: 116, class: 'tacca sinistra' }, 'una lancetta per ogni qubit'),
                    ...Array.from({ length: n }, (_, j) => {
                        const k = n - 1 - j,
                            f = lancetta(n, x, k);
                        return quadrante(62 + 112 * j, 184, 36, f, {
                            classe: (y >> k) & 1 ? 'due' : 'uno',
                            nome: `qubit ${k}`,
                            valore: frazioneDiGiro(f, N)
                        });
                    })
                ],
                alto: 252,
                frase: !x
                    ? 'Con x = 0 nessuna lancetta gira: tutti i termini hanno lo stesso segno.'
                    : accesi.length
                      ? 'La lancetta del termine y è la somma di quelle dei qubit che in y valgono 1.'
                      : 'In y = 0 nessun qubit è acceso, e la fase è zero per ogni x.'
            };
        },
        riparti() {
            ({ x, y } = conf);
            cx.scrivi(x);
            cy.scrivi(y);
        },
        stato: () => ({ x, y, fase: faseTermine(N, x, y) })
    };
}
