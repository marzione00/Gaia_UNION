import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
    CRUISER,
    BEAM,
    CRUISE,
    DOCK,
    newCruise,
    forwardOf,
    stepCruise,
    canDock,
    startDock,
    stepDock,
    undock,
    dockFrame,
    tubeEnds,
    dockView,
    dockShare,
    chaseCruise
} from '../src/scene/cruise.js';
import { aironeModel, dockTubeModel } from '../src/craft/airone.js';
import { cleanState, fresh } from '../src/store.js';
import { milestones } from '../src/navigation/taccuino.js';
import { CRAFT } from '../src/craft/registry.js';
import { sorgente } from './aiuti/sorgenti.mjs';
// Docking of the cruiser at the stations of the systems (1.101.0).
const STYLE = [
    /—/,
    /\bnon (solo|soltanto)\b/i,
    /\bnon\b[^.;:\n]{0,80}\bma\b/i,
    /\bnon\b[^.;\n]{0,70}:/i,
    /, e non /i,
    /, non /i
];
const read = p => fs.readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]),
    flat = (a, b) => Math.hypot(a[0] - b[0], a[2] - b[2]),
    dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
/** Runs a dock to its end or to `until`, with the station given by site(t); returns the events and the closest
 * approach to the centre of the station. */
function run(C, D, site, until, dt = 1 / 60, limit = 40) {
    const ev = [];
    let t = 0,
        min = Infinity;
    for (; t < limit && D.phase !== until; t += dt) {
        const s = site(t);
        ev.push(...stepDock(D, C, dt, s));
        min = Math.min(min, flat(C.p, s.position));
    }
    return { ev, t, min };
}

test('attracco: il riferimento dell’attracco e la larghezza della nave', () => {
    const F = dockFrame({ position: [1, 2, 3], radius: 0.2, yaw: 0.4 }, 0.9);
    assert.ok(
        Math.abs(Math.hypot(...F.ax) - 1) < 1e-12 &&
            Math.abs(Math.hypot(...F.t) - 1) < 1e-12 &&
            Math.abs(dot(F.ax, F.t)) < 1e-12
    );
    // Docked, the cruiser lies along t: its forward at the heading of the frame is t.
    const f = forwardOf({ h: F.heading, pitch: 0 });
    assert.ok(dot(f, F.t) > 1 - 1e-12);
    const m = aironeModel(0).mesh;
    let lo = 1e9,
        hi = -1e9,
        zl = 1e9,
        zh = -1e9;
    for (let k = 0; k < m.v.length; k += 16) {
        lo = Math.min(lo, m.v[k]);
        hi = Math.max(hi, m.v[k]);
        zl = Math.min(zl, m.v[k + 2]);
        zh = Math.max(zh, m.v[k + 2]);
    }
    assert.ok(Math.abs(BEAM - (CRUISER * (hi - lo)) / (zh - zl)) < 1e-3, String(BEAM));
});

test('attracco: si attracca piano, con il motore a impulso e vicino alla stazione', () => {
    const site = { position: [0, 0, 0], radius: 0.2, yaw: 0 },
        C = newCruise([0, 0, site.radius * DOCK.reach + CRUISER * 3], Math.PI);
    C.speed = 0.2;
    assert.ok(canDock(C, site));
    C.speed = DOCK.slow + 0.01;
    assert.ok(!canDock(C, site));
    C.speed = 0.1;
    C.drive = 'crociera';
    assert.ok(!canDock(C, site));
    C.drive = 'impulso';
    C.p = [0, 0, site.radius * DOCK.reach + CRUISER * 4 + 0.01];
    assert.ok(!canDock(C, site));
});

test('attracco: avvicinamento, accosto di fianco e aggancio del tubo a una stazione ferma', () => {
    const site = { position: [2, 0.3, -1], radius: 0.25, yaw: 1.1 },
        C = newCruise([2 + 1.4, 0.6, -1 - 0.3], 2.5);
    C.pitch = 0.3;
    C.roll = -0.2;
    C.speed = 0.2;
    const D = startDock(C, site),
        far = site.radius * CRUISE.clear + CRUISER + DOCK.out;
    assert.equal(D.phase, 'avvicinamento');
    assert.ok(D.T >= DOCK.minTime && D.T <= DOCK.maxTime);
    const { ev, t, min } = run(C, D, () => site, 'attraccato');
    assert.deepEqual(ev, ['accosto', 'aggancio', 'attraccato']);
    // On the way the speed shown is the speed relative to the station, never above the approach.
    {
        const E = newCruise([2 + 1.4, 0.6, -1 - 0.3], 2.5),
            G = startDock(E, site);
        let top = 0;
        for (let k = 0; k < 60 * 4; k++) {
            stepDock(G, E, 1 / 60, site);
            top = Math.max(top, E.speed);
        }
        assert.ok(top > 0.05 && top < DOCK.approach * 2, String(top));
    }
    assert.ok(Math.abs(t - (D.T + DOCK.side + DOCK.clamp)) < 0.1, String(t));
    // Alongside: at the gap from the drawn radius, level, broadside to the station, the tube out.
    const F = dockFrame(site, D.phi),
        d = C.p.map((v, i) => v - site.position[i]);
    assert.ok(Math.abs(flat(C.p, site.position) - (site.radius + DOCK.gap)) < 1e-9 && Math.abs(d[1]) < 1e-9);
    assert.ok(
        Math.abs(dot(forwardOf(C), F.ax)) < 1e-9 && C.pitch === 0 && C.roll === 0 && C.speed === 0 && D.tube === 1
    );
    assert.ok(min >= site.radius + DOCK.gap - 1e-9);
    // The approach keeps the side the cruiser came from: the axis points from the station to where it began.
    assert.ok(dot(F.ax, [1.4, 0, -0.3]) > 0);
    // The tube runs from inside the station to the flank of the cruiser.
    const [a, b] = tubeEnds(D, site, BEAM / 2);
    assert.ok(
        Math.abs(flat(a, site.position) - site.radius * 0.7) < 1e-9 &&
            Math.abs(flat(b, site.position) - (site.radius + DOCK.gap - BEAM * 0.4)) < 1e-9
    );
    D.tube = 0;
    const [a0, b0] = tubeEnds(D, site, BEAM / 2);
    assert.ok(dist(a0, b0) < 1e-12);
    D.tube = 1;
    assert.ok(far > site.radius * CRUISE.clear + CRUISER);
});

test('attracco: la nave attraccata segue la stazione che si muove e gira', () => {
    const at = t => ({ position: [3 + 0.05 * t, 0.1, -2 + 0.02 * t], radius: 0.2, yaw: 0.5 + 0.01 * t }),
        C = newCruise([3.9, 0.1, -2], 0);
    const D = startDock(C, at(0)),
        { ev } = run(C, D, at, 'attraccato');
    assert.ok(ev.includes('attraccato'));
    for (let k = 0; k < 600; k++) {
        const s = at(D.t + 20 + k / 60);
        stepDock(D, C, 1 / 60, s);
        const F = dockFrame(s, D.phi);
        assert.ok(Math.abs(flat(C.p, s.position) - (s.radius + DOCK.gap)) < 1e-9);
        assert.ok(Math.abs(dot(forwardOf(C), F.t) - 1) < 1e-9);
    }
});

test('attracco: lo sgancio ritira il tubo e lascia la nave libera fuori dallo scudo', () => {
    const site = { position: [0, 0, 0], radius: 0.3, yaw: 0 },
        C = newCruise([0, 0, 1.6], Math.PI),
        D = startDock(C, site);
    run(C, D, () => site, 'attraccato');
    assert.equal(dockShare(D), 1);
    undock(D);
    assert.equal(D.phase, 'sgancio');
    assert.equal(dockShare(D), 1);
    const { ev } = run(C, D, () => site, 'libero');
    assert.deepEqual(ev, ['libero']);
    assert.ok(
        Math.abs(flat(C.p, site.position) - (site.radius * CRUISE.clear + CRUISER + DOCK.out)) < 1e-9 &&
            C.speed > 0 &&
            C.drive === 'impulso' &&
            D.tube === 0
    );
    // Back in flight, the safety sphere of the station does not push it.
    assert.deepEqual(stepCruise(C, { throttle: 0.25 }, 1 / 60, [{ ...site, name: 'Stazione' }]), []);
    // Leaving before the tube holds is possible; during the approach it is not a dock to leave.
    const E = startDock(newCruise([0, 0, 1.6], 0), site);
    undock(E);
    assert.equal(E.phase, 'avvicinamento');
});

test('attracco: la vista passa dalla camera alle spalle a una vista da fuori della stazione e della nave', () => {
    const site = { position: [0, 0, 0], radius: 0.3, yaw: 0 },
        C = newCruise([0, 0, 1.6], Math.PI),
        D = startDock(C, site);
    run(C, D, () => site, 'accosto');
    assert.equal(dockShare(D), 0);
    const v0 = dockView(C, D, site, 10, 0),
        ch = chaseCruise(C);
    assert.ok(dist(v0.eye, ch.eye) < 1e-12 && dist(v0.target, ch.target) < 1e-12);
    const v = dockView(C, D, site, 10, 1),
        mid = C.p.map((x, i) => (x + site.position[i]) / 2);
    assert.ok(
        dist(v.target, mid) < 1e-12 &&
            v.eye[1] > mid[1] &&
            dist(v.eye, site.position) > site.radius * 2 &&
            dist(v.eye, C.p) > CRUISER * 2 &&
            v.up[1] === 1
    );
    // On the way the eye keeps away from the hull.
    for (const u of [0.1, 0.3, 0.5, 0.7, 0.9]) {
        const w = dockView(C, D, site, 10, u);
        assert.ok(dist(w.eye, C.p) > CRUISER * 3 && dist(w.eye, site.position) > site.radius * 2, String(u));
    }
    D.t = DOCK.side / 2;
    assert.ok(Math.abs(dockShare(D) - 0.5) < 1e-12);
    assert.equal(dockShare(null), 0);
    for (const phase of ['aggancio', 'attraccato', 'sgancio']) assert.equal(dockShare({ phase, t: 0.3 }), 1, phase);
    assert.ok(Math.abs(dockShare({ phase: 'partenza', t: DOCK.leave / 4 }) - 0.75) < 1e-12);
    assert.equal(dockShare({ phase: 'avvicinamento', t: 5 }), 0);
});

test('attracco: il tubo d’attracco, il registro nel diario e i traguardi', () => {
    const m = dockTubeModel(),
        v = m.v;
    assert.ok(m.i.length > 0 && v.every(Number.isFinite));
    for (let k = 0; k < v.length; k += 16) {
        const r = Math.hypot(v[k], v[k + 1]);
        assert.ok(r <= 1 + 1e-9 && r > 0.9 && v[k + 2] >= -1e-9 && v[k + 2] <= 1 + 1e-9);
        assert.ok(v[k] * v[k + 3] + v[k + 1] * v[k + 4] > 0);
    }
    assert.deepEqual(fresh().attracchi, []);
    const ids = CRAFT.filter(e => e.kind === 'stazione').map(e => e.id);
    assert.equal(ids.length, 564);
    assert.deepEqual(cleanState({ schema: 1, attracchi: [ids[0], ids[0], ids.at(-1), 'x', 's1-2', 7] }).attracchi, [
        ids[0],
        ids.at(-1)
    ]);
    assert.ok(ids.every(id => cleanState({ schema: 1, attracchi: [id] }).attracchi.length === 1));
    const by = id => milestones({ docks: 3 }).find(m => m.id === id);
    assert.ok(by('attracco').done && !by('stazioni').done && Math.abs(by('stazioni').share - 0.3) < 1e-12);
});

test('attracco: comandi, pannelli e testi nell’applicazione', () => {
    const app = sorgente('src/app'),
        world = sorgente('src/scene/world.js');
    for (const f of ['attracca', 'leaveDock']) assert.ok(app.includes(new RegExp(`\\b${f}\\b[,\\s}]`)), f);
    for (const id of ['cruise-dock', 'dock-leave', 'dock-info', 'dock-drill', 'dock-catalog'])
        assert.ok(app.includes(`'${id}'`), id);
    assert.ok(app.includes(/c === 'p'/));
    assert.ok(app.includes(/Registro degli attracchi/));
    assert.ok(world.includes(/dockSite\(s,system,k\)/));
    assert.ok(world.includes(/'dock-tube'/));
    const part = app.slice(app.indexOf('const dockSite'), app.indexOf('function toggleHangar'));
    assert.ok(part.length > 4000);
    for (const r of STYLE) {
        assert.ok(!r.test(part), String(r));
        assert.ok(!sorgente('src/scene/cruise.js').includes(r), String(r));
    }
});
