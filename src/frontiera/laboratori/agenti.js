/** Laboratorio «Apprendimento per rinforzo» (3.15.0): leve dai premi sconosciuti, il valore di ogni casella di un labirinto, un sentiero lungo un
 * precipizio imparato cadendo, un'asta tenuta in equilibrio da quattro pesi. */
import * as asta from './agenti/asta.js';
import * as leve from './agenti/leve.js';
import * as tentativi from './agenti/tentativi.js';
import * as valori from './agenti/valori.js';
import { quadro } from './quadro.js';

const STRUMENTI = { leve, valori, tentativi, asta };

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'leve',
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, {
            classe: 'lab-statistica lab-apprendimento lab-neurali',
            alto: 330,
            scelte: { leve: 'Strategia', valori: 'Labirinto', tentativi: 'Regola', asta: 'Partenza' }[vista]
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
