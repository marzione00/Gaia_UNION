/** Laboratorio «Problemi in NP» (3.11.0): numeri da sommare, insiemi di nodi, una formula che diventa un grafo, la soglia oltre
 * cui le soluzioni spariscono. */
import * as insiemi from './certificati/insiemi.js';
import * as riduzione from './certificati/riduzione.js';
import * as soglia from './certificati/soglia.js';
import * as somma from './certificati/somma.js';
import { quadro } from './quadro.js';

const STRUMENTI = { somma, insiemi, riduzione, soglia };

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'somma',
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, {
            classe: 'lab-certificati',
            alto: 300,
            scelte: 'Esempio'
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
