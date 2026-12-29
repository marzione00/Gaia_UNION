/** Il circuito che fa evolvere uno stato con una stringa di Pauli: ogni lettera si gira in Z, i CNOT raccolgono la parità, un
 * solo giro fa il lavoro, e poi si torna indietro. */
import { numero } from '../../calcolo.js';
import { etichetta, finale, probabilita } from '../../circuiti.js';
import { circuitoParola } from '../../quantistica.js';
import { scelta, sv } from '../comune.js';
import { colonneQ, postiPer } from '../oracolo/barre.js';
import { percento, quote } from '../punti.js';
import { schema } from '../registro/schema.js';

export const titolo = 'Circuito di una stringa di Pauli';
export const predefiniti = { parola: 'IXZZ', giro: 0.25 };
const N = 4;

export function apri(q) {
    const { conf } = q;
    let { parola, giro } = conf;
    const campi = Array.from({ length: N }, (_, k) =>
            scelta(
                `Qubit ${N - 1 - k}`,
                ['I', 'X', 'Y', 'Z'].map(l => [l, l]),
                parola[k],
                l => {
                    parola = parola.slice(0, k) + l + parola.slice(k + 1);
                    q.mostra();
                }
            )
        ),
        cg = q.corsa('angolo θ, in giri', giro, {
            min: 0,
            max: 1,
            passo: 0.05,
            scritto: v => numero(v, 2),
            al: v => (giro = v)
        }),
        fai = () => circuitoParola(parola, 2 * Math.PI * giro);
    q.comandi.append(...campi);
    return {
        disegna() {
            const C = fai(),
                p = probabilita(finale(C)),
                lettere = [...parola].filter(l => l !== 'I').length,
                gira = /[XY]/.test(parola),
                vivi = p.map((v, i) => [v, i]).filter(([v]) => v > 1e-9),
                F = postiPer(2 ** N, [0, 1], { alto: 214, basso: 292, sinistra: 48, destra: 440 }),
                due = C.porte.filter(g => g.con.length).length;
            q.conti([
                ['CNOT', String(due)],
                ['porte a un qubit', String(C.porte.length - due)],
                ['configurazioni raggiunte da |0000⟩', vivi.map(([, i]) => etichetta(N, i)).join(', ')]
            ]);
            return {
                figura: [
                    schema(C, { a: 446, alto: 30, passo: 40, stretto: 40 }),
                    sv('text', { x: 14, y: 200, class: 'tacca sinistra' }, 'probabilità partendo da |0000⟩'),
                    ...quote(F, [0, 1], v => percento(v, 0)),
                    ...colonneQ(F, p, { classe: i => (i ? 'uno' : 'zero') }),
                    ...Array.from({ length: 2 ** N }, (_, i) =>
                        sv('text', { x: F.X(i).toFixed(1), y: 308, class: 'tacca' }, String(i))
                    )
                ],
                alto: 318,
                bene: lettere > 1,
                frase: !lettere
                    ? 'Quattro I: ogni qubit resta com’è, e il circuito è vuoto.'
                    : lettere === 1
                      ? 'Una lettera sola: basta un giro su quel qubit, senza CNOT.'
                      : `Servono ${2 * (lettere - 1)} CNOT: metà raccoglie la parità, metà la disfa. ${gira ? 'Le lettere X e Y rovesciano i loro qubit, tutti insieme.' : 'Con le sole Z cambia soltanto la fase.'}`
            };
        },
        riparti() {
            ({ parola, giro } = conf);
            campi.forEach((c, k) => (c.querySelector('select').value = parola[k]));
            cg.scrivi(giro);
        },
        stato: () => ({ parola, giro, cnot: fai().porte.filter(g => g.con.length).length })
    };
}
