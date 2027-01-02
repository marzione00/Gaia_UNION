/** Due quantificatori nei due ordini: «per ogni x esiste un y» e «esiste un y per ogni x» sulla stessa relazione. */
import { quantifica } from '../../discreta.js';
import { caselle } from './caselle.js';
import { insiemi } from './due.js';

export const titolo = 'Quantificatori: ordine e significato';
export const predefiniti = { righe: ['100', '010', '001'], x: ['x₁', 'x₂', 'x₃'], y: ['y₁', 'y₂', 'y₃'] };

export function apri(q) {
    const C = caselle(() => q.mostra());
    C.leggi(q.conf);
    q.aggiungi(C.nodo);
    const dice = vera => (vera ? 'vera' : 'falsa');

    function disegna() {
        const { R, x, y } = C,
            { ogniX, unY, ogniY, unX } = quantifica(R),
            comune = unY.vera ? R.map((_, a) => [a, unY.colonna]) : [];
        C.segna(comune);
        q.conti([
            ['∀x ∃y', ogniX.vera ? dice(true) : `falsa: ${x[ogniX.riga]} resta senza`],
            ['∃y ∀x', unY.vera ? `vera: ${y[unY.colonna]} va bene per tutti` : dice(false)],
            ['∀y ∃x', ogniY.vera ? dice(true) : `falsa: ${y[ogniY.colonna]} resta senza`],
            ['∃x ∀y', unX.vera ? `vera: ${x[unX.riga]} arriva a tutti` : dice(false)]
        ]);
        return {
            figura: insiemi(R, x, y, {
                accese: comune,
                spenti: { x: ogniX.vera ? [] : [ogniX.riga], y: [] }
            }),
            bene: ogniX.vera && !unY.vera,
            frase: unY.vera
                ? `Lo stesso y, ${y[unY.colonna]}, serve a ogni x: allora ogni x ha il suo y, e valgono tutte e due le frasi.`
                : ogniX.vera
                  ? 'Ogni x ha un suo y, e nessun y va bene per tutti: la prima frase è vera, la seconda falsa.'
                  : `A ${x[ogniX.riga]} non arriva nessuna freccia da seguire: tutte e due le frasi sono false.`
        };
    }
    return {
        disegna,
        riparti: () => C.leggi(q.conf),
        scritta: () => '\\forall x\\,\\exists y\\;R(x,y)\\qquad\\exists y\\,\\forall x\\;R(x,y)',
        stato: () => quantifica(C.R)
    };
}
