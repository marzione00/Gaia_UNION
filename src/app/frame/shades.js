/** The veils that keep text readable over the 3D scene. */
import { color } from '../../renderer/math.js';
import { theme } from '../../ui/toolkit.js';
import { education, pilotEducation, renderer } from '../core/context.js';
import { state } from '../core/state.js';

/** Text screens sit on a near-opaque veil; the 3D graph of a unit, when visible, keeps a window. */
export function scrim() {
    if (
        !['mission', 'pilot', 'paths', 'catalogue', 'briefing', 'theory', 'pdf', 'journal', 'sources'].includes(
            state.scene
        )
    )
        return;
    const hole =
            state.scene === 'mission'
                ? education.scene.rect
                : state.scene === 'pilot'
                  ? pilotEducation.scene?.rect
                  : null,
        c = color(theme.scrim, 0.9),
        w = renderer.w,
        h = renderer.h;
    if (!hole) {
        renderer.rect(0, 0, w, h, c);
        return;
    }
    renderer.rect(0, 0, w, hole.y, c);
    renderer.rect(0, hole.y + hole.h, w, h - hole.y - hole.h, c);
    renderer.rect(0, hole.y, hole.x, hole.h, c);
    renderer.rect(hole.x + hole.w, hole.y, w - hole.x - hole.w, hole.h, c);
}

// Desktop surfaces can have pale skies: a soft corner shade keeps the title readable.
export function titleShade(x1 = 760, y0 = 82, y1 = 262) {
    if (renderer.w >= 850)
        renderer.shadeRect(0, y0, x1, y1 - y0, color(theme.bg, 0.64), (u, v) => (1 - v ** 3) * (1 - u ** 3), 10);
}

/** Dark band fading downwards behind the screen title on phones, where it overlaps the 3D scene. */
export function titleFade(y0 = 90, y1 = 290) {
    if (renderer.w >= 850) return;
    const n = 40,
        at = i => Math.round(y0 + ((y1 - y0) * i) / n);
    /* bands that touch without overlapping (1.104.3): the overlaps drew lines across the view */ for (
        let i = 0;
        i < n;
        i++
    )
        renderer.rect(0, at(i), renderer.w, at(i + 1) - at(i), color(theme.bg, 0.88 * (1 - (i / n) ** 2)));
}
