/** Laboratorio «Progettazione di algoritmi» (3.10.0): scelte golose, tabelle di sottoproblemi, cammini con pesi negativi, flussi, un giro. */
import * as cammini from './progetto/cammini.js';
import * as flusso from './progetto/flusso.js';
import * as giro from './progetto/giro.js';
import * as intervalli from './progetto/intervalli.js';
import * as tabella from './progetto/tabella.js';
import { quadro } from './quadro.js';

const STRUMENTI = { intervalli, tabella, cammini, flusso, giro };

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'intervalli',
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, {
            classe: 'lab-progetto',
            alto: 300,
            scelte: 'Esempio'
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
