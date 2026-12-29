/** Un quadrante con n ore e una mossa ripetuta: sommare a, oppure moltiplicare per a. Le frecce si chiudono in cicli. */
import { cicli, inverso, mcd, ordine } from '../../discreta.js';
import { freccia, scelta, sv } from '../comune.js';
import { LARGO } from '../piano.js';

export const titolo = 'Somme e prodotti modulari: struttura dei cicli';
export const predefiniti = { n: 12, a: 5, operazione: 'piu' };

const CX = LARGO / 2,
    CY = 163,
    R = 126;

export function apri(q) {
    const { conf } = q;
    let { n, a, operazione } = conf;
    const corsaN = q.corsa('ore sul quadrante', n, {
            min: 2,
            max: 24,
            al: v => {
                n = v;
                a %= n;
                corsaA.scrivi(a);
            }
        }),
        corsaA = q.corsa('numero della mossa', a, {
            min: 0,
            max: 23,
            al: v => {
                a = v % n;
                corsaA.scrivi(a);
            }
        });
    const campo = scelta(
        'Mossa',
        [
            ['piu', 'somma'],
            ['per', 'moltiplica']
        ],
        operazione,
        v => {
            operazione = v;
            q.mostra();
        }
    );
    // le scelte in alto portano con sé la mossa: il comando serve quando l'esempio è uno solo
    if (!conf.scelte) q.comandi.append(campo);

    function disegna() {
        const passo = x => (operazione === 'piu' ? (x + a) % n : (x * a) % n),
            giri = cicli(n, passo),
            diCiclo = x => giri.findIndex(g => g.includes(x)),
            posto = (x, r) => {
                const t = -Math.PI / 2 + (2 * Math.PI * x) / n;
                return [CX + r * Math.cos(t), CY + r * Math.sin(t)];
            },
            tutti = Array.from({ length: n }, (_, x) => x),
            d = mcd(a, n),
            raggio = n > 16 ? 10.5 : 14,
            lunghezze = [...new Set(giri.map(g => g.length))].sort((x, y) => y - x);
        q.conti([
            ['divisore comune di a e n', String(d)],
            ['cicli', lunghezze.map(l => `${giri.filter(g => g.length === l).length} da ${l}`).join(', ')],
            ...(operazione === 'piu'
                ? [['l’opposto di a', String((n - a) % n)]]
                : [
                      ['inverso di a', d === 1 ? String(inverso(a, n)) : 'manca'],
                      ['ordine di a', d === 1 ? String(ordine(a, n)) : 'manca']
                  ])
        ]);
        return {
            figura: [
                sv('circle', { cx: CX, cy: CY, r: R, class: 'quadrante' }),
                ...tutti
                    .filter(x => passo(x) !== x)
                    .map(x => {
                        const k = diCiclo(x),
                            [x1, y1] = posto(x, R - raggio),
                            [x2, y2] = posto(passo(x), R - raggio);
                        return freccia(x1, y1, x2, y2, {
                            classe: k < 0 ? 'legame coda' : `legame tinta-${k % 6}`,
                            testa: 9
                        });
                    }),
                ...tutti.map(x => {
                    const [X, Y] = posto(x, R),
                        k = diCiclo(x);
                    return sv(
                        'g',
                        { class: `elemento pieno ${k < 0 ? 'coda' : `tinta-${k % 6}`}` },
                        sv('circle', { cx: X, cy: Y, r: raggio }),
                        sv('text', { x: X, y: Y + 5, class: n > 16 ? 'piccolo' : '' }, x)
                    );
                })
            ],
            bene: giri.length === 1,
            frase:
                operazione === 'piu'
                    ? giri.length === 1
                        ? `Sommando sempre ${a} si passa per tutte le ${n} ore prima di tornare: ${a} e ${n} non hanno divisori comuni.`
                        : `Sommando sempre ${a} le ore si dividono in ${giri.length} giri separati, tanti quanto il divisore comune.`
                    : d === 1
                      ? `Moltiplicare per ${a} rimescola le ore senza farne coincidere due: si può tornare indietro.`
                      : `Moltiplicando per ${a}, ore diverse finiscono nello stesso posto: indietro non si torna.`
        };
    }
    return {
        disegna,
        riparti() {
            ({ n, a, operazione } = conf);
            corsaN.scrivi(n);
            corsaA.scrivi(a);
        },
        scritta: () => (operazione === 'piu' ? `x\\mapsto x+${a}\\pmod{${n}}` : `x\\mapsto ${a}x\\pmod{${n}}`),
        stato: () => ({ n, a, operazione, cicli: cicli(n, x => (operazione === 'piu' ? x + a : x * a) % n) })
    };
}
