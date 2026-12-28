/** Lo stesso circuito descritto in due modi: con tutte le ampiezze, e con una riga di segni per qubit. Finché ci sono solo H, S e
 * CNOT le righe bastano; alla prima T che incontra una X o una Y smettono di bastare. */
import { daTesto, ketTeX, stati } from '../../circuiti.js';
import { elenchi, rigaDi } from '../../quantistica.js';
import { sv } from '../comune.js';
import { altezzaSchema, nomeDi, schema } from '../registro/schema.js';

export const titolo = 'Officina: poche righe al posto di tante ampiezze';
export const predefiniti = { qubit: 3, porte: 'H 2; CNOT 2 1; CNOT 1 0; S 0; H 0', passo: 0 };

export function apri(q) {
    const { conf } = q;
    let C, righe, S;
    const P = q.passi({ nome: 'Porte eseguite', ritmo: 1200 }),
        parti = () => {
            C = daTesto(conf.qubit, conf.porte);
            righe = elenchi(C);
            S = stati(C);
            P.nuovi(C.porte.length + 1, Math.min(conf.passo, C.porte.length));
        };
    parti();
    return {
        disegna() {
            const qui = righe[P.i],
                g = C.porte[P.i - 1],
                alto = altezzaSchema(C.n) + 6,
                prima = P.i ? righe[P.i - 1] : null;
            q.conti([
                ['ampiezze dello stato', String(2 ** C.n)],
                ['segni e lettere delle righe', qui ? String(C.n * (C.n + 1)) : 'le righe non bastano più'],
                ['con cinquanta qubit', '2550 segni al posto di un milione di miliardi di ampiezze']
            ]);
            return {
                figura: [
                    schema(C, { alto: 26, classe: k => (k === P.i - 1 ? 'qui' : k >= P.i ? 'dopo' : '') }),
                    ...(qui
                        ? qui.flatMap((r, k) => {
                              const testo = rigaDi(r, C.n),
                                  nuova = prima && rigaDi(prima[k], C.n) !== testo;
                              return [...testo].map((l, j) =>
                                  sv(
                                      'text',
                                      {
                                          x: 150 + 34 * j,
                                          y: alto + 22 + 28 * k,
                                          class: `tacca riga-segni ${nuova ? 'nuova' : ''} ${l === 'I' ? 'spenta' : ''}`
                                      },
                                      l
                                  )
                              );
                          })
                        : [
                              sv(
                                  'text',
                                  { x: 230, y: alto + 40, class: 'tacca nome-due' },
                                  'dopo una T ogni riga diventa una somma di righe'
                              )
                          ])
                ],
                alto: alto + 28 * C.n + 14,
                bene: Boolean(qui) && P.i === C.porte.length,
                frase: !P.i
                    ? 'Alla partenza ogni qubit è in |0⟩: ogni riga ha una Z sola.'
                    : qui
                      ? qui.every((r, k) => rigaDi(r, C.n) === rigaDi(prima[k], C.n))
                          ? `Dopo ${nomeDi(g.p)} le righe restano com’erano: questa porta gira attorno a un asse che lo stato ha già.`
                          : `Dopo ${nomeDi(g.p)}${g.con.length ? ' controllata' : ''} cambiano le righe accese. Ogni riga è una misura che darebbe sempre +1.`
                      : 'La T porta fuori dall’elenco: da qui in avanti servono le ampiezze.'
            };
        },
        scritta: () => `\\ket\\psi=${ketTeX(S[P.i], 4)}`,
        riparti: parti,
        stato: () => ({ passo: P.i, righe: righe[P.i]?.map(r => rigaDi(r, C.n)) ?? null })
    };
}
