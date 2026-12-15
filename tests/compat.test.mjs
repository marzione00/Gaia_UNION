/** Safari and devices (1.104.3): fallbacks for Safari 15.0 to 15.3, imported before anything else, and the details
 * that differ on Safari, iPhone and iPad. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = p => fs.readFileSync(new URL('../' + p, import.meta.url), 'utf8');

test('compat: i ripieghi per Safari 15.0-15.3 funzionano e vengono caricati per primi', async () => {
    const saved = { at: Array.prototype.at, sat: String.prototype.at, hasOwn: Object.hasOwn, clone: globalThis.structuredClone };
    try {
        delete Array.prototype.at; delete String.prototype.at; delete Object.hasOwn; delete globalThis.structuredClone;
        await import('../src/compat.js?' + Date.now());
        assert.equal([1, 2, 3].at(-1), 3); assert.equal([1, 2, 3].at(5), undefined); assert.equal('abc'.at(-2), 'b');
        assert.equal(Object.hasOwn({ a: 1 }, 'a'), true); assert.equal(Object.hasOwn(Object.create({ a: 1 }), 'a'), false);
        const v = { x: [1, { y: 2 }] }, c = structuredClone(v); assert.deepEqual(c, v); assert.notEqual(c.x, v.x);
    } finally {
        Object.defineProperty(Array.prototype, 'at', { value: saved.at, writable: true, configurable: true });
        Object.defineProperty(String.prototype, 'at', { value: saved.sat, writable: true, configurable: true });
        Object.hasOwn = saved.hasOwn; globalThis.structuredClone = saved.clone;
    }
    assert.ok(read('src/app.js').startsWith("import './compat.js';"));
    for (const p of ['src/scene/worker.js', 'src/craft/worker.js', 'src/worlds/zone-worker.js']) {
        const s = read(p); assert.ok(s.includes("import '../compat.js';"), p);
        assert.ok(s.indexOf("import '../compat.js';") === s.indexOf('import '), p + ': per primo');
    }
});

test('compat: Safari, iPhone e iPad', () => {
    const app = read('src/app.js'), css = read('src/book/reader.css'), html = read('index.html');
    // Selects drawn by the page, fields of 16 px against the zoom of iOS, hyphens with the prefix.
    assert.match(css, /\.biblioteca-campo select\{-webkit-appearance:none;appearance:none;/);
    assert.match(css, /\.biblioteca-campo input,\.biblioteca-campo select\{font:400 16px/);
    assert.ok(!/[^-]hyphens:auto/.test(css.replace(/-webkit-hyphens:auto;hyphens:auto/g, '')), 'hyphens senza prefisso');
    assert.match(html, /#editor,#atlas-search\{font-size:16px\}/);
    assert.match(html, /#error button\{-webkit-appearance:none;appearance:none;background:#10303f/);
    // Sound after the end of a touch, pinch of the trackpad, context given back.
    assert.match(app, /for \(const type of \['pointerdown', 'pointerup', 'touchend', 'click', 'keydown'\]\) window\.addEventListener\(type, unlockSound/);
    assert.match(app, /canvas\.addEventListener\('gesturechange', e => \{ e\.preventDefault\(\);[^\n]*if \(!pinch && k > 0/);
    assert.match(app, /addEventListener\('webglcontextrestored', \(\) => \{[^\n]*location\.reload\(\)/);
});

test('dispositivi: impaginazione su tablet, telefoni e schermi di circa 1000 pixel', () => {
    const app = read('src/app.js'), renderer = read('src/renderer.js'), atlas = read('src/navigation/atlas-ui.js');
    // Cut texts end with an ellipsis.
    assert.match(renderer, /const put = \(t, more\) => \{ if \(more\) \{ let e = t \+ '…';/);
    assert.match(atlas, /if\(text!==full&&text\.length>1\)text=text\.slice\(0,-1\)\.trimEnd\(\)\+'…'/);
    assert.match(app, /function fitText\(s, w, style = 'micro', track = 0\)/);
    // Topics on phones: two lines of title, the count above the buttons.
    assert.match(app, /if \(mobile\) wrapClipText\(m\.title, tx, yy \+ 10, tw, 'mini', C\.pale, 2\);/);
    assert.match(app, /mobile \? h - 106 : h - 72, 'micro', C\.muted, \{ align: 'center' \}\);/);
    // The zoom of the system clear of FLY VIATOR, the bands under the header without overlaps.
    assert.match(app, /const zx=Math\.max\(w\/2-66,263\+220\+12\);/);
    assert.match(app, /function titleFade\([^\n]*at = i => Math\.round\(y0 \+ \(y1 - y0\) \* i \/ n\);[^\n]*R\.rect\(0, at\(i\), R\.w, at\(i \+ 1\) - at\(i\)/);
    // Messages clear of buttons and of the joystick; on phones the middle of the view first.
    const toast = app.slice(app.indexOf('const ph = 62 + up, stick = stickZone()'), app.indexOf("U.panel(x, h - 47 - 68 - up - rise"));
    assert.ok(toast.includes('const order = w < 850 ? [bottom, middle, topBar, bottom - rise] : [bottom, bottom - rise, middle, topBar]'));
    assert.ok(toast.includes('stick.x - stick.r - 10'));
    // The guide opens by itself only where it covers nothing; the bottom back button in a free stretch.
    assert.match(app, /if \(covers\) sayAfter\('H, o il pulsante TASTI in basso, apre l’elenco dei tasti di questa vista\.'\); else S\.keyGuide = true;/);
    assert.match(app, /const from = 26 \+ \(both \? R\.textWidth\(lead, 'micro'\) : cw\) \+ 16, to = both \? cx - 16 : w - 12;/);
    // A phone held sideways is asked to turn.
    assert.match(app, /function sidewaysHint\(\) \{[\s\S]*?h >= 460 \|\| w <= h[\s\S]*?'Meglio in verticale: ruota il telefono'/);
});
