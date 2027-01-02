/** Laboratorio «Teletrasporto» (3.24.0): due bit dentro un qubit, lo stato trasferito passo per passo, le coppie imperfette con la
 * loro distillazione, le catene di collegamenti. */
import { quadro } from './quadro.js';
import * as catena from './trasporto/catena.js';
import * as fedelta from './trasporto/fedelta.js';
import * as superdensa from './trasporto/superdensa.js';
import * as trasferimento from './trasporto/trasferimento.js';

const STRUMENTI = { superdensa, trasferimento, fedelta, catena };

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'superdensa',
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, {
            classe: 'lab-statistica lab-apprendimento lab-quantistica',
            alto: 300,
            scelte: { superdensa: 'Messaggio', trasferimento: 'Letture di Ada', fedelta: 'Coppia', catena: 'Linea' }[
                vista
            ]
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
