/** Laboratorio «Trasformata di Fourier quantistica» (3.18.0): la trasformata di Fourier quantistica. Un ritmo che diventa un pettine, le lancette dei qubit,
 * il circuito una porta alla volta, una somma fatta con le fasi. */
import { quadro } from './quadro.js';
import * as circuito from './trasformata/circuito.js';
import * as lancette from './trasformata/lancette.js';
import * as ritmo from './trasformata/ritmo.js';
import * as somma from './trasformata/somma.js';

const STRUMENTI = { ritmo, lancette, circuito, somma };

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'ritmo',
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, {
            classe: 'lab-statistica lab-apprendimento lab-quantistica',
            alto: 300,
            scelte: { ritmo: 'Ritmo', lancette: 'Numero', circuito: 'Circuito', somma: 'Addendi' }[vista]
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
