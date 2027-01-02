/** Laboratorio «Porte a un qubit» (3.17.0): le porte a un qubit come giri di una sfera. Una porta ripetuta, un asse e un angolo che
 * diventano una matrice, tre manopole per una porta qualunque, un mezzo giro che corregge i propri errori. */
import * as impulsi from './giri/impulsi.js';
import * as matrice from './giri/matrice.js';
import * as porta from './giri/porta.js';
import * as tregiri from './giri/tregiri.js';
import { quadro } from './quadro.js';

const STRUMENTI = { porta, matrice, tregiri, impulsi };

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'porta',
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, {
            classe: 'lab-statistica lab-apprendimento lab-quantistica',
            alto: 300,
            scelte: { porta: 'Partenza', matrice: 'Giro', tregiri: 'Porta', impulsi: 'Spinta' }[vista]
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
