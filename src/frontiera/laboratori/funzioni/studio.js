/** Una curva e, sotto, la sua derivata: dove la derivata è positiva la curva sale. */
import { derivata } from '../../analisi.js';
import { numero } from '../../calcolo.js';
import { altezza, Piano } from '../piano.js';

export const titolo = 'Studio di funzione: segno della derivata';
export const predefiniti = { f: 'x^3-3*x', x: [-2.5, 2.5], c: -1.5 };

const CURVATURA_ZERO = 1e-6;

/** Che cosa fa la curva nel punto, detto con la derivata prima e con la seconda. */
function descrizione(prima, seconda, ferma) {
    const moto = !Number.isFinite(prima)
        ? 'la derivata manca'
        : ferma
          ? 'la tangente è quasi orizzontale'
          : prima > 0
            ? 'la funzione cresce'
            : 'la funzione decresce';
    if (!Number.isFinite(seconda)) return moto;
    if (Math.abs(seconda) < CURVATURA_ZERO) return moto + ' e la curvatura è zero';
    return moto + (seconda > 0 ? ' e la curva piega verso l’alto' : ' e la curva piega verso il basso');
}

export function apri(q) {
    const { conf } = q;
    let c = conf.c;
    const punto = q.corsa('punto x', c, {
        min: conf.x[0],
        max: conf.x[1],
        passo: (conf.x[1] - conf.x[0]) / 200,
        scritto: x => numero(x, 3),
        al: v => (c = v)
    });

    function disegna() {
        const pendenza = x => derivata(q.albero, x),
            sopra = new Piano(conf.x, conf.y || altezza(q.f, ...conf.x), { alto: 12, basso: 228 }),
            sotto = new Piano(conf.x, conf.dy || altezza(pendenza, ...conf.x), { alto: 262, basso: 396 }),
            y = q.f(c),
            prima = pendenza(c),
            seconda = derivata(q.albero, c, 2),
            ferma = Math.abs(prima) < 0.02 * Math.max(1, Math.abs(sotto.y1 - sotto.y0) / 4),
            tratto = (conf.x[1] - conf.x[0]) * 0.13,
            fine = { passi: 700 };
        q.conti([
            ['valore f(x)', numero(y, 4)],
            ['derivata prima', numero(prima, 4)],
            ['derivata seconda', numero(seconda, 4)]
        ]);
        return {
            figura: [
                sopra.assi({ ny: 5 }),
                sopra.dentro(
                    sopra.curva(x => (pendenza(x) >= 0 ? q.f(x) : NaN), 'curva sale', fine),
                    sopra.curva(x => (pendenza(x) < 0 ? q.f(x) : NaN), 'curva scende', fine),
                    sopra.linea([c - tratto, y - prima * tratto], [c + tratto, y + prima * tratto], 'migliore'),
                    sopra.verticale(c, 'guida'),
                    sopra.punto(c, y, 'punto forte')
                ),
                sotto.assi({ ny: 3 }),
                sotto.dentro(
                    sotto.curva(pendenza, 'curva seconda', fine),
                    sotto.verticale(c, 'guida'),
                    sotto.punto(c, prima, 'punto')
                ),
                sopra.scritta(48, 26, 'f'),
                sotto.scritta(48, 276, 'f′')
            ],
            bene: ferma,
            frase: `In x = ${numero(c, 3)} ${descrizione(prima, seconda, ferma)}.`
        };
    }

    return {
        disegna,
        riparti() {
            c = conf.c;
            punto.scrivi(c);
        },
        stato: () => ({ c, derivata: derivata(q.albero, c), seconda: derivata(q.albero, c, 2) })
    };
}
