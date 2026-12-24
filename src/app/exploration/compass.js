/** The strip of the compass. */
import { color } from '../../renderer/math.js';
import { FIND_TINT, RARE_TINT, SITE_TINTS } from '../../scene/world/constants.js';
import { palette, theme } from '../../ui/toolkit.js';
import {
    axesOf,
    bearingOf,
    COMPASS_FIELD,
    compassMarks,
    distanceText,
    pointOf,
    SCAN_RANGE
} from '../../worlds/compass.js';
import { renderer, ui, world } from '../core/context.js';
import { state } from '../core/state.js';
import { wrapClipText } from '../core/text.js';
import { baseOf, exploreEntries, exploreRecord } from './record.js';
import { MODULE_DONE, MODULE_TINT } from './signals.js';
import { PLANCIA_H } from './stick.js';

/** What the strip can show: base, ship, known places, chosen entry, modules. */
function compassPoints(s, A) {
    const rec = exploreRecord(state.selected),
        known = new Set([...(rec.k || []), ...(rec.r || []), ...(rec.n || []), ...(rec.f || [])]),
        b = baseOf(),
        chosen = exploreEntries()[state.exploreEntry];
    const points = [{ x: b[0], z: b[1], kind: 'base' }],
        L = state.lander;
    if (L?.planet === state.selected) points.push({ x: L.x, z: L.z, kind: 'ship', on: chosen?.type === 'ship' });
    (s.sites || []).forEach((o, k) => {
        const on = chosen?.type === 'site' && chosen.index === k;
        if (on || known.has(o.id)) points.push({ x: o.x, z: o.z, kind: 'site', state: o.state, on });
    });
    (s.rares || []).forEach((o, k) => {
        const on = chosen?.type === 'rare' && chosen.index === k;
        if (on || known.has(o.id)) points.push({ x: o.x, z: o.z, kind: 'rare', on });
    });
    // Minor places (1.78.0): the known ones within SCAN_RANGE, so the strip stays readable.
    (s.finds || []).forEach((o, k) => {
        const on = chosen?.type === 'find' && chosen.index === k;
        if (on || (known.has(o.id) && Math.hypot(o.x - A.x, o.z - A.z) < SCAN_RANGE))
            points.push({ x: o.x, z: o.z, kind: 'find', on });
    });
    if (chosen?.at && !['site', 'rare', 'find', 'ship'].includes(chosen.type))
        points.push({ x: chosen.at[0], z: chosen.at[2], kind: 'target', on: true });
    // The places of the teaching modules (1.91.0), always, as a small column above the strip.
    for (const g of state.moduleSignals || [])
        if (g.type !== 'base') points.push({ x: g.x, z: g.z, kind: 'module', done: g.done });

    return { points, chosen };
}

/** The compass of the explorer (1.74.0): a strip with the points of the compass within half of COMPASS_FIELD on
 * either side of the view, the base, the entry chosen and the sites, rare places and minor places detected or registered; above
 * it (below on phones) the heading and the distance and direction of the entry chosen. */
export function compassHUD(mobile, card) {
    const A = state.avatar,
        e = world.eye,
        t = world.target,
        s = world.surface;
    if (!A || !e || !t || !s?.genome) return;
    const fx = t[0] - e[0],
        fz = t[2] - e[2],
        fl = Math.hypot(fx, fz);
    if (fl < 1e-6) return;
    const f = [fx / fl, fz / fl],
        axes =
            state.compassAxes?.key === s.key
                ? state.compassAxes.axes
                : (state.compassAxes = { key: s.key, axes: axesOf(s) }).axes;
    const { points, chosen } = compassPoints(s, A);
    let x0 = 480,
        x1 = Math.min(renderer.w - 372, 1000),
        y = renderer.h - 86;
    // Below the instruments of the dashboard (1.93.0); on short phones it stops before the column of the jump.
    if (mobile) {
        x0 = 18;
        x1 = !card && renderer.h < 700 ? renderer.w - 152 : renderer.w - 18;
        y = card ? 200 : renderer.h < 700 ? 318 : 356;
    } else if (x1 - x0 < 260) {
        x0 = 35;
        x1 = 35 + Math.min(420, renderer.w - 35 - 353 - 24);
        y = renderer.h - 126 - PLANCIA_H - 46;
    }
    const wd = x1 - x0,
        mid = x0 + wd / 2,
        hgt = 36,
        toX = side => mid + (side / (COMPASS_FIELD / 2)) * (wd / 2 - 12),
        heading = bearingOf(axes, f[0], f[1]);
    renderer.roundRect(x0, y, wd, hgt, 10, color(theme.bg, 0.86), color(theme.line, 1));
    for (let a = Math.ceil((heading - COMPASS_FIELD / 2) / 15) * 15; a <= heading + COMPASS_FIELD / 2; a += 15) {
        const x = toX(a - heading);
        if (a % 45) renderer.line([x, y + hgt - 7], [x, y + hgt - 3], palette.dim, 1);
    }
    const marks = compassMarks(axes, f, A.x, A.z, points);
    for (const m of marks)
        if (m.name)
            ui.text(
                m.name,
                toX(m.side),
                y + 4,
                m.cardinal ? 'mini' : 'micro',
                m.name === 'N' ? palette.lime : m.cardinal ? palette.pale : palette.muted,
                { align: 'center' }
            );
    for (const m of marks) {
        if (m.name || (!m.inside && !m.on && m.kind !== 'base' && m.kind !== 'ship')) continue;
        const x = toX(m.side),
            cy = y + 26,
            c =
                m.kind === 'module'
                    ? m.done
                        ? MODULE_DONE
                        : MODULE_TINT
                    : m.kind === 'base'
                      ? palette.cyan
                      : m.kind === 'ship'
                        ? palette.amber
                        : m.kind === 'site'
                          ? SITE_TINTS[m.state]
                          : m.kind === 'rare'
                            ? RARE_TINT
                            : m.kind === 'find'
                              ? FIND_TINT
                              : palette.pale,
            z = m.on ? 1.4 : 1;
        if (!m.inside) {
            ui.text(m.side < 0 ? '◂' : '▸', x, cy - 8, 'micro', c, { align: 'center' });
            continue;
        }
        if (m.kind === 'base') renderer.roundRect(x - 4, cy - 4, 8, 8, 1, c);
        else if (m.kind === 'ship')
            renderer.poly(
                [
                    [x, cy - 6],
                    [x + 5, cy + 4],
                    [x - 5, cy + 4]
                ],
                palette.amber
            );
        else if (m.kind === 'module') {
            renderer.rect(x - 1.5, cy - 14, 3, 11, c);
            renderer.roundRect(x - 3.5, cy - 18, 7, 7, 3.5, c);
        } else if (m.kind === 'rare')
            renderer.poly(
                [
                    [x, cy - 5 * z],
                    [x + 5 * z, cy],
                    [x, cy + 5 * z],
                    [x - 5 * z, cy]
                ],
                c
            );
        else if (m.kind === 'site') renderer.roundRect(x - 4 * z, cy - 4 * z, 8 * z, 8 * z, 4 * z, c);
        else if (m.kind === 'find')
            renderer.poly(
                [
                    [x - 4 * z, cy - 3 * z],
                    [x + 4 * z, cy - 3 * z],
                    [x, cy + 4 * z]
                ],
                c
            );
        else renderer.roundRect(x - 4.5, cy - 4.5, 9, 9, 4.5, color('#000000', 0), c, 0);
        if (m.on)
            renderer.roundRect(x - 7 * z, cy - 7 * z, 14 * z, 14 * z, 7 * z, color('#000000', 0), palette.pale, 0);
    }
    renderer.poly(
        [
            [mid - 5, y],
            [mid + 5, y],
            [mid, y + 6]
        ],
        palette.lime
    );
    // The heading and the entry chosen, with its distance and direction.
    const at = chosen?.at,
        d = at ? Math.hypot(at[0] - A.x, at[2] - A.z) : 0;
    const line =
        `${Math.round(heading) % 360}° ${pointOf(heading)}` +
        (at && d > 4
            ? ` · ${chosen.data.name} a ${distanceText(d)} verso ${pointOf(bearingOf(axes, at[0] - A.x, at[2] - A.z))}`
            : '');
    const tw = Math.min(wd, renderer.textWidth(line, 'micro') + 24),
        ly = mobile ? y + hgt + 4 : y - 26;
    if (mobile && !card && renderer.h < 700) return;
    renderer.roundRect(mid - tw / 2, ly, tw, 22, 11, color(theme.bg, 0.86), color(theme.line, 1));
    wrapClipText(line, mid - tw / 2 + 12, ly + 4, tw - 24, 'micro', palette.pale, 1);
}
