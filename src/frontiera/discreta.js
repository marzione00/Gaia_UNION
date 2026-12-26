/** Il motore della matematica discreta (3.8.0): formule logiche, relazioni, ricorrenze, conteggi, resti, strutture
 * algebriche finite, grafi. I laboratori e le prove passano da qui; ogni parte sta in un modulo di `discreta/`. */
export {
    assegnazioni,
    clausole,
    controesempi,
    differenze,
    leggiFormula,
    lettere,
    natura,
    parti,
    scrivi,
    soddisfa,
    valuta
} from './discreta/logica.js';
export {
    chiusura,
    classi,
    daRighe,
    diEquivalenza,
    diOrdine,
    frecce,
    inFila,
    proprieta,
    quantifica,
    vuota
} from './discreta/relazioni.js';
export { chiusa, radici, ricorri } from './discreta/ricorrenze.js';
export { binomiale, percorsi, tartaglia, zone } from './discreta/combinatoria.js';
export { cicli, cinese, euclide, fi, inverso, mcd, ordine, potenza, resto } from './discreta/modulare.js';
export {
    assiomi,
    generato,
    inversoIn,
    laterali,
    polinomio,
    potenze,
    prodotto,
    struttura,
    tabella
} from './discreta/gruppi.js';
export {
    cammino,
    colora,
    componenti,
    dijkstra,
    euleriano,
    gradi,
    kruskal,
    leggiGrafo,
    numeroCromatico,
    visita
} from './discreta/grafi.js';
