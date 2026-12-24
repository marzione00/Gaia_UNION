/** The events of the browser, each handed to its module. Called once, at the end of the start-up. */
import { canvas, editor } from '../core/dom.js';
import { store } from '../core/state.js';
import { sounds } from '../sound/sounds.js';
import { fieldChanged, importFile } from './fields.js';
import { keyDown, keyUp } from './keyboard.js';
import { addressChanged, contextLost, contextRestored, visibilityChanged } from './page.js';
import { pointerCancelled, pointerDown, pointerLeft, pointerMoved, pointerUp, releaseAll } from './pointer.js';
import { gestureChanged, gestureStarted, wheel } from './zoom.js';

/** The sounds chosen in an earlier visit start with a gesture of the reader, as the browsers require (1.95.0). On iPhone
 * and iPad a touch counts only at its end (1.104.3), so every kind of gesture tries again while the context is not running. */
function unlockSound() {
    if (store.data.preferences.sound === true && (!sounds.on || sounds.ctx?.state !== 'running')) sounds.enable();
}

export function events() {
    for (const type of ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown'])
        window.addEventListener(type, unlockSound, { capture: true, passive: true });

    canvas.addEventListener('pointerdown', pointerDown);
    canvas.addEventListener('pointermove', pointerMoved);
    canvas.addEventListener('pointerup', pointerUp);
    canvas.addEventListener('pointercancel', pointerCancelled);
    canvas.addEventListener('pointerleave', pointerLeft);

    canvas.addEventListener('wheel', wheel, { passive: false });
    canvas.addEventListener('gesturestart', gestureStarted);
    canvas.addEventListener('gesturechange', gestureChanged);
    canvas.addEventListener('gestureend', e => e.preventDefault());

    window.addEventListener('keydown', keyDown);
    window.addEventListener('keyup', keyUp);
    window.addEventListener('blur', releaseAll);

    editor.addEventListener('input', fieldChanged);
    document.querySelector('#fileInput').addEventListener('change', importFile);

    canvas.addEventListener('webglcontextlost', contextLost);
    canvas.addEventListener('webglcontextrestored', contextRestored);
    window.addEventListener('hashchange', addressChanged);
    document.addEventListener('visibilitychange', visibilityChanged);
}
