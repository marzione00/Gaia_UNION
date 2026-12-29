/** Laboratorio «Rappresentazione dei dati» (3.9.0): la stessa fila di zeri e uno letta come intero, come numero con il segno, come numero con la
 * virgola, come carattere. */
import * as interi from './bit/interi.js';
import * as somma from './bit/somma.js';
import * as testo from './bit/testo.js';
import * as virgola from './bit/virgola.js';
import { quadro } from './quadro.js';

const STRUMENTI = { interi, somma, virgola, testo },
    ALTI = { interi: 218, somma: 238, virgola: 258, testo: 206 };

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'interi',
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, {
            classe: 'lab-bit',
            alto: ALTI[vista],
            scelte: 'Esempio'
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
