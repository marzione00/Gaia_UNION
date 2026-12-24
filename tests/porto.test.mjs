import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { portBody, portRing, PORT_LIGHTS, BERTHS, ARMS, PIER_TIP, along } from '../src/craft/porto.js';
import {
    PORT,
    PORT_NAMES,
    BERTH_KINDS,
    TRAFFIC,
    SHUTTLE,
    portsOf,
    portPose,
    portPoint,
    portDirection,
    portMatrix,
    berthSite,
    approachPoint,
    portTraffic,
    portLights,
    shuttleFlight,
    portName
} from '../src/scene/porto.js';
import {
    CRUISER,
    DOCK,
    CRUISE,
    newCruise,
    canDock,
    startDock,
    stepDock,
    undock,
    dockFrame,
    forwardOf,
    bayPoint
} from '../src/scene/cruise.js';
import { systemArchitecture, bodyAtTime, SYSTEM_COUNT, UNIT_COUNT } from '../src/scene/systems.js';
import { displayRadius } from '../src/scene/world/constants.js';
import { placeStations } from '../src/craft/placement.js';
import {
    systemCraft,
    systemExtras,
    systemShipExtras,
    systemDefence,
    systemDefenceShips
} from '../src/craft/catalog.js';
import { SERVICE_KINDS } from '../src/craft/servizio.js';
import { cleanState, fresh } from '../src/store.js';
import { milestones } from '../src/navigation/taccuino.js';
import { sorgente } from './aiuti/sorgenti.mjs';
// The polar ports of the planets, the dock of the cruiser at their pier and the shuttle (1.102.0).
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
    dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const placements = id => {
    const s = systemArchitecture(id);
    return placeStations(
        s,
        [
            ...systemCraft(id),
            ...systemExtras(id),
            ...systemShipExtras(id),
            ...systemDefence(id),
            ...systemDefenceShips(id)
        ],
        displayRadius
    );
};
const stationAt = (p, t, hostAt) => {
    const a = p.phase + t * p.speed,
        x = Math.cos(a) * p.distance,
        z = Math.sin(a) * p.distance,
        h = hostAt(p.host),
        zz = z * Math.cos(p.inclination);
    return [
        h[0] + x * Math.cos(p.node) - zz * Math.sin(p.node),
        h[1] + z * Math.sin(p.inclination),
        h[2] + x * Math.sin(p.node) + zz * Math.cos(p.node)
    ];
};
const ALL = Array.from({ length: SYSTEM_COUNT }, (_, id) => ({
    id,
    system: systemArchitecture(id),
    P: placements(id)
})).map(o => ({ ...o, ports: portsOf(o.system, o.P, displayRadius) }));

test('porto: il modello a facce piane, l’anello che gira, le luci e gli ormeggi', () => {
    for (const make of [portBody, portRing])
        for (const l of [0, 1]) {
            const m = make(l),
                v = m.v,
                I = m.i;
            assert.equal(m.stride, 16);
            assert.ok(v.every(Number.isFinite) && I.length > 300 && I.every(k => k < v.length / 16));
            for (let t = 0; t < I.length; t += 3) {
                const [a, b, c] = [I[t], I[t + 1], I[t + 2]].map(x => x * 16);
                for (const q of [b, c]) for (let k = 3; k < 6; k++) assert.ok(Math.abs(v[a + k] - v[q + k]) < 1e-6);
            }
            for (let k = 0; k < v.length; k += 16)
                assert.ok(Math.hypot(v[k], v[k + 2]) <= PIER_TIP + 0.01 && v[k + 1] > -0.6 && v[k + 1] < 0.7);
        }
    assert.ok(portBody(1).i.length < portBody(0).i.length && portRing(1).i.length < portRing(0).i.length);
    // Many lights, of every kind; ten berths, two on each of five arms, away from the pier of the cruiser.
    const kinds = new Set(PORT_LIGHTS.map(L => L.kind));
    assert.deepEqual([...kinds].sort(), ['approach', 'beacon', 'flood', 'hub', 'nav', 'strobe']);
    assert.ok(PORT_LIGHTS.length >= 40);
    assert.equal(BERTHS.length, 10);
    assert.equal(ARMS.length, 5);
    for (const B of BERTHS) {
        assert.ok(Math.abs(Math.atan2(Math.sin(B.a), Math.cos(B.a))) >= Math.PI / 3 - 1e-9);
        assert.ok(Math.hypot(B.position[0], B.position[2]) > 0.7);
    }
    assert.equal(BERTH_KINDS.length, 10);
    assert.ok(BERTH_KINDS.every(k => SERVICE_KINDS.includes(k)));
    assert.ok(BERTH_KINDS.filter(k => k === 'navetta').length >= 3);
});

test('porto: uno sopra ogni pianeta con unità, sopra le stazioni del suo pianeta, e quasi sempre lontano da tutto il resto', () => {
    const n = ALL.reduce((a, o) => a + o.ports.length, 0);
    assert.equal(n, UNIT_COUNT);
    const indices = new Set(ALL.flatMap(o => o.ports.map(p => p.index)));
    assert.equal(indices.size, UNIT_COUNT);
    for (const { id, system, P, ports } of ALL) {
        assert.equal(new Set(ports.map(p => p.name)).size, ports.length, String(id));
        for (const port of ports) {
            const body = system.bodies.find(b => b.slot === port.slot);
            assert.ok(
                body.explorable && port.name === portName(port.index) && PORT_NAMES.some(x => port.name.endsWith(x))
            );
            assert.ok(port.height >= PORT.height && port.height >= displayRadius(body) + PORT.overPlanet);
            // The stations of its own planet always pass below it.
            for (let t = 0; t < 600; t += 7.5) {
                const hostAt = slot =>
                        bodyAtTime(
                            system.bodies.find(b => b.slot === slot),
                            t
                        ).position,
                    pose = portPose(port, hostAt(port.slot), t);
                for (const p of P) {
                    if (p.kind !== 'orbit' || p.host !== port.slot) continue;
                    const q = stationAt(p, t, hostAt);
                    assert.ok(q[1] + p.size < pose.position[1] - 0.58 * PORT.size, `${id}/${port.slot} ${t}`);
                }
            }
        }
    }
    // Over a long time, anything else (a planet or a station of a neighbouring orbit) crosses the volume of a port in
    // less than a thousandth of the moments.
    let samples = 0,
        crossed = 0;
    for (const { system, P, ports } of ALL)
        for (const port of ports)
            for (let t = 0; t < 10000; t += 20) {
                samples++;
                const hostAt = slot =>
                        bodyAtTime(
                            system.bodies.find(b => b.slot === slot),
                            t
                        ).position,
                    pose = portPose(port, hostAt(port.slot), t),
                    lo = pose.position[1] - 0.58 * PORT.size,
                    hi = pose.position[1] + 0.7 * PORT.size,
                    near = (q, r) =>
                        Math.hypot(q[0] - pose.position[0], q[2] - pose.position[2]) < PORT.size + r &&
                        q[1] + r > lo &&
                        q[1] - r < hi;
                if (
                    P.some(p => p.kind === 'orbit' && near(stationAt(p, t, hostAt), p.size)) ||
                    system.bodies.some(b => b.slot !== port.slot && near(bodyAtTime(b, t).position, displayRadius(b)))
                )
                    crossed++;
            }
    assert.ok(crossed / samples < 0.001, String(crossed / samples));
});

test('porto: posa, punti e matrice del modello concordano', () => {
    const port = ALL[3].ports[0],
        P = portPose(port, [4, 0.2, -3], 50),
        M = portMatrix(P);
    assert.ok(
        Math.abs(P.position[1] - 0.2 - port.height) < 1e-12 && Math.abs(P.yaw - port.phase - 50 * PORT.turn) < 1e-12
    );
    for (const q of [
        [0, 0, PIER_TIP],
        [0.3, -0.2, 0.1],
        [-0.5, 0.4, -0.6]
    ]) {
        const w = portPoint(P, q),
            m = [0, 1, 2].map(i => M[i] * q[0] + M[4 + i] * q[1] + M[8 + i] * q[2] + M[12 + i]);
        assert.ok(dist(w, m) < 1e-6);
    }
    const d = portDirection(P, [0, 0, 1]);
    assert.ok(Math.abs(d[0] - Math.sin(P.yaw)) < 1e-12 && Math.abs(d[2] - Math.cos(P.yaw)) < 1e-12);
    // The ring turns more than the port.
    const R = portMatrix(P, P.ring);
    assert.ok(Math.abs(Math.atan2(R[8], R[0]) - Math.atan2(Math.sin(P.yaw + P.ring), Math.cos(P.yaw + P.ring))) < 1e-6);
});

test('porto: l’Airone attracca in testa al molo, dal davanti, e riparte libero fuori dallo scudo', () => {
    const port = ALL[5].ports[1],
        at = t => portPose(port, [6 + 0.02 * t, 0, 2 - 0.01 * t], t),
        site0 = berthSite(at(0)),
        F = dockFrame(site0, 0);
    // The axis of the dock is the pier, out from the port.
    const out = [site0.position[0] - at(0).position[0], 0, site0.position[2] - at(0).position[2]];
    assert.ok(dot(F.ax, out) / Math.hypot(...out) > 1 - 1e-9);
    const ap = approachPoint(at(0));
    assert.ok(dist(ap, at(0).position) > PORT.body * CRUISE.clear + CRUISER);
    // In front of the pier it can dock; behind the port, or beside it at the height of the arms, it cannot.
    const front = newCruise(ap, 0);
    front.speed = 0.1;
    assert.ok(canDock(front, site0));
    const back = newCruise(
        at(0).position.map((v, i) => v - F.ax[i] * 2),
        0
    );
    back.speed = 0.1;
    assert.ok(!canDock(back, site0));
    const far = newCruise(
        at(0).position.map((v, i) => v + F.ax[i] * 4),
        0
    );
    far.speed = 0.1;
    assert.ok(!canDock(far, site0));
    for (const start of [
        ap,
        ap.map((v, i) => v + F.t[i] * 1.4 + (i === 1 ? 0.9 : 0)),
        ap.map((v, i) => v - F.t[i] * 1.1 - (i === 1 ? 0.7 : 0))
    ]) {
        const C = newCruise(start, 1.3);
        C.speed = 0.1;
        assert.ok(canDock(C, site0));
        const D = startDock(C, site0);
        assert.equal(D.phi, 0);
        let t = 0,
            min = Infinity,
            last = 0;
        for (; t < 30 && D.phase !== 'attraccato'; t += 1 / 60) {
            const P = at(t),
                s = berthSite(P);
            stepDock(D, C, 1 / 60, s);
            last = t;
            const loc = C.p.map((v, i) => v - P.position[i]);
            min = Math.min(min, Math.hypot(...loc));
        }
        assert.equal(D.phase, 'attraccato');
        t = last;
        // Docked across the tip of the pier, level, along its cross cradle, outside the ring of the port.
        const P = at(t),
            s = berthSite(P),
            G = dockFrame(s, 0);
        assert.ok(Math.abs(dot(forwardOf(C), G.t)) > 1 - 1e-9 && C.pitch === 0);
        assert.ok(
            Math.abs(dist(C.p, s.position) - (PORT.berth + DOCK.gap)) < 1e-9 && min > PORT.body * 1.2,
            String(min)
        );
        undock(D);
        for (let k = 0; k < 60 * 5 && D.phase !== 'libero'; k++) stepDock(D, C, 1 / 60, berthSite(at(t + k / 60)));
        assert.equal(D.phase, 'libero');
        assert.ok(dist(C.p, at(t + 5).position) > PORT.body * CRUISE.clear + CRUISER - 0.05);
    }
});

test('porto: le navi all’ormeggio, quelle che vanno e vengono e le navette che scendono nel pianeta', () => {
    const port = ALL[7].ports[0],
        seen = new Set(),
        k = PORT.size;
    let maxStep = 0,
        prev = null;
    for (let t = 0; t < 400; t += 0.25) {
        const L = portTraffic(port, t);
        assert.ok(L.length >= 8 && L.filter(v => v.phase === 'ormeggio').length >= 2, String(t));
        for (const v of L) {
            seen.add(v.phase);
            assert.ok(Math.abs(Math.hypot(...v.forward) - 1) < 1e-9);
            // Clear of the spindle and of the ring of the port, except at the berths at the tips of the arms.
            if (v.phase !== 'ormeggio') {
                const r = Math.hypot(v.position[0], v.position[2]);
                if (Math.abs(v.position[1]) < 0.6) assert.ok(r > 0.5, JSON.stringify(v));
            } else
                assert.ok(
                    BERTHS.some(B => dist(B.position, v.position) < 1e-12) &&
                        dot(v.forward, BERTHS[v.berth].forward) < -1 + 1e-9
                );
        }
        // The ships move without jumps.
        if (prev)
            for (const v of L) {
                const u = prev.find(q => q.berth === v.berth && q.berth >= 0);
                if (u) maxStep = Math.max(maxStep, dist(u.position, v.position));
            }
        prev = L;
    }
    assert.deepEqual([...seen].sort(), ['arrivo', 'attesa', 'ormeggio', 'partenza']);
    assert.ok(maxStep < 1.2, String(maxStep));
    // A shuttle on its way down ends inside the planet, below the top of its air.
    const P = TRAFFIC.period + TRAFFIC.step * 0,
        b = 0,
        t0 = P * TRAFFIC.moored - b * 7.3 - port.index * 3.1,
        end = portTraffic(port, t0 + TRAFFIC.planet - 1e-3 + P * 20).find(v => v.berth === b);
    const centre = [0, -port.height / k, 0];
    assert.equal(BERTH_KINDS[b], 'navetta');
    assert.ok(end && dist(end.position, centre) < (port.planetRadius / k) * 1.01, JSON.stringify(end));
});

test('porto: luci che lampeggiano, a sequenza sul molo e bianche sull’anello', () => {
    const port = ALL[0].ports[0],
        L = t => portLights(port, t);
    assert.ok(L(0).every(l => l.on > 0 && l.on <= 1 && l.size > 0 && Math.hypot(...l.color) > 0));
    const strobe = [...Array(160)].map((_, k) => L(k * 0.01).filter(l => l.size === 0.07).length);
    assert.ok(Math.max(...strobe) >= 1 && Math.min(...strobe) === 0);
    const nav = t =>
        L(t)
            .filter(l => l.size === 0.026)
            .map(l => l.on);
    assert.notDeepEqual(nav(0), nav(0.55));
    // The row along the pier lights up from the spindle to the tip.
    const row = t => L(t).filter(l => l.size === 0.024);
    const peak = t => {
        const r = row(t);
        return r.indexOf(r.reduce((m, l) => (l.on > m.on ? l : m)));
    };
    assert.ok(peak(0.3) < peak(0.6));
    assert.equal(L(0).filter(l => l.size === 0.03).length, 6);
});

test('porto: la navetta scende dalla baia al pianeta e risale', () => {
    const C = newCruise([3, 2.2, 1], 0.4),
        bay = bayPoint(C),
        planet = [3.2, 0, 1.3],
        r = 0.6;
    assert.ok(dist(shuttleFlight(bay, planet, r, 0).position, bay) < 1e-12);
    assert.ok(Math.abs(dist(shuttleFlight(bay, planet, r, 1).position, planet) - r * 1.02) < 1e-9);
    let last = Infinity;
    for (let u = 0.1; u <= 1; u += 0.05) {
        const d = dist(shuttleFlight(bay, planet, r, u).position, planet);
        assert.ok(d < last + 1e-9 && d >= r * 1.02 - 1e-9);
        last = d;
    }
    // It drops out of the bay, below the cruiser.
    assert.ok(shuttleFlight(bay, planet, r, 0.05).position[1] < bay[1]);
    assert.ok(SHUTTLE.seconds > 3 && SHUTTLE.size < CRUISER);
});

test('porto: registro dei porti nel diario, traguardi, comandi e testi', () => {
    assert.deepEqual(fresh().porti, []);
    assert.deepEqual(cleanState({ schema: 1, porti: [3, 3, 124, 125, -1, 2.5, '7'] }).porti, [3, 124]);
    assert.ok(milestones({ docks: 10 }).find(m => m.id === 'stazioni').done);
    const app = sorgente('src/app'),
        world = sorgente('src/scene/world.js');
    for (const f of ['launchShuttle', 'returnToCruiser', 'nextShuttle'])
        assert.ok(app.includes(new RegExp(`\\b${f}\\b[,\\s}]`)), f);
    for (const id of ['dock-shuttle', 'dock-ship', 'dock-info', 'port-close', 'mothership'])
        assert.ok(app.includes(`'${id}'`), id);
    assert.ok(app.includes(/c === 'n'/));
    assert.ok(app.includes("t.kind === 'porto' ? 'porto:' + t.port"));
    assert.ok(world.includes(/drawPorts\(s,system\)/));
    assert.ok(world.includes(/kind:'porto'/));
    const part =
        app.slice(app.indexOf('function launchShuttle'), app.indexOf('/** The view of the cruiser: marks')) +
        app.slice(app.indexOf('function portDockUI'), app.indexOf('/** The hangar (1.99.0'));
    assert.ok(part.length > 4000);
    for (const r of STYLE) {
        assert.ok(!r.test(part), String(r));
        assert.ok(!sorgente('src/scene/porto.js').includes(r), String(r));
        assert.ok(!sorgente('src/craft/porto.js').includes(r), String(r));
    }
});
