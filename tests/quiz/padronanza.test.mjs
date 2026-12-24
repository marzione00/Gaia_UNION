import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
    vuota,
    aggiorna,
    pulisci,
    conta,
    statoDi,
    modelliDaRipassare,
    unitaDaRipassare,
    moduloPer,
    MEMORIA
} from '../../src/quiz/padronanza.js';
import { compose, score } from '../../src/quiz/simulazione.js';
import { newTerminal } from '../../src/quiz/terminale/registro.js';
import { execute } from '../../src/quiz/terminale.js';
import { snapshot, resume } from '../../src/quiz/terminale/prova.js';
import { cleanState, fresh } from '../../src/store.js';
const json = f => JSON.parse(readFileSync(new URL('../../' + f, import.meta.url), 'utf8'));
const banks = ['physics-05', 'physics-12'].map(u => json(`content/quiz-modelli/${u}.json`));
const moduli = json('content/moduli/index.json');
const sbaglia = qs => Object.fromEntries(qs.map(q => [q.id, q.correctOptionId === 'A' ? 'B' : 'A']));
const indovina = qs => Object.fromEntries(qs.map(q => [q.id, q.correctOptionId]));

test('padronanza: gli errori rendono debole il concetto e le risposte esatte lo fanno risalire', () => {
    const p = vuota(),
        { questions } = compose(banks, { scope: 'physics-05', seed: 4 });
    aggiorna(p, questions, sbaglia(questions), '2026-12-22');
    assert.equal(conta(p).saldo, 0);
    assert.ok(conta(p).debole > 5);
    assert.equal(Object.keys(p.errori).length, new Set(questions.map(q => q.template)).size);
    for (let i = 0; i < MEMORIA; i++) aggiorna(p, questions, indovina(questions), '2026-12-23');
    assert.equal(conta(p).debole, 0);
    assert.deepEqual(p.errori, {});
    assert.equal(statoDi({ e: '11' }), 'avviato');
    assert.equal(statoDi({ e: '111' }), 'saldo');
    assert.equal(statoDi(null), 'nuovo');
});
test('padronanza: il diario la conserva e scarta ciò che non riconosce', () => {
    const p = vuota(),
        { questions } = compose(banks, { scope: 'physics-05', seed: 4 });
    aggiorna(p, questions, sbaglia(questions), '2026-12-22');
    const d = cleanState(JSON.parse(JSON.stringify({ ...fresh(), padronanza: p })));
    assert.deepEqual(d.padronanza, p);
    assert.deepEqual(
        pulisci({ concetti: { 'physics-05': { x: { e: 'no' } }, '??': {} }, errori: { 'Mod!': { u: 'physics-05' } } }),
        vuota()
    );
    assert.deepEqual(pulisci(null), vuota());
});
test('padronanza: la prova di recupero ripropone i modelli sbagliati con altri numeri e si riprende dal diario', () => {
    const p = vuota(),
        { questions } = compose(banks, { scope: 'fisica', seed: 9, length: 12 });
    aggiorna(p, questions, sbaglia(questions), '2026-12-22');
    assert.deepEqual(unitaDaRipassare(p).sort(), ['physics-05', 'physics-12']);
    const quali = modelliDaRipassare(p, banks);
    assert.ok(questions.every(q => quali.includes(q.template)));
    const t = newTerminal();
    execute(t, 'RECUPERO', { banks, padronanza: p, now: 5e6 });
    assert.equal(t.run.scope, 'ripasso');
    assert.equal(t.run.questions.length, quali.length);
    const salvata = cleanState({ ...fresh(), simulazione: snapshot(t) }).simulazione,
        r = newTerminal();
    assert.ok(resume(r, salvata, banks, 6e6));
    assert.deepEqual(
        r.run.questions.map(q => q.prompt),
        t.run.questions.map(q => q.prompt)
    );
    const z = newTerminal();
    execute(z, 'RECUPERO', { banks, padronanza: vuota() });
    assert.equal(z.run, null);
});
test('padronanza: STUDIA porta dal concetto debole al suo modulo', () => {
    const t = newTerminal();
    execute(t, 'SEED 3 physics-05', { banks, moduli, now: 1e6 });
    execute(t, 'CONSEGNA', { banks, moduli, now: 2e6 });
    assert.ok(t.lines.some(l => l.studia === 1));
    execute(t, 'STUDIA 1', { banks, moduli });
    assert.match(t.studia, /^physics-05\/m\d\d$/);
    execute(t, 'STUDIA 99', { banks, moduli });
    assert.match(t.lines.at(-1).text, /da 1 a/);
});
test('padronanza: ogni concetto delle banche trova un modulo della sua unità', () => {
    const reg = json('content/quiz-modelli/index.json').banche;
    let diretti = 0,
        tutti = 0;
    for (const e of reg)
        for (const c of new Set(json(e.path).templates.flatMap(t => t.concepts))) {
            const m = moduloPer(moduli, e.unit, c);
            assert.ok(m, `${e.unit}: ${c}`);
            tutti++;
            if (moduli.pianeti[e.unit].moduli.find(x => m.key.endsWith('/' + x.id)).concetti.includes(c)) diretti++;
        }
    assert.ok(diretti / tutti > 0.99, `${diretti}/${tutti}`);
});
test('padronanza: due unità con un concetto omonimo restano distinte nella valutazione', () => {
    const q = (id, unita) => ({ id, unita, concetti: ['velocità di fuga'], correctOptionId: 'A', difficulty: 'base' });
    assert.equal(score([q('a', 'physics-12'), q('b', 'physics-13')], { a: 'A' }).concetti.length, 2);
});
