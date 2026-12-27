/** Laboratorio «Indizi e credenze» (3.14.0): una rete di cause ed effetti a cui dare indizi, i cammini aperti e chiusi fra due
 * nodi, le risposte per estrazione, gli stati nascosti dietro una fila di lanci. */
import * as cammini from './indizi/cammini.js';
import * as campiona from './indizi/campiona.js';
import * as nascosti from './indizi/nascosti.js';
import * as rete from './indizi/rete.js';
import { quadro } from './quadro.js';

const STRUMENTI = { rete, cammini, campiona, nascosti };

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'rete',
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, {
            classe: 'lab-statistica lab-apprendimento',
            alto: 290,
            scelte: 'Rete'
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
