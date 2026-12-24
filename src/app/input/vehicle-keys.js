/** The keys of the explorer on foot, of the ship in flight and of the cruiser. The guide of the keys describes them
 * (src/navigation/tasti.js) and tests/app/tasti.test.mjs compares the two. */
import { input } from '../core/input.js';
import { state } from '../core/state.js';
import { covered, moored } from '../core/where.js';
import { cruiseToOrbit, nextTarget, stopCruise, toggleAutopilot, toggleCruiseDrive } from '../cruise/cruise.js';
import { attracca, leaveDock } from '../cruise/dock.js';
import { launchShuttle } from '../cruise/shuttle.js';
import { goBase, roverToggle } from '../exploration/explorer.js';
import { impulse, scan } from '../exploration/scanner.js';
import { openZoneMap } from '../exploration/zone-map.js';
import { toggleChart } from '../flight/chart.js';
import { leaveFlight, requestLanding } from '../flight/flight.js';
import { pilotAction } from '../flight/pilot.js';
import { flightScan } from '../flight/regions.js';
import { shipAction } from '../lander/lander.js';
import { pressButtonKey } from '../navigation/keys.js';

/** A key without Ctrl, Cmd or Alt. */
export const plain = e => !e.ctrlKey && !e.metaKey && !e.altKey;

const isBack = e => e.key === 'Escape' || e.key === 'Backspace';

/** Keys that act while they are held: steering, throttle, run and afterburner (Shift), brake and jetpack (space bar). */
export const HELD_KEYS = ['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'shift', ' '];

/** The flight of the ship (1.96.0); the scanner and the chart of the planet since 1.97.0. */
export const FLIGHT_KEYS = {
    l: requestLanding,
    o: leaveFlight,
    c: () => (state.chaseFar = !state.chaseFar),
    f: flightScan,
    m: toggleChart
};

/** The cruiser (1.100.0): cruise drive, next target, autopilot, orbit of the planet near it, dock and shuttle. */
export const CRUISER_KEYS = {
    c: toggleCruiseDrive,
    t: nextTarget,
    g: toggleAutopilot,
    o: cruiseToOrbit,
    p: attracca,
    n: launchShuttle
};

/** While the cruiser is docked the commands of flight wait for the undock. */
const WAIT_FOR_UNDOCK = ['c', 't', 'g', 'o'];

/** The explorer on foot (1.68.0): ship, pilot, rover, scanner, base (1.70.0), impulse of the scanner (1.74.0). */
export const EXPLORER_KEYS = {
    n: shipAction,
    v: pilotAction,
    r: roverToggle,
    f: scan,
    b: goBase,
    q: impulse
};

function hold(e, key) {
    input.held.add(key);
    e.preventDefault();
    return true;
}

/** Runs the command of the key, once for each press; true when the table has it. */
function run(e, key, commands) {
    if (!(key in commands)) return false;
    if (!e.repeat) commands[key]();
    return true;
}

/** Leaves the cruiser one step at a time: undock when moored, else the command of the ship. */
function leaveCruiser() {
    if (moored()) leaveDock();
    else stopCruise();
}

/** The cruiser keeps Esc and Backspace (1.104.0): undock when moored, wait while the shuttle flies, else leave the
 * command for the view of the system; before, the climb of one level took them to the galaxy. */
export function cruiserBackKeys(e) {
    if (!isBack(e) || state.scene !== 'system' || !state.cruise || covered() || state.editing) return false;
    e.preventDefault();
    if (!state.cruise.shuttle) leaveCruiser();
    return true;
}

export function flightKeys(e) {
    if (state.scene !== 'surface' || !state.flight || !plain(e)) return false;
    const key = e.key.toLowerCase();
    if (HELD_KEYS.includes(key)) return hold(e, key);
    // In flight every other key is kept, so none reaches the view behind.
    return run(e, key, FLIGHT_KEYS) || !isBack(e);
}

export function cruiserKeys(e) {
    if (state.scene !== 'system' || !state.cruise || !plain(e)) return false;
    const key = e.key.toLowerCase();
    if (HELD_KEYS.includes(key)) return hold(e, key);
    // While the shuttle flies (1.102.0) the keys wait.
    if (state.cruise.shuttle) {
        if (isBack(e)) e.preventDefault();
        return true;
    }
    if (state.cruise.dock) {
        // Docked (1.104.0), the keys of the table run the buttons of the dock: I info, K the next ship, N shuttle.
        if (!e.repeat && pressButtonKey(e)) {
            e.preventDefault();
            return true;
        }
        if (WAIT_FOR_UNDOCK.includes(key)) return true;
    }
    if (isBack(e)) {
        e.preventDefault();
        leaveCruiser();
        return true;
    }
    run(e, key, CRUISER_KEYS);
    return true;
}

export function explorerKeys(e) {
    if (state.scene !== 'surface' || !state.explore || !state.avatar || !plain(e)) return false;
    const key = e.key.toLowerCase();
    if (key === 'm' && !e.repeat) {
        if (state.zoneMap) state.zoneMap = null;
        else openZoneMap();
        return true;
    }
    // On board the ship only M works.
    if (state.avatar.aboard || state.zoneMap) return true;
    if (key === ' ') {
        if (!e.repeat) state.jumpAsk = true;
        return hold(e, key);
    }
    if (HELD_KEYS.includes(key)) return hold(e, key);
    return !e.repeat && run(e, key, EXPLORER_KEYS);
}
