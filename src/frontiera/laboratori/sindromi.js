/** Laboratorio «Correzione degli errori» (3.19.0): i codici che correggono gli errori quantistici, dalle tre copie alla superficie. Si colpiscono i
 * qubit, si leggono le domande, si guarda che cosa fa il rimedio. */
import { quadro } from './quadro.js';
import * as nove from './sindromi/nove.js';
import * as sette from './sindromi/sette.js';
import * as superficie from './sindromi/superficie.js';
import * as tre from './sindromi/tre.js';

const STRUMENTI = { tre, nove, sette, superficie };

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'tre',
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, {
            classe: 'lab-statistica lab-apprendimento lab-quantistica',
            alto: 300,
            scelte: 'Esempio'
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
