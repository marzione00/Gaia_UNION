import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { resolveRoute } from '../../src/routing.js';
const modules = JSON.parse(fs.readFileSync(new URL('../../content/catalogue.json', import.meta.url))).modules;
const lessons = ['math-c01', 'math-c03', 'math-c04', 'math-c08', 'gaia'];
const resolve = h => resolveRoute(h, modules, lessons);
test('Rotte: ingresso nella galassia e Funzioni selezionata', () => {
    const s = resolve('');
    assert.equal(s.scene, 'galaxy');
    assert.equal(s.selected, 7);
});
test('Rotte: permalink sezione originale', () => {
    const s = resolve('#/theory?unit=math-c08&reader=math-c08&section=8');
    assert.equal(s.reader, 'math-c08');
    assert.equal(s.section, 8);
});
test('Rotte: compatibilità con link studio della V7', () => {
    const s = resolve('#/study/math-c08?section=8');
    assert.equal(s.scene, 'theory');
    assert.equal(s.reader, 'math-c08');
    assert.equal(s.section, 8);
});
test('Rotte: capitolo non rielaborato apre la fonte corretta', () => {
    const s = resolve('#/study/math-c02');
    assert.equal(s.scene, 'pdf');
    assert.equal(s.pdfPage, modules[1].source.pdfPages[0]);
});
test('Rotte: i corsi scientifici aprono il nucleo guidato specifico', () => {
    assert.equal(resolve('#/theory?unit=physics-01').scene, 'mission');
});
test('Rotte: numeri malformati non causano indici fuori array', () => {
    assert.equal(resolve('#/pdf?page=NaN').pdfPage, 257);
    assert.equal(resolve('#/pdf?page=9999').pdfPage, 793);
    assert.equal(resolve('#/pdf?page=256.6').pdfPage, 256);
    assert.equal(resolve('#/theory?section=Infinity').section, 0);
});
test('Rotte: laboratorio storico ed entrata non riconosciuta', () => {
    assert.equal(resolve('#/lab/rectangle-area').lab, 'rectangle');
    assert.equal(resolve('#/inventato').scene, 'galaxy');
});
test('Rotte: dispensa di fisica con pagine proprie e limiti propri', () => {
    const s = resolve('#/pdf?doc=fis&page=9999');
    assert.equal(s.pdfDoc, 'fis');
    assert.equal(s.pdfPage, 726);
    assert.equal(resolve('#/pdf?doc=fis').pdfPage, 14);
    assert.equal(resolve('#/pdf?doc=altro&page=3').pdfDoc, 'mat');
    assert.equal(resolve('#/theory?unit=physics-06').scene, 'mission');
});
