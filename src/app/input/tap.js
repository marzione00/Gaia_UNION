/** What a tap does: a button, a point of a map or an object of the scene. */
import { indicesForSystem } from '../../scene/systems.js';
import { atlas, frontiera, scenaFrontiera, ui, world } from '../core/context.js';
import { input } from '../core/input.js';
import { say } from '../core/messages.js';
import { state } from '../core/state.js';
import { selectIndex } from '../core/units.js';
import { mappaFrontiera } from '../core/where.js';
import { cruiseTap } from '../cruise/cruise.js';
import { selectTarget } from '../exploration/explorer.js';
import { zoneTap } from '../exploration/zone-map.js';
import { chartTap } from '../flight/chart.js';
import { apriFrontiera, enterPlanet, enterSystem, startFollow, updateHash } from '../navigation/routes.js';

/** A system or a planet opens; on touch screens the first tap chooses it and shows its card, the second opens it. */
function openPlace(hit) {
    const system = hit.type === 'system',
        same = input.touched?.type === hit.type && input.touched?.index === hit.index;
    if (input.pointer.pointerType !== 'touch' || same) {
        if (system) enterSystem(hit.index);
        else enterPlanet(hit.index);
        return;
    }
    input.touched = hit;
    state.hoveredTarget = hit;
    if (system) {
        const units = indicesForSystem(hit.index);
        selectIndex(units.includes(state.selected) ? state.selected : units[0]);
    } else selectIndex(hit.index);
    updateHash();
}

/** A station or a ship: the camera follows it, or its name appears where there is nothing to follow. */
function openCraft(hit) {
    if (hit.follow) {
        startFollow(hit.follow);
        return;
    }
    input.touched = hit;
    say([hit.entry.name, ...(hit.lines || [])].join(' · '));
}

/** The explorer walks to the nearest thing around the point, or to the point itself. */
function walkTo(point) {
    const near = world.nearest(point);
    if (near) {
        selectTarget(near);
        return;
    }
    state.exploreGoal = [point[0], point[2]];
    state.exploreStop = undefined;
}

function walkToModule(index) {
    const signal = (state.moduleSignals || [])[index];
    if (signal && signal.type !== 'base') selectTarget({ type: signal.type, index: signal.index });
}

const walkToTarget = hit => selectTarget({ type: hit.type, index: hit.index });

const followIfPossible = hit => {
    if (hit.follow) startFollow(hit.follow);
};

/** For each kind of object the World recognises under the pointer (world.pick), what a tap does. */
const ON_TAP = {
    system: openPlace,
    planet: openPlace,
    ambient: hit => startFollow({ kind: 'planet', slot: hit.body.slot }),
    star: () => startFollow({ kind: 'star' }),
    comet: followIfPossible,
    belt: followIfPossible,
    craft: openCraft,
    node: hit => (state.node = hit.index),
    station: hit => (state.station = hit.index),
    place: walkToTarget,
    settlement: walkToTarget,
    site: walkToTarget,
    rare: walkToTarget,
    find: walkToTarget,
    ship: walkToTarget,
    module: hit => walkToModule(hit.index),
    ground: hit => walkTo(hit.point)
};

export function tap(x, y) {
    const b = ui.hit(x, y);
    // While the map of the zone (1.75.0) or the chart of the planet (1.97.0) is open only its buttons answer, and a tap
    // on it chooses a point or a region.
    if (b && (!state.zoneMap || b.id.startsWith('zone-')) && (!state.chart || b.id.startsWith('chart-'))) {
        ui.activate(b, x);
        return;
    }
    if (state.zoneMap) return zoneTap(x, y);
    if (state.chart) return chartTap(x, y);
    // With the cruiser (1.100.0) a tap on a mark of the view makes it the target.
    if (state.cruise && state.scene === 'system') return cruiseTap(x, y);
    // From the entrance to the map (2.8.0).
    if (!b && atlas?.tocco(x, y)) return;
    if (mappaFrontiera()) {
        const place = scenaFrontiera.sotto(x, y);
        if (place?.stazione) apriFrontiera({ galassia: frontiera.qui.galassia, stazione: place.stazione });
        return;
    }
    if (input.pointer.blocked) return;
    const hit = world.pick(x, y, state);
    if (hit) ON_TAP[hit.type]?.(hit);
}
