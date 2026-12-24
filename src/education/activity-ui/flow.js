/** Text, buttons and drawings one below the other, on as many pages as they need. */
import { clamp } from '../../renderer.js';
import { C } from '../../ui/toolkit.js';
import { fittedRows } from '../course-ui.js';
import { optionOrder } from '../order.js';

/** The options of step `k` of a problem in the order shown. */
export const stepOrder = (pr, k, st) => optionOrder(pr.id + ':' + k, st.options.length, st.correct);

export const LINE = { body: 25, mini: 20, micro: 18 };

export const pct = x => (Math.round(x * 1000) / 10).toLocaleString('it-IT') + '%';

export const fmt = x => String(x).replace('.', ',').replace('-', '−');

export class Flow {
    constructor(owner, U, rect) {
        this.o = owner;
        this.U = U;
        this.R = owner.R;
        this.rect = rect;
        this.items = [];
        this.w = rect.w - 24;
    }
    text(t, style = 'mini', tint = C.pale) {
        for (const row of fittedRows(this.R, [t], this.w, style).filter(Boolean))
            this.items.push({ h: LINE[style], draw: (x, y) => this.U.text(row, x, y, style, tint) });
        return this;
    }
    gap(h = 6) {
        this.items.push({ h, draw: () => {} });
        return this;
    }
    buttons(list, minW = 64, h = 34) {
        const per = Math.max(1, Math.min(list.length, Math.floor((this.w + 6) / (minW + 6))));
        for (let i = 0; i < list.length; i += per) {
            const chunk = list.slice(i, i + per);
            this.items.push({
                h: h + 6,
                draw: (x, y, w) => {
                    const bw = (w - 6 * (chunk.length - 1)) / chunk.length;
                    chunk.forEach((b, j) => {
                        this.U.button(b.id, b.label, x + j * (bw + 6), y, bw, h, b.action, {
                            active: !!b.active,
                            disabled: !!b.disabled
                        });
                        this.U.buttons.at(-1).label = b.aria || b.label;
                    });
                }
            });
        }
        return this;
    }
    canvas(h, draw) {
        this.items.push({ h, draw });
        return this;
    }
    /** One line of text with small buttons on its right, for lists that the student reorders. */
    row(t, list, style = 'mini', tint = C.pale) {
        const bw = 44,
            gap = 6,
            rows = fittedRows(this.R, [t], this.w - list.length * (bw + gap) - 4, style).filter(Boolean),
            h = Math.max(38, rows.length * LINE[style] + 8);
        this.items.push({
            h: h + 4,
            draw: (x, y, w) => {
                rows.forEach((row, i) =>
                    this.U.text(
                        row,
                        x,
                        y + Math.max(4, (h - rows.length * LINE[style]) / 2) + i * LINE[style],
                        style,
                        tint
                    )
                );
                list.forEach((b, j) => {
                    this.U.button(
                        b.id,
                        b.label,
                        x + w - (list.length - j) * (bw + gap) + gap,
                        y + (h - 34) / 2,
                        bw,
                        34,
                        b.action,
                        { active: !!b.active, disabled: !!b.disabled }
                    );
                    this.U.buttons.at(-1).label = b.aria || b.label;
                });
            }
        });
        return this;
    }
    /** Marks the next item: when the token passed to render changes, the flow opens the page that contains it. */
    mark() {
        this.focus = this.items.length;
        return this;
    }
    /** Items between begin() and end() stay on the same page whenever they fit in one. */
    begin() {
        this.gs = this.items.length;
        return this;
    }
    end() {
        for (let i = this.gs; i < this.items.length; i++) this.items[i].group = this.gs;
        return this;
    }
    render(key, token) {
        const r = this.rect,
            x = r.x + 12,
            top = r.y + 12,
            room = r.h - 60,
            pages = [[]],
            pageOf = [];
        let used = 0;
        this.items.forEach((item, i) => {
            const head = item.group === i,
                gh = head ? this.items.filter(o => o.group === i).reduce((a, o) => a + o.h, 0) : item.h;
            if ((head && gh <= room ? used + gh : used + item.h) > room && pages.at(-1).length) {
                pages.push([]);
                used = 0;
            }
            pages.at(-1).push(item);
            pageOf.push(pages.length - 1);
            used += item.h;
        });
        if (token !== undefined && this.o.pageTokens[key] !== token) {
            this.o.pageTokens[key] = token;
            if (this.focus !== undefined) this.o.pages[key] = pageOf[Math.min(this.focus, pageOf.length - 1)];
        }
        const page = clamp(this.o.pages[key] || 0, 0, pages.length - 1);
        this.o.pages[key] = page;
        let y = top;
        for (const item of pages[page]) {
            item.draw(x, y, this.w, Math.min(item.h, room));
            y += item.h;
        }
        const by = r.y + r.h - 42;
        if (pages.length > 1) {
            this.U.button('act-page-prev', '◂', x, by, 44, 32, () => (this.o.pages[key] = page - 1), {
                disabled: page === 0
            });
            this.U.buttons.at(-1).label = 'Parte precedente dell’attività';
            this.U.text(`${page + 1} / ${pages.length}`, r.x + r.w / 2, by + 9, 'micro', C.muted, { align: 'center' });
            this.U.button('act-page-next', '▸', r.x + r.w - 56, by, 44, 32, () => (this.o.pages[key] = page + 1), {
                disabled: page === pages.length - 1
            });
            this.U.buttons.at(-1).label = 'Parte successiva dell’attività';
        }
        return pages.length;
    }
}
