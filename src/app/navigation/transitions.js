/** The journeys between orbit and surface: the dive, the climb and the veil drawn over them. */
import { clamp, color } from '../../renderer/math.js';
import { renderer, world } from '../core/context.js';
import { state } from '../core/state.js';
import { exploreReady, motionReduced } from '../core/units.js';
import { flyNow, toOrbit } from '../flight/flight.js';
import { sounds } from '../sound/sounds.js';
import { crossfade, RISE_MS, skyOf } from './crossfade.js';
import { route } from './routes.js';

const DIVE_MS = 1300,
    ARRIVE_MS = 900;

/** From the orbit to the surface in one movement: the camera falls towards the planet; since 1.98.0 the last image
 * of the dive stays on screen and dissolves into the surface (crossfade), without the veil of the colour of the
 * sky of 1.95.0, which remains where the image cannot be kept. With `fly` the surface opens with the ship coming down
 * from space (flyNow). */
export function descend(fly = false) {
    if (motionReduced() || state.dive) {
        if (fly) flyNow();
        else route('surface');
        return;
    }
    state.dive = { t0: performance.now(), planet: state.selected, fly };
    sounds.sweep(false, DIVE_MS / 1000 + 0.4);
}

export function cinemaTick(now) {
    if (state.orbitAsk) toOrbit(now);
    if (state.dive) {
        // S.cinemaHold (a number from 0 to 1) stops the journeys at one point, for the screenshots of the checks.
        const u = state.cinemaHold ?? (now - state.dive.t0) / DIVE_MS;
        state.diveU = clamp(u, 0, 1);
        if (state.scene !== 'orbit') {
            state.dive = null;
            state.diveU = 0;
        } else if (u >= 1) {
            const d = state.dive;
            state.dive = null;
            const kept = crossfade();
            state.diveU = 0;
            if (d.fly) flyNow();
            else route('surface');
            if (!kept) state.arrive = { t0: now, color: skyOf(d.planet) };
            sounds.play('arrive');
        }
    }
    // Up from the surface (1.98.0): the orbit opens with the camera near the planet, which pulls back to its place.
    if (state.rise) {
        const u = (now - state.rise.t0) / RISE_MS;
        if (state.scene !== 'orbit' || u >= 1) {
            state.rise = null;
            state.diveU = 0;
        } else state.diveU = Math.pow(1 - u, 1.6);
    }
    // The veil, and the image of the passage, wait for the zone while it is still being prepared, at most four seconds.
    if (state.arrive && state.scene === 'surface' && !exploreReady() && now - state.arrive.t0 < 4000)
        state.arrive.hold = now;
    if (state.dissolve && state.scene === 'surface' && !exploreReady() && now - state.dissolve.t0 < 4000)
        state.dissolve.hold = now;
    // The jump between the map and a system: a sweep of noise when it starts.
    const tr = !!world.travelling;
    if (tr && !state.wasTravelling) sounds.sweep(state.scene === 'system', 1.6);
    state.wasTravelling = tr;
}

export function cinema() {
    const now = performance.now(),
        w = renderer.w,
        h = renderer.h;
    // Hyperspace between the map and a system: streaks of light from the centre, strongest halfway through.
    if (world.travelling && !motionReduced()) {
        const k = Math.pow(Math.sin(Math.PI * world.cameraProgress), 1.4),
            half = Math.hypot(w, h) / 2;
        if (k > 0.02)
            for (let i = 0; i < 96; i++) {
                const a = i * 2.39996,
                    r0 = (0.1 + (((i * 37) % 100) / 100) * 0.55) * half,
                    len = k * (30 + ((i * 53) % 100) * 2.2),
                    c = Math.cos(a),
                    s = Math.sin(a),
                    x = w / 2 + c * r0,
                    y = h / 2 + s * r0;
                renderer.line(
                    [x, y],
                    [x + c * len, y + s * len],
                    color(i % 3 ? '#cfe3ff' : '#9fe0bf', 0.16 * k + (0.14 * k * ((i * 13) % 5)) / 5),
                    1.1 + (i % 4) * 0.35
                );
            }
    }
    // The veil of the dive (1.95.0) stays light since 1.98.0, when the last image dissolves into the surface.
    if (state.dive) {
        const c = skyOf(state.dive.planet),
            u = state.diveU || 0;
        renderer.rect(0, 0, w, h, [c[0], c[1], c[2], Math.pow(u, 3) * (renderer.snapshot ? 0.35 : 1)]);
    }
    if (state.arrive) {
        const v = state.cinemaHold ?? 1 - (now - (state.arrive.hold || state.arrive.t0)) / ARRIVE_MS;
        if (v <= 0) state.arrive = null;
        else {
            const c = state.arrive.color;
            renderer.rect(0, 0, w, h, [c[0], c[1], c[2], v * v]);
        }
    }
    if (state.dissolve) {
        const v = 1 - (now - (state.dissolve.hold || state.dissolve.t0)) / state.dissolve.ms;
        if (v <= 0) state.dissolve = null;
        else renderer.drawSnapshot(v * v * (3 - 2 * v));
    }
}
