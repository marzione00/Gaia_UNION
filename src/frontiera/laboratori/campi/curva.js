/** Il moto lungo una curva: velocità, accelerazione e il cerchio che la segue più da vicino. */
import { inTeX, lunghezza, moto } from '../../analisi.js';
import { numero } from '../../calcolo.js';
import { fraEstremi } from '../comune.js';
import { pianoUguale } from '../livelli/mappa.js';
import { cerchio, vettore } from './frecce.js';

export const titolo = 'Curve parametriche: velocità e curvatura';
export const predefiniti = { curva: ['t', 't^2'], t: [-1.6, 1.6], x: [-2.4, 2.4], cy: 1, da: -0.6 };

const n3 = x => numero(x, 3),
    DRITTA = 1e-6;

export function apri(q) {
    const { conf } = q;
    let t = conf.da,
        P = null,
        strada = [];
    const prepara = () => {
        const [a, b] = conf.t;
        P = pianoUguale(conf.x, conf.cy);
        strada = Array.from({ length: 301 }, (_, k) => moto(conf.curva, a + ((b - a) * k) / 300).punto);
    };
    prepara();
    const corsaT = q.corsa('parametro t', t, {
        ...fraEstremi(() => conf.t),
        scritto: n3,
        al: v => (t = v)
    });

    function disegna() {
        const m = moto(conf.curva, t),
            [x, y] = m.punto,
            [a, b] = m.velocita,
            ferma = m.rapidita < DRITTA,
            dritta = !ferma && Math.abs(m.curvatura) < DRITTA,
            raggio = 1 / m.curvatura,
            fatti = strada.slice(0, Math.max(2, Math.round((300 * (t - conf.t[0])) / (conf.t[1] - conf.t[0])) + 1));
        q.conti([
            ['posizione', `(${n3(x)}; ${n3(y)})`],
            ['velocità', `(${n3(a)}; ${n3(b)})`],
            ['rapidità', n3(m.rapidita)],
            ['strada percorsa', n3(lunghezza(conf.curva, conf.t[0], t))],
            ['curvatura', ferma ? 'assente' : n3(m.curvatura)],
            ['raggio del cerchio', ferma ? 'assente' : dritta ? 'infinito' : n3(Math.abs(raggio))]
        ]);
        return {
            figura: [
                P.assi(),
                P.dentro(
                    P.spezzata(strada, 'curva passata'),
                    P.spezzata(fatti, 'curva'),
                    !dritta &&
                        !ferma &&
                        cerchio(P, [x - (raggio * b) / m.rapidita, y + (raggio * a) / m.rapidita], raggio, 'livella'),
                    vettore(P, m.punto, m.accelerazione, 'av'),
                    vettore(P, m.punto, m.velocita, 'v'),
                    P.punto(x, y, 'punto forte')
                )
            ],
            bene: false,
            frase: ferma
                ? `Qui la velocità è zero: il punto è fermo per un istante, e la strada può avere una punta.`
                : dritta
                  ? `Qui la curva va diritta: nessun cerchio la segue meglio della tangente.`
                  : `Qui la curva piega come un cerchio di raggio ${n3(Math.abs(raggio))}, percorsa con rapidità ${n3(m.rapidita)}.`
        };
    }

    return {
        disegna,
        riparti() {
            t = conf.da;
            prepara();
            corsaT.scrivi(t);
        },
        scritta: () => `\\mathbf r(t)=\\left(${conf.curva.map(inTeX).join(';\\;')}\\right)`,
        stato: () => ({ t, ...moto(conf.curva, t) })
    };
}
