/** Laboratorio «Costo degli algoritmi» (3.10.0): curve di crescita, livelli di una ricorrenza, una lista che si allunga. */
import * as curve from './crescita/curve.js';
import * as lista from './crescita/lista.js';
import * as livelli from './crescita/livelli.js';
import { quadro } from './quadro.js';

const STRUMENTI = { curve, livelli, lista };

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'curve',
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, {
            classe: 'lab-crescita',
            alto: 316,
            scelte: 'Esempio'
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
