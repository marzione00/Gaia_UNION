/** Laboratorio «Spiegabilità dei modelli» (3.15.0): quanto perde un modello senza una misura, come si divide il merito di una risposta, quanto
 * poco basta per ingannarlo, che cosa fa una soglia a due gruppi diversi. */
import * as importa from './lente/importa.js';
import * as inganno from './lente/inganno.js';
import * as merito from './lente/merito.js';
import * as soglie from './lente/soglie.js';
import { quadro } from './quadro.js';

const STRUMENTI = { importa, merito, inganno, soglie };

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'importa',
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, {
            classe: 'lab-statistica lab-apprendimento lab-neurali',
            alto: 330,
            scelte: { importa: 'Misure', merito: 'Persona', inganno: 'Attacco', soglie: 'Gruppi' }[vista]
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
