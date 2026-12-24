/** The polar ports of the planets with units (1.102.0), in the scene of a system: where each one stands, how it
 * turns, the ships that are moored at it and those that come and go, its lights, the berth of the cruiser and the
 * flight of the shuttle between the cruiser and the planet. The model is in src/craft/porto.js.
 *
 * A port stands above the north pole of its planet and stays there with the continuous thrust of its engines: an
 * orbit round the planet would cross the plane of its equator twice at each turn, where the stations of the planet
 * go round. It stands high enough to clear them; a planet or a station of a neighbouring orbit, raised by the tilt
 * of its orbit, can pass by its height for a few seconds, in less than a thousandth of the time (tests/porto.test.mjs). Lengths are in units
 * of the scene, times in seconds of the scene; port units are those of the model, scaled by PORT.size. */
import { PIER_TIP, BERTHS, PORT_LIGHTS, RING_R, RING_Y, along } from '../craft/porto.js';

/** The size of a port (the radius of the tip of the pier of the cruiser), the turn of the port and of its ring
 * (rad/s), its least height over the centre of the planet, its clearance over the planet and over the stations
 * that orbit it, the radius it shows to the cruiser (its ring, for the safety sphere) and the radius of the berth
 * of the cruiser. */
export const PORT = Object.freeze({
    size: 0.9,
    turn: 0.012,
    spin: 0.06,
    height: 2.6,
    overPlanet: 1.8,
    overStations: 1.4,
    body: 0.64,
    berth: 0.07
});
/** Names of the ports: polar explorers, one for each planet of a system. */
export const PORT_NAMES = Object.freeze([
    'Amundsen',
    'Nansen',
    'Nobile',
    'Shackleton',
    'Henson',
    'Mawson',
    'Byrd',
    'Bancroft',
    'Arnesen',
    'Ousland',
    'Nordenskiöld',
    'Barents',
    'Bering',
    'Ross',
    'Wilkins',
    'Peary'
]);
export const portName = index => `Portus Polaris ${PORT_NAMES[index % PORT_NAMES.length]}`;
/** The kinds of the ships moored at the ten berths (the service craft of src/craft/servizio.js); the shuttles fly
 * between the port and the planet, the others come from space and leave for it. */
export const BERTH_KINDS = Object.freeze([
    'navetta',
    'chiatta',
    'cisterna',
    'navetta',
    'rimorchiatore',
    'navetta',
    'chiatta',
    'navetta',
    'cisterna',
    'manutenzione'
]);
/** The schedule of a berth: its period, the share of it with the ship moored, the time of a flight to the planet and
 * of one to space, and how far out the ships of space appear (port units). */
export const TRAFFIC = Object.freeze({ period: 46, step: 9, moored: 0.48, planet: 9, space: 7, far: 4.2, waiting: 3 });

/** The ports of a system (systemArchitecture with id): one over each planet with units, with its height from the
 * stations placed round it (`placements`, from placeStations) and the drawn radius of the planet (radiusOf). */
export function portsOf(system, placements, radiusOf) {
    return system.bodies
        .filter(b => b.explorable)
        .map(b => {
            const top = Math.max(
                0,
                ...placements
                    .filter(p => p.kind === 'orbit' && p.host === b.slot)
                    .map(p => p.distance * Math.sin(Math.abs(p.inclination)) + p.size)
            );
            const rp = radiusOf(b),
                height = Math.max(PORT.height, rp + PORT.overPlanet, top + PORT.overStations);
            return {
                slot: b.slot,
                index: b.index,
                name: portName(b.index),
                height,
                planetRadius: rp,
                phase: (b.index * 2.39996) % (2 * Math.PI)
            };
        });
}
/** The pose of a port at `time` over its planet at `planet` (its position): centre, heading and turn of the ring. */
export function portPose(port, planet, time) {
    return {
        position: [planet[0], planet[1] + port.height, planet[2]],
        yaw: port.phase + time * PORT.turn,
        ring: time * PORT.spin,
        size: PORT.size,
        planet,
        planetRadius: port.planetRadius
    };
}
/** A point of the port (port units) in the scene. */
export function portPoint(P, q) {
    const c = Math.cos(P.yaw),
        s = Math.sin(P.yaw),
        k = P.size;
    return [
        P.position[0] + (q[0] * c + q[2] * s) * k,
        P.position[1] + q[1] * k,
        P.position[2] + (-q[0] * s + q[2] * c) * k
    ];
}
/** A direction of the port in the scene. */
export function portDirection(P, d) {
    const c = Math.cos(P.yaw),
        s = Math.sin(P.yaw);
    return [d[0] * c + d[2] * s, d[1], -d[0] * s + d[2] * c];
}
/** The matrix of the model of the port (column major), and that of its ring, turned by P.ring more. */
export function portMatrix(P, extra = 0) {
    const a = P.yaw + extra,
        c = Math.cos(a),
        s = Math.sin(a),
        k = P.size,
        o = P.position;
    return new Float32Array([c * k, 0, -s * k, 0, 0, k, 0, 0, s * k, 0, c * k, 0, o[0], o[1], o[2], 1]);
}
/** The berth of the cruiser as a site of a dock (src/scene/cruise.js): a point just inside the tip of the pier, so
 * the docking tube starts in its collar, a small radius and the fixed side, out along the pier; the view of the dock
 * looks at the port as a whole. */
const BERTH_IN = 0.06;
export function berthSite(P) {
    return {
        position: portPoint(P, [0, 0, PIER_TIP - BERTH_IN]),
        radius: PORT.berth,
        yaw: P.yaw,
        phi: 0,
        centre: P.position,
        view: P.size * 0.9
    };
}
/** The point in front of the pier where the cruiser comes before docking. */
export function approachPoint(P) {
    return portPoint(P, [0, 0, PIER_TIP + 1.9]);
}
/** The port as a body for the cruiser: its centre and the radius of its ring. */
export function portBody(P, name) {
    return { kind: 'porto', name, position: P.position, radius: (PORT.body * P.size) / 0.9 };
}

const smooth = u => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));
const mixv = (a, b, u) => a.map((v, i) => v + (b[i] - v) * u);
const unit = v => {
    const l = Math.hypot(...v) || 1;
    return v.map(x => x / l);
};
/** A cubic Bézier curve: its point and its direction at u. */
export function bezier(P0, P1, P2, P3, u) {
    const w = 1 - u,
        p = P0.map((_, i) => w * w * w * P0[i] + 3 * w * w * u * P1[i] + 3 * w * u * u * P2[i] + u * u * u * P3[i]);
    const d = P0.map((_, i) => 3 * w * w * (P1[i] - P0[i]) + 6 * w * u * (P2[i] - P1[i]) + 3 * u * u * (P3[i] - P2[i]));
    return { position: p, forward: unit(d) };
}
/** The way of the ships of berth b, in port units: from the berth out to the planet (a point just inside its
 * surface, so the ship sinks into it) or out to space. */
function route(b, port) {
    const B = BERTHS[b],
        out = along(B.a),
        kind = BERTH_KINDS[b],
        k = PORT.size;
    if (kind === 'navetta') {
        const centre = [0, -port.height / k, 0],
            n = unit([out[0] * 0.55, 1, out[2] * 0.55]),
            end = centre.map((v, i) => v + ((n[i] * port.planetRadius) / k) * 0.97);
        return [
            B.position,
            B.position.map((v, i) => v + out[i] * 0.45),
            end.map((v, i) => v + ((n[i] * port.planetRadius) / k) * 0.9),
            end
        ];
    }
    const side = b % 2 ? 1 : -1,
        end = [out[0] * TRAFFIC.far, side * 0.7, out[2] * TRAFFIC.far];
    return [B.position, B.position.map((v, i) => v + out[i] * 0.5), end.map((v, i) => v - out[i] * 1.6), end];
}
/** The heading between a and b by u (both unit vectors): the turn round the vertical goes the short way. */
function turnTo(a, b, u) {
    const ya = Math.atan2(a[0], a[2]),
        yb = Math.atan2(b[0], b[2]),
        dy = Math.atan2(Math.sin(yb - ya), Math.cos(yb - ya)),
        y = ya + dy * u;
    const pa = Math.asin(Math.max(-1, Math.min(1, a[1]))),
        pb = Math.asin(Math.max(-1, Math.min(1, b[1]))),
        p = pa + (pb - pa) * u;
    return [Math.sin(y) * Math.cos(p), Math.sin(p), Math.cos(y) * Math.cos(p)];
}
/** The ships of a port at `time`, in port units: kind, place, heading (+z of the model), whether it moves, and its
 * phase: 'ormeggio' moored with its bow towards the spindle, 'partenza' leaving, 'arrivo' coming in, 'attesa'
 * waiting on a circle round the port for a free berth. The schedule is the same at every visit. */
export function portTraffic(port, time) {
    const out = [];
    BERTHS.forEach((B, b) => {
        const kind = BERTH_KINDS[b],
            P = TRAFFIC.period + TRAFFIC.step * (b % 5),
            flight = kind === 'navetta' ? TRAFFIC.planet : TRAFFIC.space;
        const t = (((time + b * 7.3 + port.index * 3.1) % P) + P) % P,
            docked = P * TRAFFIC.moored,
            inward = B.forward.map(v => -v);
        if (t < docked) {
            out.push({ kind, berth: b, phase: 'ormeggio', position: B.position, forward: inward, moving: false });
            return;
        }
        const R = route(b, port);
        if (t < docked + flight) {
            const u = smooth((t - docked) / flight),
                c = bezier(...R, u),
                f = turnTo(inward, c.forward, smooth(Math.min(1, u / 0.12)));
            out.push({ kind, berth: b, phase: 'partenza', position: c.position, forward: f, moving: true });
            return;
        }
        if (t >= P - flight) {
            const u = smooth((P - t) / flight),
                c = bezier(...R, u),
                back = c.forward.map(v => -v),
                f = turnTo(inward, back, smooth(Math.min(1, u / 0.12)));
            out.push({ kind, berth: b, phase: 'arrivo', position: c.position, forward: f, moving: true });
        }
    });
    // Three ships wait on a wide circle round the port, at different heights.
    for (let k = 0; k < TRAFFIC.waiting; k++) {
        const a = port.phase + k * 2.1 + time * (0.09 + 0.02 * k),
            r = 1.55 + 0.2 * k,
            y = -0.25 + 0.3 * k;
        out.push({
            kind: ['rimorchiatore', 'cisterna', 'chiatta'][k],
            berth: -1,
            phase: 'attesa',
            position: [r * Math.sin(a), y, r * Math.cos(a)],
            forward: [Math.cos(a), 0, -Math.sin(a)],
            moving: true
        });
    }
    return out;
}
/** The lights of a port at `time` (port units): place, colour, size and brightness, from PORT_LIGHTS and the six
 * white lights of the turning ring. */
export function portLights(port, time, ring = time * PORT.spin) {
    const out = [],
        frac = x => x - Math.floor(x);
    for (const L of PORT_LIGHTS) {
        let on = 1,
            size = 0.022;
        if (L.kind === 'nav') {
            on = frac(time * 0.9 + L.phase) < 0.5 ? 1 : 0.12;
            size = 0.026;
        } else if (L.kind === 'strobe') {
            const u = frac(time / 1.6 + L.phase);
            on = u < 0.05 || (u > 0.13 && u < 0.18) ? 1 : 0;
            size = 0.07;
        } else if (L.kind === 'beacon') {
            on = 0.45 + 0.55 * Math.max(0, Math.sin(time * 2.4));
            size = 0.045;
        } else if (L.kind === 'approach') {
            const u = frac(time * 0.8 - L.phase);
            on = Math.max(0.12, 1 - u * 5);
            size = 0.024;
        } else if (L.kind === 'flood') {
            on = 0.42;
            size = 0.06;
        } else if (L.kind === 'hub') {
            on = 0.7;
            size = 0.012;
        }
        if (on > 0) out.push({ position: L.position, color: L.color, size, on });
    }
    for (let k = 0; k < 6; k++) {
        const a = ring + (k * Math.PI) / 3,
            on = frac(time * 0.5 + k / 6) < 0.1 ? 1 : 0.18;
        out.push({
            position: [(RING_R + 0.05) * Math.sin(a), RING_Y, (RING_R + 0.05) * Math.cos(a)],
            color: [1, 1, 1],
            size: 0.03,
            on
        });
    }
    return out;
}
/** The flight of the shuttle between the bay of the cruiser at `bay` and the planet (both in the scene), at u from 0
 * (in the bay) to 1 (just inside the top of the atmosphere): it drops out of the bay, then goes down and away to the
 * side of the cruiser, and reaches the planet on the side towards it, so the camera behind it keeps the planet
 * ahead. */
export const SHUTTLE = Object.freeze({ seconds: 7, drop: 0.2, size: 0.055 });
export function shuttleFlight(bay, planet, radius, u) {
    const side = unit([bay[0] - planet[0], 0, bay[2] - planet[2]]),
        n = unit([side[0] * 0.9, 0.6, side[2] * 0.9]),
        end = planet.map((v, i) => v + n[i] * radius * 1.02);
    const P1 = [bay[0], bay[1] - SHUTTLE.drop, bay[2]],
        P2 = end.map((v, i) => v + n[i] * radius * 1.4);
    return bezier(bay, P1, P2, end, u);
}
