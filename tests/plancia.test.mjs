/** The dashboard of the explorer and the first visit (1.93.0). */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { PROFILES, TOURS, tourTarget } from '../src/navigation/visita.js';
import { PAGES } from '../src/navigation/ricerca.js';
import { fresh, cleanState } from '../src/store.js';
import { sorgente } from './aiuti/sorgenti.mjs';

const read = p => fs.readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const app = sorgente('src/app'),
    atlas = sorgente('src/navigation/atlas-ui.js');
const FORBIDDEN = [
    /—/,
    /\bnon (solo|soltanto)\b/i,
    /\bnon\b[^.;:\n]{0,80}\bma\b/i,
    /\bnon\b[^.;\n]{0,70}:/i,
    /, e non /i,
    /, non /i,
    /, ma non /i
];

test('visita: tre passi per ciascuno dei tre profili, con testi nella guida di stile e comandi esistenti', () => {
    assert.deepEqual(Object.keys(PROFILES), ['studente', 'docente', 'curioso']);
    for (const [k, steps] of Object.entries(TOURS)) {
        assert.ok(PROFILES[k]);
        assert.equal(steps.length, 3, k);
        for (const s of steps) {
            assert.ok(s.title && s.text.length > 60 && s.text.length < 260, s.title);
            for (const rx of FORBIDDEN) assert.doesNotMatch(s.title + ' ' + s.text, rx, s.title);
            // Every control framed by a step is a button of the bar at the top, on wide screens and on phones.
            for (const id of [tourTarget(s, false), tourTarget(s, true)])
                assert.ok(
                    id === 'menu' || id === 'site-search'
                        ? app.includes(`ui.button('${id}'`)
                        : id.startsWith('nav-') && app.includes("ui.button('nav-' + id"),
                    id
                );
        }
    }
    assert.equal(tourTarget({ target: 'nav-paths', phone: 'menu' }, true), 'menu');
    assert.equal(tourTarget({ target: 'site-search' }, true), 'site-search');
    assert.ok(PAGES.some(p => p[0] === 'tour' && p[4].to === 'tour'));
});

test('visita: il profilo scelto e la visita vista restano nelle preferenze del diario', () => {
    assert.equal(fresh().preferences.profile, undefined);
    const s = cleanState({ schema: 1, preferences: { profile: 'docente', tourDone: true } });
    assert.equal(s.preferences.profile, 'docente');
    assert.equal(s.preferences.tourDone, true);
    const bad = cleanState({ schema: 1, preferences: { profile: 'ospite', tourDone: 'sì' } });
    assert.equal(bad.preferences.profile, undefined);
    assert.equal(bad.preferences.tourDone, undefined);
});

test("plancia: schede, strumenti con icone per gruppo e visita collegati nell'app", () => {
    for (const s of [
        'function icon(kind, cx, cy, c)',
        'function dockButton(id, label, kind,',
        'const PLANCIA_H = 214',
        'const KEY_LINES = [',
        'function diaryLines()',
        "[['stato', 'STATO'], ['tasti', 'TASTI'], ['diario', 'DIARIO']]",
        "dockButton('explore-jump', 'SALTA', 'salta'",
        "dockButton('explore-scan', 'SCANNER', 'scanner'",
        "['explore-card', 'SCHEDA', 'scheda'",
        'function openTour(profile = null)',
        'function endTour()',
        'function tourUI()',
        'if (state.tour) tourUI();',
        "ui.button('open-tour', 'VISITA GUIDATA'",
        "['tour','VISITA GUIDATA']",
        'startTour:p=>openTour(p)',
        'state.tour ? tourText() :',
        'const under = !mobile && w < 1000'
    ])
        assert.ok(app.includes(s), s);
    for (const k of [
        'salta',
        'rover',
        'scanner',
        'impulso',
        'meteo',
        'fisica',
        'base',
        'nave',
        'mappa',
        'moduli',
        'scheda'
    ])
        assert.ok(app.includes(`kind === '${k}'`), k);
    // The long list of keys left the title of the exploration for the tab TASTI.
    assert.ok(
        !app.includes("'W A S D per camminare, Maiuscolo per correre, spazio per saltare e, tenuto, per lo zaino;")
    );
    assert.ok(
        sorgente('src/navigation/ingresso.js').includes("'welcome-tour-' + k") &&
            atlas.includes('this.api.tourDone?.()')
    );
});
