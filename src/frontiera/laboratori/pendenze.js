/** Laboratorio «Equazioni differenziali» (3.7.0): un'equazione differenziale come disegno. Una vista mostra il campo di
 * y' = f(x, y), la soluzione che passa per un punto e i passi di Eulero; l'altra l'oscillatore, libero, smorzato o spinto. */
import { funzione, leggi } from '../analisi.js';
import { quadro } from './quadro.js';
import * as campo from './pendenze/campo.js';
import * as oscillatore from './pendenze/oscillatore.js';

const STRUMENTI = { campo, oscillatore };

function prepara(q) {
    if (!q.conf.f) return;
    q.albero = leggi(q.conf.f);
    q.f = funzione(q.albero, 'x', 'y');
}

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'campo',
        { chiudi, stato } = quadro(radice, STRUMENTI[vista], configurazione, {
            classe: 'lab-pendenze',
            scelte: 'Equazione',
            prepara
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
