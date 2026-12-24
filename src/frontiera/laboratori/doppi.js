/** Laboratorio «Volumi e regioni» (3.7.0): un volume fatto di colonne, lo stesso volume affettato in due direzioni, le
 * celle che un cambio di variabili allarga e piega. */
import { funzione, leggi } from '../analisi.js';
import * as cambio from './doppi/cambio.js';
import * as colonne from './doppi/colonne.js';
import * as fette from './doppi/fette.js';
import { quadro } from './quadro.js';

const STRUMENTI = { colonne, fette, cambio };
const ALTEZZE = { colonne: 316, fette: 464, cambio: 262 };

function prepara(q) {
    if (!q.conf.f) return;
    q.albero = leggi(q.conf.f);
    q.f = funzione(q.albero, 'x', 'y');
}

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'colonne',
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, {
            classe: 'lab-doppi',
            alto: ALTEZZE[vista],
            scelte: vista === 'cambio' ? 'Coordinate' : 'Funzione',
            prepara
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
