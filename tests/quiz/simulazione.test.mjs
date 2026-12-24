import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
    scopesOf,
    banksOf,
    defaultLength,
    compose,
    score,
    mistakes,
    PER_UNIT,
    PER_DISCIPLINE,
    SCORING
} from '../../src/quiz/simulazione.js';

const banks = fs
    .readdirSync('content/quiz-modelli')
    .filter(f => f.endsWith('.json') && f !== 'index.json')
    .map(f => JSON.parse(fs.readFileSync('content/quiz-modelli/' + f, 'utf8')));

test('simulazione: gli ambiti coprono unità, discipline e intero programma', () => {
    const s = scopesOf(banks);
    assert.equal(s.units.length, banks.length);
    assert.ok(s.discipline.length >= 1);
    assert.equal(
        s.tutto.templates,
        banks.reduce((n, b) => n + b.templates.length, 0)
    );
    for (const d of s.discipline)
        assert.equal(
            d.templates,
            banks.filter(b => b.discipline === d.key).reduce((n, b) => n + b.templates.length, 0)
        );
    assert.equal(banksOf(banks, banks[0].unit).length, 1);
    assert.equal(banksOf(banks, 'tutto', true).length, banks.length);
    assert.equal(
        banksOf(banks, banks[0].discipline, true).length,
        banks.filter(b => b.discipline === banks[0].discipline).length
    );
    // Senza includerli, la parte avanzata della dispensa resta fuori da disciplina e «tutto».
    assert.equal(banksOf(banks, 'tutto').length, banks.filter(b => b.livello !== 'avanzato').length);
    assert.ok(banksOf(banks, 'tutto').every(b => b.livello !== 'avanzato'));
});

test('simulazione: la lunghezza segue l’ambito come nei test reali', () => {
    const unit = banks[0];
    assert.equal(defaultLength(banks, unit.unit), PER_UNIT);
    assert.equal(defaultLength(banks, 'tutto'), PER_DISCIPLINE);
    assert.equal(defaultLength(banks, 'astronomia'), 0);
    const corta = compose(banks, { scope: 'tutto', length: 7, seed: 3 });
    assert.equal(corta.questions.length, 7);
    // Un’unità ha meno di trenta modelli: la prova apre un altro giro e arriva lo stesso alla lunghezza chiesta.
    const piena = compose(banks, { scope: unit.unit, length: PER_UNIT, seed: 3 });
    assert.equal(piena.questions.length, PER_UNIT);
    assert.equal(new Set(piena.questions.map(q => q.id)).size, PER_UNIT, 'due quesiti identici nella stessa prova');
    const lunga = compose(banks, { scope: unit.unit, length: 1000, seed: 3 });
    assert.equal(lunga.questions.length, 400, 'il tetto assoluto resta a quattrocento quesiti');
});

test('simulazione: dentro un giro nessun modello torna due volte', () => {
    for (const seed of [1, 2, 3, 17, 99]) {
        const sim = compose(banks, { scope: 'tutto', seed });
        const ids = sim.questions.map(q => q.template);
        assert.equal(new Set(ids).size, ids.length, `seme ${seed}: modello ripetuto`);
        for (const q of sim.questions) {
            assert.ok(q.prompt && q.prompt.length > 10, `${q.template}: consegna assente`);
            assert.equal(q.options.length, 5);
            assert.ok(q.options.some(o => o.id === q.correctOptionId));
            assert.ok(q.concetti.length >= 1, `${q.template}: concetti assenti`);
        }
    }
});

test('simulazione: lo stesso seme ricostruisce la stessa prova, semi diversi la cambiano', () => {
    const a = compose(banks, { scope: 'tutto', seed: 42 });
    const b = compose(banks, { scope: 'tutto', seed: 42 });
    const c = compose(banks, { scope: 'tutto', seed: 43 });
    assert.deepEqual(
        a.questions.map(q => q.id),
        b.questions.map(q => q.id)
    );
    assert.deepEqual(
        a.questions.map(q => q.prompt),
        b.questions.map(q => q.prompt)
    );
    const comuni = a.questions.filter(q => c.questions.some(x => x.id === q.id)).length;
    assert.ok(comuni < a.questions.length / 3, `semi diversi condividono ${comuni} quesiti su ${a.questions.length}`);
});

test('simulazione: un ambito di unità resta nell’unità, una disciplina attraversa le sue unità', () => {
    const unit = banks[0];
    const sola = compose(banks, { scope: unit.unit, seed: 5 });
    assert.deepEqual(sola.unita, [unit.unit]);
    const disciplina = banks[0].discipline;
    const quante = banks.filter(b => b.discipline === disciplina).length;
    const larga = compose(banks, { scope: disciplina, seed: 5 });
    assert.ok(
        larga.unita.length >= Math.min(quante, 10),
        `una prova di disciplina tocca ${larga.unita.length} unità su ${quante}`
    );
    for (const q of larga.questions) assert.equal(q.disciplina, disciplina);
});

test('simulazione: i concetti della carta si alternano invece di affollare un argomento', () => {
    for (const bank of banks.slice(0, 6)) {
        const sim = compose(banks, { scope: bank.unit, length: 10, seed: 8 });
        const concetti = new Set(sim.questions.flatMap(q => q.concetti));
        assert.ok(concetti.size >= 10, `${bank.unit}: dieci quesiti coprono ${concetti.size} concetti`);
    }
});

test('simulazione: il tempo della prova somma i tempi dichiarati dai modelli', () => {
    const sim = compose(banks, { scope: 'tutto', length: 20, seed: 4 });
    assert.equal(
        sim.secondi,
        sim.questions.reduce((n, q) => n + q.seconds, 0)
    );
    assert.ok(sim.secondi > 20 * 40 && sim.secondi < 20 * 200);
});

test('simulazione: il punteggio applica la penalità e lascia le omesse a zero', () => {
    const sim = compose(banks, { scope: 'tutto', length: 12, seed: 6 });
    const q = sim.questions;
    const risposte = {};
    q.slice(0, 6).forEach(x => (risposte[x.id] = x.correctOptionId));
    q.slice(6, 10).forEach(x => (risposte[x.id] = x.options.find(o => o.id !== x.correctOptionId).id));
    const g = score(q, risposte);
    assert.equal(g.correct, 6);
    assert.equal(g.wrong, 4);
    assert.equal(g.unanswered, 2);
    assert.equal(g.total, 12);
    assert.equal(g.raw, 6 * SCORING.corretta + 4 * SCORING.errata);
    assert.equal(g.centesimi, Math.round((1000 * 5) / 12) / 10);
    assert.equal(score(q, {}).raw, 0);
    assert.equal(score(q, {}).unanswered, 12);
    assert.equal(score(q, Object.fromEntries(q.map(x => [x.id, x.correctOptionId]))).centesimi, 100);
});

test('simulazione: la ripartizione per concetto e difficoltà somma i quesiti', () => {
    const sim = compose(banks, { scope: 'tutto', length: 15, seed: 9 });
    const g = score(sim.questions, {});
    assert.equal(
        g.difficolta.reduce((n, d) => n + d.total, 0),
        15
    );
    assert.equal(
        g.concetti.reduce((n, c) => n + c.total, 0),
        sim.questions.reduce((n, q) => n + q.concetti.length, 0)
    );
    for (const c of g.concetti) assert.ok(c.total >= 1 && c.correct <= c.total);
});

test('simulazione: il ripasso raccoglie i soli quesiti sbagliati', () => {
    const sim = compose(banks, { scope: 'tutto', length: 10, seed: 10 });
    const risposte = {};
    sim.questions.forEach((x, i) => {
        if (i < 4) risposte[x.id] = x.options.find(o => o.id !== x.correctOptionId).id;
        else if (i < 7) risposte[x.id] = x.correctOptionId;
    });
    const sbagliati = mistakes(sim.questions, risposte);
    assert.equal(sbagliati.length, 4);
    for (const q of sbagliati) assert.notEqual(risposte[q.id], q.correctOptionId);
});

test('simulazione: un ambito sconosciuto viene rifiutato', () => {
    assert.throws(() => compose(banks, { scope: 'astrologia', seed: 1 }), /Ambito sconosciuto/);
});
