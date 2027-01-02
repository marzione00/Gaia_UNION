/** Laboratorio «Reticoli» (3.24.0): le basi di un reticolo e la loro riduzione, le equazioni con un errore piccolo, un bit cifrato
 * con il mezzo giro, la struttura dei polinomi e le misure di ML-KEM. */
import { quadro } from './quadro.js';
import * as base from './reticoli/base.js';
import * as cifra from './reticoli/cifra.js';
import * as errori from './reticoli/errori.js';
import * as moduli from './reticoli/moduli.js';

const STRUMENTI = { base, errori, cifra, moduli };

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'base',
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, {
            classe: 'lab-statistica lab-apprendimento lab-quantistica',
            alto: 300,
            scelte: { base: 'Base', errori: 'Segreto', cifra: 'Misure', moduli: 'Taglia' }[vista]
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
