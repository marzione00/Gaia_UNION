/** Le potenze di un numero modulo n, una dopo l'altra: saltano senza un ordine visibile, poi ricominciano da capo. */
import { mcd, ordine, potenza } from '../../discreta.js';
import { Piano } from '../piano.js';

export const titolo = 'Le potenze su un orologio';
export const predefiniti = { a: 5, n: 23 };

export function apri(q) {
    const { conf } = q;
    let { a, n } = conf;
    const corsaN = q.corsa('ore sul quadrante', n, { min: 3, max: 97, al: v => (n = v) }),
        corsaA = q.corsa('base', a, { min: 2, max: 60, al: v => (a = v) });

    function disegna() {
        const valori = Array.from({ length: n }, (_, k) => potenza(a, k, n).valore),
            giro = ordine(a, n),
            P = new Piano([-0.02 * n, n - 0.5], [-0.03 * n, n * 1.02]);
        q.conti([
            ['prime potenze', valori.slice(0, 10).join(', ')],
            ['tornano a 1 dopo', giro ? `${giro} passi` : 'mai'],
            ['valori toccati', `${new Set(valori).size} su ${n - 1}`]
        ]);
        const tutte = giro === n - 1;
        return {
            figura: [
                P.assi(),
                P.dentro(
                    P.spezzata(
                        valori.map((v, k) => [k, v]),
                        'maglia'
                    ),
                    giro && giro < n && P.verticale(giro, 'soglia'),
                    ...valori.map((v, k) =>
                        P.punto(k, v, giro && k >= giro ? 'punto' : 'punto forte', n > 50 ? 3 : 4.5)
                    )
                )
            ],
            bene: tutte,
            frase: tutte
                ? `Le potenze di ${a} passano per tutti i numeri da 1 a ${n - 1}: ${a} è un generatore.`
                : giro
                  ? `Dopo ${giro} passi si ricomincia da 1: le potenze di ${a} toccano soltanto una parte dei numeri.`
                  : `${a} e ${n} hanno un divisore comune, ${mcd(a, n)}: le potenze non tornano mai a 1.`
        };
    }
    return {
        disegna,
        riparti() {
            ({ a, n } = conf);
            corsaN.scrivi(n);
            corsaA.scrivi(a);
        },
        scritta: () => `k\\mapsto ${a}^k\\pmod{${n}}`,
        stato: () => ({ a, n, ordine: ordine(a, n) })
    };
}
