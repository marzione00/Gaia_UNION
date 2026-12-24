/** The names over the places seen in flight. */
import { color } from '../../renderer/math.js';
import { RARE_TINT, SITE_TINTS } from '../../scene/world/constants.js';
import { palette, theme } from '../../ui/toolkit.js';
import { distanceText } from '../../worlds/compass.js';
import { renderer, ui, world } from '../core/context.js';
import { state } from '../core/state.js';
import { PLANCIA_H } from '../exploration/stick.js';
import { BEACON, knownHere, LABEL_FAR } from './regions.js';

/** Names over the columns in flight: the places in the diary with their distance, the others as a question mark;
 * the nearest in view within LABEL_FAR, eight on wide screens and four on phones. */
export function flightLabels(mobile) {
    const FL = state.flight,
        s = world.surface;
    if (!FL || !s?.sites || !world.proj || state.chart || FL.entry) return;
    const F = FL.F,
        known = knownHere(),
        w = renderer.w,
        h = renderer.h;
    const list = [...s.sites.map(o => ({ o, kind: 'site' })), ...(s.rares || []).map(o => ({ o, kind: 'rare' }))]
        .map(e => ({ ...e, d: Math.hypot(e.o.x - F.x, e.o.z - F.z), known: known.has(e.o.id) }))
        .filter(e => e.d < LABEL_FAR)
        .sort((a, b) => a.d - b.d);
    let shown = 0;
    const taken = [];
    for (const e of list) {
        if (shown >= (mobile ? 4 : 8)) break;
        const p = world.proj([e.o.x, e.o.y + (e.known ? BEACON.known : BEACON.hidden), e.o.z]);
        if (!p || !(p[2] > 0) || !Number.isFinite(p[0])) continue;
        const label = e.known ? `${e.o.name} · ${distanceText(e.d)}` : `? · ${distanceText(e.d)}`,
            tw = renderer.textWidth(label, 'micro') + 18,
            x = p[0] - tw / 2,
            y = p[1] - 24;
        if (
            x < 10 ||
            x + tw > w - 10 ||
            y < 96 ||
            y > h - 130 ||
            (mobile ? y < 320 || (x + tw > w - 140 && y > h - 280) : x < 620 && y + 22 > h - 126 - PLANCIA_H)
        )
            continue;
        // A name that would cover a nearer one is left out.
        if (taken.some(t => x < t[0] + t[2] + 4 && x + tw + 4 > t[0] && y < t[1] + 26 && y + 26 > t[1])) continue;
        taken.push([x, y, tw]);
        renderer.roundRect(
            x,
            y,
            tw,
            22,
            11,
            color(theme.bg, 0.84),
            e.known ? (e.kind === 'rare' ? RARE_TINT : SITE_TINTS[e.o.state]) : color(theme.line, 1)
        );
        ui.text(label, x + 9, y + 4, 'micro', e.known ? palette.pale : palette.muted);
        shown++;
    }
}
