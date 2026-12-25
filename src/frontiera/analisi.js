/** I conti dell'analisi (3.7.0): espressioni scritte a mano, derivate di ogni ordine, limiti, somme e integrali, armoniche,
 * equazioni differenziali, curve di livello, integrali doppi, curve e campi.
 * Funzioni pure, provate da tests/frontiera/analisi.test.mjs. Le parti sono in src/frontiera/analisi/. */
export { leggi, valore, funzione, inTeX } from './analisi/espressioni.js';
export { serie, taylor, polinomio, derivata, gradiente, hessiana } from './analisi/derivate.js';
export { delta, termini, soglia } from './analisi/limiti.js';
export { integrale, strisce, somma } from './analisi/integrali.js';
export { ONDE, armoniche, quota } from './analisi/fourier.js';
export { traiettoria, eulero, oscillatore, aRegime } from './analisi/equazioni.js';
export { isolinea, discesa, natura } from './analisi/livelli.js';
export { area, colonne, contorno, doppio, jacobiano, sezione } from './analisi/doppi.js';
export { campo, estensione, giro, lavoro, lunghezza, moto, pezzo, potenza, vettoriale } from './analisi/campi.js';
