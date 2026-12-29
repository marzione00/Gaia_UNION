/** Laboratorio «Simulazione quantistica» (3.22.0): i livelli di una catena di spin, la sua evoluzione a piccoli passi, il
 * circuito di una stringa di Pauli, quanto costa una simulazione. */
import * as circuito from './catene/circuito.js';
import * as costi from './catene/costi.js';
import * as livelli from './catene/livelli.js';
import * as passi from './catene/passi.js';
import { quadro } from './quadro.js';

const STRUMENTI = { livelli, passi, circuito, costi };

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'livelli',
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, {
            classe: 'lab-statistica lab-apprendimento lab-quantistica',
            alto: 300,
            scelte: { livelli: 'Catena', passi: 'Prova', circuito: 'Stringa', costi: 'Sistema' }[vista]
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
