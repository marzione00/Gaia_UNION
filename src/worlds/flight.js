/** The flight of the ship of the explorer over the whole planet (1.96.0). The ship (src/worlds/lander.js) leaves the
 * ground and flies where the pilot steers it, with the controls of an arcade flight: the nose follows the pointer
 * dragged on the view, or the stick on a touch screen, or the keys; the throttle sets the speed, the afterburner
 * raises it, the brake stops the ship, which then hovers on its vertical thrusters. The model is simple and stated:
 * the speed follows the throttle with a fixed acceleration; climbing costs speed and diving gives it back, in
 * proportion to the gravity of the planet (half of g sin θ, so the climb stays easy); the ship banks into turns; the
 * nose comes back level when the pilot lets it go; near the ground the ship stays at least CLEAR over it and slides
 * along it. Heights are in scene units on the plane of the region (src/worlds/globe.js), as the ground.
 *
 * Headings follow the ship of the explorer: the bow points along (sin h, cos h) in x and z (landerMatrix). */
import { METRE, G0 } from './explorer.js';

/** Speeds in metres a second: top speed with the throttle, with the afterburner, and the vertical speed of the
 * hover; accelerations in m/s²; turn rates in radians a second; pitch limit, bank in a full turn (radians). */
export const FLY = Object.freeze({ top: 220, boost: 420, hover: 25, accel: 40, boostAccel: 70, brake: 60, yaw: 1.05, pitch: .85, pitchMax: 1.2, bank: .75, level: .55, slow: 18 });
/** Least height of the feet of the ship over the ground or the sea (units); the highest flight over the sea
 * (units, about 4.8 km), beyond which the ship can only leave for the orbit; the look-ahead of the warning (s). */
export const CLEAR = 4, CEILING = 3000, WARN_AHEAD = 3;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

/** A new flight at (x, y, z) with heading h, at rest in the air. */
export function newFlight(x, y, z, h) {
    return { x, y, z, h, pitch: 0, roll: 0, speed: 0, vy: 0, throttle: 0, boost: false, warn: false, scrape: false, high: false, yawRate: 0, distance: 0, top: 0 };
}
/** Forward direction of the flight: the bow with its pitch. */
export const noseOf = F => [Math.sin(F.h) * Math.cos(F.pitch), Math.sin(F.pitch), Math.cos(F.h) * Math.cos(F.pitch)];

/** One step of `dt` seconds. `input`: turn (−1 right … 1 left), climb (−1 down … 1 up), throttle (0 … 1, the
 * setting), boost, brake. `env`: ground(x, z) in units, sea (units or null), gravity (in g). Returns the events of the
 * step: 'terreno' when the ship slides on the ground, 'tetto' at the ceiling. */
export function stepFlight(F, input, dt, env) {
    const ev = [], g = (env.gravity ?? 1) * G0, U = METRE, turn = clamp(input.turn || 0, -1, 1), climb = clamp(input.climb || 0, -1, 1);
    F.throttle = clamp(input.throttle ?? F.throttle, 0, 1); F.boost = !!input.boost && !input.brake;
    // Speed (m/s) towards the setting: throttle, afterburner or brake; climbing takes speed, diving gives it.
    const want = input.brake ? 0 : F.boost ? FLY.boost : F.throttle * FLY.top, rate = input.brake ? FLY.brake : F.boost ? FLY.boostAccel : want < F.speed ? FLY.brake * .5 : FLY.accel;
    F.speed += clamp(want - F.speed, -rate * dt, rate * dt);
    F.speed = Math.max(0, F.speed - .5 * g * Math.sin(F.pitch) * dt * (F.speed > FLY.slow ? 1 : 0));
    const hover = F.speed < FLY.slow;
    // Turns: the heading turns with the input, the ship banks into the turn and levels out after it.
    F.yawRate += (turn * FLY.yaw - F.yawRate) * Math.min(1, dt * 4);
    F.h += F.yawRate * dt;
    F.roll += (-F.yawRate / FLY.yaw * FLY.bank * (hover ? .3 : 1) - F.roll) * Math.min(1, dt * 3);
    // The nose: up or down with the input, back to level without it; hovering, the input moves the ship up and down.
    if (hover) { F.pitch += (0 - F.pitch) * Math.min(1, dt * 2); F.vy += (climb * FLY.hover - F.vy) * Math.min(1, dt * 3); }
    else { F.pitch = clamp(F.pitch + (climb ? climb * FLY.pitch * dt : -F.pitch * FLY.level * dt), -FLY.pitchMax, FLY.pitchMax); F.vy += (0 - F.vy) * Math.min(1, dt * 3); }
    const v = F.speed * U, n = noseOf(F), cp = Math.cos(F.pitch);
    const dx = Math.sin(F.h) * cp * v * dt, dz = Math.cos(F.h) * cp * v * dt, dy = (hover ? F.vy * U : Math.sin(F.pitch) * v) * dt;
    F.x += dx; F.z += dz; F.y += dy; F.distance += Math.hypot(dx, dy, dz) / U; F.top = Math.max(F.top, F.speed);
    // The ground and the sea: the ship slides on them, losing a little speed, with the nose raised.
    const floor = Math.max(env.ground(F.x, F.z), env.sea ?? -Infinity) + CLEAR; F.scrape = false;
    if (F.y < floor) { F.y = floor; F.scrape = true; if (F.pitch < 0) F.pitch *= .5; F.speed *= Math.pow(.6, dt); if (F.vy < 0) F.vy = 0; ev.push('terreno'); }
    if (F.y > CEILING) { F.y = CEILING; if (F.pitch > 0) F.pitch *= .5; if (F.vy > 0) F.vy = 0; ev.push('tetto'); }
    F.high = F.y > CEILING * .9;
    // Warning: the ground WARN_AHEAD seconds ahead along the path, above the ship.
    F.warn = false;
    if (!hover && v > 1) for (let t = .5; t <= WARN_AHEAD; t += .5) { const x = F.x + n[0] * v * t, z = F.z + n[2] * v * t, y = F.y + n[1] * v * t; if (y < Math.max(env.ground(x, z), env.sea ?? -Infinity) + CLEAR) { F.warn = true; break; } }
    return ev;
}
/** Angle under the level at which the horizon of a sphere of radius R is seen from `over` units above it. */
export const dipOf = (over, R) => Math.acos(R / (R + Math.max(0, over)));
/** Height of the ship over the ground below it, in metres. */
export const heightOver = (F, env) => Math.max(0, F.y - Math.max(env.ground(F.x, F.z), env.sea ?? -Infinity)) / METRE;
/** The model matrix of the ship in flight: heading, pitch (nose up positive) and roll (positive to the right); with
 * `local`, the frame moved to that point of the hull (the hinge of the ramp). */
export function flightMatrix(F, local = [0, 0, 0]) {
    const ch = Math.cos(F.h), sh = Math.sin(F.h), cp = Math.cos(F.pitch), sp = Math.sin(F.pitch), cr = Math.cos(F.roll), sr = Math.sin(F.roll);
    const Z = [sh * cp, sp, ch * cp], X0 = [ch, 0, -sh], Y0 = [-sh * sp, cp, -ch * sp];
    const X = X0.map((v, i) => v * cr + Y0[i] * sr), Y = Y0.map((v, i) => v * cr - X0[i] * sr);
    const o = [0, 1, 2].map(i => [F.x, F.y, F.z][i] + X[i] * local[0] + Y[i] * local[1] + Z[i] * local[2]);
    return new Float32Array([...X, 0, ...Y, 0, ...Z, 0, ...o, 1]);
}
/** The camera behind the ship: `back` units behind and `up` over it, looking a little ahead; the vertical of the view
 * leans with a share of the bank. */
export function chaseView(F, back = 70, up = 18, down = 0) {
    const ch = Math.cos(F.h), sh = Math.sin(F.h), p = F.pitch * .6;
    // The target lies ahead and above the ship, so the ship sits in the lower part of the view. High over the ground
    // the whole view turns down about the ship by `down` radians, towards the horizon that falls as the ship climbs
    // (dipOf): the ship keeps its place on the screen and the round planet fills the lower part.
    const a = Math.min(1.1, Math.max(0, down)), turn = ([u, w]) => [u * Math.cos(a) + w * Math.sin(a), -u * Math.sin(a) + w * Math.cos(a)];
    const e = turn([-Math.cos(p) * back, up - Math.sin(p) * back]), t = turn([90, up * 1.3 + Math.sin(F.pitch) * 90]);
    const eye = [F.x + sh * e[0], F.y + e[1], F.z + ch * e[0]], target = [F.x + sh * t[0], F.y + t[1], F.z + ch * t[0]];
    const lean = F.roll * .45, upv = [-Math.cos(F.h) * Math.sin(lean), Math.cos(lean), Math.sin(F.h) * Math.sin(lean)];
    return { eye, target, up: upv };
}
