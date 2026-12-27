/** Laboratorio «Più fili insieme» (3.12.0): le alternanze di due programmi, le serrature che si bloccano, una coda fra chi produce
 * e chi consuma, lavori con precedenze divisi fra più mani. */
import * as coda from './fili/coda.js';
import * as intrecci from './fili/intrecci.js';
import * as lavori from './fili/lavori.js';
import * as stallo from './fili/stallo.js';
import { quadro } from './quadro.js';

const STRUMENTI = { intrecci, stallo, coda, lavori };

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'intrecci',
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, {
            classe: 'lab-fili',
            alto: 300,
            scelte: 'Esempio'
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
