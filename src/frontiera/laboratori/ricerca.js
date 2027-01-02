/** Laboratorio «Algoritmo di Grover» (3.18.0): l'algoritmo di Grover. Le ampiezze attorno alla media, la rotazione in un piano, una formula
 * trasformata in scatola, il punto in cui conviene. */
import { quadro } from './quadro.js';
import * as ampiezze from './ricerca/ampiezze.js';
import * as clausole from './ricerca/clausole.js';
import * as conviene from './ricerca/conviene.js';
import * as piano from './ricerca/piano.js';

const STRUMENTI = { ampiezze, piano, clausole, conviene };

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'ampiezze',
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, {
            classe: 'lab-statistica lab-apprendimento lab-quantistica',
            alto: 300,
            scelte: { ampiezze: 'Soluzioni', piano: 'Casi', clausole: 'Formula', conviene: 'Macchine' }[vista]
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
