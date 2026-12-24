/** Panels of blocks divided into pages and tabs. */
import { fittedRows } from '../../education/course-ui.js';
import { clamp } from '../../renderer.js';
import { C } from '../../ui/toolkit.js';
import { renderer, ui } from '../core/context.js';
import { state } from '../core/state.js';

/** Lines of text as blocks of the paged panel; the last one carries the gap below the paragraph. */
export function textBlocks(t, c, at, w, gap = 10) {
    const rows = fittedRows(renderer, [t], w, 'micro').filter(Boolean);
    return rows.map((r, k) => ({
        h: 18 + (k === rows.length - 1 ? gap : 0),
        draw: y => ui.text(r, at, y, 'micro', c)
    }));
}

/** Tabs above a panel of blocks ({ h, draw(y), keep }) packed into pages, shared by the Nucleo di Gaia and
 * the outposts. `tabs` are [id, label, phone label]; S[tabKey] and S[pageKey] hold the tab and the page. */
export function pagedTabs(prefix, name, tabs, tabKey, pageKey, blocksOf, tint = C.lime) {
    const w = renderer.w,
        h = renderer.h,
        mobile = w < 850,
        short = h < 700;
    // Short phones have no subtitle, and the tabs move up into its room.
    const x = mobile ? 18 : 40,
        ww = mobile ? w - 36 : w - 80,
        top = short ? 196 : 238,
        tab = (state[tabKey] ||= tabs[0][0]),
        tw = Math.min(240, (ww - 8 * (tabs.length - 1)) / tabs.length);
    tabs.forEach(([id, label, phone], k) =>
        ui.button(
            prefix + '-' + id,
            mobile && phone ? phone : label,
            x + k * (tw + 8),
            top,
            tw,
            36,
            () => {
                state[tabKey] = id;
                state[pageKey] = 0;
            },
            { active: tab === id, small: mobile }
        )
    );
    const py = top + 48,
        ph = h - py - 104,
        room = ph - 28 - 50,
        blocks = blocksOf(tab, x, ww, mobile);
    // Blocks are packed into pages as tall as the panel; a heading never ends a page.
    const pages = [[]];
    let used = 0;
    blocks.forEach((b, k) => {
        const need = b.h + (b.keep && blocks[k + 1] ? blocks[k + 1].h : 0);
        if (pages.at(-1).length && used + need > room) {
            pages.push([]);
            used = 0;
        }
        pages.at(-1).push(b);
        used += b.h;
    });
    const page = (state[pageKey] = clamp(state[pageKey] || 0, 0, pages.length - 1));
    ui.panel(x, py, ww, ph, tint, 0.9);
    let y = py + 16;
    for (const b of pages[page]) {
        b.draw(y);
        y += b.h;
    }
    if (pages.length > 1) {
        // The page buttons leave room for the counter between them on the narrowest phones.
        const by = py + ph - 46,
            pb = Math.min(110, (ww - 32 - 64) / 2);
        ui.text(page + 1 + ' di ' + pages.length, x + ww / 2, by + 11, 'micro', C.muted, { align: 'center' });
        ui.button(
            prefix + '-prev',
            'INDIETRO',
            x + 16,
            by,
            pb,
            36,
            () => {
                state[pageKey] = page - 1;
            },
            { disabled: page === 0, small: true }
        );
        ui.buttons.at(-1).label = 'Pagina precedente ' + name;
        ui.button(
            prefix + '-next',
            'AVANTI',
            x + ww - 16 - pb,
            by,
            pb,
            36,
            () => {
                state[pageKey] = page + 1;
            },
            { disabled: page === pages.length - 1, small: true }
        );
        ui.buttons.at(-1).label = 'Pagina successiva ' + name;
    }
}
