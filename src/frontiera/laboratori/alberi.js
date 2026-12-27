/** Laboratorio «Alberi ed ensemble» (3.14.0): un taglio e il suo guadagno, un albero che cresce, una foresta che vota,
 * correzioni una dopo l'altra. */
import * as albero from './alberi/albero.js';
import * as foresta from './alberi/foresta.js';
import * as spinta from './alberi/spinta.js';
import * as taglio from './alberi/taglio.js';
import { quadro } from './quadro.js';

const STRUMENTI = { taglio, albero, foresta, spinta };

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'albero',
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, {
            classe: 'lab-statistica lab-apprendimento',
            alto: 330,
            scelte: 'Dati'
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
