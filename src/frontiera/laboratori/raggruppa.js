/** Laboratorio «Raggruppamento» (3.14.0): centri che si spostano, campane sovrapposte, fusioni, zone fitte, quanti gruppi
 * reggono al confronto con il caso. */
import { quadro } from './quadro.js';
import * as dendro from './raggruppa/dendro.js';
import * as densita from './raggruppa/densita.js';
import * as medie from './raggruppa/medie.js';
import * as miscuglio from './raggruppa/miscuglio.js';
import * as quanti from './raggruppa/quanti.js';

const STRUMENTI = { medie, miscuglio, dendro, densita, quanti };

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'medie',
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, {
            classe: 'lab-statistica lab-apprendimento',
            alto: 330,
            scelte: 'Dati'
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
