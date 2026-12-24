/** The dissolve between two views, with the last image kept by the renderer, and the colour of a sky. */
import { planetPhysics } from '../../worlds/planet-physics.js';
import { planetGenomes } from '../../worlds/surface.js';
import { renderer } from '../core/context.js';
import { state } from '../core/state.js';
import { motionReduced } from '../core/units.js';

/** The colour of the sky of planet i, for the veil of the dive and of the climb; dark where the air is too thin. */
export function skyOf(i) {
    const g = planetGenomes()[i],
        a = g?.atmosphere;
    if (!a || planetPhysics()[i]?.exosphere) return [0.04, 0.05, 0.08];
    return a.sky.map(v => Math.min(1, v * 0.85 + 0.15));
}

/** The passage without a cut (1.98.0): the image of the last frame is kept by the renderer and drawn over the new scene,
 * fading in `ms` milliseconds; false when motion is reduced or the image cannot be kept. */
export const DISSOLVE_MS = 1100,
    RISE_MS = 1700;

export function crossfade(ms = DISSOLVE_MS) {
    if (motionReduced() || !renderer.snapshot?.()) return false;
    state.dissolve = { t0: performance.now(), ms };
    return true;
}
