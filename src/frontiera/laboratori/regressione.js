/** Laboratorio «Regressione» (3.13.0): una retta con le sue fasce, le rette di molti campioni, due cause insieme, il peso di
 * ogni punto. */
import { quadro } from './quadro.js';
import * as cause from './regressione/cause.js';
import * as fasce from './regressione/fasce.js';
import * as peso from './regressione/peso.js';
import * as ventaglio from './regressione/ventaglio.js';

const STRUMENTI = { fasce, ventaglio, cause, peso };

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'fasce',
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, {
            classe: 'lab-statistica',
            alto: 316,
            scelte: 'Dati'
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
