import test from 'node:test';
import assert from 'node:assert/strict';
import { fresh, cleanState, openStore, grade, STORE_KEY } from '../../src/store.js';
import { stars, planetPositions, raySphere } from '../../src/scene/data.js';
import { sphereMesh, prismHexWorld } from '../../src/renderer/meshes.js';
import { lookAt, perspective, mul, project } from '../../src/renderer/math.js';
import { UI } from '../../src/ui/toolkit.js';
test('UI: slider resta un metodo, non è oscurato da uno stato', () =>
    assert.equal(typeof new UI({}).slider, 'function'));
test('Archivio: stato indipendente e qualità iniziale un milione', () => {
    const a = fresh(),
        b = fresh();
    a.read.push('x');
    assert.equal(b.read.length, 0);
    assert.equal(a.preferences.quality, 1000000);
});
test('Archivio: importazione valida, deduplica, vincoli sulle chiavi', () => {
    const a = fresh();
    a.notes = { x: 'nota', constructor: 'rifiuta' };
    a.read = ['a', 'a', null];
    a.quiz = { '08.01': { answer: 'A', checked: true }, '08.02': { answer: 'Z' } };
    const b = cleanState(a);
    assert.equal(b.notes.x, 'nota');
    assert.equal(Object.hasOwn(b.notes, 'constructor'), false);
    assert.deepEqual(b.read, ['a']);
    assert.equal(Object.keys(b.quiz).length, 1);
    assert.throws(() => cleanState({ schema: 99 }));
});
test('Archivio: salvataggio e ripristino su storage conforme', () => {
    const map = new Map(),
        storage = { getItem: k => map.get(k) || null, setItem: (k, v) => map.set(k, v) };
    const a = openStore(storage);
    a.data.notes.general = 'Osservazioni';
    assert.ok(a.save());
    const b = openStore(storage);
    assert.equal(b.data.notes.general, 'Osservazioni');
    assert.ok(map.has(STORE_KEY));
    assert.ok(b.persistent);
});
test('Archivio: errore/quota storage non cancella appunti della sessione', () => {
    const storage = {
        getItem() {
            throw Error('negato');
        },
        setItem() {
            throw Error('negato');
        }
    };
    const s = openStore(storage);
    s.data.notes.x = 'Conservata';
    assert.equal(s.save(), false);
    assert.equal(s.persistent, false);
    assert.ok(s.export().includes('Conservata'));
});
test('Quiz: risposte errate, corrette e bianche sono separate', () => {
    const q = [
        { id: '08.01', correctOptionId: 'A' },
        { id: '08.02', correctOptionId: 'B' },
        { id: '08.03', correctOptionId: 'C' }
    ];
    assert.deepEqual(grade(q, { '08.01': { answer: 'A' }, '08.02': { answer: 'D' } }), {
        correct: 1,
        wrong: 1,
        unanswered: 1,
        total: 3
    });
});
test('Scene: un milione di punti XYZ finiti e colori ammissibili', () => {
    const a = stars(1000000);
    assert.equal(a.length, 7000000);
    for (let i = 0; i < a.length; i++) assert.ok(Number.isFinite(a[i]));
    assert.deepEqual(stars(20), stars(20));
    assert.throws(() => stars(1000001));
});
test('Scene: cento pianeti e venticinque per settore, determinismo', () => {
    const p = planetPositions();
    assert.equal(p.length, 100);
    for (let i = 0; i < 4; i++) assert.equal(p.filter(p => p.sector === i).length, 25);
    assert.deepEqual(p, planetPositions());
    assert.ok(p.every(p => p.r > 0));
});
test('Scene: picking raggio-sfera con centro, mancato bersaglio e origine interna', () => {
    assert.equal(raySphere([0, 0, 5], [0, 0, -1], [0, 0, 0], 1), 4);
    assert.equal(raySphere([0, 0, 5], [0, 1, 0], [0, 0, 0], 1), null);
    assert.equal(raySphere([0, 0, 0], [1, 0, 0], [0, 0, 0], 1), 1);
});
test('Scene: superficie di 875 esagoni triangolati e senza NaN', () => {
    const m = prismHexWorld();
    assert.equal(m.height.size, 875);
    assert.ok(m.geometry.v.every(Number.isFinite));
    assert.ok(m.geometry.i.every(i => i < m.geometry.v.length / 12));
});
test('Scene: sfere con normali e UV nei limiti', () => {
    const m = sphereMesh();
    for (let i = 0; i < m.v.length; i += 12) {
        assert.ok(Math.abs(Math.hypot(...m.v.slice(i + 3, i + 6)) - 1) < 1e-5);
        assert.ok(m.v[i + 6] >= 0 && m.v[i + 6] <= 1);
        assert.ok(m.v[i + 7] >= 0 && m.v[i + 7] <= 1);
    }
});
test('Scene: camera proietta il centro della mira nel centro del display', () => {
    const vp = mul(perspective(0.8, 1.6, 0.1, 100), lookAt([0, 0, 10], [0, 0, 0]));
    const p = project([0, 0, 0], vp, 1600, 1000);
    assert.ok(Math.abs(p[0] - 800) < 1e-6);
    assert.ok(Math.abs(p[1] - 500) < 1e-6);
});
