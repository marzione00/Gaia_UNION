// La scelta della prova (2.3.0): prima una disciplina, poi dentro di essa le unità, una per una. La scelta vive
// qui senza tela, perché si possa collaudare: la pagina della console la disegna e le passa i tocchi.
import { PER_UNIT, PER_DISCIPLINE } from './simulazione.js';

/** Le quattro discipline, nell'ordine del programma. */
export const DISCIPLINE = ['Matematica', 'Fisica', 'Chimica', 'Biologia'];

/** Le unità di una disciplina nel registro: quelle di base, e anche le avanzate se lo studente le ha incluse. */
export function unitaDi(register, disciplina, avanzati = false) {
    return (register?.banche || [])
        .filter(b => b.discipline === disciplina && (avanzati || b.livello !== 'avanzato'))
        .map(b => b.unit);
}

/** Una scelta nuova: la prima disciplina che ha delle unità, e in ciascuna disciplina tutte le sue unità prese. */
export function nuovaScelta(register, avanzati = false) {
    const scelte = {};
    for (const d of DISCIPLINE) scelte[d] = new Set(unitaDi(register, d, avanzati));
    const prima = DISCIPLINE.find(d => scelte[d].size) || DISCIPLINE[0];
    return { aperta: true, disciplina: prima, scelte, pagina: 0, avanzati };
}

/**
 * Riallinea la scelta quando cambiano gli argomenti avanzati: le unità che entrano arrivano già prese, così la
 * disciplina intera resta la disciplina intera; quelle che escono vengono tolte.
 */
export function riallinea(s, register, avanzati) {
    if (s.avanzati === avanzati) return s;
    for (const d of DISCIPLINE) {
        const prima = new Set(unitaDi(register, d, s.avanzati)),
            ora = unitaDi(register, d, avanzati);
        const prese = s.scelte[d] || new Set();
        s.scelte[d] = new Set(ora.filter(u => prese.has(u) || !prima.has(u)));
    }
    s.avanzati = avanzati;
    return s;
}

/** Prende o lascia una unità della disciplina in vista. */
export function alterna(s, unit) {
    const insieme = s.scelte[s.disciplina] || (s.scelte[s.disciplina] = new Set());
    if (insieme.has(unit)) insieme.delete(unit);
    else insieme.add(unit);
    return s;
}

/** Prende tutte le unità della disciplina in vista, oppure nessuna. */
export function tutteNessuna(s, register, tutte) {
    s.scelte[s.disciplina] = new Set(tutte ? unitaDi(register, s.disciplina, s.avanzati) : []);
    return s;
}

/**
 * L'ambito che la scelta chiede alla console: il nome della disciplina se le unità prese sono tutte, il codice
 * se è una sola, altrimenti l'elenco dei codici separati da virgole, nell'ordine del registro. Nessuna unità presa,
 * nessun ambito.
 */
export function ambitoDi(s, register) {
    const tutte = unitaDi(register, s.disciplina, s.avanzati),
        prese = s.scelte[s.disciplina] || new Set();
    const elenco = tutte.filter(u => prese.has(u));
    if (!elenco.length) return null;
    if (elenco.length === tutte.length && tutte.length > 1) return s.disciplina.toLowerCase();
    if (elenco.length === 1) return elenco[0];
    return elenco.join(',');
}

/** Quanti quesiti avrà la prova chiesta: venti su una sola unità, quaranta su più unità. */
export function quesitiDi(s, register) {
    const ambito = ambitoDi(s, register);
    if (!ambito) return 0;
    return ambito.includes(',') || DISCIPLINE.some(d => d.toLowerCase() === ambito) ? PER_DISCIPLINE : PER_UNIT;
}
