/** The ship on the ground: ramp, boarding, take-off. */
import { newExplorer, travelTo } from '../../worlds/explorer.js';
import { BOARD, landingSpot, SHIP_NAME } from '../../worlds/lander.js';
import { world } from '../core/context.js';
import { say } from '../core/messages.js';
import { state } from '../core/state.js';
import { baseOf } from '../exploration/record.js';

/** The ship of the explorer (1.75.0, src/worlds/lander.js). Each time the surface is reached from space it comes
 * down on the pad of the base; it stays where it lands while the planet is open. The explorer boards it to fly to
 * another point of the zone, chosen on the map of the zone, or back to the orbit. S.lander holds the flight, from
 * which landerTick makes, at every frame, the pose that the scene draws (S.landerPose) and, during the flights the
 * explorer makes, the camera that follows them (S.landerView). */
export function arrival(s) {
    const pad = s.pad,
        b = baseOf(),
        at = pad ? [pad.x, pad.z] : [b[0] - 90, b[1] - 120],
        h = Math.atan2(at[0] - b[0], at[1] - b[1]);
    const P = landingSpot(s, at[0], at[1], h, 260);
    if (!P) return null;
    return {
        planet: state.selected,
        x: P.x,
        z: P.z,
        h: P.h,
        pose: P,
        phase: state.paused ? 'parked' : 'descent',
        t0: Date.now(),
        then: null,
        cam: false
    };
}

/** The camera of the flights: on the ground beside the ship for the climb and the descent, looking up at it,
 * and behind it during the flight. */
export function landerView(L, s) {
    const P = state.landerPose;
    if (!P) return null;
    if (L.phase === 'cruise') {
        const C = L.cruise,
            dx = C.to[0] - C.from[0],
            dz = C.to[2] - C.from[2],
            n = Math.hypot(dx, dz) || 1,
            bx = dx / n,
            bz = dz / n;
        return {
            key: 'volo',
            eye: [P.x - bx * 85 + bz * 28, P.y + 32, P.z - bz * 85 - bx * 28],
            target: [P.x + bx * 20, P.y + 2, P.z + bz * 20],
            fov: 0.74
        };
    }
    const rx = Math.cos(L.h),
        rz = -Math.sin(L.h),
        fx = Math.sin(L.h),
        fz = Math.cos(L.h),
        gx = L.x + rx * 64 + fx * 34,
        gz = L.z + rz * 64 + fz * 34,
        gy = Math.max(s.heightAt(gx, gz), s.seaY ?? -99) + 6;
    return {
        key: L.phase === 'ascent' ? 'salita' : 'discesa',
        eye: [gx, gy, gz],
        target: [L.x, Math.min(P.y + 8, gy + 240), L.z],
        fov: 0.8
    };
}

/** The explorer walks down the ramp and on past the stern, then turns to look at the ship; the rover parks beside it. */
export function leaveShip(L) {
    const A = state.avatar,
        env = world.explorerEnv?.();
    if (!A || !env) return;
    A.aboard = false;
    A.mode = 'piedi';
    const e = L.pose.end,
        bx = -Math.sin(L.h),
        bz = -Math.cos(L.h);
    // The rover travels in the hold (1.96.0): after a flight to another region it is parked again beside the ship.
    if (!A.rover) A.rover = newExplorer(e[0], e[2], L.h, env, 9).rover;
    // It walks on while the ground is free and has no step higher than 0.9 units, at most 14 units.
    let out = [e[0], e[2]];
    for (let d = 1; d <= 14; d++) {
        const x = e[0] + bx * d,
            z = e[2] + bz * d;
        if (
            env.blocked(x, z) ||
            Math.abs(env.ground(x, z) - env.ground(...out)) > 0.9 ||
            (env.sea !== null && env.ground(x, z) < env.sea)
        )
            break;
        out = [x, z];
    }
    if (!travelTo(A, out[0], out[1], env, 0)) travelTo(A, e[0], e[2], env, 0);
    A.h = A.cam = Math.atan2(-(L.z - A.z), L.x - A.x);
    state.exploreFocus = [A.x, A.z];
    state.chaseYaw = state.yaw;
    state.exploreGoal = null;
    say(`${SHIP_NAME} a terra: l’esploratore scende dalla rampa.`);
}

/** The explorer boards the ship, which takes off for the orbit (then 'orbit') or for the pose `dest` (then 'hop'). */
export function board(then, dest = null) {
    const L = state.lander;
    if (!L || L.phase !== 'parked') return false;
    const A = state.avatar;
    if (A) Object.assign(A, { aboard: true, x: L.x, z: L.z, speed: 0, vy: 0 });
    Object.assign(L, { phase: 'ascent', t0: Date.now(), then, to: dest, cam: true });
    Object.assign(state, { exploreGoal: null, scanTarget: null, scanInfo: null, groundFollow: null });
    return true;
}

/** Distance of the explorer from the end of the ramp of a ship standing on the ground, or null. */
export const shipGap = () => {
    const A = state.avatar,
        L = state.lander;
    return A && !A.aboard && L?.phase === 'parked' && L.planet === state.selected
        ? Math.hypot(A.x - L.pose.end[0], A.z - L.pose.end[2])
        : null;
};

/** The button of the ship: DECOLLA by the ramp, otherwise NAVE, a quick travel to the ramp. */
export function shipAction() {
    const A = state.avatar,
        L = state.lander,
        gap = shipGap(),
        env = world.explorerEnv?.();
    if (!A || !L || A.aboard || !env) return;
    if (L.phase !== 'parked') {
        say('La nave sta ancora atterrando.');
        return;
    }
    if (gap < BOARD) {
        board('orbit');
        say(`Decollo: i motori danno una spinta doppia del peso e la ${SHIP_NAME} sale verso l’orbita.`);
        return;
    }
    if (travelTo(A, L.pose.end[0], L.pose.end[2], env, 3)) {
        state.exploreGoal = null;
        state.chaseYaw = state.yaw;
        say('Di ritorno alla nave.');
    }
}

export const shipLabel = () => {
    const g = shipGap();
    return g !== null && g < BOARD ? 'TAKE OFF' : 'SHIP';
};
