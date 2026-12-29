/** Una campana sola imita una forma con due gobbe: il prezzo dell'errore si può contare in due versi, e i due versi scelgono
 * campane diverse. */
import { numero } from '../../calcolo.js';
import { campanaMigliore, divario, miscela } from '../../neurali.js';
import { pulsante, sv } from '../comune.js';
import { Piano } from '../piano.js';
import { assi } from '../punti.js';

export const titolo = 'Divergenza nei due versi: copertura e selezione';
export const predefiniti = {
    campane: [
        [0.5, -2, 0.6],
        [0.5, 2, 0.6]
    ],
    media: 0,
    larga: 1
};

export function apri(q) {
    const { conf } = q;
    let { media, larga } = conf;
    const cm = q.corsa('centro della campana', media, {
            min: -4,
            max: 4,
            passo: 0.05,
            scritto: v => numero(v, 2),
            al: v => (media = v)
        }),
        cl = q.corsa('larghezza della campana', larga, {
            min: 0.2,
            max: 4,
            passo: 0.05,
            scritto: v => numero(v, 2),
            al: v => (larga = v)
        }),
        vai = verso => () => {
            ({ media, larga } = campanaMigliore(conf.campane, verso));
            cm.scrivi(media);
            cl.scrivi(larga);
            q.mostra();
        };
    q.comandi.append(
        pulsante('La migliore che copre', vai('copre')),
        pulsante('La migliore che sceglie', vai('sceglie'))
    );
    const conti = () => {
        const p = miscela(conf.campane),
            c = miscela([[1, media, larga]]);
        return { p, c, copre: divario(p, c), sceglie: divario(c, p) };
    };
    return {
        disegna() {
            const { p, c, copre, sceglie } = conti(),
                P = new Piano([-6, 6], [0, 0.75], { alto: 16, basso: 256 }),
                curva = f =>
                    Array.from({ length: 241 }, (_, k) => {
                        const x = -6 + k / 20;
                        return [x, f(x)];
                    });
            q.conti([
                ['prezzo di chi deve coprire tutto', numero(copre, 3)],
                ['prezzo di chi può scegliere', numero(sceglie, 3)]
            ]);
            return {
                figura: [
                    ...assi(P, { segni: [-6, -4, -2, 0, 2, 4, 6] }),
                    ...P.dentro(
                        P.spezzata([[-6, 0], ...curva(p), [6, 0]], 'area-vera', { chiusa: true }),
                        P.spezzata(curva(p), 'spezzata uno'),
                        P.spezzata(curva(c), 'spezzata due')
                    ),
                    sv('text', { x: 52, y: 296, class: 'tacca sinistra nome-uno' }, 'forma da imitare'),
                    sv('text', { x: 200, y: 296, class: 'tacca sinistra nome-due' }, 'campana che la imita')
                ],
                alto: 308,
                frase:
                    larga > 1.6
                        ? 'La campana larga copre tutte e due le gobbe, e mette molta probabilità nel vuoto in mezzo.'
                        : Math.abs(media) > 1
                          ? 'La campana sta su una gobba sola: tutto ciò che produce è credibile, e l’altra metà manca.'
                          : 'La campana sta nel vuoto: produce soprattutto valori che la forma vera quasi non ha.'
            };
        },
        riparti() {
            ({ media, larga } = conf);
            cm.scrivi(media);
            cl.scrivi(larga);
        },
        stato: () => {
            const { copre, sceglie } = conti();
            return { media, larga, copre, sceglie };
        }
    };
}
