/** Laboratorio «Statistica descrittiva» (3.13.0): un gruppo di valori con la media e la mediana, le classi di un istogramma, più gruppi a
 * confronto, coppie di misure con la loro retta. */
import * as confronto from './dati/confronto.js';
import * as istogramma from './dati/istogramma.js';
import * as misure from './dati/misure.js';
import * as punti from './dati/punti.js';
import { quadro } from './quadro.js';

const STRUMENTI = { punti, istogramma, confronto, misure };

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'punti',
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, {
            classe: 'lab-statistica',
            alto: 300,
            scelte: 'Dati'
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
