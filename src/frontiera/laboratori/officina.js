/** Laboratorio «Compilazione dei circuiti» (3.17.0): dalle porte che si vogliono a quelle che una macchina possiede. Parole di H e T, una porta
 * controllata in tre pezzi, circuiti accorciati, scambi per avvicinare i qubit, righe di segni al posto delle ampiezze. */
import * as mappa from './officina/mappa.js';
import * as parole from './officina/parole.js';
import * as pezzi from './officina/pezzi.js';
import * as riscrivi from './officina/riscrivi.js';
import * as segni from './officina/segni.js';
import { quadro } from './quadro.js';

const STRUMENTI = { parole, pezzi, riscrivi, mappa, segni };

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'parole',
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, {
            classe: 'lab-statistica lab-apprendimento lab-quantistica',
            alto: 300,
            scelte: { parole: 'Porta', pezzi: 'Porta', riscrivi: 'Circuito', mappa: 'Circuito', segni: 'Circuito' }[
                vista
            ]
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
