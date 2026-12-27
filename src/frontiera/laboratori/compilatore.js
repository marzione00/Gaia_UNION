/** Laboratorio «Un piccolo compilatore» (3.12.0): le fasi della traduzione, la macchina a pila, le passate che accorciano il
 * codice, i nomi divisi fra i registri. */
import * as fasi from './compilatore/fasi.js';
import * as passate from './compilatore/passate.js';
import * as pila from './compilatore/pila.js';
import * as registri from './compilatore/registri.js';
import { quadro } from './quadro.js';

const STRUMENTI = { fasi, pila, passate, registri };

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'fasi',
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, {
            classe: 'lab-compilatore',
            alto: 260,
            scelte: 'Esempio'
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
