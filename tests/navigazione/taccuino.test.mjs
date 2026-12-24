/** The routes of the thematic paths on the map, the light of the areas and the notebook of the explorer (1.94.0). */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { MILESTONES, milestones, planetLight, areaLight, passport } from '../../src/navigation/taccuino.js';
import { routePoints, alongRoute } from '../../src/navigation/atlas-scene.js';
import { routeSystems, GUIDE } from '../../src/navigation/atlas-model.js';
import { PAGES } from '../../src/navigation/ricerca.js';
import { AREAS } from '../../src/scene/systems.js';
import { catalogueOf, readPaths } from '../../src/moduli/biblioteca.js';
import { sorgente } from '../aiuti/sorgenti.mjs';

const read = p => fs.readFileSync(new URL('../../' + p, import.meta.url), 'utf8'),
    json = p => JSON.parse(read(p));
const FORBIDDEN = [
    /—/,
    /\bnon (solo|soltanto)\b/i,
    /\bnon\b[^.;:\n]{0,80}\bma\b/i,
    /\bnon\b[^.;\n]{0,70}:/i,
    /, e non /i,
    /, non /i
];

test('taccuino: quattordici traguardi, raggiunti al loro obiettivo e con la parte fatta', () => {
    assert.equal(MILESTONES.length, 14);
    assert.equal(new Set(MILESTONES.map(m => m.id)).size, 14);
    for (const m of MILESTONES) {
        assert.ok(m.goal > 0 && m.mark && m.title && m.text.length <= 40, m.id);
        for (const rx of FORBIDDEN) assert.doesNotMatch(m.title + ' ' + m.text, rx);
    }
    const none = milestones({});
    assert.ok(none.every(m => !m.done && m.share === 0 && m.value === 0));
    const some = milestones({ modules: 12, walked: 2500, solved: 10, book: 'x' });
    const by = id => some.find(m => m.id === id);
    assert.equal(by('prima-lettura').done, true);
    assert.equal(by('dieci-moduli').done, true);
    assert.equal(by('cento-moduli').done, false);
    assert.equal(by('cento-moduli').share, 0.12);
    assert.equal(by('cammino').share, 0.25);
    assert.equal(by('esercizi').done, true);
    assert.equal(by('libro').value, 0);
});

test("luce: un pianeta si accende con i moduli letti, l'esplorazione e l'unità completata; un'area con la media dei suoi pianeti", () => {
    assert.equal(planetLight({}), 0);
    assert.equal(planetLight({ explored: true, course: true }), 1);
    assert.equal(planetLight({ explored: true }), 0.5);
    // With modules, the share read counts twice.
    assert.equal(planetLight({ modules: 1 }), 0.5);
    assert.equal(planetLight({ modules: 0.5, explored: true, course: false }), 0.5);
    const planets = [];
    planets[24] = { modules: 1, explored: true };
    planets[41] = { modules: 0.5 };
    const L = areaLight(AREAS, planets);
    assert.equal(L.length, 30);
    for (let k = 0; k < 30; k++) {
        assert.ok(L[k] >= 0 && L[k] <= 1);
        if (!AREAS[k].units.includes(24) && !AREAS[k].units.includes(41)) assert.equal(L[k], 0);
    }
    const a = AREAS.findIndex(x => x.units.includes(24));
    assert.ok(Math.abs(L[a] - 3 / 4 / AREAS[a].units.length) < 1e-9);
    assert.deepEqual(
        passport(planets).map(s => s.index),
        [24, 41]
    );
});

test('rotte: le rotte tematiche passano per i sistemi delle tappe, e la luce corre lungo la rotta', () => {
    const list = catalogueOf(json('content/moduli/index.json')),
        paths = readPaths(json('content/moduli/percorsi.json'), list),
        modules = json('content/catalogue.json').modules;
    for (const p of paths) {
        const ids = routeSystems({ units: p.stages.map(s => s.entry.unit) }, modules);
        assert.ok(ids.length >= 2, p.id);
        for (let i = 1; i < ids.length; i++) assert.notEqual(ids[i], ids[i - 1]);
    }
    const systems = [{ position: [0, 0, 0] }, { position: [10, 0, 0] }, { position: [10, 0, 10] }],
        parts = routePoints([0, 1, 2], systems);
    assert.equal(parts.length, 2);
    assert.equal(parts[0].length, 17);
    // The arcs rise above the plane between two systems.
    assert.ok(parts[0][8][1] > 1.4);
    assert.deepEqual(alongRoute(parts, 0), [0, 0, 0]);
    assert.deepEqual(
        alongRoute(parts, 1).map(v => Math.round(v * 1e6) / 1e6),
        [0, 0, 0]
    );
    const mid = alongRoute(parts, 0.5);
    assert.ok(Math.abs(mid[0] - 10) < 0.6 && Math.abs(mid[2]) < 0.6, String(mid));
    assert.equal(alongRoute([], 0.3), null);
});

test('rotte, luce e taccuino collegati nella mappa, nella pagina dei percorsi e nel diario', () => {
    const app = sorgente('src/app'),
        ui = sorgente('src/navigation/atlas-ui.js'),
        scene = sorgente('src/navigation/atlas-scene.js');
    for (const s of [
        'function planetsState()',
        'const mapLight = () => areaLight(AREAS, planetsState())',
        'function notebookStats()',
        'function notebookUI(x, by, ww, hh)',
        'function lifeGlyph(kind, cx, cy, c)',
        'function stamp(cx, cy, r, mark, c, done, share = 0)',
        "ui.button('journal-notebook', 'TACCUINO'",
        "dockButton('thematic-route-' + p.id, 'ROTTA', 'mappa'",
        "atlas?.showRoute('tema-' + p.id)",
        'thematicPaths:()=>library?.paths||null',
        'light:()=>mapLight()',
        "g.to === 'notebook'"
    ])
        assert.ok(app.includes(s), s);
    for (const s of [
        'get allPaths()',
        'showRoute(id)',
        'startRouteTour()',
        "'VIAGGIO LUNGO LA ROTTA'",
        'APRI LA TAPPA',
        'LUCE ${lux}%',
        "id:'tema-'+p.id",
        'light:this.api.light?.()'
    ])
        assert.ok(ui.includes(s), s);
    for (const s of [
        'path?.thematic?[1,.84,.46,1]',
        'alongRoute(this.routeParts',
        'renderer.frameStats.atlasLit=this.lit'
    ])
        assert.ok(scene.includes(s), s);
    assert.ok(PAGES.some(p => p[0] === 'taccuino' && p[4].to === 'notebook'));
    assert.ok(GUIDE[0].text.includes('alone') && GUIDE[4].text.includes('in oro'));
});
