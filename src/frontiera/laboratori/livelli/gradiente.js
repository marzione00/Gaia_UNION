/** Il gradiente sulla mappa e, sotto, il profilo del terreno lungo una direzione scelta. */
import { gradiente, hessiana, inTeX, natura } from '../../analisi.js';
import { numero } from '../../calcolo.js';
import { fraEstremi, freccia } from '../comune.js';
import { altezza, Piano } from '../piano.js';
import { livello, mappa, pianoUguale } from './mappa.js';

export const titolo = 'Gradiente e curve di livello';
/** `angolo` è la direzione del profilo in gradi; `libera: false` toglie il profilo e il suo cursore. */
export const predefiniti = { f: 'x^2+y^2', x: [-3, 3], cy: 0, x0: 1.5, y0: 1, angolo: 0, libera: true };

const n3 = x => numero(x, 3),
    n4 = x => numero(x, 4),
    QUASI_ZERO = 0.02,
    NOMI = {
        minimo: 'un minimo: il terreno sale in ogni direzione',
        massimo: 'un massimo: il terreno scende in ogni direzione',
        sella: 'una sella: sale in certe direzioni e scende in altre'
    };

export function apri(q) {
    const { conf } = q;
    let { x0, y0, angolo } = conf,
        P = null,
        terreno = [];
    const prepara = () => {
        P = pianoUguale(conf.x, conf.cy, { basso: 288 });
        terreno = mappa(P, q.f, conf);
    };
    prepara();
    const corsaX = q.corsa('punto x', x0, { ...fraEstremi(() => [P.x0, P.x1]), scritto: n3, al: v => (x0 = v) }),
        corsaY = q.corsa('punto y', y0, { ...fraEstremi(() => [P.y0, P.y1]), scritto: n3, al: v => (y0 = v) }),
        corsaAngolo = q.corsa('direzione', angolo, {
            min: 0,
            max: 360,
            passo: 5,
            scritto: v => numero(v, 0) + '°',
            al: v => (angolo = v)
        });
    corsaAngolo.nodo.hidden = !conf.libera;

    /** Una freccia dal punto, lunga in proporzione al vettore e mai fuori misura. */
    function vettore([a, b], classe, lunga) {
        const norma = Math.hypot(a, b),
            L = Math.min(110, Math.max(26, lunga ?? norma * 34)),
            [x, y] = [P.X(x0), P.Y(y0)];
        return norma < QUASI_ZERO
            ? null
            : freccia(x, y, x + (a / norma) * L, y - (b / norma) * L, { classe, testa: 12 });
    }

    /** La sezione del terreno lungo la direzione u, con la retta di pendenza Dᵤf. */
    function profilo(u, pendenza) {
        const lungo = (conf.x[1] - conf.x[0]) / 3,
            taglio = t => q.f(x0 + t * u[0], y0 + t * u[1]),
            S = new Piano([-lungo, lungo], altezza(taglio, -lungo, lungo, 0.2), { alto: 330, basso: 440 }),
            z = q.f(x0, y0);
        return [
            S.assi({ ny: 3 }),
            S.dentro(
                S.curva(taglio, 'curva'),
                S.linea([-lungo, z - pendenza * lungo], [lungo, z + pendenza * lungo], 'migliore'),
                S.punto(0, z, 'punto forte')
            )
        ];
    }

    function disegna() {
        const z = q.f(x0, y0),
            { x: fx, y: fy } = gradiente(q.albero, { x: x0, y: y0 }),
            norma = Math.hypot(fx, fy),
            u = [Math.cos((angolo * Math.PI) / 180), Math.sin((angolo * Math.PI) / 180)],
            pendenza = fx * u[0] + fy * u[1],
            piatto = norma < QUASI_ZERO,
            tipo = piatto && natura(hessiana(q.albero, { x: x0, y: y0 })),
            dove = `In (${n3(x0)}; ${n3(y0)})`;
        q.conti([
            ['valore f', n4(z)],
            ['derivata parziale in x', n4(fx)],
            ['derivata parziale in y', n4(fy)],
            ['lunghezza del gradiente', n4(norma)],
            ...(conf.libera ? [['pendenza nella direzione scelta', n4(pendenza)]] : [])
        ]);
        return {
            toccato: P,
            figura: [
                P.dentro(
                    ...terreno,
                    livello(P, q.f, z, 'isolinea viva'),
                    conf.libera && vettore(u, 'av', 52),
                    vettore([fx, fy], 'v'),
                    P.punto(x0, y0, 'punto forte')
                ),
                P.assi().filter(e => e.tagName === 'text'),
                conf.libera && profilo(u, pendenza)
            ],
            bene: !!tipo,
            frase: piatto
                ? `${dove} il gradiente è quasi zero: ${tipo ? NOMI[tipo] : 'il criterio delle derivate seconde tace'}.`
                : `${dove} la salita più ripida va verso ${numero(((Math.atan2(fy, fx) * 180) / Math.PI + 360) % 360, 0)}° con pendenza ${n3(norma)}, perpendicolare alla curva di livello.`
        };
    }

    return {
        disegna,
        riparti() {
            ({ x0, y0, angolo } = conf);
            prepara();
            corsaX.scrivi(x0);
            corsaY.scrivi(y0);
            corsaAngolo.scrivi(angolo);
        },
        tocca([x, y]) {
            [x0, y0] = [x, y];
            corsaX.scrivi(x0);
            corsaY.scrivi(y0);
        },
        scritta: () => `f(x,y)=${inTeX(q.albero)}`,
        stato: () => ({ x0, y0, angolo, gradiente: gradiente(q.albero, { x: x0, y: y0 }) })
    };
}
