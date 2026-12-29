/** Una grandezza su un qubit ha due valori soltanto. Molte copie dello stesso stato danno due colonne, e la media, che nessuna
 * lettura mostra mai, sta in mezzo. */
import { numero } from '../../calcolo.js';
import { leggi, letture } from '../../quantistica.js';
import { sv } from '../comune.js';
import { Piano } from '../piano.js';
import { percento } from '../punti.js';
import { inPiano, piatto } from './piatto.js';

export const titolo = 'Osservabile di un qubit: letture e valore medio';
export const predefiniti = { m: 0, scarto: 1, asse: 0, stato: 60, quante: 200, unita: '' };

export function apri(q) {
    const { conf } = q;
    let { asse, stato, quante } = conf;
    const cs = q.corsa('direzione dello stato', stato, {
            min: 0,
            max: 180,
            passo: 5,
            scritto: v => `${v}°`,
            al: v => (stato = v)
        }),
        ca = q.corsa('asse dello strumento', asse, {
            min: 0,
            max: 180,
            passo: 5,
            scritto: v => `${v}°`,
            al: v => (asse = v)
        }),
        cq = q.corsa('copie misurate', quante, { min: 10, max: 2000, passo: 10, al: v => (quante = v) });
    const grandezza = () => ({ m: conf.m, r: inPiano(asse).map(v => conf.scarto * v) }),
        teoria = () => letture(grandezza(), inPiano(stato));
    return {
        disegna() {
            const T = teoria(),
                viste = leggi(grandezza(), inPiano(stato), quante, stato + 7 * asse + quante),
                alte = T.valori.map(v => viste.filter(x => x === v).length),
                media = viste.reduce((s, v) => s + v, 0) / quante,
                [a, b] = [Math.min(...T.valori), Math.max(...T.valori)],
                d = (b - a) * 0.35,
                F = new Piano([a - d, b + d], [0, 1.05 * quante], { alto: 40, basso: 246, sinistra: 226, destra: 446 }),
                scrivi = v => `${numero(v, 2)}${conf.unita ? ' ' + conf.unita : ''}`;
            q.conti([
                ['valori possibili', `${scrivi(T.valori[0])} e ${scrivi(T.valori[1])}`],
                ['probabilità del più alto', percento(T.quote[0])],
                ['media prevista', scrivi(T.media)],
                ['media delle letture', scrivi(media)],
                ['deviazione prevista', scrivi(T.devia)]
            ]);
            return {
                figura: [
                    ...piatto({ cx: 104, cy: 150, r: 78, stato, assi: [{ gradi: asse, nome: 'A' }] }),
                    sv('text', { x: 14, y: 22, class: 'tacca sinistra' }, 'lo stato e l’asse dello strumento'),
                    sv('text', { x: 226, y: 22, class: 'tacca sinistra' }, 'le letture'),
                    sv('line', { x1: 226, y1: 246, x2: 446, y2: 246, class: 'asse' }),
                    F.rettangolo(
                        Math.max(F.x0, T.media - T.devia),
                        Math.min(F.x1, T.media + T.devia),
                        0,
                        1.05 * quante,
                        'fascia-media'
                    ),
                    ...T.valori.flatMap((v, k) => [
                        sv('rect', {
                            x: F.X(v) - 16,
                            y: F.Y(alte[k]),
                            width: 32,
                            height: 246 - F.Y(alte[k]),
                            rx: 3,
                            class: `barra-q ${k ? 'uno' : 'zero'}`
                        }),
                        sv('text', { x: F.X(v), y: F.Y(alte[k]) - 6, class: 'tacca nome-tappa' }, String(alte[k])),
                        sv('text', { x: F.X(v), y: 264, class: 'tacca' }, scrivi(v))
                    ]),
                    sv('line', { x1: F.X(T.media), y1: 40, x2: F.X(T.media), y2: 252, class: 'livella' }),
                    sv('text', { x: F.X(T.media), y: 284, class: 'tacca nome-tappa' }, 'media')
                ],
                alto: 296,
                bene: T.devia < 1e-6,
                frase:
                    T.devia < 1e-6
                        ? 'Lo stato sta sull’asse dello strumento: ogni lettura dà lo stesso numero.'
                        : Math.abs(T.quote[0] - 0.5) < 1e-9
                          ? 'Lo stato è perpendicolare all’asse: i due valori escono alla pari, e la media cade esattamente in mezzo.'
                          : 'Escono soltanto due numeri. La media descrive il mucchio, e nessuna lettura la mostra.'
            };
        },
        riparti() {
            ({ asse, stato, quante } = conf);
            ca.scrivi(asse);
            cs.scrivi(stato);
            cq.scrivi(quante);
        },
        stato: () => ({ asse, stato, quante, media: teoria().media, devia: teoria().devia })
    };
}
