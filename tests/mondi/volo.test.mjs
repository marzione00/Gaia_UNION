import test from 'node:test';
import assert from 'node:assert/strict';
import {
    regionsOf,
    regionOf,
    globe,
    frameField,
    onPlane,
    offPlane,
    changePlane,
    regionDay,
    baseLight,
    cellMiddle,
    reachEdge,
    RADIUS,
    FACE_CELLS,
    BASE_CLEAR,
    BLEND
} from '../../src/worlds/globe.js';
import { surfaceField, ANGLE } from '../../src/worlds/field.js';
import { planetCards } from '../../src/worlds/genome.js';
import { LANDING_SITES } from '../../src/worlds/landing-sites.js';
import { planetSurface, regionSurface } from '../../src/worlds/surface.js';
import { prepareZone, landingSpot, landingDrop, DESCENT, landerState } from '../../src/worlds/lander.js';
import { sunAt } from '../../src/worlds/ecosystem.js';
import {
    newFlight,
    stepFlight,
    noseOf,
    flightMatrix,
    chaseView,
    heightOver,
    FLY,
    CLEAR,
    CEILING
} from '../../src/worlds/flight.js';
import { bendState, bendPoint, bendDirection, bendStrength, BEND_LOW, BEND_HIGH } from '../../src/scene/bend.js';
import { GroundClipmap, LEVELS, half } from '../../src/worlds/clipmap.js';
import { regionData, preparedRegion } from '../../src/worlds/zone-jobs.js';
import { EDGE, METRE, G0 } from '../../src/worlds/explorer.js';
import { cleanExplore } from '../../src/store.js';
import { requestLanding } from '../../src/app/flight/flight.js';
import { pilotAction } from '../../src/app/flight/pilot.js';
import { EXPLORER_KEYS, FLIGHT_KEYS } from '../../src/app/input/vehicle-keys.js';
import { sorgente } from '../aiuti/sorgenti.mjs';
const { world } = await import('../../scripts/documenti/prestazioni-mondi.mjs');
// The whole planet and the flight of the ship (1.96.0).
const STYLE = [
    /—/,
    /\bnon (solo|soltanto)\b/i,
    /\bnon\b[^.;:\n]{0,80}\bma\b/i,
    /\bnon\b[^.;\n]{0,70}:/i,
    /, e non /i,
    /, non /i
];

const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
    angle = (a, b) => Math.acos(Math.max(-1, Math.min(1, dot(a, b))));

test('volo: le regioni del pianeta coprono la sfera e lasciano intera la zona della base', () => {
    assert.equal(FACE_CELLS, 5);
    assert.ok(Math.abs(RADIUS - 1 / ANGLE) < 1e-9);
    // The planet in the scale of the scene: about 83 km round (2π/ANGLE units of METRE).
    const km = (2 * Math.PI * RADIUS) / METRE / 1000;
    assert.ok(km > 83 && km < 83.5, km);
    for (const i of [0, 7, 30, 99, 124]) {
        const R = regionsOf(i);
        assert.equal(R, regionsOf(i));
        assert.equal(R[0].id, 'base');
        assert.deepEqual(R[0].stored, LANDING_SITES[i]);
        assert.ok(R.length >= 140 && R.length <= 150, R.length);
        assert.equal(new Set(R.map(r => r.id)).size, R.length);
        for (const r of R.slice(1)) {
            assert.match(r.id, /^z\d{1,3}$/);
            assert.ok(Number(r.id.slice(1)) < 150);
            assert.ok(angle(r.dir, R[0].dir) >= BASE_CLEAR);
            assert.ok(r.safe > 0.1 && r.safe < 0.2, r.safe);
            assert.equal(regionOf(i, r.id), r);
        }
        // The zone of the base, corners included, lies in the part of its region where its own field holds alone.
        assert.ok(R[0].safe > Math.atan(EDGE * Math.SQRT2 * ANGLE), R[0].safe);
        // Every point of the sphere lies within the reach of the region that holds it, and within its square.
        const G = globe(i);
        for (let k = 0; k < 2000; k++) {
            const y = 1 - (2 * (k + 0.5)) / 2000,
                s = Math.sqrt(1 - y * y),
                a = k * Math.PI * (3 - Math.sqrt(5)),
                p = [Math.cos(a) * s, y, Math.sin(a) * s],
                o = G.owner(p),
                q = onPlane(o, p);
            assert.ok(angle(p, o.dir) <= o.reach + 1e-9, o.id);
            assert.ok(Math.abs(q[0]) <= reachEdge(o) && Math.abs(q[1]) <= reachEdge(o), o.id);
        }
        for (const r of R)
            assert.ok(r.reach < (r.id === 'base' ? 0.42 : 0.4) && reachEdge(r) > EDGE, r.id + ' ' + r.reach);
    }
    // The middles of the cells are spaced evenly in angle along the sides of a face.
    const a = cellMiddle(4, 0, 2),
        b = cellMiddle(4, 1, 2),
        c = cellMiddle(4, 2, 2);
    assert.ok(Math.abs(angle(a, b) - angle(b, c)) < 0.02, [angle(a, b), angle(b, c)]);
});

test('volo: il terreno dipende dal punto della sfera, la base resta quella di prima', () => {
    for (const i of [0, 7, 30]) {
        const F0 = surfaceField(planetCards()[i], LANDING_SITES[i]),
            FB = frameField(i, 'base');
        for (let k = 0; k < 200; k++) {
            const x = (k % 20) * 130 - 1250,
                z = Math.floor(k / 20) * 260 - 1250;
            assert.equal(FB.E(x, z), F0.E(x, z), x + ',' + z);
            assert.deepEqual(FB.colour(x, z, F0.E(x, z), 0.2, 0), F0.colour(x, z, F0.E(x, z), 0.2, 0));
        }
        const R = regionsOf(i),
            G = globe(i);
        let tested = 0;
        for (let k = 0; k < 160; k++) {
            const r1 = R[1 + ((k * 7) % (R.length - 1))],
                x = Math.sin(k * 3.1) * 2200,
                z = Math.cos(k * 1.7) * 2200,
                p = offPlane(r1, x, z),
                r2 = R.find(r => r !== r1 && angle(r.dir, p) < 0.45);
            if (!r2) continue;
            const q = onPlane(r2, p),
                F1 = frameField(i, r1.id),
                F2 = frameField(i, r2.id),
                e1 = F1.E(x, z),
                e2 = F2.E(q[0], q[1]);
            assert.ok(Math.abs(e1 - e2) < 1e-9, `${r1.id} ${r2.id} ${e1} ${e2}`);
            assert.ok(Math.abs(e1 - G.E(p)) < 1e-9);
            tested++;
            const c1 = F1.colour(x, z, e1, 0.3, 0),
                c2 = F2.colour(q[0], q[1], e1, 0.3, 0);
            c1.forEach((v, j) => assert.ok(Math.abs(v - c2[j]) < 1e-9));
        }
        assert.ok(tested > 100, tested);
        // Near the line between two regions the ground blends the two fields, each on its plane, with a weight that
        // goes from one to a half on the line and back, without a jump.
        const [A, B] = [R[1], R.slice(2).sort((u, v) => angle(u.dir, R[1].dir) - angle(v.dir, R[1].dir))[0]],
            m0 = [0, 1, 2].map(j => A.dir[j] + B.dir[j]),
            mid = m0.map(v => v / Math.hypot(...m0));
        let last = null;
        for (let t = -1; t <= 1.001; t += 0.05) {
            const m = [0, 1, 2].map(j => mid[j] + (B.dir[j] - A.dir[j]) * t * 0.03),
                l = Math.hypot(...m),
                u = m.map(v => v / l),
                P = G.pair(u),
                wa = P.a === A ? P.w : 1 - P.w;
            const ea = G.field(A).E(...onPlane(A, u)),
                eb = G.field(B).E(...onPlane(B, u));
            assert.ok(Math.abs(G.E(u) - (wa * ea + (1 - wa) * eb)) < 1e-9);
            if (last !== null) assert.ok(Math.abs(wa - last) < 0.05, wa + ' ' + last);
            last = wa;
        }
        assert.ok(BLEND >= 100 && BLEND <= 200);
    }
});

test("volo: un punto e una rotta passano da un piano all'altro, e il sole è uno solo", () => {
    const R = regionsOf(7),
        a = R[0],
        b = R.slice(1).sort((u, v) => angle(u.dir, a.dir) - angle(v.dir, a.dir))[0];
    const c = changePlane(a, b, 1800, 40, -300, 0.6),
        back = changePlane(b, a, c.x, c.y, c.z, c.h);
    assert.ok(
        Math.abs(back.x - 1800) < 1e-6 &&
            Math.abs(back.z + 300) < 1e-6 &&
            Math.abs(back.h - 0.6) < 1e-6 &&
            back.y === 40,
        JSON.stringify(back)
    );
    // The same point of the sphere.
    const p = offPlane(a, 1800, -300),
        q = offPlane(b, c.x, c.z);
    p.forEach((v, j) => assert.ok(Math.abs(v - q[j]) < 1e-12));
    const world = (v, f) => [0, 1, 2].map(k => v[0] * f.e1[k] + v[1] * f.dir[k] + v[2] * f.e2[k]);
    for (const i of [0, 7, 30, 99]) {
        const Rs = regionsOf(i),
            Db = regionDay(i, 'base');
        assert.deepEqual(Db, regionDay(i, 'base'));
        for (const r of [Rs[3], Rs[40], Rs[120]]) {
            const Dr = regionDay(i, r.id);
            assert.equal(typeof Dr.at, 'function');
            assert.ok(Dr.lat >= -Math.PI / 2 && Dr.lat <= Math.PI / 2);
            for (const t of [0, 77, 300, 555, 900]) {
                const wb = world(sunAt(Db, t).dir, Rs[0]),
                    wr = world(sunAt(Dr, t).dir, r);
                wb.forEach((v, j) => assert.ok(Math.abs(v - wr[j]) < 1e-9, `${i} ${r.id} ${t}`));
                const S = sunAt(Dr, t);
                assert.ok(S.fraction >= 0 && S.fraction < 1 && Math.abs(S.hour - S.fraction * Dr.hours) < 1e-9);
            }
            // The sun rises at a quarter of the day of the region, where the latitude lets it rise.
            if (Math.abs(Dr.lat) < 1.4) {
                const S = sunAt(Dr, (0.25 - Dr.start) * Dr.seconds);
                assert.ok(Math.abs(S.dir[1]) < 0.02, S.dir[1]);
            }
        }
        // The light of the surface of the base is the first sun of its day.
        const s = planetSurface(i);
        baseLight(planetCards()[i]).forEach((v, j) => assert.ok(Math.abs(v - s.light.direction[j]) < 1e-12));
    }
});

test('volo: una regione selvaggia ha i suoi luoghi, il suo seme e nessuna stazione', () => {
    const i = 7,
        R = regionsOf(i),
        id = R[20].id,
        s = prepareZone(regionSurface(i, id)),
        t = prepareZone(regionSurface(i, id)),
        base = prepareZone(planetSurface(i));
    assert.equal(s.key, 'planet-7:' + id);
    assert.equal(s.region, id);
    assert.equal(s.index, i);
    assert.deepEqual(s.stations, []);
    assert.deepEqual(s.places, []);
    assert.deepEqual(s.settlements, []);
    assert.equal(s.pad, null);
    assert.equal(s.edge, reachEdge(R[20]));
    assert.ok(s.edge > EDGE);
    assert.equal(base.edge, reachEdge(R[0]));
    assert.equal(s.seed, R[20].seed);
    assert.notEqual(s.seed, base.genome.terrain.seed);
    assert.ok(s.sites.length >= 10 && s.rares.length >= 1 && s.finds.length >= 10, [
        s.sites.length,
        s.rares.length,
        s.finds.length
    ]);
    // Deterministic, and different from the zone of the base and from another region.
    assert.deepEqual(
        s.sites.map(o => [o.kind, o.x, o.z]),
        t.sites.map(o => [o.kind, o.x, o.z])
    );
    assert.notDeepEqual(
        s.sites.map(o => [o.x, o.z]),
        base.sites.map(o => [o.x, o.z])
    );
    const u = prepareZone(regionSurface(i, R[60].id));
    assert.notDeepEqual(
        s.sites.map(o => [o.x, o.z]),
        u.sites.map(o => [o.x, o.z])
    );
    // Distances from the base on the sphere; the day of the region; the ground of the whole planet.
    const d = s.fromBase(0, 0);
    assert.ok(Math.abs(d - angle(R[20].dir, R[0].dir) / ANGLE) < 1e-6);
    assert.equal(s.dayModel.hours, regionDay(i, 'base').hours);
    assert.ok(
        Math.abs(
            s.heightAt(100, 200) -
                frameField(i, id).Y(100, 200) -
                (s.reliefAt ? s.reliefAt(100, 200, frameField(i, id).Y(100, 200)) : 0)
        ) < 1e-9
    );
    // Places whose distances come from the base: the site stories count them on the sphere.
    for (const o of s.sites) for (const line of o.story || []) for (const r of STYLE) assert.ok(!r.test(line), line);
    // The ship can land in the region.
    const P = landingSpot(s, 0, 0, 0, 250);
    assert.ok(P && P.ok, 'atterraggio');
});

test('volo: il modello di volo, semplice e dichiarato', () => {
    const flat = { ground: () => 0, sea: null, gravity: 1 },
        F = newFlight(0, 100, 0, 0);
    for (let k = 0; k < 600; k++) stepFlight(F, { throttle: 1 }, 1 / 60, flat);
    assert.ok(Math.abs(F.speed - FLY.top) < 1, F.speed);
    assert.ok(F.z > 500 && Math.abs(F.x) < 1e-9, F.z);
    for (let k = 0; k < 600; k++) stepFlight(F, { throttle: 1, boost: true }, 1 / 60, flat);
    assert.ok(F.speed > FLY.top * 1.5 && F.boost, F.speed);
    for (let k = 0; k < 600; k++) stepFlight(F, { throttle: 1, brake: true }, 1 / 60, flat);
    assert.ok(F.speed < FLY.slow && !F.boost, F.speed);
    // Hovering, the climb moves the ship straight up at the speed of the hover.
    const y0 = F.y;
    for (let k = 0; k < 120; k++) stepFlight(F, { throttle: 0, climb: 1 }, 1 / 60, flat);
    assert.ok(F.y - y0 > FLY.hover * METRE * 0.6, F.y - y0);
    // A turn to the left raises the heading, the ship banks into the turn; to the right the bank changes side.
    const L = newFlight(0, 100, 0, 0);
    L.speed = 150;
    for (let k = 0; k < 60; k++) stepFlight(L, { throttle: 0.7, turn: 1 }, 1 / 60, flat);
    assert.ok(L.h > 0.5 && L.roll < -0.3, L.h + ' ' + L.roll);
    const Rt = newFlight(0, 100, 0, 0);
    Rt.speed = 150;
    for (let k = 0; k < 60; k++) stepFlight(Rt, { throttle: 0.7, turn: -1 }, 1 / 60, flat);
    assert.ok(Rt.h < -0.5 && Rt.roll > 0.3);
    // The nose comes back level without input; climbing costs speed in proportion to the gravity.
    const C = newFlight(0, 100, 0, 0);
    C.speed = 150;
    C.pitch = 0.5;
    for (let k = 0; k < 300; k++) stepFlight(C, { throttle: 0.68 }, 1 / 60, flat);
    assert.ok(Math.abs(C.pitch) < 0.05, C.pitch);
    const lose = g => {
        const Q = newFlight(0, 100, 0, 0);
        Q.speed = 200;
        Q.throttle = 0.9;
        for (let k = 0; k < 60; k++) stepFlight(Q, { throttle: 0.9, climb: 1 }, 1 / 60, { ...flat, gravity: g });
        return Q.speed;
    };
    assert.ok(lose(2) < lose(0.3), [lose(2), lose(0.3)]);
    // The ground: the ship stays CLEAR over it and slides along it; the warning sees the slope ahead.
    const hill = { ground: (x, z) => (z > 200 ? z - 200 : 0), sea: null, gravity: 1 },
        H = newFlight(0, 20, 0, 0);
    H.speed = 200;
    let scraped = false,
        warned = false;
    for (let k = 0; k < 300; k++) {
        const ev = stepFlight(H, { throttle: 1 }, 1 / 60, hill);
        scraped ||= ev.includes('terreno');
        warned ||= H.warn;
        assert.ok(H.y >= hill.ground(H.x, H.z) + CLEAR - 1e-9);
    }
    assert.ok(scraped && warned);
    // The sea counts as ground; the ceiling stops the climb.
    const S = newFlight(0, 5, 0, 0);
    stepFlight(S, { climb: -1 }, 1 / 60, { ground: () => -50, sea: 0, gravity: 1 });
    assert.ok(S.y >= CLEAR);
    const T = newFlight(0, CEILING - 1, 0, 0);
    T.speed = 200;
    T.pitch = 1;
    const ev = stepFlight(T, { throttle: 1, climb: 1 }, 1, flat);
    assert.ok(ev.includes('tetto') && T.y === CEILING);
    assert.ok(Math.abs(heightOver(newFlight(0, 63, 0, 0), flat) - 100) < 0.3);
    // The bow, the matrix of the hull and the camera behind it.
    const N = newFlight(1, 2, 3, 0.7);
    N.pitch = 0.2;
    N.roll = 0.3;
    const n = noseOf(N),
        M = flightMatrix(N);
    [8, 9, 10].forEach((k, j) => assert.ok(Math.abs(M[k] - n[j]) < 1e-6));
    const det =
        M[0] * (M[5] * M[10] - M[6] * M[9]) - M[4] * (M[1] * M[10] - M[2] * M[9]) + M[8] * (M[1] * M[6] - M[2] * M[5]);
    assert.ok(Math.abs(det - 1) < 1e-5);
    const V = chaseView(N);
    assert.ok(
        dot(
            V.eye.map((v, i) => v - [1, 2, 3][i]),
            n
        ) < 0 && V.up[1] > 0.9
    );
    // A landing from the flight brakes with the deceleration of the descent of 1.75.0.
    const D = landingDrop(200),
        H0 = DESCENT.metres * METRE;
    assert.ok(Math.abs((2 * D.H) / D.T ** 2 - (2 * H0) / DESCENT.seconds ** 2) < 1e-9 && D.H === 200);
    assert.equal(landingDrop(10).H, 60);
    assert.equal(landingDrop(1e5).H, H0);
    const st = landerState({ phase: 'descent', t0: 0, dropH: D.H, dropT: D.T }, 0, 1);
    assert.ok(Math.abs(st.height - D.H) < 1e-9);
    const end = landerState({ phase: 'descent', t0: 0, dropH: D.H, dropT: D.T }, D.T * 1000, 1);
    assert.equal(end.height, 0);
    assert.ok(FLY.top === 220 && FLY.boost === 420 && G0 > 9.8);
});

test('volo: la rotondità del pianeta nella vista della nave', () => {
    assert.equal(bendStrength(0), 0);
    assert.equal(bendStrength(BEND_LOW), 0);
    assert.equal(bendStrength(BEND_HIGH), 1);
    assert.ok(bendStrength(500) > 0 && bendStrength(500) < 1);
    assert.equal(bendState([0, 1, 0], 0), null);
    assert.equal(bendPoint(null, [1, 2, 3])[2], 3);
    const B = bendState([1500, 300, -800], 1),
        n = [1500, RADIUS, -800].map(v => v / Math.hypot(1500, RADIUS, -800));
    const up = bendDirection(B, n);
    assert.ok(Math.abs(up[0]) < 1e-9 && Math.abs(up[1] - 1) < 1e-9 && Math.abs(up[2]) < 1e-9);
    const foot = bendPoint(B, [1500, 0, -800]);
    foot.forEach(v => assert.ok(Math.abs(v) < 1e-2, v));
    const eye = bendPoint(B, [1500, 300, -800]);
    assert.ok(Math.abs(eye[1] - 300) < 1e-2 && Math.hypot(eye[0], eye[2]) < 1e-2);
    // A point on the ground far away falls below the horizon of the eye by the sagitta of the sphere.
    const far = bendPoint(B, [1500 + 3000, 0, -800]),
        d = Math.hypot(far[0], far[2]);
    assert.ok(far[1] < ((-d * d) / (2 * RADIUS)) * 0.8, far);
    // The shader holds the same function.
    const sh = sorgente('src/scene/shaders.js');
    for (const t of [
        'uniform vec4 uBend;uniform vec3 uBendC;uniform mat3 uBendQ;',
        'normalize(vec3(p.x,uBend.x,p.z))',
        'gl_Position=uVP*vec4(bend(p.xyz),1.);',
        'smoothstep(uHaze.x,uHaze.y,distanceToEye)'
    ])
        assert.ok(sh.includes(t), t);
    const r = sorgente('src/renderer.js');
    for (const t of ["g.uniform4fv(this.uniform(p,'uBend'),B?[B.r,B.k,0,0]:[0,0,0,0])", 'bend = true }'])
        assert.ok(r.includes(t), t);
});

test('volo: le griglie del terreno arrivano a 8 km e si alleggeriscono in quota', () => {
    assert.equal(LEVELS, 8);
    assert.equal(half(LEVELS - 1), 8192);
    const s = regionSurface(7, regionsOf(7)[9].id),
        G = new GroundClipmap(s);
    G.full = true;
    G.update(0, 0);
    assert.deepEqual(G.drawn(), [0, 1, 2, 3, 4, 5, 6, 7]);
    assert.ok(G.levels.every(L => L.full));
    // Higher: a coarser finest grid becomes the finest at once, with no hole.
    const ch = G.setFinest(3);
    assert.deepEqual(ch, [3]);
    assert.equal(G.finest, 3);
    assert.deepEqual(G.drawn(), [3, 4, 5, 6, 7]);
    assert.equal(G.levels[3].mesh.i.length, 128 * 128 * 6);
    // Lower: the finer grid is prepared first (fill), then drawn.
    G.setFinest(2);
    assert.equal(G.finest, 3);
    G.update(40, 0);
    assert.ok(G.pending.has(2));
    while (G.pending.size) G.fill(Infinity);
    assert.equal(G.finest, 2);
    assert.deepEqual(G.drawn(), [2, 3, 4, 5, 6, 7]);
    assert.ok(G.levels[3].mesh.i.length < 128 * 128 * 6);
    // A state moved from the worker keeps the finest grid and the full levels.
    const H = new GroundClipmap(s);
    H.adopt(G.state());
    assert.equal(H.finest, 2);
    assert.equal(H.full, true);
    assert.deepEqual(H.drawn(), G.drawn());
    // The worker prepares a region round a point, from a finest grid out.
    const d = regionData({ index: 7, id: regionsOf(7)[9].id, focus: [300, -200], finest: 2 });
    assert.ok(d.zone.sites.length > 0);
    assert.equal(d.ground.finest, 2);
    assert.deepEqual(
        d.ground.levels.filter(l => l.v).map(l => l.k),
        [2, 3, 4, 5, 6, 7]
    );
    assert.equal(preparedRegion(7, 'base'), preparedRegion(7, null));
});

test("volo: il mondo apre una regione selvaggia, la popola all'atterraggio e torna alla base", () => {
    const { R, w } = world('high'),
        i = 7,
        id = regionsOf(i)[12].id;
    w.activatePlanet(i);
    w.fillGround(Infinity);
    assert.ok(w.groups.length > 0 && w.surface.key === 'planet-7');
    const lifeMesh = R.meshes.get('life-mesh-0-0');
    assert.equal(w.prepareRegion(i, id, [0, 0], 2), true);
    assert.equal(w.prepared.key, 'planet-7:' + id);
    w.activatePlanet(i, id);
    assert.equal(w.surface.key, 'planet-7:' + id);
    assert.equal(w.surface.region, id);
    assert.equal(w.ground.finest, 2);
    assert.ok(w.ground.drawn().length >= 5);
    assert.deepEqual(w.groups, []);
    assert.equal(w.eco, null);
    assert.ok(w.features.length >= 20);
    assert.equal(w.day, w.surface.dayModel);
    const env = w.explorerEnv();
    assert.equal(env.edge, w.surface.edge);
    assert.ok(env.edge > EDGE);
    w.populateRegion();
    assert.ok(w.groups.length > 0 && w.population.length > 0 && w.eco);
    assert.equal(w.populated, w.surface.key);
    assert.equal(R.meshes.get('life-mesh-0-0'), lifeMesh);
    // Back to the base: its ground comes prepared round the ship, its life is placed again.
    assert.equal(w.prepareRegion(i, 'base', [900, -400], 1), true);
    w.activatePlanet(i, 'base');
    assert.equal(w.surface.key, 'planet-7');
    assert.equal(w.ground.finest, 1);
    assert.ok(w.groups.length > 0);
    // In flight the camera bends with the height of the eye, and the labels follow the bent drawing.
    const s = {
        scene: 'surface',
        selected: i,
        region: 'base',
        time: 30,
        yaw: 0,
        pitch: 0.45,
        distance: 22,
        paused: false,
        lastFrameMs: 16,
        explore: true,
        exploreFocus: [0, 0],
        exploreBlend: 1,
        flight: { focus: [0, 0], over: 600 },
        landerView: { key: 'pilota', eye: [0, 700, -70], target: [0, 690, 90], up: [0, 1, 0], fov: 0.86 }
    };
    w.camera('surface', s);
    assert.ok(w.bend && w.bend.k > 0.3, w.bend?.k);
    assert.ok(Math.abs(w.eyeR[1] - 700 + 0) < 200);
    const p = [300, 0, 900],
        a = w.proj(p);
    assert.ok(Number.isFinite(a[0]) && Number.isFinite(a[1]));
    delete s.flight;
    w.camera('surface', { ...s, landerView: { ...s.landerView, key: 'volo' } });
    assert.equal(w.bend, null);
});

test('volo: diario delle regioni, pulsanti e testi', () => {
    const c = cleanExplore({
        7: {
            s: [],
            l: [],
            z: {
                z12: { r: ['r1', 'r30'], n: ['n2'], f: ['f5'], k: ['r1', 'f5', 'x'] },
                z200: { r: ['r1'] },
                base: { r: ['r1'] },
                z3: { r: [] }
            }
        }
    });
    assert.deepEqual(c['7'].z, { z12: { r: ['r1'], n: ['n2'], f: ['f5'], k: ['r1', 'f5'] } });
    assert.equal(cleanExplore({ 7: { s: [], l: [], z: { z3: {} } } })['7'], undefined);
    assert.ok(FLIGHT_KEYS.l === requestLanding && EXPLORER_KEYS.v === pilotAction);
    const app = sorgente('src/app');
    for (const t of [
        'function startFlight(',
        'function flightTick(',
        'function regionTick(',
        'function switchRegion(',
        'function requestLanding(',
        'function leaveFlight(',
        'function leaveForOrbit(',
        'function flyFromOrbit(',
        'function pilotAction(',
        'function pilotHUD(',
        'function zoneStore(',
        "ui.button('fly'",
        "'explore-fly', 'PILOT'",
        "B('fly-land', 'LAND'",
        "B('fly-orbit', 'ORBIT'",
        "if (L.phase === 'pilot') { flightTick(L, s); return; }",
        'world.populateRegion()'
    ])
        assert.ok(app.includes(t), t);
    const texts = [
        'Trascina sulla vista per virare e salire; Esc o il pulsante in alto a sinistra riportano in orbita.',
        'Nessun punto adatto entro 400 m: acqua, pendii troppo ripidi o costruzioni. Vola oltre e riprova.',
        'La nave sale verso l’orbita con l’afterburner.',
        'Preparo la zona di atterraggio sotto la nave.',
        'Preparo il terreno della regione successiva.',
        'La nave riporta l’esploratore alla base.',
        'Confine della regione: per andare oltre torna alla nave e vola.',
        'Terreno davanti: tira su il muso o rallenta.',
        'Quota massima vicina: per salire oltre usa ORBIT.',
        'Di ritorno alla nave: premi di nuovo PILOT per decollare.',
        'La nave sfiora il terreno: tira su il muso.'
    ];
    for (const t of texts) {
        assert.ok(app.includes(t), t);
        for (const r of STYLE) assert.ok(!r.test(t), t);
    }
});
