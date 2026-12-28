/** Laboratorio «Margini e kernel» (3.14.0): la strada più larga, i punti sollevati, gli errori ammessi, una previsione con la
 * sua incertezza. */
import * as gauss from './margine/gauss.js';
import * as morbido from './margine/morbido.js';
import * as salita from './margine/salita.js';
import * as strada from './margine/strada.js';
import { quadro } from './quadro.js';

const STRUMENTI = { strada, salita, morbido, gauss };

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'strada',
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, {
            classe: 'lab-statistica lab-apprendimento',
            alto: 330,
            scelte: 'Dati'
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
