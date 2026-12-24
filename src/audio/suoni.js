/** Light sounds (1.95.0), made with the Web Audio API from oscillators and noise, without recordings. They stay off
 * until the reader switches them on in the settings, since a page that starts to sound by itself surprises. The
 * background follows the place: the hum of the ship in space; on a surface the wind, the sea, the life and the
 * rumble of volcanoes and engines, all scaled by the air, because sound travels through a medium and on a planet
 * without atmosphere the zone is silent. `ambientFor` chooses the levels and is tested on its own; `Sounds` plays
 * them in the browser. */

const SPACE = new Set(['galaxy', 'system', 'orbit', 'ship', 'gaia', 'region', 'outpost']);
const SEA = { oceanic: 0.6, terrestrial: 0.25, arctic: 0.12 };
/** The levels of the background, from 0 to 1, and the cutoff of the wind in hertz. `density` is the density of
 * the atmosphere of the card of the planet, `exosphere` says that the air is too thin to carry sound. */
export function ambientFor({ scene = '', exosphere = false, density = 0, family = '', species = 0, thrust = 0 } = {}) {
    const silent = { hum: 0, wind: 0, sea: 0, life: 0, rumble: 0, cutoff: 400 };
    if (SPACE.has(scene)) return { ...silent, hum: 0.5 };
    if (scene !== 'surface' || exosphere) return silent;
    const air = Math.max(0, Math.min(1, density / 0.8));
    return {
        hum: 0,
        wind: 0.2 + 0.5 * air,
        sea: (SEA[family] || 0) * (0.5 + 0.5 * air),
        life: species > 0 ? Math.min(1, 0.3 + species / 40) * air : 0,
        rumble:
            Math.min(1, (family === 'volcanic' ? 0.3 : 0) + Math.max(0, Math.min(1, thrust)) * 0.8) * (0.4 + 0.6 * air),
        cutoff: Math.round(300 + 900 * air)
    };
}
/** The short sounds: frequency in hertz, duration in seconds and loudness of each tone. */
export const CUES = Object.freeze({
    click: [[880, 0.05, 0.05]],
    route: [
        [392, 0.16, 0.05],
        [523, 0.2, 0.04]
    ],
    arrive: [
        [523, 0.5, 0.06],
        [784, 0.7, 0.05]
    ],
    register: [
        [988, 0.12, 0.05],
        [1319, 0.22, 0.05]
    ],
    voice: [
        [660, 0.09, 0.035],
        [990, 0.12, 0.03]
    ]
});

/** The engine: one context, a master volume, a source of noise and five channels of background. */
export class Sounds {
    constructor() {
        this.ctx = null;
        this.on = false;
        this.level = {};
        this.timers = [];
    }
    /** Switches the sounds on, inside the gesture of the reader as the browsers require; false without Web Audio. */
    enable() {
        const AC = globalThis.AudioContext || globalThis.webkitAudioContext;
        if (!AC) return false;
        if (!this.ctx) this.build(new AC());
        this.ctx.resume?.();
        this.on = true;
        return true;
    }
    disable() {
        this.on = false;
        this.ambient({});
        this.ctx?.suspend?.();
    }
    build(ctx) {
        this.ctx = ctx;
        const out = (this.master = ctx.createGain());
        out.gain.value = 0.55;
        out.connect(ctx.destination);
        const n = ctx.sampleRate * 2,
            buf = ctx.createBuffer(1, n, ctx.sampleRate),
            d = buf.getChannelData(0);
        let b = 0;
        // Brown noise: each sample a small step from the last, darker than white noise and less tiring.
        for (let i = 0; i < n; i++) {
            b = (b + 0.02 * (Math.random() * 2 - 1)) / 1.02;
            d[i] = b * 3.5;
        }
        const noise = filterType => {
            const s = ctx.createBufferSource();
            s.buffer = buf;
            s.loop = true;
            const f = ctx.createBiquadFilter();
            f.type = filterType;
            const g = ctx.createGain();
            g.gain.value = 0;
            s.connect(f);
            f.connect(g);
            g.connect(out);
            s.start();
            return { f, g };
        };
        this.wind = noise('lowpass');
        this.sea = noise('lowpass');
        this.sea.f.frequency.value = 520;
        this.rumble = noise('lowpass');
        this.rumble.f.frequency.value = 90;
        // The sea breathes: a slow oscillator moves its loudness, about one wave every eight seconds.
        const lfo = ctx.createOscillator(),
            depth = ctx.createGain();
        lfo.frequency.value = 0.12;
        depth.gain.value = 0;
        lfo.connect(depth);
        depth.connect(this.sea.g.gain);
        lfo.start();
        this.seaDepth = depth;
        const hum = (this.hum = ctx.createGain());
        hum.gain.value = 0;
        hum.connect(out);
        for (const [f, v] of [
            [55, 0.6],
            [110, 0.25],
            [165, 0.08]
        ]) {
            const o = ctx.createOscillator(),
                g = ctx.createGain();
            o.frequency.value = f;
            g.gain.value = v;
            o.connect(g);
            g.connect(hum);
            o.start();
        }
    }
    /** A short sound of `CUES`. */
    play(name) {
        if (!this.on || !this.ctx || !CUES[name]) return;
        let t = this.ctx.currentTime + 0.01;
        for (const [f, dur, v] of CUES[name]) {
            this.tone(f, t, dur, v);
            t += dur * 0.6;
        }
    }
    tone(f, t, dur, v, glide = 0) {
        const o = this.ctx.createOscillator(),
            g = this.ctx.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(f, t);
        if (glide) o.frequency.exponentialRampToValueAtTime(f * glide, t + dur);
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(v, t + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        o.connect(g);
        g.connect(this.master);
        o.start(t);
        o.stop(t + dur + 0.05);
    }
    /** A sweep of noise for the jump between the map and a system, and for the dive towards a surface. */
    sweep(up = true, seconds = 1.4) {
        if (!this.on || !this.ctx) return;
        const c = this.ctx,
            t = c.currentTime,
            s = c.createBufferSource(),
            f = c.createBiquadFilter(),
            g = c.createGain();
        const n = c.sampleRate * seconds,
            buf = c.createBuffer(1, n, c.sampleRate),
            d = buf.getChannelData(0);
        for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
        s.buffer = buf;
        f.type = 'bandpass';
        f.Q.value = 1.4;
        f.frequency.setValueAtTime(up ? 200 : 2400, t);
        f.frequency.exponentialRampToValueAtTime(up ? 2400 : 200, t + seconds);
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(0.07, t + seconds * 0.45);
        g.gain.linearRampToValueAtTime(0, t + seconds);
        s.connect(f);
        f.connect(g);
        g.connect(this.master);
        s.start(t);
    }
    /** Moves the background towards the levels of `ambientFor`, in about a second. */
    ambient(L = {}) {
        if (!this.ctx) return;
        const t = this.ctx.currentTime,
            k = 0.35;
        const set = (param, v) => param.setTargetAtTime(v, t, k);
        set(this.wind.g.gain, 0.05 * (L.wind || 0));
        set(this.wind.f.frequency, L.cutoff || 400);
        set(this.sea.g.gain, 0.03 * (L.sea || 0));
        set(this.seaDepth.gain, 0.02 * (L.sea || 0));
        set(this.rumble.g.gain, 0.08 * (L.rumble || 0));
        set(this.hum.gain, 0.012 * (L.hum || 0));
        this.level = L;
        // Life: now and then a short call, a tone that slides up, every three to nine seconds.
        this.timers.forEach(clearTimeout);
        this.timers = [];
        if (this.on && L.life > 0) {
            const call = () => {
                if (!this.on || !(this.level.life > 0)) return;
                const t0 = this.ctx.currentTime + 0.02,
                    f = 1800 + Math.random() * 1600;
                this.tone(f, t0, 0.09, 0.012 * this.level.life, 1.3);
                if (Math.random() < 0.5) this.tone(f * 1.1, t0 + 0.13, 0.08, 0.01 * this.level.life, 1.25);
                this.timers = [setTimeout(call, 3000 + Math.random() * 6000)];
            };
            this.timers = [setTimeout(call, 1500)];
        }
    }
}
