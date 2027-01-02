/** Laboratorio «Algoritmo di Shor» (3.18.0): l'algoritmo di Shor. Potenze che si ripetono, il pettine e i suoi picchi, le frazioni continue, il
 * costo di una chiave. */
import * as chiave from './periodo/chiave.js';
import * as frazioni from './periodo/frazioni.js';
import * as pettine from './periodo/pettine.js';
import * as potenze from './periodo/potenze.js';
import { quadro } from './quadro.js';

const STRUMENTI = { potenze, pettine, frazioni, chiave };

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'potenze',
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, {
            classe: 'lab-statistica lab-apprendimento lab-quantistica',
            alto: 300,
            scelte: { potenze: 'Numero', pettine: 'Numero', frazioni: 'Lettura', chiave: 'Chiave' }[vista]
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
