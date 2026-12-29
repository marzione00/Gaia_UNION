/** Laboratorio «Metodi variazionali» (3.22.0): la molecola di idrogeno con un angolo solo, la discesa su un paesaggio di due
 * angoli, il taglio massimo di un grafo, il rumore tolto prolungando una curva. */
import { quadro } from './quadro.js';
import * as molecola from './variazioni/molecola.js';
import * as paesaggio from './variazioni/paesaggio.js';
import * as rumore from './variazioni/rumore.js';
import * as taglio from './variazioni/taglio.js';

const STRUMENTI = { molecola, paesaggio, taglio, rumore };

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'molecola',
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, {
            classe: 'lab-statistica lab-apprendimento lab-quantistica',
            alto: 300,
            scelte: { molecola: 'Distanza', paesaggio: 'Partenza', taglio: 'Grafo', rumore: 'Macchina' }[vista]
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
