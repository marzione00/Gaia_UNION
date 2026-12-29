/** Laboratorio «Matrici densità» (3.19.0): stati di cui si sa una parte sola. Una ricetta e il suo punto, metà di una coppia, un rumore che
 * deforma la palla, quanto dura un qubit. */
import * as meta from './miscele/meta.js';
import * as palla from './miscele/palla.js';
import * as ricetta from './miscele/ricetta.js';
import * as tempi from './miscele/tempi.js';
import { quadro } from './quadro.js';

const STRUMENTI = { ricetta, meta, palla, tempi };

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'ricetta',
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, {
            classe: 'lab-statistica lab-apprendimento lab-quantistica',
            alto: 300,
            scelte: { ricetta: 'Ricetta', meta: 'Coppia', palla: 'Rumore', tempi: 'Prova' }[vista]
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
