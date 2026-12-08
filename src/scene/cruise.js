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
export const CRUISER = .3;
export const CRUISE = Object.freeze({ impulse: .32, boost: .75, cruise: 4.2, accel: .22, boostAccel: .6, cruiseAccel: 2.6, brake: .7, yaw: .8, pitch: .65, pitchMax: 1.25, bank: .55, charge: 2, cruiseTurn: .35, clear: 1.25, drop: 3.5 });
const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), wrap = a => Math.atan2(Math.sin(a), Math.cos(a));

/** A cruiser at position `p` facing heading `h` (around the vertical, 0 along +z) at rest. */
export function newCruise(p, h = 0) {
    return { p: [...p], h, pitch: 0, roll: 0, speed: 0, throttle: .5, boost: false, drive: 'impulso', charge: 0, yawRate: 0, pitchRate: 0 };
}
/** Forward and up of the cruiser. */
export const forwardOf = C => [Math.sin(C.h) * Math.cos(C.pitch), Math.sin(C.pitch), Math.cos(C.h) * Math.cos(C.pitch)];
/** The nearest of `bodies` ({position, radius}) to the point p, with the distance from its surface in its radii. */
export function nearest(bodies, p) {
    let best = null, bd = Infinity;
    for (const b of bodies) { const d = Math.hypot(p[0] - b.position[0], p[1] - b.position[1], p[2] - b.position[2]) / Math.max(1e-6, b.radius); if (d < bd) { bd = d; best = b; } }
    return best ? { body: best, radii: bd } : null;
}

/** One step of dt seconds. input: turn and climb from −1 to 1, throttle from 0 to 1, boost, brake, cruise (true asks
 * for the cruise drive, false leaves it). `bodies` are the things to keep clear of, {position, radius, name}.
 * Returns the events of the step: 'carica', 'crociera', 'uscita' (back to IMPULSO near a body, the body in
 * C.near), 'scudo' (pushed out of a safety sphere). */
export function stepCruise(C, input, dt, bodies = []) {
    const ev = [], turn = clamp(input.turn || 0, -1, 1), climb = clamp(input.climb || 0, -1, 1);
    C.throttle = clamp(input.throttle ?? C.throttle, 0, 1); C.boost = !!input.boost && !input.brake && C.drive === 'impulso';
    // The cruise drive: asked, it charges; charged, it runs; braking, steering hard or coming near a body ends it.
    const near = nearest(bodies, C.p);
    if (input.cruise === false || input.brake) { if (C.drive !== 'impulso') { C.drive = 'impulso'; C.charge = 0; } }
    else if (input.cruise && C.drive === 'impulso') { if (near && near.radii < CRUISE.drop) { C.near = near.body; ev.push('vicino'); } else { C.drive = 'carica'; C.charge = 0; ev.push('carica'); } }
    if (C.drive === 'carica') { C.charge += dt; if (C.charge >= CRUISE.charge) { C.drive = 'crociera'; ev.push('crociera'); } }
    if (C.drive === 'crociera' && near && near.radii < CRUISE.drop) { C.drive = 'impulso'; C.charge = 0; C.near = near.body; ev.push('uscita'); }
    // Speed towards the setting of the drive.
    const want = input.brake ? 0 : C.drive === 'crociera' ? CRUISE.cruise : C.boost ? CRUISE.boost : C.throttle * CRUISE.impulse;
    // Above the speed of the afterburner the cruise drive slows the ship down, braking or not, at its own rate.
    const rate = C.drive === 'crociera' || C.speed > CRUISE.boost ? CRUISE.cruiseAccel : input.brake ? CRUISE.brake : C.boost ? CRUISE.boostAccel : CRUISE.accel;
    C.speed += clamp(want - C.speed, -rate * dt, rate * dt);
    // Turns: slower in cruise; the hull banks into the turn and levels out after it.
    const k = C.drive === 'crociera' ? CRUISE.cruiseTurn : 1;
    C.yawRate += (turn * CRUISE.yaw * k - C.yawRate) * Math.min(1, dt * 4); C.h = wrap(C.h + C.yawRate * dt);
    C.pitchRate += (climb * CRUISE.pitch * k - C.pitchRate) * Math.min(1, dt * 4); C.pitch = clamp(C.pitch + C.pitchRate * dt, -CRUISE.pitchMax, CRUISE.pitchMax);
    C.roll += (-C.yawRate / CRUISE.yaw * CRUISE.bank - C.roll) * Math.min(1, dt * 3);
    const f = forwardOf(C); for (let i = 0; i < 3; i++) C.p[i] += f[i] * C.speed * dt;
    // Safety spheres: the cruiser is pushed back to the surface of each and loses the speed towards its centre.
    for (const b of bodies) {
        const d = C.p.map((v, i) => v - b.position[i]), r = Math.hypot(...d), min = b.radius * CRUISE.clear + CRUISER;
        if (r < min) { const n = r > 1e-9 ? d.map(v => v / r) : [0, 1, 0]; for (let i = 0; i < 3; i++) C.p[i] = b.position[i] + n[i] * min; const into = -(f[0] * n[0] + f[1] * n[1] + f[2] * n[2]); if (into > 0) C.speed *= 1 - into; if (C.drive !== 'impulso') { C.drive = 'impulso'; C.charge = 0; } C.near = b; ev.push('scudo'); }
    }
    return ev;
}
/** The input of the autopilot towards `target` ({position, radius}): it turns towards it, asks for the cruise drive
 * while the target is far and ahead and no other of `bodies` is within the drop distance, and brakes to stop at
 * CRUISE.drop radii and two lengths, or a little before; `arrived` once stopped there. */
export function autopilot(C, target, bodies = []) {
    const d = target.position.map((v, i) => v - C.p[i]), r = Math.hypot(...d), stop = target.radius * CRUISE.drop + CRUISER * 2;
    const h = Math.atan2(d[0], d[2]), pitch = Math.atan2(d[1], Math.hypot(d[0], d[2])), dh = wrap(h - C.h), dp = pitch - C.pitch;
    const near = nearest(bodies, C.p), free = !near || near.radii > CRUISE.drop * 1.1;
    const aligned = Math.abs(dh) < .12 && Math.abs(dp) < .12 && free, left = r - stop;
    // Within a band before the stop it brakes and is there: stations move on their orbits, and a stop exactly at the
    // distance would chase them at a crawl.
    if (left <= Math.max(.15, stop * .3)) return { turn: clamp(dh * 2.5, -1, 1), climb: clamp(dp * 2.5, -1, 1), throttle: 0, brake: C.speed > .02, cruise: false, arrived: C.speed <= .02 };
    // Slow down so as to stop over the distance left: v² = 2 a s with the braking of the drive.
    const slow = Math.sqrt(2 * CRUISE.accel * left);
    return { turn: clamp(dh * 2.5, -1, 1), climb: clamp(dp * 2.5, -1, 1), throttle: clamp(Math.min(slow, CRUISE.impulse) / CRUISE.impulse, .05, 1), brake: C.speed > slow * 1.4 && C.drive === 'impulso', cruise: aligned && left > target.radius * CRUISE.drop * 2 + 2 ? true : left < target.radius * CRUISE.drop * 2 + 1 ? false : undefined, arrived: false };
}
/** The view behind the cruiser: the eye above and behind it, looking past its bow, the up leaning with its bank; the
 * distance grows a little with the speed. */
export function chaseCruise(C, back = 4.2, up = 1.1) {
    const f = forwardOf(C), d = CRUISER * back * (1 + Math.min(1.5, C.speed / CRUISE.cruise)), lift = CRUISER * up;
    const eye = C.p.map((v, i) => v - f[i] * d + (i === 1 ? lift : 0)), target = C.p.map((v, i) => v + f[i] * CRUISER * 2.5 + (i === 1 ? lift * .3 : 0));
    const lean = [-Math.cos(C.h) * Math.sin(C.roll * .6), Math.cos(C.roll * .6), Math.sin(C.h) * Math.sin(C.roll * .6)];
    return { eye, target, up: lean, fov: .9 };
}
/** The matrix of the cruiser model (drawn in units of the ships of the hangar, about 31.4 long, lowest point at
 * y = 0) at C: scaled to CRUISER, centred on its middle, turned by heading, pitch and roll. */
export function cruiseMatrix(C, length = 31.43, height = 4) {
    const s = CRUISER / length, ch = Math.cos(C.h), sh = Math.sin(C.h), cp = Math.cos(C.pitch), sp = Math.sin(C.pitch), cr = Math.cos(C.roll), sr = Math.sin(C.roll);
    const f = [sh * cp, sp, ch * cp], r0 = [ch, 0, -sh], u0 = [-sh * sp, cp, -ch * sp];
    const r = r0.map((v, i) => v * cr + u0[i] * sr), u = u0.map((v, i) => v * cr - r0[i] * sr), o = C.p.map((v, i) => v - u[i] * height * .5 * s);
    return new Float32Array([...r.map(v => v * s), 0, ...u.map(v => v * s), 0, ...f.map(v => v * s), 0, ...o, 1]);
}
