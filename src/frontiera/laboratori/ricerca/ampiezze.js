/** La ricerca di Grover vista sulle ampiezze: a ogni passo la scatola rovescia le soluzioni, poi tutte le colonne si
 * ribaltano attorno alla loro media. Le soluzioni si scelgono toccando le colonne. */
import { ampiezzeRicerca, passiGiusti } from '../../quantistica.js';
import { sv } from '../comune.js';
import { colonneQ, nomiSotto, postiPer, postoToccato } from '../oracolo/barre.js';
import { percento, quote } from '../punti.js';

export const titolo = 'Algoritmo di Grover: inversione rispetto alla media';
export const predefiniti = { qubit: 4, buoni: [6], giri: 6, passo: 0 };

export function apri(q) {
    const { conf } = q;
    let buoni, via;
    const P = q.passi({ nome: 'Mezzi passi', ritmo: 1100 }),
        N = () => 2 ** conf.qubit,
        rifai = () => (via = ampiezzeRicerca(N(), buoni, conf.giri)),
        parti = () => {
            buoni = [...conf.buoni];
            rifai();
            P.nuovi(2 * conf.giri + 1, conf.passo);
        };
    parti();
    let F;
    return {
        disegna() {
            const { gesto, ampiezze, media } = via[P.i],
                bene = buoni.reduce((s, i) => s + ampiezze[i] ** 2, 0),
                giusti = passiGiusti(N(), buoni.length);
            F = postiPer(N(), [-0.6, 1.05], { alto: 26, basso: 236 });
            q.conti([
                ['passi completi', String(Math.floor(P.i / 2))],
                ['media delle ampiezze', media.toFixed(3).replace('.', ',').replace('-', '−')],
                ['probabilità di leggere una soluzione', percento(bene)],
                ['passi consigliati', String(giusti)]
            ]);
            return {
                figura: [
                    ...quote(F, [-0.5, 0, 0.5, 1]),
                    ...colonneQ(F, ampiezze, { classe: i => (buoni.includes(i) ? 'uno' : 'zero') }),
                    P.i ? F.orizzontale(media, 'limite-q due') : null,
                    P.i
                        ? sv(
                              'text',
                              { x: 446, y: F.Y(media) - 6, class: 'tacca destra nome-due' },
                              'la media prima di ribaltarsi'
                          )
                        : null,
                    ...nomiSotto(F, conf.qubit, 256, { classe: i => (buoni.includes(i) ? 'esito-si' : '') }),
                    sv('text', { x: 14, y: 16, class: 'tacca sinistra' }, 'ampiezza di ogni caso')
                ],
                alto: 268,
                toccato: { valori: postoToccato(F, N(), 26, 266) },
                bene: bene > 0.9,
                frase:
                    gesto === 'partenza'
                        ? 'Tutte le ampiezze sono uguali: per ora ogni caso vale quanto gli altri.'
                        : gesto === 'segno'
                          ? 'La scatola ha cambiato segno alle soluzioni. Le probabilità sono rimaste uguali, la media è scesa.'
                          : bene > 0.9
                            ? 'Ribaltandosi attorno alla media quasi tutta l’ampiezza è finita sulle soluzioni: è il momento di leggere.'
                            : P.i / 2 > giusti
                              ? 'Un passo di troppo: le soluzioni hanno cominciato a perdere ampiezza.'
                              : 'Ogni colonna si è ribaltata attorno alla media: le soluzioni salgono, le altre scendono.'
            };
        },
        tocca([i]) {
            const nuovi = buoni.includes(i) ? buoni.filter(k => k !== i) : [...buoni, i];
            if (!nuovi.length || nuovi.length > N() / 2) return;
            buoni = nuovi;
            rifai();
            P.nuovi(2 * conf.giri + 1, 0);
        },
        riparti: parti,
        stato: () => ({
            passo: P.i,
            buoni: [...buoni],
            bene: buoni.reduce((s, i) => s + via[P.i].ampiezze[i] ** 2, 0)
        })
    };
}
