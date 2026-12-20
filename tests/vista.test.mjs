import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { layout, visible, maxScroll, status, keys, paint, heading, band, TONE } from '../src/quiz/vista.js';
import { newTerminal, execute, help, PROMPT } from '../src/quiz/terminale.js';

const banks = fs.readdirSync('content/quiz-modelli')
    .filter(f => f.endsWith('.json') && f !== 'index.json')
    .map(f => JSON.parse(fs.readFileSync('content/quiz-modelli/' + f, 'utf8')));

test('vista: ogni riga del buffer sta nella griglia e conserva il tono', () => {
    const t = newTerminal();
    execute(t, 'SIM matematica 6', { banks, now: 0 });
    const rows = layout(t.lines, 60);
    for (const r of rows) {
        assert.ok(r.text.length <= 60, `riga di ${r.text.length} caratteri`);
        assert.ok(r.tone in TONE, `tono sconosciuto: ${r.tone}`);
    }
    assert.ok(rows.length >= t.lines.length);
});

test('vista: la finestra mostra le ultime righe e sale con lo scorrimento', () => {
    const rows = Array.from({ length: 30 }, (_, i) => ({ text: 'r' + i, tone: 'out' }));
    assert.deepEqual(visible(rows, 4).map(r => r.text), ['r26', 'r27', 'r28', 'r29']);
    assert.deepEqual(visible(rows, 4, 3).map(r => r.text), ['r23', 'r24', 'r25', 'r26']);
    assert.equal(maxScroll(rows, 4), 26);
    assert.deepEqual(visible(rows, 4, 99).map(r => r.text), ['r0', 'r1', 'r2', 'r3']);
    assert.equal(maxScroll(rows.slice(0, 2), 4), 0);
});

test('vista: la riga di stato dice ambito, posizione e tempo', () => {
    const t = newTerminal();
    assert.match(status(t, 0), /nessuna prova in corso/);
    execute(t, 'SIM matematica 5', { banks, now: 0 });
    const s = status(t, 0);
    assert.match(s, /^matematica · .+ · (quesito )?1\/5( · risposte 0)? · \d\d:\d\d$/);
    execute(t, 'A', { banks, now: 1000 });
    assert.match(status(t, 1000), /2\/5/);
    // Su una griglia stretta la stessa riga si accorcia, perché la console non la manda a capo.
    for (const cols of [60, 40, 28, 20]) assert.ok(status(t, 0, cols).length <= cols, `${cols}: ${status(t, 0, cols)}`);
    assert.match(status(t, 0, 40), /^matematica · \d+\/5 · \d\d:\d\d$/);
    // 2.2.0: il cronometro conta quanto dura la prova, quindi parte da zero e sale.
    assert.match(status(t, 0), /00:00/);
    assert.match(status(t, 95000), /01:35/);
    execute(t, 'STOP', { banks, now: 2000 });
    assert.match(status(t, 2000), /^esito \d+(,\d)?\/100 · matematica/i);
    assert.ok(!status(t, 2000).includes('.'), 'i numeri si scrivono con la virgola');
    assert.ok(status(t, 2000, 40).length <= 40, status(t, 2000, 40));
});

test('vista: i pulsanti seguono lo stato della console', () => {
    const t = newTerminal();
    // 2.2.0: a console ferma i due pulsanti dicono le due strade, una unità oppure una disciplina intera.
    assert.deepEqual(keys(t).map(k => k[1]), ['UNITA', 'DISCIPLINE', 'AVANZATI', 'HELP']);
    for (const [etichetta] of keys(t)) assert.ok(etichetta.length <= 14, `etichetta lunga: ${etichetta}`);
    assert.equal(keys(t).find(k => k[1] === 'AVANZATI')[0], 'AVANZATI', 'di norma gli avanzati sono fuori');
    t.avanzati = true;
    assert.equal(keys(t).find(k => k[1] === 'AVANZATI')[0], 'SOLO BASE', 'inclusi, il pulsante li toglie');
    t.avanzati = false;
    execute(t, 'SIM matematica 5', { banks, now: 0 });
    const durante = keys(t).map(k => k[1]);
    assert.deepEqual(durante.slice(0, 5), ['A', 'B', 'C', 'D', 'E']);
    assert.ok(durante.includes('STOP'));
    for (const [etichetta, comando] of keys(t)) {
        assert.ok(etichetta.length <= 9, `etichetta lunga: ${etichetta}`);
        assert.ok(comando.length > 0);
    }
});

test('vista: il prompt resta leggibile su una griglia stretta', () => {
    assert.ok(PROMPT.length + 2 < 20, 'il prompt deve lasciare spazio al comando');
    const t = newTerminal();
    execute(t, 'SIM matematica 4', { banks, now: 0 });
    for (const r of layout(t.lines, 28)) assert.ok(r.text.length <= 28);
});

test('vista: ogni carattere che la console scrive esiste nell’atlante a spaziatura fissa', () => {
    const mono = JSON.parse(fs.readFileSync('assets/glyphs.json', 'utf8')).styles.mono.glyphs;
    let letti = 0;
    for (const seed of [1, 2, 3]) {
        const t = newTerminal();
        help(t);
        execute(t, 'AMBITI', { banks, now: 0 });
        execute(t, `SIM matematica 24`, { banks, now: seed });
        for (const a of ['A', 'B', 'C', 'D', 'E', 'SALTA', 'INDIETRO', 'A']) execute(t, a, { banks, now: seed + 1000 });
        execute(t, 'TEMPO', { banks, now: seed + 2000 });
        execute(t, 'CONSEGNA', { banks, now: seed + 3000 });
        for (let i = 0; i < 12; i++) execute(t, 'RIPASSA', { banks, now: seed + 4000 });
        execute(t, 'xyz', { banks, now: seed + 5000 });
        for (const riga of [...t.lines.map(l => l.text), status(t, seed + 5000), PROMPT]) {
            letti += riga.length;
            for (const ch of riga) assert.ok(ch in mono, `carattere senza glifo: «${ch}» in «${riga.slice(0, 70)}»`);
        }
    }
    assert.ok(letti > 10000, `caratteri letti: ${letti}`);
});

test('vista: un’alternativa su più righe resta un solo pulsante', () => {
    const t = newTerminal();
    execute(t, 'SIM math-c04 5', { banks, now: 0 });
    // Una griglia stretta manda a capo le alternative: i rettangoli devono restare cinque.
    const R = {
        w: 320, textWidth: () => 9.031, text: () => {}, roundRect: () => {}
    };
    const C = new Proxy({}, { get: () => [1, 1, 1, 1] });
    const g = paint(R, C, () => [0, 0, 0, 1], { x: 0, y: 0, w: 320, h: 600 }, t, { now: 0 });
    const lettere = g.scelte.map(s => s.answer);
    assert.deepEqual(lettere, ['A', 'B', 'C', 'D', 'E'], `rettangoli: ${lettere.join(' ')}`);
    for (const s of g.scelte) assert.ok(s.h >= 20, 'un rettangolo deve coprire le righe della sua alternativa');
    assert.ok(g.scelte.every(s => s.question === t.run.questions[0].id));
});

test('vista: l’intestazione sta nella sua riga a ogni larghezza', () => {
    const t = newTerminal();
    for (const cols of [104, 72, 52, 40, 30, 22]) {
        const h = heading(t, 0, cols);
        assert.ok((h.left ? h.left.length + 3 : 0) + h.right.length <= cols, `vuota ${cols}: ${h.left} | ${h.right}`);
    }
    execute(t, 'SIM math-c04 6', { banks, now: 0 });
    for (const cols of [104, 72, 52, 40, 30, 22]) {
        const h = heading(t, 1000, cols);
        assert.ok((h.left ? h.left.length + 3 : 0) + h.right.length <= cols, `prova ${cols}: ${h.left} | ${h.right}`);
        assert.match(h.right, /\d\d:\d\d$/, `manca il cronometro a ${cols}`);
        assert.ok(h.quota >= 0 && h.quota <= 1);
    }
    execute(t, 'CONSEGNA', { banks, now: 2000 });
    for (const cols of [104, 40, 22]) {
        const h = heading(t, 2000, cols);
        assert.ok((h.left ? h.left.length + 3 : 0) + h.right.length <= cols, `esito ${cols}`);
        assert.equal(h.tempo, null, 'a prova chiusa il cronometro non corre');
    }
});
