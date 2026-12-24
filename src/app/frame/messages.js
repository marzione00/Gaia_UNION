/** The band of the messages to the reader. */
import { color } from '../../renderer/math.js';
import { palette, theme } from '../../ui/toolkit.js';
import { renderer, ui } from '../core/context.js';
import { state } from '../core/state.js';

/** Messages have a band of their own (3.1.0), where nothing has to be read or pressed: the left of the bottom bar on
 * wide screens, the line under the name of the site on phones. A long message is shown a piece at a time, each for
 * the time it takes to read it; the whole of it is in the live region from the start. */
export function messageBand() {
    const now = performance.now(),
        w = renderer.w,
        h = renderer.h,
        mobile = w < 850;
    if (!state.toast || !(now < state.toastUntil)) {
        state.toastShown = null;
        return;
    }
    const voice = state.toastVoice,
        tag = voice ? 'BORDO' : '',
        keys = ui.buttons.find(b => b.id === 'key-guide'),
        back = ui.buttons.find(b => b.id === 'back-page' && b.y > h - 40),
        credits = ui.buttons.find(b => b.id === 'credits');
    const stop = Math.min(...[keys, back, credits].filter(b => b && b.x > 120).map(b => b.x), w) - 14;
    const box = mobile ? { x: 14, y: 55, w: w - 28, h: 41 } : { x: 14, y: h - 34, w: stop - 14, h: 32 };
    const lines = mobile ? 2 : 1,
        tx = box.x + 12 + (tag ? 46 : 0),
        tw = box.w - (tx - box.x) - 10;
    const key = state.toast + '|' + voice + '|' + w;
    if (state.toastShown?.key !== key) {
        const pieces = messagePieces(state.toast, tw, lines),
            times = pieces.map(p => Math.max(2800, 900 + 48 * p.join(' ').length));
        state.toastShown = { key, pieces, times, from: now };
        state.toastUntil =
            now +
            Math.max(
                pieces.length > 1 ? 0 : 4500,
                times.reduce((a, b) => a + b, 0)
            );
    }
    const M = state.toastShown;
    let k = 0,
        t = now - M.from;
    while (k < M.pieces.length - 1 && t >= M.times[k]) t -= M.times[k++];
    const tint = voice ? palette.cyan : palette.lime;
    renderer.rect(box.x - 14, box.y, box.w + 20, box.h, color(theme.bg, 1));
    renderer.roundRect(box.x, box.y, box.w, box.h, 8, color(theme.raised, 1), color(theme.line, 1));
    renderer.roundRect(box.x + 4, box.y + 6, 3, box.h - 12, 1.5, tint);
    if (tag) ui.text(tag, box.x + 14, box.y + box.h / 2 - 8, 'micro', tint);
    const one = M.pieces[k],
        y0 = box.y + (box.h - one.length * 17) / 2;
    one.forEach((line, i) => ui.text(line, tx, y0 + i * 17, 'micro', palette.pale));
}

/** A message broken into pieces of `lines` lines, `width` wide. */
function messagePieces(text, width, lines) {
    const rows = [];
    let line = '';
    for (const word of String(text).split(/\s+/).filter(Boolean)) {
        const next = line ? line + ' ' + word : word;
        if (line && renderer.textWidth(next, 'micro') > width) {
            rows.push(line);
            line = word;
        } else line = next;
    }
    if (line) rows.push(line);
    const out = [];
    for (let i = 0; i < rows.length; i += lines) out.push(rows.slice(i, i + lines));
    return out.length ? out : [['']];
}
