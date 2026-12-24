/** The marks over stations and planets of a system. */
import { color } from '../../../renderer/math.js';
import { palette, theme } from '../../../ui/toolkit.js';
import { catalogue, renderer, ui, world } from '../../core/context.js';
import { state } from '../../core/state.js';
import { sectorColors } from '../../core/units.js';
import { CRAFT_STYLE } from '../craft/craft.js';
import { expeditionsOf } from '../orbit/expeditions.js';

/** Small diamond on each station of the open system while it is still small on screen, in the colour of
 * its construction style, with a slow pulse while it produces; ships are lights in the scene and get a ring
 * only when hovered. The hovered station or ship shows its name. */
export function craftMarkers() {
    for (const p of world.projections) {
        if (
            p.type !== 'craft' ||
            p.depth <= 0 ||
            !Number.isFinite(p.x) ||
            p.apparent > 10 ||
            p.y < 235 ||
            p.y > renderer.h - 115
        )
            continue;
        const [tint] = CRAFT_STYLE[p.entry.style],
            hot = state.hoveredTarget?.type === 'craft' && state.hoveredTarget.index === p.index,
            r = hot ? 7 : 5;
        if (p.entry.kind === 'minaccia') {
            // A natural threat (1.48.0): a pulsing warning triangle.
            const k = 0.7 + 0.3 * Math.sin(state.time * 6),
                e = r + 3,
                tri = [
                    [p.x, p.y - e],
                    [p.x + e, p.y + e * 0.8],
                    [p.x - e, p.y + e * 0.8]
                ];
            renderer.poly([[p.x, p.y], ...tri, tri[0]], color(CRAFT_STYLE.minaccia[2], 0.35 + 0.4 * k));
            renderer.polyline([...tri, tri[0]], tint, 1.6);
        } else if (p.entry.kind === 'servizio') {
            // Service craft (1.57.0) are many: a faint wake while they move, a ring only on the hovered one.
            if (p.tail && Math.hypot(p.tail[0] - p.x, p.tail[1] - p.y) > 2)
                renderer.line(p.tail, [p.x, p.y], color(CRAFT_STYLE[p.entry.style][2], 0.3), 1.2);
            if (hot) renderer.roundRect(p.x - 8, p.y - 8, 16, 16, 8, color('#000000', 0), tint);
        } else if (p.entry.kind === 'nave') {
            // A moving ship leaves a short wake towards where it was a moment ago.
            if (p.tail && Math.hypot(p.tail[0] - p.x, p.tail[1] - p.y) > 2)
                renderer.line(p.tail, [p.x, p.y], color(CRAFT_STYLE[p.entry.style][2], 0.5), 2);
            renderer.roundRect(p.x - 2.5, p.y - 2.5, 5, 5, 2.5, tint);
            if (hot) renderer.roundRect(p.x - 9, p.y - 9, 18, 18, 9, color('#000000', 0), tint);
        } else {
            const q = [
                [p.x, p.y - r],
                [p.x + r, p.y],
                [p.x, p.y + r],
                [p.x - r, p.y]
            ];
            if (p.active && !state.paused) {
                const k = (state.time * 0.6 + p.index * 0.17) % 1,
                    e = r + 3 + k * 9,
                    ring = [
                        [p.x, p.y - e],
                        [p.x + e, p.y],
                        [p.x, p.y + e],
                        [p.x - e, p.y]
                    ];
                renderer.polyline([...ring, ring[0]], color(CRAFT_STYLE[p.entry.style][2], 0.55 * (1 - k)), 1.2);
            }
            renderer.poly([[p.x, p.y], ...q, q[0]], tint);
            renderer.polyline([...q, q[0]], color(theme.bg, 0.9), 1.2);
        }
        if (hot && renderer.w >= 850) {
            const tw = renderer.textWidth(p.entry.name, 'micro') + 16;
            renderer.roundRect(p.x + 12, p.y - 10, tw, 20, 6, color(theme.bg, 0.9));
            ui.text(p.entry.name, p.x + 20, p.y - 7, 'micro', palette.pale);
        }
    }
}

/** Number badge on each unit planet, matching the list; ring and name on the selected or hovered one. */
export function planetBadges(system) {
    const hovered = /^system-planet-(\d+)$/.exec(ui.hover || '')?.[1],
        tint = sectorColors[system.sector],
        placed = [];
    for (const p of world.projections) {
        if (p.type !== 'planet') continue;
        const order = system.planets.indexOf(p.index),
            on = p.index === state.selected,
            hot =
                String(p.index) === hovered ||
                (state.hoveredTarget?.type === 'planet' && state.hoveredTarget.index === p.index);
        if (order < 0 || !Number.isFinite(p.x) || p.depth <= 0) continue;
        // First free corner around the planet, so badges of neighbouring planets do not overlap.
        const r = Math.max(10, p.r * 0.9),
            corners = [
                [r * 0.72, -r * 0.72 - 22],
                [-r * 0.72 - 22, -r * 0.72 - 22],
                [r * 0.72, r * 0.72],
                [-r * 0.72 - 22, r * 0.72]
            ];
        const [bx, by] = corners
            .map(([dx, dy]) => [p.x + dx, p.y + dy])
            .find(([x, y]) => !placed.some(q => Math.abs(q[0] - x) < 26 && Math.abs(q[1] - y) < 26)) || [
            p.x + corners[0][0],
            p.y + corners[0][1]
        ];
        placed.push([bx, by]);
        if (on || hot)
            renderer.roundRect(
                p.x - r - 6,
                p.y - r - 6,
                2 * r + 12,
                2 * r + 12,
                r + 6,
                color('#000000', 0),
                on ? tint : color(theme.line, 1)
            );
        renderer.roundRect(bx, by, 22, 22, 11, on ? tint : color(theme.raised, 0.95), on ? null : tint);
        ui.text(String(order + 1), bx + 11, by + 4, 'micro', on ? color(theme.ink) : palette.pale, { align: 'center' });
        // One green mark under the number for each expedition completed on the planet.
        expeditionsOf(p.index)
            .filter(x => x.done)
            .forEach((x, k) => renderer.roundRect(bx + 2 + k * 7, by + 25, 5, 5, 2.5, palette.lime));
        if ((on || hot) && renderer.w >= 850) {
            const name = catalogue.modules[p.index].title,
                tw = renderer.textWidth(name, 'micro') + 16;
            renderer.roundRect(bx + 28, by + 1, tw, 20, 6, color(theme.bg, 0.9));
            ui.text(name, bx + 36, by + 4, 'micro', on ? palette.pale : palette.muted);
        }
    }
}
