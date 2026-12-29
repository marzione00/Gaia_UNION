/** Laboratorio «Reti di calcolatori» (3.9.0): buste dentro buste, la strada di un pacchetto, una spedizione che perde pezzi, un canale
 * da dividere in due. */
import * as buste from './rete/buste.js';
import * as canale from './rete/canale.js';
import * as finestra from './rete/finestra.js';
import * as strada from './rete/strada.js';
import { quadro } from './quadro.js';

const STRUMENTI = { buste, strada, finestra, canale };

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'buste',
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, {
            classe: 'lab-rete',
            alto: { buste: 290, strada: 300, finestra: 420, canale: 312 }[vista],
            scelte: 'Esempio'
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
