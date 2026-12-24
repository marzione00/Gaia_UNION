import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
    airDensity,
    flightModel,
    aeroShare,
    entryPath,
    plasmaOf,
    newFlight,
    stepFlight,
    FLY,
    CEILING,
    SPACE,
    RHO_EARTH,
    Q_REF,
    THRUST,
    RCS
} from '../../src/worlds/flight.js';
import { planetPhysics } from '../../src/worlds/planet-physics.js';
import { planetCards } from '../../src/worlds/genome.js';
import { METRE } from '../../src/worlds/explorer.js';
import { rondineModel } from '../../src/craft/rondine.js';
import { landerMeshes } from '../../src/worlds/lander.js';
import { sorgente } from '../aiuti/sorgenti.mjs';
// From the orbit to the ground without a cut, and the flight by the gravity and the air of the planet (1.98.0).
const STYLE = [
    /—/,
    /\bnon (solo|soltanto)\b/i,
    /\bnon\b[^.;:\n]{0,80}\bma\b/i,
    /\bnon\b[^.;\n]{0,70}:/i,
    /, e non /i,
    /, non /i
];
const read = p => fs.readFileSync(new URL('../../' + p, import.meta.url), 'utf8');
const flat = { ground: () => 0, sea: null, gravity: 1 };

test('orbita: densità dell’aria e modello di volo di ogni pianeta', () => {
    // ρ = P·M/(R·T): the air of the Earth at sea level (1 atm, 15 °C, nitrogen for the rest) is about 1,2 kg/m³.
    const earth = airDensity(1.01325, 288.15, 0.0004);
    assert.ok(earth > 1.15 && earth < 1.25, earth);
    assert.equal(airDensity(0, 300), 0);
    assert.equal(airDensity(1, 0), 0);
    assert.ok(airDensity(1, 300, 1) > airDensity(1, 300, 0), 'il CO₂ pesa più dell’azoto');
    assert.ok(
        Math.abs(airDensity(2, 300) - 2 * airDensity(1, 300)) < 1e-12 &&
            Math.abs(airDensity(1, 600) - airDensity(1, 300) / 2) < 1e-12
    );
    // The model of an Earth-like planet is the flight of 1.96.0.
    const E = flightModel(1, RHO_EARTH);
    assert.equal(E.top, FLY.top);
    assert.equal(E.hover, FLY.hover);
    assert.equal(E.margin, THRUST - 1);
    assert.ok(Math.abs(E.boost - FLY.top * 1.9) < 1e-9);
    // Denser air, lower top speed, as ρ^(−1/3) between 150 and 420 m/s; without air 420 m/s.
    assert.ok(Math.abs(flightModel(1, RHO_EARTH * 2).top - FLY.top / Math.cbrt(2)) < 1e-9);
    assert.equal(flightModel(1, 0).top, 420);
    assert.equal(flightModel(1, 1e3).top, 150);
    let last = Infinity;
    for (const r of [0.01, 0.1, 0.5, 1, 2, 5, 20]) {
        const t = flightModel(1, r).top;
        assert.ok(t <= last && t >= 150 && t <= 420);
        last = t;
    }
    // The hover climbs with the margin of the thrust over the weight.
    assert.ok(
        flightModel(2, 1).hover === 6 &&
            Math.abs(flightModel(0.8, 1).hover - FLY.hover * 1.5) < 1e-9 &&
            flightModel(0.2, 1).hover === 40
    );
    // The dynamic pressure: full controls in the air of the Earth at 120 m/s, a quarter at 60 m/s, none without air.
    assert.ok(
        Math.abs(aeroShare(RHO_EARTH, 120) - 1) < 1e-12 &&
            Math.abs(aeroShare(RHO_EARTH, 60) - 0.25) < 1e-12 &&
            aeroShare(0, 500) === 0
    );
    assert.ok(Math.abs(Q_REF - 8820) < 1);
    // The 125 planets: 22 without air (exosphere), the others with air from 0,01 to about 43 kg/m³.
    const P = planetPhysics(),
        G = planetCards();
    let airless = 0,
        lo = Infinity,
        hi = 0;
    P.forEach((p, i) => {
        const rho = p.exosphere ? 0 : airDensity(p.pressure, p.ts, p.co2Share),
            M = flightModel(G[i].gravity, rho);
        if (!rho) airless++;
        else {
            lo = Math.min(lo, rho);
            hi = Math.max(hi, rho);
        }
        assert.ok(M.top >= 150 && M.top <= 420 && M.boost <= 700 && M.hover >= 6 && M.hover <= 40, i);
    });
    assert.equal(airless, P.filter(p => p.exosphere).length);
    assert.ok(lo > 0.005 && lo < 0.05 && hi > 30 && hi < 50, [lo, hi]);
});

test('orbita: virate con l’aria e con i soli propulsori, salita fino al limite dello spazio', () => {
    const run = (rho, v) => {
        const F = newFlight(0, 500, 0, 0);
        F.speed = v;
        F.throttle = v / 420;
        const env = { ...flat, model: flightModel(1, rho) };
        for (let k = 0; k < 60; k++) stepFlight(F, { turn: 1, throttle: F.throttle }, 1 / 30, env);
        return F;
    };
    // In the air of the Earth at 200 m/s the ship turns at the full rate and banks; without air it turns at RCS of it, flat.
    const A = run(RHO_EARTH, 200),
        V = run(0, 200);
    assert.ok(Math.abs(A.yawRate - FLY.yaw) < 0.02 && Math.abs(V.yawRate - FLY.yaw * RCS) < 0.02, [
        A.yawRate,
        V.yawRate
    ]);
    assert.ok(A.roll < -0.5 && Math.abs(V.roll) < 1e-9, [A.roll, V.roll]);
    assert.equal(V.aero, 0);
    assert.equal(A.aero, 1);
    // Without a ceiling of its own the flight stops at CEILING; leaving, it climbs to the edge of space.
    const up = ceiling => {
        const F = newFlight(0, CEILING - 10, 0, 0);
        F.speed = 300;
        F.pitch = 1;
        const env = { ...flat, model: flightModel(1, 0), ceiling };
        for (let k = 0; k < 200; k++) stepFlight(F, { climb: 1, boost: true }, 1 / 30, env);
        return F.y;
    };
    assert.equal(up(undefined), CEILING);
    assert.ok(up(SPACE) > CEILING + 200);
    assert.ok(SPACE / METRE > 8800 && SPACE / METRE < 9000);
});

test('orbita: la discesa dallo spazio, il plasma e il punto del muso', () => {
    // A Hermite curve: it starts and ends where asked, with the velocities asked.
    const from = [0, SPACE - 50, -5000],
        to = [0, 700, 0],
        v0 = [0, Math.sin(-0.35), Math.cos(-0.35)].map(v => v * 1100 * METRE),
        v1 = [0, 0, 160 * METRE],
        P = entryPath(from, to, v0, v1, 15);
    const near = (a, b, e = 1e-6) => a.every((x, i) => Math.abs(x - b[i]) < e);
    assert.ok(near(P.at(0), from) && near(P.at(1), to) && near(P.velocity(0), v0) && near(P.velocity(1), v1));
    assert.ok(near(P.at(2), to), 'oltre la fine resta al punto d’arrivo');
    // Along the way of the game it stays over the point of arrival, never passes it, and brakes towards the end.
    let last = Infinity;
    for (let u = 0; u <= 1.0001; u += 0.02) {
        const p = P.at(u),
            v = Math.hypot(...P.velocity(u)) / METRE;
        assert.ok(p[1] >= to[1] - 1e-6 && p[2] <= to[2] + 1e-6, u);
        if (u > 0.3) {
            assert.ok(v <= last + 1e-6, u);
            last = v;
        }
    }
    // The air glows in front of the nose only with air and beyond 250 m/s.
    assert.equal(plasmaOf(0, 1500), 0);
    assert.equal(plasmaOf(RHO_EARTH, 250), 0);
    assert.equal(plasmaOf(RHO_EARTH, 750), 1);
    assert.ok(plasmaOf(0.07, 880) > 0 && plasmaOf(0.07, 880) < 0.1);
    // The nose of the Rondine, at the bow, carried into the frame of the lander like the nozzles.
    const R = rondineModel(0),
        L = landerMeshes();
    assert.ok(R.nose[2] > 15.7 && R.nose[0] === 0);
    assert.ok(L.nose[2] > L.nozzles[0][2] + 30 && L.nose[1] > 3, L.nose);
});

test('orbita: passaggi senza stacchi fra orbita e superficie, e testi', () => {
    const app = sorgente('src/app'),
        r = sorgente('src/renderer.js'),
        w = sorgente('src/scene/world.js');
    // The renderer keeps the image of the last frame and draws it over the next ones (mode 4 of the interface).
    assert.ok(
        r.includes('    snapshot() {') &&
            r.includes('g.blitFramebuffer(0, 0, w, h, 0, 0, w, h, g.COLOR_BUFFER_BIT, g.NEAREST)') &&
            r.includes('drawSnapshot(alpha)') &&
            r.includes('if(vMode>3.5){outColor=vec4(tex.rgb*vCol.rgb,vCol.a);}')
    );
    for (const s of [
        'function crossfade(ms = DISSOLVE_MS)',
        'if (state.orbitAsk) toOrbit(now);',
        'function flyFromOrbit() { descend(true); }',
        'FL.entry = { path: entryPath(',
        'if (FL.leaving) Object.assign(env, { ceiling: SPACE',
        'renderer.drawSnapshot(',
        'const ENTRY = Object.freeze({ seconds: 15, back: 5000, speed: 1100, end: 160, pitch: -.35 });'
    ])
        assert.ok(app.includes(s), s);
    assert.ok(w.includes('if(P.flight&&P.plasma>.02)'));
    // The texts of the flight by the planet, in the house style.
    const texts = [...app.matchAll(/`([^`]*(?:Rientro|Senz’aria|Aria di|propulsori|autopilota)[^`]*)`/g)].map(
        m => m[1]
    );
    assert.ok(texts.length >= 4, texts.length);
    for (const t of texts) for (const s of STYLE) assert.ok(!s.test(t), t);
    for (const s of STYLE) assert.ok(!s.test(read('CHANGELOG.md').split('\n# ')[0]), s);
});
