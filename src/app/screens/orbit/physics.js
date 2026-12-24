/** The physical card of a planet and the instruments that fill it. */
import {
    BASE_ROWS,
    explorerMode,
    instrumentForRow,
    INSTRUMENTS,
    onBoard,
    SURFACE_ROWS
} from '../../../navigation/instruments.js';
import { palette } from '../../../ui/toolkit.js';
import { physicsRows, planetPhysics, speciesCount } from '../../../worlds/planet-physics.js';
import { instrumentSections, renderer, ui } from '../../core/context.js';
import { state, store } from '../../core/state.js';
import { sectorColors } from '../../core/units.js';
import { route } from '../../navigation/routes.js';

/** Physical card of the planet in orbit: star and orbit, then the four spheres. Two columns on desktop,
 * two pages on phones. */
/** Which card rows the ship can show now: all of them outside the explorer mode. The presence of life is
 * shown once the explorer has landed on the planet. */
export function cardReveal(index = state.selected) {
    if (!explorerMode(store.data)) return null;
    const board = onBoard(store.data, instrumentSections),
        down = landed(index);
    return label =>
        BASE_ROWS.includes(label) || board.has(instrumentForRow(label)?.id) || (down && SURFACE_ROWS.includes(label));
}

/** Whether the explorer has landed on planet `index` (a registered species also counts, from older saves). */
export const landed = index => {
    const r = store.data.explore[String(index)];
    return !!(r && (r.v === 1 || r.s?.length));
};

/** Records the landing on planet `index`. */
export function markLanded(index) {
    const key = String(index);
    if (store.data.explore[key]?.v === 1) return;
    (store.data.explore[key] ||= { s: [], l: [] }).v = 1;
    store.save();
}

/** Logs in the diary which instruments have measured the planet in orbit. */
function logMeasurements(index) {
    if (!explorerMode(store.data)) return;
    const board = [...onBoard(store.data, instrumentSections)],
        key = String(index),
        rec = store.data.explore[key];
    if (!board.length || board.every(id => rec?.m?.includes(id))) return;
    const r = (store.data.explore[key] ||= { s: [], l: [] });
    r.m = INSTRUMENTS.map(i => i.id).filter(id => board.includes(id) || r.m?.includes(id));
    store.save();
}

export function physicsPanel(m, mobile) {
    const w = renderer.w,
        h = renderer.h,
        tint = sectorColors[m.sector],
        reveal = cardReveal(),
        groups = physicsRows(planetPhysics()[state.selected], speciesCount(state.selected), reveal);
    logMeasurements(state.selected);
    const pw = mobile ? w - 36 : Math.min(720, w - 420),
        px = mobile ? 18 : w - pw - 36,
        py = mobile ? 108 : 247,
        colW = mobile ? pw - 36 : (pw - 60) / 2,
        line = 18;
    // Narrow phones put each label above its value.
    const stacked = colW < 300,
        labelW = stacked ? 0 : mobile ? 126 : 130,
        rowH = v => (stacked ? line : 0) + renderer.multilineCount(v, colW - labelW, 'micro') * line + 6;
    const groupH = ([, rows]) => 26 + rows.reduce((s, [, v]) => s + rowH(v), 0) + 8,
        height = col => col.reduce((y, g) => y + groupH(g), 0);
    // Desktop: two columns. Phones: as many groups per page as the screen holds.
    let pages = [groups.slice(0, 2), groups.slice(2)];
    if (mobile) {
        const room = h - py - 100 - 58 - 52,
            pack = limit => {
                const out = [[]];
                for (const g of groups) {
                    if (out.at(-1).length && height(out.at(-1)) + groupH(g) > limit) out.push([]);
                    out.at(-1).push(g);
                }
                return out;
            };
        // As few pages as the screen allows, then balanced so the last page is not nearly empty.
        const n = pack(room).length;
        pages = pack(room);
        for (let limit = height(groups) / n; limit < room; limit += 12) {
            const p = pack(limit);
            if (p.length === n) {
                pages = p;
                break;
            }
        }
    }
    const page = Math.min(state.physicsPage || 0, pages.length - 1),
        columns = mobile ? [pages[page]] : pages;
    const ph = 58 + Math.max(...columns.map(height)) + (mobile ? 52 : 6);
    ui.panel(px, py, pw, ph, tint, 0.92);
    // On the narrowest phones the shorter heading leaves room for the ship button.
    ui.tag(pw < 330 ? 'Dati fisici' : 'Dati fisici del pianeta', px + 18, py + 18, tint);
    if (reveal && !mobile)
        ui.text(
            `Strumenti a bordo: ${onBoard(store.data, instrumentSections).size} di ${INSTRUMENTS.length}`,
            px + pw - 118,
            py + 19,
            'micro',
            palette.muted,
            { align: 'right' }
        );
    ui.button('physics-ship', 'NAVE', px + pw - 104, py + 8, 86, 32, () => route('ship'), {
        aria: 'Apri la nave: strumenti a bordo e da ottenere'
    });
    columns.forEach((col, k) => {
        const x = px + 18 + k * (colW + 24);
        let y = py + 48;
        for (const [heading, rows] of col) {
            ui.text(heading, x, y, 'mini', palette.amber);
            y += 26;
            for (const [label, value, hidden] of rows) {
                ui.text(label, x, y, 'micro', palette.muted);
                if (stacked) y += line;
                y +=
                    ui.wrap(
                        value,
                        x + labelW,
                        y,
                        colW - labelW,
                        hidden ? palette.dim : palette.pale,
                        line,
                        6,
                        'micro'
                    ) *
                        line +
                    6;
            }
            y += 8;
        }
    });
    if (mobile) {
        const by = py + ph - 46;
        ui.text(page + 1 + ' di ' + pages.length, px + pw / 2, by + 11, 'micro', palette.muted, { align: 'center' });
        ui.button(
            'physics-prev',
            'INDIETRO',
            px + 16,
            by,
            96,
            36,
            () => {
                state.physicsPage = page - 1;
            },
            { disabled: page === 0, aria: 'Pagina precedente dei dati fisici' }
        );
        ui.button(
            'physics-next',
            'AVANTI',
            px + pw - 112,
            by,
            96,
            36,
            () => {
                state.physicsPage = page + 1;
            },
            { disabled: page === pages.length - 1, aria: 'Pagina successiva dei dati fisici' }
        );
    }
}
