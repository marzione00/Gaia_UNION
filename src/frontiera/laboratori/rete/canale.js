/** Due trasmissioni sullo stesso canale: ognuna aggiunge uno a ogni giro e dimezza quando qualcosa si perde. */
import { dividi } from '../../sistemi.js';
import { numero } from '../../calcolo.js';
import { Piano } from '../piano.js';

export const titolo = 'Controllo della congestione: equità fra due trasmissioni';
export const predefiniti = { partenze: [2, 20], capienza: 30, giri: 60 };

export function apri(q) {
    const { conf } = q;
    let { partenze, capienza } = conf;
    const corse = [0, 1].map(k =>
            q.corsa(k ? 'partenza della seconda' : 'partenza della prima', partenze[k], {
                min: 1,
                max: 30,
                al: v => (partenze = partenze.with(k, v))
            })
        ),
        corsaC = q.corsa('capienza del canale', capienza, { min: 10, max: 60, al: v => (capienza = v) });
    function disegna() {
        const G = dividi(partenze, capienza, conf.giri),
            P = new Piano([0, conf.giri], [0, 1.12 * Math.max(capienza, ...partenze)]),
            [a, b] = G.at(-1).finestre,
            media = k => G.slice(-20).reduce((s, g) => s + g.finestre[k], 0) / 20,
            usato = G.slice(-20).reduce((s, g) => s + Math.min(capienza, g.finestre[0] + g.finestre[1]), 0) / 20;
        q.conti([
            ['negli ultimi giri, in media', `${numero(media(0), 1)} contro ${numero(media(1), 1)}`],
            ['canale usato', `${numero((100 * usato) / capienza, 0)}%`],
            ['perdite', String(G.filter(g => g.pieno).length)]
        ]);
        const linea = (f, classe) =>
            P.spezzata(
                G.map((g, k) => [k, f(g)]),
                classe
            );
        return {
            figura: [
                P.assi(),
                P.dentro(
                    P.orizzontale(capienza, 'soglia-canale'),
                    linea(g => g.finestre[0] + g.finestre[1], 'traccia-canale somma'),
                    linea(g => g.finestre[0], 'traccia-canale tinta-0'),
                    linea(g => g.finestre[1], 'traccia-canale tinta-1')
                )
            ],
            bene: Math.abs(a - b) < 1,
            frase:
                Math.abs(a - b) < 1
                    ? 'Le due finestre sono ormai uguali: a ogni dimezzamento la differenza si dimezza, e l’aumento la lascia com’è.'
                    : 'La differenza si accorcia a ogni perdita. Aspetta ancora qualche giro, o allarga la partenza.'
        };
    }
    return {
        disegna,
        riparti() {
            ({ partenze, capienza } = conf);
            corse.forEach((c, k) => c.scrivi(partenze[k]));
            corsaC.scrivi(capienza);
        },
        stato: () => ({ partenze, capienza, fine: dividi(partenze, capienza, conf.giri).at(-1).finestre })
    };
}
