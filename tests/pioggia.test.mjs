import test from 'node:test';
import assert from 'node:assert/strict';
import { ALFABETO, nuova, passo, celle } from '../src/quiz/pioggia.js';

test('pioggia: il seme ripete la stessa caduta', () => {
    const a = nuova(20, 12, 7), b = nuova(20, 12, 7);
    passo(a, 0.2); passo(b, 0.2);
    assert.deepEqual(celle(a), celle(b));
    const c = nuova(20, 12, 8);
    passo(c, 0.2);
    assert.notDeepEqual(celle(c), celle(a), 'un altro seme dà un’altra caduta');
});

test('pioggia: le celle restano dentro la griglia e portano i caratteri dell’atlante', () => {
    const s = nuova(30, 14, 3);
    for (let i = 0; i < 60; i++) passo(s, 0.05);
    const c = celle(s);
    assert.ok(c.length > 0);
    assert.ok(c.every(x => x.x >= 0 && x.x < 30 && x.y >= 0 && x.y < 14), 'nessuna cella esce dalla griglia');
    assert.ok(c.every(x => ALFABETO.includes(x.ch)), 'ogni glifo sta nell’alfabeto');
    assert.ok(c.every(x => x.vita > 0 && x.vita <= 1), 'la scia svanisce dalla testa alla coda');
    assert.ok(celle(s, 12).length <= 12, 'il limite tiene il conto delle celle');
});

test('pioggia: le colonne scendono e rientrano dall’alto', () => {
    const s = nuova(6, 10, 5);
    const prima = s.colonne.map(c => c.y);
    passo(s, 0.1);
    assert.ok(s.colonne.every((c, i) => c.y > prima[i]), 'in un passo ogni colonna scende');
    for (let i = 0; i < 400; i++) passo(s, 0.1);
    assert.ok(s.colonne.every(c => c.y - c.scia <= s.righe), 'nessuna colonna resta fuori in fondo');
    const fermo = nuova(6, 10, 5);
    passo(fermo, 0);
    assert.deepEqual(fermo.colonne.map(c => c.y), prima, 'un passo di zero secondi lascia tutto fermo');
});

test('pioggia: il salto dirada senza stringere la griglia', () => {
    const fitta = nuova(24, 10, 2), rada = nuova(24, 10, 2, 2);
    assert.equal(fitta.colonne.length, 24);
    assert.equal(rada.colonne.length, 12, 'una colonna ogni due');
    assert.equal(rada.larghezza, 24, 'la pioggia resta larga quanto il testo');
    assert.equal(rada.salto, 2);
    assert.deepEqual(rada.colonne.map(c => c.x), Array.from({ length: 12 }, (_, i) => i * 2));
    assert.equal(nuova(0, 10, 2).colonne.length, 0, 'senza colonne non piove');
    assert.equal(nuova(10, 0, 2).righe, 1, 'la griglia tiene almeno una riga');
});
