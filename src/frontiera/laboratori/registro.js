/** Laboratorio «Porte a più qubit» (3.17.0): che cosa fanno le porte a più qubit. Le configurazioni che si scambiano di posto, il
 * controllo che cambia al posto del bersaglio, uno scarto da disfare, tutti i valori di una funzione in uno stato. */
import { quadro } from './quadro.js';
import * as rinculo from './registro/rinculo.js';
import * as scarto from './registro/scarto.js';
import * as tabellone from './registro/tabellone.js';
import * as valori from './registro/valori.js';

const STRUMENTI = { tabellone, rinculo, scarto, valori };

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'tabellone',
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, {
            classe: 'lab-statistica lab-apprendimento lab-quantistica',
            alto: 260,
            scelte: { tabellone: 'Circuito cercato', rinculo: 'Stati', scarto: 'Calcolo', valori: 'Funzione' }[vista]
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
