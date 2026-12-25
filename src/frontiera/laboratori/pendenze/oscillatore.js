/** L'oscillatore nel tempo: libero, smorzato, spinto da una forza periodica. */
import { aRegime, oscillatore, traiettoria } from '../../analisi.js';
import { numero, numeroTeX } from '../../calcolo.js';
import { Piano } from '../piano.js';

export const titolo = 'Un oscillatore, dalla corda alla risonanza';
/** Con `forza` diversa da zero compare il cursore della frequenza della spinta. */
export const predefiniti = { omega: 1, gamma: 0.1, forza: 0, frequenza: 1, t: 40, x0: 1, v0: 0 };

const n3 = x => numero(x, 3);

/** Come si comporta l'oscillatore lasciato a sé stesso. */
function regime(gamma, omega) {
    if (gamma < 1e-9) return 'Senza smorzamento l’oscillazione dura per sempre, sempre ampia uguale.';
    if (Math.abs(gamma - omega) < 0.011)
        return 'Smorzamento critico: torna all’equilibrio nel minor tempo, senza oscillare.';
    if (gamma > omega) return 'Smorzamento forte: torna all’equilibrio piano, senza oscillare.';
    const periodo = (2 * Math.PI) / Math.sqrt(omega ** 2 - gamma ** 2);
    return `Oscilla con periodo ${n3(periodo)}, e a ogni periodo l’ampiezza si riduce al ${numero(100 * Math.exp(-gamma * periodo), 1)}%.`;
}

export function apri(q) {
    const { conf } = q;
    let { gamma, frequenza } = conf;
    const corsaGamma = q.corsa('smorzamento γ', gamma, {
            min: 0,
            max: 2,
            passo: 0.01,
            scritto: x => numero(x, 2),
            al: v => (gamma = v)
        }),
        corsaFrequenza = q.corsa('frequenza della spinta Ω', frequenza, {
            min: 0.1,
            max: 2.5,
            passo: 0.01,
            scritto: x => numero(x, 2),
            al: v => (frequenza = v)
        });
    corsaFrequenza.nodo.hidden = !conf.forza;
    const dati = () => ({ omega: conf.omega, gamma, forza: conf.forza, frequenza }),
        moto = () => traiettoria(oscillatore(dati()), 0, [conf.x0, conf.v0], conf.t, { passi: 1600 });

    function disegna() {
        const punti = moto(),
            massimo = Math.max(1, ...punti.map(([, x]) => Math.abs(x))),
            P = new Piano([0, conf.t], [-massimo * 1.1, massimo * 1.1]),
            ampiezza = conf.forza ? aRegime(dati()) : 0,
            aRiposo = conf.forza / conf.omega ** 2,
            involucro = s => P.curva(t => s * Math.exp(-gamma * t), 'guida');
        q.conti([
            ['posizione alla fine', n3(punti.at(-1)[1])],
            ['massima distanza raggiunta', n3(massimo)],
            ...(conf.forza
                ? [
                      ['ampiezza a regime', Number.isFinite(ampiezza) ? n3(ampiezza) : 'cresce sempre'],
                      [
                          'rispetto a una spinta ferma',
                          Number.isFinite(ampiezza) ? `${numero(ampiezza / aRiposo, 2)}×` : '∞'
                      ]
                  ]
                : [])
        ]);
        return {
            figura: [
                P.assi(),
                P.dentro(
                    !conf.forza && gamma < conf.omega && [involucro(1), involucro(-1)],
                    conf.forza &&
                        Number.isFinite(ampiezza) &&
                        [ampiezza, -ampiezza].map(a => P.orizzontale(a, 'livella')),
                    P.spezzata(
                        punti.map(([t, x]) => [t, x]),
                        'curva'
                    )
                )
            ],
            bene: !conf.forza && Math.abs(gamma - conf.omega) < 0.011,
            frase: !conf.forza
                ? regime(gamma, conf.omega)
                : Number.isFinite(ampiezza)
                  ? `Spinta con frequenza ${numero(frequenza, 2)}, a regime l’oscillazione è ampia ${n3(ampiezza)}.`
                  : 'La spinta ha la stessa frequenza dell’oscillatore e nulla la smorza: l’ampiezza cresce sempre.'
        };
    }

    return {
        disegna,
        riparti() {
            ({ gamma, frequenza } = conf);
            corsaGamma.scrivi(gamma);
            corsaFrequenza.scrivi(frequenza);
            corsaFrequenza.nodo.hidden = !conf.forza;
        },
        scritta() {
            const volte = k => (Math.abs(k - 1) < 1e-9 ? '' : numeroTeX(k, 2) + '\\,'),
                spinta = conf.forza ? `${volte(conf.forza)}\\cos(${volte(frequenza)}t)` : '0',
                attrito = gamma ? `+${volte(2 * gamma)}x'` : '';
            return `x''${attrito}+${volte(conf.omega ** 2)}x=${spinta}`;
        },
        stato: () => ({ gamma, frequenza, fine: moto().at(-1), ampiezza: conf.forza ? aRegime(dati()) : null })
    };
}
