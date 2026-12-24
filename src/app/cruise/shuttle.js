/** The shuttle between a port and its planet. */
import { shipOf, SHIPS } from '../../craft/hangar.js';
import { SHUTTLE } from '../../scene/porto.js';
import { currentShip } from '../../worlds/lander.js';
import { say } from '../core/messages.js';
import { CRUISER_NAME } from '../core/names.js';
import { state } from '../core/state.js';
import { selectIndex } from '../core/units.js';
import { mothershipHere } from '../core/where.js';
import { flyNow } from '../flight/flight.js';
import { crossfade } from '../navigation/crossfade.js';
import { route } from '../navigation/routes.js';
import { useShip } from '../screens/orbit/hangar.js';

/** The shuttle (1.102.0): docked at a port, the ship chosen in the hangar leaves the bay of the cruiser and goes
 * down to the planet (src/scene/porto.js, shuttleFlight); at the top of its air the view passes to the flight over
 * the base. The cruiser waits at the port (S.mothership) and the shuttle comes back up to the bay from the orbit. */
export function launchShuttle() {
    const CR = state.cruise,
        D = CR?.dock;
    if (!D || D.port == null || D.phase !== 'attraccato' || CR.shuttle) return;
    const ship = currentShip();
    CR.shuttle = { mode: 'discesa', u: 0, key: ship.key, slot: D.port, index: D.index };
    state.dockInfo = false;
    say(`La nave ${ship.name} esce dalla baia del ${CRUISER_NAME} e scende verso il pianeta.`);
}

export function shuttleTick(CR, dt) {
    const sh = CR.shuttle;
    sh.u += ((sh.mode === 'discesa' ? 1 : -1) * dt) / SHUTTLE.seconds;
    if (sh.mode === 'discesa' && sh.u >= 1) {
        state.mothership = { system: state.system, port: sh.slot, index: sh.index, name: CR.dock.name, ship: sh.key };
        crossfade();
        state.cruise = null;
        state.steer = null;
        selectIndex(sh.index);
        flyNow();
    } else if (sh.mode === 'risalita' && sh.u <= 0) {
        CR.shuttle = null;
        state.mothership = null;
        say(`La nave ${shipOf(sh.key).name} è di nuovo nella baia del ${CRUISER_NAME}, attraccato al ${CR.dock.name}.`);
    }
}

/** The next ship of the hangar for the shuttle. */
export function nextShuttle() {
    const k = SHIPS.findIndex(x => x.key === currentShip().key);
    useShip(SHIPS[(k + 1) % SHIPS.length].key);
}

export function returnToCruiser() {
    const M = mothershipHere();
    if (!M) return;
    crossfade();
    state.resumeCruise = { port: M.port };
    route('system', { system: M.system });
}
