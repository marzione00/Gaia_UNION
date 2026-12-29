/** Laboratorio «Funzioni di una variabile» (3.7.0): la stessa curva guardata con sei strumenti. Il limite con le due fasce, la
 * secante che diventa tangente, lo studio con la derivata, i polinomi di Taylor, le strisce di un'area, l'area senza fine.
 * Ogni strumento è un modulo di src/frontiera/laboratori/funzioni/, con la forma descritta in quadro.js. */
import { funzione, inTeX, leggi } from '../analisi.js';
import { quadro } from './quadro.js';
import * as area from './funzioni/area.js';
import * as improprio from './funzioni/improprio.js';
import * as limite from './funzioni/limite.js';
import * as studio from './funzioni/studio.js';
import * as tangente from './funzioni/tangente.js';
import * as taylor from './funzioni/taylor.js';

const STRUMENTI = { limite, tangente, studio, taylor, area, improprio };
/** Lo studio disegna due piani, uno sopra l'altro. */
const ALTEZZE = { studio: 420 };

/** La funzione della configurazione, come albero e come funzione da calcolare. */
function prepara(q) {
    q.albero = leggi(q.conf.f);
    q.f = funzione(q.albero);
}

/** Uno strumento senza una formula sua mostra quella della funzione. */
const conFormula = strumento => ({
    ...strumento,
    apri(q) {
        const aperto = strumento.apri(q);
        return { scritta: () => `f(x)=${inTeX(q.albero)}`, ...aperto };
    }
});

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'tangente',
        { chiudi, stato } = quadro(radice, conFormula(STRUMENTI[vista]), configurazione, {
            classe: 'lab-funzioni',
            alto: ALTEZZE[vista],
            diSolito: { f: 'x^2', x: [-3, 3] },
            prepara
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
