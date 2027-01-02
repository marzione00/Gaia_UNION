/** Laboratorio «Test, versioni, dipendenze» (3.12.0): che cosa toccano le prove e quali errori scoprono, un caso che fallisce ridotto
 * all'osso, due versioni da unire, un progetto visto come parti che dipendono l'una dall'altra. */
import * as copertura from './cantiere/copertura.js';
import * as dipendenze from './cantiere/dipendenze.js';
import * as riduci from './cantiere/riduci.js';
import * as unione from './cantiere/unione.js';
import { quadro } from './quadro.js';

const STRUMENTI = { copertura, riduci, unione, dipendenze };

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'copertura',
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, {
            classe: 'lab-cantiere',
            alto: 330,
            scelte: 'Esempio'
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
