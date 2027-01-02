/** Laboratorio «Intervalli di confidenza» (3.13.0): cento reti lanciate sullo stesso numero, la copertura di tre metodi per una quota, il
 * ricampionamento, più studi messi insieme. */
import * as quote from './intervalli/quote.js';
import * as reti from './intervalli/reti.js';
import * as ripesca from './intervalli/ripesca.js';
import * as studi from './intervalli/studi.js';
import { quadro } from './quadro.js';

const STRUMENTI = { reti, quote, ripesca, studi };

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'reti',
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, {
            classe: 'lab-statistica',
            alto: 300,
            scelte: 'Esempio'
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
