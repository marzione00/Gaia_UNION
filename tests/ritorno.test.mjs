/** Back to the cruiser (1.104.1): a page opened while docked or in flight leads back to the cruiser where it was. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { KEYS, buttonKey } from '../src/navigation/tasti.js';

const read = p => fs.readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const app = read('src/app.js');
const FORBIDDEN = [/—/, /\bnon (solo|soltanto)\b/i, /\bnon\b[^.;:\n]{0,80}\bma\b/i, /\bnon\b[^.;\n]{0,70}:/i, /, e non /i, /, non /i, /, ma non /i];

test('ritorno: il cambio di vista conserva l’incrociatore per le pagine e lo lascia per le viste della mappa', () => {
    const leave = app.slice(app.indexOf('function leaveView('), app.indexOf('function enterSystem('));
    assert.ok(leave.indexOf('S.cruiseAway = { cruise: S.cruise, system: Number(was[1]) }') < leave.indexOf('cruise: null'), 'conservato prima di essere tolto');
    assert.match(leave, /!WORLD_SCENES\.includes\(S\.scene\)/);
    assert.match(app, /const WORLD_SCENES = \['galaxy', 'region', 'system', 'orbit', 'surface'\];/);
    // Forgotten in another system, taken back once the view of its system has opened.
    const tick = app.slice(app.indexOf('function cruiseTick()'), app.indexOf('const C = CR.C'));
    assert.match(tick, /WORLD_SCENES\.includes\(S\.scene\) && S\.system !== A\.system\) S\.cruiseAway = null/);
    assert.match(tick, /S\.resumeAway && S\.scene === 'system' && S\.system === A\.system && W\.cameraProgress === 1 && !S\.cruise\) resumeAway\(\)/);
    assert.match(app, /if \(S\.cruiseAway\?\.system === S\.system\) \{ resumeAway\(\); return; \}/);
});

test('ritorno: pulsante, Esc, Backspace e ← riportano all’incrociatore; a bordo ← fa quello che fa Esc', () => {
    assert.match(app, /if \(awayPage\(\)\) return \{ kind: 'cruiser', scene: 'system', name: CRUISER_NAME \};/);
    assert.match(app, /function backToParent\(\) \{[^\n]*if \(awayPage\(\)\) \{ returnToCruise\(\); return; \} if \(S\.scene === 'system' && S\.cruise\) \{ if \(!S\.cruise\.shuttle\) \{ if \(moored\(\)\) leaveDock\(\); else stopCruise\(\); \} return; \}/);
    assert.match(app, /e\.key === 'Backspace' && !S\.menu && !S\.settings && !S\.editing && \(parentOf\(S\) \|\| awayPage\(\)\)/);
    assert.ok(app.includes("U.button('cruise-back', '← RETURN TO ' + CRUISER_NAME"), 'nella barra in alto');
    assert.ok(app.includes("U.button('cruise-back', '← ' + CRUISER_NAME"), 'nella barra in basso');
    assert.match(app, /const back = mothershipHere\(\) \? returnToCruiser : awayOrbit\(\) \? returnToCruise : null;/);
    assert.equal(buttonKey('pagina', 'cruise-back'), 'Esc'); assert.equal(buttonKey('orbita', 'mothership'), 'C');
    const msgs = app.slice(app.indexOf('function resumeAway()'), app.indexOf('function resumeAway()') + 400);
    for (const t of ['Di nuovo a bordo del', 'Di nuovo ai comandi del']) assert.ok(msgs.includes(t), t);
    for (const [, what] of KEYS.pagina) for (const r of FORBIDDEN) assert.ok(!r.test(what), what);
    for (const r of FORBIDDEN) assert.ok(!r.test('Torna al Viator, dove l’hai lasciato'));
});
