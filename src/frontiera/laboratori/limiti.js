/** Laboratorio «Limiti del calcolo» (3.11.0): la tabella con la sua diagonale, tessere da accostare, programmi con il tempo contato, file
 * di caselle che cambiano insieme. */
import * as attesa from './limiti/attesa.js';
import * as cellule from './limiti/cellule.js';
import * as diagonale from './limiti/diagonale.js';
import * as tessere from './limiti/tessere.js';
import { quadro } from './quadro.js';

const STRUMENTI = { diagonale, tessere, attesa, cellule };

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'diagonale',
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, {
            classe: 'lab-limiti',
            alto: 300,
            scelte: 'Esempio'
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
