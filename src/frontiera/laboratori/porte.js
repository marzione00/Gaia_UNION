/** Laboratorio «Porte logiche» (3.9.0): un circuito da accendere filo per filo, e i segnali nel tempo quando ci sono delle
 * memorie. */
import * as nelTempo from './porte/onda.js';
import * as rete from './porte/rete.js';
import { quadro } from './quadro.js';

const STRUMENTI = { rete, onda: nelTempo };

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'rete',
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, {
            classe: 'lab-porte',
            alto: vista === 'rete' ? 300 : 280,
            scelte: 'Circuito'
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
