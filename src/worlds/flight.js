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
export const FLY = Object.freeze({
    top: 220,
    boost: 420,
    hover: 25,
    accel: 40,
    boostAccel: 70,
    brake: 60,
    yaw: 1.05,
    pitch: 0.85,
    pitchMax: 1.2,
    bank: 0.75,
    level: 0.55,
    slow: 18
});
/** Least height of the feet of the ship over the ground or the sea (units); the highest flight over the sea
 * (units, about 4.8 km), beyond which the ship can only leave for the orbit; the look-ahead of the warning (s). */
export const CLEAR = 4,
    CEILING = 3000,
    WARN_AHEAD = 3;
/** The edge of space of the scene (1.98.0): the height (units, about 8.9 km) where the ship meets the orbit, on the way
 * down and on the way up. */
export const SPACE = 5600;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

/** The flight by the planet (1.98.0). The air: density at the sea level of the Earth (kg/m³) and the dynamic
 * pressure ½ρv² of that air at 120 m/s (Pa), at which the wings and fins of the ship steer it fully. The engines:
 * the hover thrusters lift twice the weight of the ship on the Earth (THRUST). Without air the ship turns on its
 * reaction thrusters alone, RCS of the turn rate of the wings, and flies flat, without banking. */
export const RHO_EARTH = 1.225,
    Q_REF = 0.5 * RHO_EARTH * 120 * 120,
    THRUST = 2,
    RCS = 0.45;
/** Density of the air at the surface of a planet, ρ = P·M / (R·T), from its pressure (bar), temperature (K) and the
 * share of carbon dioxide, the rest of the air taken as nitrogen (molar masses 0.044 and 0.028 kg/mol); 0 without
 * air. */
export function airDensity(bar, kelvin, co2 = 0) {
    if (!(bar > 0) || !(kelvin > 0)) return 0;
    const M = 0.028 * (1 - co2) + 0.044 * co2;
    return (bar * 1e5 * M) / (8.314 * kelvin);
}
/** The flight model of a planet from its gravity (in g) and the density of its air (kg/m³). Top speeds: thrust and
 * drag balance where ½ρv² stays the same, so v goes as ρ^(−1/2); the arcade flight softens this to ρ^(−1/3), between
 * 150 and 420 m/s, and without air the flight computer holds 420 m/s. The vertical speed of the hover follows the
 * margin of the thrusters over the weight, THRUST/g − 1, between 6 and 40 m/s. */
export function flightModel(gravity = 1, rho = RHO_EARTH, H = null) {
    const air = rho / RHO_EARTH,
        base = air > 0 ? clamp(FLY.top * Math.cbrt(1 / air), 150, 420) : 420,
        margin = THRUST / Math.max(0.05, gravity) - 1;
    // The handling of the ship of the hangar (1.99.0, src/craft/hangar.js) multiplies speeds, turns and the hover.
    const h = H || {},
        k = (name, v) => v * (h[name] ?? 1),
        top = k('top', base);
    return {
        gravity,
        rho,
        air,
        top,
        boost: k('boost', Math.min(700, base * 1.9)),
        hover: k('hover', clamp(FLY.hover * margin, 6, 40)),
        margin,
        yaw: k('yaw', FLY.yaw),
        accel: k('accel', FLY.accel),
        boostAccel: k('accel', FLY.boostAccel)
    };
}
/** Share of the turn rate and of the bank that the air gives at speed v (m/s): ½ρv² against Q_REF, at most 1. */
export const aeroShare = (rho, v) => Math.min(1, (0.5 * rho * v * v) / Q_REF);
/** The default model, an Earth-like planet, for flights without one. */
const EARTH = flightModel(1, RHO_EARTH);

/** A new flight at (x, y, z) with heading h, at rest in the air. */
export function newFlight(x, y, z, h) {
    return {
        x,
        y,
        z,
        h,
        pitch: 0,
        roll: 0,
        speed: 0,
        vy: 0,
        throttle: 0,
        boost: false,
        warn: false,
        scrape: false,
        high: false,
        yawRate: 0,
        distance: 0,
        top: 0
    };
}
/** Forward direction of the flight: the bow with its pitch. */
export const noseOf = F => [Math.sin(F.h) * Math.cos(F.pitch), Math.sin(F.pitch), Math.cos(F.h) * Math.cos(F.pitch)];

/** One step of `dt` seconds. `input`: turn (−1 right … 1 left), climb (−1 down … 1 up), throttle (0 … 1, the
 * setting), boost, brake. `env`: ground(x, z) in units, sea (units or null), gravity (in g). Returns the events of the
 * step: 'terreno' when the ship slides on the ground, 'tetto' at the ceiling. */
export function stepFlight(F, input, dt, env) {
    const ev = [],
        g = (env.gravity ?? 1) * G0,
        U = METRE,
        turn = clamp(input.turn || 0, -1, 1),
        climb = clamp(input.climb || 0, -1, 1),
        M = env.model || EARTH,
        ceiling = env.ceiling ?? CEILING;
    F.throttle = clamp(input.throttle ?? F.throttle, 0, 1);
    F.boost = !!input.boost && !input.brake;
    // Speed (m/s) towards the setting: throttle, afterburner or brake; climbing takes speed, diving gives it.
    const want = input.brake ? 0 : F.boost ? M.boost : F.throttle * M.top,
        rate = input.brake
            ? FLY.brake
            : F.boost
              ? M.boostAccel
              : want < F.speed
                ? FLY.brake * 0.5
                : (M.accel ?? FLY.accel);
    F.speed += clamp(want - F.speed, -rate * dt, rate * dt);
    F.speed = Math.max(0, F.speed - 0.5 * g * Math.sin(F.pitch) * dt * (F.speed > FLY.slow ? 1 : 0));
    const hover = F.speed < FLY.slow;
    // Turns: the heading turns with the input, the ship banks into the turn and levels out after it. The air gives
    // the turn its full rate and the bank (aeroShare); the reaction thrusters give RCS of it at any speed.
    const a = M.rho > 0 ? aeroShare(M.rho, F.speed) : 0,
        full = M.yaw ?? FLY.yaw,
        yaw = full * (RCS + (1 - RCS) * a);
    F.aero = a;
    F.yawRate += (turn * yaw - F.yawRate) * Math.min(1, dt * 4);
    F.h += F.yawRate * dt;
    F.roll += ((-F.yawRate / full) * FLY.bank * a * (hover ? 0.3 : 1) - F.roll) * Math.min(1, dt * 3);
    // The nose: up or down with the input, back to level without it; hovering, the input moves the ship up and down.
    if (hover) {
        F.pitch += (0 - F.pitch) * Math.min(1, dt * 2);
        F.vy += (climb * M.hover - F.vy) * Math.min(1, dt * 3);
    } else {
        F.pitch = clamp(
            F.pitch + (climb ? climb * FLY.pitch * dt : -F.pitch * FLY.level * dt),
            -FLY.pitchMax,
            FLY.pitchMax
        );
        F.vy += (0 - F.vy) * Math.min(1, dt * 3);
    }
    const v = F.speed * U,
        n = noseOf(F),
        cp = Math.cos(F.pitch);
    const dx = Math.sin(F.h) * cp * v * dt,
        dz = Math.cos(F.h) * cp * v * dt,
        dy = (hover ? F.vy * U : Math.sin(F.pitch) * v) * dt;
    F.x += dx;
    F.z += dz;
    F.y += dy;
    F.distance += Math.hypot(dx, dy, dz) / U;
    F.top = Math.max(F.top, F.speed);
    // The ground and the sea: the ship slides on them, losing a little speed, with the nose raised.
    const floor = Math.max(env.ground(F.x, F.z), env.sea ?? -Infinity) + CLEAR;
    F.scrape = false;
    if (F.y < floor) {
        F.y = floor;
        F.scrape = true;
        if (F.pitch < 0) F.pitch *= 0.5;
        F.speed *= Math.pow(0.6, dt);
        if (F.vy < 0) F.vy = 0;
        ev.push('terreno');
    }
    if (F.y > ceiling) {
        F.y = ceiling;
        if (F.pitch > 0) F.pitch *= 0.5;
        if (F.vy > 0) F.vy = 0;
        ev.push('tetto');
    }
    F.high = F.y > CEILING * 0.9 && ceiling <= CEILING;
    // Warning: the ground WARN_AHEAD seconds ahead along the path, above the ship.
    F.warn = false;
    if (!hover && v > 1)
        for (let t = 0.5; t <= WARN_AHEAD; t += 0.5) {
            const x = F.x + n[0] * v * t,
                z = F.z + n[2] * v * t,
                y = F.y + n[1] * v * t;
            if (y < Math.max(env.ground(x, z), env.sea ?? -Infinity) + CLEAR) {
                F.warn = true;
                break;
            }
        }
    return ev;
}
/** Angle under the level at which the horizon of a sphere of radius R is seen from `over` units above it. */
export const dipOf = (over, R) => Math.acos(R / (R + Math.max(0, over)));
/** Height of the ship over the ground below it, in metres. */
export const heightOver = (F, env) => Math.max(0, F.y - Math.max(env.ground(F.x, F.z), env.sea ?? -Infinity)) / METRE;
/** The model matrix of the ship in flight: heading, pitch (nose up positive) and roll (positive to the right); with
 * `local`, the frame moved to that point of the hull (the hinge of the ramp). */
export function flightMatrix(F, local = [0, 0, 0]) {
    const ch = Math.cos(F.h),
        sh = Math.sin(F.h),
        cp = Math.cos(F.pitch),
        sp = Math.sin(F.pitch),
        cr = Math.cos(F.roll),
        sr = Math.sin(F.roll);
    const Z = [sh * cp, sp, ch * cp],
        X0 = [ch, 0, -sh],
        Y0 = [-sh * sp, cp, -ch * sp];
    const X = X0.map((v, i) => v * cr + Y0[i] * sr),
        Y = Y0.map((v, i) => v * cr - X0[i] * sr);
    const o = [0, 1, 2].map(i => [F.x, F.y, F.z][i] + X[i] * local[0] + Y[i] * local[1] + Z[i] * local[2]);
    return new Float32Array([...X, 0, ...Y, 0, ...Z, 0, ...o, 1]);
}
/** The camera behind the ship: `back` units behind and `up` over it, looking a little ahead; the vertical of the view
 * leans with a share of the bank. */
export function chaseView(F, back = 70, up = 18, down = 0) {
    const ch = Math.cos(F.h),
        sh = Math.sin(F.h),
        p = F.pitch * 0.6;
    // The target lies ahead and above the ship, so the ship sits in the lower part of the view. High over the ground
    // the whole view turns down about the ship by `down` radians, towards the horizon that falls as the ship climbs
    // (dipOf): the ship keeps its place on the screen and the round planet fills the lower part.
    const a = Math.min(1.1, Math.max(0, down)),
        turn = ([u, w]) => [u * Math.cos(a) + w * Math.sin(a), -u * Math.sin(a) + w * Math.cos(a)];
    const e = turn([-Math.cos(p) * back, up - Math.sin(p) * back]),
        t = turn([90, up * 1.3 + Math.sin(F.pitch) * 90]);
    const eye = [F.x + sh * e[0], F.y + e[1], F.z + ch * e[0]],
        target = [F.x + sh * t[0], F.y + t[1], F.z + ch * t[0]];
    const lean = F.roll * 0.45,
        upv = [-Math.cos(F.h) * Math.sin(lean), Math.cos(lean), Math.sin(F.h) * Math.sin(lean)];
    return { eye, target, up: upv };
}

/** The way down from the orbit (1.98.0): a Hermite curve from `from` to `to` (points in units), leaving along the
 * velocity v0 and arriving along v1 (units a second), in T seconds. `at(u)` gives the point at the share u of the
 * time, `velocity(u)` its velocity in units a second. */
export function entryPath(from, to, v0, v1, T) {
    const at = u => {
        const t = clamp(u, 0, 1),
            t2 = t * t,
            t3 = t2 * t,
            a = 2 * t3 - 3 * t2 + 1,
            b = t3 - 2 * t2 + t,
            c = -2 * t3 + 3 * t2,
            d = t3 - t2;
        return [0, 1, 2].map(k => a * from[k] + b * T * v0[k] + c * to[k] + d * T * v1[k]);
    };
    const velocity = u => {
        const t = clamp(u, 0, 1),
            t2 = t * t,
            a = 6 * t2 - 6 * t,
            b = 3 * t2 - 4 * t + 1,
            c = -6 * t2 + 6 * t,
            d = 3 * t2 - 2 * t;
        return [0, 1, 2].map(k => (a * from[k] + c * to[k]) / T + b * v0[k] + d * v1[k]);
    };
    return { from, to, T, at, velocity };
}
/** Glow of the air heated in front of the nose: from the density of the air (kg/m³) and the speed (m/s); 0 below
 * 250 m/s or without air, 1 for air as dense as the Earth's at 750 m/s and beyond. */
export const plasmaOf = (rho, v) => clamp(Math.min(1.5, rho / RHO_EARTH) * clamp((v - 250) / 500, 0, 1), 0, 1);
