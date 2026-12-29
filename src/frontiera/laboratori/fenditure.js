/** Laboratorio «Interferenza» (3.16.0): due fenditure un arrivo alla volta, frecce che si sommano, un interferometro, un oggetto da
 * trovare senza toccarlo. */
import * as bomba from './fenditure/bomba.js';
import * as frecce from './fenditure/frecce.js';
import * as interferometro from './fenditure/interferometro.js';
import * as schermo from './fenditure/schermo.js';
import { quadro } from './quadro.js';

const STRUMENTI = { schermo, frecce, interferometro, bomba };

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'schermo',
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, {
            classe: 'lab-statistica lab-apprendimento lab-quantistica',
            alto: 330,
            scelte: { schermo: 'Prova', frecce: 'Strade', interferometro: 'Prova', bomba: 'Ricerca' }[vista]
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
