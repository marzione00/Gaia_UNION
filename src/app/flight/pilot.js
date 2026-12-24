/** PILOT: from the ground to the controls of the ship. */
import { travelTo } from '../../worlds/explorer.js';
import { BOARD, SHIP_NAME } from '../../worlds/lander.js';
import { world } from '../core/context.js';
import { say } from '../core/messages.js';
import { state } from '../core/state.js';
import { board, shipGap } from '../lander/lander.js';

/** PILOTA: by the ramp the explorer boards and the ship takes off with the pilot at the controls; farther away the
 * explorer first goes back to the ship. */
export function pilotAction() {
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
        board('pilot');
        say(`Decollo: la ${SHIP_NAME} sale e passa ai tuoi comandi.`);
        return;
    }
    // Far from the ship (1.104.0) PILOT brings the explorer back to it and takes off in the same press.
    if (travelTo(A, L.pose.end[0], L.pose.end[2], env, 3)) {
        state.exploreGoal = null;
        state.chaseYaw = state.yaw;
        if (shipGap() < BOARD) {
            board('pilot');
            say(`Di ritorno alla nave e decollo: la ${SHIP_NAME} passa ai tuoi comandi.`);
        } else say('Di ritorno alla nave: premi di nuovo PILOT per decollare.');
    }
}
