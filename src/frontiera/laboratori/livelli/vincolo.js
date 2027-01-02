/** Un vincolo sulla mappa: il punto cammina sulla curva, e sotto si legge la quota. Dove la quota è massima o minima i due
 * gradienti stanno sulla stessa retta. */
import { funzione, gradiente, inTeX, leggi } from '../../analisi.js';
import { numero } from '../../calcolo.js';
import { fraEstremi, freccia } from '../comune.js';
import { altezza, Piano } from '../piano.js';
import { livello, mappa, pianoUguale } from './mappa.js';

export const titolo = 'Estremi vincolati: condizione sui gradienti';
/** `g` è il vincolo g(x, y) = 0; `curva` la stessa curva percorsa da un parametro t. */
export const predefiniti = {
    f: 'x+y',
    g: 'x^2+y^2-1',
    curva: ['cos(t)', 'sin(t)'],
    t: [0, 6.283185307],
    x: [-1.9, 1.9],
    cy: 0,
    da: 0.4
};

const n3 = x => numero(x, 3),
    ALLINEATI = 1.5;

export function apri(q) {
    const { conf } = q;
    let t = conf.da,
        P = null,
        terreno = [],
        strada = null,
        vincolo = null;
    const prepara = () => {
        P = pianoUguale(conf.x, conf.cy, { basso: 288 });
        terreno = mappa(P, q.f, conf);
        vincolo = leggi(conf.g);
        strada = conf.curva.map(c => funzione(c, 't'));
    };
    prepara();
    const posto = s => strada.map(f => f(s)),
        parte = fraEstremi(() => conf.t, 0.0025),
        corsaT = q.corsa('posizione sul vincolo', t, {
            ...parte,
            scritto: v => numero(parte.a(v) * 100, 0) + '%',
            al: v => (t = v)
        });

    /** I due gradienti nel punto e l'angolo fra le loro rette, in gradi. */
    function gradienti() {
        const [x, y] = posto(t),
            f = gradiente(q.albero, { x, y }),
            g = gradiente(vincolo, { x, y }),
            seno = (f.x * g.y - f.y * g.x) / (Math.hypot(f.x, f.y) * Math.hypot(g.x, g.y));
        return {
            x,
            y,
            f,
            g,
            angolo: (Math.asin(Math.min(1, Math.abs(seno))) * 180) / Math.PI,
            lambda: (f.x * g.x + f.y * g.y) / (g.x ** 2 + g.y ** 2)
        };
    }
    function vettore({ x, y }, v, classe, lunga) {
        const norma = Math.hypot(v.x, v.y);
        if (norma < 1e-9) return null;
        const [a, b] = [P.X(x), P.Y(y)];
        return freccia(a, b, a + (v.x / norma) * lunga, b - (v.y / norma) * lunga, { classe, testa: 12 });
    }

    function disegna() {
        const qui = gradienti(),
            z = q.f(qui.x, qui.y),
            quota = s => q.f(...posto(s)),
            S = new Piano(conf.t, altezza(quota, ...conf.t, 0.2), { alto: 330, basso: 440 }),
            allineati = qui.angolo < ALLINEATI,
            tratto = Array.from({ length: 241 }, (_, k) => posto(conf.t[0] + ((conf.t[1] - conf.t[0]) * k) / 240));
        q.conti([
            ['quota f nel punto', n3(z)],
            ['angolo fra le rette dei gradienti', numero(qui.angolo, 1) + '°'],
            ...(allineati ? [['moltiplicatore λ', n3(qui.lambda)]] : [])
        ]);
        return {
            figura: [
                P.dentro(
                    ...terreno,
                    livello(P, q.f, z, 'isolinea viva'),
                    P.spezzata(tratto, 'curva'),
                    vettore(qui, qui.g, 'av', 46),
                    vettore(qui, qui.f, 'v', 70),
                    P.punto(qui.x, qui.y, 'punto forte')
                ),
                P.assi().filter(e => e.tagName === 'text'),
                S.assi({ ny: 3 }).filter(e => !e.classList.contains('tacca') || e.classList.contains('destra')),
                S.dentro(S.curva(quota, 'curva'), S.verticale(t, 'guida'), S.punto(t, z, 'punto forte'))
            ],
            bene: allineati,
            frase: allineati
                ? `I due gradienti sono sulla stessa retta: qui la quota, ${n3(z)}, è ferma lungo il vincolo.`
                : `La quota è ${n3(z)}. I gradienti formano un angolo di ${numero(qui.angolo, 0)}°: spostandosi sul vincolo la quota cambia ancora.`
        };
    }

    return {
        disegna,
        riparti() {
            t = conf.da;
            prepara();
            corsaT.scrivi(t);
        },
        scritta: () => `f=${inTeX(q.albero)}\\qquad g=${inTeX(vincolo)}=0`,
        stato: () => ({ t, ...gradienti() })
    };
}
