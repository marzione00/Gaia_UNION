/** Laboratorio «Piattaforme fisiche» (3.19.0): la fisica di un qubit vero. Quanto freddo serve, i livelli di un transmon, due atomi che si
 * bloccano, il conto degli errori di un circuito. */
import * as bilancio from './macchine/bilancio.js';
import * as blocco from './macchine/blocco.js';
import * as freddo from './macchine/freddo.js';
import * as transmon from './macchine/transmon.js';
import { quadro } from './quadro.js';

const STRUMENTI = { freddo, transmon, blocco, bilancio };

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'freddo',
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, {
            classe: 'lab-statistica lab-apprendimento lab-quantistica',
            alto: 300,
            scelte: { freddo: 'Qubit', transmon: 'Circuito', blocco: 'Atomi', bilancio: 'Macchina' }[vista]
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
