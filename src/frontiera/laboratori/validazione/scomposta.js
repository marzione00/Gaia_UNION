/** Lo stesso esperimento rifatto duecento volte: quanto la curva media manca il bersaglio, quanto le curve ballano attorno alla
 * loro media, e la parte che nessuno può togliere. */
import { CURVE, scomponi } from '../../apprendimento.js';
import { numero } from '../../calcolo.js';
import { sv } from '../comune.js';
import { Piano } from '../piano.js';
import { altezze, assi } from '../punti.js';

export const titolo = 'Scomposizione dell’errore: distorsione e varianza';
export const predefiniti = { curva: 'onda', n: 12, rumore: 0.4, grado: 1 };
const GRADI = [0, 1, 2, 3, 4, 5, 6, 7],
    VOLTE = 200;

export function apri(q) {
    const { conf } = q;
    let { n, rumore, grado } = conf,
        prove;
    const prepara = () => {
        const x = Array.from({ length: n }, (_, k) => (k + 0.5) / n);
        prove = GRADI.map(g => scomponi({ vera: CURVE[conf.curva], x, rumore, grado: g, volte: VOLTE, seme: 11 }));
    };
    prepara();
    const cg = q.corsa('grado del polinomio', grado, { min: 0, max: 7, al: v => (grado = v) }),
        cr = q.corsa('rumore delle misure', rumore, {
            min: 0.1,
            max: 0.8,
            passo: 0.1,
            scritto: v => numero(v, 1),
            al: v => {
                rumore = v;
                prepara();
            }
        }),
        cn = q.corsa('punti per ogni prova', n, {
            min: 9,
            max: 40,
            al: v => {
                n = v;
                prepara();
            }
        });
    return {
        disegna() {
            const S = prove[grado],
                P = new Piano([0, 1], [-2.2, 2.2], { alto: 10, basso: 214 }),
                fila = (c, classe) =>
                    P.spezzata(
                        c.map((v, j) => [S.griglia[j], v]),
                        classe
                    ),
                minimo = prove.reduce((a, b) => (b.totale < a.totale ? b : a)),
                alto = Math.min(1.6, Math.max(...prove.map(p => p.totale)) * 1.05),
                B = new Piano([-0.6, 7.6], [0, alto], { alto: 258, basso: 372 }),
                torre = (p, k) => {
                    let da = 0;
                    return [
                        [p.rumore, 'spento'],
                        [p.distorsione, 'due'],
                        [p.varianza, 'uno']
                    ].map(([v, tinta]) => {
                        const r = B.rettangolo(
                            k - 0.32,
                            k + 0.32,
                            da,
                            Math.min(alto, da + v),
                            `quota ${tinta}${k === grado ? '' : ' lieve'}`
                        );
                        da = Math.min(alto, da + v);
                        return r;
                    });
                };
            q.conti([
                ['distorsione al quadrato', numero(S.distorsione, 3)],
                ['varianza', numero(S.varianza, 3)],
                ['rumore', numero(S.rumore, 3)],
                ['errore atteso su un dato nuovo', numero(S.totale, 3)]
            ]);
            return {
                figura: [
                    ...P.assi({ nx: 6, ny: 5 }),
                    ...P.dentro(
                        ...S.curve.slice(0, 40).map(c => fila(c, 'stecca')),
                        P.curva(CURVE[conf.curva], 'curva-vera'),
                        fila(S.medie, 'media-curve')
                    ),
                    ...altezze(B, 4),
                    ...prove.flatMap(torre),
                    ...assi(B, { segni: GRADI }),
                    ...[
                        ['varianza', 'uno'],
                        ['distorsione al quadrato', 'due'],
                        ['rumore', 'muto']
                    ].map(([t, c], k) =>
                        sv('text', { x: [52, 140, 320][k], y: 248, class: `tacca sinistra nome-${c}` }, t)
                    )
                ],
                alto: 396,
                bene: S === minimo,
                frase:
                    S === minimo
                        ? `Grado ${grado}: qui la somma dei tre pezzi è la più piccola, ${numero(S.totale, 3)}.`
                        : S.distorsione > S.varianza
                          ? `Grado ${grado}: le curve si somigliano e mancano tutte il bersaglio allo stesso modo. Pesa la distorsione.`
                          : `Grado ${grado}: in media le curve sono giuste, ma ognuna insegue il proprio rumore. Pesa la varianza.`
            };
        },
        riparti() {
            ({ n, rumore, grado } = conf);
            prepara();
            cg.scrivi(grado);
            cr.scrivi(rumore);
            cn.scrivi(n);
        },
        stato: () => ({
            grado,
            pezzi: prove.map(({ distorsione, varianza, totale }) => ({ distorsione, varianza, totale }))
        })
    };
}
