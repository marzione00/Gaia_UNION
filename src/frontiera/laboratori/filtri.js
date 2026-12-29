/** Laboratorio «Reti convoluzionali» (3.15.0): una finestra che scorre su un'immagine, i conti di una fila di strati, una cifra spostata
 * davanti a due reti, le mappe che una rete addestrata si costruisce. */
import * as mappe from './filtri/mappe.js';
import * as scorri from './filtri/scorri.js';
import * as sposta from './filtri/sposta.js';
import * as strati from './filtri/strati.js';
import { quadro } from './quadro.js';

const STRUMENTI = { scorri, strati, sposta, mappe };

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'scorri',
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, {
            classe: 'lab-statistica lab-apprendimento lab-neurali',
            alto: 330,
            scelte: { scorri: 'Finestra', strati: 'Pila', sposta: 'Cifra', mappe: 'Mappe' }[vista]
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
