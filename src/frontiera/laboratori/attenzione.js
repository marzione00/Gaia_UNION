/** Laboratorio «Attenzione e transformer» (3.15.0): parole tagliate in pezzi, posti che si interrogano a vicenda, una rete di due strati che
 * continua un motivo già visto, un testo scritto una parola alla volta. */
import * as confronto from './attenzione/confronto.js';
import * as motivo from './attenzione/motivo.js';
import * as pezzi from './attenzione/pezzi.js';
import * as scrivi from './attenzione/scrivi.js';
import { quadro } from './quadro.js';

const STRUMENTI = { pezzi, confronto, motivo, scrivi };

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'confronto',
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, {
            classe: 'lab-statistica lab-apprendimento lab-neurali',
            alto: 330,
            scelte: { pezzi: 'Parola', confronto: 'Testa', motivo: 'Motivo', scrivi: 'Scelta' }[vista]
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
