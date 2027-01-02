/** Laboratorio «Serie temporali» (3.13.0): dati in ordine di tempo divisi in tendenza, stagione e resto; quanto una serie ricorda sé
 * stessa; previsioni messe alla prova; correlazioni nate dal nulla. */
import { quadro } from './quadro.js';
import * as memoria from './serie/memoria.js';
import * as previsione from './serie/previsione.js';
import * as scomposta from './serie/scomposta.js';
import * as vaganti from './serie/vaganti.js';

const STRUMENTI = { scomposta, memoria, previsione, vaganti };

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'scomposta',
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, {
            classe: 'lab-statistica',
            alto: 316,
            scelte: 'Serie'
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
