/** One frame of the ship between space and ground. */
import { METRE } from '../../worlds/explorer.js';
import { cruiseAt, cruiseSeconds, DESCENT, descentSpeed, landerState } from '../../worlds/lander.js';
import { world } from '../core/context.js';
import { state, store } from '../core/state.js';
import { exploreReady } from '../core/units.js';
import { turnTo } from '../exploration/record.js';
import { flightFromOrbit, flightTick, startFlight } from '../flight/flight.js';
import { arrival, landerView, leaveShip } from './lander.js';

export function landerTick() {
    const s = world?.surface;
    // A wild region of the planet (1.96.0) has no stations: the ship is there because it flew there.
    if (state.scene !== 'surface' || !exploreReady() || !s.heightAt || (!s.stations?.length && !s.region)) {
        state.landerPose = null;
        state.landerView = null;
        return;
    }
    // The flight from the orbit (1.96.0, VOLA): the ship comes in high over the base, already under the pilot's hands.
    if (state.pendingFlight === state.selected && !s.region && state.avatar) {
        state.pendingFlight = null;
        state.lander = flightFromOrbit(s);
    }
    let L = state.lander;
    if (!L || L.planet !== state.selected || (L.region || 'base') !== (state.region || 'base'))
        L = state.lander = s.region ? null : arrival(s);
    if (!L) {
        state.landerPose = null;
        state.landerView = null;
        return;
    }
    const now = Date.now(),
        g = s.genome.gravity;
    if (L.phase === 'pilot') {
        flightTick(L, s);
        return;
    }
    if (L.phase === 'cruise') {
        const C = L.cruise,
            u = (now - L.t0) / 1000 / C.seconds,
            p = cruiseAt(C, u),
            q = cruiseAt(C, u + 0.02 / C.seconds),
            k = Math.min(1, u / 0.35),
            h = L.h + turnTo(L.h, C.h) * k * k * (3 - 2 * k);
        state.landerPose = {
            planet: L.planet,
            x: p[0],
            y: p[1],
            z: p[2],
            h,
            legs: 0,
            ramp: 0,
            open: 0,
            thrust: 1.05,
            dust: 0,
            drop: L.pose.drop,
            height: p[1] - s.heightAt(p[0], p[2]),
            speed: (q[1] - p[1]) / 0.02,
            run: Math.hypot(q[0] - p[0], q[2] - p[2]) / 0.02,
            left: Math.hypot(C.to[0] - p[0], C.to[2] - p[2])
        };
        // The plants and animals of a wild region (1.96.0) are placed as the ship starts its descent there.
        if (u >= 1) {
            Object.assign(L, {
                x: C.to[0],
                z: C.to[2],
                h: C.h,
                pose: C.pose,
                phase: 'descent',
                t0: now,
                then: 'explore',
                cruise: null
            });
            if (s.region) world.populateRegion();
        }
    } else {
        const st = (L.state = landerState(L, now, g)),
            P = L.pose;
        state.landerPose = {
            planet: L.planet,
            x: L.x,
            y: P.y + st.height,
            z: L.z,
            h: L.h,
            legs: st.legs,
            ramp: P.ramp,
            open: st.ramp,
            thrust: st.thrust,
            dust: st.dust,
            drop: P.drop,
            dustAt: [L.x, P.y, L.z],
            height: st.height,
            speed: st.speed,
            run: 0
        };
        if (st.done) landerDone(L, now, s);
    }
    state.landerView = state.explore && L.cam && state.lander ? landerView(L, s) : null;
}

/** End of a phase: after a descent the ship stands on the ground and the explorer walks down the ramp; after a
 * climb it flies to the point chosen, or the view goes back to the orbit. */
function landerDone(L, now, s) {
    if (L.phase === 'descent') {
        const rec = (store.data.explore[String(L.planet)] ||= { s: [], l: [] });
        rec.t = (rec.t || 0) + 1;
        rec.at = new Date().toISOString();
        store.save();
        L.phase = 'parked';
        delete L.dropH;
        delete L.dropT;
        if (L.then === 'explore') leaveShip(L);
        L.then = null;
        L.cam = false;
    } else if (L.phase === 'ascent' && L.then === 'pilot') {
        startFlight(L);
    } else if (L.phase === 'ascent' && L.then === 'orbit') {
        // Out of the atmosphere (1.95.0): since 1.98.0 the orbit opens under the last image of the climb (toOrbit).
        state.orbitAsk = { planet: L.planet };
    } else if (L.phase === 'ascent' && L.then === 'hop') {
        const D = L.to,
            from = [L.x, L.pose.y + L.state.height, L.z],
            to = [D.x, D.y + DESCENT.metres * METRE, D.z];
        L.cruise = {
            from,
            to,
            v0: L.state.speed,
            v1: -descentSpeed(),
            seconds: cruiseSeconds(Math.hypot(to[0] - from[0], to[2] - from[2])),
            h: D.h,
            pose: D
        };
        L.phase = 'cruise';
        L.t0 = now;
    }
}
