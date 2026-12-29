/** Laboratorio «Stima dei parametri» (3.13.0): più modi di indovinare un valore messi alla prova su migliaia di campioni, la
 * verosimiglianza di un parametro, un'opinione che cambia con i dati. */
import { quadro } from './quadro.js';
import * as aggiorna from './stime/aggiorna.js';
import * as gara from './stime/gara.js';
import * as verosimiglianza from './stime/verosimiglianza.js';

const STRUMENTI = { gara, verosimiglianza, aggiorna };

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'gara',
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, {
            classe: 'lab-statistica',
            alto: 300,
            scelte: 'Esempio'
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
