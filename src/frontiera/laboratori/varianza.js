/** Laboratorio «Analisi della varianza» (3.13.0): distanza fra i gruppi e dispersione dentro i gruppi, la legge del loro rapporto, due
 * fattori che si combinano, i valori ridotti al loro posto in fila. */
import { quadro } from './quadro.js';
import * as fattori from './varianza/fattori.js';
import * as gruppi from './varianza/gruppi.js';
import * as posti from './varianza/posti.js';
import * as rapporto from './varianza/rapporto.js';

const STRUMENTI = { gruppi, rapporto, fattori, posti };

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'gruppi',
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, {
            classe: 'lab-statistica',
            alto: 300,
            scelte: 'Esempio'
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
