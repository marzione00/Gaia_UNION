import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { aironeModel, aironeExhaust, AIRONE_LIVERY } from '../src/craft/airone.js';
import {
    CRUISER,
    CRUISE,
    newCruise,
    forwardOf,
    nearest,
    stepCruise,
    autopilot,
    chaseCruise,
    cruiseMatrix
} from '../src/scene/cruise.js';
import { sorgente } from './aiuti/sorgenti.mjs';
// The cruiser of the explorer in the systems (1.100.0): the Airone, its flight, its autopilot and its view.
const STYLE = [
    /—/,
    /\bnon (solo|soltanto)\b/i,
    /\bnon\b[^.;:\n]{0,80}\bma\b/i,
    /\bnon\b[^.;\n]{0,70}:/i,
    /, e non /i,
    /, non /i
];
const read = p => fs.readFileSync(new URL('../' + p, import.meta.url), 'utf8');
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
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const fly = (C, input, secs, bodies = [], dt = 1 / 60) => {
    const ev = [];
    for (let t = 0; t < secs; t += dt)
        ev.push(...stepCruise(C, typeof input === 'function' ? input(C) : input, dt, bodies));
    return ev;
};

test('incrociatore: l’Airone è a facce piane, simmetrico, con tre ugelli a poppa e due livelli di dettaglio', () => {
    const near = aironeModel(0),
        far = aironeModel(1),
        m = near.mesh,
        v = m.v,
        I = m.i;
    assert.equal(m.stride, 16);
    assert.ok(v.every(Number.isFinite) && I.every(k => k < v.length / 16));
    assert.ok(far.mesh.i.length < near.mesh.i.length * 0.6);
    const [lo, hi] = box(m);
    assert.ok(
        Math.abs(hi[2] - lo[2] - 31.43) < 0.01 && Math.abs(hi[0] + lo[0]) < 0.02 && lo[1] > -0.05,
        JSON.stringify([lo, hi])
    );
    // Longer and broader than the ships of the hangar, which are as long and narrower than 9 units in the hull.
    assert.ok(hi[0] - lo[0] > 8 && hi[1] - lo[1] > 5);
    for (let t = 0; t < I.length; t += 3) {
        const [a, b, c] = [I[t], I[t + 1], I[t + 2]].map(x => x * 16);
        for (const q of [b, c]) for (let k = 3; k < 6; k++) assert.ok(Math.abs(v[a + k] - v[q + k]) < 1e-6);
        const u = [0, 1, 2].map(k => v[b + k] - v[a + k]),
            w = [0, 1, 2].map(k => v[c + k] - v[a + k]),
            f = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]];
        assert.ok(f[0] * v[a + 3] + f[1] * v[a + 4] + f[2] * v[a + 5] > 0, String(t));
    }
    const kinds = new Set();
    for (let k = 15; k < v.length; k += 16) kinds.add(v[k]);
    assert.deepEqual([...kinds].sort(), [4, 5, 6]);
    assert.equal(near.nozzles.length, 3);
    for (const n of near.nozzles) assert.ok(Math.abs(n[2] - lo[2]) < 1e-5);
    assert.ok(Math.abs(near.nozzles.reduce((a, n) => a + n[0], 0)) < 1e-9);
    assert.ok(Math.abs(near.nose[2] - hi[2]) < 1e-5);
    // Pale blue seams and orange marks on a light grey hull.
    const count = c => {
        let n = 0;
        for (let k = 0; k < v.length; k += 16)
            if (
                Math.abs(v[k + 8] - c[0]) < 1e-6 &&
                Math.abs(v[k + 9] - c[1]) < 1e-6 &&
                Math.abs(v[k + 10] - c[2]) < 1e-6
            )
                n++;
        return n;
    };
    assert.ok(
        count(AIRONE_LIVERY.glow) > 50 && count(AIRONE_LIVERY.mark) > 8,
        JSON.stringify([count(AIRONE_LIVERY.glow), count(AIRONE_LIVERY.mark)])
    );
    const e = aironeExhaust(0);
    assert.ok(e.i.length > 0 && e.v.length % 16 === 0 && e.v.every(Number.isFinite));
});

test('incrociatore: impulso, postbruciatore, freno e virata con inclinazione', () => {
    const C = newCruise([0, 0, 0], 0);
    assert.equal(C.drive, 'impulso');
    fly(C, { throttle: 1 }, 4);
    assert.ok(Math.abs(C.speed - CRUISE.impulse) < 1e-6 && C.p[2] > 0.5 && Math.abs(C.p[0]) < 1e-9, JSON.stringify(C));
    fly(C, { throttle: 1, boost: true }, 3);
    assert.ok(Math.abs(C.speed - CRUISE.boost) < 1e-6);
    fly(C, { throttle: 1, brake: true }, 2);
    assert.ok(C.speed < 1e-9);
    // A turn to the left (turn > 0) raises the heading and banks the hull; let go, the bank comes back to zero.
    const h0 = C.h;
    fly(C, { turn: 1, throttle: 0.5 }, 1);
    assert.ok(C.h > h0 + 0.3 && C.roll < -0.2, JSON.stringify(C));
    fly(C, { throttle: 0.5 }, 3);
    assert.ok(Math.abs(C.roll) < 0.01);
    // Climbing points the bow up, within the limit.
    fly(C, { climb: 1, throttle: 0.5 }, 5);
    assert.ok(C.pitch > 1 && C.pitch <= CRUISE.pitchMax + 1e-12 && forwardOf(C)[1] > 0.8);
});

test('incrociatore: la crociera si carica in due secondi, corre e cade all’impulso vicino a un corpo', () => {
    const planet = { position: [0, 0, 40], radius: 0.6, name: 'Pianeta' },
        C = newCruise([0, 0, 0], 0);
    const ev = fly(C, { throttle: 1, cruise: true }, 0.1, [planet]);
    assert.deepEqual(ev, ['carica']);
    assert.equal(C.drive, 'carica');
    const ev2 = fly(C, { throttle: 1 }, CRUISE.charge, [planet]);
    assert.ok(ev2.includes('crociera') && C.drive === 'crociera');
    fly(C, { throttle: 1 }, 1.2, [planet]);
    assert.ok(C.speed > CRUISE.boost * 2);
    // On to the planet: out of the cruise at CRUISE.drop radii, never inside the safety sphere.
    let min = Infinity;
    const ev3 = [];
    for (let t = 0; t < 20; t += 1 / 60) {
        ev3.push(...stepCruise(C, { throttle: 1 }, 1 / 60, [planet]));
        min = Math.min(min, dist(C.p, planet.position));
    }
    assert.ok(ev3.includes('uscita') && C.drive === 'impulso' && C.near === planet);
    assert.ok(min >= planet.radius * CRUISE.clear + CRUISER - 1e-9, String(min));
    // Too near for the cruise: it refuses and says why.
    const D = newCruise([0, 0, 40 - planet.radius * 2], 0);
    assert.deepEqual(stepCruise(D, { cruise: true }, 1 / 60, [planet]), ['vicino']);
    assert.equal(D.drive, 'impulso');
    // Braking ends the cruise at once.
    const F = newCruise([0, 0, 0], Math.PI);
    fly(F, { cruise: true }, CRUISE.charge + 0.2);
    assert.equal(F.drive, 'crociera');
    fly(F, { brake: true }, 0.05);
    assert.equal(F.drive, 'impulso');
    assert.deepEqual(nearest([planet, { position: [0, 0, 1], radius: 0.1 }], [0, 0, 0]).body.radius, 0.1);
});

test('incrociatore: lo scudo respinge la nave e le toglie la velocità verso il centro', () => {
    const station = { position: [0, 0, 1], radius: 0.3, name: 'Stazione' },
        C = newCruise([0, 0, 0], 0);
    C.speed = 0.3;
    const ev = fly(C, { throttle: 1, boost: true }, 4, [station]);
    assert.ok(ev.includes('scudo'));
    assert.ok(dist(C.p, station.position) >= station.radius * CRUISE.clear + CRUISER - 1e-9);
    assert.ok(C.speed < 0.05, String(C.speed));
});

test('incrociatore: l’autopilota vira, usa la crociera sulle distanze lunghe e si ferma davanti al bersaglio', () => {
    for (const [target, h] of [
        [{ position: [18, 1.5, -12], radius: 0.5, name: 'Lontano' }, 0],
        [{ position: [-1.2, 0.2, 2], radius: 0.25, name: 'Vicino' }, Math.PI / 2]
    ]) {
        const C = newCruise([0, 0, 0], h);
        let arrived = false,
            t = 0,
            cruised = false,
            min = Infinity;
        for (; t < 240 && !arrived; t += 1 / 60) {
            const a = autopilot(C, target);
            arrived = a.arrived;
            stepCruise(C, a, 1 / 60, [target]);
            cruised ||= C.drive === 'crociera';
            min = Math.min(min, dist(C.p, target.position));
        }
        const d = dist(C.p, target.position),
            stop = target.radius * CRUISE.drop + CRUISER * 2;
        assert.ok(arrived && C.speed <= 0.02, JSON.stringify([target.name, t, C.speed, d]));
        assert.ok(
            d <= stop + Math.max(0.15, stop * 0.3) + 0.02 &&
                d >= stop - 0.05 &&
                min >= target.radius * CRUISE.clear + CRUISER - 1e-9,
            JSON.stringify([target.name, d, stop, min])
        );
        assert.equal(cruised, target.name === 'Lontano', target.name);
        // Facing the target at the end.
        const f = forwardOf(C),
            u = target.position.map((v, i) => (v - C.p[i]) / d);
        assert.ok(f[0] * u[0] + f[1] * u[1] + f[2] * u[2] > 0.9, target.name);
    }
    // A station moving on its orbit is reached all the same.
    {
        const st = { position: [4, 0, 6], radius: 0.2, name: 'Stazione' },
            C = newCruise([0, 0, 0], 0);
        let arrived = false,
            t = 0;
        for (; t < 120 && !arrived; t += 1 / 60) {
            st.position[0] += 0.06 / 60;
            const a = autopilot(C, st);
            arrived = a.arrived;
            stepCruise(C, a, 1 / 60, [st]);
        }
        assert.ok(arrived && t < 60, String(t));
    }
    // Leaving a planet, it waits to be clear of it before asking for the cruise drive.
    const home = { position: [0, 0, -1], radius: 0.5, name: 'Casa' },
        far = { position: [0, 0, 30], radius: 0.4, name: 'Lontano' },
        C = newCruise([0, 0, 0.2], 0),
        ev = [];
    for (let t = 0; t < 30; t += 1 / 60) ev.push(...stepCruise(C, autopilot(C, far, [home, far]), 1 / 60, [home, far]));
    assert.ok(!ev.includes('vicino') && ev.includes('crociera'), ev.join());
});

test('incrociatore: la camera alle spalle e la matrice del modello', () => {
    const C = newCruise([2, 0, 3], 0.7),
        v = chaseCruise(C),
        f = forwardOf(C);
    const look = v.target.map((x, i) => x - v.eye[i]);
    assert.ok(look[0] * f[0] + look[2] * f[2] > 0 && v.eye[1] > C.p[1] && v.up[1] > 0.99);
    const back = dist(v.eye, C.p);
    C.speed = CRUISE.cruise;
    assert.ok(dist(chaseCruise(C).eye, C.p) > back * 1.5);
    C.roll = 0.5;
    assert.ok(chaseCruise(C).up[1] < 0.99);
    // The bow of the model goes ahead of the cruiser along its heading, at half of CRUISER.
    C.roll = 0;
    C.pitch = 0;
    const M = cruiseMatrix(C),
        bow = [0, 2, 15.714],
        p = [0, 1, 2].map(i => M[i] * bow[0] + M[4 + i] * bow[1] + M[8 + i] * bow[2] + M[12 + i]);
    const ahead = p.map((x, i) => x - C.p[i]);
    assert.ok(Math.abs(ahead[0] * f[0] + ahead[2] * f[2] - CRUISER / 2) < 1e-3, JSON.stringify(ahead));
    assert.ok(Math.abs(Math.hypot(M[0], M[1], M[2]) - CRUISER / 31.43) < 1e-6);
});

test('incrociatore: comandi, pannello e testi nell’applicazione', () => {
    const app = sorgente('src/app'),
        world = sorgente('src/scene/world.js');
    for (const f of [
        'startCruise',
        'stopCruise',
        'toggleCruiseDrive',
        'nextTarget',
        'toggleAutopilot',
        'cruiseToOrbit'
    ])
        assert.ok(app.includes(new RegExp(`\\b${f}\\b[,\\s}]`)), f);
    for (const id of [
        'cruise-drive',
        'cruise-auto',
        'cruise-target',
        'cruise-orbit',
        'cruise-exit',
        'cruise-slow',
        'cruise-fast'
    ])
        assert.ok(app.includes(`'${id}'`), id);
    assert.ok(app.includes(/cruiseTick\(\)/));
    assert.ok(world.includes(/drawCruiser/));
    assert.ok(world.includes(/\|incrociatore/));
    // The texts of the cruiser follow the style of the site.
    const part = app.slice(app.indexOf('const CRUISER_NAME'), app.indexOf('function toggleHangar'));
    assert.ok(part.length > 3000);
    for (const r of STYLE) assert.ok(!r.test(part), String(r));
    for (const s of [
        'Autopilot disinserito: la nave è tua.',
        'Cruise in carica',
        'ORBIT ti porta intorno al pianeta',
        'A D e frecce, o trascina sulla vista, per virare e salire · W S motore · H guida dei tasti'
    ])
        assert.ok(part.includes(s), s);
    for (const r of STYLE)
        assert.ok(!sorgente('src/scene/cruise.js').includes(r) && !sorgente('src/craft/airone.js').includes(r));
});
