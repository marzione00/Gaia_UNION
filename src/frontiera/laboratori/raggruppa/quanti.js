/** Quanti gruppi: la somma delle distanze cala sempre, la sagoma premia i gruppi staccati, il confronto con nuvole senza gruppi
 * dice quando il calo è soltanto geometria. */
import { kMedieMigliore, quantiGruppi, sagoma, scartoDalCaso } from '../../apprendimento.js';
import { numero } from '../../calcolo.js';
import { sv } from '../comune.js';
import { Piano } from '../piano.js';
import { assi, pallino, TINTE } from '../punti.js';
import { nuvola } from '../zone.js';
import { croce } from './medie.js';
import { FINESTRA, NUVOLE } from './nuvole.js';

export const titolo = 'Scelta del numero di gruppi: tre criteri';
export const predefiniti = { dati: 'tre', k: 2, massimo: 7 };

export function apri(q) {
    const { conf } = q;
    let { k } = conf,
        X,
        prove,
        S;
    const prepara = () => {
        X = NUVOLE[conf.dati]();
        S = scartoDalCaso(X, conf.massimo, { riferimenti: 20, seme: 1 });
        prove = Array.from({ length: conf.massimo }, (_, i) => {
            const K = kMedieMigliore(X, i + 1, { tentativi: 8, seme: 3 });
            return { ...K, sagoma: i ? sagoma(X, K.gruppi).media : null, scarto: S[i] };
        });
    };
    prepara();
    const c = q.corsa('quanti centri', k, { min: 1, max: conf.massimo, al: v => (k = v) });
    const consigli = () => ({
        sagoma: 2 + prove.slice(1).reduce((m, p, i, v) => (p.sagoma > v[m].sagoma ? i : m), 0),
        caso: quantiGruppi(S)
    });
    return {
        disegna() {
            const P = new Piano(...FINESTRA, { alto: 8, basso: 186, sinistra: 90, destra: 370 }),
                qui = prove[k - 1],
                C = consigli(),
                /** Un grafico piccolo con una fila di valori, uno per ogni k. */
                grafico = (nome, valori, [y0, y1], x0, tinta, barre = null) => {
                    const G = new Piano([0.5, conf.massimo + 0.5], [y0, y1], {
                        alto: 226,
                        basso: 312,
                        sinistra: x0,
                        destra: x0 + 124
                    });
                    const buoni = valori.map((v, i) => [i + 1, v]).filter(([, v]) => v !== null);
                    return [
                        sv('text', { x: x0, y: 214, class: `tacca sinistra nome-${tinta}` }, nome),
                        ...assi(G, { segni: prove.map((_, i) => i + 1) }),
                        ...(barre
                            ? buoni.map(([x, v], i) => G.linea([x, v - barre[i]], [x, v + barre[i]], 'baffo'))
                            : []),
                        G.spezzata(buoni, `spezzata ${tinta}`),
                        G.verticale(k, 'livella'),
                        ...buoni.map(([x, v]) => pallino({ x: G.X(x), y: G.Y(v), r: x === k ? 5 : 3 }, tinta))
                    ];
                },
                E = prove.map(p => p.inerzia),
                scarti = S.map(s => s.scarto),
                margine = Math.max(...S.map(s => s.incerto));
            q.conti([
                ['somma dei quadrati', numero(qui.inerzia, 1)],
                ['sagoma media', qui.sagoma === null ? 'manca, con un gruppo solo' : numero(qui.sagoma, 3)],
                ['distanza dal caso', `${numero(qui.scarto.scarto, 3)} ± ${numero(qui.scarto.incerto, 3)}`],
                ['consiglio della sagoma', String(C.sagoma)],
                ['consiglio del confronto con il caso', String(C.caso)]
            ]);
            return {
                figura: [
                    ...nuvola(
                        P,
                        X,
                        qui.gruppi.map(g => g % TINTE.length),
                        { r: 4 }
                    ),
                    ...qui.centri.map((x, m) => croce(P, x, TINTE[m % TINTE.length])),
                    ...grafico('somma dei quadrati', E, [0, E[0] * 1.05], 18, 'uno'),
                    ...grafico(
                        'sagoma',
                        prove.map(p => p.sagoma),
                        [0, 0.85],
                        168,
                        'tre'
                    ),
                    ...grafico(
                        'distanza dal caso',
                        scarti,
                        [Math.min(...scarti) - 2 * margine, Math.max(...scarti) + 2 * margine],
                        318,
                        'due',
                        S.map(s => s.incerto)
                    )
                ],
                alto: 336,
                bene: k === C.caso,
                frase:
                    C.caso === 1
                        ? `Il confronto con il caso consiglia un gruppo solo: qui dividere in ${Math.max(2, k)} taglia una nuvola unica. La sagoma, che parte da due, direbbe ${C.sagoma}.`
                        : k === C.caso
                          ? `Con ${k} gruppi il calo supera quello di una nuvola senza gruppi, e uno in più non aggiunge nulla di sicuro.`
                          : `La somma dei quadrati cala a ogni centro in più: da sola non dice dove fermarsi. Il confronto con il caso consiglia ${C.caso}.`
            };
        },
        riparti() {
            ({ k } = conf);
            prepara();
            c.scrivi(k);
        },
        stato: () => ({ k, ...consigli(), sagome: prove.map(p => p.sagoma), inerzie: prove.map(p => p.inerzia) })
    };
}
