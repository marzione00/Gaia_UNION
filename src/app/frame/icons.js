/** Icons and small drawings made of lines: dashboard, plates of the living things, stamps. */
import { color } from '../../renderer/math.js';
import { palette, caseLabel, theme } from '../../ui/toolkit.js';
import { renderer, ui } from '../core/context.js';

/** A living thing drawn as on a plate of a naturalist (1.94.0): a plant, an animal or a fungus in its colour. */
export function lifeGlyph(kind, cx, cy, c) {
    const L = (a, b, w = 1.8) => renderer.line(a, b, c, w);
    if (kind === 'plant') {
        L([cx, cy + 15], [cx, cy - 12], 2);
        for (const [y, s] of [
            [cy + 4, -1],
            [cy - 2, 1],
            [cy - 8, -1],
            [cy + 9, 1]
        ])
            renderer.poly(
                [
                    [cx, y],
                    [cx + s * 13, y - 7],
                    [cx + s * 5, y + 3]
                ],
                c
            );
        L([cx - 12, cy + 16], [cx + 12, cy + 16], 1.2);
    } else if (kind === 'fungus') {
        const p = [];
        for (let i = 0; i <= 12; i++) {
            const a = Math.PI + (Math.PI * i) / 12;
            p.push([cx + 14 * Math.cos(a), cy - 1 + 11 * Math.sin(a)]);
        }
        renderer.poly([[cx, cy - 1], ...p], c);
        renderer.rect(cx - 3, cy - 1, 6, 16, c);
        L([cx - 12, cy + 16], [cx + 12, cy + 16], 1.2);
    } else {
        renderer.roundRect(cx - 13, cy - 5, 24, 12, 6, c);
        renderer.roundRect(cx + 8, cy - 12, 10, 10, 5, c);
        for (const dx of [-9, -4, 3, 8]) L([cx + dx, cy + 5], [cx + dx + (dx < 0 ? -2 : 2), cy + 15], 1.8);
        L([cx - 13, cy], [cx - 19, cy - 6], 1.6);
    }
}

/** A stamp of the notebook: a double ring with its mark, coloured when the goal is reached, faint before. */
export function stamp(cx, cy, r, mark, c, done, share = 0) {
    const ink = done ? c : color(theme.line, 1),
        clear = color('#000000', 0);
    if (done) renderer.roundRect(cx - r, cy - r, 2 * r, 2 * r, r, color(theme.bg, 0.9), c);
    renderer.roundRect(cx - r, cy - r, 2 * r, 2 * r, r, clear, ink);
    renderer.roundRect(cx - r + 4, cy - r + 4, 2 * r - 8, 2 * r - 8, r - 4, clear, ink);
    // Before the goal, a short arc on the outer ring shows how far the way has gone.
    if (!done && share > 0) {
        const p = [];
        for (let i = 0; i <= 24; i++) {
            const a = -Math.PI / 2 + (2 * Math.PI * share * i) / 24;
            p.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
        }
        renderer.polyline(p, c, 2.4);
    }
    ui.text(mark, cx, cy - (r > 28 ? 11 : 8), r > 28 ? 'sub' : 'mini', done ? c : palette.dim, { align: 'center' });
}

/** Icons of the dashboard of the explorer (1.93.0), drawn with lines and shapes in a box of about 18 pixels
 * centred at (cx, cy): jump, rover, scanner, impulse, weather, physics, base, ship, map, modules and card. */
function icon(kind, cx, cy, c) {
    const L = (a, b, w = 1.6) => renderer.line(a, b, c, w),
        O = (r, x = cx, y = cy) => renderer.roundRect(x - r, y - r, 2 * r, 2 * r, r, color('#000000', 0), c),
        D = (r, x = cx, y = cy) => renderer.roundRect(x - r, y - r, 2 * r, 2 * r, r, c);
    const arc = (r, a0, a1, x = cx, y = cy) => {
        const p = [];
        for (let i = 0; i <= 10; i++) {
            const a = a0 + ((a1 - a0) * i) / 10;
            p.push([x + r * Math.cos(a), y + r * Math.sin(a)]);
        }
        renderer.polyline(p, c, 1.6);
    };
    if (kind === 'salta') {
        L([cx, cy + 6], [cx, cy - 4], 2);
        renderer.poly(
            [
                [cx - 5, cy - 2],
                [cx + 5, cy - 2],
                [cx, cy - 8]
            ],
            c
        );
        L([cx - 8, cy + 8], [cx + 8, cy + 8], 1.4);
    } else if (kind === 'rover') {
        renderer.roundRect(cx - 8, cy - 4, 16, 6, 2, c);
        D(2.6, cx - 5, cy + 4);
        D(2.6, cx + 5, cy + 4);
        L([cx + 4, cy - 4], [cx + 6, cy - 9], 1.4);
    } else if (kind === 'scanner') {
        D(2, cx - 6, cy);
        arc(5, -0.9, 0.9, cx - 6);
        arc(9.5, -0.75, 0.75, cx - 6);
    } else if (kind === 'impulso') {
        D(2);
        O(5);
        O(8.5);
    } else if (kind === 'meteo') {
        D(4, cx - 4, cy - 1);
        D(5, cx + 1, cy - 3);
        D(3.6, cx + 5, cy);
        renderer.rect(cx - 7, cy - 1, 14, 4.5, c);
        L([cx - 4, cy + 6], [cx - 5, cy + 9], 1.3);
        L([cx + 1, cy + 6], [cx, cy + 9], 1.3);
        L([cx + 6, cy + 6], [cx + 5, cy + 9], 1.3);
    } else if (kind === 'fisica') {
        const p = [];
        for (let i = 0; i <= 12; i++) {
            const u = -1 + i / 6;
            p.push([cx + u * 8, cy + 7 - 13 * (1 - u * u)]);
        }
        renderer.polyline(p, c, 1.6);
        D(2, cx, cy - 6);
        L([cx - 9, cy + 8], [cx + 9, cy + 8], 1.2);
    } else if (kind === 'base') {
        const p = [];
        for (let i = 0; i <= 10; i++) {
            const a = Math.PI + (Math.PI * i) / 10;
            p.push([cx + 8 * Math.cos(a), cy + 4 + 8 * Math.sin(a)]);
        }
        renderer.poly([[cx, cy + 4], ...p], c);
        L([cx - 9, cy + 5], [cx + 9, cy + 5], 1.6);
    } else if (kind === 'volo') {
        renderer.poly(
            [
                [cx + 9, cy],
                [cx - 7, cy - 7],
                [cx - 3, cy],
                [cx - 7, cy + 7]
            ],
            c
        );
        L([cx - 9, cy], [cx - 5, cy], 1.4);
    } else if (kind === 'nave') {
        renderer.poly(
            [
                [cx, cy - 8],
                [cx + 5, cy + 2],
                [cx - 5, cy + 2]
            ],
            c
        );
        L([cx - 3, cy + 2], [cx - 7, cy + 8], 1.4);
        L([cx + 3, cy + 2], [cx + 7, cy + 8], 1.4);
        L([cx, cy + 2], [cx, cy + 7], 1.2);
    } else if (kind === 'mappa') {
        const p = [
            [cx - 8, cy - 6],
            [cx - 3, cy - 8],
            [cx + 3, cy - 6],
            [cx + 8, cy - 8],
            [cx + 8, cy + 6],
            [cx + 3, cy + 8],
            [cx - 3, cy + 6],
            [cx - 8, cy + 8]
        ];
        renderer.polyline([...p, p[0]], c, 1.5);
        L([cx - 3, cy - 8], [cx - 3, cy + 6], 1.1);
        L([cx + 3, cy - 6], [cx + 3, cy + 8], 1.1);
    } else if (kind === 'moduli') {
        renderer.polyline(
            [
                [cx, cy - 5],
                [cx - 8, cy - 7],
                [cx - 8, cy + 6],
                [cx, cy + 8],
                [cx + 8, cy + 6],
                [cx + 8, cy - 7],
                [cx, cy - 5],
                [cx, cy + 8]
            ],
            c,
            1.5
        );
        L([cx - 6, cy - 2], [cx - 2, cy - 1], 1.1);
        L([cx + 2, cy - 1], [cx + 6, cy - 2], 1.1);
    } else if (kind === 'scheda') {
        renderer.roundRect(cx - 7, cy - 8, 14, 16, 2, color('#000000', 0), c);
        L([cx - 4, cy - 3], [cx + 4, cy - 3], 1.3);
        L([cx - 4, cy + 1], [cx + 4, cy + 1], 1.3);
        L([cx - 4, cy + 5], [cx + 1, cy + 5], 1.3);
    }
}

/** A button of the dashboard (1.93.0): an icon and a word, side by side, or the icon alone where the word does not
 * fit; `tint` colours the icon by group. */
export function dockButton(
    id,
    label,
    kind,
    x,
    y,
    bw,
    bh,
    action,
    { tint = palette.pale, active = false, disabled = false, hint = '' } = {}
) {
    const key = ui.keyOf?.(id) || '';
    ui.button(id, '', x, y, bw, bh, action, { active, disabled, key: '' });
    Object.assign(ui.buttons.at(-1), { label: hint || caseLabel(label), key });
    const ink = active ? color(theme.ink) : disabled ? palette.dim : palette.pale,
        ic = active ? color(theme.ink) : disabled ? palette.dim : tint,
        word = caseLabel(label),
        tw = renderer.textWidth(word, 'micro');
    // The key of the keyboard (1.104.0) takes the place of the icon when the word still fits beside it.
    const cap = ui.capWidth(key);
    if (cap && cap + tw + 19 <= bw) {
        const gx = x + (bw - cap - tw - 7) / 2;
        ui.keycap(key, gx, y + bh / 2, { active, disabled, tint: ic });
        ui.text(word, gx + cap + 7, y + bh / 2 - 8, 'micro', ink);
        return;
    }
    if (tw + 34 > bw) {
        icon(kind, x + bw / 2, y + bh / 2, ic);
        return;
    }
    const gx = x + (bw - tw - 26) / 2;
    icon(kind, gx + 9, y + bh / 2, ic);
    ui.text(word, gx + 24, y + bh / 2 - 8, 'micro', ink);
}
