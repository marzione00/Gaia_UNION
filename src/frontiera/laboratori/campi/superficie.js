/** Un foglio di parametri piegato nello spazio: un quadratino di (u, v) diventa un piccolo parallelogramma, con il suo
 * vettore perpendicolare e la sua area. */
import { estensione, funzione, pezzo } from '../../analisi.js';
import { numero } from '../../calcolo.js';
import { fraEstremi, freccia } from '../comune.js';
import { Spazio } from '../spazio.js';

export const titolo = 'Superfici parametriche: area e vettore normale';
/** `maglie` dice in quante parti si divide il foglio; `scatola` la parte di spazio che si vede, e
 * `quote` l'altezza quando è diversa. */
export const predefiniti = {
    mappa: ['sin(u)*cos(v)', 'sin(u)*sin(v)', 'cos(u)'],
    nomi: ['θ', 'φ'],
    u: [0, 3.141592654],
    v: [0, 6.283185307],
    scatola: [-1.2, 1.2],
    quote: undefined,
    maglie: [16, 32],
    cella: [5, 24],
    giro: 30,
    zoom: 1.6,
    tex: '\\mathbf r=(\\sin\\theta\\cos\\varphi;\\;\\sin\\theta\\sin\\varphi;\\;\\cos\\theta)'
};

const n4 = x => numero(x, 4),
    LUCE = [0.35, -0.55, 0.76],
    /** Dal blu scuro delle facce di taglio al chiaro di quelle rivolte alla luce. */
    tinta = luce => `rgb(${[34, 58, 104].map((c, k) => Math.round(c + ([134, 176, 240][k] - c) * luce)).join(' ')})`;

export function apri(q) {
    const { conf } = q;
    let [i, j] = conf.cella,
        { giro } = conf,
        r = null,
        facce = [],
        totale = 0;
    const passi = () => [(conf.u[1] - conf.u[0]) / conf.maglie[0], (conf.v[1] - conf.v[0]) / conf.maglie[1]];
    /** Le facce del foglio con la luce che ricevono: si calcolano una volta, poi girano. */
    const prepara = () => {
        const [du, dv] = passi();
        r = conf.mappa.map(c => funzione(c, 'u', 'v'));
        const punto = (a, b) => r.map(f => f(conf.u[0] + a * du, conf.v[0] + b * dv));
        facce = [];
        for (let a = 0; a < conf.maglie[0]; a++)
            for (let b = 0; b < conf.maglie[1]; b++) {
                const { normale, fattore } = pezzo(conf.mappa, conf.u[0] + (a + 0.5) * du, conf.v[0] + (b + 0.5) * dv),
                    luce = Math.abs(normale.reduce((s, n, k) => s + (n / (fattore || 1)) * LUCE[k], 0));
                facce.push({
                    a,
                    b,
                    centro: punto(a + 0.5, b + 0.5),
                    bordo: [punto(a, b), punto(a + 1, b), punto(a + 1, b + 1), punto(a, b + 1)],
                    luce
                });
            }
        totale = estensione(conf.mappa, conf.u, conf.v);
    };
    prepara();
    const corsaU = q.corsa('riga del foglio', i, {
            ...fraEstremi(() => [0, conf.maglie[0] - 1]),
            scritto: v => numero(Math.round(v) + 1, 0),
            al: v => (i = Math.round(v))
        }),
        corsaV = q.corsa('colonna del foglio', j, {
            ...fraEstremi(() => [0, conf.maglie[1] - 1]),
            scritto: v => numero(Math.round(v) + 1, 0),
            al: v => (j = Math.round(v))
        }),
        corsaGiro = q.corsa('gira la vista', giro, {
            min: 0,
            max: 355,
            passo: 5,
            scritto: v => numero(v, 0) + '°',
            al: v => (giro = v)
        });
    const scelta = () => {
        const [du, dv] = passi(),
            u = conf.u[0] + (i + 0.5) * du,
            v = conf.v[0] + (j + 0.5) * dv;
        return { u, v, du, dv, ...pezzo(conf.mappa, u, v) };
    };

    function disegna() {
        const lati = conf.scatola,
            S = new Spazio(
                { x: lati, y: lati, z: conf.quote || lati },
                { giro, uguali: true, alza: 24, zoom: conf.zoom }
            ),
            { u, v, du, dv, normale, fattore } = scelta(),
            qui = r.map(f => f(u, v)),
            punta = qui.map((p, k) => p + (normale[k] / (fattore || 1)) * (lati[1] - lati[0]) * 0.22),
            [x1, y1] = S.proietta(qui),
            [x2, y2] = S.proietta(punta);
        q.conti([
            [`${conf.nomi[0]}, ${conf.nomi[1]}`, `${numero(u, 3)}; ${numero(v, 3)}`],
            ['area del quadratino sul foglio', n4(du * dv)],
            ['fattore di area', n4(fattore)],
            ['area del pezzo nello spazio', n4(fattore * du * dv)],
            ['area di tutta la superficie', n4(totale)]
        ]);
        return {
            figura: [
                facce
                    .map(f => [S.proietta(f.centro)[2], f])
                    .sort((a, b) => b[0] - a[0])
                    .map(([, f]) =>
                        S.faccia(f.bordo, f.a === i && f.b === j ? 'foglio scelto' : 'foglio', { fill: tinta(f.luce) })
                    ),
                freccia(x1, y1, x2, y2, { classe: 'v', testa: 11 })
            ],
            bene: false,
            frase: `Portato nello spazio, il quadratino del foglio ha l’area moltiplicata per ${numero(fattore, 3)}; la freccia gli è perpendicolare.`
        };
    }

    return {
        disegna,
        riparti() {
            [i, j] = conf.cella;
            ({ giro } = conf);
            prepara();
            corsaU.scrivi(i);
            corsaV.scrivi(j);
            corsaGiro.scrivi(giro);
        },
        scritta: () => conf.tex,
        stato: () => ({ i, j, giro, totale, ...scelta() })
    };
}
