/** Integration smoke of the real application with a DOM/WebGL adapter. Not a browser test. */
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../../', import.meta.url)),
    out = path.resolve(process.argv[2] || root + 'qa-all/application.json');
const constants = {
    ARRAY_BUFFER: 0x8892,
    ELEMENT_ARRAY_BUFFER: 0x8893,
    BLEND: 0x0be2,
    CLAMP_TO_EDGE: 0x812f,
    COLOR_ATTACHMENT0: 0x8ce0,
    COLOR_BUFFER_BIT: 0x4000,
    DEPTH_ATTACHMENT: 0x8d00,
    DEPTH_BUFFER_BIT: 0x100,
    DEPTH_COMPONENT: 0x1902,
    DEPTH_COMPONENT24: 0x81a6,
    DEPTH_TEST: 0xb71,
    DYNAMIC_DRAW: 0x88e8,
    FLOAT: 0x1406,
    FRAMEBUFFER: 0x8d40,
    FRAMEBUFFER_COMPLETE: 0x8cd5,
    LINEAR: 0x2601,
    MAX_TEXTURE_SIZE: 0x0d33,
    NEAREST: 0x2600,
    NONE: 0,
    ONE: 1,
    ONE_MINUS_SRC_ALPHA: 0x303,
    POINTS: 0,
    POLYGON_OFFSET_FILL: 0x8037,
    RENDERBUFFER: 0x8d41,
    RGBA: 0x1908,
    RGBA8: 0x8058,
    SRC_ALPHA: 0x302,
    TEXTURE0: 0x84c0,
    TEXTURE1: 0x84c1,
    TEXTURE2: 0x84c2,
    TEXTURE_2D: 0xde1,
    TEXTURE_MAG_FILTER: 0x2800,
    TEXTURE_MIN_FILTER: 0x2801,
    TEXTURE_WRAP_S: 0x2802,
    TEXTURE_WRAP_T: 0x2803,
    TRIANGLES: 4,
    UNSIGNED_BYTE: 0x1401,
    UNSIGNED_INT: 0x1405,
    COMPILE_STATUS: 0x8b81,
    FRAGMENT_SHADER: 0x8b30,
    LINEAR_MIPMAP_LINEAR: 0x2703,
    LINK_STATUS: 0x8b82,
    RENDERER: 0x1f01,
    SHADING_LANGUAGE_VERSION: 0x8b8c,
    STATIC_DRAW: 0x88e4,
    UNPACK_FLIP_Y_WEBGL: 0x9240,
    VERSION: 0x1f02,
    VERTEX_SHADER: 0x8b31,
    SCISSOR_TEST: 0x0c11
};
let id = 0,
    points = [],
    draws = 0;
const gl = new Proxy(constants, {
    get(t, k) {
        if (k in t) return t[k];
        if (k === 'getParameter') return key => (key === constants.MAX_TEXTURE_SIZE ? 4096 : 'Adapter, not GPU');
        if (k === 'getExtension') return () => null;
        if (k === 'getError') return () => 0;
        if (k === 'getShaderParameter' || k === 'getProgramParameter') return () => true;
        if (k === 'checkFramebufferStatus') return () => constants.FRAMEBUFFER_COMPLETE;
        return (...a) => {
            if (k === 'drawElements') draws++;
            if (k === 'drawArrays' && a[0] === 0) points.push(a[2]);
            return k.startsWith('create') || k === 'getUniformLocation' ? { ref: ++id } : null;
        };
    }
});
const listeners = new Map();
function element(name) {
    return {
        name,
        style: {},
        dataset: {},
        value: '',
        textContent: '',
        children: [],
        clientWidth: 1280,
        clientHeight: 900,
        width: 1280,
        height: 900,
        addEventListener(k, f) {
            listeners.set(name + ':' + k, f);
        },
        append(...x) {
            this.children.push(...x);
        },
        replaceChildren(...x) {
            this.children = x;
        },
        querySelector(s) {
            const m = /data-id="([^"]+)"/.exec(s);
            return m ? this.children.find(e => e.dataset?.id === m[1]) || null : null;
        },
        setAttribute() {},
        focus() {
            document.activeElement = this;
            this.onfocus?.();
        },
        blur() {
            this.onblur?.();
            document.activeElement = null;
        },
        setSelectionRange() {},
        select() {},
        setPointerCapture() {},
        releasePointerCapture() {},
        getContext() {
            return gl;
        },
        getBoundingClientRect() {
            return { left: 0, top: 0, width: this.clientWidth, height: this.clientHeight };
        }
    };
}
const elements = Object.fromEntries(
    ['gaia', 'error', 'editor', 'semantic', 'status', 'fileInput', 'semantic-text'].map(x => ['#' + x, element(x)])
);
globalThis.window = globalThis;
window.devicePixelRatio = 1;
window.addEventListener = (k, f) => listeners.set('window:' + k, f);
window.open = () => null;
let clock = 1000;
globalThis.performance = { now: () => clock };
globalThis.document = {
    querySelector: s => elements[s] || null,
    createElement: element,
    addEventListener() {},
    hidden: false
};
globalThis.matchMedia = () => ({ matches: false });
globalThis.location = { href: 'http://gaia.local/', hash: '#/mission?unit=math-c01' };
globalThis.history = {
    pushState(a, b, h) {
        location.hash = h;
    },
    replaceState(a, b, h) {
        location.hash = h;
    }
};
const storage = new Map();
globalThis.localStorage = { getItem: k => storage.get(k) || null, setItem: (k, v) => storage.set(k, v) };
globalThis.fetch = async p => {
    const file = path.resolve(root, p);
    return {
        ok: fs.existsSync(file),
        json: async () => JSON.parse(fs.readFileSync(file, 'utf8')),
        arrayBuffer: async () => {
            const b = fs.readFileSync(file);
            return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength);
        }
    };
};
globalThis.Image = class {
    set src(p) {
        this._src = p;
        queueMicrotask(() => this.onload?.());
    }
    get src() {
        return this._src;
    }
};
const { stars } = await import('../../src/scene/data.js');
globalThis.Worker = class {
    postMessage({ count, seed }) {
        queueMicrotask(() => this.onmessage({ data: { values: stars(count, seed) } }));
    }
    terminate() {}
};
let nextFrame;
globalThis.requestAnimationFrame = f => {
    nextFrame = f;
    return 1;
};
globalThis.cancelAnimationFrame = () => {};
await import('../../src/app.js');
for (let n = 0; n < 500 && !window.GAIA; n++) await new Promise(r => setImmediate(r));
if (!window.GAIA) throw Error('Init: ' + elements['#error'].children.map(x => x.textContent).join(' '));
const results = [];
async function tick(label) {
    points = [];
    draws = 0;
    clock += 16;
    nextFrame(clock);
    await new Promise(r => setImmediate(r));
    assert.notEqual(
        elements['#error'].style.display,
        'block',
        label + ': ' + elements['#error'].children.map(x => x.textContent).join(' ')
    );
    return { draws, points };
}
function activate(id) {
    const b = GAIA.buttons.find(x => x.id === id);
    assert.ok(b && !b.disabled, id);
    const e = {
        clientX: b.x + b.w / 2,
        clientY: b.y + b.h / 2,
        pointerId: 1,
        pointerType: 'mouse',
        preventDefault() {}
    };
    listeners.get('gaia:pointerdown')(e);
    listeners.get('gaia:pointerup')(e);
}
const catalog = JSON.parse(fs.readFileSync(root + 'content/catalogue.json', 'utf8'));
for (const m of catalog.modules) {
    GAIA.route('mission', { selected: m.planetIndex });
    await tick(m.id + '-load');
    const rendered = await tick(m.id);
    assert.equal(GAIA.education.id, m.id);
    assert.ok(GAIA.buttons.some(b => b.id === 'course-stage-5'));
    assert.ok(rendered.draws > 0);
    assert.ok(elements['#semantic-text'].textContent.includes(m.title));
    results.push({ unit: m.id, scene: GAIA.state.scene, drawCalls: rendered.draws });
}
for (const [scene, extra] of [
    ['catalogue', {}],
    ['paths', {}],
    ['briefing', { selected: 25 }],
    ['theory', { reader: 'math-c08', selected: 7, section: 0 }],
    ['pdf', { pdfPage: 245 }],
    ['lab', { lab: 'daisyworld' }],
    ['quiz', { selected: 7 }],
    ['pilot', { selected: 7 }],
    ['journal', {}],
    ['galaxy', {}],
    ['system', { system: 7 }],
    ['orbit', { selected: 7 }],
    ['surface', { selected: 7 }],
    ['research', {}],
    ['ship', {}],
    ['gaia', {}],
    ['outpost', {}],
    ['region', {}]
]) {
    GAIA.route(scene, extra);
    await tick(scene + '-load');
    const frame = await tick(scene);
    assert.equal(GAIA.state.scene, scene);
    if (['galaxy', 'system', 'orbit'].includes(scene)) assert.deepEqual(frame.points, [1000000]);
    results.push({ scene, drawCalls: frame.draws, points: frame.points });
}
GAIA.route('catalogue');
await tick('catalogue links');
activate('open-paths');
await tick('paths click');
assert.equal(GAIA.state.scene, 'paths');
GAIA.route('mission', { selected: 25 });
await tick('physics');
activate('course-journal');
await tick('journal click');
assert.equal(GAIA.state.scene, 'journal');
assert.equal(GAIA.state.journalTab, 'course:physics-01');
GAIA.route('quiz', { selected: 26 });
await tick('redirect');
assert.equal(GAIA.state.scene, 'mission');
assert.equal(GAIA.education.id, 'physics-02');
assert.equal(GAIA.education.record.stage, 4);
location.hash = '#/quiz?unit=biology-25';
listeners.get('window:hashchange')();
await tick('deep link');
assert.equal(GAIA.education.id, 'biology-25');
assert.equal(GAIA.education.record.stage, 4);
// Physical card of every planet: opened from the orbit view, readable by screen readers, closed again.
for (const m of catalog.modules) {
    GAIA.route('orbit', { selected: m.planetIndex });
    await tick(m.id + '-orbit');
    activate('physics');
    await tick(m.id + '-physics');
    assert.equal(GAIA.state.physicsFor, m.planetIndex);
    assert.ok(elements['#semantic-text'].textContent.startsWith('Dati fisici del pianeta ' + m.title));
    activate('physics');
    await tick(m.id + '-close');
    assert.equal(GAIA.state.physicsFor, null);
    results.push({ unit: m.id, scene: 'orbit-physics' });
}
GAIA.route('orbit', { selected: 120 });
await tick('last system orbit');
activate('back-system');
await tick('back to area');
assert.equal(GAIA.state.scene, 'system');
assert.equal(GAIA.state.system, 29);
assert.equal(GAIA.state.selected, 120);
// Passages: reading the section of a chapter link opens its passage on the map and in the diary.
GAIA.route('galaxy');
await tick('galaxy passages');
const passages = GAIA.atlas.api.passages;
assert.equal(passages.length, 147);
const before = GAIA.atlas.explored.opened,
    target = passages.find(p => !GAIA.atlas.explored.open.has(p.id) && p.links.some(l => l.via === 'capitolo')),
    link = target.links.find(l => l.via === 'capitolo');
GAIA.store.data.read.push('libro:' + link.from + '#' + link.section);
GAIA.store.save();
await tick('passage read');
assert.ok(GAIA.atlas.explored.open.has(target.id));
assert.ok(GAIA.atlas.explored.opened > before);
assert.match(GAIA.atlas.semanticText(), /passaggi scoperti \d+ su 147/);
// Ship: reading the whole radiometer chapter brings it on board; the card then shows light and temperature and logs the measurement.
const radiometer = JSON.parse(fs.readFileSync(root + 'content/atlas/instruments.json', 'utf8')).instruments.find(
    i => i.id === 'radiometro'
);
GAIA.route('orbit', { selected: 30 });
await tick('orbit card');
activate('physics');
await tick('card');
assert.match(elements['#semantic-text'].textContent, /Luce: da misurare con il radiometro infrarosso/);
for (const s of radiometer.sections) GAIA.store.data.read.push('libro:physics-30#' + s);
GAIA.store.save();
await tick('radiometer on board');
await tick('card again');
assert.doesNotMatch(elements['#semantic-text'].textContent, /Luce: da misurare/);
assert.deepEqual(GAIA.store.data.explore['30'].m, ['radiometro']);
activate('physics-ship');
await tick('ship');
assert.equal(GAIA.state.scene, 'ship');
assert.match(elements['#semantic-text'].textContent, /Strumenti a bordo: 1 di 8/);
activate('ship-explorer');
await tick('explorer off');
assert.equal(GAIA.store.data.preferences.explorer, false);
activate('ship-explorer');
await tick('explorer on');
assert.equal(GAIA.store.data.preferences.explorer, true);
// Nucleo di Gaia: the analyser of biosignatures reads the atmosphere of planet 30, the diagnosis waits for the landing, then meets the surface.
const semantic = () => elements['#semantic-text'].textContent,
    bio = JSON.parse(fs.readFileSync(root + 'content/atlas/instruments.json', 'utf8')).instruments.find(
        i => i.id === 'biofirme'
    );
for (const s of bio.sections) GAIA.store.data.read.push('libro:biology-33#' + s);
GAIA.store.save();
GAIA.state.physicsFor = null;
GAIA.route('orbit', { selected: 30 });
await tick('orbit bio');
activate('physics');
await tick('card bio');
await tick('card bio text');
assert.match(semantic(), /Firma atmosferica: ossigeno abbondante senza metano/);
assert.match(semantic(), /Vita: da osservare scendendo in superficie/);
assert.deepEqual(GAIA.store.data.explore['30'].m, ['radiometro', 'biofirme']);
activate('physics-ship');
await tick('ship bio');
activate('ship-gaia');
await tick('gaia');
assert.equal(GAIA.state.scene, 'gaia');
activate('gaia-diagnosi');
await tick('gaia diagnosis');
await tick('gaia diagnosis text');
assert.match(semantic(), /Pianeti analizzati con l’analizzatore di biofirme: 1 su 125/);
assert.match(semantic(), /da verificare scendendo in superficie/);
GAIA.route('surface', { selected: 30 });
await tick('landing');
assert.equal(GAIA.store.data.explore['30'].v, 1);
GAIA.route('gaia');
await tick('gaia after landing');
await tick('gaia after landing text');
assert.match(semantic(), /vita trovata in superficie, oltre ciò che l’atmosfera poteva dire/);
activate('gaia-journal');
await tick('gaia journal');
assert.equal(GAIA.state.scene, 'journal');
assert.equal(GAIA.state.journalTab, 'explore');
activate('open-gaia');
await tick('journal gaia');
assert.equal(GAIA.state.scene, 'gaia');
GAIA.state.physicsFor = null;
GAIA.route('orbit', { selected: 30 });
await tick('orbit landed');
activate('physics');
await tick('card landed');
await tick('card landed text');
assert.match(semantic(), /Vita: \d+ specie in superficie/);
// Expeditions: marking the base exercises of physics-30 completes its orbit expedition; the questions of the path make the orbit expedition of math-c05.
const lists = JSON.parse(fs.readFileSync(root + 'content/atlas/expeditions.json', 'utf8')).units,
    p30 = catalog.modules.find(m => m.id === 'physics-30'),
    c05 = catalog.modules.find(m => m.id === 'math-c05');
GAIA.state.physicsFor = null;
GAIA.route('orbit', { selected: p30.planetIndex });
await tick('orbit expeditions');
activate('expeditions');
await tick('expeditions');
await tick('expeditions text');
assert.match(semantic(), /Spedizione in orbita, esercizi di base del capitolo: 0 di 6\./);
for (const id of lists['physics-30'].base) GAIA.store.data.solved.push('physics-30#' + id);
GAIA.store.save();
await tick('solved');
await tick('solved text');
assert.match(semantic(), /Spedizione in orbita, esercizi di base del capitolo: completata\./);
assert.match(semantic(), /Spedizione in superficie, esercizi intermedi del capitolo: 0 di 6\./);
activate('expedition-medio');
await tick('expedition chapter');
assert.equal(GAIA.state.scene, 'libro');
assert.equal(GAIA.state.bookSection, lists['physics-30'].medio[0]);
const record = GAIA.store.data.courses['math-c05'];
for (const q of lists['math-c05'].questions) record.answers[q.id] = q.correct;
GAIA.store.save();
GAIA.state.physicsFor = null;
GAIA.route('orbit', { selected: c05.planetIndex });
await tick('orbit math');
activate('expeditions');
await tick('expeditions math');
await tick('expeditions math text');
assert.match(semantic(), /Spedizione in orbita, domande del percorso guidato: completata\./);
assert.match(semantic(), /Spedizione in profondità, in attesa del capitolo di matematica: in attesa\./);
activate('expedition-base');
await tick('math questions');
assert.equal(GAIA.state.scene, 'mission');
assert.equal(GAIA.education.id, 'math-c05');
// Outposts: the orbit expedition of physics-30 has built the outpost of its area; another area is still a building site.
GAIA.route('system', { selected: p30.planetIndex });
await tick('system outpost');
await tick('system outpost camera');
const area = GAIA.state.system;
activate('system-outpost');
await tick('outpost');
await tick('outpost text');
assert.equal(GAIA.state.scene, 'outpost');
assert.match(
    semantic(),
    /^Avamposto di ricerca dell’area «[^»]+»\. Avamposto costruito: una spedizione completata su \d+ nell’area\./
);
assert.match(
    semantic(),
    /Radiazione termica e luce delle stelle: capitolo: \d+ di \d+ sezioni lette; percorso guidato/
);
const pageTo = async id => {
    for (let k = 0; k < 8 && !GAIA.buttons.some(b => b.id === id); k++) {
        activate('outpost-next');
        await tick('outpost page');
    }
};
activate('outpost-spedizioni');
await tick('outpost expeditions');
await pageTo('outpost-exp-' + p30.planetIndex);
activate('outpost-exp-' + p30.planetIndex);
await tick('outpost to orbit');
assert.equal(GAIA.state.scene, 'orbit');
assert.equal(GAIA.state.expeditionsFor, p30.planetIndex);
GAIA.route('outpost', { selected: p30.planetIndex });
await tick('outpost back');
activate('outpost-unita');
await tick('outpost units');
await pageTo('outpost-lab-' + p30.planetIndex);
activate('outpost-lab-' + p30.planetIndex);
await tick('outpost lab');
assert.equal(GAIA.state.scene, 'mission');
assert.equal(GAIA.education.id, 'physics-30');
GAIA.route('outpost', { selected: 0 });
await tick('building site');
await tick('building site text');
assert.match(semantic(), /^Cantiere dell’avamposto dell’area/);
activate('outpost-system');
await tick('outpost system');
assert.equal(GAIA.state.scene, 'system');
assert.notEqual(GAIA.state.system, area);
// Regions and worlds of synthesis: the outpost opens the region of its arm, the region leads back to the map with the arm highlighted, the Nucleo records the worlds visited.
GAIA.route('outpost', { selected: p30.planetIndex });
await tick('outpost region');
activate('outpost-region');
await tick('region');
await tick('region text');
assert.equal(GAIA.state.scene, 'region');
assert.match(semantic(), /^Braccio della Fisica\. Il braccio della Fisica ha 9 aree e 40 unità/);
assert.match(semantic(), /Avamposti costruiti: 1 di 9/);
assert.match(semantic(), /La nube del braccio: nube a riflessione\./);
activate('region-rotte');
await tick('region routes');
activate('region-cielo');
await tick('region sky');
activate('region-map');
await tick('region map');
assert.equal(GAIA.state.scene, 'galaxy');
assert.equal(GAIA.state.sector, 1);
GAIA.state.sector = -1;
GAIA.route('gaia');
await tick('gaia synthesis');
activate('gaia-sintesi');
await tick('synthesis');
await tick('synthesis text');
assert.deepEqual(GAIA.store.data.atlas.core, ['venere']);
activate('gaia-world-archeano');
await tick('archean');
await tick('archean text');
assert.deepEqual(GAIA.store.data.atlas.core, ['venere', 'archeano']);
assert.match(semantic(), /Mondi di sintesi, visitati 2 di 3\./);
// The 3D catalogue of stations and ships (1.51.0): from the system, models one after the other, groups, the whole galaxy, a link and the way back.
GAIA.route('system', { system: 7 });
await tick('system craft');
await tick('system craft camera');
activate('system-craft');
await tick('craft');
await tick('craft text');
assert.equal(GAIA.state.scene, 'craft');
assert.match(semantic(), /^Catalogo dei modelli: \d+ modelli nell’elenco\. /);
assert.match(location.hash, /^#\/?craft\?/);
const firstModel = GAIA.state.craftModel;
activate('craft-next');
await tick('craft next');
assert.notEqual(GAIA.state.craftModel, firstModel);
activate('craft-prev');
await tick('craft prev');
assert.equal(GAIA.state.craftModel, firstModel);
activate('craft-group-difesa');
await tick('craft defence');
assert.ok(GAIA.buttons.some(b => b.id.startsWith('craft-item-')));
activate('craft-scope-galassia');
await tick('craft galaxy');
const craftItem = GAIA.buttons.find(b => b.id.startsWith('craft-item-') && !b.active);
activate(craftItem.id);
await tick('craft item');
assert.equal(GAIA.state.craftModel, craftItem.id.slice(11));
location.hash = '#/craft?model=s29-70';
listeners.get('window:hashchange')();
await tick('craft link');
await tick('craft link text');
assert.equal(GAIA.state.craftModel, 's29-70');
assert.match(semantic(), /Nave di difesa/);
activate('craft-system');
await tick('craft to system');
assert.equal(GAIA.state.scene, 'system');
assert.equal(GAIA.state.system, 29);
// Exercises on a station of the catalogue (1.53.0): from the card, one answer, the solution, back to the card; then from the card of a chemistry unit on the map.
location.hash = '#/craft?model=s07-3';
listeners.get('window:hashchange')();
await tick('station drill');
activate('craft-drill');
await tick('station drill open');
assert.match(semantic(), /Esercizio 1 di \d sulla stazione, /);
activate('drill-option-0');
await tick('station drill answer');
assert.match(semantic(), /(Esatto\.|La risposta corretta è )/);
activate('drill-next');
await tick('station drill next');
assert.match(semantic(), /Esercizio 2 di /);
activate('drill-card');
await tick('station drill card');
assert.ok(!/sulla stazione, /.test(semantic()));
GAIA.route('galaxy');
await tick('chain unit');
const chem = GAIA.atlas.catalogue.modules.findIndex(m => m.id === 'chemistry-14');
GAIA.atlas.api.selectIndex(chem);
GAIA.atlas.open('detail');
await tick('chain unit card');
activate('atlas-detail-esercizi');
await tick('chain unit drill');
await tick('chain unit drill text');
assert.equal(GAIA.state.scene, 'craft');
assert.match(semantic(), /Esercizio 1 di \d sulla stazione, /);
// Follow mode (1.58.0): the planet of the selected unit with its panel and accessible text, then back to the system view.
GAIA.route('system', { system: 7 });
await tick('follow system');
for (let n = 0; n < 90 && GAIA.world.cameraProgress < 1; n++) await tick('follow system camera');
activate('system-follow-planet');
await tick('follow planet');
for (let n = 0; n < 90 && GAIA.world.cameraProgress < 1; n++) await tick('follow planet camera');
await tick('follow planet text');
assert.equal(GAIA.state.follow.kind, 'planet');
assert.ok(GAIA.buttons.some(b => b.id === 'follow-close') && GAIA.buttons.some(b => b.id === 'follow-unit'));
assert.match(semantic(), /^Che cosa succede: pianeta di studio, /);
assert.match(semantic(), /Il concetto, Orbite circolari: /);
activate('follow-close');
await tick('follow close');
assert.equal(GAIA.state.follow, null);
// Author and licence (1.61.1) and the page «FONTI» on phones (1.61.2): the line of the bar opens the page, whose buttons stay on screen.
for (const [w, h] of [
    [1280, 900],
    [390, 844],
    [320, 568]
]) {
    Object.assign(elements['#gaia'], { clientWidth: w, clientHeight: h });
    GAIA.route('galaxy');
    await tick('credits ' + w);
    await tick('credits ' + w + ' again');
    activate('credits');
    await tick('sources ' + w);
    assert.equal(GAIA.state.scene, 'sources');
    for (const id of ['source-licence', 'source-pdf', 'source-pdf-fis', 'source-model']) {
        const b = GAIA.buttons.find(x => x.id === id);
        assert.ok(b, id + ' ' + w);
        assert.ok(
            b.x >= 0 && b.x + b.w <= w && b.y + b.h <= h - 36,
            id + ' ' + w + ' ' + JSON.stringify([b.x, b.y, b.w, b.h])
        );
    }
    assert.match(semantic(), /^Fonti e limiti\. Autore e licenza\. GAIA è un progetto di Marzio De Corato/);
}
Object.assign(elements['#gaia'], { clientWidth: 1280, clientHeight: 900 });
GAIA.route('galaxy');
await tick('back to wide');
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(
    out,
    JSON.stringify(
        {
            method: 'Real application imported and exercised with DOM/WebGL adapter; not a browser, GPU or persistence certification',
            passed: results.length + 15,
            cases: results,
            interactionChecks: [
                'catalogue to paths',
                'author and licence opening the sources, on phones too',
                '3D catalogue of stations and ships',
                'exercises on the stations',
                'course to dedicated journal',
                'physics verification to course quiz',
                'biology quiz hashchange',
                'back to area from the last system',
                'reading a section opens its passage',
                'an instrument on board reveals the card and logs the measurement',
                'Lovelock diagnosis waits for the landing in the Nucleo di Gaia',
                'solved exercises and path questions complete the expeditions',
                'the first expedition builds the outpost of its area',
                'regions of the arms and worlds of synthesis',
                'follow an object of the system with the panel «Che cosa succede»'
            ]
        },
        null,
        2
    )
);
console.log('Application checks:', results.length + 15);
