/** The entrance in the history of the browser (3.13.1). The entrance and the map of the galaxy share one address, so the
 * entry of the history carries a mark: who opens a page or a galaxy from the entrance finds the entrance again on the way
 * back, and who left it for the map finds the map. */
import { atlas } from '../core/context.js';
import { state } from '../core/state.js';

const mark = on => history.replaceState(on ? { entrance: true } : null, '', location.href);

export const atEntrance = () => !!history.state?.entrance;

/** The entrance has opened or closed. A page opened by the same tap has already its own entry when the mark is judged. */
export function markEntrance(open) {
    if (open) mark(true);
    else
        queueMicrotask(() => {
            if (atEntrance() && atlas?.sheet !== 'welcome') mark(false);
        });
}

/** After a step in the history. */
export function reopenEntrance() {
    if (state.scene === 'galaxy' && atEntrance() && atlas?.sheet !== 'welcome') atlas?.open('welcome');
}
