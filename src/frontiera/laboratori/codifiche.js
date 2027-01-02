/** Laboratorio «Apprendimento quantistico» (3.22.0): un dato scritto come angolo, le somiglianze fra stati, un circuito che
 * impara una curva, le somiglianze che svaniscono con tanti qubit. */
import * as angoli from './codifiche/angoli.js';
import * as concentra from './codifiche/concentra.js';
import * as nucleo from './codifiche/nucleo.js';
import * as serie from './codifiche/serie.js';
import { quadro } from './quadro.js';

const STRUMENTI = { angoli, nucleo, serie, concentra };

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'angoli',
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, {
            classe: 'lab-statistica lab-apprendimento lab-quantistica',
            alto: 300,
            scelte: { angoli: 'Dati', nucleo: 'Dati', serie: 'Curva', concentra: 'Registro' }[vista]
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
