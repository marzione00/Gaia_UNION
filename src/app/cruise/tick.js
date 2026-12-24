/** One frame of the cruiser. */
import { autopilot, CRUISE, stepCruise } from '../../scene/cruise.js';
import { world } from '../core/context.js';
import { input } from '../core/input.js';
import { say } from '../core/messages.js';
import { CRUISER_NAME } from '../core/names.js';
import { state, WORLD_SCENES } from '../core/state.js';
import { resumeAway } from '../navigation/history.js';
import { cruiseTarget, resumeAtPort } from './cruise.js';
import { beginDock, dockable, dockTick } from './dock.js';
import { shuttleTick } from './shuttle.js';

export function cruiseTick() {
    // Back from the planet (1.102.0): once the view of the system has opened, the cruiser waits at the port.
    if (state.resumeCruise && state.scene === 'system' && world.cameraProgress === 1 && !state.cruise) resumeAtPort();
    // The cruiser left for a page (1.104.1), docked or in flight, waits where it was; it is forgotten when the reader
    // goes to another system, and taken back on the way back once the view of its system has opened.
    const A = state.cruiseAway;
    if (A && WORLD_SCENES.includes(state.scene) && state.system !== A.system) state.cruiseAway = null;
    if (
        A &&
        state.resumeAway &&
        state.scene === 'system' &&
        state.system === A.system &&
        world.cameraProgress === 1 &&
        !state.cruise
    )
        resumeAway();
    const CR = state.cruise;
    if (!CR || state.scene !== 'system') {
        if (CR && state.scene !== 'system') state.cruise = null;
        return;
    }
    const C = CR.C,
        dt = Math.min(0.05, (state.lastFrameMs || 16) / 1000),
        key = c => input.held.has(c),
        steer = state.steer || (input.stick && input.stick.push > 0.08 ? input.stick.v : [0, 0]);
    if (CR.dock) {
        if (CR.shuttle) shuttleTick(CR, dt);
        if (state.cruise === CR) dockTick(CR, dt, key, steer);
        return;
    }
    let controls = {
        turn: (key('a') || key('arrowleft') ? 1 : 0) - (key('d') || key('arrowright') ? 1 : 0) - steer[0],
        climb: (key('arrowup') ? 1 : 0) - (key('arrowdown') ? 1 : 0) - steer[1],
        throttle: C.throttle + ((key('w') ? 1 : 0) - (key('s') ? 1 : 0)) * dt * 0.6,
        boost: key('shift') || state.boostHeld != null,
        brake: key(' ') || state.brakeHeld != null
    };
    const T = cruiseTarget(),
        manual =
            Math.abs(controls.turn) > 0.05 ||
            Math.abs(controls.climb) > 0.05 ||
            controls.boost ||
            controls.brake ||
            key('w') ||
            key('s');
    if (CR.auto && (!T || manual)) {
        CR.auto = false;
        if (manual) say('Autopilot disinserito: la nave è tua.');
    }
    // Towards a port with a dock to follow, the autopilot flies to the point in front of its pier.
    const aim =
        T && CR.dockAfter && T.kind === 'porto'
            ? {
                  ...T,
                  position: world.portApproach(state, world.systems[state.system], T.port) || T.position,
                  radius: 0.02
              }
            : T;
    if (CR.auto && T) {
        const a = autopilot(C, aim, world.cruiseTargets || []);
        controls = a;
        if (a.arrived) {
            CR.auto = false;
            if (CR.dockAfter && (T.kind === 'stazione' || T.kind === 'porto')) {
                CR.dockAfter = false;
                if (T.kind === 'stazione' || dockable() === T) {
                    beginDock(T);
                    return;
                }
            }
            say(
                `Il ${CRUISER_NAME} è fermo vicino a ${T.name}.${T.kind === 'pianeta' && T.index != null ? ' ORBIT ti porta intorno al pianeta.' : T.kind === 'stazione' ? ' DOCK lo porta di fianco alla stazione.' : T.kind === 'porto' ? ' DOCK lo porta al molo, davanti al porto.' : ''}`
            );
        }
    }
    if (!CR.auto) CR.dockAfter = false;
    if (CR.wantCruise !== undefined) {
        controls.cruise = CR.wantCruise;
        CR.wantCruise = undefined;
    }
    const ev = stepCruise(C, controls, dt, world.cruiseTargets || []);
    if (ev.includes('carica')) say(`Cruise in carica: ${CRUISE.charge} secondi.`);
    if (ev.includes('crociera'))
        say('Cruise: la nave corre e vira lenta; vicino a pianeti, stazioni e stella torna all’Impulse.');
    if (ev.includes('uscita')) say(`Fuori dal Cruise vicino a ${C.near?.name || 'un corpo del sistema'}.`);
    if (ev.includes('vicino') && !CR.auto)
        say(`Troppo vicino a ${C.near?.name || 'un corpo del sistema'} per il Cruise: allontanati un poco.`);
}
