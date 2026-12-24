/** The flight over a planet: start, one frame of flight, regions, landing, climb to the orbit. */
import { bendStrength } from '../../scene/bend.js';
import { distanceText } from '../../worlds/compass.js';
import { METRE } from '../../worlds/explorer.js';
import {
    airDensity,
    chaseView,
    dipOf,
    entryPath,
    flightModel,
    FLY,
    newFlight,
    plasmaOf,
    RHO_EARTH,
    SPACE,
    stepFlight
} from '../../worlds/flight.js';
import {
    changePlane,
    globe,
    offPlane,
    onPlane,
    RADIUS as GLOBE_RADIUS,
    regionOf as globeRegion
} from '../../worlds/globe.js';
import { cruiseSeconds, currentShip, landingDrop, landingSpot, SHIP_NAME } from '../../worlds/lander.js';
import { planetPhysics } from '../../worlds/planet-physics.js';
import { regionCount, regionName, regionsSeen } from '../../worlds/regioni.js';
import { planetGenomes } from '../../worlds/surface.js';
import { world } from '../core/context.js';
import { input } from '../core/input.js';
import { say } from '../core/messages.js';
import { CRUISER_NAME } from '../core/names.js';
import { num } from '../core/numbers.js';
import { state, store } from '../core/state.js';
import { motionReduced } from '../core/units.js';
import { mothershipHere } from '../core/where.js';
import { baseOf } from '../exploration/record.js';
import { crossfade, skyOf } from '../navigation/crossfade.js';
import { route, updateHash } from '../navigation/routes.js';
import { flightBeacons, noteRegion } from './regions.js';
import { travelTick } from './travel.js';

/** The flight of the ship over the whole planet (1.96.0, src/worlds/flight.js, src/worlds/globe.js). PILOTA takes off
 * with the pilot at the controls; VOLA, from the orbit, brings the ship in high over the base. The ship flies over the
 * region whose plane draws the ground: when it passes into the next region, the zone and the ground of that region
 * are prepared round the point ahead of it and the flight goes on on its plane. ATTERRA chooses a point where the
 * ship can land near the point below it, in the region that holds it, and the ship comes down there; ORBITA climbs to
 * the ceiling and leaves for the orbit. */
export const flightEnv = s => ({
    ground: (x, z) => s.heightAt(x, z),
    sea: s.seaY,
    gravity: s.genome.gravity,
    model: modelOf(s.index)
});

/** The flight by the planet (1.98.0, src/worlds/flight.js): the density of the air at the surface from the pressure,
 * the temperature and the carbon dioxide of the card of the planet (src/worlds/planet-physics.js), and the model of
 * the flight from it and from the gravity; made once a planet. */
const models = new Map();

export function modelOf(i, ship = currentShip()) {
    const key = i + ':' + ship.key;
    if (models.has(key)) return models.get(key);
    // Since 1.99.0 the handling of the ship of the hangar (src/craft/hangar.js) multiplies the model of the planet.
    const p = planetPhysics()[i],
        g = planetGenomes()[i],
        rho = p && !p.exosphere ? airDensity(p.pressure, p.ts, p.co2Share) : 0,
        M = flightModel(g.gravity, rho, ship.handling);
    models.set(key, M);
    return M;
}

/** What the air and the gravity of the planet make of the flight, said when the pilot takes the controls. */
function flightText(i) {
    const M = modelOf(i),
        hover = `motori di sostegno fino a ${Math.round(M.hover)} m/s con gravità ${num(M.gravity, 2)} g.`;
    if (!M.rho)
        return `Senz’aria la nave vira con i soli propulsori di assetto, più lenta e senza inclinarsi; velocità massima ${Math.round(M.top)} m/s, ${hover}`;
    return `Aria di ${num(M.rho, M.rho < 0.1 ? 3 : 2)} kg/m³, ${num(M.rho / RHO_EARTH, M.rho < 0.1 ? 2 : 1)} volte quella della Terra: velocità massima ${Math.round(M.top)} m/s, ${Math.round(M.boost)} con l’afterburner; ${hover}`;
}

/** A ship that takes off (board 'pilot') hands its controls to the pilot at the end of its climb. */
export function startFlight(L) {
    const st = L.state || { height: 0, speed: 0 },
        F = newFlight(L.x, L.pose.y + st.height, L.z, L.h);
    F.vy = st.speed / METRE;
    F.throttle = 0.35;
    Object.assign(L, { phase: 'pilot', cam: true, then: null, region: state.region || 'base' });
    state.flight = { F, focus: [F.x, F.z], over: st.height, leaving: false, next: null, wantLand: false };
    say(`${SHIP_NAME} ai tuoi comandi. ${flightText(state.selected)}`);
}

/** The ship over the base, 1 km high and 1,5 km away, facing the stations, for the flight from the orbit. Since
 * 1.98.0 it gets there from space: it meets the air at SPACE, ENTRY.back units farther from the base along the same
 * line, and comes down on the autopilot along entryPath in ENTRY.seconds, braking from ENTRY.speed to ENTRY.end
 * metres a second; any control gives it to the pilot at once. */
const ENTRY = Object.freeze({ seconds: 15, back: 5000, speed: 1100, end: 160, pitch: -0.35 });

export function flightFromOrbit(s) {
    const b = baseOf(),
        a = 2.3,
        x = b[0] + Math.cos(a) * 950,
        z = b[1] + Math.sin(a) * 950,
        h = Math.atan2(b[0] - x, b[1] - z),
        y = Math.max(s.heightAt(x, z), s.seaY ?? -99) + 640;
    const F = newFlight(x, y, z, h);
    F.speed = 120;
    F.throttle = 0.55;
    if (state.avatar) Object.assign(state.avatar, { aboard: true, x, z, speed: 0, vy: 0 });
    const FL = (state.flight = { F, focus: [x, z], over: 640, leaving: false, next: null, wantLand: false });
    if (motionReduced()) say(`${SHIP_NAME} in volo sopra la base. ${flightText(state.selected)}`);
    else {
        const from = [x - Math.sin(h) * ENTRY.back, SPACE - 50, z - Math.cos(h) * ENTRY.back],
            c = Math.cos(ENTRY.pitch),
            v0 = [Math.sin(h) * c, Math.sin(ENTRY.pitch), Math.cos(h) * c].map(v => v * ENTRY.speed * METRE),
            v1 = [Math.sin(h), 0, Math.cos(h)].map(v => v * ENTRY.end * METRE);
        FL.entry = { path: entryPath(from, [x, y, z], v0, v1, ENTRY.seconds), t0: Date.now() };
        Object.assign(F, { x: from[0], y: from[1], z: from[2], speed: ENTRY.speed });
        say(
            modelOf(state.selected).rho
                ? `Rientro a ${ENTRY.speed.toLocaleString('it-IT')} m/s: l’aria davanti al muso si scalda e frena la nave fin sopra la base. Un comando qualsiasi la passa a te.`
                : `Discesa senz’aria: la nave frena con i motori fin sopra la base. Un comando qualsiasi la passa a te.`
        );
    }
    return {
        planet: state.selected,
        x,
        z,
        h,
        pose: { y, drop: [0, 0, 0, 0], end: [x, y, z], ok: true },
        phase: 'pilot',
        t0: Date.now(),
        then: null,
        cam: true,
        region: 'base'
    };
}

/** One frame of the way down from space: the ship follows the path; at its end, or at the first control of the
 * pilot, the flight is in the pilot's hands. */
function entryStep(FL) {
    const E = FL.entry,
        F = FL.F,
        u = (Date.now() - E.t0) / 1000 / E.path.T,
        p = E.path.at(u),
        v = E.path.velocity(u),
        hv = Math.hypot(v[0], v[2]);
    Object.assign(F, {
        x: p[0],
        y: p[1],
        z: p[2],
        h: Math.atan2(v[0], v[2]),
        pitch: Math.atan2(v[1], hv),
        roll: 0,
        speed: Math.hypot(v[0], v[1], v[2]) / METRE,
        vy: 0,
        yawRate: 0,
        warn: false
    });
    if (u >= 1) endEntry(FL, false);
}

function endEntry(FL, pilot) {
    const F = FL.F;
    FL.entry = null;
    F.throttle = 0.55;
    if (!pilot) {
        F.pitch = 0;
        F.speed = Math.min(F.speed, modelOf(state.selected).top);
    }
    say(`${SHIP_NAME} ai tuoi comandi${pilot ? '' : ' sopra la base'}. ${flightText(state.selected)}`);
}

/** One frame of the flight: the controls (keys, the pointer dragged on the view, the stick on touch screens and the
 * buttons of the panel), the step of the flight, the pose of the ship, the camera behind it and the regions. */
export function flightTick(L, s) {
    const FL = state.flight;
    if (!FL) {
        L.phase = 'parked';
        return;
    }
    const F = FL.F,
        env = flightEnv(s),
        dt = Math.min(0.05, (state.lastFrameMs || 16) / 1000),
        key = c => input.held.has(c);
    const steer = state.steer || (input.stick && input.stick.push > 0.08 ? input.stick.v : [0, 0]);
    const controls = {
        turn: (key('a') || key('arrowleft') ? 1 : 0) - (key('d') || key('arrowright') ? 1 : 0) - steer[0],
        climb: (key('arrowup') ? 1 : 0) - (key('arrowdown') ? 1 : 0) - steer[1],
        throttle: F.throttle + ((key('w') ? 1 : 0) - (key('s') ? 1 : 0)) * dt * 0.6,
        boost: key('shift') || state.boostHeld != null,
        brake: key(' ') || state.brakeHeld != null
    };
    if (FL.leaving) Object.assign(controls, { climb: 1, boost: true, brake: false, turn: 0 });
    // Leaving (1.98.0) the ship climbs to the edge of space with the afterburner of the way up.
    if (FL.leaving) Object.assign(env, { ceiling: SPACE, model: { ...env.model, boost: 1200, boostAccel: 140 } });
    if (
        FL.entry &&
        !FL.leaving &&
        (controls.turn || controls.climb || key('w') || key('s') || controls.boost || controls.brake)
    )
        endEntry(FL, true);
    let ev = [];
    if (FL.entry) entryStep(FL);
    else ev = stepFlight(F, controls, dt, env);
    if (FL.leaving && (ev.includes('tetto') || F.y >= SPACE - 2)) {
        leaveForOrbit();
        return;
    }
    if (ev.includes('terreno') && Date.now() - (FL.scraped || 0) > 5000) {
        FL.scraped = Date.now();
        say('La nave sfiora il terreno: tira su il muso.');
    }
    const ground = Math.max(s.heightAt(F.x, F.z), s.seaY ?? -99),
        v = F.speed * METRE,
        hover = F.speed < FLY.slow && !FL.entry;
    state.landerPose = {
        planet: L.planet,
        flight: true,
        plasma: plasmaOf(env.model.rho, F.speed),
        x: F.x,
        y: F.y,
        z: F.z,
        h: F.h,
        pitch: F.pitch,
        roll: F.roll,
        legs: 0,
        ramp: 0,
        open: 0,
        thrust: FL.entry ? 0 : hover ? 1 : Math.max(0, 0.9 - F.speed / 60),
        exhaust: hover || FL.entry ? 0 : 3 + 9 * F.throttle + (F.boost ? 10 : 0),
        dust: Math.max(0, 1 - (F.y - ground) / 26),
        dustAt: [F.x, ground, F.z],
        drop: [0, 0, 0, 0],
        height: F.y - ground,
        speed: hover ? F.vy * METRE : Math.sin(F.pitch) * v,
        run: Math.cos(F.pitch) * v
    };
    Object.assign(L, { x: F.x, z: F.z, h: F.h });
    L.pose = { ...L.pose, y: F.y, end: [F.x, F.y, F.z] };
    if (state.avatar) Object.assign(state.avatar, { x: F.x, z: F.z, aboard: true });
    const over = F.y - ground,
        k = bendStrength(over),
        far = (state.chaseFar ? 1.8 : 1) * (1 + 0.7 * k),
        view = chaseView(F, 70 * far, 18 * far, (dipOf(over, GLOBE_RADIUS) + 0.05) * 0.85 * k);
    state.landerView = { key: 'pilota', ...view, fov: 0.86 };
    const lead = Math.min(220, v * 0.9);
    FL.focus = [F.x + Math.sin(F.h) * lead, F.z + Math.cos(F.h) * lead];
    FL.over = F.y - ground;
    state.exploreFocus = [F.x, F.z];
    if (FL.travel) travelTick(FL);
    else if (!FL.entry) regionTick(F, L, s);
    flightBeacons();
    if (FL.wantLand && !FL.next && !FL.travel && !FL.entry) requestLanding();
}

/** The regions under the ship: the next one is prepared as soon as the ship is over it, and its plane takes over once
 * ready, when the ship is 0,03 rad past the line between the two middles, or at once when the ship must land there;
 * beyond 0,08 rad the ship waits for it. */
function regionTick(F, L, s) {
    const FL = state.flight,
        here = globeRegion(state.selected, state.region || 'base'),
        p = offPlane(here, F.x, F.z),
        own = globe(state.selected).owner(p);
    if (own.id === here.id) {
        FL.next = null;
        return;
    }
    const ang = Math.acos(Math.max(-1, Math.min(1, p[0] * here.dir[0] + p[1] * here.dir[1] + p[2] * here.dir[2]))),
        mid = here.near / 2;
    if (FL.next?.id !== own.id) {
        const v = F.speed * METRE * 2.5,
            q = onPlane(own, offPlane(here, F.x + Math.sin(F.h) * v, F.z + Math.cos(F.h) * v)) || onPlane(own, p);
        FL.next = { id: own.id, focus: q };
    }
    const ready = world.prepareRegion(state.selected, own.id, FL.next.focus, world.ground?.finest || 0);
    if (ready && (FL.wantLand || ang > mid + 0.03)) switchRegion(here, own);
    else if (!ready && ang > mid + 0.08 && Date.now() - (FL.waitSaid || 0) > 6000) {
        FL.waitSaid = Date.now();
        say('Preparo il terreno della regione successiva.');
    }
}

/** The flight passes to the plane of region `to`: the ship, its heading and the explorer on board are moved there. */
function switchRegion(from, to) {
    const FL = state.flight,
        F = FL.F,
        c = changePlane(from, to, F.x, F.y, F.z, F.h - Math.PI / 2);
    if (!c) return;
    Object.assign(F, { x: c.x, z: c.z, h: c.h + Math.PI / 2 });
    const L = state.lander;
    if (L) Object.assign(L, { x: F.x, z: F.z, h: F.h, region: to.id });
    if (state.avatar) Object.assign(state.avatar, { x: F.x, z: F.z });
    if (state.avatar) state.avatar.rover = null;
    Object.assign(state, {
        region: to.id,
        exploreFocus: [F.x, F.z],
        exploreGoal: null,
        scanTarget: null,
        scanInfo: null,
        zoneMap: null,
        exploreEntry: 0,
        groundFollow: null
    });
    FL.next = null;
    FL.focus = [F.x, F.z];
    if (noteRegion(to.id)) {
        const n = regionsSeen(store.data.explore[String(state.selected)]).over.size;
        say(
            `Nuova regione sorvolata: ${regionName(to.id)}, ${n} di ${regionCount(state.selected)}. La carta del pianeta (M) ne mostra i colori.`
        );
    }
}

/** ATTERRA: the nearest point where the ship can land within about 400 m of the point 40 units ahead of it, in the
 * region that holds the ship; the ship flies there and comes down braking uniformly from its height. */
export function requestLanding() {
    const FL = state.flight,
        L = state.lander,
        s = world.surface;
    if (!FL || !L || !s?.heightAt) return;
    // During the re-entry (1.104.0) LAND takes the ship from the autopilot and lands at once.
    if (FL.entry) {
        endEntry(FL, true);
        FL.wantLand = true;
        return;
    }
    const F = FL.F,
        here = globeRegion(state.selected, state.region || 'base'),
        own = globe(state.selected).owner(offPlane(here, F.x, F.z));
    if (own.id !== here.id) {
        if (!FL.wantLand) say('Preparo la zona di atterraggio sotto la nave.');
        FL.wantLand = true;
        return;
    }
    FL.wantLand = false;
    const ax = F.x + Math.sin(F.h) * 40,
        az = F.z + Math.cos(F.h) * 40,
        P = landingSpot(s, ax, az, F.h, 250);
    if (!P) {
        say('Nessun punto adatto entro 400 m: acqua, pendii troppo ripidi o costruzioni. Vola oltre e riprova.');
        return;
    }
    const D = landingDrop(Math.max(0, F.y - P.y)),
        from = [F.x, F.y, F.z],
        to = [P.x, P.y + D.H, P.z],
        vy = F.speed < FLY.slow ? F.vy * METRE : Math.sin(F.pitch) * F.speed * METRE;
    Object.assign(L, {
        phase: 'cruise',
        t0: Date.now(),
        then: 'explore',
        x: F.x,
        z: F.z,
        h: F.h,
        dropH: D.H,
        dropT: D.T,
        cruise: {
            from,
            to,
            v0: vy,
            v1: -D.v,
            seconds: cruiseSeconds(Math.hypot(to[0] - from[0], to[2] - from[2])),
            h: P.h,
            pose: P
        }
    });
    state.flight = null;
    state.steer = null;
    state.chart = null;
    noteRegion(state.region || 'base', 'u');
    const b = s.field?.biomeAt?.(P.x, P.z)?.name;
    say(
        `Atterraggio a ${distanceText(Math.hypot(P.x - F.x, P.z - F.z))}${b ? ', ' + b.toLowerCase() : ''}: la nave frena da ${Math.round(D.H / METRE)} m di quota.`
    );
}

/** ORBITA, ← or Esc in flight: the ship climbs to the ceiling with the afterburner and leaves for the orbit. */
export function leaveFlight() {
    const FL = state.flight;
    if (!FL || FL.leaving) return;
    FL.leaving = true;
    say('La nave sale verso l’orbita con l’afterburner.');
}

function leaveForOrbit() {
    state.orbitAsk = { planet: state.lander?.planet ?? state.selected, flight: true };
}

/** The orbit after a climb (1.98.0), at the start of the next frame, while the image of the climb is still there to
 * keep: the camera starts near the planet and pulls back (S.rise) under that image; with the motion reduced, or
 * where the image cannot be kept, the veil of 1.95.0. */
export function toOrbit(now) {
    const A = state.orbitAsk;
    state.orbitAsk = null;
    if (!A) return;
    const kept = crossfade();
    if (state.avatar) state.avatar.aboard = false;
    Object.assign(state, {
        lander: null,
        landerPose: null,
        landerView: null,
        flight: null,
        steer: null,
        region: 'base',
        chart: null,
        flightBeacons: null
    });
    route('orbit');
    if (mothershipHere())
        say(
            `Il ${CRUISER_NAME} ti aspetta al ${state.mothership.name}: RETURN TO ${CRUISER_NAME.toUpperCase()} riporta la nave nella sua baia.`
        );
    if (motionReduced()) return;
    if (kept) {
        state.rise = { t0: now };
        state.diveU = 1;
    } else state.arrive = { t0: now, color: skyOf(A.planet) };
}

/** The surface opens with the ship in flight (1.96.0); since 1.98.0 it comes down from space (flightFromOrbit). */
export function flyNow() {
    state.pendingFlight = state.selected;
    state.region = 'base';
    state.lander = null;
    route('surface', { selected: state.selected, explore: true });
    state.exploreCard = false;
    updateHash();
}
