/** Laboratorio «Aritmetica modulare» (3.8.0): sommare e moltiplicare su un quadrante, le potenze di un numero, l'algoritmo di Euclide
 * con i quadrati. */
import * as euclide from './orologio/euclide.js';
import * as giri from './orologio/giri.js';
import * as potenze from './orologio/potenze.js';
import { quadro } from './quadro.js';

const STRUMENTI = { giri, euclide, potenze },
    SCELTE = { giri: 'Mossa', euclide: 'Rettangolo', potenze: 'Numeri' };

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'giri',
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, {
            classe: 'lab-orologio',
            alto: vista === 'euclide' ? 300 : 326,
            scelte: SCELTE[vista]
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
