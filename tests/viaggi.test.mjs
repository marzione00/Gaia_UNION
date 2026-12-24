/** The journeys between the levels, the voice of the ship and the light sounds (1.95.0). */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { ambientFor, CUES, Sounds } from '../src/audio/suoni.js';
import { voiceSystem, voiceOrbit, voiceHint, voiceModule } from '../src/navigation/voce.js';
import { cleanState } from '../src/store.js';
import { sorgente } from './aiuti/sorgenti.mjs';

const read = p => fs.readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const FORBIDDEN = [
    /—/,
    /\bnon (solo|soltanto)\b/i,
    /\bnon\b[^.;:\n]{0,80}\bma\b/i,
    /\bnon\b[^.;\n]{0,70}:/i,
    /, e non /i,
    /, non /i
];

test("suoni: il fondo segue il luogo, e senz'aria la zona tace", () => {
    for (const scene of ['galaxy', 'system', 'orbit']) assert.equal(ambientFor({ scene }).hum, 0.5);
    assert.deepEqual(ambientFor({ scene: 'catalogue' }), { hum: 0, wind: 0, sea: 0, life: 0, rumble: 0, cutoff: 400 });
    // A planet without atmosphere: the sound has no medium to travel in, whatever happens on the ground.
    const vacuum = ambientFor({ scene: 'surface', exosphere: true, family: 'volcanic', species: 30, thrust: 1 });
    assert.ok(['hum', 'wind', 'sea', 'life', 'rumble'].every(k => vacuum[k] === 0));
    const thin = ambientFor({ scene: 'surface', density: 0.1, family: 'oceanic', species: 20 }),
        thick = ambientFor({ scene: 'surface', density: 0.8, family: 'oceanic', species: 20 });
    assert.ok(thick.wind > thin.wind && thick.cutoff > thin.cutoff && thick.sea > thin.sea && thick.life > thin.life);
    assert.equal(ambientFor({ scene: 'surface', density: 0.8, family: 'desert' }).sea, 0);
    assert.equal(ambientFor({ scene: 'surface', density: 0.8, family: 'desert', species: 0 }).life, 0);
    assert.ok(ambientFor({ scene: 'surface', density: 0.8, family: 'volcanic' }).rumble > 0);
    assert.ok(
        ambientFor({ scene: 'surface', density: 0.5, family: 'desert', thrust: 1 }).rumble >
            ambientFor({ scene: 'surface', density: 0.5, family: 'desert' }).rumble
    );
    for (const [name, tones] of Object.entries(CUES))
        for (const [f, dur, v] of tones)
            assert.ok(f > 100 && f < 4000 && dur > 0 && dur < 1 && v > 0 && v <= 0.06, name);
});

test('suoni: il motore costruisce i canali e cambia il fondo senza errori', () => {
    const param = () => ({
        value: 0,
        setTargetAtTime() {},
        setValueAtTime() {},
        linearRampToValueAtTime() {},
        exponentialRampToValueAtTime() {}
    });
    const node = extra => ({ connect() {}, start() {}, stop() {}, ...extra });
    class FakeContext {
        constructor() {
            this.sampleRate = 8000;
            this.currentTime = 0;
            this.destination = {};
            this.state = 'running';
        }
        createGain() {
            return node({ gain: param() });
        }
        createOscillator() {
            return node({ frequency: param(), type: 'sine' });
        }
        createBiquadFilter() {
            return node({ frequency: param(), Q: param(), type: 'lowpass' });
        }
        createBufferSource() {
            return node({ buffer: null, loop: false });
        }
        createBuffer(c, n) {
            const d = new Float32Array(n);
            return { getChannelData: () => d };
        }
        resume() {}
        suspend() {}
    }
    const old = globalThis.AudioContext;
    globalThis.AudioContext = FakeContext;
    try {
        const s = new Sounds();
        s.play('click');
        assert.equal(s.ctx, null);
        assert.equal(s.enable(), true);
        assert.ok(s.on && s.ctx);
        for (const k of Object.keys(CUES)) s.play(k);
        s.sweep(true, 0.5);
        s.ambient(ambientFor({ scene: 'surface', density: 0.6, family: 'oceanic', species: 12 }));
        assert.ok(s.level.life > 0);
        s.disable();
        assert.equal(s.on, false);
        assert.equal(s.level.wind, undefined);
        s.timers.forEach(clearTimeout);
    } finally {
        globalThis.AudioContext = old;
    }
    delete globalThis.AudioContext;
    assert.equal(new Sounds().enable(), false);
    if (old) globalThis.AudioContext = old;
});

test('voce di bordo: frasi dai numeri, al singolare e al plurale, nella guida di stile', () => {
    const lines = [
        voiceSystem({ area: 'Fluidi, oscillazioni e onde', planets: 5, withModules: 5, left: 1 }),
        voiceSystem({ area: 'Cellule', planets: 4 }),
        voiceSystem({ area: 'Onde', planets: 1, withModules: 1, left: 0 }),
        voiceOrbit({ index: 24, title: 'Oscillazioni', total: 18, left: 1 }),
        voiceOrbit({ index: 3, title: 'Algebra', total: 0, explored: true }),
        voiceOrbit({ index: 3, title: 'Algebra', total: 18, left: 0, explored: true }),
        voiceHint({ name: 'Faro Riis', metres: 123, where: 'davanti a sinistra' }),
        voiceHint({ name: 'Pterimora viridis', metres: 4, where: 'qui vicino', species: true }),
        voiceModule({ done: 'A', path: 'P', next: 'B' }),
        voiceModule({ done: 'A', left: 2, next: 'B' }),
        voiceModule({ done: 'A', left: 1, next: 'B' }),
        voiceModule({ done: 'A' })
    ];
    for (const l of lines) {
        assert.ok(l.length < 200, l);
        for (const rx of FORBIDDEN) assert.doesNotMatch(l, rx, l);
    }
    assert.match(lines[0], /1 pianeta ha moduli/);
    assert.match(lines[2], /1 pianeta\./);
    assert.match(lines[3], /^Pianeta 25, Oscillazioni\. In superficie 1 modulo da leggere/);
    assert.match(lines[3], /ancora da esplorare\.$/);
    assert.doesNotMatch(lines[4], /moduli|esplorare/);
    assert.match(lines[6], /^A 120 metri, davanti a sinistra, c’è Faro Riis/);
    assert.match(lines[7], /^A 10 metri,.*la scrive/);
    assert.match(lines[9], /restano 2 moduli/);
    assert.match(lines[10], /resta un modulo/);
});

test("viaggi, voce e suoni collegati nell'app, nella scena e nelle preferenze", () => {
    const app = sorgente('src/app'),
        world = sorgente('src/scene/world.js'),
        ui = sorgente('src/ui/toolkit.js');
    // Since 1.98.0 descend takes `fly`, for the flight from the orbit, and the passages dissolve (tests/orbita.test.mjs).
    for (const s of [
        'function descend(fly = false)',
        'function cinemaTick(now)',
        'function cinema()',
        '    cinema();\n    common();',
        'function voiceTick(now)',
        'function soundTick(now)',
        'function toggleSound()',
        '()=>descend()',
        "ui.button('toggle-voice'",
        "ui.button('toggle-sound'",
        "ui.onActivate = () => sounds.play('click')",
        'else state.arrive = { t0: now, color: skyOf(A.planet) }',
        "sounds.play('register')",
        'state.cinemaHold ??'
    ])
        assert.ok(app.includes(s), s);
    assert.ok(world.includes('if(s.diveU>0){'));
    assert.ok(ui.includes('this.onActivate?.(b);'));
    assert.equal(cleanState({ schema: 1, preferences: {} }).preferences.voice, undefined);
    assert.equal(cleanState({ schema: 1, preferences: { voice: false, sound: true } }).preferences.voice, false);
    assert.equal(cleanState({ schema: 1, preferences: { voice: false, sound: true } }).preferences.sound, true);
    assert.equal(cleanState({ schema: 1, preferences: { sound: 'sì' } }).preferences.sound, undefined);
});
