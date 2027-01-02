/** Il lavoro di un campo lungo una curva: in alto il percorso fra le frecce, in basso F · r′ e l'area raccolta. */
import { campo, inTeX, lavoro, moto, potenza } from '../../analisi.js';
import { numero } from '../../calcolo.js';
import { fraEstremi } from '../comune.js';
import { pianoUguale } from '../livelli/mappa.js';
import { altezza, Piano } from '../piano.js';
import { frecce, vettore } from './frecce.js';

export const titolo = 'Lavoro di un campo lungo una curva';
export const predefiniti = {
    campo: ['-y', 'x'],
    curva: ['cos(t)', 'sin(t)'],
    t: [0, 6.283185307],
    x: [-1.9, 1.9],
    cy: 0,
    da: 1.2
};

const n3 = x => numero(x, 3);

export function apri(q) {
    const { conf } = q;
    let t = conf.da,
        P = null,
        F = null,
        spinta = null,
        sfondo = [],
        strada = [],
        totale = 0;
    const prepara = () => {
        const [a, b] = conf.t;
        P = pianoUguale(conf.x, conf.cy, { basso: 288 });
        F = campo(conf.campo);
        spinta = potenza(F, conf.curva);
        sfondo = frecce(P, F);
        strada = Array.from({ length: 241 }, (_, k) => moto(conf.curva, a + ((b - a) * k) / 240).punto);
        totale = lavoro(F, conf.curva, a, b);
    };
    prepara();
    const parte = fraEstremi(() => conf.t),
        corsaT = q.corsa('strada fatta', t, {
            ...parte,
            scritto: v => numero(parte.a(v) * 100, 0) + '%',
            al: v => (t = v)
        });

    function disegna() {
        const [a, b] = conf.t,
            { punto, velocita } = moto(conf.curva, t),
            forza = F.in(...punto),
            finora = lavoro(F, conf.curva, a, t, 60),
            S = new Piano([a, b], altezza(spinta, a, b, 0.2), { alto: 330, basso: 440 }),
            riempi = [
                [a, 0],
                ...Array.from({ length: 121 }, (_, k) => a + ((t - a) * k) / 120).map(s => [s, spinta(s)]),
                [t, 0]
            ],
            arrivato = parte.a(t) > 0.999,
            verso = spinta(t);
        q.conti([
            ['campo nel punto', `(${n3(forza[0])}; ${n3(forza[1])})`],
            ['F · r′ nel punto', n3(verso)],
            ['lavoro fin qui', n3(finora)],
            ['lavoro lungo tutta la curva', n3(totale)]
        ]);
        return {
            figura: [
                P.dentro(
                    ...sfondo,
                    P.spezzata(strada, 'curva'),
                    vettore(P, punto, velocita, 'av', { scala: 30, massima: 60 }),
                    vettore(P, punto, forza, 'v', { massima: 90 }),
                    P.punto(...punto, 'punto forte')
                ),
                P.assi().filter(e => e.tagName === 'text'),
                S.assi({ ny: 3 }),
                S.dentro(
                    S.spezzata(riempi, 'sotto', { chiusa: true }),
                    S.curva(spinta, 'curva'),
                    S.punto(t, verso, 'punto forte')
                )
            ],
            bene: arrivato,
            frase: arrivato
                ? `Percorsa tutta la curva, il campo ha fatto un lavoro ${n3(totale)}.`
                : Math.abs(verso) < 0.02
                  ? `Qui il campo è di traverso al percorso e il lavoro resta fermo a ${n3(finora)}.`
                  : verso > 0
                    ? `Qui il campo spinge nel verso del moto: il lavoro cresce, ed è arrivato a ${n3(finora)}.`
                    : `Qui il campo frena il moto: il lavoro cala, ed è arrivato a ${n3(finora)}.`
        };
    }

    return {
        disegna,
        riparti() {
            t = conf.da;
            prepara();
            corsaT.scrivi(t);
        },
        scritta: () =>
            `\\mathbf F=\\left(${conf.campo.map(inTeX).join(';\\;')}\\right)\\qquad\\mathbf r=\\left(${conf.curva.map(inTeX).join(';\\;')}\\right)`,
        stato: () => ({ t, finora: lavoro(F, conf.curva, conf.t[0], t), totale })
    };
}
