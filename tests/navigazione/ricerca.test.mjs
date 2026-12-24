/** The search of the whole site, «Riprendi» and the page PERCORSI with its two kinds of path (1.92.0). */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
    KINDS,
    PAGES,
    pageEntries,
    unitEntries,
    areaEntries,
    chapterEntries,
    moduleEntries,
    pathEntries,
    labEntries,
    worldEntries,
    searchAll,
    score,
    normalize
} from '../../src/navigation/ricerca.js';
import { catalogueOf, readPaths } from '../../src/moduli/biblioteca.js';
import { chapterSections, zoneEntries, FILE } from '../../scripts/indici/ricerca.mjs';
import { plainTitle } from '../../src/book/reader.js';
import { AREAS } from '../../src/scene/systems.js';
import { fresh, cleanState, cleanLast } from '../../src/store.js';
import { sorgente } from '../aiuti/sorgenti.mjs';

const read = p => fs.readFileSync(new URL('../../' + p, import.meta.url), 'utf8'),
    json = p => JSON.parse(read(p));
const index = json(FILE),
    catalogue = json('content/catalogue.json').modules,
    chapters = json('content/libro/index.json').capitoli;
const list = catalogueOf(json('content/moduli/index.json')),
    thematic = readPaths(json('content/moduli/percorsi.json'), list),
    unitPaths = json('content/curriculum/paths.json').paths;
const subtitles = json('content/moduli/ricerca.json').sottotitoli;
const labs = {
    daisyworld: 'Daisyworld',
    transform: 'Trasformazioni',
    rectangle: 'Area a perimetro fissato',
    radical: 'Dominio dei radicali',
    linear: 'Due vincoli lineari',
    reserve: 'Riserve e decadimento',
    rational: 'Zeri, segni e punti esclusi'
};
const byPlanet = [];
for (const m of catalogue) byPlanet[m.planetIndex] = m;
const entries = [
    ...pageEntries(),
    ...unitEntries(catalogue, m => AREAS.find(a => a.units.includes(m.planetIndex))?.name || ''),
    ...chapterEntries(chapters, index.capitoli),
    ...pathEntries(unitPaths, thematic),
    ...labEntries(labs),
    ...moduleEntries(list, subtitles),
    ...areaEntries(AREAS),
    ...worldEntries(index.pianeti, i => byPlanet[i]?.title || '')
];

test("ricerca: l'indice delle sezioni e delle zone corrisponde al codice", () => {
    assert.deepEqual(index.capitoli, chapterSections());
    assert.equal(Object.keys(index.capitoli).length, chapters.length);
    assert.equal(index.pianeti.length, 125);
    for (const i of [0, 24, 61, 124])
        assert.deepEqual(index.pianeti[i], JSON.parse(JSON.stringify(zoneEntries(i))), 'pianeta ' + i);
    // No title of the index keeps the dollars of a formula.
    for (const s of Object.values(index.capitoli)) for (const [, t] of s) assert.doesNotMatch(t, /\$/);
    assert.equal(plainTitle('Il piano $p$–$V$'), 'Il piano p–V');
    const species = index.pianeti.reduce((a, P) => a + P.s.length, 0),
        places = index.pianeti.reduce((a, P) => a + P.l.length, 0);
    assert.ok(species > 1900 && places > 3000, `${species} ${places}`);
    for (const P of index.pianeti) for (const [type] of P.l) assert.ok(['settlement', 'site', 'rare'].includes(type));
});

test('ricerca: le voci coprono pagine, unità, capitoli, sezioni, moduli, percorsi, laboratori, aree, luoghi e specie', () => {
    const count = k => entries.filter(e => e.kind === k).length;
    assert.equal(count('pagina'), PAGES.length);
    assert.equal(count('unita'), 125);
    assert.equal(count('capitolo'), chapters.length);
    assert.equal(count('modulo'), list.length);
    assert.equal(count('percorso'), unitPaths.length + thematic.length);
    assert.equal(count('laboratorio'), 7);
    assert.equal(count('area'), 30);
    assert.ok(count('sezione') > 1500 && count('luogo') > 3000 && count('specie') > 1900);
    assert.equal(new Set(entries.map(e => e.key)).size, entries.length);
    for (const e of entries) {
        assert.ok(KINDS[e.kind], e.key);
        assert.ok(e.title && e.sub, e.key);
        assert.ok(e.go?.to, e.key);
    }
});

test('ricerca: risultati per gruppi, ordinati, senza accenti e maiuscole', () => {
    assert.deepEqual(searchAll(entries, 'k'), []);
    const kep = searchAll(entries, 'Keplero');
    assert.ok(kep.some(g => g.kind === 'modulo' && g.items.some(e => e.title === 'Le leggi di Keplero')));
    assert.ok(kep.every(g => g.items.length <= 5 && g.total >= g.items.length && g.all.length === g.total));
    for (let i = 1; i < kep.length; i++) assert.ok(kep[i - 1].best >= kep[i].best);
    assert.deepEqual(
        searchAll(entries, 'probabilità').map(g => g.total),
        searchAll(entries, 'PROBABILITA').map(g => g.total)
    );
    // Sections of the chapters, places and species.
    assert.ok(searchAll(entries, 'entropia').some(g => g.kind === 'sezione'));
    const riis = searchAll(entries, 'faro riis').find(g => g.kind === 'luogo');
    assert.ok(
        riis && riis.items[0].go.to === 'place' && riis.items[0].go.planet === 24 && riis.items[0].go.type === 'site'
    );
    const sp = index.pianeti[24].s[0],
        found = searchAll(entries, sp[1]).find(g => g.kind === 'specie');
    assert.deepEqual(found.items[0].go, { to: 'place', planet: 24, type: 'species', index: sp[0], name: sp[1] });
    // A page of the site comes first when its name is sought.
    assert.equal(searchAll(entries, 'diario')[0].kind, 'pagina');
    assert.equal(searchAll(entries, 'biblioteca dei moduli')[0].items[0].go.to, 'library');
    // The start of the title weighs more than the middle.
    const a = { kind: 'modulo', norm: normalize('Onde e risonanza'), hay: normalize('Onde e risonanza') },
        b = { kind: 'modulo', norm: normalize('Le onde'), hay: normalize('Le onde') };
    assert.ok(score(a, ['onde']) > score(b, ['onde']));
    assert.equal(score(a, ['onde', 'luce']), 0);
});

test("riprendi: l'ultima attività resta nel diario e si ripulisce", () => {
    assert.equal(fresh().ultimo, null);
    assert.deepEqual(
        cleanLast({
            k: 'modulo',
            id: 'math-p12/m02',
            t: 'Il circuito',
            s: 'sezione-1',
            at: '2026-12-06T19:00:00.000Z'
        }),
        { k: 'modulo', id: 'math-p12/m02', t: 'Il circuito', s: 'sezione-1', at: '2026-12-06T19:00:00.000Z' }
    );
    assert.deepEqual(cleanLast({ k: 'pianeta', id: '24', t: 'Oscillazioni' }), {
        k: 'pianeta',
        id: '24',
        t: 'Oscillazioni'
    });
    for (const bad of [
        null,
        {},
        { k: 'pianeta', id: '125', t: 'x' },
        { k: 'modulo', id: 'math-p12', t: 'x' },
        { k: 'altro', id: 'x', t: 'x' },
        { k: 'capitolo', id: 'physics-20', t: '' },
        { k: 'laboratorio', id: 'daisyworld', t: 7 }
    ])
        assert.equal(cleanLast(bad), null);
    assert.equal(cleanLast({ k: 'capitolo', id: 'physics-20', t: 'T', s: 'non valida!' }).s, undefined);
    assert.deepEqual(
        cleanState({ schema: 1, ultimo: { k: 'laboratorio', id: 'daisyworld', t: 'Daisyworld' } }).ultimo,
        { k: 'laboratorio', id: 'daisyworld', t: 'Daisyworld' }
    );
});

test("ricerca: l'app apre la ricerca, riprende l'ultima attività e unisce i percorsi", () => {
    const app = sorgente('src/app'),
        course = sorgente('src/education/course-ui.js'),
        lib = sorgente('src/moduli/biblioteca-vista.js'),
        vista = sorgente('src/moduli/vista.js'),
        css = sorgente('src/book/reader.css'),
        atlas = sorgente('src/navigation/atlas-ui.js');
    for (const s of [
        'new SiteSearch(',
        'function searchGo(g)',
        'function resumeLast()',
        'resumeButton(x + 8, sx - 8)',
        "ui.button('site-search'",
        'trackActivity();',
        'paths: pathsUI',
        "e.key === '/'",
        "e.key.toLowerCase() === 'k'",
        "['site-search','CERCA NEL SITO']",
        "ui.button('paths-kind-'",
        'function openThematic(id)',
        'navNote(id)',
        'content/ricerca/indice.json'
    ])
        assert.ok(app.includes(s), s);
    assert.ok(course.includes('drawPathsUI(U, state, top = 104)') && course.includes("'Percorsi delle unità'"));
    assert.ok(
        lib.includes("['percorsi', 'Percorsi tematici']") && lib.includes('onUnitPaths') && lib.includes('loadPaths()')
    );
    assert.ok(vista.includes("this.from === 'ricerca') { this.close(); return; }"));
    assert.ok(css.includes('.libro.cerca-sito'));
    assert.ok(!atlas.includes("e.key.toLowerCase()==='k'&&this.S.scene==='galaxy'"));
});

// 1.106.0: units found by the text of their course and lesson, words found in their inflected forms.
test('ricerca: le unità si trovano per ciò che insegnano, e le parole anche al plurale', () => {
    const bundle = json('content/curriculum/bundle.json'),
        lessons = {};
    for (const m of catalogue) if (m.lesson) lessons[m.id] = json(m.lesson);
    const content = m => {
        const d = bundle.courses.find(c => c.id === m.id),
            l = lessons[m.id];
        return {
            words: [
                ...(d
                    ? [
                          d.scope,
                          ...d.objectives,
                          ...d.glossary.map(g => g.definition),
                          ...d.steps.flatMap(st => [st.title, ...(st.text?.base || [])])
                      ]
                    : []),
                ...(l ? l.sections.flatMap(x => [x.title, x.lead, String(x.html || '').replace(/<[^>]+>/g, ' ')]) : [])
            ].filter(Boolean),
            keys: [...(d ? d.glossary.map(g => g.term) : []), ...(l ? l.sections.map(x => x.title) : [])]
        };
    };
    const units = unitEntries(catalogue, () => '', content),
        first = q => searchAll(units, q).find(g => g.kind === 'unita')?.items[0]?.go.id;
    assert.equal(first('equazioni di secondo grado'), 'math-c04');
    assert.equal(first('discriminante'), 'math-c04');
    assert.equal(first('cellula'), 'biology-02');
    assert.equal(first('mole'), 'chemistry-03');
    // A short word is sought as a whole word: «mole» no longer finds every «molecole».
    const mole = searchAll(entries, 'mole').reduce((a, g) => a + g.total, 0),
        molecole = searchAll(entries, 'molecole').reduce((a, g) => a + g.total, 0);
    assert.ok(mole < molecole, `${mole} ${molecole}`);
    assert.ok(PAGES.some(p => p[0] === 'research'));
});
