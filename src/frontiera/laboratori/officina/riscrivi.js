/** Un circuito accorciato una mossa alla volta. Ogni mossa dice la regola che usa e accende le porte che scompaiono o
 * cambiano; il risultato resta lo stesso. */
import { daTesto } from '../../circuiti.js';
import { conta, semplifica, uguali } from '../../quantistica.js';
import { aParole, sv } from '../comune.js';
import { altezzaSchema, nomeDi, schema } from '../registro/schema.js';

export const titolo = 'Semplificazione di un circuito con regole di riscrittura';
export const predefiniti = { qubit: 2, porte: 'H 0; CNOT 1 0; H 0; T 1; CZ 1 0; T 1; H 1; H 1', passo: 0 };

/** La frase di una mossa. */
function racconta({ regola, quali, prima, dopo }) {
    const nomi = quali.map(k => nomeDi(prima.porte[k].p)),
        tolte = prima.porte.length - dopo.porte.length;
    if (regola === 'panino') return `${nomi.join(', ')}: fra due H una X diventa Z, e una Z diventa X.`;
    const come =
        regola === 'scambio' ? 'Le porte in mezzo si lasciano scavalcare, perché agiscono lungo lo stesso asse: ' : '';
    return `${come}${aParole(nomi)} ${tolte === 2 ? 'si annullano' : 'si fondono in una porta sola'}.`;
}

export function apri(q) {
    const { conf } = q;
    let C, mosse;
    const P = q.passi({ nome: 'Mosse', ritmo: 1500 }),
        parti = () => {
            C = daTesto(conf.qubit, conf.porte);
            mosse = semplifica(C);
            P.nuovi(mosse.length + 1, Math.min(conf.passo, mosse.length));
        };
    parti();
    return {
        disegna() {
            const fine = P.i === mosse.length,
                qui = fine ? (mosse.at(-1)?.dopo ?? C) : mosse[P.i].prima,
                accese = fine ? [] : mosse[P.i].quali,
                alto = altezzaSchema(C.n),
                [a, b] = [conta(C), conta(qui)];
            q.conti([
                ['porte', `${a.porte} → ${b.porte}`],
                ['porte su due o più qubit', `${a.doppie} → ${b.doppie}`],
                ['profondità', `${a.turni} → ${b.turni}`]
            ]);
            return {
                figura: [
                    sv('text', { x: 12, y: 18, class: 'tacca sinistra' }, 'alla partenza'),
                    schema(C, { alto: 46, ket: false }),
                    sv('text', { x: 12, y: alto + 34, class: 'tacca sinistra' }, 'adesso'),
                    schema(qui, { alto: alto + 62, ket: false, classe: k => (accese.includes(k) ? 'ritocco' : '') })
                ],
                alto: 2 * alto + 40,
                bene: fine && uguali(C, qui),
                frase: fine
                    ? mosse.length
                        ? `Nessuna regola si applica più. Il circuito fa la stessa cosa con ${b.porte === 1 ? 'una porta sola' : `${b.porte} porte`} invece di ${a.porte}.`
                        : 'Queste regole non trovano nulla da togliere.'
                    : `Mossa ${P.i + 1} di ${mosse.length}. ${racconta(mosse[P.i])}`
            };
        },
        riparti: parti,
        stato: () => ({ mosse: mosse.length, passo: P.i, prima: conta(C), dopo: conta(mosse.at(-1)?.dopo ?? C) })
    };
}
