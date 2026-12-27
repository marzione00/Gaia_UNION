/** I conti della statistica (3.13.0), raccolti dalle loro parti: riassunti di un gruppo di dati, estrazioni, stime,
 * intervalli, verifiche di ipotesi, modelli lineari, confronti fra gruppi, ranghi, dati in ordine di tempo. Funzioni pure,
 * provate da tests/frontiera/statistica.test.mjs. */
export { chi, effe, normale, quantile, student, tDi, zDi } from './statistica/distribuzioni.js';
export * from './statistica/descrivi.js';
export * from './statistica/estrai.js';
export * from './statistica/stima.js';
export * from './statistica/intervalli.js';
export * from './statistica/verifica.js';
export * from './statistica/modello.js';
export * from './statistica/varianza.js';
export * from './statistica/ordine.js';
export * from './statistica/serie.js';
