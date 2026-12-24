/** The colours of the interface and the kit of controls drawn on the canvas: panels, buttons, sliders, tags. */
import { inglese } from '../lingua.js';
import { clamp, color } from '../renderer/math.js';
// Direction A, "osservatorio notturno": deep navy surfaces, one interactive accent, one colour per discipline.
export const palette = {
    pale: color('#eef2f8'),
    cyan: color('#8ab8ff'),
    lime: color('#9fe0bf'),
    amber: color('#f0c27a'),
    purple: color('#b9a6ff'),
    muted: color('#aeb9cb'),
    dim: color('#8592a8'),
    red: color('#ff9c8a')
};
export const theme = {
    bg: '#070c18',
    surface: '#0e1728',
    raised: '#18243a',
    hover: '#213050',
    line: '#273754',
    ink: '#08111f',
    scrim: '#060a14'
};
// Matematica, fisica, chimica, biologia: the same four colours mark the arms of the galaxy,
// the area markers, the orbits of the units and the accents of the unit screens.
export const DISCIPLINE_HEX = ['#f2b766', '#7fb2ff', '#b49cff', '#6fd3a0'];
export const DISCIPLINE = DISCIPLINE_HEX.map(h => color(h));
const KEEP = new Set([
    'A',
    'B',
    'Q',
    'A/B',
    'JSON',
    'CSV',
    'PDF',
    'GAIA',
    'DNA',
    'RNA',
    'ATP',
    'PCR',
    'UV',
    'SI',
    'PH',
    'OK'
]);
/** One-letter Italian words, and «si», written in capitals between two other words (1.105.0): «Zeri, segni e
 * punti esclusi», «Le conoscenze si collegano», «Sì, è garantita». A capital letter after these words names a
 * scenario or a symbol and stays: «Conserva A», «Scenario A conservato». */
const SMALL = new Set(inglese ? ['A'] : ['E', 'I', 'O', 'È', 'A', 'SI']),
    SCENARIO =
        /^(CONFIGURATION|PREDICTION|EXPERIMENT|SAVE|KEEP|RECORD|COMPARE|POINT|SCENARIO|CONFIGURAZIONE|PREVISIONE|ESPERIMENTO|SALVA|CONSERVA|REGISTRA|CONFRONTA|ZERO|PUNTO)$/;
/** Labels written in capitals in the source are shown in sentence case; acronyms, symbols of one letter
 * and words with digits keep their form. Text that already has lower-case words is left untouched. */
export function caseLabel(t) {
    if (t === 'EN' || t === 'IT') return t; // il pulsante della lingua (3.0.0)
    const s = String(t);
    if (!/[A-ZÀ-Ý]{2}/.test(s) || /[a-zà-ÿ]{2}/.test(s)) return s;
    const words = [...s.matchAll(/[A-Za-zÀ-ÿ’'0-9]+/g)];
    let k = -1;
    const out = s.replace(/[A-Za-zÀ-ÿ’'0-9]+/g, w => {
        k++;
        if (SMALL.has(w) && k > 0 && k < words.length - 1 && !(w === 'A' && SCENARIO.test(words[k - 1][0])))
            return w.toLowerCase();
        return w === w.toUpperCase() && w.length > 1 && !/\d/.test(w) && !KEEP.has(w) ? w.toLowerCase() : w;
    });
    return out.replace(/[A-Za-zÀ-ÿ]/, c => c.toUpperCase());
}
export const SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', '-': '⁻' };
/** Readable numbers: Italian decimal comma, at most `sig` significant digits, powers of ten as 1,2 · 10⁻⁹. */
export function fmtNum(x, sig = 4) {
    if (x === null || !Number.isFinite(x)) return 'non definito';
    if (x === 0) return '0';
    const a = Math.abs(x);
    if (a >= 1e5 || a < 1e-3) {
        const [m, e] = x.toExponential(Math.max(0, sig - 1)).split('e');
        const mant = String(Number(m)).replace('.', ',').replace('-', '−');
        return (
            (mant === '1' ? '' : mant === '−1' ? '−' : mant + ' · ') +
            '10' +
            String(Number(e))
                .split('')
                .map(c => SUP[c])
                .join('')
        );
    }
    return Number(x.toPrecision(sig)).toLocaleString('it-IT', { maximumSignificantDigits: sig }).replace('-', '−');
}
export class UI {
    constructor(R) {
        this.R = R;
        this.buttons = [];
        this.focus = null;
        this.hover = null;
    }
    begin() {
        this.buttons = [];
    }
    text(t, x, y, s = 'body', c = palette.pale, o = {}) {
        this.R.text(t, x, y, s, c, o);
    }
    // Tags are written in capitals; a symbol of one letter after capital words keeps its case (LATO x, MORTALITÀ γ).
    tag(t, x, y, c = palette.cyan) {
        const parts = String(t).split(/(\s+|[()/,·=:])/),
            symbol = w => /^[a-zα-ω]$/u.test(w),
            caps = parts.filter(w => !symbol(w)).join('');
        this.text(
            parts.map(w => (symbol(w) && caps === caps.toUpperCase() ? w : w.toUpperCase())).join(''),
            x,
            y,
            'micro',
            c,
            { track: 0.7 }
        );
    }
    wrap(t, x, y, w, c = palette.muted, line = 25, max = 99, style = 'body') {
        return this.R.multiline(t, x, y, w, style, c, line, max);
    }
    panel(x, y, w, h, c = palette.cyan, alpha = 0.66) {
        const R = this.R;
        R.roundRect(
            x,
            y,
            w,
            h,
            14,
            color(theme.surface, R.highContrast ? 1 : Math.max(0.94, alpha)),
            color(theme.line, 0.9)
        );
        R.line([x + 16, y + 0.5], [x + Math.min(w * 0.3, 120), y + 0.5], [...c.slice(0, 3), 0.9], 2);
    }
    button(id, label, x, y, w, h, action, { active = false, disabled = false, key = null, aria = label } = {}) {
        const R = this.R,
            hover = this.hover === id && !disabled,
            focus = this.focus === id;
        // Without an explicit key the button takes the one of its id (this.keyOf, set by the app); '' means none.
        key ??= this.keyOf?.(id) || '';
        const fill = active ? palette.cyan : color(disabled ? '#111a2c' : hover ? theme.hover : theme.raised, 1);
        R.roundRect(x, y, w, h, Math.min(10, h / 2), fill);
        if (focus)
            R.roundRect(
                x - 3,
                y - 3,
                w + 6,
                h + 6,
                Math.min(12, h / 2 + 3),
                color('#000000', 0),
                color('#ffffff', 0.85),
                0
            );
        const text = caseLabel(label),
            ink = active ? color(theme.ink) : disabled ? palette.dim : palette.pale;
        // The key of the keyboard (1.104.0) sits at the right end, when the label still fits whole beside it.
        let cap = this.capWidth(key);
        if (cap && R.textWidth(text, 'micro') > w - cap - 18) cap = 0;
        const room = cap ? w - cap - 10 : w;
        // 14 px labels; 13 px when the button is too narrow; an ellipsis only as a last resort.
        const style = R.textWidth(text, 'mini') <= room - 12 ? 'mini' : 'micro',
            size = style === 'mini' ? 14 : 13;
        let shown = text;
        while (shown.length > 1 && R.textWidth(shown, style) > room - 8) shown = shown.slice(0, -1);
        if (shown !== text && shown.length > 1) shown = shown.slice(0, -1) + '…';
        this.text(shown, x + room / 2 + (cap ? 4 : 0), y + (h - size) / 2 - 1, style, ink, { align: 'center' });
        if (cap) this.keycap(key, x + w - cap - 7, y + h / 2, { active, disabled });
        this.buttons.push({ id, label: aria, x, y, w, h, action, disabled, key });
    }
    /** Width of the keycap of a key, 0 when the keys are hidden (touch screens, narrow layouts) or there is none. */
    capWidth(key) {
        return key && this.keys !== false ? Math.max(20, this.R.textWidth(key, 'micro') + 10) : 0;
    }
    /** A keycap centred vertically on cy, from x: the key that runs the same command from the keyboard (1.104.0). */
    keycap(key, x, cy, { active = false, disabled = false, tint = null } = {}) {
        const R = this.R,
            w = this.capWidth(key) || Math.max(20, R.textWidth(key, 'micro') + 10),
            ink = active ? color(theme.ink) : disabled ? palette.dim : palette.pale;
        const edge = active
            ? color(theme.ink, 0.55)
            : tint && !disabled
              ? [...tint.slice(0, 3), 0.85]
              : color(theme.line, 1);
        R.roundRect(x, cy - 10, w, 20, 5, color(active ? '#ffffff' : theme.ink, active ? 0.35 : 0.55), edge);
        this.text(key, x + w / 2, cy - 8, 'micro', ink, { align: 'center' });
        return w;
    }
    slider(id, label, x, y, w, value, min, max, step, onChange, format = String) {
        this.tag(label, x, y);
        this.text(format(value), x + w, y, 'mini', palette.lime, { align: 'right' });
        const t = clamp((value - min) / (max - min), 0, 1);
        this.R.roundRect(x, y + 29, w, 6, 3, color(theme.raised, 1));
        this.R.roundRect(x, y + 29, w * t, 6, 3, palette.cyan);
        this.R.roundRect(x + w * t - 9, y + 23, 18, 18, 9, palette.pale);
        this.buttons.push({ id, label, x, y: y + 19, w, h: 28, slider: true, min, max, step, value, action: onChange });
    }
    metric(label, value, x, y, c = palette.lime) {
        this.tag(label, x, y, palette.muted);
        this.text(value, x, y + 23, 'number', c);
    }
    hit(x, y) {
        return [...this.buttons]
            .reverse()
            .find(b => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h && !b.disabled);
    }
    activate(b, x) {
        if (!b || b.disabled) return;
        if (b.slider) {
            const v = clamp(b.min + clamp((x - b.x) / b.w, 0, 1) * (b.max - b.min), b.min, b.max);
            const stepped = b.min + Math.round((v - b.min) / b.step) * b.step;
            b.action(Number(clamp(stepped, b.min, b.max).toPrecision(12)));
        } else {
            // A hook for the sound of the buttons (1.95.0), set by the app.
            this.onActivate?.(b);
            b.action?.();
        }
    }
    graph(x, y, w, h, series, { xmin = 0, xmax = 1, ymin = 0, ymax = 1, xLabel = '', yLabel = '', ticks = 4 } = {}) {
        const R = this.R;
        for (let i = 0; i <= ticks; i++) {
            const yy = y + h * (i / ticks),
                xx = x + w * (i / ticks);
            R.line([x, yy], [x + w, yy], color(theme.line, 0.7), 1);
            R.line([xx, y], [xx, y + h], color(theme.line, 0.45), 1);
            this.text(fmtNum(ymax - ((ymax - ymin) * i) / ticks, 3), x - 9, yy - 7, 'micro', palette.muted, {
                align: 'right'
            });
            this.text(fmtNum(xmin + ((xmax - xmin) * i) / ticks, 3), xx, y + h + 10, 'micro', palette.muted, {
                align: 'center'
            });
        }
        R.line([x, y], [x, y + h], palette.muted);
        R.line([x, y + h], [x + w, y + h], palette.muted);
        this.text(xLabel, x + w, y + h + 30, 'micro', palette.muted, { align: 'right' });
        this.text(yLabel, x, y - 23, 'micro', palette.muted);
        for (const s of series) {
            let pts = [];
            const flush = () => {
                if (pts.length > 1) R.polyline(pts, s.color || palette.cyan, 2.1, 3);
                pts = [];
            };
            for (const [a, b] of s.points) {
                if (!Number.isFinite(a) || !Number.isFinite(b) || b < ymin || b > ymax || a < xmin || a > xmax) {
                    flush();
                    continue;
                }
                pts.push([x + ((a - xmin) / (xmax - xmin)) * w, y + h - ((b - ymin) / (ymax - ymin)) * h]);
            }
            flush();
        }
    }
}
export class ImageCache {
    constructor(R, resolve = p => p) {
        this.R = R;
        this.resolve = resolve;
        this.items = new Map();
        this.errors = [];
        this.counter = 0;
    }
    get(path) {
        const o = this.items.get(path);
        if (o) {
            o.used = ++this.counter;
            return o;
        }
        const n = { loading: true, used: ++this.counter };
        this.items.set(path, n);
        const image = new Image();
        image.onload = () => {
            try {
                n.texture = this.R.uploadTexture(image);
                n.width = image.width;
                n.height = image.height;
                n.loading = false;
                this.trim();
            } catch (e) {
                n.error = e.message;
                n.loading = false;
                this.errors.push(path);
            }
        };
        image.onerror = () => {
            n.error = 'Risorsa non caricata';
            n.loading = false;
            this.errors.push(path);
        };
        image.src = this.resolve(path);
        return n;
    }
    trim() {
        if (this.items.size <= 18) return;
        const entries = [...this.items.entries()]
            .filter(([, v]) => !v.loading && v.texture)
            .sort((a, b) => a[1].used - b[1].used);
        for (const [k, v] of entries.slice(0, Math.max(0, this.items.size - 18))) {
            this.R.gl.deleteTexture(v.texture);
            this.items.delete(k);
        }
    }
    draw(path, x, y, w, h, uv = [0, 0, 1, 1], invert = false) {
        const item = this.get(path);
        if (item.texture) this.R.drawImage(item.texture, x, y, w, h, uv, invert);
        return item;
    }
}
