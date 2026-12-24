/** Where every part of the screen stands. */
import { clamp } from '../../renderer/math.js';

export const layoutMethods = {
    /** Vertical rhythm of the unit screen: desktop, stacked (narrow or short) and compact (height under 700). */
    // 1.107.0: from 760 pixels of height a unit with a model keeps graph and controls side by side (laptops of 768 and
    // 800 pixels used to get tabs, with the controls in one and the graph in another). A unit with an activity keeps
    // the tabs below 820 pixels, where the activity has the whole height.
    navMetrics() {
        const R = this.R,
            stacked = R.w < 1050 || R.h < (this.definition?.activity ? 820 : 760),
            compact = R.h < 700,
            pad = R.w < 500 ? 14 : 24,
            rh = compact ? 32 : stacked ? 38 : 40,
            gap = compact ? 5 : 8;
        if (!stacked)
            return {
                stacked,
                compact,
                pad,
                rh,
                gap,
                stepY: 168,
                rowY: 168 + rh + gap,
                top: 168 + rh + gap + 36 + 14,
                nav: R.h - 82,
                navH: 40
            };
        const stepY = compact ? 166 : 176,
            levelY = stepY + rh + gap,
            viewY = levelY + rh + gap;
        return {
            stacked,
            compact,
            pad,
            rh,
            gap,
            stepY,
            levelY,
            viewY,
            top: viewY + rh + (compact ? 8 : 12),
            nav: compact ? R.h - 78 : R.h - 82,
            navH: compact ? 34 : 40
        };
    },

    layout() {
        const R = this.R,
            nav = this.navMetrics(),
            stacked = nav.stacked,
            pad = nav.pad,
            top = nav.top,
            bottom = R.h - 100,
            body = { x: pad, y: top, w: R.w - pad * 2, h: Math.max(130, bottom - top) };
        if (stacked)
            return {
                nav,
                stacked,
                body,
                left: body,
                right: body,
                plot: body,
                graph: { x: body.x + 6, y: body.y + 86, w: body.w - 12, h: Math.max(60, body.h - 150) },
                controls: body
            };
        const left = { ...body, w: Math.min(540, body.w * 0.4) },
            right = { x: body.x + left.w + 18, y: top, w: body.w - left.w - 18, h: body.h };
        // A wide column puts the controls beside the graph, so the plot keeps the full height;
        // a narrower one stacks them below it.
        let plot, controls;
        if (right.w >= 640) {
            const cw = clamp(right.w * 0.42, 300, 380);
            controls = { x: right.x + right.w - cw, y: right.y, w: cw, h: right.h };
            plot = { x: right.x, y: right.y, w: right.w - cw - 14, h: right.h };
        } else {
            const ch = 262;
            controls = { x: right.x, y: right.y + right.h - ch, w: right.w, h: ch };
            plot = { x: right.x, y: right.y, w: right.w, h: right.h - ch - 12 };
        }
        const graph = { x: plot.x + 6, y: plot.y + 86, w: plot.w - 12, h: Math.max(80, plot.h - 158) };
        return { nav, stacked, body, left, right, plot, graph, controls };
    }
};
