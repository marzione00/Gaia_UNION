/** Laboratorio «Contare senza elencare» (3.8.0): il triangolo di Tartaglia come mappa di percorsi, e tre insiemi che si
 * sovrappongono. */
import * as insiemi from './contare/insiemi.js';
import * as tartaglia from './contare/tartaglia.js';
import { quadro } from './quadro.js';

const STRUMENTI = { tartaglia, insiemi };

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'tartaglia',
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, {
            classe: 'lab-contare',
            alto: vista === 'tartaglia' ? 330 : 316,
            scelte: 'Esempio'
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
