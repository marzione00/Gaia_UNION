/** Laboratorio «Processi e memoria virtuale» (3.9.0): i turni al processore, la traduzione di un indirizzo, le pagine che entrano ed
 * escono dalla memoria. */
import * as pagine from './sistema/pagine.js';
import * as traduzione from './sistema/traduzione.js';
import * as turni from './sistema/turni.js';
import { quadro } from './quadro.js';

const STRUMENTI = { turni, traduzione, pagine };

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'turni',
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, {
            classe: 'lab-sistema',
            alto: 300,
            scelte: 'Esempio'
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
