/** Laboratorio «Modelli generativi» (3.15.0): una cifra per ogni punto di un piano, una campana che ne imita due, il rumore che torna
 * forma, una richiesta seguita con più o meno insistenza. */
import * as copre from './genera/copre.js';
import * as diffusione from './genera/diffusione.js';
import * as guida from './genera/guida.js';
import * as piano from './genera/piano-cifre.js';
import { quadro } from './quadro.js';

const STRUMENTI = { piano, copre, diffusione, guida };

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'piano',
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, {
            classe: 'lab-statistica lab-apprendimento lab-neurali',
            alto: 330,
            scelte: { piano: 'Punto', copre: 'Forma', diffusione: 'Esempi', guida: 'Richiesta' }[vista]
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
