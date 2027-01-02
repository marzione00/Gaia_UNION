/** Laboratorio «Algoritmi con oracolo» (3.18.0): domande a una scatola chiusa. Una funzione di un bit, costante o bilanciata, un numero segreto, un
 * periodo nascosto fra i valori. */
import * as deutsch from './oracolo/deutsch.js';
import * as jozsa from './oracolo/jozsa.js';
import * as segreto from './oracolo/segreto.js';
import * as simon from './oracolo/simon.js';
import { quadro } from './quadro.js';

const STRUMENTI = { deutsch, jozsa, segreto, simon };

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'deutsch',
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, {
            classe: 'lab-statistica lab-apprendimento lab-quantistica',
            alto: 280,
            scelte: { deutsch: 'Funzione', jozsa: 'Funzione', segreto: 'Segreto', simon: 'Funzione' }[vista]
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
