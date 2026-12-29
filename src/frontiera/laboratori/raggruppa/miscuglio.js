/** Due campane sovrapposte e un gruppo di dati senza etichette: a turno si stima quanto ogni dato appartiene a ognuna, poi le
 * campane si aggiustano. */
import { miscuglio } from '../../apprendimento.js';
import { numero } from '../../calcolo.js';
import { istogramma } from '../../statistica.js';
import { sv } from '../comune.js';
import { Piano } from '../piano.js';
import { assi, colonne, finestraDi, percento, TINTE } from '../punti.js';

export const titolo = 'Modelli a miscuglio: appartenenze e parametri';
export const predefiniti = {
    valori: [1, 1.2, 0.8, 1.1, 5, 5.3, 4.8, 5.1, 5.2, 4.6],
    largo: 0.5,
    inizio: [2, 4],
    unita: '',
    guarda: 3
};

export function apri(q) {
    const { conf } = q;
    let guarda = conf.guarda,
        passi,
        finestra;
    const P = q.passi({ ritmo: 600, nome: 'Giri' });
    const prepara = () => {
        finestra = finestraDi(conf.valori, 0.1);
        const larga = (finestra[1] - finestra[0]) / 6;
        passi = miscuglio(
            conf.valori,
            conf.inizio.map(m => ({ peso: 1 / conf.inizio.length, media: m, larga })),
            { giri: 60, minima: (finestra[1] - finestra[0]) / 200, tolleranza: 1e-5 }
        );
        P.nuovi(passi.length);
    };
    prepara();
    const cg = q.corsa('un dato da', 0, {
        min: 0,
        max: 100,
        da: k => finestra[0] + (k / 100) * (finestra[1] - finestra[0]),
        a: v => (100 * (v - finestra[0])) / (finestra[1] - finestra[0]),
        scritto: v => numero(v, 1),
        al: v => (guarda = v)
    });
    cg.scrivi(guarda);
    const campana = (c, x) =>
        (c.peso * Math.exp(-(((x - c.media) / c.larga) ** 2) / 2)) / (c.larga * Math.sqrt(2 * Math.PI));
    return {
        disegna() {
            const { campane, credibile } = passi[P.i],
                n = conf.valori.length,
                I = istogramma(conf.valori, conf.largo, 0),
                densita = c => c.quanti / (n * conf.largo),
                tetto = Math.max(...I.map(densita)) * 1.35,
                Q = new Piano(finestra, [0, tetto], { alto: 14, basso: 250, sinistra: 16, destra: 444 }),
                quote = campane.map(c => campana(c, guarda)),
                tutto = quote.reduce((s, v) => s + v, 0),
                unita = conf.unita ? ` ${conf.unita}` : '';
            q.conti([
                ...campane.map((c, k) => [
                    `campana ${k + 1}`,
                    `${percento(c.peso, 0)}, media ${numero(c.media, 1)}${unita}, larga ${numero(c.larga, 1)}`
                ]),
                ['logaritmo della verosimiglianza', numero(credibile, 2)],
                [`un dato di ${numero(guarda, 1)}${unita} appartiene alla prima`, percento(quote[0] / tutto, 0)]
            ]);
            return {
                figura: [
                    ...colonne(Q, I, { altezza: densita }),
                    ...campane.map((c, k) => Q.curva(x => campana(c, x), `spezzata ${TINTE[k]}`)),
                    Q.curva(x => campane.reduce((s, c) => s + campana(c, x), 0), 'curva-vera'),
                    ...assi(Q),
                    Q.verticale(guarda, 'livella'),
                    ...conf.valori.map((v, i) =>
                        sv('circle', {
                            cx: Q.X(v).toFixed(1),
                            cy: 284 + (i % 3) * 5,
                            r: 3.4,
                            class: `dato ${TINTE[passi[P.i].quote[i].indexOf(Math.max(...passi[P.i].quote[i]))]}`,
                            'fill-opacity': Math.max(0.25, 2 * Math.max(...passi[P.i].quote[i]) - 1).toFixed(2)
                        })
                    )
                ],
                alto: 304,
                bene: P.i === passi.length - 1,
                frase:
                    P.i === 0
                        ? 'Si parte da campane messe a caso. Ogni dato si divide fra loro, secondo quanto ognuna lo rende probabile.'
                        : P.i === passi.length - 1
                          ? `Dopo ${P.i} giri nulla cambia più: le due campane e i dati vanno d’accordo.`
                          : `Giro ${P.i}: le campane si sono spostate dove pesano i loro dati, e la verosimiglianza è salita a ${numero(credibile, 2)}.`
            };
        },
        riparti() {
            guarda = conf.guarda;
            prepara();
            cg.scrivi(guarda);
        },
        stato: () => ({
            giro: P.i,
            giri: passi.length - 1,
            campane: passi[P.i].campane,
            credibile: passi[P.i].credibile
        })
    };
}
