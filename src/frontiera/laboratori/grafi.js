/** Laboratorio «Grafi» (3.8.0): cinque algoritmi sullo stesso disegno, un passo alla volta. Visite, cammino più breve,
 * albero di costo minimo, colorazione, percorso che usa ogni arco una volta. */
import { leggiGrafo } from '../discreta.js';
import * as albero from './grafi/albero.js';
import * as cammino from './grafi/cammino.js';
import * as colori from './grafi/colori.js';
import { esecuzione } from './grafi/esecuzione.js';
import * as tratto from './grafi/tratto.js';
import * as visita from './grafi/visita.js';
import { quadro } from './quadro.js';

const STRUMENTI = { visita, cammino, albero, colori, tratto };

/** Un grafo di sei città, buono per tutti gli strumenti. */
const DI_SOLITO = {
    nodi: { A: [6, 48], B: [36, 10], C: [72, 10], D: [36, 88], E: [72, 74], F: [96, 42] },
    archi: [
        ['A', 'B', 4],
        ['A', 'D', 2],
        ['B', 'D', 1],
        ['B', 'C', 5],
        ['D', 'E', 8],
        ['B', 'E', 6],
        ['C', 'E', 2],
        ['C', 'F', 6],
        ['E', 'F', 3]
    ],
    orientato: false
};

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'visita',
        { chiudi, stato } = quadro(radice, esecuzione(STRUMENTI[vista]), configurazione, {
            classe: 'lab-grafi',
            alto: 330,
            scelte: 'Grafo',
            diSolito: DI_SOLITO,
            prepara: q => (q.grafo = leggiGrafo(q.conf))
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
