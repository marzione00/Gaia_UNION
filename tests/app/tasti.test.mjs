/** The keys of the keyboard (1.104.0): one table for the buttons and the guide, in step with the handler. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
    KEYS,
    KEY_PLACES,
    KEY_NAMES,
    GLOBAL_KEYS,
    buttonKey,
    keyPlace,
    keyGuideLines,
    keyName
} from '../../src/navigation/tasti.js';
import { fresh, cleanState } from '../../src/store.js';
import { CRUISER_KEYS, EXPLORER_KEYS, FLIGHT_KEYS, HELD_KEYS } from '../../src/app/input/vehicle-keys.js';
import { sorgente } from '../aiuti/sorgenti.mjs';

const read = p => fs.readFileSync(new URL('../../' + p, import.meta.url), 'utf8');
const app = sorgente('src/app'),
    glyphs = JSON.parse(read('assets/glyphs.json')).styles;
const FORBIDDEN = [
    /—/,
    /\bnon (solo|soltanto)\b/i,
    /\bnon\b[^.;:\n]{0,80}\bma\b/i,
    /\bnon\b[^.;\n]{0,70}:/i,
    /, e non /i,
    /, non /i,
    /, ma non /i
];

test('tabella: ogni luogo ha i suoi tasti, ogni pulsante nominato esiste, un tasto per pulsante', () => {
    assert.deepEqual(Object.keys(KEYS).sort(), Object.keys(KEY_PLACES).sort());
    for (const [place, list] of Object.entries(KEYS)) {
        assert.ok(list.length >= 1, place);
        const seen = new Set();
        for (const [keys, what, id] of list) {
            assert.ok(keys.length >= 1 && what.length > 4 && what.length <= 60, place + ': ' + what);
            for (const r of FORBIDDEN) assert.ok(!r.test(what), what);
            for (const k of keys) {
                assert.ok(!seen.has(k) || k === 'Esc' || k === 'M', `${place}: ${k} due volte`);
                seen.add(k);
            }
            if (id) assert.ok(app.includes(`'${id}'`), `${place}: pulsante ${id} assente`);
        }
    }
    for (const [place, list] of Object.entries(KEYS))
        for (const [keys, , id] of list) if (id) assert.equal(buttonKey(place, id), keys[0], place + ' ' + id);
    assert.equal(buttonKey('volo', 'fly-boost'), '⇧');
    assert.equal(buttonKey('incrociatore', 'cruise-drive'), 'C');
    assert.equal(buttonKey('orbita', 'surface'), '↵');
    assert.equal(buttonKey('piedi', 'explore-jump'), 'Spazio');
    // A button keeps its key only where the key runs it: Esc leads back to the planet at the station, to the stations on foot.
    assert.equal(buttonKey('superficie', 'back-planet'), 'Esc');
    assert.equal(buttonKey('piedi', 'back-planet'), '');
    assert.equal(buttonKey('piedi', 'explore-stop'), 'Esc');
    assert.equal(buttonKey('galassia', 'key-guide'), 'H');
    assert.equal(buttonKey('volo', 'cruise-drive'), '');
});

test('gestore: i tasti della tabella sono quelli che il codice ascolta', () => {
    for (const [place, keys] of [
        ['volo', FLIGHT_KEYS],
        ['incrociatore', CRUISER_KEYS],
        ['piedi', EXPLORER_KEYS]
    ])
        for (const [names] of KEYS[place])
            for (const k of names)
                if (/^[A-Z]$/.test(k)) {
                    const key = k.toLowerCase();
                    assert.ok(
                        key in keys || HELD_KEYS.includes(key) || (place === 'piedi' && key === 'm'),
                        `${place}: ${k} non gestito`
                    );
                }
    // In the system, in orbit, at the station and in the docks the keys run the buttons of the table.
    const buttons = app.funzione('buttonKeys');
    assert.ok(
        buttons.includes("['sistema', 'orbita', 'superficie'].includes(keyPlace(state))") &&
            buttons.includes('pressButtonKey(e)')
    );
    assert.ok(app.funzione('cruiserKeys').includes('pressButtonKey(e)'));
    for (const place of ['sistema', 'orbita', 'superficie', 'attracco', 'porto'])
        for (const [keys, , id] of KEYS[place])
            if (!keys.includes('Esc') && !keys.includes('Spazio') && !keys.some(k => /^[←→↑↓+−]$/.test(k)))
                assert.ok(id, `${place}: ${keys} senza pulsante`);
    // Space pauses the motion in the views of the map and says so.
    assert.ok(app.funzione('pauseKey').includes("say(state.paused ? 'Moto in pausa: Spazio lo riprende.'"));
    // The order in which the handlers see a key: the guide first (H opens it everywhere on the canvas), then Esc and
    // Backspace of the cruiser, before the climb of one level, which led to the galaxy; last the keys of the vehicles.
    const order = app.funzione('HANDLERS').testo,
        at = name => order.indexOf(name);
    for (const [before, after] of [
        ['guideKeys', 'flightKeys'],
        ['cruiserBackKeys', 'backspaceKey'],
        ['backspaceKey', 'flightKeys'],
        ['flightKeys', 'cruiserKeys'],
        ['cruiserKeys', 'explorerKeys'],
        ['explorerKeys', 'buttonKeys']
    ])
        assert.ok(at(before) > 0 && at(before) < at(after), before + ' prima di ' + after);
    assert.ok(app.funzione('guideKeys').includes("['h', 'H', '?'].includes(e.key)"));
    assert.ok(
        app.includes(
            'ui.keys = !mobile && !state.touch; const place = keyPlace(state); ui.keyOf = id => buttonKey(place, id);'
        )
    );
    assert.ok(app.includes(/ui\.button\('key-guide', 'TASTI'/));
});

test('luogo e nomi dei tasti', () => {
    assert.equal(keyPlace({ scene: 'galaxy' }), 'galassia');
    assert.equal(keyPlace({ scene: 'system' }), 'sistema');
    assert.equal(keyPlace({ scene: 'system', cruise: {} }), 'incrociatore');
    assert.equal(keyPlace({ scene: 'system', cruise: { dock: { port: 2 } } }), 'porto');
    assert.equal(keyPlace({ scene: 'system', cruise: { dock: { port: null } } }), 'attracco');
    assert.equal(keyPlace({ scene: 'system', cruise: { dock: { port: 2 }, shuttle: {} } }), 'shuttle');
    assert.equal(keyPlace({ scene: 'orbit' }), 'orbita');
    assert.equal(keyPlace({ scene: 'surface' }), 'superficie');
    assert.equal(keyPlace({ scene: 'surface', zoneMap: {} }), 'mappa');
    assert.equal(keyPlace({ scene: 'surface', explore: true, avatar: { mode: 'piedi' } }), 'piedi');
    assert.equal(keyPlace({ scene: 'surface', explore: true, avatar: { mode: 'rover' } }), 'rover');
    assert.equal(keyPlace({ scene: 'surface', flight: {} }), 'volo');
    assert.equal(keyPlace({ scene: 'surface', flight: {}, chart: {} }), 'carta');
    assert.equal(keyPlace({ scene: 'theory' }), 'pagina');
    assert.deepEqual(
        ['Enter', 'Escape', ' ', '-', 'c', 'C', '+', 'Shift'].map(key => keyName({ key })),
        ['↵', 'Esc', 'Spazio', '−', 'C', 'C', '+', null]
    );
});

test("guida: righe brevi, scritte con l'atlante, e la scelta delle prime aperture salvata", () => {
    for (const place of Object.keys(KEYS)) {
        const G = keyGuideLines(place);
        assert.equal(G.title, KEY_PLACES[place]);
        assert.equal(G.all.length, GLOBAL_KEYS.length);
        for (const [keys, what] of [...G.own, ...G.all])
            for (const ch of keys.join('') + what + G.title)
                assert.ok(ch in glyphs.micro.glyphs, `«${ch}» manca nell'atlante`);
    }
    for (const list of Object.values(KEYS))
        for (const [keys] of list)
            for (const ch of keys.join('')) assert.ok(ch in glyphs.micro.glyphs, `«${ch}» manca nell'atlante`);
    assert.equal(KEY_NAMES['⇧'], 'Maiusc');
    const s = cleanState({ ...fresh(), preferences: { keysSeen: ['volo', 'volo', 'piedi', 'X!', 7] } });
    assert.deepEqual(s.preferences.keysSeen, ['volo', 'piedi']);
    assert.equal(cleanState(fresh()).preferences.keysSeen, undefined);
});
