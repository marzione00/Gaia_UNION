/** The wheel and the pinch of the trackpad: zoom of the camera, scroll of the pages and of the console. */
import { clamp } from '../../renderer/math.js';
import { input } from '../core/input.js';
import { state } from '../core/state.js';
import { covered, mappaFrontiera, scrolls } from '../core/where.js';
import { changeZoom } from '../navigation/levels.js';

const zoomable = () => ['galaxy', 'system', 'orbit'].includes(state.scene) || mappaFrontiera();

/** The register of the console (2.5.0): one line for each notch, more with a fast trackpad. */
function scrollConsole(e) {
    const line = state.termGrid.riga || 21,
        steps = e.deltaMode === 1 ? e.deltaY : e.deltaY / line;
    state.termRuota = (state.termRuota || 0) - steps;
    const whole = Math.trunc(state.termRuota);
    if (!whole) return;
    state.termRuota -= whole;
    state.termScroll = clamp(state.termScroll + whole, 0, state.termGrid.maxScroll);
}

export function wheel(e) {
    e.preventDefault();
    // The surface has no zoom: there zooming out only pulls towards the orbit (1.80.0).
    if (zoomable() || (state.scene === 'surface' && !state.explore && e.deltaY > 0)) {
        if (!covered()) changeZoom(Math.exp(e.deltaY * 0.001));
    } else if (scrolls()) state.scroll = clamp(state.scroll + e.deltaY * 0.7, 0, state.maxScroll);
    else if (state.scene === 'terminale' && state.termGrid && !state.termScelta?.aperta) scrollConsole(e);
}

/* Safari on the Mac (1.104.3): the pinch of the trackpad arrives as gesture events, without the ctrl+wheel of the other
 * browsers. On iPhone and iPad the two fingers already zoom through the pointers, so the gesture zooms only when no
 * pinch of pointers is under way. */
let gestureScale = 1;

export function gestureStarted(e) {
    e.preventDefault();
    gestureScale = e.scale || 1;
}

export function gestureChanged(e) {
    e.preventDefault();
    const scale = e.scale || 1,
        factor = scale / gestureScale;
    gestureScale = scale;
    if (!input.pinch && factor > 0 && zoomable() && !covered()) changeZoom(1 / factor);
}
