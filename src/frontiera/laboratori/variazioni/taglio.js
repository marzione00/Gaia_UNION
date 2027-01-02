/** Dividere i nodi di un grafo in due gruppi tagliando più archi possibile, con il circuito QAOA. Le colonne dicono quanto spesso
 * esce ogni numero di archi tagliati, contro la scelta a caso. */
import { numero } from '../../calcolo.js';
import { miglioraQaoa, statoQaoa, tagli, taglioMedio } from '../../quantistica.js';
import { pulsante, sv } from '../comune.js';
import { colonneQ, postiPer } from '../oracolo/barre.js';
import { percento, quote } from '../punti.js';

export const titolo = 'QAOA: taglio massimo di un grafo';
export const predefiniti = { grafo: 'anello', strati: 1, gamma: 0.3, beta: 0.2 };
const giro = (n, r = 74, da = 0) =>
        Array.from({ length: n }, (_, k) => {
            const t = da + (2 * Math.PI * k) / n - Math.PI / 2;
            return [98 + r * Math.cos(t), 116 + r * Math.sin(t)];
        }),
    fila = n => Array.from({ length: n }, (_, k) => [k, (k + 1) % n]);
/** I grafi: dove stanno i nodi e quali archi li uniscono. */
export const GRAFI = {
    anello: { posti: giro(6), archi: fila(6) },
    dispari: { posti: giro(5), archi: fila(5) },
    casa: {
        posti: [
            [44, 178],
            [152, 178],
            [152, 100],
            [44, 100],
            [98, 46]
        ],
        archi: [...fila(4), [3, 4], [2, 4], [0, 2]]
    },
    cubo: {
        posti: [...giro(4, 86, Math.PI / 4), ...giro(4, 42, Math.PI / 4)],
        archi: [...fila(4), ...fila(4).map(([a, b]) => [a + 4, b + 4]), ...[0, 1, 2, 3].map(k => [k, k + 4])]
    }
};
/** Gli angoli migliori costano qualche decimo di secondo: si cercano una volta sola. */
const TROVATI = new Map();
function migliori(nome, strati) {
    const chiave = `${nome} ${strati}`;
    if (!TROVATI.has(chiave)) TROVATI.set(chiave, miglioraQaoa(GRAFI[nome].posti.length, GRAFI[nome].archi, strati));
    return TROVATI.get(chiave);
}

export function apri(q) {
    const { conf } = q;
    let { strati, gamma, beta } = conf;
    const angolo = v => numero(v, 2),
        cs = q.corsa('strati del circuito', strati, { min: 1, max: 4, al: v => (strati = v) }),
        cg = q.corsa('angolo del taglio, γ', gamma, {
            min: 0,
            max: 1.57,
            passo: 0.01,
            scritto: angolo,
            al: v => (gamma = v)
        }),
        cb = q.corsa('angolo del giro, β', beta, {
            min: 0,
            max: 1.57,
            passo: 0.01,
            scritto: angolo,
            al: v => (beta = v)
        });
    q.comandi.append(
        pulsante('Angoli migliori', () => {
            const m = migliori(conf.grafo, 1);
            strati = 1;
            [gamma] = m.gamma;
            [beta] = m.beta;
            cs.scrivi(1);
            cg.scrivi(gamma);
            cb.scrivi(beta);
            q.mostra();
        })
    );
    const conto = () => {
        const { posti, archi } = GRAFI[conf.grafo],
            n = posti.length,
            T = tagli(n, archi),
            massimo = Math.max(...T),
            m = strati > 1 ? migliori(conf.grafo, strati) : { gamma: [gamma], beta: [beta] },
            s = statoQaoa(n, T, m.gamma, m.beta),
            uscite = new Array(massimo + 1).fill(0),
            caso = new Array(massimo + 1).fill(0);
        T.forEach((c, x) => {
            uscite[c] += s.re[x] ** 2 + s.im[x] ** 2;
            caso[c] += 1 / T.length;
        });
        return { posti, archi, massimo, uscite, caso, media: taglioMedio(s, T), meglio: T.indexOf(massimo) };
    };
    return {
        disegna() {
            const { posti, archi, massimo, uscite: p, caso, media, meglio } = conto(),
                gruppo = k => (meglio >> k) & 1,
                F = postiPer(massimo + 1, [0, 1], { alto: 40, basso: 212, sinistra: 252, destra: 444 });
            for (const c of [cg, cb]) c.nodo.hidden = strati > 1;
            q.conti([
                ['taglio massimo', `${massimo} archi su ${archi.length}`],
                ['taglio medio di una lettura', numero(media, 2)],
                ['rapporto con il massimo', percento(media / massimo)],
                ['letture con il taglio massimo', percento(p[massimo])]
            ]);
            return {
                figura: [
                    sv('text', { x: 14, y: 20, class: 'tacca sinistra' }, 'un taglio massimo'),
                    ...archi.map(([a, b]) =>
                        sv('line', {
                            x1: posti[a][0].toFixed(1),
                            y1: posti[a][1].toFixed(1),
                            x2: posti[b][0].toFixed(1),
                            y2: posti[b][1].toFixed(1),
                            class: gruppo(a) === gruppo(b) ? 'ramo-q' : 'filo-c scelto'
                        })
                    ),
                    ...posti.map(([x, y], k) =>
                        sv('circle', {
                            cx: x.toFixed(1),
                            cy: y.toFixed(1),
                            r: 11,
                            class: `dato ${gruppo(k) ? 'due' : 'uno'}`
                        })
                    ),
                    sv('text', { x: 212, y: 20, class: 'tacca sinistra' }, 'probabilità di ogni taglio'),
                    ...quote(F, [0, 0.5, 1], v => percento(v, 0)),
                    ...colonneQ(F, caso, { classe: () => 'caso', larga: 0.9 }),
                    ...colonneQ(F, p, { classe: k => (k === massimo ? 'uno' : 'zero'), larga: 0.5 }),
                    ...p.map((_, k) => sv('text', { x: F.X(k).toFixed(1), y: 230, class: 'tacca' }, String(k))),
                    sv('text', { x: 444, y: 250, class: 'tacca destra' }, 'archi tagliati; larghe e grigie: a caso')
                ],
                alto: 262,
                bene: media / massimo > 0.95,
                frase:
                    media / massimo > 0.95
                        ? 'Quasi ogni lettura è un taglio ottimo: con questi strati il circuito vede tutto il grafo.'
                        : media / massimo < archi.length / 2 / massimo + 0.02
                          ? 'Per ora il circuito fa come una moneta: ogni arco è tagliato una volta su due.'
                          : 'Le letture si spostano verso i tagli grandi. Uno strato in più guarda un passo più lontano.'
            };
        },
        riparti() {
            ({ strati, gamma, beta } = conf);
            cs.scrivi(strati);
            cg.scrivi(gamma);
            cb.scrivi(beta);
        },
        stato: () => {
            const { media, massimo } = conto();
            return { grafo: conf.grafo, strati, gamma, beta, media, rapporto: media / massimo };
        }
    };
}
