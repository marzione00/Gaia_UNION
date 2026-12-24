/** The console of the simulations inside the site (2.1.0): scene, keys, address and diary. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { resolveRoute } from '../src/routing.js';
import { fresh, cleanState, cleanRun, cleanResult } from '../src/store.js';
import { KEYS, KEY_PLACES, keyPlace } from '../src/navigation/tasti.js';
import { newTerminal } from '../src/quiz/terminale/registro.js';
import { execute } from '../src/quiz/terminale.js';
import { snapshot } from '../src/quiz/terminale/prova.js';
import { sorgente } from './aiuti/sorgenti.mjs';

const read = p => fs.readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const app = sorgente('src/app');
const modules = [{ id: 'math-c08', source: null, curriculum: false }];
const banks = fs
    .readdirSync('content/quiz-modelli')
    .filter(f => f.endsWith('.json') && f !== 'index.json')
    .map(f => JSON.parse(fs.readFileSync('content/quiz-modelli/' + f, 'utf8')));

test('console: la scena è registrata e raggiungibile', () => {
    assert.ok(app.includes(/terminale: 'TERMINALE'/), 'manca il nome della scena');
    assert.ok(app.includes(/terminale: terminaleUI/), 'la scena non è nell’elenco delle schermate');
    // 2.2.0: la console ha una voce sua nella barra del sito, quindi un gruppo suo e una riga sotto il nome.
    assert.ok(app.includes(/\['terminale', 'SIMULAZIONI'\]/), 'la console non sta nella barra del sito');
    assert.ok(app.includes(/terminale: \['terminale'\]/), 'la scena non ha il suo gruppo nel menù');
    assert.ok(app.includes(/terminale: 'mettiti alla prova'/), 'manca la riga sotto la voce del menù');
    for (const id of ['open-terminal', 'brief-sim', 'term-focus'])
        assert.ok(app.includes(`'${id}'`), `manca il pulsante ${id}`);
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
    assert.ok(app.includes(/q\.set\('ambito'/), 'l’indirizzo non riceve l’ambito della prova in corso');
    // Una prova aperta da un indirizzo deve ripetersi uguale: SEED con seme, ambito e numero.
    const a = newTerminal(),
        b = newTerminal();
    execute(a, 'SEED 1234 math-c04 30', { banks, now: 0 });
    execute(b, 'SEED 1234 math-c04 30', { banks, now: 90000 });
    assert.equal(a.run.questions.length, 30);
    assert.deepEqual(
        a.run.questions.map(q => q.id),
        b.run.questions.map(q => q.id)
    );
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
    const uno = {
        scope: 'matematica',
        centesimi: 72.5,
        total: 60,
        correct: 45,
        wrong: 12,
        unanswered: 3,
        seed: 77,
        at: '2026-12-20'
    };
    assert.deepEqual(cleanResult(uno), uno);
    assert.equal(cleanResult({ scope: 'x' }), null);
    assert.equal(cleanResult({ centesimi: 10, total: 5 }), null);
    const molte = Array.from({ length: 30 }, (_, i) => ({ ...uno, seed: i }));
    assert.equal(cleanState({ schema: 1, simulazioni: molte }).simulazioni.length, 30);
    assert.equal(cleanState({ schema: 1, simulazioni: molte }).simulazioni.at(-1).seed, 29);
    assert.deepEqual(cleanState({ schema: 1, simulazioni: 'no' }).simulazioni, []);
});

test('console: gli argomenti avanzati restano fuori finché non li si include', () => {
    const t = newTerminal();
    assert.equal(t.avanzati, false, 'di norma la parte avanzata della dispensa resta fuori');
    execute(t, 'SIM Matematica 12', { banks, now: 0 });
    const base = [...new Set(t.run.questions.map(q => q.unita))];
    assert.ok(
        base.every(u => !/^math-p/.test(u)),
        `unità avanzate in una prova di base: ${base.join(' ')}`
    );
    execute(t, 'AVANZATI', { banks, now: 0 });
    assert.equal(t.avanzati, true);
    execute(t, 'SIM Matematica 12', { banks, now: 0 });
    assert.ok(
        t.run.questions.some(q => /^math-p/.test(q.unita)),
        'inclusi, gli argomenti avanzati entrano nella prova'
    );
    assert.equal(t.run.avanzati, true);
    execute(t, 'AVANZATI NO', { banks, now: 0 });
    assert.equal(t.avanzati, false);
    // Un'unità avanzata chiesta per nome risponde comunque: chiederla vale come sceglierla.
    execute(t, 'SIM math-p04 5', { banks, now: 0 });
    assert.equal(t.run.questions.length, 5);
    assert.ok(t.run.questions.every(q => q.unita === 'math-p04'));
});

test('console: la scelta sugli avanzati viaggia nell’indirizzo e nel diario', () => {
    const r = resolveRoute('#/terminale?ambito=Matematica&seme=77&quesiti=20&avanzati=1', modules, ['math-c08']);
    assert.equal(r.avanzati, true);
    assert.equal(resolveRoute('#/terminale?ambito=Matematica&seme=77', modules, ['math-c08']).avanzati, false);
    assert.ok(app.includes(/q\.set\('avanzati', '1'\)/), 'l’indirizzo non porta la scelta');
    const t = newTerminal();
    t.avanzati = true;
    execute(t, 'SIM Matematica 8', { banks, now: 1000 });
    const salvata = cleanRun(snapshot(t));
    assert.equal(salvata.avanzati, true, 'il diario deve ricordare che la prova includeva gli avanzati');
    assert.equal(cleanState({ schema: 1, preferences: { avanzati: true } }).preferences.avanzati, true);
    assert.equal(cleanState({ schema: 1 }).preferences.avanzati, false);
});

test('console: ogni banca dichiara se è base o avanzata, come la dispensa', () => {
    const register = JSON.parse(fs.readFileSync('content/quiz-modelli/index.json', 'utf8'));
    for (const b of register.banche) assert.ok(['base', 'avanzato'].includes(b.livello), b.unit);
    const avanzate = register.banche.filter(b => b.livello === 'avanzato').map(b => b.unit);
    // La parte seconda della dispensa «Matematica di base» sono i dodici argomenti avanzati P01-P12.
    assert.deepEqual(
        avanzate,
        Array.from({ length: 12 }, (_, i) => `math-p${String(i + 1).padStart(2, '0')}`)
    );
    for (const b of banks) assert.equal(b.livello, register.banche.find(x => x.unit === b.unit).livello, b.unit);
});
