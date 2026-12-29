/** Gli stessi dati con classi di larghezza e inizio diversi, e la curva di densità: la forma che si vede dipende anche da chi
 * disegna. */
import { numero } from '../../calcolo.js';
import { densita, finestra, istogramma, larghezza } from '../../statistica.js';
import { casella, sv } from '../comune.js';
import { Piano } from '../piano.js';
import { assi, colonne, finestraDi } from '../punti.js';

export const titolo = 'Istogramma e densità: ampiezza delle classi';
export const predefiniti = {
    valori: [2, 3, 3, 4, 4, 4, 5, 5, 6, 7, 11, 12, 12, 13, 13, 14],
    larghezze: [0.5, 1, 2, 3, 4, 6, 8],
    largo: 2,
    spostate: 0,
    curva: false
};

export function apri(q) {
    const { conf } = q;
    let { largo, spostate, curva } = conf;
    const cl = q.corsa('larghezza delle classi', largo, {
            min: 0,
            max: conf.larghezze.length - 1,
            da: k => conf.larghezze[k],
            a: v => Math.max(0, conf.larghezze.indexOf(v)),
            scritto: v => numero(v, 2),
            al: v => (largo = v)
        }),
        cs = q.corsa('inizio spostato di', spostate, {
            min: 0,
            max: 0.9,
            passo: 0.1,
            scritto: v => `${numero(v, 1)} classi`,
            al: v => (spostate = v)
        });
    q.aggiungi(
        casella('Curva di densità', curva, v => {
            curva = v;
            q.mostra();
        })
    );
    const classi = () => istogramma(conf.valori, largo, spostate * largo),
        /** Un picco è una classe più alta della precedente e della seguente diversa. */
        picchi = I => {
            const h = [0, ...I.map(c => c.quanti).filter((n, i, v) => n !== v[i - 1]), 0];
            return h.filter((n, i) => i > 0 && i < h.length - 1 && n > h[i - 1] && n > h[i + 1]).length;
        };
    return {
        disegna() {
            const I = classi(),
                n = conf.valori.length,
                [x0, x1] = finestraDi(conf.valori, 0.1),
                passo = finestra(conf.valori),
                f = densita(conf.valori, passo),
                dens = c => c.quanti / n / largo,
                picco = Math.max(...I.map(dens), ...(curva ? conf.valori.map(f) : [])),
                P = new Piano([x0, x1], [0, picco * 1.06], { alto: 12, basso: 250, sinistra: 16, destra: 444 }),
                quanti = picchi(I);
            q.conti([
                ['classi', String(I.length)],
                ['dati nella classe più piena', String(Math.max(...I.map(c => c.quanti)))],
                ['picchi visibili', String(quanti)],
                ['larghezza di Freedman e Diaconis', numero(larghezza(conf.valori), 2)]
            ]);
            return {
                figura: [
                    ...colonne(P, I, { altezza: dens, scelta: () => true }),
                    curva ? P.curva(f, 'curva') : null,
                    ...assi(P),
                    ...conf.valori.map(v => sv('line', { x1: P.X(v), y1: 272, x2: P.X(v), y2: 284, class: 'fuscello' }))
                ],
                alto: 292,
                frase: `Classi larghe ${numero(largo, 2)}: ${quanti === 1 ? 'si vede un solo picco' : `si vedono ${quanti} picchi`}. I trattini in basso sono i dati, e restano gli stessi.`
            };
        },
        riparti() {
            ({ largo, spostate } = conf);
            cl.scrivi(largo);
            cs.scrivi(spostate);
        },
        stato: () => ({ largo, classi: classi().map(c => c.quanti), picchi: picchi(classi()) })
    };
}
