/** Laboratorio «Strutture dati» (3.10.0): tabelle hash, alberi di ricerca, mucchi, gruppi che si uniscono. */
import { quadro } from './quadro.js';
import * as albero from './strutture/albero.js';
import * as gruppi from './strutture/gruppi.js';
import * as hash from './strutture/hash.js';
import * as mucchio from './strutture/mucchio.js';

const STRUMENTI = { hash, albero, mucchio, gruppi };

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'hash',
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, {
            classe: 'lab-strutture',
            alto: 280,
            scelte: 'Esempio'
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
