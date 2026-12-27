/** Back from the pages (1.104.1, 1.104.2): a page leads back to the view it was opened from, the cruiser docked or in
 * flight, the walk on foot and the flight of the ship included. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { KEYS, buttonKey } from '../../src/navigation/tasti.js';
import { connect } from '../../src/app/core/context.js';
import { CRUISER_NAME } from '../../src/app/core/names.js';
import { state, WORLD_SCENES } from '../../src/app/core/state.js';
import { atEntrance, markEntrance, reopenEntrance } from '../../src/app/navigation/entrance.js';
import { backName } from '../../src/app/navigation/history.js';
import { fixture } from '../aiuti/atlas-fixture.mjs';
import { compatto, sorgente } from '../aiuti/sorgenti.mjs';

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
    const leave = app.funzione('leaveView').compatto,
        away = compatto('state.cruiseAway = { cruise: state.cruise, system: Number(was[1])');
    assert.ok(leave.includes(away), 'conservato');
    assert.ok(leave.indexOf(away) < leave.indexOf(compatto('cruise: null')), 'prima di essere tolto');
    assert.ok(leave.includes(compatto('!WORLD_SCENES.includes(state.scene)')));
    assert.deepEqual(WORLD_SCENES, ['galaxy', 'region', 'system', 'orbit', 'surface']);
    // Forgotten in another system, taken back once the view of its system has opened.
    const tick = app.funzione('cruiseTick');
    assert.ok(
        tick.includes('WORLD_SCENES.includes(state.scene) && state.system !== A.system) state.cruiseAway = null')
    );
    for (const s of ['state.resumeAway', "state.scene === 'system'", 'world.cameraProgress === 1', 'resumeAway()'])
        assert.ok(tick.includes(s), s);
    assert.ok(
        app.funzione('startCruise').includes('if (state.cruiseAway?.system === state.system) { resumeAway(); return; }')
    );
});

test('ritorno: ogni pagina torna alla vista da cui è stata aperta, la nave e la camminata comprese', () => {
    // The history: a page remembers the view it is opened from, a view of the map reached without going back starts anew.
    const route = app.funzione('route').compatto,
        push = compatto('state.back.push(backEntry())');
    assert.ok(route.includes(push) && route.includes(compatto('if (WORLD_SCENES.includes(scene)) state.back = [];')));
    assert.ok(
        route.indexOf(push) < route.indexOf(compatto('navigation.move(state, scene, extra)')),
        'prima di lasciare la vista'
    );
    assert.ok(app.funzione('parseHash').includes('if (WORLD_SCENES.includes(p.scene)) state.back = [];'));
    // What is kept: for a walk or a flight the explorer, the ship and the region; for the cruiser its own memory.
    const entry = app.funzione('backEntry');
    for (const k of [
        'avatar: state.avatar',
        'lander: state.lander',
        'flight: state.flight',
        'region: state.region',
        'e.cruise = true',
        'unit: education?.id'
    ])
        assert.ok(entry.includes(k), k);
    const back = app.funzione('goBack');
    assert.ok(back.includes('if (e.cruise && state.cruiseAway) { state.back = []; returnToCruise(); return true; }'));
    assert.ok(back.includes('explore: true, avatar: e.avatar, lander: e.lander, flight: e.flight, region: e.region'));
    // The ways back: the button in the top bar or in the bottom bar, Esc, Backspace, ← and the close of the book and of the library.
    assert.ok(app.includes("return { kind: 'back', scene: e.scene, name: backName(e) }"));
    const parent = app.funzione('backToParent').compatto;
    assert.ok(
        parent.indexOf(compatto('goBack()')) < parent.indexOf(compatto('orbitFromCruiser()')) &&
            parent.indexOf(compatto('orbitFromCruiser()')) < parent.indexOf(compatto('stopCruise()')),
        'prima la pagina, poi l’orbita, poi l’incrociatore'
    );
    assert.ok(app.funzione('backspaceKey').includes('parentOf(state) || pageBack()'));
    assert.ok(app.includes("ui.button('back-page', backLabel()"), 'nella barra in alto');
    assert.ok(
        app.includes("ui.button('back-page', fitText('← ' + backName(state.back.at(-1))"),
        'nella barra in basso'
    );
    assert.ok(app.funzione('leaveLibrary').includes('if (goBack()) return;'));
    assert.ok(app.includes('onClose: () => backToParent()'));
    assert.ok(app.includes('const back = mothershipHere() ? returnToCruiser : awayOrbit() ? returnToCruise : null;'));
    // The orbit reached from the cruiser or by the shuttle leads back to the cruiser, which waits there.
    assert.ok(
        app
            .funzione('cruiseToOrbit')
            .includes(
                'state.cruiseAway = { cruise: state.cruise, system: state.system, orbit: t.index }; state.cruise = null;'
            )
    );
    assert.ok(
        app.includes(
            "state.scene === 'orbit' && (!!mothershipHere() || (awayOrbit() && state.cruiseAway.orbit === state.selected))"
        )
    );
    assert.equal(buttonKey('pagina', 'back-page'), 'Esc');
    assert.equal(buttonKey('orbita', 'mothership'), 'C');
    for (const t of ['Di nuovo a bordo del', 'Di nuovo ai comandi del'])
        assert.ok(app.funzione('resumeAway').includes(t), t);
    // The name of each page: backName() asks the catalogue only for the titles of the units.
    connect({ catalogue: { modules: [{ title: 'Potenze' }] } });
    const names = {
        surface: 'Stazioni',
        catalogue: 'Argomenti',
        briefing: 'Scheda dell’unità',
        journal: 'Diario',
        orbit: 'Potenze',
        altrove: 'Indietro'
    };
    for (const [scene, name] of Object.entries(names)) assert.equal(backName({ scene, selected: 0 }), name);
    assert.equal(backName({ scene: 'surface', explore: true }), 'Esplorazione');
    assert.equal(backName({ scene: 'surface', flight: {} }), 'Volo');
    assert.equal(backName({ scene: 'system', cruise: true }), CRUISER_NAME);
    for (const [, what] of KEYS.pagina) for (const r of FORBIDDEN) assert.ok(!r.test(what), what);
});

test('ritorno: chi apre una pagina dall’ingresso ritrova l’ingresso, chi è passato alla mappa ritrova la mappa', async () => {
    // Una cronologia finta: le voci, quella corrente e i due modi di scriverla.
    const voci = [null],
        prima = globalThis.location;
    globalThis.location = { href: 'https://esempio.it/' };
    globalThis.history = {
        get state() {
            return voci.at(-1);
        },
        replaceState: s => (voci[voci.length - 1] = s),
        pushState: s => voci.push(s)
    };
    const f = fixture();
    f.api.entrance = markEntrance;
    connect({ atlas: f.A });
    try {
        f.A.open('welcome');
        assert.ok(atEntrance());
        // Una pagina aperta con lo stesso tocco: la voce dell'ingresso conserva il segno.
        f.A.close();
        globalThis.history.pushState(null);
        await null;
        assert.ok(!atEntrance());
        voci.pop();
        assert.ok(atEntrance());
        state.scene = 'galaxy';
        reopenEntrance();
        assert.equal(f.A.sheet, 'welcome');
        // Chi chiude l'ingresso e resta sulla mappa la ritrova.
        f.A.close();
        await null;
        assert.ok(!atEntrance());
        reopenEntrance();
        assert.equal(f.A.sheet, null);
        assert.equal(backName({ scene: 'galaxy', entrance: true }), 'Ingresso');
        assert.equal(backName({ scene: 'galaxy' }), 'Galassia');
    } finally {
        connect({ atlas: null });
        delete globalThis.history;
        if (prima) globalThis.location = prima;
        else delete globalThis.location;
    }
    assert.ok(app.funzione('backEntry').includes("if (state.scene === 'galaxy' && atEntrance()) e.entrance = true"));
    assert.ok(app.funzione('goBack').includes("if (e.entrance) atlas?.open('welcome')"));
});
