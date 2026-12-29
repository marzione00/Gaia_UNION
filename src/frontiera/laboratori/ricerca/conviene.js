/** Due macchine a confronto: una ordinaria che fa miliardi di domande al secondo, una quantistica che ne fa poche e ne ha
 * bisogno di meno. Il punto in cui le due rette si incontrano dice quanto dev'essere grande il problema. */
import { pareggio, tempi } from '../../quantistica.js';
import { sv } from '../comune.js';
import { Piano } from '../piano.js';
import { assi, pallino } from '../punti.js';
import { aDieci, durata } from '../periodo/misure.js';

export const titolo = 'Ricerca quantistica e ordinaria: tempi a confronto';
export const predefiniti = { classiche: 9, quantistiche: 4 };

export function apri(q) {
    const { conf } = q;
    let { classiche, quantistiche } = conf;
    const cc = q.corsa('domande al secondo, macchina ordinaria', classiche, {
            min: 6,
            max: 18,
            scritto: aDieci,
            al: v => (classiche = v)
        }),
        cq = q.corsa('domande al secondo, macchina quantistica', quantistiche, {
            min: 0,
            max: 9,
            scritto: aDieci,
            al: v => (quantistiche = v)
        });
    return {
        disegna() {
            const [a, b] = [10 ** classiche, 10 ** quantistiche],
                { N, secondi } = pareggio(a, b),
                F = new Piano([0, 40], [-12, 24], { alto: 34, basso: 262, sinistra: 62, destra: 440 }),
                // ogni retta si ferma al bordo del disegno
                retta = chi => {
                    const y = x => Math.log10(tempi(10 ** x, a, b)[chi]),
                        pende = y(1) - y(0),
                        fine = Math.min(40, (24 - y(0)) / pende);
                    return [0, fine].map(x => [x, y(x)]);
                },
                l = Math.log10(N),
                t = Math.log10(secondi);
            q.conti([
                ['casi oltre i quali conviene', aDieci(l, 1)],
                ['qubit per numerarli', String(Math.ceil(Math.log2(N)))],
                ['durata in quel punto', durata(secondi)]
            ]);
            return {
                figura: [
                    ...[
                        [0, 'un secondo'],
                        [Math.log10(3600), 'un’ora'],
                        [Math.log10(3.156e7), 'un anno'],
                        [Math.log10(4.35e17), 'età del cosmo']
                    ].flatMap(([v, nome]) => [
                        F.orizzontale(v, 'fine'),
                        sv('text', { x: 440, y: F.Y(v) - 4, class: 'tacca destra' }, nome)
                    ]),
                    F.spezzata(retta('ordinario'), 'spezzata uno'),
                    F.spezzata(retta('quantistico'), 'spezzata due'),
                    ...assi(F, { segni: [0, 10, 20, 30, 40], scrivi: v => aDieci(v) }),
                    sv('text', { x: 62, y: 20, class: 'tacca sinistra' }, 'durata, secondo il numero di casi'),
                    pallino({ x: F.X(Math.min(40, l)), y: F.Y(Math.min(24, t)), r: 6 }, 'tre'),
                    sv('text', { x: 70, y: 48, class: 'tacca sinistra nome-uno' }, 'macchina ordinaria'),
                    sv('text', { x: 70, y: 66, class: 'tacca sinistra nome-due' }, 'macchina quantistica')
                ],
                alto: 292,
                frase:
                    secondi > 3.156e7
                        ? `Il pareggio arriva dopo ${durata(secondi)} di lavoro: per problemi più piccoli vince la macchina ordinaria.`
                        : secondi < 3600
                          ? `Il pareggio arriva presto, dopo ${durata(secondi)}: qui la ricerca quantistica ha senso.`
                          : `Sotto ${aDieci(l, 1)} casi vince la macchina ordinaria, sopra vince quella quantistica.`
            };
        },
        riparti() {
            ({ classiche, quantistiche } = conf);
            cc.scrivi(classiche);
            cq.scrivi(quantistiche);
        },
        stato: () => ({ classiche, quantistiche, ...pareggio(10 ** classiche, 10 ** quantistiche) })
    };
}
