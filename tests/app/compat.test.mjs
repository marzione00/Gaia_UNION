/** Safari and devices (1.104.3): fallbacks for Safari 15.0 to 15.3, imported before anything else, and the details
 * that differ on Safari, iPhone and iPad. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { sorgente } from '../aiuti/sorgenti.mjs';

const read = p => fs.readFileSync(new URL('../../' + p, import.meta.url), 'utf8');

test('compat: i ripieghi per Safari 15.0-15.3 funzionano e vengono caricati per primi', async () => {
    const saved = {
        at: Array.prototype.at,
        sat: String.prototype.at,
        hasOwn: Object.hasOwn,
        clone: globalThis.structuredClone
    };
    try {
        delete Array.prototype.at;
        delete String.prototype.at;
        delete Object.hasOwn;
        delete globalThis.structuredClone;
        await import('../../src/compat.js?' + Date.now());
        assert.equal([1, 2, 3].at(-1), 3);
        assert.equal([1, 2, 3].at(5), undefined);
        assert.equal('abc'.at(-2), 'b');
        assert.equal(Object.hasOwn({ a: 1 }, 'a'), true);
        assert.equal(Object.hasOwn(Object.create({ a: 1 }), 'a'), false);
        const v = { x: [1, { y: 2 }] },
            c = structuredClone(v);
        assert.deepEqual(c, v);
        assert.notEqual(c.x, v.x);
    } finally {
        Object.defineProperty(Array.prototype, 'at', { value: saved.at, writable: true, configurable: true });
        Object.defineProperty(String.prototype, 'at', { value: saved.sat, writable: true, configurable: true });
        Object.hasOwn = saved.hasOwn;
        globalThis.structuredClone = saved.clone;
    }
    const ingresso = read('src/app.js');
    assert.ok(ingresso.indexOf("import './compat.js';") === ingresso.indexOf('import '), 'per primo');
    for (const p of ['src/scene/star-worker.js', 'src/craft/craft-worker.js', 'src/worlds/zone-worker.js']) {
        const s = read(p);
        assert.ok(s.includes("import '../compat.js';"), p);
        assert.ok(s.indexOf("import '../compat.js';") === s.indexOf('import '), p + ': per primo');
    }
});

test('compat: Safari, iPhone e iPad', () => {
    const app = sorgente('src/app'),
        css = sorgente('src/book/reader.css'),
        html = read('index.html');
    // Selects drawn by the page, fields of 16 px against the zoom of iOS, hyphens with the prefix.
    assert.ok(css.includes(/\.biblioteca-campo select\{-webkit-appearance:none;appearance:none;/));
    assert.ok(css.includes(/\.biblioteca-campo input,\.biblioteca-campo select\{font:400 16px/));
    assert.ok(
        !/[^-]hyphens:auto/.test(css.testo.replace(/-webkit-hyphens:auto;hyphens:auto/g, '')),
        'hyphens senza prefisso'
    );
    assert.match(html, /#editor,#atlas-search\{font-size:16px\}/);
    assert.match(html, /#error button\{-webkit-appearance:none;appearance:none;background:#10303f/);
    // Sound after the end of a touch, pinch of the trackpad, context given back.
    assert.ok(
        app.includes(
            /for \(const type of \['pointerdown', 'pointerup', 'touchend', 'click', 'keydown'\]\) window\.addEventListener\(type, unlockSound/
        )
    );
    assert.ok(app.includes("canvas.addEventListener('gesturechange', gestureChanged)"));
    assert.ok(
        app.funzione('gestureChanged').includes('e.preventDefault()') &&
            app.funzione('gestureChanged').includes('!input.pinch')
    );
    assert.ok(app.includes("canvas.addEventListener('webglcontextrestored', contextRestored)"));
    assert.ok(app.funzione('contextRestored').includes('location.reload()'));
});

test('dispositivi: impaginazione su tablet, telefoni e schermi di circa 1000 pixel', () => {
    const app = sorgente('src/app'),
        renderer = sorgente('src/renderer.js'),
        atlas = sorgente('src/navigation/atlas-ui.js');
    // Cut texts end with an ellipsis.
    assert.ok(renderer.includes(/const put = \(t, more\) => \{ if \(more\) \{ let e = t \+ '…';/));
    assert.ok(atlas.includes(/if\(text!==full&&text\.length>1\)text=text\.slice\(0,-1\)\.trimEnd\(\)\+'…'/));
    assert.ok(app.includes(/function fitText\(s, w, style = 'micro', track = 0\)/));
    // Topics on phones: two lines of title, the count above the buttons.
    assert.ok(app.includes("if (mobile) wrapClipText(m.title, tx, yy + 10, tw, 'mini', palette.pale, 2)"));
    assert.ok(app.includes("mobile ? h - 106 : h - 72, 'micro', palette.muted, { align: 'center' }"));
    // The zoom of the system clear of FLY VIATOR, the bands under the header without overlaps.
    assert.ok(app.includes(/const zx=Math\.max\(w\/2-66,263\+220\+12\);/));
    assert.ok(app.funzione('titleFade').includes('renderer.rect(0, at(i), renderer.w, at(i + 1) - at(i)'));
    // Messages have a band of their own since 3.1.0: tests/app/fogli.test.mjs.
    // The guide opens by itself only where it covers nothing; the bottom back button in a free stretch.
    assert.ok(
        app.includes(
            "if (covers) sayAfter('H, o il pulsante TASTI in basso, apre l’elenco dei tasti di questa vista.'); else state.keyGuide = true;"
        )
    );
    assert.ok(
        app.includes(
            /const from = 26 \+ \(both \? renderer\.textWidth\(lead, 'micro'\) : cw\) \+ 16, to = both \? cx - 16 : w - 12;/
        )
    );
    // A phone held sideways is asked to turn.
    assert.ok(
        app.includes(
            /function sidewaysHint\(\) \{[\s\S]*?h >= 460 \|\| w <= h[\s\S]*?'Meglio in verticale: ruota il telefono'/
        )
    );
});
