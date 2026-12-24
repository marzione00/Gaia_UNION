/** Back from the pages (1.104.1, 1.104.2): a page leads back to the view it was opened from, the cruiser docked or in
 * flight, the walk on foot and the flight of the ship included. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { KEYS, buttonKey } from '../src/navigation/tasti.js';

const read = p => fs.readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const app = read('src/app.js');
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
        leave.indexOf('S.cruiseAway = { cruise: S.cruise, system: Number(was[1]) }') < leave.indexOf('cruise: null'),
        'conservato prima di essere tolto'
    );
    assert.match(leave, /!WORLD_SCENES\.includes\(S\.scene\)/);
    assert.match(app, /const WORLD_SCENES = \['galaxy', 'region', 'system', 'orbit', 'surface'\];/);
    // Forgotten in another system, taken back once the view of its system has opened.
    const tick = app.slice(app.indexOf('function cruiseTick()'), app.indexOf('const C = CR.C'));
    assert.match(tick, /WORLD_SCENES\.includes\(S\.scene\) && S\.system !== A\.system\) S\.cruiseAway = null/);
    assert.match(
        tick,
        /S\.resumeAway && S\.scene === 'system' && S\.system === A\.system && W\.cameraProgress === 1 && !S\.cruise\) resumeAway\(\)/
    );
    assert.match(app, /if \(S\.cruiseAway\?\.system === S\.system\) \{ resumeAway\(\); return; \}/);
});

test('ritorno: ogni pagina torna alla vista da cui è stata aperta, la nave e la camminata comprese', () => {
    // The history: a page remembers the view it is opened from, a view of the map reached without going back starts anew.
    const route = app.slice(app.indexOf('function route('), app.indexOf('function leaveView('));
    assert.match(
        route,
        /if \(!S\.backing\) \{ if \(WORLD_SCENES\.includes\(scene\)\) S\.back = \[\]; else if \(scene !== S\.scene\) \{ S\.back\.push\(backEntry\(\)\);/
    );
    assert.ok(
        route.indexOf('S.back.push(backEntry())') < route.indexOf('navigation.move(S, scene, extra)'),
        'prima di lasciare la vista'
    );
    assert.match(app, /function parseHash\(\) \{[^\n]*if \(WORLD_SCENES\.includes\(p\.scene\)\) S\.back = \[\];/);
    // What is kept: for a walk or a flight the explorer, the ship and the region; for the cruiser its own memory.
    const entry = app.slice(app.indexOf('function backEntry()'), app.indexOf('function backName('));
    for (const k of [
        'avatar: S.avatar',
        'lander: S.lander',
        'flight: S.flight',
        'region: S.region',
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
    assert.match(
        app,
        /if \(pageBack\(\)\) \{ const e = S\.back\.at\(-1\); return \{ kind: 'back', scene: e\.scene, name: backName\(e\) \}; \}/
    );
    assert.match(
        app,
        /function backToParent\(\) \{[^\n]*if \(pageBack\(\)\) \{ goBack\(\); return; \} if \(orbitFromCruiser\(\)\) \{[^}]*\} if \(S\.scene === 'system' && S\.cruise\) \{ if \(!S\.cruise\.shuttle\) \{ if \(moored\(\)\) leaveDock\(\); else stopCruise\(\); \} return; \}/
    );
    assert.match(
        app,
        /e\.key === 'Backspace' && !S\.menu && !S\.settings && !S\.editing && \(parentOf\(S\) \|\| pageBack\(\)\)/
    );
    assert.ok(app.includes("U.button('back-page', backLabel()"), 'nella barra in alto');
    assert.ok(app.includes("U.button('back-page', fitText('← ' + backName(S.back.at(-1))"), 'nella barra in basso');
    assert.match(app, /function leaveLibrary\(\) \{ if \(goBack\(\)\) return;/);
    assert.match(app, /onClose: \(\) => backToParent\(\)/);
    assert.match(app, /const back = mothershipHere\(\) \? returnToCruiser : awayOrbit\(\) \? returnToCruise : null;/);
    // The orbit reached from the cruiser or by the shuttle leads back to the cruiser, which waits there.
    assert.match(
        app,
        /function cruiseToOrbit\(\) \{[^\n]*S\.cruiseAway = \{ cruise: S\.cruise, system: S\.system, orbit: t\.index \}; S\.cruise = null;/
    );
    assert.match(
        app,
        /const orbitFromCruiser = \(\) => S\.scene === 'orbit' && \(!!mothershipHere\(\) \|\| \(awayOrbit\(\) && S\.cruiseAway\.orbit === S\.selected\)\);/
    );
    assert.match(
        app,
        /if \(orbitFromCruiser\(\)\) \{ if \(mothershipHere\(\)\) returnToCruiser\(\); else returnToCruise\(\); return; \}/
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
