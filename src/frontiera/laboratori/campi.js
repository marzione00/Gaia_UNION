/** Laboratorio «Curve, superfici, campi vettoriali» (3.7.0): il moto lungo una curva, il lavoro di un campo, vortici e sorgenti dentro un
 * cerchio, un pezzetto di superficie nello spazio. */
import * as curva from './campi/curva.js';
import * as lavoro from './campi/lavoro.js';
import * as superficie from './campi/superficie.js';
import * as vortici from './campi/vortici.js';
import { quadro } from './quadro.js';

const STRUMENTI = { curva, lavoro, vortici, superficie };
const ALTEZZE = { curva: 316, lavoro: 464, vortici: 316, superficie: 316 };
const SCELTE = { curva: 'Curva', lavoro: 'Percorso', vortici: 'Campo', superficie: 'Superficie' };

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'lavoro',
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, {
            classe: 'lab-campi',
            alto: ALTEZZE[vista],
            scelte: SCELTE[vista]
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
