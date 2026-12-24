/** The library of the teaching modules (1.91.0): every module of every planet in one list, with search and
 * filters, the links between modules of different planets that treat the same concepts, the thematic paths
 * across the disciplines and the progress of the reader. Pure functions over the index of the modules
 * (content/moduli/index.json, written by scripts/indici/moduli.mjs), used by the page of the library
 * (src/moduli/biblioteca-vista.js), by the reader of the modules and by the tests. */
import { TYPES, FAMILIES, LEVELS } from './moduli.js';

/** The four disciplines, in the order of the sectors of the galaxy, from the prefix of the unit. */
export const DISCIPLINES = Object.freeze(['Matematica', 'Fisica', 'Chimica', 'Biologia']);
const PREFIX = { math: 0, physics: 1, chemistry: 2, biology: 3 };
export const disciplineOf = unit => PREFIX[String(unit).split('-')[0]] ?? -1;
/** Lengths of a module: short, medium and long reading. */
export const DURATIONS = Object.freeze({
    breve: { name: 'Fino a 30 minuti', test: m => m <= 30 },
    media: { name: 'Da 31 a 45 minuti', test: m => m > 30 && m <= 45 },
    lunga: { name: 'Oltre 45 minuti', test: m => m > 45 }
});

/** Lower case, without accents and apostrophes: the form in which texts are compared. */
export const normalize = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[’'`]/g, ' ');
const STOP = new Set(
    'a ad al alla alle allo agli ai anche che chi come con da dal dalla dalle dai dagli degli dei del della delle dello di e ed fra gli i il in la le lo nei nel nella nelle nello o per piu sua sue suo suoi su sul sulla tra un una uno loro sono ogni fra quando dove senza verso sotto sopra tre due dell dall nell sull coll quell legge leggi principio teorema equazione equazioni effetto fattore condizione condizioni relazione modello modelli metodo calcolo'.split(
        ' '
    )
);
/** The stems of the words of a text, for the links between modules: words of four letters or more without the
 * most common ones, cut to their first six letters, so that «oscillazioni» and «oscillatore» meet. */
export function stems(text) {
    return [
        ...new Set(
            (normalize(text).match(/[a-z0-9]+/g) || [])
                .filter(w => w.length >= 4 && !STOP.has(w))
                .map(w => w.slice(0, 6))
        )
    ];
}

/** Every module of the index as one entry: key «unit/mNN», planet, discipline, kind, level, minutes, place and
 * concepts, in the order of the planets. */
export function catalogueOf(index) {
    const out = [];
    for (const [unit, P] of Object.entries(index?.pianeti || {}).sort((a, b) => a[1].indice - b[1].indice)) {
        for (const m of P.moduli || []) {
            const t = TYPES[m.tipo];
            if (!t) continue;
            out.push({
                key: unit + '/' + m.id,
                unit,
                id: m.id,
                planet: P.titolo,
                area: P.area,
                indice: P.indice,
                discipline: disciplineOf(unit),
                title: m.titolo,
                type: m.tipo,
                typeName: t.name,
                family: t.family,
                level: m.livello,
                minutes: m.minuti,
                words: m.parole,
                exercises: m.esercizi || 0,
                sections: m.sezioni || [],
                place: m.luogo,
                concepts: m.concetti || []
            });
        }
    }
    return out;
}
/** The planets of the index as { unit, title, area, discipline, indice, count }, in their order. */
export function planetsOf(index) {
    return Object.entries(index?.pianeti || {})
        .sort((a, b) => a[1].indice - b[1].indice)
        .map(([unit, P]) => ({
            unit,
            title: P.titolo,
            area: P.area,
            discipline: disciplineOf(unit),
            indice: P.indice,
            count: (P.moduli || []).length
        }));
}

/** The text in which a module is sought: title, subtitle, concepts, planet, area, kind, level and place. */
export const haystack = (e, subtitle = '') =>
    normalize(
        [
            e.title,
            subtitle,
            e.concepts.join(' '),
            e.planet,
            e.area,
            e.typeName,
            FAMILIES[e.family],
            LEVELS[e.level],
            e.place?.name || '',
            DISCIPLINES[e.discipline] || ''
        ].join(' ')
    );
/** The modules of `list` that answer the query and the filters. Every word of the query must appear in the text
 * of the module; the filters are discipline, area, unit, family, kind, level, duration and state (with `state(e)`
 * giving 'nuovo', 'iniziato' or 'letto'). Results keep the order of the list. */
export function searchModules(list, query = '', f = {}, { subtitles = {}, state = () => 'nuovo' } = {}) {
    const words = normalize(query).match(/[a-z0-9]+/g) || [];
    return list.filter(e => {
        if (Number.isInteger(f.discipline) && f.discipline >= 0 && e.discipline !== f.discipline) return false;
        if (f.area && e.area !== f.area) return false;
        if (f.unit && e.unit !== f.unit) return false;
        if (f.family && e.family !== f.family) return false;
        if (f.type && e.type !== f.type) return false;
        if (f.level && e.level !== f.level) return false;
        if (f.duration && !DURATIONS[f.duration]?.test(e.minutes)) return false;
        if (f.state && state(e) !== f.state) return false;
        if (!words.length) return true;
        const text = haystack(e, subtitles[e.key]);
        return words.every(w => text.includes(w));
    });
}

/** Weights of the stems of the concepts over the whole list (inverse document frequency): a stem shared by many
 * modules, as «energi», weighs little; a rare one, as «risona», weighs much. Stems found in more than a tenth of
 * the modules weigh nothing. */
export function conceptWeights(list) {
    const df = new Map();
    for (const e of list) for (const s of stems(e.concepts.join(' '))) df.set(s, (df.get(s) || 0) + 1);
    const n = Math.max(1, list.length),
        w = new Map();
    for (const [s, k] of df) w.set(s, k > n / 10 ? 0 : Math.log(n / k));
    return w;
}
/** Pairs of consecutive stems inside each concept, as «tempo|dimezz»: two modules that share a pair name the same
 * idea, not only the same word. */
export function conceptPairs(concepts) {
    const out = new Set();
    for (const c of concepts) {
        const w = (normalize(c).match(/[a-z0-9]+/g) || [])
            .filter(x => x.length >= 4 && !STOP.has(x))
            .map(x => x.slice(0, 6));
        for (let i = 1; i < w.length; i++) out.add(w[i - 1] + '|' + w[i]);
    }
    return out;
}
const BROAD = new Set(['glossario', 'problemi', 'sintesi']);
/** The modules of other planets closest to the module `key` by its concepts, at most `limit`, at most `perPlanet`
 * from one planet, each with the stems it shares and its score. A link needs a score of at least `min` and either
 * two shared stems or one shared pair, so that a single common word does not make one. */
export function relatedModules(list, key, { limit = 4, perPlanet = 1, min = 8, weights = conceptWeights(list) } = {}) {
    const me = list.find(e => e.key === key);
    if (!me) return [];
    const mine = new Set(stems(me.concepts.join(' '))),
        title = new Set(stems(me.title)),
        pairs = conceptPairs(me.concepts);
    const scored = [];
    for (const e of list) {
        // Glossaries, banks of problems and summaries hold every concept of their planet: they are not offered as links.
        if (e.unit === me.unit || BROAD.has(e.type)) continue;
        const shared = stems(e.concepts.join(' ')).filter(s => mine.has(s) && (weights.get(s) || 0) > 0);
        if (!shared.length) continue;
        const both = [...conceptPairs(e.concepts)].filter(p => pairs.has(p)).length;
        if (shared.length < 2 && !both) continue;
        let score = shared.reduce((a, s) => a + weights.get(s), 0) + 3 * both;
        // Words of the titles count a little, as a hint of the same subject.
        score += stems(e.title)
            .filter(s => title.has(s))
            .reduce((a, s) => a + 0.3 * (weights.get(s) || 0), 0);
        if (score >= min) scored.push({ entry: e, shared, pairs: both, score });
    }
    scored.sort((a, b) => b.score - a.score || a.entry.indice - b.entry.indice || a.entry.id.localeCompare(b.entry.id));
    const out = [],
        per = new Map();
    for (const s of scored) {
        const k = per.get(s.entry.unit) || 0;
        if (k >= perPlanet) continue;
        per.set(s.entry.unit, k + 1);
        out.push(s);
        if (out.length >= limit) break;
    }
    return out;
}
/** The words of the concepts behind the shared stems, as written (with their accents), for the line «Concetti in
 * comune». */
export function sharedWords(a, shared) {
    const set = new Set(shared),
        out = [];
    for (const c of a.concepts)
        for (const w of String(c)
            .toLowerCase()
            .match(/[\p{L}\p{N}]+/gu) || []) {
            const k = normalize(w).slice(0, 6);
            if (w.length >= 4 && set.has(k) && !out.some(o => normalize(o).slice(0, 6) === k)) out.push(w);
        }
    return out;
}
/** The thematic paths (content/moduli/percorsi.json), checked against the list: every stage names a module of
 * the list, no stage repeats, a path has from five to ten stages. Returns the paths with their entries and
 * minutes, or throws with the first problem. */
export function readPaths(json, list) {
    const byKey = new Map(list.map(e => [e.key, e])),
        ids = new Set();
    if (!Array.isArray(json?.percorsi)) throw Error('Percorsi mancanti');
    return json.percorsi.map(p => {
        if (!/^[a-z][a-z-]{2,30}$/.test(p.id || '') || ids.has(p.id))
            throw Error('Identificativo di percorso non valido: ' + p.id);
        ids.add(p.id);
        for (const k of ['titolo', 'descrizione', 'prerequisiti'])
            if (typeof p[k] !== 'string' || !p[k].trim()) throw Error(`Percorso ${p.id}: campo «${k}» mancante`);
        if (!Array.isArray(p.tappe) || p.tappe.length < 5 || p.tappe.length > 10)
            throw Error(`Percorso ${p.id}: da cinque a dieci tappe`);
        const seen = new Set();
        const stages = p.tappe.map((t, i) => {
            const e = byKey.get(t.modulo);
            if (!e) throw Error(`Percorso ${p.id}, tappa ${i + 1}: modulo sconosciuto ${t.modulo}`);
            if (seen.has(t.modulo)) throw Error(`Percorso ${p.id}: tappa ripetuta ${t.modulo}`);
            seen.add(t.modulo);
            if (typeof t.perche !== 'string' || !t.perche.trim())
                throw Error(`Percorso ${p.id}, tappa ${i + 1}: manca il motivo`);
            return { entry: e, why: t.perche };
        });
        return {
            id: p.id,
            title: p.titolo,
            about: p.descrizione,
            needs: p.prerequisiti,
            stages,
            minutes: stages.reduce((a, s) => a + s.entry.minutes, 0),
            disciplines: [...new Set(stages.map(s => s.entry.discipline))].sort()
        };
    });
}
/** Progress along a path: stages done (`done(entry)` true), the next stage (the first not done) and the share. */
export function pathProgress(path, done) {
    const n = path.stages.filter(s => done(s.entry)).length,
        next = path.stages.find(s => !done(s.entry)) || null;
    return { done: n, total: path.stages.length, next, share: path.stages.length ? n / path.stages.length : 0 };
}

/** Progress of the reader by discipline and by planet, with `state(e)` giving 'nuovo', 'iniziato' or 'letto'. */
export function progressOf(list, state) {
    const disciplines = DISCIPLINES.map((name, d) => ({ name, d, total: 0, read: 0, started: 0 }));
    const planets = new Map();
    for (const e of list) {
        const st = state(e),
            D = disciplines[e.discipline];
        if (!D) continue;
        D.total++;
        if (st === 'letto') D.read++;
        else if (st === 'iniziato') D.started++;
        const P = planets.get(e.unit) || {
            unit: e.unit,
            title: e.planet,
            discipline: e.discipline,
            indice: e.indice,
            total: 0,
            read: 0,
            started: 0
        };
        P.total++;
        if (st === 'letto') P.read++;
        else if (st === 'iniziato') P.started++;
        planets.set(e.unit, P);
    }
    return {
        disciplines: disciplines.filter(D => D.total),
        planets: [...planets.values()].sort((a, b) => a.indice - b.indice)
    };
}
/** State of a module from its sections read: 'nuovo', 'iniziato' or 'letto'. */
export function stateOf(e, readCount) {
    const n = e.sections.length,
        r = readCount(e);
    return !r ? 'nuovo' : n && r >= n ? 'letto' : 'iniziato';
}

/** The records of the library are kept in the diary as store.data.moduli and cleaned by cleanModuleLog
 * (src/store.js): the modules opened most recently and the exercises marked «da rivedere». */
/** The module `key` opened now: first in the list of the recent ones. */
export function touchRecent(lib, key) {
    lib.recenti = [key, ...lib.recenti.filter(k => k !== key)].slice(0, 12);
    return lib;
}
/** Marks (value true) or clears an exercise «da rivedere». Returns true when the list changed. */
export function setReview(lib, k, title, value) {
    const i = lib.rivedere.findIndex(x => x.k === k);
    if (value && i < 0) {
        lib.rivedere.unshift({ k, t: String(title || '').slice(0, 160) });
        lib.rivedere = lib.rivedere.slice(0, 300);
        return true;
    }
    if (!value && i >= 0) {
        lib.rivedere.splice(i, 1);
        return true;
    }
    return false;
}
