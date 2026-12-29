/** Una ricorrenza T(n) = a·T(n/b) + n^p vista un livello alla volta: quanti pezzi, quanto grandi, quanto lavoro. */
import { alberoRicorrenza, principale } from '../../algoritmi.js';
import { numero } from '../../calcolo.js';
import { sv } from '../comune.js';
import { LARGO } from '../piano.js';

export const titolo = 'Ricorrenze: lavoro per livello';
export const predefiniti = { a: 2, b: 2, p: 1, n: 64 };
const RISPOSTE = {
    pari: 'Ogni livello costa uguale: il totale è il lavoro di un livello per il numero dei livelli.',
    foglie: 'Il lavoro cresce scendendo: vincono le foglie, e contano quante sono.',
    radice: 'Il lavoro cala scendendo: vince la radice, e il resto aggiunge al più un fattore fisso.'
};

export function apri(q) {
    const { conf } = q;
    let { a, b, p, n } = conf;
    const corse = [
        q.corsa('pezzi, a', a, { min: 1, max: 9, al: v => (a = v) }),
        q.corsa('riduzione, b', b, { min: 2, max: 4, al: v => (b = v) }),
        q.corsa('esponente del lavoro fuori, p', p, { min: 0, max: 3, al: v => (p = v) })
    ];
    /** Una grandezza che si divide sempre per b senza resto. */
    const tondo = () => b ** Math.max(1, Math.round(Math.log(n) / Math.log(b)));
    return {
        disegna() {
            const N = tondo(),
                { livelli, totale } = alberoRicorrenza({ a, b, p, n: N }),
                { caso, c } = principale({ a, b, p }),
                massimo = Math.max(...livelli.map(l => l.lavoro)),
                passo = Math.min(38, 250 / livelli.length),
                X = 176;
            q.conti([
                ['grandezza di partenza', numero(N)],
                ['lavoro in tutto', numero(totale)],
                ['foglie in tutto', numero(livelli.at(-1).nodi)],
                ['logaritmo di a in base b', numero(c, 3)]
            ]);
            return {
                figura: [
                    sv('text', { x: 10, y: 16, class: 'tacca sinistra' }, 'pezzi × grandezza'),
                    sv('text', { x: X, y: 16, class: 'tacca sinistra' }, 'lavoro del livello'),
                    livelli.map((l, k) => {
                        const y = 26 + k * passo;
                        return [
                            sv(
                                'text',
                                { x: 10, y: y + passo / 2 + 4, class: 'conto-livello' },
                                `${numero(l.nodi)} × ${numero(l.grande)}`
                            ),
                            sv('rect', {
                                x: X,
                                y: y + 3,
                                width: Math.max(2, (l.lavoro / massimo) * (LARGO - X - 74)),
                                height: passo - 6,
                                rx: 4,
                                class: `livello ${l.lavoro === massimo ? 'massimo' : ''}`
                            }),
                            sv(
                                'text',
                                {
                                    x: X + (l.lavoro / massimo) * (LARGO - X - 74) + 8,
                                    y: y + passo / 2 + 4,
                                    class: 'tacca sinistra'
                                },
                                numero(l.lavoro)
                            )
                        ];
                    })
                ],
                alto: 32 + livelli.length * passo,
                bene: false,
                frase: RISPOSTE[caso]
            };
        },
        riparti() {
            ({ a, b, p, n } = conf);
            [a, b, p].forEach((v, k) => corse[k].scrivi(v));
        },
        scritta: () => {
            const { caso, c } = principale({ a, b, p }),
                potenza = x =>
                    x === 0
                        ? '1'
                        : x === 1
                          ? 'n'
                          : `n^{${Number.isInteger(+x.toFixed(9)) ? Math.round(x) : numero(x, 2)}}`,
                esito =
                    caso === 'pari'
                        ? p === 0
                            ? '\\log n'
                            : `${potenza(p)}\\log n`
                        : potenza(caso === 'foglie' ? c : p);
            // due righe: su un telefono una sola uscirebbe dal riquadro
            return `\\begin{aligned}T(n)&=${a === 1 ? '' : a}\\,T\\!\\left(\\tfrac n${b}\\right)+${potenza(p)}\\\\&=\\Theta(${esito})\\end{aligned}`;
        },
        stato: () => ({
            a,
            b,
            p,
            n: tondo(),
            ...principale({ a, b, p }),
            totale: alberoRicorrenza({ a, b, p, n: tondo() }).totale
        })
    };
}
