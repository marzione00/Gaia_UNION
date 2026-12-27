/** Laboratorio «Oggetti e funzioni» (3.12.0): una promessa che i metodi mantengono, chi risponde a una chiamata, una catena di
 * trasformazioni eseguita in due ordini, ciò che si riapre quando un programma cresce. */
import * as catena from './oggetti/catena.js';
import * as cresce from './oggetti/cresce.js';
import * as promessa from './oggetti/promessa.js';
import * as risposta from './oggetti/risposta.js';
import { quadro } from './quadro.js';

const STRUMENTI = { promessa, risposta, catena, cresce };

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'promessa',
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, {
            classe: 'lab-oggetti',
            alto: 312,
            scelte: 'Esempio'
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
