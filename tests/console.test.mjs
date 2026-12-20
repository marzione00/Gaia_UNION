/** The console of the simulations inside the site (2.1.0): scene, keys, address and diary. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { resolveRoute } from '../src/routing.js';
import { fresh, cleanState, cleanRun, cleanResult } from '../src/store.js';
import { KEYS, KEY_PLACES, keyPlace } from '../src/navigation/tasti.js';
import { newTerminal, execute, snapshot } from '../src/quiz/terminale.js';

const read = p => fs.readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const app = read('src/app.js');
const modules = [{ id: 'math-c08', source: null, curriculum: false }];
const banks = fs.readdirSync('content/quiz-modelli')
    .filter(f => f.endsWith('.json') && f !== 'index.json')
    .map(f => JSON.parse(fs.readFileSync('content/quiz-modelli/' + f, 'utf8')));

test('console: la scena è registrata e raggiungibile', () => {
    assert.match(app, /terminale: 'TERMINALE'/, 'manca il nome della scena');
    assert.match(app, /terminale: terminaleUI/, 'la scena non è nell’elenco delle schermate');
    assert.match(app, /'terminale', 'quiz', 'sources'|'quiz', 'terminale', 'sources'/, 'la scena non appartiene al gruppo del catalogo');
    for (const id of ['open-terminal', 'brief-sim', 'term-focus']) assert.ok(app.includes(`'${id}'`), `manca il pulsante ${id}`);
    assert.equal(resolveRoute('#/terminale', modules, ['math-c08']).scene, 'terminale');
});

test('console: ha i suoi tasti nella guida', () => {
    assert.ok(KEY_PLACES.terminale, 'manca il titolo del luogo');
    assert.ok(KEYS.terminale.length >= 4);
    assert.equal(keyPlace({ scene: 'terminale' }), 'terminale');
    const parole = KEYS.terminale.map(k => k[1]).join(' ');
    assert.match(parole, /risposta/);
    assert.match(parole, /comando/);
});

test('console: l’indirizzo porta con sé ambito, seme e numero di quesiti', () => {
    const r = resolveRoute('#/terminale?ambito=math-c04&seme=1234&quesiti=30', modules, ['math-c08']);
    assert.deepEqual([r.ambito, r.seme, r.quesiti], ['math-c04', 1234, 30]);
    assert.match(app, /q\.set\('ambito'/, 'l’indirizzo non riceve l’ambito della prova in corso');
    // Una prova aperta da un indirizzo deve ripetersi uguale: SEED con seme, ambito e numero.
    const a = newTerminal(), b = newTerminal();
    execute(a, 'SEED 1234 math-c04 30', { banks, now: 0 });
    execute(b, 'SEED 1234 math-c04 30', { banks, now: 90000 });
    assert.equal(a.run.questions.length, 30);
    assert.deepEqual(a.run.questions.map(q => q.id), b.run.questions.map(q => q.id));
});

test('console: il diario conserva la prova aperta senza i quesiti', () => {
    const t = newTerminal();
    execute(t, 'SIM math-c04 8', { banks, now: 1000 });
    execute(t, 'B', { banks, now: 2000 });
    const salvata = cleanRun(snapshot(t));
    assert.equal(salvata.scope, 'math-c04');
    assert.equal(salvata.length, 8);
    assert.equal(Object.values(salvata.answers).length, 1);
    assert.ok(!JSON.stringify(salvata).includes('prompt'), 'il diario non deve contenere i quesiti');
    const diario = cleanState({ schema: 1, simulazione: snapshot(t), simulazioni: [] });
    assert.equal(diario.simulazione.scope, 'math-c04');
});

test('console: la cronologia degli esiti resta corta e pulita', () => {
    assert.equal(fresh().simulazione, null);
    assert.deepEqual(fresh().simulazioni, []);
    const uno = { scope: 'matematica', centesimi: 72.5, total: 60, correct: 45, wrong: 12, unanswered: 3, seed: 77, at: '2026-12-20' };
    assert.deepEqual(cleanResult(uno), uno);
    assert.equal(cleanResult({ scope: 'x' }), null);
    assert.equal(cleanResult({ centesimi: 10, total: 5 }), null);
    const molte = Array.from({ length: 30 }, (_, i) => ({ ...uno, seed: i }));
    assert.equal(cleanState({ schema: 1, simulazioni: molte }).simulazioni.length, 12);
    assert.equal(cleanState({ schema: 1, simulazioni: molte }).simulazioni.at(-1).seed, 29);
    assert.deepEqual(cleanState({ schema: 1, simulazioni: 'no' }).simulazioni, []);
});
