/** Laboratorio «Reti neurali» (3.15.0): una rete piccola che impara un confine, le derivate che tornano indietro nel suo conto, i
 * modi di scendere una valle stretta, il segnale che attraversa molti strati. */
import * as confine from './neuroni/confine.js';
import * as discesa from './neuroni/discesa.js';
import * as grafo from './neuroni/grafo.js';
import * as profonda from './neuroni/profonda.js';
import { quadro } from './quadro.js';

const STRUMENTI = { confine, grafo, discesa, profonda };

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'confine',
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, {
            classe: 'lab-statistica lab-apprendimento lab-neurali',
            alto: 330,
            scelte: { confine: 'Rete', grafo: 'Conto', discesa: 'Movimento', profonda: 'Strati' }[vista]
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
