import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { store, scopesFromRegister, entriesFor, knownScope, reserveFor } from '../src/quiz/banche.js';
import { newTerminal, execute } from '../src/quiz/terminale.js';

const register = JSON.parse(fs.readFileSync('content/quiz-modelli/index.json', 'utf8'));
/** Reads a file of the site and counts the readings, so a test sees what the page would download. */
function reader(log = []) {
    return path => { log.push(path); return Promise.resolve(JSON.parse(fs.readFileSync(path, 'utf8'))); };
}

test('banche: il registro dice gli ambiti senza aprire una banca', () => {
    const s = scopesFromRegister(register);
    assert.equal(s.units.length, register.banche.length);
    assert.ok(s.discipline.some(d => d.key === 'Matematica'));
    assert.equal(s.tutto.unita, register.banche.length);
    assert.equal(s.tutto.templates, register.banche.reduce((n, b) => n + b.modelli, 0));
    assert.equal(scopesFromRegister(null).units.length, 0);
});

test('banche: un ambito sceglie un’unità, una disciplina o tutto', () => {
    const unit = register.banche[0].unit;
    assert.deepEqual(entriesFor(register, unit).map(b => b.unit), [unit]);
    assert.equal(entriesFor(register, 'Matematica').length, register.banche.filter(b => b.discipline === 'Matematica').length);
    assert.equal(entriesFor(register, 'MATEMATICA').length, entriesFor(register, 'matematica').length, 'la disciplina si riconosce comunque sia scritta');
    assert.equal(entriesFor(register, 'tutto').length, register.banche.length);
    assert.equal(entriesFor(register, 'astronomia').length, 0);
    assert.ok(knownScope(register, unit) && knownScope(register, 'tutto'));
    assert.equal(knownScope(register, 'astronomia'), false);
    assert.ok(reserveFor(register, 'matematica') > 1000000);
});

test('banche: si scaricano solo i file dell’ambito, una volta sola', async () => {
    const log = [], s = store(reader(log));
    await s.register();
    assert.deepEqual(log, ['content/quiz-modelli/index.json']);
    const unit = register.banche[0].unit;
    await s.need(unit);
    assert.equal(log.length, 2, `letture: ${log.join(', ')}`);
    assert.equal(s.loaded().length, 1);
    await s.need(unit);
    assert.equal(log.length, 2, 'una banca già in memoria non si riscarica');
    await s.need('matematica');
    assert.equal(s.loaded().length, register.banche.filter(b => b.discipline === 'Matematica').length);
});

test('banche: la console lavora sulle banche caricate', async () => {
    const s = store(reader());
    const unit = register.banche[2].unit;
    const banks = await s.need(unit);
    const t = newTerminal();
    execute(t, `SIM ${unit} 5`, { banks, now: 0 });
    assert.equal(t.run.questions.length, 5);
    assert.ok(t.run.questions.every(q => q.unita === unit || q.disciplina));
});

test('banche: AMBITI elenca tutto il registro anche senza banche in memoria', () => {
    const t = newTerminal();
    execute(t, 'AMBITI', { banks: [], catalogo: scopesFromRegister(register), now: 0 });
    const testo = t.lines.map(l => l.text).join('\n');
    for (const b of register.banche) assert.ok(testo.includes(b.unit), `manca l’unità ${b.unit}`);
    assert.match(testo, /Matematica\s+\d+ unità/);
});
