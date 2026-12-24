import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
    layout,
    visible,
    maxScroll,
    status,
    keys,
    heading,
    barra,
    posizione,
    accensione,
    TONE
} from '../../src/quiz/vista/righe.js';
import { paint } from '../../src/quiz/vista/pannello.js';
import { paintMappa } from '../../src/quiz/vista/mappa.js';
import { newTerminal, PROMPT } from '../../src/quiz/terminale/registro.js';
import { execute } from '../../src/quiz/terminale.js';
import { help } from '../../src/quiz/terminale/elenchi.js';

const banks = fs
    .readdirSync('content/quiz-modelli')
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
    assert.deepEqual(
        visible(rows, 4).map(r => r.text),
        ['r26', 'r27', 'r28', 'r29']
    );
    assert.deepEqual(
        visible(rows, 4, 3).map(r => r.text),
        ['r23', 'r24', 'r25', 'r26']
    );
    assert.equal(maxScroll(rows, 4), 26);
    assert.deepEqual(
        visible(rows, 4, 99).map(r => r.text),
        ['r0', 'r1', 'r2', 'r3']
    );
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
    assert.ok(!status(t, 2000).includes('..'), 'i numeri si scrivono con la virgola');
    assert.ok(status(t, 2000, 40).length <= 40, status(t, 2000, 40));
});

test('vista: i pulsanti seguono lo stato della console', () => {
    const t = newTerminal();
    // 2.3.0: a console ferma il primo pulsante apre la scelta di una disciplina e delle sue unità.
    assert.deepEqual(
        keys(t).map(k => k[1]),
        ['SCEGLI', 'PADRONANZA', 'RECUPERO', 'AVANZATI', 'HELP']
    );
    for (const [etichetta] of keys(t)) assert.ok(etichetta.length <= 15, `etichetta lunga: ${etichetta}`);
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
    // 2.5.0: sullo schermo stretto un pulsante apre la mappa; a prova chiusa vengono la correzione e il PDF.
    assert.ok(!durante.includes('MAPPA'));
    assert.ok(
        keys(t, true)
            .map(k => k[1])
            .includes('MAPPA')
    );
    execute(t, 'CONSEGNA', { banks, now: 1000 });
    assert.deepEqual(
        keys(t)
            .map(k => k[1])
            .slice(0, 4),
        ['SCEGLI', 'CORREZIONE', 'PDF', 'REVIEW']
    );
    assert.equal(keys(t)[0][0], 'NUOVA PROVA');
    for (const [etichetta] of keys(t, true)) assert.ok(etichetta.length <= 11, `etichetta lunga: ${etichetta}`);
});

test('vista: la barra di stato dice finestra, ambito e posizione nel registro', () => {
    const t = newTerminal();
    assert.deepEqual(posizione(100, 20, 0), { da: 81, a: 100, di: 100, sotto: 0 });
    assert.deepEqual(posizione(100, 20, 30), { da: 51, a: 70, di: 100, sotto: 30 });
    assert.deepEqual(posizione(5, 20, 0), { da: 1, a: 5, di: 5, sotto: 0 });
    assert.equal(barra(t, { totale: 10, altezza: 20 }).modo, 'console');
    execute(t, 'SIM math-c04 6', { banks, now: 0 });
    const b = barra(t, { totale: 300, altezza: 20, scroll: 40, ora: '05:41' });
    assert.equal(b.modo, 'prova 1/6');
    assert.match(b.sinistra, /^math-c04 · seme \d+$/);
    assert.equal(b.destra, '↑ righe 241-260 di 300 · 05:41');
    assert.match(barra(t, { totale: 300, altezza: 20, ora: '05:41' }).destra, /^in fondo · 300 righe · 05:41$/);
    for (const cols of [104, 60, 40, 30]) {
        const x = barra(t, { totale: 300, altezza: 20, scroll: 40, ora: '05:41', cols });
        assert.ok(
            x.marchio.length + x.modo.length + x.sinistra.length + x.destra.length + 8 <= cols,
            `${cols}: ${JSON.stringify(x)}`
        );
    }
    assert.equal(accensione(0), 0);
    assert.equal(accensione(10000), 1);
});

test('vista: il registro si spezza una volta e cresce soltanto con le righe nuove', () => {
    const t = newTerminal();
    const prima = layout(t.lines, 50).length;
    execute(t, 'AIUTO', { banks, now: 0 });
    const dopo = layout(t.lines, 50);
    const daCapo = [];
    for (const l of t.lines) daCapo.push(...layout([l], 50).map(r => r.text));
    assert.deepEqual(
        layout(t.lines, 50).map(r => r.text),
        daCapo,
        'l’aggiunta dà le stesse righe del calcolo completo'
    );
    assert.ok(dopo.length > prima);
    execute(t, 'CLEAR', { banks, now: 0 });
    assert.equal(layout(t.lines, 50).length, 0, 'dopo CLEAR il registro riparte da zero');
});

test('vista: la barra di scorrimento e la pastiglia del fondo compaiono soltanto quando servono', () => {
    const t = newTerminal();
    const R = { w: 1000, textWidth: () => 10.839, text: () => {}, roundRect: () => {} };
    const C = new Proxy({}, { get: () => [1, 1, 1, 1] });
    const rect = { x: 0, y: 0, w: 1000, h: 520 };
    let g = paint(R, C, () => [0, 0, 0, 1], rect, t, { now: 0 });
    assert.equal(g.guida, null);
    for (let i = 0; i < 6; i++) help(t);
    g = paint(R, C, () => [0, 0, 0, 1], rect, t, { now: 0 });
    assert.ok(g.guida && g.guida.maxScroll === g.maxScroll && g.maxScroll > 0);
    assert.equal(g.fondo, null, 'in fondo la pastiglia non serve');
    g = paint(R, C, () => [0, 0, 0, 1], rect, t, { now: 0, scroll: 12 });
    assert.ok(g.fondo && g.fondo.w > 0);
    assert.ok(g.guida.cima >= g.guida.y && g.guida.cima + g.guida.alto <= g.guida.y + g.guida.h + 0.5);
});

test('vista: la mappa rende una casella per quesito, dentro il suo pannello', () => {
    const t = newTerminal();
    const R = { w: 1600, textWidth: () => 20, text: () => {}, roundRect: () => {} };
    const C = new Proxy({}, { get: () => [1, 1, 1, 1] });
    const rect = { x: 1200, y: 236, w: 320, h: 620 };
    assert.equal(
        paintMappa(R, C, () => [0, 0, 0, 1], rect, t, { storia: [{ scope: 'fisica', centesimi: 72.5 }] }).celle.length,
        0
    );
    for (const n of [5, 40, 60]) {
        execute(t, `SIM math-c04 ${n}`, { banks, now: 0 });
        const m = paintMappa(R, C, () => [0, 0, 0, 1], rect, t, { now: 0 });
        assert.equal(m.celle.length, n);
        for (const c of m.celle)
            assert.ok(
                c.x >= rect.x && c.x + c.w <= rect.x + rect.w && c.y + c.h <= rect.y + rect.h,
                `casella ${c.n} fuori dal pannello`
            );
        assert.equal(m.celle[2].comando, 'VAI 3');
        execute(t, 'CONSEGNA', { banks, now: 1000 });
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
        for (const c of ['CORREZIONE', 'CORREZIONE 3', 'VAI 2', 'MAPPA', 'PDF', 'CORREZIONE 99'])
            execute(t, c, { banks, now: seed + 4500 });
        execute(t, 'xyz', { banks, now: seed + 5000 });
        const b = barra(t, { totale: 900, altezza: 30, scroll: 12, ora: '05:41' });
        for (const riga of [
            ...t.lines.map(l => l.text),
            status(t, seed + 5000),
            PROMPT,
            b.marchio,
            b.modo,
            b.sinistra,
            b.destra,
            '↓ ultime righe · 12 sotto'
        ]) {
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
        w: 320,
        textWidth: () => 9.031,
        text: () => {},
        roundRect: () => {}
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

test('vista: un quesito più lungo dello schermo si apre dalla sua prima riga, e la figura resta fuori dalle righe (2.7.0)', () => {
    const t = newTerminal();
    execute(t, 'SIM matematica 5', { banks, now: 0 });
    const R = new Proxy(
        {},
        { get: (_, k) => (k === 'measure' || k === 'textWidth' ? s => String(s).length * 9 : () => ({ w: 9 })) }
    );
    const C = new Proxy({}, { get: () => [1, 1, 1, 1] }),
        color = () => [1, 1, 1, 1];
    const basso = paint(R, C, color, { x: 0, y: 0, w: 390, h: 200 }, t, { now: 0 }),
        alto = paint(R, C, color, { x: 0, y: 0, w: 390, h: 1200 }, t, { now: 0 });
    assert.ok(basso.capo > 0 && basso.capo <= basso.maxScroll);
    assert.equal(alto.capo, 0);
    execute(t, 'TEMPO', { banks, now: 1000 });
    assert.equal(
        paint(R, C, color, { x: 0, y: 0, w: 390, h: 200 }, t, { now: 1000 }).capo,
        0,
        'la risposta a un comando resta in fondo'
    );
    assert.equal(layout([{ text: '[figura] prova', figura: true }, { text: 'x' }], 40).length, 1);
});
