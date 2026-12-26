/** Laboratorio «Memoria cache» (3.9.0): un accesso dopo l'altro, con l'indirizzo diviso in tre parti; una tabella letta per
 * righe, per colonne o a quadretti. */
import * as accessi from './cache/accessi.js';
import * as griglia from './cache/griglia.js';
import { quadro } from './quadro.js';

const STRUMENTI = { accessi, griglia };

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'griglia',
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, {
            classe: 'lab-cache',
            alto: vista === 'accessi' ? 330 : 380,
            scelte: 'Esempio'
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
