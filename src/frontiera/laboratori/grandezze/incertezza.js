/** Due grandezze in disaccordo: per nessuno stato sono sicure tutte e due, e il prodotto dei loro scarti ha un limite che dipende
 * dallo stato. */
import { numero } from '../../calcolo.js';
import { vettore } from '../../bloch.js';
import { incertezza, letture } from '../../quantistica.js';
import { sv } from '../comune.js';
import { Piano } from '../piano.js';
import { assi, pallino, quote } from '../punti.js';

export const titolo = 'Relazione di indeterminazione per un qubit';
export const predefiniti = { coppia: 'xy', teta: 60, fi: 30 };
const G = {
    x: { nome: 'X', A: { m: 0, r: [1, 0, 0] } },
    y: { nome: 'Y', A: { m: 0, r: [0, 1, 0] } },
    z: { nome: 'Z', A: { m: 0, r: [0, 0, 1] } }
};

export function apri(q) {
    const { conf } = q;
    let { teta, fi } = conf;
    const ct = q.corsa('θ, dal polo |0⟩', teta, {
            min: 0,
            max: 180,
            passo: 5,
            scritto: v => `${v}°`,
            al: v => (teta = v)
        }),
        cf = q.corsa('φ, attorno all’asse', fi, {
            min: 0,
            max: 360,
            passo: 5,
            scritto: v => `${v}°`,
            al: v => (fi = v)
        });
    const due = () => [...conf.coppia].map(k => G[k]),
        stato = (t = teta) => vettore((t * Math.PI) / 180, (fi * Math.PI) / 180);
    return {
        disegna() {
            const [A, B] = due(),
                n = stato(),
                [dA, dB] = [A, B].map(g => letture(g.A, n).devia),
                { prodotto, limite } = incertezza(A.A, B.A, n),
                F = new Piano([0, 180], [0, 1.05], { alto: 176, basso: 292, sinistra: 44, destra: 444 }),
                curva = quale =>
                    Array.from({ length: 91 }, (_, k) => [2 * k, quale(incertezza(A.A, B.A, stato(2 * k)))]),
                barre = [
                    [`scarto di ${A.nome}`, dA, 'zero'],
                    [`scarto di ${B.nome}`, dB, 'uno'],
                    ['prodotto', prodotto, 'terzo'],
                    ['limite', limite, 'quarto']
                ];
            q.conti([
                [`media di ${A.nome}`, numero(letture(A.A, n).media, 3)],
                [`media di ${B.nome}`, numero(letture(B.A, n).media, 3)],
                ['prodotto degli scarti', numero(prodotto, 3)],
                ['limite per questo stato', numero(limite, 3)]
            ]);
            return {
                figura: [
                    ...barre.flatMap(([nome, v, classe], k) => {
                        const y = 16 + 32 * k;
                        return [
                            sv('text', { x: 118, y: y + 14, class: 'tacca destra' }, nome),
                            sv('rect', { x: 126, y, width: 270, height: 20, rx: 4, class: 'corsia-q' }),
                            v > 1e-4
                                ? sv('rect', {
                                      x: 126,
                                      y,
                                      width: 270 * v,
                                      height: 20,
                                      rx: 4,
                                      class: `barra-q ${classe}`
                                  })
                                : null,
                            sv('text', { x: 404, y: y + 14, class: 'tacca sinistra' }, numero(v, 2))
                        ];
                    }),
                    sv('text', { x: 44, y: 166, class: 'tacca sinistra nome-tre' }, 'prodotto'),
                    sv('text', { x: 116, y: 166, class: 'tacca sinistra nome-quattro' }, 'limite'),
                    ...quote(F, [0.5, 1]),
                    F.spezzata(
                        curva(v => v.limite),
                        'spezzata quattro'
                    ),
                    F.spezzata(
                        curva(v => v.prodotto),
                        'spezzata tre'
                    ),
                    ...assi(F, { segni: [0, 45, 90, 135, 180], scrivi: v => `${v}°` }),
                    pallino({ x: F.X(teta), y: F.Y(prodotto), r: 5 }, 'tre')
                ],
                alto: 322,
                bene: prodotto - limite < 1e-3,
                frase:
                    dA < 1e-6 || dB < 1e-6
                        ? 'Una delle due è sicura, e il limite scende a zero: l’altra è incerta al massimo.'
                        : prodotto - limite < 1e-3
                          ? 'Il prodotto tocca il limite: per questo stato non si può chiedere di meglio.'
                          : 'Il prodotto degli scarti resta sopra il limite, come per ogni stato.'
            };
        },
        riparti() {
            ({ teta, fi } = conf);
            ct.scrivi(teta);
            cf.scrivi(fi);
        },
        stato: () => ({ coppia: conf.coppia, teta, fi, ...incertezza(...due().map(g => g.A), stato()) })
    };
}
