import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
    parentOf,
    zoomStep,
    pullShown,
    pinchFactor,
    ZOOM_LIMITS,
    PULL_SCENES,
    PULL_FULL,
    PULL_REST
} from '../src/scene/levels.js';
import { sorgente } from './aiuti/sorgenti.mjs';
// Moving between the levels of the views (1.80.0): galaxy, system, planet, surface and exploration.
const read = p => fs.readFileSync(new URL('../' + p, import.meta.url), 'utf8');

test('livelli: ogni vista ha il suo livello superiore', () => {
    const up = (scene, extra = {}) => parentOf({ scene, ...extra });
    assert.deepEqual(up('orbit'), { scene: 'system', kind: 'system' });
    assert.deepEqual(up('system'), { scene: 'galaxy', kind: 'galaxy' });
    assert.deepEqual(up('surface'), { scene: 'orbit', kind: 'orbit' });
    assert.deepEqual(up('surface', { explore: true }), { scene: 'surface', kind: 'stations' });
    for (const [s, p] of [
        ['region', 'galaxy'],
        ['outpost', 'system'],
        ['craft', 'system'],
        ['ship', 'orbit'],
        ['libro', 'orbit'],
        ['gaia', 'ship'],
        ['mission', 'briefing'],
        ['pilot', 'briefing']
    ])
        assert.equal(up(s).scene, p, s);
    for (const s of ['galaxy', 'catalogue', 'journal', 'theory', 'paths', 'lab', 'sources'])
        assert.equal(up(s), null, s);
    // Climbing from the exploration reaches the galaxy in four steps.
    let s = { scene: 'surface', explore: true },
        path = [];
    for (let k = 0; k < 6; k++) {
        const p = parentOf(s);
        if (!p) break;
        path.push(p.kind);
        s = p.kind === 'stations' ? { scene: 'surface' } : { scene: p.scene };
    }
    assert.deepEqual(path, ['stations', 'orbit', 'system', 'galaxy']);
});

test('livelli: allontanarsi oltre la distanza massima porta al livello superiore', () => {
    assert.deepEqual(ZOOM_LIMITS, { galaxy: [23, 100], system: [17, 70], orbit: [14, 38], craft: [7, 20] });
    assert.deepEqual(PULL_SCENES, ['galaxy', 'system', 'orbit', 'surface']);
    assert.equal(PULL_FULL, 0.45);
    assert.equal(PULL_REST, 700);
    // Before the limit the zoom moves the camera and does not pull.
    let s = { scene: 'orbit', distance: 30 },
        z = zoomStep(s, 1.1, 0);
    assert.ok(Math.abs(z.distance - 33) < 1e-9);
    assert.equal(z.pull, 0);
    assert.equal(z.go, false);
    // At the limit each notch of the wheel (120 units, factor e^0.12) pulls; four notches climb one level.
    const notch = Math.exp(120 * 0.001);
    s = { scene: 'orbit', distance: 38 };
    let t = 0,
        go = false,
        steps = 0;
    while (!go && steps < 10) {
        z = zoomStep(s, notch, t);
        Object.assign(s, { distance: z.distance, pull: z.pull, pullAt: z.pullAt });
        go = z.go;
        steps++;
        t += 80;
    }
    assert.equal(steps, 4);
    assert.equal(s.distance, 38);
    assert.ok(pullShown({ pull: 0.225, pullAt: 0 }, 100) === 0.5 && pullShown({ pull: 0.225, pullAt: 0 }, 800) === 0);
    // A pause longer than PULL_REST starts the pull again; zooming in clears it.
    z = zoomStep({ scene: 'orbit', distance: 38, pull: 0.4, pullAt: 0 }, notch, PULL_REST + 1);
    assert.ok(Math.abs(z.pull - 0.12) < 1e-9 && !z.go);
    z = zoomStep({ scene: 'orbit', distance: 38, pull: 0.4, pullAt: 0 }, 1 / notch, 10);
    assert.equal(z.pull, 0);
    assert.equal(z.pullAt, null);
    // The surface has no zoom: every zoom out pulls towards the orbit; the exploration never pulls. Since 3.4.0 the
    // galaxy pulls towards the cluster, and a page over the map (`chiuso`) holds it back.
    z = zoomStep({ scene: 'surface', distance: 22 }, notch, 0);
    assert.equal(z.distance, 22);
    assert.ok(z.pull > 0);
    assert.equal(zoomStep({ scene: 'surface', explore: true, distance: 22 }, notch, 0).pull, 0);
    assert.ok(zoomStep({ scene: 'galaxy', distance: 100 }, notch, 0).pull > 0);
    assert.equal(zoomStep({ scene: 'galaxy', distance: 100, chiuso: true }, 2, 0).pull, 0);
    assert.equal(parentOf({ scene: 'galaxy' }), null);
    assert.equal(zoomStep({ scene: 'system', distance: 70 }, 2, 0).go, true);
    assert.equal(zoomStep({ scene: 'galaxy', distance: 99 }, 2, 0).distance, 100);
    // After a climb the same gesture keeps zooming the new view without pulling; a pause frees the pull again.
    z = zoomStep({ scene: 'system', distance: 70, pull: 0, pullAt: 0, pullHold: true }, notch, 300);
    assert.deepEqual([z.pull, z.go, z.hold, z.pullAt], [0, false, true, 300]);
    z = zoomStep({ scene: 'system', distance: 70, pull: 0, pullAt: 0, pullHold: true }, notch, PULL_REST + 1);
    assert.ok(z.pull > 0 && !z.hold);
});

test('livelli: due dita avvicinano e allontanano la camera', () => {
    assert.ok(pinchFactor(100, 150) < 1);
    assert.ok(pinchFactor(150, 100) > 1);
    assert.equal(pinchFactor(100, 100), 1);
    assert.equal(pinchFactor(10, 100), 0.5);
    assert.equal(pinchFactor(100, 10), 2);
    assert.equal(pinchFactor(0, 10), 1);
});

test('livelli nell’app: pulsante ←, percorso cliccabile, tasti, rotella, dita e indietro del browser', () => {
    const app = sorgente('src/app');
    for (const t of [
        "ui.button('level-up', label, x, y, bw, 30, backToParent, { small: true })",
        "'Torna ' + (/^[AaÀà]/.test(up.name) ? 'ad ' : 'a ') + up.name + ' (Esc)'",
        'function levelTrail(m, extra = [], system = true)',
        'title(levelTrail(m,[],false),system.name,',
        'title(levelTrail(m), m.title,',
        "title(levelTrail(m, [['SUPERFICIE', null]]), m.title,",
        "title(levelTrail(m, [['SUPERFICIE', stopExplore], ['ESPLORAZIONE', null]]), m.title,",
        "e.key === 'Backspace' && !state.menu && !state.settings && !state.editing && (parentOf(state) || pageBack())",
        "(state.scene === 'surface' && !state.explore && e.deltaY > 0)",
        'changeZoom(pinchFactor(input.pinch.d, d))',
        'const moved = navigation.move(state,p.scene,p); if (world) leaveView(moved, p);',
        "if (z.go) { if (state.scene === 'galaxy') apriFrontiera({}); else backToParent(); Object.assign(state, { pull: 0, pullAt: performance.now(), pullHold: true }); }",
        "if (p.kind === 'stations') stopExplore();"
    ])
        assert.ok(app.includes(t), t);
    // One function closes what a change of view leaves behind, for the buttons and for the back of the browser.
    assert.equal((app.testo.match(/leaveView\(/g) || []).length, 3);
    assert.ok(!app.includes('areaTrail'));
});
