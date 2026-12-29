/** Laboratorio «Entanglement» (3.16.0): la tabella di quattro ampiezze e il suo legame, due strumenti lontani, il gioco delle due
 * domande, tre risposte che nessun accordo può spiegare. */
import * as gioco from './coppie/gioco.js';
import * as lontani from './coppie/lontani.js';
import * as tabella from './coppie/tabella.js';
import * as tre from './coppie/tre.js';
import { quadro } from './quadro.js';

const STRUMENTI = { tabella, lontani, gioco, tre };

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'tabella',
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, {
            classe: 'lab-statistica lab-apprendimento lab-quantistica',
            alto: 330,
            scelte: { tabella: 'Stato', lontani: 'Coppia', gioco: 'Strumenti', tre: 'Risposte' }[vista]
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
