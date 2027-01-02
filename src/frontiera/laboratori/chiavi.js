/** Laboratorio «Distribuzione di chiavi» (3.24.0): uno scambio BB84 fotone per fotone, la misura di chi ascolta, le due chiavi
 * rese uguali e poi accorciate, la fibra con le sue perdite. */
import * as fibra from './chiavi/fibra.js';
import * as intruso from './chiavi/intruso.js';
import * as riconcilia from './chiavi/riconcilia.js';
import * as scambio from './chiavi/scambio.js';
import { quadro } from './quadro.js';

const STRUMENTI = { scambio, intruso, riconcilia, fibra };

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'scambio',
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, {
            classe: 'lab-statistica lab-apprendimento lab-quantistica',
            alto: 300,
            scelte: { scambio: 'Linea', intruso: 'Filtro', riconcilia: 'Chiavi', fibra: 'Rivelatori' }[vista]
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
