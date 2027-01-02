/** Laboratorio «Migrazione» (3.24.0): i dati che restano esposti, il costo degli attacchi per categoria di sicurezza, le firme
 * fatte con catene di impronte, i byte di una stretta di mano ibrida. */
import * as firme from './migrazione/firme.js';
import * as livelli from './migrazione/livelli.js';
import * as misto from './migrazione/misto.js';
import * as orologi from './migrazione/orologi.js';
import { quadro } from './quadro.js';

const STRUMENTI = { orologi, livelli, firme, misto };

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'orologi',
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, {
            classe: 'lab-statistica lab-apprendimento lab-quantistica',
            alto: 300,
            scelte: { orologi: 'Dati', livelli: 'Bersaglio', firme: 'Messaggio', misto: 'Servizio' }[vista]
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
