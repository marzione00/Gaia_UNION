/** The pieces of every sheet: text, buttons, body of the panel, pages. */
import { displayText, fittedRows } from '../../education/course-ui.js';
import { clamp, color } from '../../renderer.js';
import { indicesForSystem } from '../../scene/systems.js';
import { palette, caseLabel, theme } from '../../ui/toolkit.js';
import { contains, unitStatus } from '../atlas-model.js';
import { scaledText } from '../text.js';

export const controlsMethods = {
    /** Per area: completed units, unit count, and whether any unit was started or visited. */
    progress() {
        return this.world.systems.map(sys => {
            const units = indicesForSystem(sys.id)
                    .map(i => this.catalogue.modules[i])
                    .filter(Boolean),
                codes = units.map(m => unitStatus(m, this.store.data).code);
            return {
                done: codes.filter(c => c === 'complete').length,
                n: Math.max(1, units.length),
                active: codes.some(c => c !== 'new')
            };
        });
    },

    focusKey(id) {
        this.hoverId = id;
        const p = this.world.projections.find(p => p.type === 'system' && p.index === id);
        if (!p || !contains(this.layout.map, p.x, p.y)) this.focusSystem(id);
    },

    actions() {
        if (this.sheet || this.S.menu || this.S.settings || this.world.cameraProgress < 1) return [];
        return this.world.systems.map(s => ({
            id: 'scene-system-' + s.id,
            label: `Seleziona l’area ${s.name}, ${s.discipline}, ${s.planets.length} unità.`,
            action: () => this.selectSystem(s.id, true)
        }));
    },

    key(e) {
        if (e.target?.tagName === 'INPUT' || e.target?.tagName === 'TEXTAREA') return false;
        if (e.key === 'Escape' && this.sheet) {
            e.preventDefault();
            this.close();
            return true;
        }
        // Ctrl+K opens the search of the whole site (1.92.0, src/app.js).
        if (e.altKey && e.key.toLowerCase() === 'a') {
            e.preventDefault();
            this.open('access');
            return true;
        }
        if (
            this.sheet &&
            ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', ' '].includes(e.key) &&
            e.target?.tagName !== 'BUTTON'
        ) {
            e.preventDefault();
            return true;
        }
        if (this.S.scene === 'galaxy' && !this.sheet && e.key === 'Home') {
            e.preventDefault();
            this.reset();
            return true;
        }
        return false;
    },

    text(t, x, y, width, style = 'body', tint = palette.pale, scale = this.prefs.textScale) {
        // A cut text ends with an ellipsis (1.104.3).
        const full = displayText(t);
        let text = full;
        while (text.length && this.R.textWidth(text, style) * scale > width) text = text.slice(0, -1);
        if (text !== full && text.length > 1) text = text.slice(0, -1).trimEnd() + '…';
        scaledText(this.R, text, x, y, style, tint, scale);
    },

    button(U, id, label, x, y, w, action, options = {}) {
        U.button('atlas-' + id, '', x, y, w, 44, action, { ...options, aria: label });
        const scale = Math.min(this.prefs.textScale, 1.25);
        let str = caseLabel(displayText(label));
        const style = this.R.textWidth(str, 'mini') * scale > w - 14 ? 'micro' : 'mini';
        while (str.length && this.R.textWidth(str, style) * scale > w - 14) str = str.slice(0, -1);
        scaledText(
            this.R,
            str,
            x + w / 2,
            y + (44 - (style === 'mini' ? 14 : 13) * scale) / 2 - 1,
            style,
            options.disabled ? palette.dim : options.active ? color(theme.ink) : palette.pale,
            scale,
            { align: 'center' }
        );
    },

    body(U, texts, r, { footer = 0 } = {}) {
        const scale = this.prefs.textScale,
            line = 24 * scale,
            rows = fittedRows(this.R, texts, (r.w - 28) / scale),
            count = Math.max(1, Math.floor((r.h - footer - 65) / line)),
            pages = Math.max(1, Math.ceil(rows.length / count));
        this.previewPage = clamp(this.previewPage, 0, pages - 1);
        rows.slice(this.previewPage * count, (this.previewPage + 1) * count).forEach((t, i) =>
            scaledText(this.R, t, r.x + 14, r.y + 8 + i * line, 'body', palette.pale, scale)
        );
        const y = r.y + r.h - footer - 48;
        this.button(U, 'read-prev', '<', r.x + 14, y, 48, () => this.previewPage--, {
            disabled: this.previewPage === 0
        });
        this.text(`${this.previewPage + 1} / ${pages}`, r.x + 78, y + 12, r.w - 148, 'mini', palette.muted, 1);
        this.button(U, 'read-next', '>', r.x + r.w - 62, y, 48, () => this.previewPage++, {
            disabled: this.previewPage === pages - 1
        });
    },

    pager(U, r, pages) {
        const y = r.y + r.h - 46;
        this.button(U, 'page-prev', '<', r.x, y, 48, () => this.page--, { disabled: this.page === 0 });
        this.text(`${this.page + 1} / ${pages}`, r.x + 66, y + 12, r.w - 132, 'mini', palette.muted, 1);
        this.button(U, 'page-next', '>', r.x + r.w - 48, y, 48, () => this.page++, {
            disabled: this.page >= pages - 1
        });
    }
};
