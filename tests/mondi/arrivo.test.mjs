import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { planetSurface, GRID } from '../../src/worlds/surface.js';
import { prepareZone, adoptZone } from '../../src/worlds/lander.js';
import { GroundClipmap } from '../../src/worlds/clipmap.js';
import { siteModel } from '../../src/worlds/sites/model.js';
import { rareModel } from '../../src/worlds/wonders.js';
import { findModel } from '../../src/worlds/finds/models.js';
import { surfaceData, featureModel, landingMeshes, runJob, movable } from '../../src/worlds/zone-jobs.js';
import { ZoneFactory } from '../../src/worlds/zone-factory.js';
import { GROUND_EAGER, ZONE_ASK } from '../../src/scene/world/constants.js';
import { inlineWorker, landing, arrivalRow, PLANETS, FRAMES, SLOW } from '../../scripts/documenti/arrivo.mjs';
import { sorgente } from '../aiuti/sorgenti.mjs';
const { world } = await import('../../scripts/documenti/prestazioni-mondi.mjs');
// The landing without jerks (1.81.0): the worker of the zone makes the surface, the ground, the meshes of the
// landing and the models of the places, with the same results the main thread makes.
const STYLE = [
    /—/,
    /\bnon (solo|soltanto)\b/i,
    /\bnon\b[^.;:\n]{0,80}\bma\b/i,
    /\bnon\b[^.;\n]{0,70}:/i,
    /, e non /i,
    /, non /i
];
const read = p => fs.readFileSync(new URL('../../' + p, import.meta.url), 'utf8');
const sameArray = (a, b) => a.length === b.length && a.every((x, k) => Object.is(x, b[k]));
const sameMesh = (a, b) => a.stride === b.stride && sameArray(a.v, b.v) && sameArray(a.i, b.i);
// The data as the main thread receives it from postMessage: copied, with the buffers moved.
const posted = d => structuredClone(d, { transfer: movable(d) });

test('arrivo: la superficie fatta nel worker è quella fatta sul thread principale', () => {
    for (const i of [0, 77]) {
        const direct = prepareZone(planetSurface(i)),
            d = posted(surfaceData(i, GROUND_EAGER)),
            s = adoptZone(planetSurface(i, GRID, d.pre), d.zone);
        assert.ok(
            sameArray(s.heights, direct.heights) &&
                sameArray(s.fieldGrid, direct.fieldGrid) &&
                sameMesh(s.mesh, direct.mesh),
            'griglie e maglia ' + i
        );
        for (const k of ['stations', 'places', 'settlements', 'sites', 'rares', 'pad', 'finds', 'endemics', 'species'])
            assert.deepEqual(JSON.parse(JSON.stringify(s[k])), JSON.parse(JSON.stringify(direct[k])), k + ' ' + i);
        assert.deepEqual(s.grid.cells, direct.grid.cells);
        // The relief of the rare places and of the pad is made again on the main thread, in the same order.
        for (const [x, z] of [
            [0, 0],
            [37.3, -81.2],
            [-400, 610],
            [900, -1100],
            [direct.pad?.x ?? 5, direct.pad?.z ?? 5]
        ])
            assert.equal(s.heightAt(x, z), direct.heightAt(x, z), `altezza ${i} ${x},${z}`);
        for (const [x, z] of [
            [3, 4],
            [-60, 20],
            [direct.sites[0].x, direct.sites[0].z],
            [direct.finds[0].x, direct.finds[0].z]
        ]) {
            assert.equal(s.siteClear(x, z), direct.siteClear(x, z));
            assert.equal(s.clear.blocked(x, z), direct.clear.blocked(x, z));
        }
        // Every buffer that can be moved is moved, once.
        const t = movable(surfaceData(i, GROUND_EAGER));
        assert.equal(new Set(t).size, t.length);
        assert.ok(t.every(b => b instanceof ArrayBuffer));
    }
});

test("arrivo: griglie del terreno, maglie dell'atterraggio e modelli dei luoghi uguali", () => {
    const i = 40,
        s = prepareZone(planetSurface(i)),
        a = new GroundClipmap(s),
        built = a.update(2, 2, GROUND_EAGER);
    const b = new GroundClipmap(s),
        c = new GroundClipmap(s);
    c.update(2, 2, GROUND_EAGER);
    const st = c.state(),
        taken = b.adopt(structuredClone(st, { transfer: GroundClipmap.buffers(st) }));
    assert.deepEqual(taken, built);
    assert.deepEqual([...b.pending], [...a.pending]);
    assert.equal(b.samples, a.samples);
    for (const k of built) assert.ok(sameMesh(b.levels[k].mesh, a.levels[k].mesh), 'griglia ' + k);
    // After the landing the adopted ground moves and fills as the one built here.
    for (const [x, z] of [
        [30, -14],
        [95, 60],
        [-210, 180]
    ]) {
        const p = a.update(x, z, GROUND_EAGER),
            q = b.update(x, z, GROUND_EAGER);
        assert.deepEqual(q, p);
        for (const k of p) assert.ok(sameMesh(b.levels[k].mesh, a.levels[k].mesh), `griglia ${k} a ${x},${z}`);
    }
    a.fill(Infinity);
    b.fill(Infinity);
    a.levels.forEach((L, k) => assert.ok(sameMesh(b.levels[k].mesh, L.mesh), 'griglia lontana ' + k));
    // The meshes of the landing have the names the World gives them and are those it makes.
    const ctx = world('high');
    ctx.w.zones = new ZoneFactory({ worker: false });
    ctx.w.activatePlanet(i);
    const names = landingMeshes(s).map(([n]) => n);
    assert.ok(names.length > 20 && names.every(n => ctx.R.meshes.has(n)), 'nomi delle maglie');
    const kept = new Map(),
        R = ctx.R,
        make = R.makeMesh;
    R.makeMesh = (id, m) => {
        kept.set(id, m);
        return make(id, m);
    };
    ctx.w.uploadedPlanet = null;
    ctx.w.activatePlanet(i);
    R.makeMesh = make;
    for (const [n, m] of posted({
        pre: { mesh: { v: new Float32Array(1), i: new Uint32Array(1) } },
        meshes: landingMeshes(s)
    }).meshes)
        assert.ok(sameMesh(m, kept.get(n)), n);
    assert.ok(
        ['life-mesh-0-0', 'life-mesh-0-1', 'planet-rover'].every(n => names.includes(n)) &&
            names.some(n => n.startsWith('town-')) &&
            names.some(n => n.startsWith('folk-'))
    );
    // The models of the places, at both levels.
    for (const [type, list, model] of [
        ['site', s.sites, siteModel],
        ['rare', s.rares, rareModel],
        ['find', s.finds, findModel]
    ])
        for (const j of [0, list.length - 1])
            for (const level of [0, 1]) {
                const m = posted(featureModel({ index: i, type, j, level })),
                    d = model(s, list[j], level);
                assert.ok(sameMesh(m.mesh, d.mesh), `${type} ${j} ${level}`);
                assert.deepEqual(m.blocks, d.blocks);
            }
    assert.throws(() => runJob({ kind: 'model', index: i, type: 'site', j: 999, level: 1 }), /sconosciuto/);
});

test('arrivo: la coda del worker della zona', async () => {
    // Without workers nothing is asked: the World builds everything itself, as before.
    const none = new ZoneFactory({ worker: false });
    assert.equal(none.wantSurface(3, GROUND_EAGER), false);
    assert.equal(none.wantModel(3, 'site', 0, 1, 0), false);
    none.pump();
    assert.equal(none.pending(), 0);
    const sent = [],
        f = new ZoneFactory({ spawn: () => ({ postMessage: j => sent.push(j), terminate() {} }) });
    assert.ok(f.wantModel(3, 'site', 0, 1, 7) && f.wantModel(3, 'rare', 1, 1, 9) && f.wantSurface(4, GROUND_EAGER));
    assert.equal(f.wantModel(3, 'site', 0, 1, 7), false, 'già chiesto');
    assert.deepEqual(
        f.queue.map(j => j.key),
        ['surface:4', 'model:3:site:0:1', 'model:3:rare:1:1']
    );
    f.pump();
    assert.equal(f.busy.size, 2);
    assert.deepEqual(
        sent.map(j => j.key),
        ['surface:4', 'model:3:site:0:1']
    );
    f.receive({ key: 'model:3:site:0:1', result: { mesh: null, blocks: [] }, ms: 4 });
    f.pump();
    assert.equal(sent.length, 3);
    const got = f.takeModels(3);
    assert.equal(got.length, 1);
    assert.equal(got[0].job.slot, 7);
    assert.equal(f.takeModels(3).length, 0, 'consegnato una volta');
    // A model the worker could not make is handed over with its error; it is not asked again.
    f.receive({ key: 'model:3:rare:1:1', error: 'prova' });
    assert.equal(f.takeModels(3)[0].error, 'prova');
    assert.equal(f.wantModel(3, 'rare', 1, 1, 9), false);
    // A new landing drops the work for the other planets; their results still at the worker are discarded.
    f.wantModel(3, 'find', 2, 0, 11);
    f.forget(4);
    assert.equal(f.queue.length, 0);
    f.receive({ key: 'surface:4', result: { pre: 1 }, ms: 600 });
    assert.deepEqual(f.takeSurface(4), { pre: 1 });
    assert.equal(f.takeSurface(4), null);
    f.wantModel(5, 'site', 0, 1, 0);
    f.pump();
    f.forget(4);
    f.receive({ key: 'model:5:site:0:1', result: {}, ms: 1 });
    assert.equal(f.takeModels(5).length, 0);
    // A worker error brings the work back to the main thread.
    f.wantSurface(6, GROUND_EAGER);
    f.stop();
    assert.equal(f.worker, null);
    assert.equal(f.pending(), 0);
    assert.equal(f.wantSurface(6, GROUND_EAGER), false);
    // The module of the worker runs a job and moves its buffers; an unknown place comes back as an error.
    const out = [];
    globalThis.self = { postMessage: (data, transfer) => out.push({ data, transfer }) };
    await import('../../src/worlds/zone-worker.js');
    self.onmessage({ data: { key: 'm', kind: 'model', index: 40, type: 'find', j: 0, level: 1 } });
    assert.equal(out[0].data.key, 'm');
    assert.ok(out[0].data.result.mesh.v.length);
    assert.equal(out[0].transfer.length, 2);
    self.onmessage({ data: { key: 'x', kind: 'model', index: 40, type: 'site', j: 999, level: 1 } });
    assert.match(out[1].data.error, /sconosciuto/);
    delete globalThis.self;
});

test('arrivo: il World usa il worker e ottiene la stessa scena, e il documento delle misure', async () => {
    const i = 40,
        log = [],
        a = world('high'),
        b = world('high');
    a.w.zones = new ZoneFactory({ worker: false });
    b.w.zones = new ZoneFactory({ spawn: () => inlineWorker(log) });
    const A = await landing(a, i, { frames: 150 }),
        B = await landing(b, i, { frames: 150, log });
    assert.equal(A.made, false);
    assert.equal(B.made, true);
    assert.ok(B.models > 10 && log.some(r => r.kind === 'surface'));
    const meshes = R => [...R.meshes].map(([id, m]) => `${id}:${m.vertices}:${m.count}`).sort();
    assert.deepEqual(meshes(b.R), meshes(a.R));
    assert.deepEqual(b.w.featureBuilt, a.w.featureBuilt);
    assert.deepEqual(b.w.featureNear, a.w.featureNear);
    const circles = w => w.siteBlocks.map(o => JSON.stringify(o)).sort();
    assert.deepEqual(circles(b.w), circles(a.w));
    b.w.ground.levels.forEach((L, k) => assert.ok(sameMesh(L.mesh, a.w.ground.levels[k].mesh), 'griglia ' + k));
    // If the worker stops, the places asked are made on the main thread.
    const c = world('high');
    c.w.zones = new ZoneFactory({ spawn: () => ({ postMessage() {}, terminate() {} }) });
    c.w.activatePlanet(i);
    const s = {
        scene: 'surface',
        selected: i,
        time: 30,
        yaw: 0,
        pitch: 0.45,
        distance: 22,
        paused: false,
        lastFrameMs: 1000 / 60
    };
    for (let k = 0; k < 8; k++) c.w.draw('surface', s, { modules: [] });
    assert.equal(c.w.featureAsked.size, ZONE_ASK);
    assert.ok(c.w.featureBuilt.every(x => x === 0));
    c.w.zones.stop();
    for (let k = 0; k < 150; k++) c.w.draw('surface', s, { modules: [] });
    assert.equal(c.w.featureAsked.size, 0);
    assert.deepEqual(c.w.featureBuilt, a.w.featureBuilt);
    // The World asks for the surface in the orbit of the planet, and not for the one already uploaded.
    const src = sorgente('src/scene/world.js');
    assert.ok(
        src.includes(
            /this\.zones\?\?=new ZoneFactory\(\);if\(scene==='orbit'\)this\.prefetchPlanet\(s\.selected\);this\.zones\.pump\(\);/
        )
    );
    const asked = [];
    b.w.zones.wantSurface = k => asked.push(k);
    b.w.prefetchPlanet(i);
    b.w.prefetchPlanet(12);
    b.w.prefetchPlanet(-1);
    assert.deepEqual(asked, [12]);
    // The measures.
    const doc = read('docs/generati/ARRIVO.md');
    for (const r of STYLE) assert.ok(!r.test(doc), 'ARRIVO.md ' + r);
    assert.ok(doc.startsWith('# Arrivo sulla superficie') && doc.includes('`node scripts/documenti/arrivo.mjs`'));
    const rows = [...doc.matchAll(/^\| (\d+) \| (.+) \|$/gm)];
    assert.deepEqual(
        rows.map(r => Number(r[1]) - 1),
        [...PLANETS]
    );
    const num = x => Number(x.replace(/\./g, '').replace(',', '.').replace(' ms', '')),
        cells = rows.map(r => r[2].split(' | ').map(num));
    for (const c of cells) {
        assert.equal(c.length, 9);
        assert.ok(c[4] + c[3] < c[0], 'più breve con il worker');
        assert.ok(c[2] <= FRAMES && c[6] <= FRAMES);
    }
    const total = k => cells.reduce((n, c) => n + c[k], 0),
        words = n =>
            n === 0
                ? `nessuno dei ${PLANETS.length * FRAMES} fotogrammi supera ${SLOW} ms`
                : n === 1
                  ? `1 fotogramma su ${PLANETS.length * FRAMES} supera`
                  : `${n} fotogrammi su ${PLANETS.length * FRAMES} superano`;
    assert.ok(doc.includes(words(total(2))) && doc.includes(words(total(6))), 'fotogrammi lenti');
    // The numbers of docs/mondo/GRAFICA.md, the changelog and the summary come from the table.
    const med = [...doc.matchAll(/in mediana ([\d.]+ ms)/g)].map(m => m[1]),
        worst = [...doc.matchAll(/il peggiore dura ([\d,]+ ms)/g)].map(m => m[1]),
        word = n => (n === 0 ? 'nessuno' : String(n));
    assert.ok(
        read('docs/mondo/GRAFICA.md').includes(
            `in mediana ${med[0]} senza il worker e ${med[1]} con il worker; nei ${FRAMES} fotogrammi dopo ciascun atterraggio i fotogrammi oltre ${SLOW} ms passano da ${word(total(2))} a ${word(total(6))}, e il peggiore da ${worst[0]} a ${worst[1]}. Il worker impiega in mediana ${med[2]}`
        ),
        'GRAPHICS.md'
    );
    assert.ok(
        read('CHANGELOG.md').includes(`si ferma in mediana ${med[1]} invece di ${med[0].replace(' ms', '')}`),
        'CHANGELOG.md'
    );
    assert.equal(total(6), 0);
    assert.ok(
        read('CHANGELOG.md').includes(
            `nessun fotogramma supera ${SLOW} ms, contro ${total(2)} su ${PLANETS.length * FRAMES} senza il worker`
        ),
        'CHANGELOG.md fotogrammi'
    );
    const waits = cells.map(c => c[0]).sort((a, b) => a - b);
    assert.ok(med[0] === `${waits[6].toLocaleString('it-IT')} ms`, 'mediana');
    assert.ok(
        arrivalRow({
            index: 0,
            main: { wait: 612.4, worst: 40.26, slow: 2 },
            worker: { copy: 3.6, open: 44.2, worst: 15, slow: 0, models: 20 },
            surfaceWork: 700
        }).startsWith('| 1 | 612 ms | 40,3 ms | 2 | 4 ms | 44 ms | 15,0 ms | 0 | 700 ms | 20 |')
    );
});
