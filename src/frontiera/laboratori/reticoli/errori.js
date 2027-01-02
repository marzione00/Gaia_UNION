/** Un segreto di due numeri modulo 17, e le equazioni che lo descrivono con un errore di al più un'unità. Ogni casella è un
 * segreto possibile: aggiungere equazioni ne spegne quasi tutte. */
import { campioni, graduatoria, residui } from '../../quantistica.js';
import { casella, pulsante, sv } from '../comune.js';
import { inverso, resto } from '../../discreta/modulare.js';

export const titolo = 'Apprendimento con errori';
export const predefiniti = { segreto: [5, 12], equazioni: 3, disturbo: true, seme: 2 };
const M = 17,
    L = 15,
    [X0, Y0] = [30, 20],
    MASSIMO = 10;
/** Un'equazione come si scrive a mano: il coefficiente 1 si tace, lo 0 sparisce. */
const scritta = ({ a, b }) =>
    `${
        a
            .map((x, k) => (x ? `${x === 1 ? '' : x}${'xy'[k]}` : ''))
            .filter(Boolean)
            .join('+') || 0
    }≈${b}`;
/** Le due equazioni lette come esatte: la soluzione che si trova ignorando gli errori, o null se non ce n'è una sola. */
export function comeEsatte([{ a, b }, { a: c, b: d }]) {
    const det = resto(a[0] * c[1] - a[1] * c[0], M);
    if (!det) return null;
    const i = inverso(det, M);
    return [resto((b * c[1] - a[1] * d) * i, M), resto((a[0] * d - b * c[0]) * i, M)];
}

export function apri(q) {
    const { conf } = q;
    let { equazioni, disturbo, seme } = conf,
        scelto = null;
    const ce = q.corsa('equazioni conosciute', equazioni, { min: 1, max: MASSIMO, al: v => (equazioni = v) }),
        spunta = casella('con gli errori', disturbo, v => {
            disturbo = v;
            q.mostra();
        }),
        tutte = () => campioni({ q: M, segreto: conf.segreto, eta: disturbo ? 1 : 0, quanti: MASSIMO, seme });
    q.comandi.append(
        pulsante('Altre equazioni', () => {
            seme++;
            scelto = null;
            q.mostra();
        })
    );
    q.aggiungi(spunta);
    const caselle = {
        valori(disegno, evento) {
            const p = new DOMPoint(evento.clientX, evento.clientY).matrixTransform(disegno.getScreenCTM().inverse()),
                [i, j] = [Math.floor((p.x - X0) / L), Math.floor((p.y - Y0) / L)];
            return i >= 0 && i < M && j >= 0 && j < M ? [i, M - 1 - j] : null;
        }
    };
    return {
        disegna() {
            const E = tutte().slice(0, equazioni),
                G = graduatoria(E, M, disturbo ? 1 : 0),
                reggono = G.filter(g => g.regge),
                esatte = equazioni > 1 ? comeEsatte(E) : null,
                vero = esatte && esatte.every((x, k) => x === conf.segreto[k]),
                prova = scelto ?? (reggono.length === 1 ? reggono[0].s : null),
                R = prova && residui(E, prova, M),
                posto = ([x, y]) => ({ x: X0 + L * x, y: Y0 + L * (M - 1 - y) });
            q.conti([
                ['segreti che restano possibili', `${reggono.length} su ${M * M}`],
                [
                    'le prime due equazioni, prese per esatte',
                    equazioni < 2 ? 'ne serve un’altra' : esatte ? `(${esatte.join(', ')})` : 'nessuna soluzione unica'
                ],
                ['segreto vero', reggono.length === 1 ? `(${conf.segreto.join(', ')})` : 'ancora nascosto']
            ]);
            return {
                figura: [
                    ...G.map(g =>
                        sv('rect', {
                            ...posto(g.s),
                            width: L - 1,
                            height: L - 1,
                            rx: 2,
                            class: g.regge ? 'barra-q terzo' : 'corsia-q'
                        })
                    ),
                    esatte
                        ? sv('rect', { ...posto(esatte), width: L - 1, height: L - 1, rx: 2, class: 'filo-c scelto' })
                        : null,
                    prova
                        ? sv('rect', { ...posto(prova), width: L - 1, height: L - 1, rx: 2, class: 'anello-s' })
                        : null,
                    ...[0, 8, 16].flatMap(k => [
                        sv('text', { x: X0 + L * k + 7, y: Y0 + L * M + 15, class: 'tacca' }, String(k)),
                        sv('text', { x: X0 - 6, y: Y0 + L * (M - 1 - k) + 11, class: 'tacca destra' }, String(k))
                    ]),
                    sv('text', { x: 308, y: 24, class: 'tacca sinistra' }, 'equazioni modulo 17'),
                    ...E.flatMap(({ a, b }, k) => [
                        sv('text', { x: 308, y: 46 + 21 * k, class: 'tacca sinistra cifre-q' }, scritta({ a, b })),
                        R
                            ? sv(
                                  'text',
                                  {
                                      x: 448,
                                      y: 46 + 21 * k,
                                      class: `tacca destra ${Math.abs(R[k]) <= (disturbo ? 1 : 0) ? 'esito-si' : 'esito-no'}`
                                  },
                                  R[k] > 0 ? `+${R[k]}` : String(R[k]).replace('-', '−')
                              )
                            : null
                    ]),
                    sv('text', { x: 308, y: 272, class: 'tacca sinistra' }, 'verde: possibile'),
                    sv('text', { x: 308, y: 290, class: 'tacca sinistra nome-due' }, 'giallo: presa per esatta')
                ],
                alto: 300,
                toccato: caselle,
                bene: reggono.length === 1,
                frase: !disturbo
                    ? equazioni < 2
                        ? 'Un’equazione esatta lascia diciassette segreti. Con la seconda ne resta uno.'
                        : 'Senza errori due equazioni bastano, e si risolvono come a scuola.'
                    : reggono.length > 1
                      ? 'Gli errori lasciano molti segreti possibili. Aggiungi equazioni.'
                      : vero
                        ? 'Resta un segreto solo. Stavolta gli errori delle prime due equazioni erano nulli.'
                        : 'Resta un segreto solo, e chi ha preso le equazioni per esatte è finito altrove.'
            };
        },
        tocca(s) {
            scelto = s;
        },
        riparti() {
            ({ equazioni, disturbo, seme } = conf);
            scelto = null;
            ce.scrivi(equazioni);
            spunta.querySelector('input').checked = disturbo;
        },
        stato() {
            const E = tutte().slice(0, equazioni);
            return {
                equazioni,
                disturbo,
                seme,
                scelto,
                possibili: graduatoria(E, M, disturbo ? 1 : 0)
                    .filter(g => g.regge)
                    .map(g => g.s),
                esatte: equazioni > 1 ? comeEsatte(E) : null
            };
        }
    };
}
