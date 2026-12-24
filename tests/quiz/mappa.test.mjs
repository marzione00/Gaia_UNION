import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { stati, conta, griglia, comando, LEGENDA } from '../../src/quiz/mappa.js';
import { newTerminal } from '../../src/quiz/terminale/registro.js';
import { execute } from '../../src/quiz/terminale.js';

const banks = ['math-c04.json', 'physics-02.json'].map(f =>
    JSON.parse(fs.readFileSync('content/quiz-modelli/' + f, 'utf8'))
);

test('mappa: a prova chiusa ogni casella dice esatta, errata oppure omessa', () => {
    const t = newTerminal();
    execute(t, 'SIM math-c04 5', { banks, now: 0 });
    const q = t.run.questions;
    execute(t, q[0].correctOptionId, { banks, now: 0 });
    execute(t, q[1].correctOptionId === 'E' ? 'D' : 'E', { banks, now: 0 });
    execute(t, 'CONSEGNA', { banks, now: 1000 });
    const s = stati(t);
    assert.deepEqual(
        s.map(e => e.stato),
        ['esatta', 'errata', 'omessa', 'omessa', 'omessa']
    );
    const c = conta(s);
    assert.equal(c.esatta + c.errata + c.omessa, 5);
    assert.equal(c.risposte, 2);
    assert.ok(s.every(e => e.stato in LEGENDA));
    assert.equal(comando(t, 3), 'CORREZIONE 3', 'a prova chiusa la casella apre la correzione');
});

test('mappa: durante la prova la casella porta al quesito', () => {
    const t = newTerminal();
    assert.equal(comando(t, 1), null);
    execute(t, 'SIM physics-02 4', { banks, now: 0 });
    assert.equal(comando(t, 4), 'VAI 4');
    assert.deepEqual(
        stati(t).map(e => e.stato),
        ['corrente', 'nuova', 'nuova', 'nuova']
    );
    assert.ok(stati(t)[0].corrente);
});

test('mappa: la griglia sta nella larghezza e il lato resta leggibile', () => {
    for (const n of [1, 5, 20, 40, 60])
        for (const w of [200, 262, 292, 340, 600]) {
            const g = griglia(n, w);
            assert.ok(
                g.colonne * g.lato + (g.colonne - 1) * g.gap <= Math.max(w, 26) + 0.5,
                `${n} in ${w}: ${JSON.stringify(g)}`
            );
            assert.ok(g.lato >= 26 && g.lato <= 44, `lato ${g.lato}`);
            assert.ok(g.colonne * g.righe >= n);
            assert.ok(g.colonne <= 12);
        }
    // Senza limite d'altezza le caselle restano grandi; con un'altezza stretta le colonne crescono finché ci stanno.
    assert.equal(griglia(20, 292).lato, 44);
    const stretta = griglia(60, 292, { alto: 330 });
    assert.ok(stretta.altezza <= 330 && stretta.lato < 44, JSON.stringify(stretta));
});
