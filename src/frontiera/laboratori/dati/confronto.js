/** Più gruppi uno sotto l'altro: scatola, dati singoli, e un asse che cresce per passi uguali oppure per moltiplicazioni. */
import { numero } from '../../calcolo.js';
import { media, mediana, quantileDi } from '../../statistica.js';
import { casella, sv } from '../comune.js';
import { assi, disegnaScatola, fila, finestraDi, pallino, tabellina, TINTE } from '../punti.js';

export const titolo = 'Confronto fra gruppi: diagrammi a scatola';
export const predefiniti = {
    gruppi: [
        { nome: 'A', valori: [3, 4, 4, 5, 6, 7] },
        { nome: 'B', valori: [5, 6, 7, 7, 8, 15] }
    ],
    unita: '',
    logaritmi: false,
    singoli: true
};

export function apri(q) {
    const { conf } = q;
    let { logaritmi, singoli } = conf;
    const tavola = document.createElement('div');
    q.aggiungi(
        casella('Mostra i singoli dati', singoli, v => {
            singoli = v;
            q.mostra();
        })
    );
    const perLog = q.aggiungi(
        casella('Asse a potenze di dieci', logaritmi, v => {
            logaritmi = v;
            q.mostra();
        })
    );
    q.aggiungi(tavola, 'sotto');
    return {
        disegna() {
            const g = conf.gruppi,
                positivi = g.every(({ valori }) => valori.every(v => v > 0)),
                porta = logaritmi && positivi ? Math.log10 : x => x,
                P = fila(finestraDi(g.flatMap(x => x.valori.map(porta))), 6, 14 + g.length * 62),
                ordine = [...g].sort((a, b) => mediana(b.valori) - mediana(a.valori));
            perLog.hidden = !positivi;
            q.conti([['gruppi', String(g.length)]]);
            tavola.replaceChildren(
                tabellina(
                    ['gruppo', 'dati', 'primo quartile', 'mediana', 'terzo quartile', 'media'],
                    g.map(({ nome, valori }) => [
                        nome,
                        String(valori.length),
                        ...[0.25, 0.5, 0.75].map(p => numero(quantileDi(valori, p), 2)),
                        numero(media(valori), 2)
                    ])
                )
            );
            return {
                figura: g
                    .flatMap(({ nome, valori }, i) => {
                        const y = 40 + i * 62,
                            v = valori.map(porta);
                        return [
                            sv('text', { x: 16, y: y - 20, class: 'tacca sinistra' }, nome),
                            ...disegnaScatola(P, v, y, singoli ? 14 : 24),
                            ...(singoli
                                ? v.map((x, k) =>
                                      pallino({ x: P.X(x), y: y + 14 + ((k * 5) % 9), r: 3.2 }, TINTE[i % 5])
                                  )
                                : [])
                        ];
                    })
                    .concat(assi(P, porta === Math.log10 ? { scrivi: x => numero(10 ** x, x < 0 ? 2 : 0) } : {})),
                alto: 40 + g.length * 62,
                frase: `La mediana più alta è quella di «${ordine[0].nome}», ${numero(mediana(ordine[0].valori), 2)}${conf.unita ? ' ' + conf.unita : ''}. La scatola contiene la metà centrale dei dati; i cerchi vuoti sono i valori lontani.`
            };
        },
        riparti() {},
        stato: () => ({ mediane: conf.gruppi.map(g => mediana(g.valori)), logaritmi, singoli })
    };
}
