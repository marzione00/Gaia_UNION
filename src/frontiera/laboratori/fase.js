/** Laboratorio «Stima di fase» (3.18.0): leggere un angolo. Un controllo fra due H, le cifre una alla volta, la distribuzione quando la fase non è
 * esatta, più livelli insieme. */
import * as cifre from './fase/cifre.js';
import * as livelli from './fase/livelli.js';
import * as picco from './fase/picco.js';
import * as prova from './fase/prova.js';
import { quadro } from './quadro.js';

const STRUMENTI = { prova, cifre, picco, livelli };

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'prova',
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, {
            classe: 'lab-statistica lab-apprendimento lab-quantistica',
            alto: 300,
            scelte: { prova: 'Fase', cifre: 'Fase', picco: 'Fase', livelli: 'Sistema' }[vista]
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
