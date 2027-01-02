/** Una fila di lanci, e dietro un dado che ogni tanto viene scambiato con uno truccato: quale era in gioco, lancio per lancio? */
import { nascosti } from '../../apprendimento.js';
import { numero } from '../../calcolo.js';
import { generatore } from '../../probabilita.js';
import { sv } from '../comune.js';
import { Piano } from '../piano.js';
import { altezze, percento } from '../punti.js';

export const titolo = 'Modello di Markov nascosto: stato di un dado';
export const predefiniti = { sei: 0.5, cambio: 0.08, lanci: 60, visti: 60, seme: 23 };

/** Il modello: due dadi, uno onesto e uno che dà 6 con probabilità `sei`; a ogni lancio si cambia con probabilità `cambio`. */
export const modello = ({ sei, cambio }) => ({
    inizio: [0.5, 0.5],
    passa: [
        [1 - cambio, cambio],
        [cambio, 1 - cambio]
    ],
    mostra: [new Array(6).fill(1 / 6), [...new Array(5).fill((1 - sei) / 5), sei]]
});
export function gioca(M, quanti, seme) {
    const r = generatore(seme),
        pesca = p => {
            let u = r(),
                k = 0;
            while (k < p.length - 1 && (u -= p[k]) >= 0) k++;
            return k;
        };
    const stati = [],
        segni = [];
    for (let t = 0; t < quanti; t++) {
        stati.push(pesca(t ? M.passa[stati[t - 1]] : M.inizio));
        segni.push(pesca(M.mostra[stati[t]]));
    }
    return { stati, segni };
}

export function apri(q) {
    const { conf } = q;
    let { sei, cambio, visti } = conf;
    const cs = q.corsa('probabilità del 6 col dado truccato', sei, {
            min: 17,
            max: 95,
            da: v => v / 100,
            a: v => 100 * v,
            scritto: v => numero(v, 2),
            al: v => (sei = v)
        }),
        cc = q.corsa('probabilità di scambio a ogni lancio', cambio, {
            min: 1,
            max: 50,
            da: v => v / 100,
            a: v => 100 * v,
            scritto: v => numero(v, 2),
            al: v => (cambio = v)
        }),
        cv = q.corsa('lanci già visti', visti, { min: 1, max: conf.lanci, al: v => (visti = v) });
    const conti = () => {
        const M = modello({ sei, cambio }),
            G = gioca(M, conf.lanci, conf.seme),
            H = nascosti(M, G.segni.slice(0, visti)),
            giusti = v => v.filter((s, t) => s === G.stati[t]).length;
        return {
            ...G,
            ...H,
            giusteDopo: giusti(H.tutti.map(p => +(p[1] > 0.5))),
            giusteSubito: giusti(H.finora.map(p => +(p[1] > 0.5))),
            giusteFila: giusti(H.strada)
        };
    };
    return {
        disegna() {
            const C = conti(),
                n = conf.lanci,
                P = new Piano([0, n], [0, 1], { alto: 84, basso: 214, sinistra: 44, destra: 448 }),
                fascia = (y, stati, nome) => [
                    sv('text', { x: 38, y: y + 10, class: 'tacca destra' }, nome),
                    ...stati.map((s, t) =>
                        sv('rect', {
                            x: P.X(t).toFixed(1),
                            y,
                            width: (P.X(1) - P.X(0) + 0.2).toFixed(1),
                            height: 13,
                            class: `quota ${s ? 'due' : 'spento'}`
                        })
                    )
                ];
            q.conti([
                ['indovinati lancio per lancio', `${C.giusteSubito} su ${visti}`],
                ['indovinati con il senno di poi', `${C.giusteDopo} su ${visti}`],
                ['indovinati dalla fila più probabile', `${C.giusteFila} su ${visti}`],
                ['adesso il dado è truccato con probabilità', percento(C.finora.at(-1)[1])]
            ]);
            return {
                figura: [
                    ...C.segni.map((s, t) =>
                        sv(
                            'text',
                            {
                                x: P.X(t + 0.5).toFixed(1),
                                y: t % 2 ? 34 : 20,
                                class: `tacca lancio${t >= visti ? ' futuro' : s === 5 ? ' sei' : ''}`
                            },
                            String(s + 1)
                        )
                    ),
                    ...fascia(48, C.stati, 'vero'),
                    ...altezze(P, 3),
                    P.spezzata(
                        C.finora.map((p, t) => [t + 0.5, p[1]]),
                        'spezzata uno sottile'
                    ),
                    P.spezzata(
                        C.tutti.map((p, t) => [t + 0.5, p[1]]),
                        'spezzata due'
                    ),
                    P.verticale(visti, 'livella'),
                    ...fascia(228, C.strada, 'fila'),
                    sv('text', { x: 44, y: 262, class: 'tacca sinistra nome-uno' }, 'solo con i lanci fino a lì'),
                    sv('text', { x: 230, y: 262, class: 'tacca sinistra nome-due' }, 'con tutti i lanci visti')
                ],
                alto: 276,
                bene: visti === n && C.giusteDopo >= 0.85 * n,
                frase:
                    sei < 0.21
                        ? 'Un dado truccato così poco somiglia a quello onesto: i lanci dicono quasi nulla, e la probabilità resta vicina a metà.'
                        : `Una serie di 6 alza il sospetto, e i lanci venuti dopo correggono i dubbi. Con il senno di poi, dadi indovinati: ${C.giusteDopo} su ${visti}.`
            };
        },
        riparti() {
            ({ sei, cambio, visti } = conf);
            cs.scrivi(sei);
            cc.scrivi(cambio);
            cv.scrivi(visti);
        },
        stato: () => {
            const { giusteDopo, giusteSubito, giusteFila } = conti();
            return { sei, cambio, visti, giusteDopo, giusteSubito, giusteFila };
        }
    };
}
