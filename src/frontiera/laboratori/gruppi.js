/** Laboratorio «Gruppi» (3.8.0): la tabella di una struttura finita, con i sottogruppi e le loro classi, e le simmetrie di
 * un poligono da comporre una dopo l'altra. */
import * as simmetrie from './gruppi/simmetrie.js';
import * as tabella from './gruppi/tabella.js';
import { quadro } from './quadro.js';

const STRUMENTI = { simmetrie, tabella };

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'simmetrie',
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, {
            classe: 'lab-gruppi',
            alto: vista === 'tabella' ? 460 : 300,
            scelte: vista === 'tabella' ? 'Struttura' : 'Poligono'
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
