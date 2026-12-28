/** L'algoritmo di Deutsch, un tempo alla volta: si preparano due qubit, si interroga la scatola una volta sola, si legge se
 * le due risposte sono uguali. */
import { circuito, finale, ketTeX, probabilita } from '../../circuiti.js';
import { deutsch } from '../../quantistica.js';
import { sv } from '../comune.js';
import { altezzaSchema, schema } from '../registro/schema.js';

export const titolo = 'Oracolo: due risposte, una domanda';
export const predefiniti = { f: [0, 1], passo: 0 };

export function apri(q) {
    const { conf } = q;
    let C, tempi;
    const P = q.passi({ nome: 'Tempi', ritmo: 1500 }),
        parti = () => {
            C = deutsch(...conf.f);
            tempi = [0, C.scatola[0], C.scatola[1], C.porte.length];
            P.nuovi(4, conf.passo);
        };
    parti();
    const stato = () => finale(circuito(2, C.porte.slice(0, tempi[P.i])));
    return {
        disegna() {
            const s = stato(),
                p = probabilita(s),
                uno = p[2] + p[3],
                fine = P.i === 3,
                alto = altezzaSchema(2),
                [a, b] = conf.f;
            q.conti([
                ['domande alla scatola', P.i >= 2 ? '1' : '0'],
                ['probabilità di leggere 1 sul qubit 1', `${Math.round(100 * uno)}%`],
                ['somma delle due risposte, modulo 2', fine ? String(Math.round(uno)) : '?']
            ]);
            return {
                figura: [
                    schema(C, {
                        classe: k =>
                            k >= tempi[P.i] ? 'dopo' : k >= tempi[P.i - 1] ? (P.i === 2 ? 'ritocco' : 'qui') : ''
                    }),
                    sv('text', { x: 24, y: alto + 24, class: 'tacca sinistra' }, 'dentro la scatola'),
                    ...[a, b].flatMap((v, x) => [
                        sv('rect', { x: 150 + 116 * x, y: alto + 4, width: 100, height: 30, rx: 4, class: 'cella-q' }),
                        sv('text', { x: 200 + 116 * x, y: alto + 24, class: 'tacca cifre-q' }, `f(${x}) = ${v}`)
                    ])
                ],
                alto: alto + 48,
                bene: fine,
                frase: [
                    'I due qubit partono da 0. L’uscita diventerà |−⟩, l’ingresso una sovrapposizione di 0 e 1.',
                    'Pronti: l’ingresso è 0 e 1 insieme, l’uscita è in |−⟩.',
                    a === b
                        ? 'Una domanda: la scatola ha risposto allo stesso modo a 0 e a 1, e i due segni sono uguali.'
                        : 'Una domanda: la scatola ha cambiato segno a uno solo dei due ingressi.',
                    a === b
                        ? 'Si legge 0: le due risposte sono uguali. Quali siano resta ignoto.'
                        : 'Si legge 1: le due risposte sono diverse. Quali siano resta ignoto.'
                ][P.i]
            };
        },
        scritta: () => `\\ket\\psi=${ketTeX(stato(), 4)}`,
        riparti: parti,
        stato: () => ({
            f: [...conf.f],
            passo: P.i,
            uno: probabilita(finale(C))
                .slice(2)
                .reduce((x, y) => x + y)
        })
    };
}
