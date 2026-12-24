/** Text fitted to a width on the canvas. */
import { palette } from '../../ui/toolkit.js';
import { renderer, ui } from './context.js';

export function wrapClipText(s, x, y, w, style = 'body', c = palette.muted, max = 3) {
    return ui.wrap(s, x, y, w, c, style === 'body' ? 25 : 19, max, style);
}

/** A line cut to a width, with an ellipsis when something is left out (1.104.3); `track` is the letter spacing. */
export function fitText(s, w, style = 'micro', track = 0) {
    const width = t => renderer.textWidth(t, style, track);
    let t = String(s);
    if (width(t) <= w) return t;
    while (t.length > 1 && width(t + '…') > w) t = t.slice(0, -1);
    return t.trimEnd() + '…';
}

/** The page PERCORSI (1.92.0): one page with the paths of the units and the thematic paths of the modules. A
 * thematic path opens in the library of the modules; its next stage opens directly. */
/** `s` cut to `width` pixels in `style`, with an ellipsis when it is cut. */
export function fit(s, width, style = 'micro') {
    if (renderer.textWidth(s, style) <= width) return s;
    let o = s;
    while (o.length > 1 && renderer.textWidth(o + '…', style) > width) o = o.slice(0, -1);
    return o.trimEnd() + '…';
}
