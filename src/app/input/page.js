/** The events of the page itself: graphics context, address and visibility. */
import { frames } from '../core/input.js';
import { state, store } from '../core/state.js';
import { failure } from '../frame/failure.js';
import { parseHash } from '../navigation/address.js';
import { reopenEntrance } from '../navigation/entrance.js';
import { computeLab } from '../screens/labs/model.js';

/** A lost context (1.104.3), frequent on iPhone and iPad when memory runs short: the page reloads by itself as soon as
 * the browser gives the context back, in the same place (the address keeps the view) and with the saved progress. */
export function contextLost(e) {
    e.preventDefault();
    state.contextLost = true;
    cancelAnimationFrame(frames.request);
    store.save?.();
    failure(
        'Il contesto grafico è stato perso. I contenuti e gli appunti non sono stati cancellati: la pagina si ricarica da sola appena il browser lo restituisce, oppure con il pulsante.'
    );
}

export function contextRestored() {
    failure('Contesto grafico ripristinato: ricarico la pagina nello stesso punto.');
    setTimeout(() => location.reload(), 600);
}

export function addressChanged() {
    parseHash();
    reopenEntrance();
    state.scroll = 0;
    computeLab();
}

/** The time spent in another tab does not count as a long frame. */
export function visibilityChanged() {
    frames.previous = performance.now();
}
