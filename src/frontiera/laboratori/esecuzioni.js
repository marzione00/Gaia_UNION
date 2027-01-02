/** Laboratorio «Programmazione quantistica» (3.17.0): dal programma ai conteggi. Un programma che costruisce un circuito, lo stesso circuito in
 * tre linguaggi, quante esecuzioni servono, un esperimento con guasti e barre d'errore. */
import * as esperimento from './esecuzioni/esperimento.js';
import * as frequenze from './esecuzioni/frequenze.js';
import * as lingue from './esecuzioni/lingue.js';
import * as scrivi from './esecuzioni/scrivi.js';
import { quadro } from './quadro.js';

const STRUMENTI = { scrivi, lingue, frequenze, esperimento };

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'scrivi',
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, {
            classe: 'lab-statistica lab-apprendimento lab-quantistica',
            alto: 280,
            scelte: { scrivi: 'Programma', lingue: 'Circuito', frequenze: 'Esito', esperimento: 'Macchina' }[vista]
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
