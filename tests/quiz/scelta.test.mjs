// La scelta della prova (2.3.0): una disciplina, e dentro di essa le unità prese una per una.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
    DISCIPLINE,
    unitaDi,
    nuovaScelta,
    riallinea,
    alterna,
    tutteNessuna,
    ambitoDi,
    quesitiDi
} from '../../src/quiz/scelta.js';
import {
    unitsOf,
    scopeLabel,
    banksOf,
    compose,
    defaultLength,
    PER_UNIT,
    PER_DISCIPLINE
} from '../../src/quiz/simulazione.js';
import { entriesFor, knownScope } from '../../src/quiz/banche.js';
import { cleanRun, cleanResult } from '../../src/store.js';
import { resolveRoute } from '../../src/routing.js';

const register = JSON.parse(fs.readFileSync('content/quiz-modelli/index.json', 'utf8'));
const base = d => register.banche.filter(b => b.discipline === d && b.livello !== 'avanzato').map(b => b.unit);

test('scelta: ogni disciplina parte con tutte le sue unità di base prese', () => {
    const s = nuovaScelta(register);
    assert.equal(s.disciplina, 'Matematica');
    for (const d of DISCIPLINE) assert.deepEqual([...s.scelte[d]].sort(), base(d).sort(), d);
    assert.equal(ambitoDi(s, register), 'matematica', 'tutte prese vale la disciplina intera');
    assert.equal(quesitiDi(s, register), PER_DISCIPLINE);
    assert.equal(unitaDi(register, 'Biologia').length, 35, 'la biologia ha una banca per ciascuna delle sue unità');
});

test('scelta: una unità sola, alcune unità, nessuna', () => {
    const s = nuovaScelta(register);
    s.disciplina = 'Fisica';
    tutteNessuna(s, register, false);
    assert.equal(ambitoDi(s, register), null);
    assert.equal(quesitiDi(s, register), 0);
    alterna(s, 'physics-05');
    assert.equal(ambitoDi(s, register), 'physics-05');
    assert.equal(quesitiDi(s, register), PER_UNIT);
    alterna(s, 'physics-01');
    alterna(s, 'physics-12');
    // L'elenco segue l'ordine del registro, qualunque sia l'ordine in cui le unità sono state prese.
    assert.equal(ambitoDi(s, register), 'physics-01,physics-05,physics-12');
    assert.equal(quesitiDi(s, register), PER_DISCIPLINE);
    alterna(s, 'physics-05');
    assert.equal(ambitoDi(s, register), 'physics-01,physics-12', 'un secondo tocco toglie l’unità');
    tutteNessuna(s, register, true);
    assert.equal(ambitoDi(s, register), 'fisica');
});

test('scelta: una disciplina con una sola unità chiede quella unità', () => {
    const s = nuovaScelta(register);
    s.disciplina = 'Chimica';
    assert.equal(ambitoDi(s, register), base('Chimica').length === 1 ? base('Chimica')[0] : 'chimica');
});

test('scelta: gli argomenti avanzati entrano già presi ed escono tolti', () => {
    const s = nuovaScelta(register);
    const avanzate = register.banche
        .filter(b => b.discipline === 'Matematica' && b.livello === 'avanzato')
        .map(b => b.unit);
    assert.ok(avanzate.length > 0);
    alterna(s, base('Matematica')[0]);
    riallinea(s, register, true);
    for (const u of avanzate) assert.ok(s.scelte.Matematica.has(u), u);
    assert.ok(!s.scelte.Matematica.has(base('Matematica')[0]), 'una unità tolta resta tolta');
    riallinea(s, register, false);
    for (const u of avanzate) assert.ok(!s.scelte.Matematica.has(u), u);
});

test('scelta: un elenco di unità è un ambito che la console sa comporre', () => {
    assert.equal(unitsOf('math-c04'), null);
    assert.deepEqual(unitsOf('math-c04,math-c01,math-c04'), ['math-c04', 'math-c01']);
    assert.equal(scopeLabel('math-c01,math-c04', true), '2 unità');
    assert.equal(scopeLabel('fisica'), 'fisica');
    assert.deepEqual(
        entriesFor(register, 'math-c01,math-c04').map(e => e.unit),
        ['math-c01', 'math-c04']
    );
    assert.equal(entriesFor(register, 'math-c01,non-esiste').length, 0, 'un codice sbagliato fa cadere la richiesta');
    assert.ok(knownScope(register, 'physics-01,physics-02'));
    const banks = ['math-c01', 'math-c04', 'physics-03'].map(u =>
        JSON.parse(fs.readFileSync(`content/quiz-modelli/${u}.json`, 'utf8'))
    );
    const scelte = banksOf(banks, 'math-c04,physics-03');
    assert.deepEqual(
        scelte.map(b => b.unit),
        ['math-c04', 'physics-03']
    );
    assert.equal(defaultLength(banks, 'math-c04,physics-03'), PER_DISCIPLINE);
    const sim = compose(banks, { scope: 'math-c04,physics-03', seed: 7 });
    assert.equal(sim.questions.length, PER_DISCIPLINE);
    assert.deepEqual(
        [...new Set(sim.questions.map(q => q.unita))].sort(),
        ['math-c04', 'physics-03'],
        'quesiti soltanto dalle unità prese'
    );
});

test('scelta: il diario e l’indirizzo conservano un elenco di unità', () => {
    const lungo = register.banche
        .filter(b => b.discipline === 'Fisica')
        .map(b => b.unit)
        .join(',');
    assert.ok(lungo.length > 40);
    assert.equal(cleanRun({ scope: lungo, seed: 12, length: 40 })?.scope, lungo);
    assert.equal(cleanResult({ scope: 'math-c01,math-c04', centesimi: 75, total: 40 })?.scope, 'math-c01,math-c04');
    assert.equal(
        cleanRun({ scope: 'math-c01;alert(1)', seed: 12, length: 40 }),
        null,
        'soltanto lettere, cifre, trattini e virgole'
    );
    const modules = JSON.parse(fs.readFileSync('content/catalogue.json', 'utf8')).modules;
    const r = resolveRoute('#/terminale?ambito=math-c01,math-c04&seme=33&quesiti=40', modules, []);
    assert.equal(r.ambito, 'math-c01,math-c04');
    assert.equal(r.seme, 33);
});
