/** Il motore dell'ingegneria del software (3.12.0): oggetti e funzioni, più fili, un piccolo compilatore, prove, versioni e
 * dipendenze. I laboratori e le prove passano da qui; ogni parte sta in un modulo di `software/`. */
export * from './software/oggetti.js';
export * from './software/fili.js';
export {
    alberoDi,
    compila,
    giraPila,
    ignoti,
    interpreta,
    opera,
    perPila,
    scriviPosto,
    scriviRiga,
    treIndirizzi
} from './software/compila.js';
export {
    eseguiTratto,
    finoInFondo,
    interferenze,
    operazioni,
    PASSATE,
    passata,
    registri,
    vivi
} from './software/passate.js';
export { cerca, copertura, esegui, fallisce, funzioneDi, mutanti, riduci, scoperti } from './software/prove.js';
export * from './software/versioni.js';
