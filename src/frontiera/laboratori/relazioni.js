/** Laboratorio «Relazioni e funzioni» (3.8.0): caselle da accendere e frecce da seguire. Quantificatori nei due ordini, proprietà con
 * un controesempio, classi, funzioni iniettive e suriettive. */
import * as funzione from './relazioni/funzione.js';
import * as proprieta from './relazioni/proprieta.js';
import * as quantificatori from './relazioni/quantificatori.js';
import { quadro } from './quadro.js';

const STRUMENTI = { quantificatori, proprieta, funzione };

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'proprieta',
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, {
            classe: 'lab-relazioni',
            alto: 316,
            scelte: 'Esempio'
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
