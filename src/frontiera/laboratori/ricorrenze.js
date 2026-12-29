/** Laboratorio «Induzione e ricorrenze» (3.8.0): somme che crescono a strati, come nel passo di un'induzione, e successioni
 * in cui ogni termine nasce dai due che lo precedono. */
import * as figure from './ricorrenze/figure.js';
import * as lineare from './ricorrenze/lineare.js';
import { quadro } from './quadro.js';

const STRUMENTI = { figure, lineare };

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'figure',
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, {
            classe: 'lab-ricorrenze',
            alto: 316,
            scelte: vista === 'figure' ? 'Somma' : 'Ricorrenza'
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
