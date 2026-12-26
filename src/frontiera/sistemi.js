/** Il motore dei sistemi di calcolo (3.9.0): bit, circuiti, processore, cache, processi, pagine, rete, basi di dati. I
 * laboratori e le prove passano da qui; ogni parte sta in un modulo di `sistemi/`. */
export * from './sistemi/bit.js';
export { colpo, livelli, onda, PORTE, propaga, RETI, righe } from './sistemi/porte.js';
export { assembla, esegui, Macchina, REGISTRI } from './sistemi/processore.js';
export { bilancio, campi, ORDINI, scomponi, segui, tabella, tempoMedio } from './sistemi/cache.js';
export { pianifica, POLITICHE } from './sistemi/turni.js';
export { indici, mancate, REGOLE_PAGINE, sostituisci, traduci } from './sistemi/pagine.js';
export {
    bitIp,
    contiene,
    controllo,
    dividi,
    imbusta,
    instrada,
    numeroIp,
    resa,
    reteDi,
    spedisci,
    STRATI,
    testoIp
} from './sistemi/rete.js';
export { interroga } from './sistemi/interroga.js';
export {
    albero,
    AlberoB,
    chiavi,
    chiusura,
    conflitti,
    leggiDipendenza,
    leggiStoria,
    simula,
    violazioni
} from './sistemi/basi.js';
