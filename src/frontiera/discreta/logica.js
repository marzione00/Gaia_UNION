/** Logica delle proposizioni (3.8.0): formule scritte come testo, tavole di verità, conseguenza ed equivalenza, forma a
 * clausole e ricerca di un'assegnazione che le soddisfi. Un albero è `{ v: 'p' }` per una lettera oppure
 * `{ op, figli }`, con `op` fra non, e, o, se, sse, xor. */

const SEGNI = {
    '¬': 'non',
    '!': 'non',
    '~': 'non',
    '∧': 'e',
    '&': 'e',
    '∨': 'o',
    '|': 'o',
    '→': 'se',
    '->': 'se',
    '=>': 'se',
    '↔': 'sse',
    '<->': 'sse',
    '<=>': 'sse',
    '⊕': 'xor',
    '^': 'xor'
};
/** Dal legame più debole al più forte; `se` si raggruppa a destra. */
const LIVELLI = [['sse'], ['se'], ['o', 'xor'], ['e']];
const PASSI = /\s*(<->|<=>|->|=>|[¬!~∧&∨|→↔⊕^()]|[a-zA-Z]\w*)/y;

function simboli(testo) {
    const trovati = [];
    PASSI.lastIndex = 0;
    while (PASSI.lastIndex < testo.trimEnd().length) {
        const da = PASSI.lastIndex,
            passo = PASSI.exec(testo);
        if (!passo) throw new Error(`simbolo inatteso: ${testo.slice(da).trim()[0]}`);
        trovati.push(passo[1]);
    }
    return trovati;
}

/** Legge una formula: ¬ lega più di ∧, poi ∨ e ⊕, poi →, infine ↔. Accetta anche ! & | -> <->. */
export function leggiFormula(testo) {
    const s = simboli(testo);
    let k = 0;
    const chi = () => SEGNI[s[k]];

    function semplice() {
        const x = s[k++];
        if (x === '(') {
            const dentro = livello(0);
            if (s[k++] !== ')') throw new Error('manca una parentesi chiusa');
            return dentro;
        }
        if (SEGNI[x] === 'non') return { op: 'non', figli: [semplice()] };
        if (!x || SEGNI[x] || x === ')') throw new Error('manca una lettera');
        return { v: x };
    }
    function livello(l) {
        if (l === LIVELLI.length) return semplice();
        let sinistra = livello(l + 1);
        while (LIVELLI[l].includes(chi())) {
            const op = SEGNI[s[k++]],
                destra = op === 'se' ? livello(l) : livello(l + 1);
            sinistra = { op, figli: [sinistra, destra] };
        }
        return sinistra;
    }
    const albero = livello(0);
    if (k < s.length) throw new Error(`di troppo: ${s[k]}`);
    return albero;
}

const CONTI = {
    non: a => !a,
    e: (a, b) => a && b,
    o: (a, b) => a || b,
    xor: (a, b) => a !== b,
    se: (a, b) => !a || b,
    sse: (a, b) => a === b
};
/** Il valore di una formula per un'assegnazione `{ p: true, q: false }`. */
export const valuta = (f, valori) => (f.v ? Boolean(valori[f.v]) : CONTI[f.op](...f.figli.map(g => valuta(g, valori))));

/** Le lettere di una o più formule, in ordine alfabetico. */
export function lettere(...formule) {
    const trovate = new Set(),
        cerca = f => (f.v ? trovate.add(f.v) : f.figli.forEach(cerca));
    formule.forEach(cerca);
    return [...trovate].sort();
}
/** Tutte le assegnazioni, a partire da quella in cui ogni lettera è vera. */
export const assegnazioni = nomi =>
    Array.from({ length: 2 ** nomi.length }, (_, k) =>
        Object.fromEntries(nomi.map((n, i) => [n, !((k >> (nomi.length - 1 - i)) & 1)]))
    );
/** Le parti di una formula, dalle più interne alla formula intera, senza ripetizioni e senza le lettere. */
export function parti(f) {
    const viste = new Map(),
        cerca = g => {
            if (g.v) return;
            g.figli.forEach(cerca);
            viste.set(scrivi(g), g);
        };
    cerca(f);
    return [...viste.values()];
}

/** Vera sempre, falsa sempre, oppure dipende: `null`. */
export function natura(f) {
    const esiti = assegnazioni(lettere(f)).map(v => valuta(f, v));
    return esiti.every(Boolean) ? true : esiti.some(Boolean) ? null : false;
}
/** Le assegnazioni in cui due formule danno valori diversi: nessuna, se sono equivalenti. */
export const differenze = (f, g) => assegnazioni(lettere(f, g)).filter(v => valuta(f, v) !== valuta(g, v));
/** Le assegnazioni in cui le premesse sono vere e la conclusione falsa: nessuna, se la conclusione segue. */
export const controesempi = (premesse, conclusione) =>
    assegnazioni(lettere(...premesse, conclusione)).filter(
        v => premesse.every(p => valuta(p, v)) && !valuta(conclusione, v)
    );

const NOTE = {
    non: ['¬', '\\lnot '],
    e: ['∧', '\\land '],
    o: ['∨', '\\lor '],
    xor: ['⊕', '\\oplus '],
    se: ['→', '\\to '],
    sse: ['↔', '\\leftrightarrow ']
};
/** La formula come testo, o in LaTeX con `tex`. Le parentesi mancano soltanto attorno alle lettere e alle negazioni, e
 * nelle catene di sole ∧ o di sole ∨: così l'ordine delle operazioni si vede senza ricordare le precedenze. */
export function scrivi(f, tex = false) {
    if (f.v) return f.v;
    const segno = NOTE[f.op][tex ? 1 : 0],
        chiudi = g => {
            const testo = scrivi(g, tex),
                sola = g.v || g.op === 'non',
                catena = g.op === f.op && (f.op === 'e' || f.op === 'o');
            return sola || catena ? testo : `(${testo})`;
        };
    if (f.op === 'non') return segno + chiudi(f.figli[0]);
    return `${chiudi(f.figli[0])} ${segno.trim()} ${chiudi(f.figli[1])}`;
}

/** Le clausole che escludono, una per una, le assegnazioni in cui la formula è falsa. Una clausola è un oggetto
 * `{ p: true, q: false }`, da leggere «p oppure non q». */
export const clausole = f => {
    const nomi = lettere(f);
    return assegnazioni(nomi)
        .filter(v => !valuta(f, v))
        .map(v => Object.fromEntries(nomi.map(n => [n, !v[n]])));
};
/** Cerca un'assegnazione che renda vere tutte le clausole, con il metodo di Davis, Putnam, Logemann e Loveland: prima le
 * scelte obbligate, poi un tentativo. Restituisce l'assegnazione, o null, e quanti tentativi ha fatto. */
export function soddisfa(elenco) {
    let tentativi = 0;
    function cerca(resto, scelti) {
        for (;;) {
            if (resto.some(c => !Object.keys(c).length)) return null;
            const sola = resto.find(c => Object.keys(c).length === 1);
            if (!sola) break;
            const [[n, v]] = Object.entries(sola);
            scelti = { ...scelti, [n]: v };
            resto = riduci(resto, n, v);
        }
        if (!resto.length) return scelti;
        const n = Object.keys(resto[0])[0];
        for (const v of [resto[0][n], !resto[0][n]]) {
            tentativi++;
            const trovata = cerca(riduci(resto, n, v), { ...scelti, [n]: v });
            if (trovata) return trovata;
        }
        return null;
    }
    const riduci = (tutte, n, v) =>
        tutte
            .filter(c => c[n] !== v)
            .map(c => {
                const { [n]: _, ...altre } = c;
                return altre;
            });
    return { valori: cerca(elenco, {}), tentativi };
}
