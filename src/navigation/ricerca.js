/** The search of the whole site (1.92.0): one list of entries, built from the units, the areas of the map, the
 * chapters of the book and their sections, the teaching modules, the paths, the laboratories, the pages of the
 * site and, for each planet, the species and the main places of its landing zone (content/ricerca/indice.json,
 * written by scripts/indici/ricerca.mjs). Each entry has a kind, a title, a line that places it, the text in which it is
 * sought and the place it leads to (`go`), a plain object that src/app.js turns into a route. Pure functions,
 * used by the page of the search (src/navigation/ricerca-vista.js) and by the tests. */
import { normalize } from '../moduli/biblioteca.js';
export { normalize };

const DISCIPLINES = ['Matematica', 'Fisica', 'Chimica', 'Biologia'];
/** The kinds of entry, in the order in which their groups are listed when they score the same. */
export const KINDS = Object.freeze({
    pagina: { name: 'Pagine del sito', weight: 1.6 },
    unita: { name: 'Unità', weight: 1.4 },
    capitolo: { name: 'Capitoli del libro', weight: 1.3 },
    percorso: { name: 'Percorsi', weight: 1.25 },
    laboratorio: { name: 'Laboratori', weight: 1.25 },
    modulo: { name: 'Moduli', weight: 1.1 },
    area: { name: 'Aree della mappa', weight: 1.1 },
    sezione: { name: 'Sezioni dei capitoli', weight: 1 },
    luogo: { name: 'Luoghi dei pianeti', weight: 0.9 },
    specie: { name: 'Specie dei pianeti', weight: 0.9 }
});
const ORDER = Object.keys(KINDS);
// keys (1.106.0): the words that name what the entry is about, as the terms of the glossary of a unit; a query word
// found there weighs almost as much as one in the title.
const entry = (kind, key, title, sub, words, go, keys = []) => ({
    kind,
    key,
    title,
    sub,
    norm: normalize(title),
    hay: normalize([title, sub, ...words].join(' ')),
    keys: normalize(keys.join(' · ')),
    go
});

/** The pages of the site, with the words by which they are also sought. */
export const PAGES = Object.freeze([
    [
        'galaxy',
        'Mappa della galassia',
        'Le trenta aree e i 125 pianeti',
        'mappa galassia sistemi stelle bracci',
        { to: 'route', scene: 'galaxy' }
    ],
    [
        'catalogue',
        'Argomenti',
        'Le 125 unità di studio, con filtri per disciplina',
        'catalogo elenco unita argomenti',
        { to: 'route', scene: 'catalogue' }
    ],
    [
        'terminale',
        'Simulazioni',
        'Prove a risposta multipla su una unità o su una disciplina, con valutazione in centesimi',
        'simulazioni prove test tolc terminale console quiz esame',
        { to: 'route', scene: 'terminale' }
    ],
    [
        'moduli',
        'Biblioteca dei moduli',
        'Tutti i moduli dei pianeti, con ricerca e filtri',
        'moduli letture biblioteca',
        { to: 'library', tab: 'cerca' }
    ],
    [
        'avanzamento',
        'Avanzamento della lettura',
        'Moduli letti, recenti ed esercizi da rivedere',
        'progressi riprendi rivedere esercizi letti',
        { to: 'library', tab: 'avanzamento' }
    ],
    [
        'paths',
        'Percorsi delle unità',
        'Le unità di ogni disciplina e tre percorsi fra le discipline',
        'percorsi curricolo itinerari',
        { to: 'paths', kind: 'unita' }
    ],
    [
        'tematici',
        'Percorsi tematici dei moduli',
        'Sedici itinerari nelle quattro discipline',
        'percorsi tematici itinerari moduli',
        { to: 'paths', kind: 'tematici' }
    ],
    [
        'lab',
        'Laboratori',
        'Modelli da esplorare con i parametri',
        'laboratori simulazioni modelli',
        { to: 'route', scene: 'lab' }
    ],
    [
        'frontiera',
        'La frontiera',
        'Laboratori e lezioni di matematica universitaria, informatica, dati, quantum e cybersecurity',
        'frontiera galassie universita informatica quantum cybersecurity',
        { to: 'frontiera', dove: {} }
    ],
    [
        'journal',
        'Diario',
        'Note, scoperte e misure',
        'diario note quaderno scoperte esplorazione',
        { to: 'route', scene: 'journal' }
    ],
    ['ship', 'Nave', 'Gli strumenti di bordo', 'nave strumenti bordo', { to: 'route', scene: 'ship' }],
    ['gaia', 'Nucleo di Gaia', 'I mondi di sintesi', 'nucleo gaia sintesi mondi', { to: 'route', scene: 'gaia' }],
    [
        'craft',
        'Catalogo dei modelli 3D',
        'Stazioni, navi e mondi',
        'catalogo modelli stazioni navi',
        { to: 'route', scene: 'craft' }
    ],
    [
        'research',
        'Rete della ricerca',
        'Sedici concetti che collegano le discipline',
        'rete ricerca collegamenti concetti nodi legami',
        { to: 'route', scene: 'research' }
    ],
    [
        'sources',
        'Fonti, materiali e licenza',
        'Da dove vengono i contenuti e come si possono usare',
        'fonti licenza autore materiali limiti',
        { to: 'route', scene: 'sources' }
    ],
    [
        'taccuino',
        'Taccuino dell’esploratore',
        'Traguardi, passaporto dei pianeti e tavole delle specie',
        'taccuino traguardi passaporto tavole specie diario',
        { to: 'notebook' }
    ],
    [
        'tour',
        'Prima visita guidata',
        'Tre passi per studenti, docenti e curiosi',
        'visita guida aiuto tour introduzione',
        { to: 'tour' }
    ],
    [
        'access',
        'Accessibilità',
        'Dimensione del testo, contrasto e navigazione',
        'accessibilita testo contrasto tastiera',
        { to: 'access' }
    ],
    [
        'settings',
        'Impostazioni della grafica',
        'Dettaglio, movimento e prestazioni',
        'impostazioni grafica qualita movimento',
        { to: 'settings' }
    ]
]);
export const pageEntries = () =>
    PAGES.map(([id, title, sub, words, go]) => entry('pagina', 'pagina:' + id, title, sub, [words], go));

/** The units of the catalogue (content/catalogue.json): `areaName(m)` names the area of the map of each. */
/** `content(m)` (1.106.0) gives the text of the guided course and of the lesson of unit m, so that a unit is found
 * by what it teaches, and its key words, as the terms of its glossary. */
export const unitEntries = (modules, areaName = () => '', content = () => ({ words: [], keys: [] })) =>
    modules.map(m => {
        const c = content(m) || {};
        return entry(
            'unita',
            'unita:' + m.id,
            m.title,
            `${m.code} · ${DISCIPLINES[m.sector] || ''} · pianeta ${m.planetName} · ${areaName(m)}`,
            [m.id, m.description, ...(m.tags || []), ...(c.words || [])],
            { to: 'unit', id: m.id },
            [...(m.tags || []), ...(c.keys || [])]
        );
    });
/** The thirty areas of the map (src/scene/layout.js). */
export const areaEntries = areas =>
    areas.map((a, i) =>
        entry(
            'area',
            'area:' + i,
            a.name,
            `Area della mappa · ${DISCIPLINES[a.sector] || ''} · ${a.units.length} pianeti`,
            [],
            { to: 'system', index: i }
        )
    );
/** The chapters of the book (content/libro/index.json) and, when known, the titles of their sections. */
export function chapterEntries(chapters, sections = {}) {
    const out = [];
    for (const c of chapters) {
        out.push(
            entry('capitolo', 'capitolo:' + c.unit, c.titolo, `Capitolo del libro · ${c.volume}`, [c.unit], {
                to: 'chapter',
                unit: c.unit,
                section: null
            })
        );
        for (const [id, title] of sections[c.unit] || [])
            out.push(
                entry('sezione', 'sezione:' + c.unit + '#' + id, title, `Sezione del capitolo «${c.titolo}»`, [], {
                    to: 'chapter',
                    unit: c.unit,
                    section: id
                })
            );
    }
    return out;
}
/** The teaching modules, as listed by catalogueOf (src/moduli/biblioteca.js), with their subtitles when known. */
// The line of a module names first the unit it belongs to (1.106.0): its title is a story, the unit says the topic.
export const moduleEntries = (list, subtitles = {}) =>
    list.map(e =>
        entry(
            'modulo',
            'modulo:' + e.key,
            e.title,
            `${DISCIPLINES[e.discipline] || ''} · unità «${e.planet}» · ${e.typeName}${e.place?.name ? ' · ' + e.place.name : ''}`,
            [subtitles[e.key] || '', ...e.concepts, `pianeta ${e.indice + 1}`],
            { to: 'module', key: e.key },
            e.concepts
        )
    );
/** The paths: those of the units (content/curriculum/paths.json) and the thematic ones of the modules. */
export function pathEntries(unitPaths = [], thematic = []) {
    return [
        ...unitPaths.map((p, i) =>
            entry('percorso', 'percorso:' + p.id, p.title, `Percorso delle unità · ${p.units.length} unità`, [], {
                to: 'paths',
                kind: 'unita',
                index: i
            })
        ),
        ...thematic.map(p =>
            entry(
                'percorso',
                'percorso:' + p.id,
                p.title,
                `Percorso tematico dei moduli · ${p.stages.length} tappe`,
                [p.about],
                { to: 'paths', kind: 'tematici', id: p.id }
            )
        )
    ];
}
/** The laboratories, from their names. */
export const labEntries = names =>
    Object.entries(names).map(([id, name]) =>
        entry('laboratorio', 'laboratorio:' + id, name, 'Laboratorio', ['modello simulazione'], { to: 'lab', id })
    );
/** The galaxies, the laboratories and the lessons of the frontier (3.2.0; the galaxies since 3.4.0). */
export const frontierEntries = (labs, ammasso) => [
    ...(ammasso?.galassie || []).map(g =>
        entry(
            'area',
            'frontiera:' + g.id,
            g.nome,
            'Galassia della frontiera · ' + g.materia,
            [g.testo, ...g.settori.map(s => s.nome)],
            { to: 'frontiera', dove: { galassia: g.id } }
        )
    ),
    ...Object.entries(labs).map(([id, L]) =>
        entry('laboratorio', 'frontiera:' + id, L.nome, 'Laboratorio di frontiera', [L.testo], {
            to: 'frontiera',
            dove: { lab: id }
        })
    ),
    ...(ammasso?.lezioni || []).map(l =>
        entry(
            'modulo',
            'frontiera:' + l.id,
            l.titolo,
            'Lezione di frontiera · ' + ammasso.stazione(l.stazione).titolo,
            [ammasso.galassia(l.galassia).nome, ammasso.galassia(l.galassia).materia],
            { to: 'frontiera', dove: { lezione: l.id } }
        )
    )
];
const KIND_OF_LIFE = { plant: 'Pianta', animal: 'Animale', fungus: 'Fungo' };
const SETTLEMENT = { colonia: 'colonia', villaggio: 'villaggio' };
/** The species and the places of the zones (content/ricerca/indice.json); `planet(i)` gives the title of the unit
 * of planet i. */
export function worldEntries(planets = [], planet = () => '') {
    const out = [];
    planets.forEach((P, i) => {
        const where = `pianeta ${i + 1}, ${planet(i)}`;
        for (const [k, name, kind, label] of P.s || [])
            out.push(
                entry(
                    'specie',
                    `specie:${i}:${k}`,
                    name,
                    `${KIND_OF_LIFE[kind] || 'Specie'} · ${label} · ${where}`,
                    [],
                    { to: 'place', planet: i, type: 'species', index: k, name }
                )
            );
        for (const [type, k, name, label] of P.l || [])
            out.push(
                entry(
                    'luogo',
                    `luogo:${i}:${type}:${k}`,
                    name,
                    `${type === 'settlement' ? SETTLEMENT[label] || label : label} · ${where}`,
                    [],
                    { to: 'place', planet: i, type, index: k, name }
                )
            );
    });
    return out;
}

/** Words of a query that every text contains, left out of the search (1.106.0). */
const STOP = new Set(
    'a ad al alla alle ai agli che con da dal dalla dalle dei degli del della delle dello di e ed fra gli i il in la le lo nei nel nella nelle o per su sul sulla tra un una uno'.split(
        ' '
    )
);
const matchers = new Map();
/** How a query word is sought (1.106.0): a word of four letters or fewer as a whole word, so that «mole» no longer
 * finds «molecole»; a longer word at the start of a word, without its last vowel, so that «cellula» finds
 * «cellule». */
export function matcher(w) {
    if (!matchers.has(w)) {
        if (matchers.size > 500) matchers.clear();
        const stem = w.length >= 5 ? w.replace(/[aeiou]$/, '') : w,
            re = new RegExp(`(?:^|[^a-z0-9])${stem.replace(/[^a-z0-9]/g, '')}${w.length >= 5 ? '' : '(?![a-z0-9])'}`);
        matchers.set(w, { re, stem });
    }
    return matchers.get(w);
}
/** The score of an entry for the words of a query, 0 when a word is missing. Words at the start of the title
 * weigh most, then words at the start of a word of the title, then key words, then anywhere in the title, then
 * elsewhere. */
export function score(e, words, whole = '') {
    let s = 0;
    for (const w of words) {
        const { re, stem } = matcher(w);
        if (!re.test(e.hay)) return 0;
        s += e.norm.startsWith(stem)
            ? 5
            : re.test(e.norm)
              ? 4
              : e.keys && re.test(e.keys)
                ? 3.5
                : e.norm.includes(stem)
                  ? 2.5
                  : 1;
    }
    if (whole && e.norm === whole) s += 10;
    return s * (KINDS[e.kind]?.weight || 1);
}
/** The entries that answer `query`, in groups by kind: each group with its name, the number of entries found and
 * the best `limit`, groups ordered by their best score. A query shorter than two letters finds nothing. */
export function searchAll(entries, query, { limit = 5 } = {}) {
    const whole = normalize(query).replace(/\s+/g, ' ').trim(),
        all = whole.match(/[a-z0-9]+/g) || [],
        content = all.filter(w => !STOP.has(w)),
        words = content.length ? content : all;
    if (whole.length < 2 || !words.length) return [];
    const groups = new Map();
    entries.forEach((e, i) => {
        const s = score(e, words, whole);
        if (s > 0) {
            if (!groups.has(e.kind)) groups.set(e.kind, []);
            groups.get(e.kind).push({ e, s, i });
        }
    });
    return [...groups.entries()]
        .map(([kind, list]) => {
            list.sort((a, b) => b.s - a.s || a.i - b.i);
            return {
                kind,
                name: KINDS[kind]?.name || kind,
                total: list.length,
                best: list[0].s,
                items: list.slice(0, limit).map(x => x.e),
                all: list.map(x => x.e)
            };
        })
        .sort((a, b) => b.best - a.best || ORDER.indexOf(a.kind) - ORDER.indexOf(b.kind));
}
