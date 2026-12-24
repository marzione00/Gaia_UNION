/** The panel of the phenomenon of a planet, with its parameters. */
import { fittedRows } from '../../education/course-ui.js';
import { descriptor as modelDescriptor } from '../../models/curriculum.js';
import { clamp, color } from '../../renderer.js';
import { palette, fmtNum, theme } from '../../ui/toolkit.js';
import { pilotWorld, worldParameters } from '../../worlds/pilots.js';
import { renderer, ui, world } from '../core/context.js';
import { state, store } from '../core/state.js';
import { sectorColors, selected, worldEntry } from '../core/units.js';
import { cruiseTick } from '../cruise/tick.js';
import { signalTick } from '../exploration/signals.js';
import { exploreTick } from '../exploration/tick.js';
import { landerTick } from '../lander/tick.js';

/** State of the prototype world of the selected planet: laboratory parameters of its unit, or the
 * session copy changed from the planet panel, which never writes into the laboratory record. */
const worldSession = { params: {}, x: {} };

export function worldTick() {
    signalTick();
    exploreTick();
    landerTick();
    cruiseTick();
    const unit = selected()?.id,
        pw = ['surface', 'orbit'].includes(state.scene) ? pilotWorld(unit) : null;
    state.worldCamera = state.scene === 'surface' && pw?.camera ? pw.camera : null;
    // On phones the camera looks at the phenomenon instead of the station complex.
    state.worldFocus = state.scene === 'surface' && pw?.focus ? pw.focus : null;
    if (!pw) {
        state.worldState = null;
        state.worldTint = null;
        return;
    }
    worldSession.params[unit] ||= worldParameters(unit, store.data.courses?.[unit]);
    if (worldSession.x[unit] === undefined) worldSession.x[unit] = pw.x?.value ?? null;
    state.worldState = pw.state(worldSession.params[unit], worldSession.x[unit], state.time, state.paused);
    state.worldTint = pw.orbitTint ? pw.orbitTint(state.worldState) : null;
}

export function worldPanel(m, mobile) {
    const pw = pilotWorld(m.id),
        entry = worldEntry(m.id),
        st = state.worldState;
    if (!pw || !entry || !st) return;
    const w = renderer.w,
        tint = sectorColors[m.sector],
        controls = modelDescriptor(m.id).controls.map(c => ({
            ...c,
            id: 'world-param-' + c.key,
            get: () => worldSession.params[m.id][c.key],
            set: v => {
                worldSession.params[m.id] = { ...worldSession.params[m.id], [c.key]: v };
            }
        }));
    if (pw.x)
        controls.push({
            ...pw.x,
            key: 'x',
            id: 'world-x',
            get: () => worldSession.x[m.id],
            set: v => {
                worldSession.x[m.id] = v;
            }
        });
    // On phones the controls share one row and only the first line of numbers is shown.
    const px = mobile ? 18 : 35,
        pw2 = mobile ? w - 36 : Math.min(420, w - 430),
        py = mobile ? 196 : 250,
        lines = pw.lines(st),
        rowsAvail = mobile ? 2 : 6;
    const textRows = (mobile ? lines.slice(0, 1) : lines)
            .flatMap(t => fittedRows(renderer, [t], pw2 - 36, 'micro').filter(Boolean))
            .slice(0, rowsAvail),
        ph = 66 + textRows.length * 18 + (mobile ? 44 : controls.length * 40) + 8;
    ui.panel(px, py, pw2, ph, tint, 0.9);
    ui.tag('Fenomeno del pianeta · prototipo', px + 18, py + 16, tint);
    ui.text(entry.phenomenon, px + 18, py + 36, 'sub', palette.pale);
    textRows.forEach((t, i) => ui.text(t, px + 18, py + 66 + i * 18, 'micro', i < 2 ? palette.pale : palette.muted));
    controls.forEach((c, i) => {
        const half = (pw2 - 36) / 2,
            cx = mobile ? px + 18 + i * (half + 0) : px + 18,
            cw = mobile ? half - 6 : pw2 - 36,
            y = py + 66 + textRows.length * 18 + 4 + (mobile ? 0 : i * 40),
            v = c.get(),
            step = c.step,
            unitLabel = c.unit && c.unit !== '1' ? ' ' + c.unit : '';
        if (!mobile) ui.text(c.label, cx, y + 10, 'micro', palette.muted);
        ui.text(
            (mobile ? (pw.short?.[c.key] || c.label) + ' = ' : '') + fmtNum(v, 3) + (mobile ? '' : unitLabel),
            cx + cw - 94,
            y + 9,
            mobile ? 'micro' : 'mini',
            palette.pale,
            { align: 'right' }
        );
        for (const [j, dir] of [
            [0, -1],
            [1, 1]
        ]) {
            ui.button(
                c.id + '-' + (dir < 0 ? 'down' : 'up'),
                dir < 0 ? '−' : '+',
                cx + cw - 82 + j * 44,
                y,
                38,
                32,
                () => c.set(clamp(Number((v + dir * step).toPrecision(12)), c.min, c.max)),
                { disabled: dir < 0 ? v <= c.min : v >= c.max, aria: (dir < 0 ? 'Diminuisci ' : 'Aumenta ') + c.label }
            );
        }
    });
    for (const l of world.worldLabels || []) {
        const [x, y, depth] = l.screen;
        if (depth <= 0 || x < 40 || x > w - 40 || y < 240 || y > renderer.h - 100) continue;
        const t = `${fmtNum(l.T - 273.15, 3)} °C · blu ${Math.round(l.f * 100)}%`,
            tw = renderer.textWidth(t, 'micro') + 14;
        renderer.roundRect(x - tw / 2, y - 10, tw, 20, 6, color(theme.bg, 0.88));
        ui.text(t, x, y - 6, 'micro', palette.pale, { align: 'center' });
    }
}
