/** Laboratorio «Algoritmi di ordinamento» (3.10.0): un algoritmo passo per passo, una gara fra sei, l'albero dei confronti. */
import * as decisioni from './ordina/decisioni.js';
import * as gara from './ordina/gara.js';
import * as passi from './ordina/passi.js';
import { quadro } from './quadro.js';

const STRUMENTI = { passi, gara, decisioni };

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'passi',
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, {
            classe: 'lab-ordina',
            alto: 230,
            scelte: 'Esempio'
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
