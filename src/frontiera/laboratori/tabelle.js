/** Laboratorio «Basi di dati» (3.9.0): un'interrogazione clausola per clausola, dipendenze e chiavi, un indice ad albero, le
 * transazioni che si incrociano. */
import * as albero from './tabelle/albero.js';
import * as dipendenze from './tabelle/dipendenze.js';
import * as interroga from './tabelle/interroga.js';
import * as storia from './tabelle/storia.js';
import { quadro } from './quadro.js';

const STRUMENTI = { interroga, dipendenze, albero, storia };

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'interroga',
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, {
            classe: 'lab-tabelle',
            alto: { interroga: 10, dipendenze: 230, albero: 280, storia: 300 }[vista],
            scelte: 'Esempio'
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
