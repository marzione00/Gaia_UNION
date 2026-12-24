/** The heading of a view: title, row of the levels and trail. */
import { pullShown } from '../../scene/levels.js';
import { areaOf, systemForPlanet } from '../../scene/systems.js';
import { palette, caseLabel } from '../../ui/toolkit.js';
import { renderer, ui } from '../core/context.js';
import { state } from '../core/state.js';
import { sectors } from '../core/units.js';
import { backToParent, parentView } from '../navigation/levels.js';
import { enterSystem, route } from '../navigation/routes.js';

export function title(kicker, heading, sub) {
    if (Array.isArray(kicker)) levelRow(kicker);
    else {
        let trail = String(kicker);
        while (trail.includes(' ▸ ') && renderer.textWidth(trail.toUpperCase(), 'mini', 1.4) > renderer.w - 72)
            trail = trail.slice(trail.indexOf(' ▸ ') + 3);
        ui.tag(trail, 36, 110, palette.lime);
    }
    ui.wrap(
        caseLabel(heading),
        34,
        140,
        renderer.w - 68,
        palette.pale,
        renderer.w < 700 ? 25 : 39,
        2,
        renderer.w < 700 ? 'sub' : 'head'
    );
    if (sub) ui.wrap(sub, 35, 190, Math.min(renderer.w - 70, 680), palette.muted, 24, 2);
}

/** The row of levels above the title of a view (1.80.0): the button ← with the name of the view one level up, which
 * fills while zooming out pulls towards it, and on large screens the trail of the levels, each a link to its view.
 * `trail` is a list of [label, action or null]. */
function levelRow(trail) {
    const mobile = renderer.w < 850,
        up = parentView(),
        y = 98;
    let x = 34;
    if (up) {
        const label = '← ' + up.name,
            bw = Math.min(mobile ? renderer.w - 68 : 280, renderer.textWidth(caseLabel(label), 'mini') + 30),
            f = pullShown(state, performance.now());
        ui.button('level-up', label, x, y, bw, 30, backToParent, {
            aria:
                up.kind === 'cruise-exit' && up.name === 'Undock'
                    ? 'Sgancia la nave e riparti (Esc)'
                    : 'Torna ' + (/^[AaÀà]/.test(up.name) ? 'ad ' : 'a ') + up.name + ' (Esc)'
        });
        if (f > 0) renderer.roundRect(x + 4, y + 25, (bw - 8) * f, 3, 1.5, palette.cyan);
        x += bw + 14;
    }
    if (mobile) return;
    // The trail drops its first levels when it does not fit.
    const width = s => renderer.textWidth(s.toUpperCase(), 'micro', 0.7),
        sep = width(' ▸ ');
    let list = trail.slice();
    while (list.length > 1 && list.reduce((a, [s]) => a + width(s), 0) + sep * (list.length - 1) > renderer.w - 36 - x)
        list = list.slice(1);
    list.forEach(([s, go], i) => {
        const tw = width(s),
            id = 'level-' + i + '-' + s.toLowerCase().replace(/[^a-z]+/g, '-'),
            hot = go && ui.hover === id;
        ui.tag(s, x, y + 12, go ? (hot ? palette.pale : palette.lime) : palette.muted);
        if (go) {
            if (hot) renderer.roundRect(x, y + 26, tw, 1.5, 0.75, palette.pale);
            ui.buttons.push({ id, label: 'Vai a ' + s.toLowerCase(), x: x - 4, y, w: tw + 8, h: 30, action: go });
        }
        x += tw;
        if (i < list.length - 1) {
            ui.tag(' ▸ ', x, y + 12, palette.muted);
            x += sep;
        }
    });
}

/** The trail of the levels of unit m (1.80.0): the galaxy, its discipline (the galaxy with that arm in view), its
 * area (the system), then `extra` levels as [label, action or null]. The level shown by the view has no action. */
export function levelTrail(m, extra = [], system = true) {
    const a = areaOf(m.planetIndex);
    return [
        ['GALASSIA', () => route('galaxy')],
        [
            sectors[a.sector].toUpperCase(),
            () => {
                route('galaxy');
                state.sector = a.sector;
            }
        ],
        [a.name.toUpperCase(), system ? () => enterSystem(systemForPlanet(m.planetIndex)) : null],
        ...extra
    ];
}
