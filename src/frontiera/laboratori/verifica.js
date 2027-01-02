/** Laboratorio «Verifica di ipotesi» (3.13.0): etichette rimescolate, due campane e una soglia, una tabella di conteggi, cento prove
 * insieme. */
import { quadro } from './quadro.js';
import * as conteggi from './verifica/conteggi.js';
import * as molte from './verifica/molte.js';
import * as potenza from './verifica/potenza.js';
import * as rimescola from './verifica/rimescola.js';

const STRUMENTI = { rimescola, potenza, conteggi, molte };

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'rimescola',
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, {
            classe: 'lab-statistica',
            alto: 300,
            scelte: 'Esempio'
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
