/** Un'immagine a quadretti nei laboratori dei filtri e delle reti che generano, e le immagini di prova. */
import { NUOVE } from '../../apprendimento/cifre.js';
import { posa } from '../../neurali.js';
import { sv } from '../comune.js';

/** I quadretti di un foglio, con l'angolo in alto a sinistra in (x, y). I valori sotto lo zero hanno un'altra tinta. */
export function foglio(M, x, y, lato, { massimo = 1, classe = '' } = {}) {
    const alto = M.length,
        largo = M[0].length;
    return [
        sv('rect', { x, y, width: largo * lato, height: alto * lato, class: `foglio-cifra ${classe}` }),
        ...M.flatMap((r, i) =>
            r.map((v, j) => {
                const forza = Math.min(1, Math.abs(v) / massimo);
                return forza < 0.02
                    ? null
                    : sv('rect', {
                          x: (x + j * lato).toFixed(1),
                          y: (y + i * lato).toFixed(1),
                          width: lato + 0.2,
                          height: lato + 0.2,
                          class: v < 0 ? 'tono meno' : 'tono',
                          'fill-opacity': forza.toFixed(3)
                      });
            })
        )
    ];
}
/** Un vettore di toni scritto riga per riga, rimesso in un foglio. */
export const righe = (v, lato) =>
    Array.from({ length: v.length / lato }, (_, r) => Array.from(v.slice(r * lato, (r + 1) * lato)));

/** La cifra scritta a mano numero `i` fra le duecento nuove, con toni fra 0 e 1. */
export const cifra = i => NUOVE[i].toni.map(t => t / 16);
const dodici = dentro => Array.from({ length: 12 }, (_, r) => Array.from({ length: 12 }, (__, c) => +dentro(r, c)));
/** Le immagini di dodici per dodici su cui provare un filtro. */
export const IMMAGINI = {
    quadrato: () => dodici((r, c) => r > 2 && r < 9 && c > 2 && c < 9),
    croce: () =>
        dodici((r, c) => ((r === 5 || r === 6) && c > 1 && c < 10) || ((c === 5 || c === 6) && r > 1 && r < 10)),
    cifra: () => posa(cifra(2)),
    obliqua: () => dodici((r, c) => c - r > 0)
};
