/** Il motore degli algoritmi (3.10.0): un piccolo Python eseguito riga per riga, strutture dati, ordinamenti, crescita dei
 * costi, tecniche di progetto. I laboratori e le prove passano da qui; ogni parte sta in un modulo di `algoritmi/`. */
export { eseguiPassi } from './algoritmi/esegui.js';
export { insegna } from './algoritmi/incluse.js';
export { Oggetto } from './algoritmi/valori.js';
export { leggiEspressione, leggiProgramma, Sbaglio } from './algoritmi/leggi.js';
export * from './algoritmi/strutture.js';
export * from './algoritmi/ordina.js';
export {
    albero as alberoRicorrenza,
    allunga,
    CRESCITE,
    esponente,
    finoA,
    principale,
    sorpasso
} from './algoritmi/crescita.js';
export * from './algoritmi/progetto.js';
export { flussoMassimo, giriDiArchi, inOrdineDiFrecce, nodiDi } from './algoritmi/flussi.js';
