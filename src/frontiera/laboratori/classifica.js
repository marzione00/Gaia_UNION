/** Laboratorio «Classificazione» (3.14.0): il voto dei vicini, una probabilità a forma di esse, una soglia fra due errori, le
 * cifre scritte a mano. */
import * as cifre from './classifica/cifre.js';
import * as logistica from './classifica/logistica.js';
import * as soglia from './classifica/soglia.js';
import * as vicini from './classifica/vicini.js';
import { quadro } from './quadro.js';

const STRUMENTI = { vicini, logistica, soglia, cifre };

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'vicini',
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, {
            classe: 'lab-statistica lab-apprendimento',
            alto: 330,
            scelte: 'Dati'
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
