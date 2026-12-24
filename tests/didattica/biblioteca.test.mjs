/** The library of the teaching modules and their signals in the zone (1.91.0): the catalogue of every module, the
 * search and the filters, the links between planets, the thematic paths, the progress of the reader, the records
 * kept in the diary and the columns of light over the places of the modules. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
    catalogueOf,
    planetsOf,
    searchModules,
    relatedModules,
    conceptWeights,
    sharedWords,
    stems,
    normalize,
    readPaths,
    pathProgress,
    progressOf,
    stateOf,
    touchRecent,
    setReview,
    disciplineOf,
    DISCIPLINES
} from '../../src/moduli/biblioteca.js';
import {
    moduleSignals,
    signalInstances,
    sparkInstances,
    signalHere,
    arrivalText,
    placePoint,
    SIGNAL_HEIGHT
} from '../../src/moduli/segnali.js';
import { cleanState, fresh, cleanModuleLog } from '../../src/store.js';
import { moduleSearch, allModules } from '../../scripts/indici/moduli.mjs';
import { planetSurface } from '../../src/worlds/surface.js';
import { prepareZone } from '../../src/worlds/lander.js';
import { sorgente } from '../aiuti/sorgenti.mjs';

const read = p => fs.readFileSync(new URL('../../' + p, import.meta.url), 'utf8');
const index = JSON.parse(read('content/moduli/index.json')),
    list = catalogueOf(index);
const total = Object.values(index.pianeti).reduce((a, P) => a + P.moduli.length, 0);

test("biblioteca: il catalogo contiene ogni modulo una volta, nell'ordine dei pianeti", () => {
    assert.equal(list.length, total);
    assert.equal(new Set(list.map(e => e.key)).size, total);
    for (let i = 1; i < list.length; i++) assert.ok(list[i - 1].indice <= list[i].indice);
    for (const e of list) {
        assert.ok(DISCIPLINES[e.discipline], e.key);
        assert.ok(e.sections.length >= 3, e.key);
        assert.ok(e.place?.type, e.key);
    }
    assert.equal(planetsOf(index).length, Object.keys(index.pianeti).length);
    assert.deepEqual(
        ['math-p12', 'physics-01', 'chemistry-21', 'biology-26', 'ignoto-1'].map(disciplineOf),
        [0, 1, 2, 3, -1]
    );
});

test('biblioteca: ricerca e filtri', () => {
    const r = searchModules(list, 'risonanza');
    assert.ok(r.length >= 10, String(r.length));
    assert.equal(searchModules(list, 'RISONANZA').length, r.length);
    // Accents do not matter: «probabilità» and «probabilita» find the same modules.
    assert.equal(searchModules(list, 'probabilità').length, searchModules(list, 'probabilita').length);
    const math = searchModules(list, '', { discipline: 0 });
    assert.ok(math.length > 0 && math.every(e => e.discipline === 0));
    const one = searchModules(list, '', { unit: 'math-p12' });
    assert.equal(one.length, 18);
    assert.equal(searchModules(list, '', { unit: 'math-p12', type: 'capitolo' }).length, 3);
    assert.ok(searchModules(list, '', { duration: 'breve' }).every(e => e.minutes <= 30));
    assert.ok(searchModules(list, '', { level: 'base' }).every(e => e.level === 'base'));
    // The subtitles widen the search.
    const sub = { 'math-p12/m02': 'parola rarissima' };
    assert.deepEqual(
        searchModules(list, 'rarissima', {}, { subtitles: sub }).map(e => e.key),
        ['math-p12/m02']
    );
    const st = searchModules(
        list,
        '',
        { unit: 'math-p12', state: 'letto' },
        { state: e => (e.id === 'm01' ? 'letto' : 'nuovo') }
    );
    assert.deepEqual(
        st.map(e => e.id),
        ['m01']
    );
});

test('biblioteca: i collegamenti uniscono pianeti diversi e dichiarano i concetti in comune', () => {
    const w = conceptWeights(list);
    let linked = 0;
    for (const e of list) {
        const r = relatedModules(list, e.key, { weights: w });
        if (r.length) linked++;
        assert.ok(r.length <= 4);
        assert.equal(new Set(r.map(x => x.entry.unit)).size, r.length);
        for (const x of r) {
            assert.notEqual(x.entry.unit, e.unit);
            assert.ok(!['glossario', 'problemi', 'sintesi'].includes(x.entry.type));
            assert.ok(x.score >= 8);
            assert.ok(sharedWords(x.entry, x.shared).length >= 1);
        }
    }
    assert.ok(linked / list.length > 0.7, String(linked));
    const osc = relatedModules(list, 'math-p12/m02', { weights: w }).map(x => x.entry.unit);
    assert.ok(
        osc.some(u => u.startsWith('physics-')),
        osc.join(' ')
    );
    assert.deepEqual(stems('Oscillazioni e oscillatore della risonanza'), ['oscill', 'risona']);
    assert.equal(normalize('Probabilità'), 'probabilita');
    assert.deepEqual(relatedModules(list, 'ignoto/m01'), []);
});

test('biblioteca: i percorsi tematici esistono, attraversano le discipline e rispettano la guida di stile', () => {
    const raw = JSON.parse(read('content/moduli/percorsi.json')),
        paths = readPaths(raw, list);
    assert.ok(paths.length >= 8, String(paths.length));
    for (const p of paths) {
        assert.ok(p.stages.length >= 5 && p.stages.length <= 10, p.id);
        assert.ok(p.disciplines.length >= 1);
        assert.equal(
            p.minutes,
            p.stages.reduce((a, s) => a + s.entry.minutes, 0)
        );
    }
    assert.ok(paths.filter(p => p.disciplines.length > 1).length >= 6);
    const text = JSON.stringify(raw.percorsi);
    for (const rx of [
        /—/,
        /\bnon (solo|soltanto)\b/i,
        /\bnon\b[^.;:\n"]{0,80}\bma\b/i,
        /\bnon\b[^.;\n"]{0,70}:/i,
        /, e non /i,
        /, non /i,
        /, ma non /i
    ])
        assert.doesNotMatch(text, rx);
    assert.throws(
        () =>
            readPaths(
                {
                    percorsi: [
                        {
                            id: 'xx-y',
                            titolo: 'a',
                            descrizione: 'b',
                            prerequisiti: 'c',
                            tappe: [{ modulo: 'ignoto/m01', perche: 'x' }]
                        }
                    ]
                },
                list
            ),
        /cinque a dieci/
    );
    assert.throws(
        () =>
            readPaths(
                {
                    percorsi: [
                        {
                            id: 'xyz',
                            titolo: 'a',
                            descrizione: 'b',
                            prerequisiti: 'c',
                            tappe: Array.from({ length: 5 }, () => ({ modulo: 'math-p12/m01', perche: 'x' }))
                        }
                    ]
                },
                list
            ),
        /ripetuta/
    );
    const g = pathProgress(paths[0], e => e.key === paths[0].stages[0].entry.key);
    assert.equal(g.done, 1);
    assert.equal(g.next.entry.key, paths[0].stages[1].entry.key);
});

test('biblioteca: stato dei moduli e avanzamento per disciplina e per pianeta', () => {
    const e = list.find(x => x.key === 'math-p12/m01');
    assert.equal(
        stateOf(e, () => 0),
        'nuovo'
    );
    assert.equal(
        stateOf(e, () => 1),
        'iniziato'
    );
    assert.equal(
        stateOf(e, () => e.sections.length),
        'letto'
    );
    const G = progressOf(list, x => (x.unit === 'math-p12' ? 'letto' : x.unit === 'physics-01' ? 'iniziato' : 'nuovo'));
    const M = G.disciplines.find(D => D.d === 0),
        F = G.disciplines.find(D => D.d === 1);
    assert.equal(M.read, 18);
    assert.equal(F.started, list.filter(x => x.unit === 'physics-01').length);
    assert.equal(
        G.disciplines.reduce((a, D) => a + D.total, 0),
        list.length
    );
    assert.equal(G.planets.length, Object.keys(index.pianeti).length);
});

test('biblioteca: diario dei moduli recenti e degli esercizi da rivedere', () => {
    assert.deepEqual(fresh().moduli, { recenti: [], rivedere: [] });
    const lib = cleanModuleLog({
        recenti: ['math-p12/m01', 'math-p12/m01', 'non valido', 'physics-01/m02'],
        rivedere: [
            { k: 'math-p12/m01#esercizio-2', t: 'Il periodo' },
            { k: 'math-p12/m01#esercizio-2', t: 'doppio' },
            { k: 'errato', t: 'x' }
        ]
    });
    assert.deepEqual(lib.recenti, ['math-p12/m01', 'physics-01/m02']);
    assert.deepEqual(lib.rivedere, [{ k: 'math-p12/m01#esercizio-2', t: 'Il periodo' }]);
    touchRecent(lib, 'physics-01/m02');
    assert.deepEqual(lib.recenti, ['physics-01/m02', 'math-p12/m01']);
    assert.equal(setReview(lib, 'math-p12/m02#esercizio-1', 'Un altro circuito', true), true);
    assert.equal(setReview(lib, 'math-p12/m02#esercizio-1', 'Un altro circuito', true), false);
    assert.equal(lib.rivedere[0].k, 'math-p12/m02#esercizio-1');
    assert.equal(setReview(lib, 'math-p12/m02#esercizio-1', '', false), true);
    assert.equal(lib.rivedere.length, 1);
    const state = cleanState({ schema: 1, moduli: { recenti: ['math-p12/m03'], rivedere: [] } });
    assert.deepEqual(state.moduli.recenti, ['math-p12/m03']);
    assert.deepEqual(cleanState({ schema: 1 }).moduli, { recenti: [], rivedere: [] });
});

test('segnali: una colonna per ogni luogo dei moduli della zona, nessuna alla base', () => {
    const P = index.pianeti['math-p12'],
        s = prepareZone(planetSurface(P.indice));
    const sig = moduleSignals(s, P, m => m.id === 'm02');
    const places = new Set(P.moduli.map(m => m.luogo.type + ':' + m.luogo.index));
    assert.equal(sig.length, places.size);
    assert.equal(
        sig.reduce((a, g) => a + g.modules.length, 0),
        18
    );
    const base = sig.find(g => g.type === 'base');
    assert.ok(base && base.modules.length >= 1);
    for (const g of sig) {
        assert.ok(Number.isFinite(g.x + g.y + g.z));
        assert.deepEqual(placePoint(s, g.type, g.index).map(Math.round), [g.x, g.y, g.z].map(Math.round));
    }
    const riis = sig.find(g => g.modules.some(m => m.id === 'm02'));
    assert.equal(riis.done, true);
    assert.equal(riis.name, 'Pharus Riis');
    const fresh0 = signalInstances(sig, false),
        done = signalInstances(sig, true),
        sparks = sparkInstances(sig, 10);
    assert.equal(fresh0.count + done.count, sig.length - 1);
    assert.equal(done.count, 1);
    assert.equal(fresh0.data[3], SIGNAL_HEIGHT.nuovo);
    assert.deepEqual([...fresh0.data.slice(4, 7)], [0, 1, 0]);
    assert.equal(sparks.count, (sig.length - 2) * 10);
    // The column of the place where the explorer stands is left out.
    const other = sig.find(g => !g.done && g.type !== 'base');
    assert.equal(signalInstances(sig, false, other.id).count, fresh0.count - 1);
    assert.equal(sparkInstances(sig, 10, other.id).count, sparks.count - 10);
    assert.equal(signalHere(sig, riis.x + 5, riis.z), riis);
    assert.equal(signalHere(sig, 1e5, 1e5), null);
    assert.match(
        arrivalText(sig),
        /^In questa zona ci sono 18 moduli, 17 ancora da leggere: esplorando, colonne di luce dorata/
    );
    assert.match(
        arrivalText(sig.map(g => ({ ...g, read: g.modules.length, done: true }))),
        /Hai letto tutti i 18 moduli/
    );
    assert.deepEqual(moduleSignals(null, P), []);
});

test("biblioteca: i sottotitoli della ricerca corrispondono ai moduli, l'app collega biblioteca e segnali", () => {
    const planets = allModules();
    assert.equal(read('content/moduli/ricerca.json'), moduleSearch(planets));
    assert.equal(Object.keys(JSON.parse(read('content/moduli/ricerca.json')).sottotitoli).length, total);
    const app = sorgente('src/app'),
        world = sorgente('src/scene/world.js'),
        routing = sorgente('src/routing.js'),
        css = sorgente('src/book/reader.css'),
        reader = sorgente('src/book/reader.js');
    for (const s of [
        "['moduli', 'MODULI']",
        'new ModuleLibrary(',
        'signalTick()',
        'signalBeacons(mobile)',
        "ui.button('follow-signals'",
        "kind: 'module'",
        'goToModule(e)',
        'syncLibrary()',
        "hit?.type==='module'"
    ])
        assert.ok(app.includes(s), s);
    for (const s of ['drawSignals(s)', "makeMesh('module-column'", 'instanceMode:5']) assert.ok(world.includes(s), s);
    assert.ok(routing.includes("'moduli'"));
    for (const s of ['.biblioteca-schede', '.moduli-collegati', 'data-azione="rivedere"'])
        assert.ok(css.includes(s), s);
    assert.ok(reader.includes("a.dataset.azione === 'rivedere'"));
});
