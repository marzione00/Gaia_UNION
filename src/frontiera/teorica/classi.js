/** Spazio, casualità, ampiezze (3.11.0): un gioco fra due che scelgono valori di verità, i testimoni che un numero è
 * composto, la maggioranza di molte prove, i cammini di una moneta e quelli di un qubit. */
import { potenza } from '../discreta/modulare.js';
import { leggiFormula, valuta } from '../discreta/logica.js';

/** L'albero del gioco: `ordine` elenca `['E', 'x']` per chi vuole la formula vera e `['A', 'y']` per chi la vuole falsa.
 * Ogni nodo dice chi sceglie e se da lì vince chi la vuole vera. */
export function gioco(formula, ordine) {
    const f = leggiFormula(formula);
    let foglie = 0;
    const gioca = (k, valori) => {
        if (k === ordine.length) {
            foglie++;
            return { vince: valuta(f, valori), valori };
        }
        const [chi, nome] = ordine[k],
            rami = [true, false].map(v => gioca(k + 1, { ...valori, [nome]: v }));
        return { chi, nome, rami, valori, vince: rami[chi === 'E' ? 'some' : 'every'](r => r.vince) };
    };
    return { radice: gioca(0, {}), foglie, profondita: ordine.length };
}

/** La prova di Miller e Rabin con la base a: vera se a dimostra che n (dispari, maggiore di 2) è composto. */
export function testimone(a, n) {
    let d = n - 1,
        s = 0;
    while (d % 2 === 0) {
        d /= 2;
        s++;
    }
    let x = potenza(a, d, n).valore;
    if (x === 1 || x === n - 1) return false;
    for (let k = 1; k < s; k++) if ((x = (x * x) % n) === n - 1) return false;
    return true;
}
/** Per ogni base da 1 a n−1, se dimostra che n è composto. */
export const testimoni = n => Array.from({ length: n - 1 }, (_, k) => testimone(k + 1, n));
/** Probabilità che la maggioranza di k prove indipendenti sbagli, se ognuna sbaglia con probabilità p; k dispari. */
export function maggioranzaSbaglia(k, p) {
    let s = 0,
        c = 1;
    for (let j = 0; j <= k; j++) {
        if (2 * j > k) s += c * p ** j * (1 - p) ** (k - j);
        c = (c * (k - j)) / (j + 1);
    }
    return s;
}

/** Le mosse di un sistema a due stati. Una moneta ha probabilità di passaggio, un qubit ha ampiezze che possono essere
 * negative: `[a][b]` è il peso del passaggio da a a b. */
const R = Math.SQRT1_2;
export const MOSSE = {
    moneta: {
        lancia: [
            [0.5, 0.5],
            [0.5, 0.5]
        ],
        gira: [
            [0, 1],
            [1, 0]
        ]
    },
    qubit: {
        H: [
            [R, R],
            [R, -R]
        ],
        X: [
            [0, 1],
            [1, 0]
        ],
        Z: [
            [1, 0],
            [0, -1]
        ]
    }
};
/** Tutti i cammini da uno stato attraverso le mosse, ciascuno con il prodotto dei suoi pesi, e la somma per ogni arrivo. */
export function cammini(tipo, mosse, da = 0) {
    let via = [{ stati: [da], peso: 1 }];
    for (const m of mosse) {
        const M = MOSSE[tipo][m];
        via = via.flatMap(c =>
            [0, 1].flatMap(b => {
                const w = M[c.stati.at(-1)][b];
                return w ? [{ stati: [...c.stati, b], peso: c.peso * w }] : [];
            })
        );
    }
    const somme = [0, 1].map(b => via.filter(c => c.stati.at(-1) === b).reduce((s, c) => s + c.peso, 0));
    return { cammini: via, somme, probabilita: somme.map(s => (tipo === 'qubit' ? s * s : s)) };
}
