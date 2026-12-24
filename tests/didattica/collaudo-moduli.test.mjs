import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
    allPlanets,
    modulesOf,
    varietyRow,
    similarity,
    fingerprint,
    words,
    document,
    GRAM,
    CLOSE,
    DISCIPLINES
} from '../../scripts/documenti/varieta-moduli.mjs';
import { readPaths, catalogueOf, DISCIPLINES as LIBRARY_DISCIPLINES } from '../../src/moduli/biblioteca.js';
import { sorgente } from '../aiuti/sorgenti.mjs';
// The testing of the programme of the teaching modules (2.0.0).
const STYLE = [
    /—/,
    /\bnon (solo|soltanto)\b/i,
    /\bnon\b[^.;:\n]{0,80}\bma\b/i,
    /\bnon\b[^.;\n]{0,70}:/i,
    /, e non /i,
    /, non /i,
    /, ma non /i
];
const read = p => fs.readFileSync(new URL('../../' + p, import.meta.url), 'utf8');
const index = JSON.parse(read('content/moduli/index.json'));
const list = catalogueOf(index);

test('varietà dei moduli: il documento corrisponde al codice e dice quel che le righe dicono', () => {
    const doc = read('docs/generati/VARIETA_MODULI.md');
    for (const r of STYLE) assert.ok(!r.test(doc), 'VARIETA_MODULI.md ' + r);
    assert.ok(
        doc.startsWith('# Varietà del programma dei moduli didattici') &&
            doc.includes('`node scripts/documenti/varieta-moduli.mjs`')
    );
    const rows = [...doc.matchAll(/^\| (\d+)\. .+$/gm)];
    assert.equal(rows.length, Object.keys(index.pianeti).length);
    // Four planets measured again give the same rows as the file.
    for (const unit of ['math-c01', 'physics-20', 'chemistry-13', 'biology-35']) {
        const v = modulesOf(unit, index.pianeti[unit]),
            line = varietyRow(v);
        assert.equal(rows.find(r => r[1] === String(v.index + 1))[0], line, unit);
        assert.ok(v.modules >= 17 && v.types >= 12 && v.families === 6, unit);
        assert.ok(v.shortest <= v.longest && v.words >= 22000, unit);
        assert.ok(v.concepts.size >= 12 && v.voices.length >= 3 && v.places >= 10, unit);
        assert.equal(v.discipline, DISCIPLINES.find(([p]) => unit.startsWith(p + '-'))[1]);
    }
    // The fingerprint compares word sequences: a text with itself is one, two different planets less than one.
    assert.equal(GRAM, 3);
    assert.equal(CLOSE, 0.2);
    const a = fingerprint('la stella riscalda il pianeta'),
        b = fingerprint('la stella riscalda il pianeta');
    assert.equal(similarity(a, b), 1);
    assert.ok(similarity(a, fingerprint('il pianeta riscalda la stella')) < 1);
    assert.deepEqual(words('Il **flusso** vale $S = L/4\\pi d^2$ e cresce. {#x}'), [
        'il',
        'flusso',
        'vale',
        'e',
        'cresce'
    ]);
    // Every pair stays below the share above which two texts read as variants of the same.
    assert.ok(doc.includes('Nessuna coppia supera la quota di 20%'), 'coppie vicine');
});

test("varietà dei moduli: i numeri del riassunto corrispondono alle righe e all'indice", () => {
    const doc = read('docs/generati/VARIETA_MODULI.md'),
        planets = allPlanets();
    assert.equal(doc, document(planets), 'il documento non corrisponde al codice');
    const modules = planets.reduce((t, p) => t + p.modules, 0),
        words = planets.reduce((t, p) => t + p.words, 0);
    assert.ok(doc.includes(`${modules} moduli`), String(modules));
    assert.ok(doc.includes(words.toLocaleString('it-IT') + ' parole'), String(words));
    // The index and the list of the library agree with the measures.
    assert.equal(list.length, modules);
    for (const [prefix, name] of DISCIPLINES) {
        const mine = planets.filter(p => p.discipline === name).reduce((t, p) => t + p.modules, 0);
        assert.equal(mine, list.filter(e => e.key.startsWith(prefix + '-')).length, name);
    }
    // Every planet keeps the editorial card complete.
    for (const p of planets) assert.ok(p.concepts.size >= 12 && p.concepts.size <= 30 && p.voices.length >= 3, p.unit);
});

test('percorsi tematici: sedici itinerari che coprono le quattro discipline', () => {
    const paths = readPaths(JSON.parse(read('content/moduli/percorsi.json')), list);
    assert.equal(paths.length, 16);
    const covered = new Set(paths.flatMap(p => p.disciplines).map(d => LIBRARY_DISCIPLINES[d]));
    for (const [, name] of DISCIPLINES) assert.ok(covered.has(name), name);
    // The six paths of 2.0.0 reach chemistry and biology, which the first ten left out.
    for (const id of [
        'atomo-molecola',
        'equilibrio-chimico',
        'calore-velocita',
        'chimica-cellula',
        'tempo-vita',
        'vita-altrove'
    ]) {
        const p = paths.find(x => x.id === id);
        assert.ok(p, id);
        assert.ok(p.stages.length >= 5 && p.stages.length <= 10, id);
        assert.ok(p.minutes >= 180, id + ' ' + p.minutes);
        assert.ok(
            p.disciplines.every(d => LIBRARY_DISCIPLINES[d] === 'Chimica' || LIBRARY_DISCIPLINES[d] === 'Biologia'),
            id + ' ' + p.disciplines
        );
    }
    // The pages that name the paths say sixteen and name no single pair of disciplines.
    const search = sorgente('src/navigation/ricerca.js'),
        app = sorgente('src/app'),
        visit = sorgente('src/navigation/visita.js');
    assert.ok(search.includes('Sedici itinerari nelle quattro discipline'));
    assert.ok(app.includes('Itinerari fra pianeti diversi, nelle quattro discipline'));
    assert.ok(app.includes('itinerari nelle quattro discipline.'));
    assert.ok(visit.includes('itinerari di alcune ore nelle quattro discipline'));
});

test('la pagina del programma dei moduli e la guida per il docente', () => {
    const md = read('docs/didattica/MODULI_PROGRAMMA.md'),
        guide = read('docs/didattica/GUIDA_DOCENTE_MODULI.md'),
        graphics = read('docs/mondo/GRAFICA.md');
    for (const r of STYLE) {
        assert.ok(!r.test(md), 'MODULI_PROGRAMMA.md ' + r);
        assert.ok(!r.test(guide), 'GUIDA_DOCENTE_MODULI.md ' + r);
    }
    assert.ok(md.startsWith('# Il programma dei moduli didattici'));
    assert.ok(guide.startsWith('# Guida per il docente: i moduli didattici dei pianeti'));
    // Every version of the programme, with a section of docs/mondo/GRAFICA.md or its own file, and a test that exists.
    const rows = [...md.matchAll(/^\| (1\.\d+\.0|2\.0\.0) \| .+ \| (.+) \| `(tests\/[\w/-]+\.test\.mjs)` \|$/gm)];
    assert.deepEqual(
        rows.map(r => r[1]),
        [
            '1.82.0',
            '1.83.0',
            '1.84.0',
            '1.85.0',
            '1.86.0',
            '1.87.0',
            '1.88.0',
            '1.89.0',
            '1.90.0',
            '1.91.0',
            '1.110.0',
            '1.111.0',
            '1.112.0',
            '1.113.0',
            '1.114.0',
            '1.115.0',
            '1.116.0',
            '1.117.0',
            '2.0.0'
        ]
    );
    for (const r of rows) {
        assert.ok(fs.existsSync(new URL('../../' + r[3], import.meta.url)), r[3]);
        for (const [, sec] of r[2].matchAll(/«([^»]+\(\d\.\d+\.\d\))»/g))
            assert.ok(graphics.includes('## ' + sec), sec);
        for (const [, f] of r[2].matchAll(/`(docs\/[\w/.]+)`/g))
            assert.ok(fs.existsSync(new URL('../../' + f, import.meta.url)), f);
    }
    // The documents the two pages point at exist.
    for (const text of [md, guide])
        for (const [, f] of text.matchAll(/`(docs\/[\w/.]+)`/g))
            assert.ok(fs.existsSync(new URL('../../' + f, import.meta.url)), f);
    // The numbers of the programme match the index.
    const planets = allPlanets(),
        modules = planets.reduce((t, p) => t + p.modules, 0);
    assert.ok(md.includes(`${modules} moduli`) && guide.includes(`${modules} moduli`), String(modules));
    assert.ok(md.includes(String(planets.length) + ' pianeti') && guide.includes(String(planets.length) + ' pianeti'));
    for (const [, name] of DISCIPLINES) {
        const g = planets.filter(p => p.discipline === name);
        assert.ok(md.includes(`| ${name} | ${g.length} |`), name);
    }
    // The thresholds the guide states are the ones the tests apply.
    const mod = read('tests/didattica/moduli.test.mjs');
    for (const t of [
        'M.length >= 17',
        'words >= 22000',
        'ex / words >= 0.12 && ex / words <= 0.18',
        'size >= 12',
        'exercises >= 12'
    ])
        assert.ok(mod.includes(t), t);
    assert.ok(md.includes('almeno 17') && md.includes('almeno 22 000') && md.includes('fra il 12 e il 18 per cento'));
});
