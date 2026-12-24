import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { SHIPS, shipOf } from '../../src/craft/hangar.js';
import { RONDONE_LIVERY } from '../../src/craft/rondone.js';
import { ALBATRO_LIVERY } from '../../src/craft/albatro.js';
import {
    landerMeshes,
    landerLegs,
    setShip,
    currentShip,
    SHIP_NAME as NAME0,
    LENGTH,
    LEG,
    RAMP
} from '../../src/worlds/lander.js';
import * as lander from '../../src/worlds/lander.js';
import { flightModel, RHO_EARTH, FLY } from '../../src/worlds/flight.js';
import { scanReach } from '../../src/worlds/regioni.js';
import { cleanState } from '../../src/store.js';
import { sorgente } from '../aiuti/sorgenti.mjs';
// The hangar of the explorer (1.99.0): three ships of flat facets, each with its way of flying.
const STYLE = [
    /—/,
    /\bnon (solo|soltanto)\b/i,
    /\bnon\b[^.;:\n]{0,80}\bma\b/i,
    /\bnon\b[^.;\n]{0,70}:/i,
    /, e non /i,
    /, non /i
];
const read = p => fs.readFileSync(new URL('../../' + p, import.meta.url), 'utf8');
const box = m => {
    const lo = [1e9, 1e9, 1e9],
        hi = [-1e9, -1e9, -1e9];
    for (let k = 0; k < m.v.length; k += 16)
        for (let a = 0; a < 3; a++) {
            lo[a] = Math.min(lo[a], m.v[k + a]);
            hi[a] = Math.max(hi[a], m.v[k + a]);
        }
    return [lo, hi];
};

test('hangar: tre navi a facce piane, lunghe 50 m, simmetriche, con due livelli di dettaglio', () => {
    assert.deepEqual(
        SHIPS.map(s => s.key),
        ['rondine', 'rondone', 'albatro']
    );
    assert.equal(new Set(SHIPS.map(s => s.name)).size, 3);
    assert.equal(shipOf('albatro').name, 'Diomedea');
    assert.equal(shipOf('nessuna').key, 'rondine');
    const spans = {};
    for (const s of SHIPS) {
        const near = s.model(0),
            far = s.model(1),
            m = near.mesh,
            v = m.v,
            I = m.i;
        assert.equal(m.stride, 16);
        assert.ok(v.every(Number.isFinite) && I.every(k => k < v.length / 16), s.key);
        assert.ok(far.mesh.i.length < near.mesh.i.length, s.key);
        const [lo, hi] = box(m);
        assert.ok(Math.abs(hi[2] - lo[2] - LENGTH) < 1e-3 && Math.abs(hi[0] + lo[0]) < 0.02 && lo[1] > -0.05, [
            s.key,
            lo,
            hi
        ]);
        spans[s.key] = hi[0] - lo[0];
        // Flat facets: one normal for the three corners of every triangle, of unit length, on the side of the winding.
        for (let t = 0; t < I.length; t += 3) {
            const [a, b, c] = [I[t], I[t + 1], I[t + 2]].map(x => x * 16);
            for (const q of [b, c]) for (let k = 3; k < 6; k++) assert.ok(Math.abs(v[a + k] - v[q + k]) < 1e-6, s.key);
            const u = [0, 1, 2].map(k => v[b + k] - v[a + k]),
                w = [0, 1, 2].map(k => v[c + k] - v[a + k]),
                f = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]];
            assert.ok(f[0] * v[a + 3] + f[1] * v[a + 4] + f[2] * v[a + 5] > 0, [s.key, t]);
        }
        for (let k = 0; k < v.length; k += 16) assert.ok(Math.abs(Math.hypot(v[k + 3], v[k + 4], v[k + 5]) - 1) < 1e-3);
        const kinds = new Set();
        for (let k = 15; k < v.length; k += 16) kinds.add(v[k]);
        assert.deepEqual([...kinds].sort(), [4, 5, 6], s.key);
        // Nozzles at the stern, mirrored when two; the nose at the bow.
        for (const n of near.nozzles) assert.ok(Math.abs(n[2] - lo[2]) < 1e-5, s.key);
        assert.ok(Math.abs(near.nozzles.reduce((a, n) => a + n[0], 0)) < 1e-9);
        assert.ok(Math.abs(near.nose[2] - hi[2]) < 1e-5);
        const e = s.exhaust(0);
        assert.ok(e.i.length > 0 && e.v.length % 16 === 0);
    }
    // The Rondone is the slimmest, the Albatro the broadest in its hull, the Rondine the widest in its wings.
    assert.ok(spans.rondine > spans.rondone && spans.rondine > spans.albatro, JSON.stringify(spans));
    // The seams shine in the colour of each ship: amber on the Rondone, green on the Albatro.
    const glows = (m, c) => {
        let n = 0;
        for (let k = 0; k < m.v.length; k += 16)
            if (m.v[k + 14] > 1 && Math.abs(m.v[k + 8] - c[0]) < 1e-6 && Math.abs(m.v[k + 10] - c[2]) < 1e-6) n++;
        return n;
    };
    assert.ok(
        glows(shipOf('rondone').model(0).mesh, RONDONE_LIVERY.glow) > 50 &&
            glows(shipOf('albatro').model(0).mesh, ALBATRO_LIVERY.glow) > 50
    );
});

test('hangar: la nave scelta passa al lander, con gambe, rampa e nome propri', () => {
    assert.equal(NAME0, 'Hirundo');
    for (const s of SHIPS) {
        assert.equal(setShip(s.key), shipOf(s.key));
        assert.equal(currentShip().key, s.key);
        assert.equal(lander.SHIP_NAME, s.name);
        const M = landerMeshes();
        assert.equal(M.key, s.key);
        assert.equal(landerMeshes(s.key), M);
        const [lo, hi] = box(M.hulls[0]);
        assert.ok(Math.abs(hi[2] - lo[2] - LENGTH) < 1e-3 && Math.abs(lo[1] - LEG) < 0.3, s.key);
        assert.equal(M.tops.length, 4);
        for (const t of M.tops) {
            assert.ok(t[1] > LEG && t[1] < LEG + 2.6, [s.key, t]);
            assert.ok(Math.abs(Math.abs(t[0]) - (t[2] > 0 ? M.legXf : M.legX)) < 1e-9 && M.legXf >= 1.5, s.key);
        }
        assert.ok(M.hinge[1] > LEG - 0.2 && M.hinge[1] < LEG + 1.5 && M.hinge[2] - RAMP > -LENGTH / 2, s.key);
        assert.equal(M.nozzles.length, s.model(0).nozzles.length);
        assert.ok(M.exhaust.i.length > 0);
        assert.ok(landerLegs([0, 0.5, 1, 1.5]).i.length > 0);
    }
    // Each ship keeps its own legs.
    setShip('rondine');
    const a = landerLegs([0, 0, 0, 0]);
    setShip('albatro');
    const b = landerLegs([0, 0, 0, 0]);
    assert.notEqual(a, b);
    setShip('rondine');
    assert.equal(lander.SHIP_NAME, 'Hirundo');
    // The choice stays in the preferences, with the names of the hangar only.
    assert.equal(cleanState({ schema: 1, preferences: { ship: 'albatro' } }).preferences.ship, 'albatro');
    assert.equal(cleanState({ schema: 1, preferences: { ship: 'rondine' } }).preferences.ship, undefined);
    assert.equal(cleanState({ schema: 1, preferences: { ship: 'x' } }).preferences.ship, undefined);
    for (const s of SHIPS.slice(1)) assert.ok(sorgente('src/store.js').includes(`'${s.key}'`), s.key);
});

test('hangar: ogni nave vola a modo suo', () => {
    const E = flightModel(1, RHO_EARTH),
        M = Object.fromEntries(SHIPS.map(s => [s.key, flightModel(1, RHO_EARTH, s.handling)]));
    assert.deepEqual([M.rondine.top, M.rondine.yaw, M.rondine.hover], [E.top, FLY.yaw, E.hover]);
    assert.ok(M.rondone.top > M.rondine.top && M.rondine.top > M.albatro.top);
    assert.ok(M.rondone.yaw > M.rondine.yaw && M.rondine.yaw > M.albatro.yaw);
    assert.ok(M.albatro.hover > M.rondine.hover && M.rondine.hover > M.rondone.hover);
    assert.ok(M.rondone.accel > M.albatro.accel);
    for (const s of SHIPS)
        for (const k of ['top', 'boost', 'yaw', 'accel', 'hover', 'scan'])
            assert.ok(s.handling[k] >= 0.7 && s.handling[k] <= 1.5, [s.key, k]);
    // The scanner of the Albatro reaches half as far again as that of the Rondine; the Rondone's less far.
    assert.equal(scanReach(1000, shipOf('albatro').handling.scan), scanReach(1000) * 1.5);
    assert.ok(scanReach(1000, shipOf('rondone').handling.scan) < scanReach(1000));
});

test('hangar: pannello, anteprima e testi', () => {
    const app = sorgente('src/app'),
        w = sorgente('src/scene/world.js');
    for (const s of [
        'function hangarPanel(m, mobile)',
        'function useShip(key)',
        "ui.button('hangar', mobile ? 'HANGAR' : 'HANGAR · ' + SHIP_NAME",
        'setShip(store.data.preferences.ship);'
    ])
        assert.ok(app.includes(s), s);
    assert.ok(
        w.includes("if(scene==='orbit'&&s.hangar)this.drawHangar(s.hangar.pick);") &&
            w.includes('if (this.landerReady !== currentShip().key)')
    );
    for (const s of SHIPS) for (const r of STYLE) assert.ok(!r.test(s.text) && !r.test(s.role), s.key);
    for (const t of [...app.matchAll(/`(Nave \$\{ship\.name\}[^`]*)`/g)].map(m => m[1]))
        for (const r of STYLE) assert.ok(!r.test(t), t);
    for (const r of STYLE) assert.ok(!r.test(read('CHANGELOG.md').split('\n# ')[0]), r);
});
