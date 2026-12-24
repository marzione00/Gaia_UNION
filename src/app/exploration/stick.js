/** The joystick of touch screens. */
import { color } from '../../renderer/math.js';
import { palette, theme } from '../../ui/toolkit.js';
import { renderer } from '../core/context.js';
import { input } from '../core/input.js';
import { CRUISE_PH } from '../core/names.js';
import { state } from '../core/state.js';
import { moored } from '../core/where.js';

/** Where the joystick of the explorer is drawn (1.68.0): on phones while the card is closed, and on wide
 * screens once a touch has been seen. */
export function stickZone() {
    // The cruiser (1.100.0) is steered with the same stick on touch screens.
    if (state.scene === 'system' && state.cruise)
        return !moored() && (state.touch || renderer.w < 850)
            ? { x: 96, y: renderer.h - (renderer.w < 850 ? 150 : 140 + CRUISE_PH), r: 60 }
            : null;
    if (state.scene !== 'surface' || !state.explore || !state.avatar) return null;
    // In flight (1.96.0) the stick steers the ship, on every touch screen.
    if (state.flight)
        return state.touch || renderer.w < 850
            ? { x: 96, y: renderer.h - (renderer.w < 850 ? 150 : 140 + PLANCIA_H), r: 60 }
            : null;
    const mobile = renderer.w < 850;
    if (mobile ? state.exploreCard || state.groundFollow : !state.touch) return null;
    return mobile
        ? renderer.h < 700
            ? { x: 92, y: renderer.h - 160, r: 48 }
            : { x: 92, y: renderer.h - 196, r: 56 }
        : { x: 95, y: renderer.h - 126 - PLANCIA_H - 80, r: 56 };
}

export function moveStick(x, y) {
    const z = stickZone();
    if (!z || !input.stick) return;
    let dx = (x - z.x) / z.r,
        dy = (y - z.y) / z.r;
    const m = Math.hypot(dx, dy);
    if (m > 1) {
        dx /= m;
        dy /= m;
    }
    input.stick.v = [dx, dy];
    input.stick.push = Math.min(1, m);
}

/** Height of the dashboard of the explorer on wide screens (1.93.0). */
export const PLANCIA_H = 214;

/** The joystick on screen: its base and the knob under the finger. */
export function drawStick() {
    const z = stickZone();
    if (!z) return;
    const [x, y] = input.stick?.v || [0, 0];
    renderer.roundRect(z.x - z.r, z.y - z.r, 2 * z.r, 2 * z.r, z.r, color(theme.bg, 0.55), color(theme.line, 1));
    renderer.roundRect(
        z.x + x * z.r * 0.6 - 24,
        z.y + y * z.r * 0.6 - 24,
        48,
        48,
        24,
        input.stick ? palette.cyan : color(theme.raised, 0.95),
        color(theme.line, 1)
    );
}
