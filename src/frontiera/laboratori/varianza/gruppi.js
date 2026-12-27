/** Più gruppi uno accanto all'altro: quanto distano le medie, quanto si disperdono i dati attorno a ognuna. I due cursori
 * cambiano una cosa alla volta, e il rapporto F risponde. */
import { numero } from '../../calcolo.js';
import { anova, media } from '../../statistica.js';
import { sv } from '../comune.js';
import { Piano } from '../piano.js';
import { altezze, finestraDi, pallino, percento, scriviP, TINTE } from '../punti.js';

export const titolo = 'Varianza: fra i gruppi e dentro i gruppi';
export const predefiniti = {
    gruppi: [
        [5.1, 4.8, 5.6, 5.3],
        [6.0, 6.4, 5.7, 6.2],
        [5.5, 5.9, 5.2, 5.8]
    ],
    nomi: ['A', 'B', 'C'],
    fra: 1,
    dentro: 1
};

export function apri(q) {
    const { conf } = q;
    let { fra, dentro } = conf;
    const cursore = (nome, valore, al) =>
            q.corsa(nome, valore, { min: 0, max: 3, passo: 0.1, scritto: v => `per ${numero(v, 1)}`, al }),
        cf = cursore('distanza fra le medie', fra, v => (fra = v)),
        cd = q.corsa('dispersione dentro i gruppi', dentro, {
            min: 0.2,
            max: 3,
            passo: 0.1,
            scritto: v => `per ${numero(v, 1)}`,
            al: v => (dentro = v)
        }),
        /** I dati con le distanze dalla media generale e da quella del gruppo ingrandite separatamente. */
        dati = () => {
            const m = media(conf.gruppi.flat());
            return conf.gruppi.map(g => {
                const mg = media(g);
                return g.map(v => m + fra * (mg - m) + dentro * (v - mg));
            });
        };
    return {
        disegna() {
            const G = dati(),
                A = anova(G),
                k = G.length,
                P = new Piano([0, k], finestraDi(G.flat(), 0.1), { alto: 12, basso: 226, sinistra: 40, destra: 448 }),
                largo = 380,
                quota = A.quota * largo;
            q.conti([
                ['varianza fra i gruppi', numero(A.fra.mq, 3)],
                ['varianza dentro i gruppi', numero(A.dentro.mq, 3)],
                ['rapporto F', numero(A.fra.F, 2)],
                ['gradi di libertà', `${A.fra.gradi} e ${A.dentro.gradi}`],
                ['p', scriviP(A.fra.p)]
            ]);
            return {
                figura: [
                    P.orizzontale(A.media, 'livella'),
                    ...altezze(P),
                    ...G.flatMap((g, i) => [
                        ...g.map((v, j) =>
                            pallino({ x: P.X(i + 0.5) + ((j % 5) - 2) * 9, y: P.Y(v), r: 4.6 }, TINTE[i % 5])
                        ),
                        P.linea([i + 0.18, A.medie[i]], [i + 0.82, A.medie[i]], 'media-gruppo'),
                        sv('text', { x: P.X(i + 0.5), y: 244, class: 'tacca' }, conf.nomi[i])
                    ]),
                    sv('rect', {
                        x: 40,
                        y: 258,
                        width: Math.max(0, quota - 1).toFixed(1),
                        height: 16,
                        class: 'quota due'
                    }),
                    sv('rect', {
                        x: (40 + quota).toFixed(1),
                        y: 258,
                        width: (largo - quota).toFixed(1),
                        height: 16,
                        class: 'quota uno'
                    }),
                    sv('text', { x: 40, y: 290, class: 'tacca sinistra' }, `fra i gruppi ${percento(A.quota, 0)}`),
                    sv('text', { x: 40 + largo, y: 290, class: 'tacca destra' }, `dentro ${percento(1 - A.quota, 0)}`)
                ],
                alto: 300,
                bene: A.fra.p < 0.05,
                frase: `La varianza fra i gruppi è ${numero(A.fra.F, 2)} volte quella dentro i gruppi. Con gruppi uguali un rapporto così grande uscirebbe con probabilità ${scriviP(A.fra.p)}.`
            };
        },
        riparti() {
            ({ fra, dentro } = conf);
            cf.scrivi(fra);
            cd.scrivi(dentro);
        },
        stato: () => {
            const A = anova(dati());
            return { fra, dentro, F: A.fra.F, p: A.fra.p, quota: A.quota };
        }
    };
}
