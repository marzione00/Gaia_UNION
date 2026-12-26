/** Due modi di sommare i cammini: con le probabilità, sempre positive, e con le ampiezze, che possono annullarsi. */
import { cammini } from '../../teorica.js';
import { numero } from '../../calcolo.js';
import { el, pulsante, scelta, sv } from '../comune.js';
import { LARGO } from '../piano.js';

export const titolo = 'Cammini che si sommano, cammini che si annullano';
export const predefiniti = { tipo: 'qubit', mosse: ['H', 'H'] };
const MOSSE = { moneta: ['lancia', 'gira'], qubit: ['H', 'X', 'Z'] },
    /** Le mosse della moneta hanno un nome da leggere, quelle del qubit restano lettere. */
    NOMI = { lancia: 'Lancia', gira: 'Gira' },
    MASSIMO = 4;
const scritto = (x, tipo) => (tipo === 'qubit' && x > 1e-12 ? '+' : '') + numero(x, 3);

export function apri(q) {
    const { conf } = q;
    let { tipo } = conf,
        mosse = [...conf.mosse];
    const P = q.passi({ ritmo: 1100, nome: 'Mosse fatte' }),
        chi = scelta(
            'Sistema',
            [
                ['moneta', 'una moneta'],
                ['qubit', 'un qubit']
            ],
            tipo,
            v => {
                tipo = v;
                mosse = v === 'moneta' ? ['lancia', 'lancia'] : ['H', 'H'];
                tasti();
                P.nuovi(mosse.length + 1, mosse.length);
                q.mostra();
            }
        ),
        riga = q.aggiungi(el('div', { class: 'lab-bottoni' }));
    q.comandi.append(chi);
    function tasti() {
        const cambia = nuove => {
            mosse = nuove;
            P.nuovi(mosse.length + 1, mosse.length);
            q.mostra();
        };
        riga.replaceChildren(
            ...MOSSE[tipo].map(m =>
                pulsante(`+ ${NOMI[m] ?? m}`, () => mosse.length < MASSIMO && cambia([...mosse, m]), {
                    'aria-label': `Aggiungi ${NOMI[m] ?? m}`
                })
            ),
            pulsante('Togli l’ultima', () => mosse.length > 1 && cambia(mosse.slice(0, -1)))
        );
    }
    tasti();
    P.nuovi(mosse.length + 1, mosse.length);
    return {
        disegna() {
            const fatte = mosse.slice(0, P.i),
                C = cammini(tipo, fatte),
                n = mosse.length,
                X = t => 34 + (t * (LARGO - 150)) / n,
                Y = b => 66 + 116 * b,
                // i cammini che passano per lo stesso tratto si aprono a ventaglio
                scarto = k => (k - (C.cammini.length - 1) / 2) * Math.min(11, 46 / C.cammini.length);
            q.conti([]);
            return {
                figura: [
                    mosse.map((m, t) => [
                        sv('rect', {
                            x: X(t + 0.5) - 26,
                            y: 8,
                            width: 52,
                            height: 26,
                            rx: 6,
                            class: `mossa-nome ${t < P.i ? 'fatta' : ''}`
                        }),
                        sv('text', { x: X(t + 0.5), y: 26, class: 'testata' }, NOMI[m] ?? m)
                    ]),
                    C.cammini.map((c, k) =>
                        sv('path', {
                            d: c.stati
                                .map((b, t) => `${t ? 'L' : 'M'}${X(t).toFixed(1)} ${(Y(b) + scarto(k)).toFixed(1)}`)
                                .join(''),
                            class: `cammino-peso ${c.peso < 0 ? 'meno' : 'piu'}`
                        })
                    ),
                    Array.from({ length: P.i + 1 }, (_, t) =>
                        [0, 1].map(b =>
                            t || !b
                                ? sv(
                                      'g',
                                      { class: 'nodo-albero' },
                                      sv('circle', { cx: X(t), cy: Y(b), r: 14 }),
                                      sv('text', { x: X(t), y: Y(b) + 5 }, String(b))
                                  )
                                : null
                        )
                    ),
                    P.i > 0 &&
                        [0, 1].map(b => {
                            const suoi = C.cammini.filter(c => c.stati.at(-1) === b),
                                x = X(P.i) + 22;
                            return [
                                sv(
                                    'text',
                                    { x, y: Y(b) - 2, class: 'conto-livello' },
                                    suoi.length > 4
                                        ? `${suoi.length} cammini`
                                        : suoi.map(c => scritto(c.peso, tipo)).join(' ') || '0'
                                ),
                                sv(
                                    'text',
                                    {
                                        x,
                                        y: Y(b) + 18,
                                        class: `conto-livello forte ${C.probabilita[b] < 1e-9 ? 'nulla' : ''}`
                                    },
                                    `p = ${numero(C.probabilita[b], 3)}`
                                )
                            ];
                        })
                ],
                alto: 232,
                bene: false,
                frase: !P.i
                    ? 'Si parte da 0, per certo.'
                    : (() => {
                          const spento = C.probabilita.findIndex(
                              (p, b) => p < 1e-9 && C.cammini.some(c => c.stati.at(-1) === b)
                          );
                          return spento >= 0
                              ? `Verso ${spento} arrivano cammini con segni opposti: si annullano, e ${spento} non esce mai.`
                              : tipo === 'moneta'
                                ? 'Le probabilità dei cammini si sommano: nessun cammino può togliere qualcosa a un altro.'
                                : 'Si sommano le ampiezze dei cammini, poi si fa il quadrato: ecco le probabilità.';
                      })()
            };
        },
        riparti() {
            ({ tipo } = conf);
            mosse = [...conf.mosse];
            chi.querySelector('select').value = tipo;
            tasti();
            P.nuovi(mosse.length + 1, mosse.length);
        },
        stato: () => ({ tipo, mosse, ...cammini(tipo, mosse.slice(0, P.i)) })
    };
}
