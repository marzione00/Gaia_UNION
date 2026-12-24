// La mappa della prova (2.5.0): una casella per quesito, con il suo stato, accanto al registro della console.
// Qui si tiene soltanto il conto: il disegno sta in vista.js, così la mappa si collauda senza una tela.
import { esito } from './terminale/prova.js';

/** Gli stati di una casella e come la legenda li chiama. */
export const LEGENDA = {
    corrente: 'in vista',
    data: 'con risposta',
    saltata: 'saltata',
    nuova: 'da vedere',
    esatta: 'esatta',
    errata: 'errata',
    omessa: 'omessa'
};

/**
 * Lo stato di ogni quesito della prova sullo schermo, oppure null senza prova. Durante la prova distingue il quesito
 * sullo schermo, quelli con una risposta, quelli saltati e quelli non ancora visti; a prova chiusa dice soltanto se
 * la risposta era esatta, errata oppure omessa.
 */
export function stati(t) {
    const run = t?.run;
    if (!run) return null;
    const visto = Math.max(run.massimo || 0, run.index || 0);
    return run.questions.map((q, i) => {
        const data = run.answers[q.id] || null;
        const stato = run.ended
            ? esito(q, run.answers)
            : i === run.index
              ? 'corrente'
              : data
                ? 'data'
                : i <= visto
                  ? 'saltata'
                  : 'nuova';
        return { n: i + 1, id: q.id, stato, data, corrente: !run.ended && i === run.index, unita: q.unita };
    });
}

/** Quante caselle stanno in ciascuno stato. */
export function conta(elenco) {
    const c = Object.fromEntries(Object.keys(LEGENDA).map(k => [k, 0]));
    for (const e of elenco || []) c[e.stato]++;
    // Il quesito sullo schermo può avere già una risposta: conta anche fra quelle date.
    c.risposte = (elenco || []).filter(e => e.data).length;
    return c;
}

/**
 * Le caselle in una larghezza: quante colonne, quanto è grande il lato e quante righe servono. Il lato resta fra
 * `min` e `max` pixel e parte dal più grande: con `alto` le colonne crescono finché la griglia sta in quell'altezza,
 * così una prova di venti quesiti ha caselle comode e una di sessanta resta tutta in vista.
 */
export function griglia(n, larghezza, { min = 26, max = 44, gap = 6, alto = Infinity } = {}) {
    const quanti = Math.max(1, n),
        w = Math.max(min, larghezza);
    const misura = colonne => {
        const lato = Math.max(min, Math.min(max, Math.floor((w - (colonne - 1) * gap) / colonne))),
            righe = Math.ceil(quanti / colonne);
        return { colonne, lato, gap, righe, altezza: righe * (lato + gap) - gap };
    };
    const poche = Math.max(1, Math.min(quanti, Math.floor((w + gap) / (max + gap)))),
        tante = Math.max(poche, Math.min(quanti, 12, Math.floor((w + gap) / (min + gap))));
    let g = misura(poche);
    for (let c = poche + 1; c <= tante && g.altezza > alto; c++) g = misura(c);
    return g;
}

/** Il comando che una casella esegue: durante la prova porta al quesito, a prova chiusa ne stampa la correzione. */
export function comando(t, n) {
    if (!t?.run) return null;
    return t.run.ended ? `CORREZIONE ${n}` : `VAI ${n}`;
}
