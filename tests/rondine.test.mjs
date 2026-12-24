import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { rondineModel, rondineExhaust, RONDINE_STYLE, LIVERY } from '../src/craft/rondine.js';
import { SHIP_NAME, landerMeshes } from '../src/worlds/lander.js';
import { METRE } from '../src/worlds/explorer.js';
import { sorgente } from './aiuti/sorgenti.mjs';
// The Rondine, the ship of the explorer modelled as a hard surface of flat facets (1.96.0).
const read = p => fs.readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const valid = (m, name) => {
    assert.equal(m.stride, 16, name);
    assert.ok(m.v.length % 16 === 0 && m.i.length % 3 === 0 && m.i.length > 0, name);
    assert.ok(m.v.every(Number.isFinite), name);
    const n = m.v.length / 16;
    assert.ok(
        m.i.every(k => k < n),
        name
    );
};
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

test('rondine: scafo a facce piane di 50 m, simmetrico, con due livelli di dettaglio', () => {
    assert.equal(SHIP_NAME, 'Hirundo');
    assert.equal(RONDINE_STYLE.name, SHIP_NAME);
    const near = rondineModel(0),
        far = rondineModel(1);
    for (const [M, l] of [
        [near, 0],
        [far, 1]
    ]) {
        valid(M.mesh, 'livello ' + l);
        // Length along z from stern to the tip of the pitot, centred on the origin; the span lies along x, mirrored.
        const [lo, hi] = box(M.mesh);
        assert.ok(
            Math.abs(hi[2] - lo[2] - 50 * METRE) < 1e-3 && Math.abs(hi[2] + lo[2]) < 1e-3,
            JSON.stringify([lo, hi])
        );
        assert.ok(Math.abs(hi[0] + lo[0]) < 0.02 && hi[0] > 8 && hi[0] < 16, 'apertura ' + hi[0]);
        assert.ok(lo[1] > -0.5 && hi[1] < 8, 'altezza');
        // Every normal is a unit vector, every facet is flat (its three corners share one normal), and the triangles
        // turn their face the way the normals point.
        let agree = 0,
            tot = 0;
        const v = M.mesh.v,
            I = M.mesh.i;
        for (let k = 0; k < v.length; k += 16)
            assert.ok(Math.abs(Math.hypot(v[k + 3], v[k + 4], v[k + 5]) - 1) < 1e-3, 'normale ' + k);
        for (let t = 0; t < I.length; t += 3)
            for (const q of [1, 2])
                for (let a = 3; a < 6; a++)
                    assert.ok(Math.abs(v[I[t] * 16 + a] - v[I[t + q] * 16 + a]) < 1e-6, 'faccia ' + t);
        for (let t = 0; t < I.length; t += 3) {
            const [a, b, c] = [I[t], I[t + 1], I[t + 2]].map(x => x * 16),
                u = [0, 1, 2].map(i => v[b + i] - v[a + i]),
                w = [0, 1, 2].map(i => v[c + i] - v[a + i]);
            const f = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]];
            if (Math.hypot(...f) < 1e-10) continue;
            tot++;
            if ([0, 1, 2].reduce((s, i) => s + f[i] * (v[a + 3 + i] + v[b + 3 + i] + v[c + 3 + i]), 0) > 0) agree++;
        }
        assert.ok(agree === tot, 'versi ' + agree / tot);
        // Glossy paint (5), glass of the canopy (6) and the matte or glowing parts (4).
        const kinds = new Set();
        for (let k = 15; k < v.length; k += 16) kinds.add(v[k]);
        assert.deepEqual([...kinds].sort(), [4, 5, 6]);
        // Two nozzles, mirrored, at the stern.
        assert.equal(M.nozzles.length, 2);
        assert.ok(Math.abs(M.nozzles[0][0] + M.nozzles[1][0]) < 1e-12 && M.nozzles[0][1] === M.nozzles[1][1]);
        M.nozzles.forEach(n => assert.ok(Math.abs(n[2] - lo[2]) < 1e-5, n));
    }
    assert.ok(far.mesh.i.length < 0.6 * near.mesh.i.length, 'il livello lontano ha meno triangoli');
    assert.ok(near.mesh.i.length / 3 > 2000 && near.mesh.i.length / 3 < 10000, near.mesh.i.length / 3);
    // The livery: gunmetal above, near black below, blue seams; legs, ramp and pad wear the same colours.
    assert.deepEqual(RONDINE_STYLE.hull, LIVERY.hull);
    assert.deepEqual(RONDINE_STYLE.dark, LIVERY.belly);
    assert.deepEqual(RONDINE_STYLE.accent, LIVERY.glow);
    assert.ok(
        Math.max(...LIVERY.hull.slice(0, 3)) < 0.15 && LIVERY.glow[2] > LIVERY.glow[0] * 4,
        'scafo scuro e cuciture blu'
    );
    // The seams glow: the near model has vertices with emission and the colour of the seams.
    const v0 = near.mesh.v;
    let seams = 0;
    for (let k = 0; k < v0.length; k += 16)
        if (
            v0[k + 14] > 1 &&
            Math.abs(v0[k + 8] - LIVERY.glow[0]) < 1e-6 &&
            Math.abs(v0[k + 10] - LIVERY.glow[2]) < 1e-6
        )
            seams++;
    assert.ok(seams > 100, seams);
});

test('rondine: getti allungabili, ugelli della nave e riflessi dello smalto e del vetro', () => {
    for (const l of [0, 1]) {
        const e = rondineExhaust(l);
        valid(e, 'getto ' + l);
        const [lo, hi] = box(e);
        assert.ok(Math.abs(lo[2] + 1) < 1e-6 && Math.abs(hi[2]) < 1e-6, 'lunghezza unitaria');
        for (let k = 15; k < e.v.length; k += 16) assert.equal(e.v[k], 4);
    }
    assert.ok(rondineExhaust(1).i.length < rondineExhaust(0).i.length);
    // The meshes of the lander come from the Rondine: its exhaust and its nozzles, the latter in the frame of the hull.
    const M = landerMeshes();
    assert.ok(M.exhaust && M.nozzles && M.nozzles.length === 2);
    valid(M.exhaust, 'getto della nave');
    assert.ok(Math.abs(M.nozzles[0][0] + M.nozzles[1][0]) < 1e-9, 'ugelli simmetrici');
    // The shader reflects the sky on the paint (kind 5) and on the glass (kind 6), with a sharper highlight on the glass.
    const sh = sorgente('src/scene/shaders.js');
    assert.ok(sh.includes('if(kind>4.5){vec3 r=reflect(-v,n);'));
    assert.ok(sh.includes('glass=kind>5.5?1.:0.'));
    assert.ok(sh.includes('mix(180.,900.,glass)'));
    // In flight the ramp stays inside the hull and the exhaust is stretched with the throttle.
    const w = sorgente('src/scene/world.js');
    assert.ok(w.includes('!P.flight&&(P.open>.01||P.legs>.5)'));
    assert.ok(w.includes('P.exhaust'));
});
