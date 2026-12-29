/** Due gruppi in cui un fatto ha frequenza diversa, e un punteggio che dice a ognuno la sua probabilità vera: qualunque soglia
 * lascia una differenza da qualche parte. */
import { esiti, fetta, sogliaPer } from '../../neurali.js';
import { el, pulsante, sv } from '../comune.js';
import { Piano } from '../piano.js';
import { assi, percento, tabellina } from '../punti.js';
import { numero } from '../../calcolo.js';

export const titolo = 'Criteri di equità: due gruppi e una soglia';
export const predefiniti = { a: [2, 6], b: [3, 4], sogliaA: 0.4, sogliaB: 0.4 };
const RIGHE = [
    ['persone in cui il fatto accade', 'base'],
    ['persone scelte', 'scelti'],
    ['scelte giuste fra le scelte', 'precisione'],
    ['fatti trovati', 'richiamo'],
    ['falsi allarmi', 'falsi']
];

export function apri(q) {
    const { conf } = q;
    let { sogliaA, sogliaB } = conf;
    const A = () => fetta(conf.a),
        B = () => fetta(conf.b),
        forma = { min: 0.02, max: 0.98, passo: 0.01, scritto: v => numero(v, 2) },
        ca = q.corsa('soglia del gruppo A', sogliaA, { ...forma, al: v => (sogliaA = v) }),
        cb = q.corsa('soglia del gruppo B', sogliaB, { ...forma, al: v => (sogliaB = v) }),
        pareggia = voce => () => {
            const gruppo = B(),
                voluto = voce ? esiti(A(), sogliaA)[voce] : null;
            sogliaB = voce ? Math.round(100 * sogliaPer(gruppo, voce, voluto)) / 100 : sogliaA;
            cb.scrivi(sogliaB);
            q.mostra();
        },
        tabella = q.aggiungi(el('div'), 'sotto');
    q.comandi.append(
        pulsante('Stessa soglia', pareggia(null)),
        pulsante('Stessi falsi allarmi', pareggia('falsi')),
        pulsante('Stessa quota di fatti trovati', pareggia('richiamo')),
        pulsante('Stessa quota di scelti', pareggia('scelti'))
    );
    const conti = () => [esiti(A(), sogliaA), esiti(B(), sogliaB)];
    return {
        disegna() {
            const E = conti(),
                pari = E[0].falsi && Math.abs(E[0].falsi - E[1].falsi) < 0.01,
                disegni = [A(), B()].flatMap((g, k) => {
                    const P = new Piano([0, 1], [0, 3.2], { alto: 22 + k * 140, basso: 122 + k * 140 }),
                        soglia = k ? sogliaB : sogliaA,
                        punti = g.x.filter((_, i) => i % 20 === 0).map((x, i) => [x, g.p[i * 20] * g.x.length]),
                        oltre = punti.filter(([x]) => x >= soglia);
                    return [
                        P.spezzata([[0, 0], ...punti, [1, 0]], 'area-vera', { chiusa: true }),
                        oltre.length
                            ? P.spezzata([[oltre[0][0], 0], ...oltre, [1, 0]], 'area-scelta', { chiusa: true })
                            : null,
                        P.spezzata(punti, `spezzata ${k ? 'due' : 'uno'}`),
                        P.verticale(soglia, 'livella'),
                        ...assi(P, { segni: [0, 0.25, 0.5, 0.75, 1] }),
                        sv(
                            'text',
                            { x: 440, y: P.alto + 10, class: `tacca destra nome-${k ? 'due' : 'uno'}` },
                            k ? 'gruppo B' : 'gruppo A'
                        )
                    ];
                });
            q.conti([]);
            tabella.replaceChildren(
                tabellina(
                    ['quantità', 'gruppo A', 'gruppo B'],
                    RIGHE.map(([nome, voce]) => [nome, percento(E[0][voce]), percento(E[1][voce])])
                )
            );
            return {
                figura: [
                    ...disegni,
                    sv('text', { x: 244, y: 300, class: 'tacca' }, 'punteggio, uguale alla probabilità vera')
                ],
                alto: 310,
                frase:
                    sogliaA === sogliaB
                        ? 'Con la stessa soglia il punteggio significa la stessa cosa per tutti, e i falsi allarmi restano diversi.'
                        : pari
                          ? 'Con gli stessi falsi allarmi due persone con lo stesso punteggio ricevono trattamenti diversi.'
                          : 'Con soglie diverse lo stesso punteggio porta a decisioni diverse nei due gruppi.'
            };
        },
        riparti() {
            ({ sogliaA, sogliaB } = conf);
            ca.scrivi(sogliaA);
            cb.scrivi(sogliaB);
        },
        stato: () => {
            const [a, b] = conti();
            return {
                sogliaA,
                sogliaB,
                falsiA: a.falsi,
                falsiB: b.falsi,
                precisioneA: a.precisione,
                precisioneB: b.precisione
            };
        }
    };
}
