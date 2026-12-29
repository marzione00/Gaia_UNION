/** Laboratorio «Osservabili» (3.16.0): i due numeri che uno strumento può scrivere, strumenti in fila, due grandezze in disaccordo,
 * un qubit spinto da un'onda. */
import * as fila from './grandezze/fila.js';
import * as incertezza from './grandezze/incertezza.js';
import * as letture from './grandezze/letture.js';
import * as spinta from './grandezze/spinta.js';
import { quadro } from './quadro.js';

const STRUMENTI = { letture, fila, incertezza, spinta };

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'letture',
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, {
            classe: 'lab-statistica lab-apprendimento lab-quantistica',
            alto: 330,
            scelte: { letture: 'Grandezza', fila: 'Strumenti', incertezza: 'Coppia', spinta: 'Onda' }[vista]
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
