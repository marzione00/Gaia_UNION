/** Laboratorio «Funzioni di due variabili» (3.7.0): una funzione di due variabili vista dall'alto. Il gradiente e il profilo lungo
 * una direzione, la discesa a passi, un massimo cercato su un vincolo. */
import { funzione, leggi } from '../analisi.js';
import * as discesa from './livelli/discesa.js';
import * as gradiente from './livelli/gradiente.js';
import * as vincolo from './livelli/vincolo.js';
import { quadro } from './quadro.js';

const STRUMENTI = { gradiente, discesa, vincolo };
/** La discesa ha soltanto la mappa; gli altri due anche il profilo sotto. */
const ALTEZZE = { gradiente: 464, vincolo: 452 };

function prepara(q) {
    q.albero = leggi(q.conf.f);
    q.f = funzione(q.albero, 'x', 'y');
}

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'gradiente',
        alto = configurazione.libera === false ? undefined : ALTEZZE[vista],
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, { classe: 'lab-livelli', alto, prepara });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
