/** Il limite come sfida: una tolleranza ε attorno al valore proposto e la distanza δ che basta a rispettarla. */
import { delta } from '../../analisi.js';
import { numero } from '../../calcolo.js';
import { el, numerico, PER_POTENZE } from '../comune.js';
import { altezza, Piano } from '../piano.js';

export const titolo = 'Limite di una funzione: verifica della definizione';
export const predefiniti = { f: 'sin(x)/x', x: [-6, 6], y: [-0.5, 1.5], c: 0, L: 1, eps: 0.3 };

export function apri(q) {
    const { conf } = q;
    let eps = conf.eps,
        limite = conf.L;
    const tolleranza = q.corsa('tolleranza ε', eps, {
            min: -3,
            max: 0.3,
            passo: 0.02,
            ...PER_POTENZE,
            scritto: x => numero(x, 3),
            al: v => (eps = v)
        }),
        proposto = numerico('limite proposto L', limite, {
            min: -50,
            max: 50,
            passo: 0.1,
            al: v => {
                limite = v;
                q.mostra();
            }
        });
    q.comandi.append(el('label', { class: 'lab-campo' }, el('span', {}, 'limite proposto L'), proposto.nodo));

    function distanza() {
        const raggio = Math.min(conf.c - conf.x[0], conf.x[1] - conf.c);
        return delta(q.f, conf.c, limite, eps, raggio, conf.lato || 0);
    }

    /** La fascia verticale delle x più vicine di δ, da una parte sola se il limite è laterale. */
    function fasciaX(piano, d) {
        const da = conf.lato > 0 ? conf.c : conf.c - d,
            a = conf.lato < 0 ? conf.c : conf.c + d;
        return piano.rettangolo(da, a, piano.y0, piano.y1, 'fascia-x');
    }

    function disegna() {
        const piano = new Piano(conf.x, conf.y || altezza(q.f, ...conf.x)),
            d = distanza(),
            nelPunto = q.f(conf.c),
            esiste = Number.isFinite(nelPunto),
            e = numero(eps, 4),
            c = numero(conf.c, 3),
            L = numero(limite, 3);
        q.conti([
            ['tolleranza ε', e],
            ['distanza δ trovata', d > 0 ? numero(d, 4) : 'nessuna'],
            ['valore della funzione nel punto', esiste ? numero(nelPunto, 4) : 'assente']
        ]);
        return {
            figura: [
                piano.assi(),
                piano.dentro(
                    piano.rettangolo(...conf.x, limite - eps, limite + eps, 'fascia-y'),
                    d > 0 && fasciaX(piano, d),
                    piano.orizzontale(limite, 'livella'),
                    piano.curva(q.f, 'curva', { passi: 1200 }),
                    piano.punto(conf.c, limite, 'buco'),
                    esiste && piano.punto(conf.c, nelPunto, 'punto')
                )
            ],
            bene: d > 0,
            frase:
                d > 0
                    ? `Con ε = ${e} basta δ = ${numero(d, 4)}: per ogni x più vicino di così a ${c}, e diverso da ${c}, la curva resta nella fascia attorno a ${L}.`
                    : `Con ε = ${e} ogni δ fallisce: vicino quanto si vuole a ${c} la curva esce dalla fascia attorno a ${L}.`
        };
    }

    return {
        disegna,
        riparti() {
            limite = conf.L;
            eps = conf.eps;
            proposto.scrivi(limite);
            tolleranza.scrivi(eps);
        },
        stato: () => ({ eps, L: limite, delta: distanza() })
    };
}
