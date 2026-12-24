/** The quick travel to a known place. */
import { color } from '../../renderer/math.js';
import { theme } from '../../ui/toolkit.js';
import { toggleRover, travelTo } from '../../worlds/explorer.js';
import { renderer, world } from '../core/context.js';
import { say } from '../core/messages.js';
import { state } from '../core/state.js';
import { selectEntry, startAvatar, startExplore } from './explorer.js';
import { exploreEntries } from './record.js';

/** VIAGGIO RAPIDO (1.76.0): the screen fades to black, the explorer stands before the place chosen, facing it,
 * and the view comes back. From the stations the exploration begins there. */
export function quickTravel() {
    const Z = state.zoneMap,
        p = Z?.dest,
        env = world.explorerEnv?.();
    if (!p || !env) return;
    if (!state.explore) startExplore();
    if (!state.avatar || state.avatar.planet !== state.selected) startAvatar(env);
    const A = state.avatar;
    if (A.aboard) return;
    state.zoneMap = null;
    state.fade = {
        t0: performance.now(),
        done: false,
        run() {
            if (A.mode === 'rover') toggleRover(A, env);
            if (!travelTo(A, p.x, p.z, env, p.gap)) {
                say('Viaggio rapido: nessun punto libero vicino a ' + p.name + '.');
                return;
            }
            state.exploreFocus = [A.x, A.z];
            state.exploreGoal = null;
            state.chaseYaw = state.yaw;
            state.scanTarget = null;
            state.scanInfo = null;
            const k = exploreEntries().findIndex(e => e.id === p.id || (p.kind === 'nave' && e.type === 'ship'));
            if (k >= 0) selectEntry(k, false);
            say(`Viaggio rapido: ${p.name}.`);
        }
    };
}

/** The fade of a quick travel: 0.45 s to black, the move, 0.45 s back. */
export function fadeUI() {
    const F = state.fade;
    if (!F) return;
    const u = (performance.now() - F.t0) / 900;
    if (u >= 0.5 && !F.done) {
        F.done = true;
        F.run();
    }
    if (u >= 1) {
        state.fade = null;
        return;
    }
    renderer.rect(0, 0, renderer.w, renderer.h, color(theme.bg, Math.min(1, 1 - Math.abs(u * 2 - 1))));
}
