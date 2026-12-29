/** Laboratorio «Classi di complessità» (3.11.0): un gioco esplorato con poca memoria, i testimoni che un numero è composto, la mappa delle
 * classi, cammini che si sommano e cammini che si annullano. */
import * as cammini from './classi/cammini.js';
import * as gioco from './classi/gioco.js';
import * as mappa from './classi/mappa.js';
import * as testimoni from './classi/testimoni.js';
import { quadro } from './quadro.js';

const STRUMENTI = { gioco, testimoni, mappa, cammini };

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'gioco',
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, {
            classe: 'lab-classi',
            alto: 280,
            scelte: 'Esempio'
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
