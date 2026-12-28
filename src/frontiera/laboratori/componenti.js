/** Laboratorio «Componenti principali» (3.14.0): l'ombra più lunga di una nuvola, cifre rifatte con pochi numeri, quante
 * componenti tenere, una striscia arrotolata da distendere. */
import * as cifre from './componenti/cifre.js';
import * as ombra from './componenti/ombra.js';
import * as striscia from './componenti/striscia.js';
import * as vini from './componenti/vini.js';
import { quadro } from './quadro.js';

const STRUMENTI = { ombra, cifre, vini, striscia };

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'ombra',
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, {
            classe: 'lab-statistica lab-apprendimento',
            alto: 312,
            scelte: 'Dati'
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
