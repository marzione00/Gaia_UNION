/** The cruiser in a system: command, targets, autopilot. */
import { shipOf } from '../../craft/hangar.js';
import { CRUISE, nearest, newCruise, startDock, stepDock } from '../../scene/cruise.js';
import { bodyAtTime } from '../../scene/systems.js';
import { displayRadius } from '../../scene/world/constants.js';
import { world } from '../core/context.js';
import { say } from '../core/messages.js';
import { CRUISER_NAME } from '../core/names.js';
import { state } from '../core/state.js';
import { selectIndex } from '../core/units.js';
import { crossfade } from '../navigation/crossfade.js';
import { resumeAway } from '../navigation/history.js';
import { route, stopFollow } from '../navigation/routes.js';

export function startCruise() {
    const system = world.systems[state.system];
    if (!system || world.cameraProgress < 1) return;
    if (state.follow) stopFollow();
    // The cruiser left at a port with the shuttle on the planet (1.102.0) is found there, and the shuttle comes back.
    if (state.mothership?.system === state.system) {
        resumeAtPort();
        return;
    }
    if (state.cruiseAway?.system === state.system) {
        resumeAway();
        return;
    }
    const body = system.bodies.find(b => b.index === state.selected) || system.bodies[0],
        at = bodyAtTime(body, state.time),
        p = at.position,
        r = displayRadius(at);
    const out =
            Math.hypot(p[0], p[2]) > 1e-6
                ? [p[0] / Math.hypot(p[0], p[2]), 0, p[2] / Math.hypot(p[0], p[2])]
                : [1, 0, 0],
        d = r * CRUISE.drop + 0.5;
    const start = [p[0] + out[0] * d, p[1] + 0.18, p[2] + out[2] * d],
        h = Math.atan2(-out[0], -out[2]) + 0.55;
    state.cruise = {
        C: newCruise(start, h),
        target: body.explorable ? 'pianeta:' + body.slot : null,
        auto: false,
        marks: []
    };
    say(
        `Il ${CRUISER_NAME} è ai tuoi comandi vicino a ${body.profile?.name || 'questo pianeta'}. Le distanze della mappa del sistema sono ridotte, così il volo dura secondi; CRUISE serve per i tratti lunghi.`
    );
}

export const targetKey = t =>
    t.kind === 'stella'
        ? 'stella'
        : t.kind === 'pianeta'
          ? 'pianeta:' + t.slot
          : t.kind === 'porto'
            ? 'porto:' + t.port
            : 'stazione:' + t.station;

export const cruiseTarget = () => (world.cruiseTargets || []).find(t => targetKey(t) === state.cruise?.target) || null;

/** CROCIERA, C: the cruise drive on, or off. */
export function toggleCruiseDrive() {
    const CR = state.cruise;
    if (CR) CR.wantCruise = CR.C.drive === 'impulso';
}

/** BERSAGLIO, T: the next target, from the nearest outwards. */
export function nextTarget() {
    const CR = state.cruise,
        list = world.cruiseTargets || [];
    if (!CR || !list.length) return;
    const p = CR.C.p,
        sorted = [...list].sort(
            (a, b) =>
                Math.hypot(...a.position.map((v, i) => v - p[i])) - Math.hypot(...b.position.map((v, i) => v - p[i]))
        );
    const k = sorted.findIndex(t => targetKey(t) === CR.target);
    CR.target = targetKey(sorted[(k + 1) % sorted.length]);
    CR.auto = false;
}

/** AUTOPILOT, G: towards the target, and off again. */
export function toggleAutopilot() {
    const CR = state.cruise;
    if (!CR) return;
    if (!cruiseTarget()) {
        say('Scegli prima un target con TARGET o toccandolo nella vista.');
        return;
    }
    CR.auto = !CR.auto;
    if (CR.auto) say(`Autopilot verso ${cruiseTarget().name}.`);
}

/** The planet with units the cruiser is stopped near, if any: within twice the drop distance, slow. */
export function orbitNear() {
    const CR = state.cruise;
    if (!CR) return null;
    const n = nearest(
        (world.cruiseTargets || []).filter(t => t.kind === 'pianeta' && t.index != null),
        CR.C.p
    );
    return n && n.radii < CRUISE.drop * 2 && CR.C.speed < 0.4 ? n.body : null;
}

/** IN ORBITA, O: the cruiser stops round the planet and the view goes to its orbit, without a cut (1.98.0). */
export function cruiseToOrbit() {
    if (state.cruise?.dock) return;
    const t = orbitNear();
    if (!t) return;
    crossfade();
    state.cruiseAway = { cruise: state.cruise, system: state.system, orbit: t.index };
    state.cruise = null;
    selectIndex(t.index);
    route('orbit', { selected: t.index });
}

export function stopCruise() {
    state.cruise = null;
    state.steer = null;
}

export function cruiseTap(x, y) {
    const m = state.cruise?.marks?.find(q => Math.abs(x - q.x) < q.r && Math.abs(y - q.y) < q.r);
    if (m) {
        state.cruise.target = m.key;
        state.cruise.auto = false;
    }
}

/** The cruiser docked at the port of the mothership, with the shuttle on its way up from the planet. */
export function resumeAtPort() {
    const M = state.mothership;
    state.resumeCruise = null;
    if (!M || M.system !== state.system) return;
    const system = world.systems[state.system],
        site = world.portSite(state, system, M.port);
    if (!site) return;
    const C = newCruise(site.position, 0),
        D = { ...startDock(C, site), station: undefined, port: M.port, index: M.index, name: M.name };
    Object.assign(D, { phase: 'attraccato', t: 0, tube: 1 });
    stepDock(D, C, 0, site);
    state.cruise = {
        C,
        target: null,
        auto: false,
        marks: [],
        dock: D,
        shuttle: { mode: 'risalita', u: 1, key: M.ship, slot: M.port, index: M.index }
    };
    say(`La nave ${shipOf(M.ship).name} risale dal pianeta verso la baia del ${CRUISER_NAME}, al ${M.name}.`);
}
