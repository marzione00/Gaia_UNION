/** Laboratorio «Grammatiche e analizzatori» (3.11.0): sviluppare un simbolo alla volta, leggere una parola in più modi, analizzarla con una
 * pila, riempire la tabella triangolare. */
import * as alberi from './grammatiche/alberi.js';
import * as analizza from './grammatiche/analizza.js';
import * as deriva from './grammatiche/deriva.js';
import * as triangolo from './grammatiche/triangolo.js';
import { quadro } from './quadro.js';

const STRUMENTI = { deriva, alberi, analizza, triangolo };

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'deriva',
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, {
            classe: 'lab-grammatiche',
            alto: 260,
            scelte: 'Esempio'
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
