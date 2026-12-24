/** Back from the pages (1.104.1, 1.104.2): a page leads back to the view it was opened from, the cruiser docked or in
 * flight, the walk on foot and the flight of the ship included. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { KEYS, buttonKey } from '../src/navigation/tasti.js';
import { sorgente } from './aiuti/sorgenti.mjs';

const read = p => fs.readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const app = sorgente('src/app');
const FORBIDDEN = [
    /—/,
    /\bnon (solo|soltanto)\b/i,
    /\bnon\b[^.;:\n]{0,80}\bma\b/i,
    /\bnon\b[^.;\n]{0,70}:/i,
    /, e non /i,
    /, non /i,
    /, ma non /i
];

test('ritorno: il cambio di vista conserva l’incrociatore per le pagine e lo lascia per le viste della mappa', () => {
    const leave = app.slice(app.indexOf('function leaveView('), app.indexOf('function enterSystem('));
    assert.ok(
        leave.indexOf('state.cruiseAway = { cruise: state.cruise, system: Number(was[1]) }') <
            leave.indexOf('cruise: null'),
        'conservato prima di essere tolto'
    );
    assert.match(leave, /!WORLD_SCENES\.includes\(state\.scene\)/);
    assert.ok(app.includes(/const WORLD_SCENES = \['galaxy', 'region', 'system', 'orbit', 'surface'\];/));
    // Forgotten in another system, taken back once the view of its system has opened.
    const tick = app.slice(app.indexOf('function cruiseTick()'), app.indexOf('const C = CR.C'));
    assert.match(tick, /WORLD_SCENES\.includes\(state\.scene\) && S\.system !== A\.system\) S\.cruiseAway = null/);
    assert.match(
        tick,
        /S\.resumeAway && S\.scene === 'system' && S\.system === A\.system && W\.cameraProgress === 1 && !state\.cruise\) resumeAway\(\)/
    );
    assert.ok(app.includes(/if \(state\.cruiseAway\?\.system === state\.system\) \{ resumeAway\(\); return; \}/));
});

test('ritorno: ogni pagina torna alla vista da cui è stata aperta, la nave e la camminata comprese', () => {
    // The history: a page remembers the view it is opened from, a view of the map reached without going back starts anew.
    const route = app.slice(app.indexOf('function route('), app.indexOf('function leaveView('));
    assert.match(
        route,
        /if \(!state\.backing\) \{ if \(WORLD_SCENES\.includes\(scene\)\) S\.back = \[\]; else if \(scene !== S\.scene\) \{ S\.back\.push\(backEntry\(\)\);/
    );
    assert.ok(
        route.indexOf('state.back.push(backEntry())') < route.indexOf('navigation.move(state, scene, extra)'),
        'prima di lasciare la vista'
    );
    assert.ok(
        app.includes(/function parseHash\(\) \{[^\n]*if \(WORLD_SCENES\.includes\(p\.scene\)\) state\.back = \[\];/)
    );
    // What is kept: for a walk or a flight the explorer, the ship and the region; for the cruiser its own memory.
    const entry = app.slice(app.indexOf('function backEntry()'), app.indexOf('function backName('));
    for (const k of [
        'avatar: state.avatar',
        'lander: state.lander',
        'flight: state.flight',
        'region: state.region',
        'e.cruise = true',
        'unit: education?.id'
    ])
        assert.ok(entry.includes(k), k);
    const back = app.slice(app.indexOf('function goBack()'), app.indexOf('function returnToCruise()'));
    assert.match(back, /if \(e\.cruise && S\.cruiseAway\) \{ S\.back = \[\]; returnToCruise\(\); return true; \}/);
    assert.match(
        back,
        /if \(walk\) Object\.assign\(S, \{ explore: true, avatar: e\.avatar, lander: e\.lander, flight: e\.flight, region: e\.region/
    );
    // The ways back: the button in the top bar or in the bottom bar, Esc, Backspace, ← and the close of the book and of the library.
    assert.ok(
        app.includes(
            /if \(pageBack\(\)\) \{ const e = state\.back\.at\(-1\); return \{ kind: 'back', scene: e\.scene, name: backName\(e\) \}; \}/
        )
    );
    assert.ok(
        app.includes(
            /function backToParent\(\) \{[^\n]*if \(pageBack\(\)\) \{ goBack\(\); return; \} if \(orbitFromCruiser\(\)\) \{[^}]*\} if \(state\.scene === 'system' && state\.cruise\) \{ if \(!state\.cruise\.shuttle\) \{ if \(moored\(\)\) leaveDock\(\); else stopCruise\(\); \} return; \}/
        )
    );
    assert.ok(
        app.includes(
            /e\.key === 'Backspace' && !state\.menu && !state\.settings && !state\.editing && \(parentOf\(state\) \|\| pageBack\(\)\)/
        )
    );
    assert.ok(app.includes("ui.button('back-page', backLabel()"), 'nella barra in alto');
    assert.ok(
        app.includes("ui.button('back-page', fitText('← ' + backName(state.back.at(-1))"),
        'nella barra in basso'
    );
    assert.ok(app.includes(/function leaveLibrary\(\) \{ if \(goBack\(\)\) return;/));
    assert.ok(app.includes(/onClose: \(\) => backToParent\(\)/));
    assert.ok(
        app.includes(/const back = mothershipHere\(\) \? returnToCruiser : awayOrbit\(\) \? returnToCruise : null;/)
    );
    // The orbit reached from the cruiser or by the shuttle leads back to the cruiser, which waits there.
    assert.ok(
        app.includes(
            /function cruiseToOrbit\(\) \{[^\n]*state\.cruiseAway = \{ cruise: state\.cruise, system: state\.system, orbit: t\.index \}; state\.cruise = null;/
        )
    );
    assert.ok(
        app.includes(
            /const orbitFromCruiser = \(\) => state\.scene === 'orbit' && \(!!mothershipHere\(\) \|\| \(awayOrbit\(\) && state\.cruiseAway\.orbit === state\.selected\)\);/
        )
    );
    assert.ok(
        app.includes(
            /if \(orbitFromCruiser\(\)\) \{ if \(mothershipHere\(\)\) returnToCruiser\(\); else returnToCruise\(\); return; \}/
        )
    );
    assert.equal(buttonKey('pagina', 'back-page'), 'Esc');
    assert.equal(buttonKey('orbita', 'mothership'), 'C');
    const msgs = app.slice(app.indexOf('function resumeAway()'), app.indexOf('function resumeAway()') + 400);
    for (const t of ['Di nuovo a bordo del', 'Di nuovo ai comandi del']) assert.ok(msgs.includes(t), t);
    const names = app.slice(app.indexOf('function backName('), app.indexOf('const backLabel'));
    for (const t of ['Esplorazione', 'Volo', 'Stazioni', 'Argomenti', 'Scheda dell’unità', 'Diario'])
        assert.ok(names.includes(`'${t}'`), t);
    for (const [, what] of KEYS.pagina) for (const r of FORBIDDEN) assert.ok(!r.test(what), what);
});
