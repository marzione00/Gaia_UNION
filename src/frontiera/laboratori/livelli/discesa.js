/** La discesa lungo il gradiente: un punto di partenza, un passo η e il cammino verso una valle. */
import { discesa, gradiente, inTeX } from '../../analisi.js';
import { numero } from '../../calcolo.js';
import { PER_POTENZE } from '../comune.js';
import { mappa, pianoUguale } from './mappa.js';

export const titolo = 'Discesa del gradiente: scelta del passo';
export const predefiniti = { f: 'x^2+4*y^2', x: [-3, 3], cy: 0, x0: -2.5, y0: 1.5, eta: 0.1, passi: 20 };

const n3 = x => numero(x, 3),
    ARRIVATO = 0.01;

export function apri(q) {
    const { conf } = q;
    let { x0, y0, eta, passi } = conf,
        P = null,
        terreno = [];
    const prepara = () => {
        P = pianoUguale(conf.x, conf.cy);
        terreno = mappa(P, q.f, conf);
    };
    prepara();
    const corsaEta = q.corsa('passo η', eta, {
            min: -3,
            max: 0,
            passo: 0.02,
            ...PER_POTENZE,
            scritto: n3,
            al: v => (eta = v)
        }),
        corsaPassi = q.corsa('numero di passi', passi, { min: 0, max: 100, al: v => (passi = v) }),
        pendenza = punto => gradiente(q.albero, punto),
        cammino = () => discesa(pendenza, [x0, y0], eta, passi);

    function disegna() {
        const punti = cammino(),
            [x, y] = punti.at(-1),
            g = pendenza({ x, y }),
            norma = Math.hypot(g.x, g.y),
            scappato = punti.length <= passi || q.f(x, y) > q.f(x0, y0) + 1e-9;
        q.conti([
            ['valore alla partenza', n3(q.f(x0, y0))],
            ['valore all’arrivo', scappato && punti.length <= passi ? '∞' : n3(q.f(x, y))],
            ['posizione', `(${n3(x)}; ${n3(y)})`],
            ['lunghezza del gradiente', n3(norma)]
        ]);
        return {
            toccato: P,
            figura: [
                P.dentro(
                    ...terreno,
                    P.spezzata(punti, 'eulero chiara'),
                    ...punti.slice(1).map(([a, b]) => P.punto(a, b, 'passo chiaro', 3)),
                    P.punto(x0, y0, 'punto forte'),
                    P.punto(x, y, 'punto')
                ),
                P.assi().filter(e => e.tagName === 'text')
            ],
            bene: !scappato && norma < ARRIVATO,
            frase: scappato
                ? `Con η = ${n3(eta)} ogni passo scavalca la valle e finisce più in alto: la discesa si allontana.`
                : norma < ARRIVATO
                  ? `Dopo ${passi} passi il gradiente è quasi zero: la discesa è arrivata, con valore ${n3(q.f(x, y))}.`
                  : `Dopo ${passi} passi il valore è ${n3(q.f(x, y))}, e c’è ancora da scendere.`
        };
    }

    return {
        disegna,
        riparti() {
            ({ x0, y0, eta, passi } = conf);
            prepara();
            corsaEta.scrivi(eta);
            corsaPassi.scrivi(passi);
        },
        tocca([x, y]) {
            [x0, y0] = [x, y];
        },
        scritta: () => `f(x,y)=${inTeX(q.albero)}`,
        stato: () => ({ eta, passi, arrivo: cammino().at(-1) })
    };
}
