/** The cruiser in the systems (1.100.0): an arcade flight in the scene of a system, in its units. The map of a system
 * is not to scale (src/scene/comete.js): distances from the star are squeezed and bodies and craft are drawn large,
 * so the flight speaks of times, not of kilometres. Two drives: IMPULSO, steered freely, with an afterburner, and
 * CROCIERA, for the long legs, which needs CRUISE.charge seconds to start, turns slowly and drops back to IMPULSO near
 * a planet, a station or the star. Nothing is ever hit: the cruiser is pushed out of a safety sphere round every body
 * and every station. An autopilot turns it towards a target and slows down where it should stop. */

/** Length of the cruiser in the scene (units, about 1,5 times the longest ships of the traffic, whose drawn radius
 * reaches .1 in src/craft/traffic.js, SHIP_SIZE), speeds (units a
 * second), accelerations, turn rates (rad/s), the time to start the cruise drive (s), the share of the turn rates in
 * cruise, and the safety and drop distances as multiples of the radius of what is near. */
export const CRUISER = 0.3;
/** Breadth of the cruiser in the scene: the model is 8,78 units broad and 31,43 long (src/craft/airone.js). */
export const BEAM = (CRUISER * 8.78) / 31.43;
export const CRUISE = Object.freeze({
    impulse: 0.32,
    boost: 0.75,
    cruise: 4.2,
    accel: 0.22,
    boostAccel: 0.6,
    cruiseAccel: 2.6,
    brake: 0.7,
    yaw: 0.8,
    pitch: 0.65,
    pitchMax: 1.25,
    bank: 0.55,
    charge: 2,
    cruiseTurn: 0.35,
    clear: 1.25,
    drop: 3.5
});
const clamp = (x, a, b) => Math.max(a, Math.min(b, x)),
    wrap = a => Math.atan2(Math.sin(a), Math.cos(a));

/** A cruiser at position `p` facing heading `h` (around the vertical, 0 along +z) at rest. */
export function newCruise(p, h = 0) {
    return {
        p: [...p],
        h,
        pitch: 0,
        roll: 0,
        speed: 0,
        throttle: 0.5,
        boost: false,
        drive: 'impulso',
        charge: 0,
        yawRate: 0,
        pitchRate: 0
    };
}
/** Forward and up of the cruiser. */
export const forwardOf = C => [Math.sin(C.h) * Math.cos(C.pitch), Math.sin(C.pitch), Math.cos(C.h) * Math.cos(C.pitch)];
/** The nearest of `bodies` ({position, radius}) to the point p, with the distance from its surface in its radii. */
export function nearest(bodies, p) {
    let best = null,
        bd = Infinity;
    for (const b of bodies) {
        const d =
            Math.hypot(p[0] - b.position[0], p[1] - b.position[1], p[2] - b.position[2]) / Math.max(1e-6, b.radius);
        if (d < bd) {
            bd = d;
            best = b;
        }
    }
    return best ? { body: best, radii: bd } : null;
}

/** One step of dt seconds. input: turn and climb from −1 to 1, throttle from 0 to 1, boost, brake, cruise (true asks
 * for the cruise drive, false leaves it). `bodies` are the things to keep clear of, {position, radius, name}.
 * Returns the events of the step: 'carica', 'crociera', 'uscita' (back to IMPULSO near a body, the body in
 * C.near), 'scudo' (pushed out of a safety sphere). */
export function stepCruise(C, input, dt, bodies = []) {
    const ev = [],
        turn = clamp(input.turn || 0, -1, 1),
        climb = clamp(input.climb || 0, -1, 1);
    C.throttle = clamp(input.throttle ?? C.throttle, 0, 1);
    C.boost = !!input.boost && !input.brake && C.drive === 'impulso';
    // The cruise drive: asked, it charges; charged, it runs; braking, steering hard or coming near a body ends it.
    const near = nearest(bodies, C.p);
    if (input.cruise === false || input.brake) {
        if (C.drive !== 'impulso') {
            C.drive = 'impulso';
            C.charge = 0;
        }
    } else if (input.cruise && C.drive === 'impulso') {
        if (near && near.radii < CRUISE.drop) {
            C.near = near.body;
            ev.push('vicino');
        } else {
            C.drive = 'carica';
            C.charge = 0;
            ev.push('carica');
        }
    }
    if (C.drive === 'carica') {
        C.charge += dt;
        if (C.charge >= CRUISE.charge) {
            C.drive = 'crociera';
            ev.push('crociera');
        }
    }
    if (C.drive === 'crociera' && near && near.radii < CRUISE.drop) {
        C.drive = 'impulso';
        C.charge = 0;
        C.near = near.body;
        ev.push('uscita');
    }
    // Speed towards the setting of the drive.
    const want = input.brake
        ? 0
        : C.drive === 'crociera'
          ? CRUISE.cruise
          : C.boost
            ? CRUISE.boost
            : C.throttle * CRUISE.impulse;
    // Above the speed of the afterburner the cruise drive slows the ship down, braking or not, at its own rate.
    const rate =
        C.drive === 'crociera' || C.speed > CRUISE.boost
            ? CRUISE.cruiseAccel
            : input.brake
              ? CRUISE.brake
              : C.boost
                ? CRUISE.boostAccel
                : CRUISE.accel;
    C.speed += clamp(want - C.speed, -rate * dt, rate * dt);
    // Turns: slower in cruise; the hull banks into the turn and levels out after it.
    const k = C.drive === 'crociera' ? CRUISE.cruiseTurn : 1;
    C.yawRate += (turn * CRUISE.yaw * k - C.yawRate) * Math.min(1, dt * 4);
    C.h = wrap(C.h + C.yawRate * dt);
    C.pitchRate += (climb * CRUISE.pitch * k - C.pitchRate) * Math.min(1, dt * 4);
    C.pitch = clamp(C.pitch + C.pitchRate * dt, -CRUISE.pitchMax, CRUISE.pitchMax);
    C.roll += ((-C.yawRate / CRUISE.yaw) * CRUISE.bank - C.roll) * Math.min(1, dt * 3);
    const f = forwardOf(C);
    for (let i = 0; i < 3; i++) C.p[i] += f[i] * C.speed * dt;
    // Safety spheres: the cruiser is pushed back to the surface of each and loses the speed towards its centre.
    for (const b of bodies) {
        const d = C.p.map((v, i) => v - b.position[i]),
            r = Math.hypot(...d),
            min = b.radius * CRUISE.clear + CRUISER;
        if (r < min) {
            const n = r > 1e-9 ? d.map(v => v / r) : [0, 1, 0];
            for (let i = 0; i < 3; i++) C.p[i] = b.position[i] + n[i] * min;
            const into = -(f[0] * n[0] + f[1] * n[1] + f[2] * n[2]);
            if (into > 0) C.speed *= 1 - into;
            if (C.drive !== 'impulso') {
                C.drive = 'impulso';
                C.charge = 0;
            }
            C.near = b;
            ev.push('scudo');
        }
    }
    return ev;
}
/** The input of the autopilot towards `target` ({position, radius}): it turns towards it, asks for the cruise drive
 * while the target is far and ahead and no other of `bodies` is within the drop distance, and brakes to stop at
 * CRUISE.drop radii and two lengths, or a little before; `arrived` once stopped there. */
export function autopilot(C, target, bodies = []) {
    const d = target.position.map((v, i) => v - C.p[i]),
        r = Math.hypot(...d),
        stop = target.radius * CRUISE.drop + CRUISER * 2;
    const h = Math.atan2(d[0], d[2]),
        pitch = Math.atan2(d[1], Math.hypot(d[0], d[2])),
        dh = wrap(h - C.h),
        dp = pitch - C.pitch;
    const near = nearest(bodies, C.p),
        free = !near || near.radii > CRUISE.drop * 1.1;
    const aligned = Math.abs(dh) < 0.12 && Math.abs(dp) < 0.12 && free,
        left = r - stop;
    // Within a band before the stop it brakes and is there: stations move on their orbits, and a stop exactly at the
    // distance would chase them at a crawl.
    if (left <= Math.max(0.15, stop * 0.3))
        return {
            turn: clamp(dh * 2.5, -1, 1),
            climb: clamp(dp * 2.5, -1, 1),
            throttle: 0,
            brake: C.speed > 0.02,
            cruise: false,
            arrived: C.speed <= 0.02
        };
    // Slow down so as to stop over the distance left: v² = 2 a s with the braking of the drive.
    const slow = Math.sqrt(2 * CRUISE.accel * left);
    return {
        turn: clamp(dh * 2.5, -1, 1),
        climb: clamp(dp * 2.5, -1, 1),
        throttle: clamp(Math.min(slow, CRUISE.impulse) / CRUISE.impulse, 0.05, 1),
        brake: C.speed > slow * 1.4 && C.drive === 'impulso',
        cruise:
            aligned && left > target.radius * CRUISE.drop * 2 + 2
                ? true
                : left < target.radius * CRUISE.drop * 2 + 1
                  ? false
                  : undefined,
        arrived: false
    };
}
/** The view behind the cruiser: the eye above and behind it, looking past its bow, the up leaning with its bank; the
 * distance grows a little with the speed. */
export function chaseCruise(C, back = 4.2, up = 1.1) {
    const f = forwardOf(C),
        d = CRUISER * back * (1 + Math.min(1.5, C.speed / CRUISE.cruise)),
        lift = CRUISER * up;
    const eye = C.p.map((v, i) => v - f[i] * d + (i === 1 ? lift : 0)),
        target = C.p.map((v, i) => v + f[i] * CRUISER * 2.5 + (i === 1 ? lift * 0.3 : 0));
    const lean = [
        -Math.cos(C.h) * Math.sin(C.roll * 0.6),
        Math.cos(C.roll * 0.6),
        Math.sin(C.h) * Math.sin(C.roll * 0.6)
    ];
    return { eye, target, up: lean, fov: 0.9 };
}
/** The matrix of the cruiser model (drawn in units of the ships of the hangar, about 31.4 long, lowest point at
 * y = 0) at C: scaled to CRUISER, centred on its middle, turned by heading, pitch and roll. */
export function cruiseMatrix(C, length = 31.43, height = 4) {
    const s = CRUISER / length,
        ch = Math.cos(C.h),
        sh = Math.sin(C.h),
        cp = Math.cos(C.pitch),
        sp = Math.sin(C.pitch),
        cr = Math.cos(C.roll),
        sr = Math.sin(C.roll);
    const f = [sh * cp, sp, ch * cp],
        r0 = [ch, 0, -sh],
        u0 = [-sh * sp, cp, -ch * sp];
    const r = r0.map((v, i) => v * cr + u0[i] * sr),
        u = u0.map((v, i) => v * cr - r0[i] * sr),
        o = C.p.map((v, i) => v - u[i] * height * 0.5 * s);
    return new Float32Array([...r.map(v => v * s), 0, ...u.map(v => v * s), 0, ...f.map(v => v * s), 0, ...o, 1]);
}
/** The bay of the landing modules under the belly of the cruiser (src/craft/airone.js, between z = -9 and -3 of
 * the model), in the scene: where the shuttle leaves and comes back (1.102.0). */
export function bayPoint(C) {
    const M = cruiseMatrix(C),
        q = [0, -0.4, -6];
    return [0, 1, 2].map(i => M[i] * q[0] + M[4 + i] * q[1] + M[8 + i] * q[2] + M[12 + i]);
}

/** Docking at the stations (1.101.0). The cruiser comes to a station on the side it is on: first along the line
 * from the station to it, to DOCK.out beyond its safety sphere, turning broadside; then sideways to DOCK.gap from
 * the drawn radius of the station, where a docking tube reaches out to its flank and holds it. Docked, it turns
 * and travels with the station. Leaving, the tube draws back and the cruiser slides out to where it began the
 * side step. The frame of a dock turns with the station: axis `ax` from the station to the cruiser, `t` along the
 * hull of the cruiser, at the angle `phi` from the heading of the station. Times in seconds, lengths in units. */
export const DOCK = Object.freeze({
    reach: 6,
    slow: 0.45,
    approach: 0.22,
    out: 0.2,
    gap: 0.05,
    side: 3,
    clamp: 1.2,
    release: 1,
    leave: 2.5,
    minTime: 2.5,
    maxTime: 9,
    pier: 2.6
});
const smooth = u => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));
const mixv = (a, b, u) => a.map((v, i) => v + (b[i] - v) * u);
const heading = a => [Math.sin(a), 0, Math.cos(a)];
/** The frame of a dock on a station at `site` ({position, radius, yaw}). */
export function dockFrame(site, phi) {
    const a = site.yaw + phi;
    return { o: site.position, ax: heading(a), up: [0, 1, 0], t: heading(a + Math.PI / 2), heading: a + Math.PI / 2 };
}
const toWorld = (F, r) => F.o.map((v, i) => v + F.ax[i] * r[0] + F.up[i] * r[1] + F.t[i] * r[2]);
const toLocal = (F, p) => {
    const d = p.map((v, i) => v - F.o[i]);
    return [d[0] * F.ax[0] + d[2] * F.ax[2], d[1], d[0] * F.t[0] + d[2] * F.t[2]];
};
/** Whether the cruiser can dock at `site` now: slow, in impulse, within DOCK.reach radii and four lengths. A site
 * with a fixed side (`phi`, the pier of a port, 1.102.0) also wants the cruiser in front of it, within DOCK.pier,
 * so the way in never crosses the port. */
export function canDock(C, site) {
    if (C.drive !== 'impulso' || C.speed > DOCK.slow) return false;
    if (site.phi != null) {
        const rel = toLocal(dockFrame(site, site.phi), C.p);
        return rel[0] > site.radius + CRUISER && Math.hypot(...rel) <= DOCK.pier;
    }
    return Math.hypot(...C.p.map((v, i) => v - site.position[i])) <= site.radius * DOCK.reach + CRUISER * 4;
}
/** A dock begun at `site` by the cruiser C, on the side of the station where the cruiser is, or on the fixed side
 * `site.phi`. */
export function startDock(C, site) {
    const d = C.p.map((v, i) => v - site.position[i]),
        phi = site.phi ?? Math.atan2(d[0], d[2]) - site.yaw,
        F = dockFrame(site, phi),
        rel = toLocal(F, C.p);
    const far = [site.radius * CRUISE.clear + CRUISER + DOCK.out, 0, 0],
        near = [site.radius + DOCK.gap, 0, 0];
    const T = clamp(Math.hypot(rel[0] - far[0], rel[1], rel[2]) / DOCK.approach, DOCK.minTime, DOCK.maxTime);
    return {
        phase: 'avvicinamento',
        t: 0,
        phi,
        rel0: rel,
        turn0: wrap(C.h - F.heading),
        pitch0: C.pitch,
        roll0: C.roll,
        far,
        near,
        T,
        tube: 0
    };
}
/** One step of a dock: moves the cruiser C along it, with the station at `site` now. Events: 'accosto', 'aggancio',
 * 'attraccato', 'libero' (the cruiser is free again, at the start of the side step, slowly moving ahead). */
export function stepDock(D, C, dt, site) {
    const F = dockFrame(site, D.phi),
        ev = [],
        next = (phase, e) => {
            D.phase = phase;
            D.t = 0;
            if (e) ev.push(e);
        };
    D.t += dt;
    let rel = D.near,
        turn = 0,
        keep = 0;
    if (D.phase === 'avvicinamento') {
        const u = smooth(D.t / D.T);
        rel = mixv(D.rel0, D.far, u);
        turn = D.turn0 * (1 - u);
        keep = 1 - u;
        if (D.t >= D.T) next('accosto', 'accosto');
    } else if (D.phase === 'accosto') {
        rel = mixv(D.far, D.near, smooth(D.t / DOCK.side));
        if (D.t >= DOCK.side) next('aggancio', 'aggancio');
    } else if (D.phase === 'aggancio') {
        D.tube = Math.min(1, D.t / DOCK.clamp);
        if (D.t >= DOCK.clamp) next('attraccato', 'attraccato');
    } else if (D.phase === 'attraccato') D.tube = 1;
    else if (D.phase === 'sgancio') {
        D.tube = Math.max(0, 1 - D.t / DOCK.release);
        if (D.t >= DOCK.release) next('partenza');
    } else if (D.phase === 'partenza') {
        rel = mixv(D.near, D.far, smooth(D.t / DOCK.leave));
        if (D.t >= DOCK.leave) {
            rel = D.far;
            next('libero', 'libero');
        }
    }
    // The speed shown is the speed relative to the station, from the step in its frame.
    const last = D.rel || rel;
    D.rel = rel;
    C.p = toWorld(F, rel);
    C.h = wrap(F.heading + turn);
    C.pitch = D.pitch0 * keep;
    C.roll = D.roll0 * keep;
    C.yawRate = 0;
    C.pitchRate = 0;
    C.drive = 'impulso';
    C.charge = 0;
    C.boost = false;
    C.speed = D.phase === 'libero' ? 0.08 : dt > 0 ? Math.hypot(...rel.map((v, i) => v - last[i])) / dt : 0;
    if (D.phase === 'libero') C.throttle = 0.25;
    return ev;
}
/** Leaving the dock: the tube draws back first. */
export function undock(D) {
    if (D.phase === 'attraccato' || D.phase === 'aggancio') {
        D.phase = 'sgancio';
        D.t = 0;
    }
}
/** The ends of the docking tube: from inside the drawn radius of the station to the flank of the cruiser, as long as
 * D.tube of the way. `half` is the half breadth of the cruiser. */
export function tubeEnds(D, site, half) {
    const F = dockFrame(site, D.phi),
        a = toWorld(F, [site.radius * 0.7, 0, 0]),
        b = toWorld(F, [D.near[0] - half * 0.8, 0, 0]);
    return [a, mixv(a, b, D.tube)];
}
/** The view of a dock: from the chase view to a view from outside, a little above, of the station and the cruiser
 * side by side, slowly swinging; `share` goes from 0 (chase) to 1. */
export function dockView(C, D, site, time, share) {
    // A site may give the centre to look at and the radius to frame, as the berth of a port (1.102.0).
    const F = dockFrame(site, D.phi),
        centre = site.centre ?? site.position,
        mid = C.p.map((v, i) => (v + centre[i]) / 2),
        R = ((site.view ?? site.radius) + CRUISER) * 2.6;
    const a = F.heading - Math.PI / 2 + 0.75 + 0.3 * Math.sin(time * 0.08),
        eye = mid.map((v, i) => v + heading(a)[i] * R + (i === 1 ? R * 0.42 : 0));
    const chase = chaseCruise(C),
        u = smooth(share);
    // The eye swings round the cruiser on an arc, keeping its distance: a straight line between the two eyes would
    // pass close by the hull.
    return {
        eye: C.p.map(
            (v, i) =>
                v +
                arc(
                    chase.eye.map((x, j) => x - C.p[j]),
                    eye.map((x, j) => x - C.p[j]),
                    u
                )[i]
        ),
        target: mixv(chase.target, mid, u),
        up: mixv(chase.up, [0, 1, 0], u),
        fov: 0.9
    };
}
/** From the offset a to the offset b by u of the way, turning the direction on a great circle and mixing the
 * lengths. */
function arc(a, b, u) {
    if (u <= 0) return a;
    if (u >= 1) return b;
    const la = Math.hypot(...a),
        lb = Math.hypot(...b),
        A = a.map(v => v / la),
        B = b.map(v => v / lb),
        c = clamp(A[0] * B[0] + A[1] * B[1] + A[2] * B[2], -1, 1),
        th = Math.acos(c),
        L = la + (lb - la) * u;
    if (th < 1e-6) return mixv(a, b, u);
    const p = Math.sin((1 - u) * th) / Math.sin(th),
        q = Math.sin(u * th) / Math.sin(th);
    return A.map((v, i) => (v * p + B[i] * q) * L);
}
/** The share of the outside view along a dock: it grows during the side step, so the station comes into view
 * beside the cruiser, holds while the tube reaches out, holds and draws back, and falls while the cruiser slides out. */
export const dockShare = D =>
    !D
        ? 0
        : D.phase === 'accosto'
          ? Math.min(1, D.t / DOCK.side)
          : D.phase === 'partenza'
            ? Math.max(0, 1 - D.t / DOCK.leave)
            : ['aggancio', 'attraccato', 'sgancio'].includes(D.phase)
              ? 1
              : 0;
