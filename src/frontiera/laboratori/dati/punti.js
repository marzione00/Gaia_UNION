/** Un gruppo di dati sul loro asse: la media sta in equilibrio, la mediana li divide a metà. Toccando si aggiunge o si toglie
 * un dato, e il cursore sposta il più grande. */
import { numero } from '../../calcolo.js';
import { deviazione, media, mediana, ordinati, quantileDi, scartoMediano } from '../../statistica.js';
import { sv } from '../comune.js';
import { assi, disegnaScatola, fila, impila, pallino } from '../punti.js';

export const titolo = 'Centro e dispersione: media e mediana';
export const predefiniti = { valori: [12, 14, 15, 15, 16, 18, 19, 21, 22, 25], x: [0, 60], passo: 1, unita: '' };

export function apri(q) {
    const { conf } = q;
    let valori = [...conf.valori];
    const P = () => fila(conf.x, 20, 142),
        ultimo = () => valori.indexOf(Math.max(...valori)),
        corsa = q.corsa('dato più grande', valori[ultimo()], {
            min: conf.x[0],
            max: conf.x[1],
            passo: conf.passo,
            scritto: v => numero(v, 2),
            al: v => (valori[ultimo()] = v)
        });
    return {
        disegna() {
            const piano = P(),
                m = media(valori),
                m2 = mediana(valori),
                posti = impila(piano, valori, { r: 6 }),
                k = ultimo(),
                con = v => `${numero(v, 2)}${conf.unita ? ' ' + conf.unita : ''}`;
            corsa.scrivi(valori[k]);
            q.conti([
                ['quanti dati', String(valori.length)],
                ['media', con(m)],
                ['mediana', con(m2)],
                ['deviazione standard', con(deviazione(valori))],
                ['scarto fra i quartili', con(quantileDi(valori, 0.75) - quantileDi(valori, 0.25))],
                ['scarto mediano', con(scartoMediano(valori))]
            ]);
            const s = deviazione(valori),
                lontane = Math.abs(m - m2) > 0.15 * s;
            return {
                figura: [
                    ...assi(piano),
                    ...posti.map((p, i) => pallino(p, i === k ? 'forte' : 'uno')),
                    piano.verticale(m2, 'livella'),
                    sv('path', { d: `M${piano.X(m).toFixed(1)} 164l-9 15h18Z`, class: 'perno-media' }),
                    sv('text', { x: piano.X(m), y: 193, class: 'tacca' }, 'media'),
                    sv('text', { x: piano.X(m2), y: 13, class: 'tacca' }, 'mediana'),
                    ...disegnaScatola(piano, valori, 218)
                ],
                alto: 238,
                frase: lontane
                    ? `La media sta ${m > m2 ? 'a destra' : 'a sinistra'} della mediana di ${con(Math.abs(m - m2))}: la tirano i dati ${m > m2 ? 'più grandi' : 'più piccoli'}. Sotto l’asse, la scatola con i quartili.`
                    : 'Media e mediana sono vicine: i dati si distribuiscono in modo simile dalle due parti. Sotto l’asse, la scatola con i quartili.',
                toccato: piano
            };
        },
        riparti() {
            valori = [...conf.valori];
        },
        tocca([x]) {
            const v = Math.round(x / conf.passo) * conf.passo,
                k = valori.indexOf(v);
            valori = k >= 0 && valori.length > 3 ? valori.toSpliced(k, 1) : [...valori, +v.toFixed(4)];
        },
        stato: () => ({
            valori: ordinati(valori),
            media: media(valori),
            mediana: mediana(valori),
            deviazione: deviazione(valori)
        })
    };
}
