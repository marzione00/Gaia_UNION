/** The levels of the map (galaxy, system, orbit, surface): the view one level up, the way back to it and the zoom that climbs. */
import { clamp } from '../../renderer/math.js';
import { parentOf, zoomStep } from '../../scene/levels.js';
import { AREAS } from '../../scene/systems.js';
import { FOLLOW_LIMITS, FOLLOW_ZOOM } from '../../scene/world/constants.js';
import { atlas, frontiera, scenaFrontiera, world } from '../core/context.js';
import { say } from '../core/messages.js';
import { CRUISER_NAME } from '../core/names.js';
import { hover, state } from '../core/state.js';
import { selected } from '../core/units.js';
import { mappaFrontiera, moored, mothershipHere, orbitFromCruiser, pageBack } from '../core/where.js';
import { stopCruise } from '../cruise/cruise.js';
import { leaveDock } from '../cruise/dock.js';
import { returnToCruiser } from '../cruise/shuttle.js';
import { stopExplore } from '../exploration/explorer.js';
import { leaveFlight } from '../flight/flight.js';
import { backName, goBack, returnToCruise } from './history.js';
import { apriFrontiera, route } from './routes.js';

/** The view one level up (1.80.0, src/scene/levels.js) with its name, for the button ←, Esc, Backspace and the zoom
 * out: the galaxy, the system of the area, the planet, the stations of the surface, the ship or the card. */
export function parentView() {
    // In flight (1.96.0) one level up is the orbit of the planet: the ship climbs there.
    if (state.scene === 'surface' && state.flight) return { kind: 'orbit', scene: 'orbit', name: selected().title };
    // A page leads back to the view it was opened from (1.104.2), the cruiser included (1.104.1); on board, one level
    // up is the undock, or the view of the system, as Esc does, where before the button led to the galaxy.
    if (pageBack()) {
        const e = state.back.at(-1);
        return { kind: 'back', scene: e.scene, name: backName(e) };
    }
    // The orbit reached from the cruiser, or by the ship of the shuttle (1.104.2), leads back to the cruiser.
    if (orbitFromCruiser()) return { kind: 'cruiser', scene: 'system', name: CRUISER_NAME };
    if (state.scene === 'system' && state.cruise)
        return { kind: 'cruise-exit', scene: 'system', name: moored() ? 'Undock' : AREAS[state.system].name };
    const p = parentOf(state);
    if (!p) return null;
    const name = {
        galaxy: 'Galassia',
        system: AREAS[state.system].name,
        orbit: selected().title,
        stations: 'Stazioni',
        ship: 'Nave',
        briefing: 'Scheda dell’unità'
    }[p.kind];
    return { ...p, name };
}

export function backToParent() {
    if (state.scene === 'surface' && state.flight) {
        leaveFlight();
        return;
    }
    if (pageBack()) {
        goBack();
        return;
    }
    if (orbitFromCruiser()) {
        if (mothershipHere()) returnToCruiser();
        else returnToCruise();
        return;
    }
    if (state.scene === 'system' && state.cruise) {
        if (!state.cruise.shuttle) {
            if (moored()) leaveDock();
            else stopCruise();
        }
        return;
    }
    const p = parentOf(state);
    if (!p) return;
    if (p.kind === 'stations') stopExplore();
    else if (p.scene === 'system') route('system', { system: state.system });
    else route(p.scene);
}

/** Zoom of the camera; zooming out at the farthest distance pulls towards the view one level up and, past
 * PULL_FULL, goes there (1.80.0); the first pull of a visit explains how. */
export function changeZoom(factor) {
    if (state.scene === 'system' && state.follow && world.followed) {
        state.followZoom = clamp((state.followZoom || FOLLOW_ZOOM[world.followed.kind]) * factor, ...FOLLOW_LIMITS);
        hover.clear();
        return;
    }
    // The cluster and the maps of the frontier (3.4.0) have a camera of their own; far enough, a galaxy gives way to the cluster.
    if (mappaFrontiera()) {
        // una spinta della rotella vale un livello: si parte dal luogo disegnato, anche se se ne è già chiesto un altro
        if (scenaFrontiera.avvicina(factor)) frontiera.sali(frontiera.qui || {});
        hover.clear();
        return;
    }
    const z = zoomStep({ ...state, chiuso: state.scene === 'galaxy' && !!atlas?.sheet }, factor, performance.now());
    state.distance = z.distance;
    state.pull = z.pull;
    state.pullAt = z.pullAt;
    state.pullHold = z.hold;
    hover.clear();
    if (z.pull > 0 && !state.pullHinted) {
        state.pullHinted = true;
        say(
            state.scene === 'galaxy'
                ? 'Continua ad allontanarti per vedere l’ammasso, con le galassie della frontiera.'
                : `Continua ad allontanarti per tornare a «${parentView().name}»; oppure usa ← in alto, Esc o il tasto indietro.`
        );
    }
    // One gesture climbs one level: the pull starts again only after a pause.
    if (z.go) {
        if (state.scene === 'galaxy') apriFrontiera({});
        else backToParent();
        Object.assign(state, { pull: 0, pullAt: performance.now(), pullHold: true });
    }
}
