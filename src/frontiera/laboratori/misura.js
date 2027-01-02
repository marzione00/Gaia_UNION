/** Laboratorio «Misura quantistica» (3.16.0): la porta di misura su un qubit di un registro, i filtri in fila, due stati da distinguere, una
 * copia che riesce soltanto a metà. */
import * as copia from './misura/copia.js';
import * as distingui from './misura/distingui.js';
import * as filtri from './misura/filtri.js';
import * as porta from './misura/porta.js';
import { quadro } from './quadro.js';

const STRUMENTI = { porta, filtri, distingui, copia };

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'porta',
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, {
            classe: 'lab-statistica lab-apprendimento lab-quantistica',
            alto: 330,
            scelte: { porta: 'Stato', filtri: 'Fila', distingui: 'Stati', copia: 'Copia' }[vista]
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
