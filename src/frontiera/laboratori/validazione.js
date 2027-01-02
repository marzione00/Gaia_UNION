/** Laboratorio «Validazione dei modelli» (3.14.0): curve che imparano a memoria, distorsione e varianza, parti a rotazione, colonne scelte
 * guardando la risposta. */
import { quadro } from './quadro.js';
import * as fuga from './validazione/fuga.js';
import * as gradi from './validazione/gradi.js';
import * as pieghe from './validazione/pieghe.js';
import * as scomposta from './validazione/scomposta.js';

const STRUMENTI = { gradi, scomposta, pieghe, fuga };

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'gradi',
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, {
            classe: 'lab-statistica lab-apprendimento',
            alto: 400,
            scelte: 'Esempio'
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
