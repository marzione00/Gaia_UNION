/** Una probabilità che sale lungo una misura: posizione e ripidezza si muovono a mano, e la sorpresa media dice quanto la curva
 * va d'accordo con le risposte viste. */
import { logistica, PETALI, sigmoide, sorpresa } from '../../apprendimento.js';
import { numero } from '../../calcolo.js';
import { pulsante } from '../comune.js';
import { Piano } from '../piano.js';
import { altezze, assi, nomiAssi, pallino, percento } from '../punti.js';

export const titolo = 'Classificazione: una probabilità che sale';
export const predefiniti = {
    x: PETALI.flat().map(p => p[1]),
    y: PETALI.flatMap((g, k) => g.map(() => k)),
    nome: 'larghezza del petalo (cm)',
    classe: 'virginica',
    mezzo: 1.4,
    ripida: 3,
    fascia: null
};

export function apri(q) {
    const { conf } = q;
    let { mezzo, ripida } = conf,
        M,
        finestra;
    const prepara = () => {
        const [a, b] = [Math.min(...conf.x), Math.max(...conf.x)];
        finestra = conf.fascia ?? [a - (b - a) * 0.08, b + (b - a) * 0.08];
        M = logistica(
            conf.x.map(v => [1, v]),
            conf.y
        );
    };
    prepara();
    const passo = () => (finestra[1] - finestra[0]) / 200,
        cm = q.corsa('dove vale metà', 0, {
            min: 0,
            max: 200,
            da: k => finestra[0] + k * passo(),
            a: v => Math.round((v - finestra[0]) / passo()),
            scritto: v => numero(v, 2),
            al: v => (mezzo = v)
        }),
        cr = q.corsa('ripidezza', ripida, {
            min: -10,
            max: 60,
            passo: 1,
            da: k => (10 ** (k / 30) * 4) / (finestra[1] - finestra[0]),
            a: v => Math.round(30 * Math.log10((v * (finestra[1] - finestra[0])) / 4)),
            scritto: v => numero(v, 2),
            al: v => (ripida = v)
        });
    cm.scrivi(mezzo);
    q.aggiungi(
        pulsante('Trova la curva migliore', () => {
            mezzo = -M.b[0] / M.b[1];
            ripida = M.b[1];
            cm.scrivi(mezzo);
            cr.scrivi(ripida);
            q.mostra();
        })
    );
    const b = () => [-mezzo * ripida, ripida],
        media = () =>
            sorpresa(
                conf.x.map(v => [1, v]),
                conf.y,
                b()
            );
    return {
        disegna() {
            const P = new Piano(finestra, [-0.12, 1.12], { alto: 12, basso: 286 }),
                p = v => sigmoide(ripida * (v - mezzo)),
                qui = media(),
                sotto = conf.x.map(() => 0),
                posti = conf.x.map((v, i) => {
                    // i valori ripetuti si impilano verso l'interno
                    const k = conf.x.slice(0, i).filter((w, j) => w === v && conf.y[j] === conf.y[i]).length;
                    sotto[i] = k;
                    return conf.y[i] ? 1.06 - k * 0.022 : -0.06 + k * 0.022;
                }),
                sbagliati = conf.x.filter((v, i) => p(v) >= 0.5 !== !!conf.y[i]).length,
                ottima = qui < M.sorpresa + 0.0005;
            q.conti([
                ['sorpresa media', numero(qui, 4)],
                ['la più piccola possibile', numero(M.sorpresa, 4)],
                ['sbagliati con soglia a metà', `${sbagliati} su ${conf.x.length}`],
                ['coefficienti', `${numero(b()[0], 2)}; ${numero(b()[1], 2)}`]
            ]);
            return {
                figura: [
                    ...altezze(new Piano(finestra, [-0.12, 1.12], { alto: 12, basso: 286 }), 6).filter(
                        n => !/−0|1,2/.test(n.textContent)
                    ),
                    P.verticale(mezzo, 'livella'),
                    ...assi(P),
                    ...P.dentro(P.curva(p, 'migliore')),
                    ...conf.x.map((v, i) =>
                        pallino({ x: P.X(v), y: P.Y(posti[i]), r: 3.6 }, `${conf.y[i] ? 'due' : 'uno'} pallido`)
                    ),
                    ...nomiAssi(P, [conf.nome, `probabilità di «${conf.classe}»`])
                ],
                alto: 312,
                bene: ottima,
                frase: ottima
                    ? `Questa è la curva più credibile: metà a ${numero(mezzo, 2)}, e nel punto più ripido la probabilità sale di ${percento(ripida / 40, 1)} ogni decimo.`
                    : `Sorpresa media ${numero(qui, 4)}. Ogni risposta pesa quanto era ritenuta improbabile: poche certezze sbagliate costano molto.`
            };
        },
        riparti() {
            ({ mezzo, ripida } = conf);
            prepara();
            cm.scrivi(mezzo);
            cr.scrivi(ripida);
        },
        stato: () => ({ mezzo, ripida, sorpresa: media(), minima: M.sorpresa })
    };
}
