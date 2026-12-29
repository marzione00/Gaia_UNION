/** Laboratorio «Lambda calcolo e correttezza» (3.11.0): ridurre un termine un passo alla volta, dedurne il tipo, risalire un programma dalla
 * proprietà finale. */
import * as prove from './lambda/prove.js';
import * as riduci from './lambda/riduci.js';
import * as tipi from './lambda/tipi.js';
import { quadro } from './quadro.js';

const STRUMENTI = { riduci, tipi, prove };

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'riduci',
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, {
            classe: 'lab-lambda',
            alto: 200,
            scelte: 'Esempio'
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
