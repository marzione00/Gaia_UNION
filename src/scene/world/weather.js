/** The sky and the weather of the open surface. */
import { axesOf, pointOf } from '../../worlds/compass.js';
import { sunAt } from '../../worlds/ecosystem.js';
import { METRE } from '../../worlds/explorer.js';
import { climateOf, EARTH as EARTH_AIR, WEATHER_KINDS, weatherAt } from '../../worlds/weather.js';
import { wander } from '../../worlds/zone-life.js';
import { random } from '../data.js';
import { IDENTITY, WEATHER_BOX, WEATHER_COUNT, WEATHER_LOOK } from './constants.js';

export const weatherMethods = {
    /** Sun, light, sky and fog of the landing site at time s.time, and one step of the ecosystem (1.65.0).
     * Below the horizon the light comes from the side opposite the sun, pale blue and dim, as moonlight or
     * starlight; near the horizon it turns to the colours of dusk. */
    skyNow(s) {
        const S0 = this.surface;
        if (this.landTime === null) this.landTime = s.time;
        const sun = sunAt(this.day, s.time - this.landTime),
            h = Math.sin(sun.height),
            smooth = (a, b, x) => {
                const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
                return t * t * (3 - 2 * t);
            };
        const day = smooth(-0.12, 0.06, h),
            high = smooth(0.05, 0.4, h),
            base = S0.light.color,
            dusk = [base[0], base[1] * 0.62, base[2] * 0.38],
            night = S0.moons.length ? [0.16, 0.19, 0.3] : [0.08, 0.1, 0.16];
        const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t),
            lit = mix(dusk, base, high),
            color = mix(night, lit, day);
        const moon = [-sun.dir[0], Math.abs(sun.dir[1]) * 0.5 + 0.45, -sun.dir[2]],
            ml = Math.hypot(...moon),
            light = day > 0.5 ? sun.dir : moon.map(v => v / ml);
        const fog = mix(
            S0.fog.color.map(v => v * 0.1),
            mix(
                S0.fog.color.map((v, i) => v * [1, 0.75, 0.55][i]),
                S0.fog.color,
                high
            ),
            day
        );
        const sky = {
            top: mix(
                S0.sky.top.map(v => v * 0.08),
                S0.sky.top,
                day
            ),
            horizon: fog,
            sun: S0.sky.sun.map(v => v * day),
            stars: Math.max(S0.sky.stars, 1 - day)
        };
        this.sunNow = { ...sun, daylight: day, color, light, fog, sky, hours: this.day.hours };
        // The ecosystem advances with the time of the scene; a paused scene stands still.
        const dt = this.ecoTime === null || s.paused ? 0 : s.time - this.ecoTime;
        this.ecoTime = s.time;
        if (this.eco && dt > 0 && this.eco.step(dt, day)) this.ecoDirty = true;
        // The animals of the zone (1.72.0) wander around the places where they were set.
        if (dt > 0 && this.zoneAnimals?.length && wander(S0, this.zoneAnimals, s.time - this.landTime))
            this.ecoDirty = true;
    },

    /** Nearest species (by its individuals) or place within `radius` of a ground point, for exploration. */
    /** The pad of the base and the ship of the explorer (1.75.0, src/worlds/lander.js): the hull in two levels of
     * detail, the legs made for the ground of each landing and lowered from the hull, the ramp turned about its
     * hinge, and while the thrusters work their plumes and the dust they raise. `s.landerPose` comes from the app. */
    /** The weather of the zone now (1.79.0, src/worlds/weather.js), from the time since the landing, or the one set by
     * weatherOverride ({ kind, strength, wind, from }). It dims the light of the sun and the sky by the share of its
     * kind, blends the fog towards the colour of its haze and gives the density of the fog for its visibility. */
    weatherTick(s) {
        const S0 = this.surface,
            sun = this.sunNow;
        if (this.climate?.index !== S0.index) this.climate = climateOf(S0.index);
        const C = this.climate,
            o = this.weatherOverride,
            W0 = weatherAt(C, s.time - (this.landTime ?? s.time)),
            W = o
                ? {
                      ...W0,
                      ...o,
                      sight:
                          o.strength > 0 && WEATHER_KINDS[o.kind].sight < Infinity
                              ? WEATHER_KINDS[o.kind].sight / Math.max(0.05, o.strength)
                              : Infinity
                  }
                : W0,
            K = WEATHER_KINDS[W.kind];
        if (!this.weatherAxes || this.weatherAxes.key !== S0.key) this.weatherAxes = { key: S0.key, axes: axesOf(S0) };
        // The wind blows from the bearing `from`: towards the opposite direction, in units of the zone a second.
        const A = this.weatherAxes.axes,
            b = ((W.from + 180) * Math.PI) / 180,
            u = [
                A.north[0] * Math.cos(b) + A.east[0] * Math.sin(b),
                A.north[1] * Math.cos(b) + A.east[1] * Math.sin(b)
            ],
            v = W.wind * METRE;
        const dim = K.dim * W.strength,
            mix = (a, c, k) => a.map((x, i) => x + (c[i] - x) * k),
            day = 0.15 + 0.85 * sun.daylight;
        // Dust takes the colour of the rock of the planet, warmed towards ochre.
        const haze = (K.haze || mix(S0.genome.palette.rock, [0.74, 0.58, 0.4], 0.6)).map(x => x * day);
        sun.color = sun.color.map(x => x * (1 - dim));
        sun.fog = mix(sun.fog, haze, Math.min(0.85, W.strength * 0.9));
        sun.sky = {
            ...sun.sky,
            top: mix(
                sun.sky.top,
                haze.map(x => x * 0.85),
                Math.min(0.92, K.cover * W.strength)
            ),
            sun: sun.sky.sun.map(x => x * Math.max(0, 1 - dim * 1.6))
        };
        // Visibility to fog: the shader leaves 5 % of the contrast where distance × density is about 3.
        const fog = W.sight < Infinity ? 3 / (W.sight * METRE) : 0;
        return { ...W, label: K.label, name: K.name, windVector: [u[0] * v, u[1] * v], fog, dim, climate: C };
    },

    /** Particles of the weather (1.79.0) in a box of WEATHER_BOX units around the eye, as many as the strength asks,
     * in instance mode 9 of the shader; the instance sets of each kind are made the first time it comes. */
    drawWeather(light) {
        const W = this.weatherNow,
            L = W && WEATHER_LOOK[W.kind],
            R = this.R;
        if (!L || W.strength < 0.02 || !R.makeInstances) return;
        const key = 'weather-' + W.kind,
            N = WEATHER_COUNT.high;
        if (!R.instanceSets?.has(key)) {
            const r = random(9137 + W.kind.length * 31),
                d = new Float32Array(N * 8);
            for (let j = 0; j < N; j++)
                d.set(
                    [
                        (r() - 0.5) * WEATHER_BOX,
                        (r() - 0.5) * WEATHER_BOX,
                        (r() - 0.5) * WEATHER_BOX,
                        L.size * (0.7 + 0.6 * r()),
                        L.sway * (0.5 + r()),
                        0,
                        0,
                        r() * 100
                    ],
                    j * 8
                );
            R.makeInstances(key, L.mesh, d);
        }
        const C = W.climate,
            fall =
                (W.kind === 'pioggia'
                    ? C.rain.v
                    : W.kind === 'neve'
                      ? C.snow.v
                      : W.kind === 'cenere'
                        ? C.ash.v
                        : C.dust.fall) * METRE,
            day = 0.25 + 0.75 * (this.sunNow?.daylight ?? 1);
        const color = (
            L.color || this.surface.genome.palette.rock.map((x, i) => x * 0.4 + [0.74, 0.58, 0.4][i] * 0.6)
        ).map(x => x * day);
        const count = Math.round(
            (WEATHER_COUNT[R.sceneQuality] || WEATHER_COUNT.high) * Math.min(1, W.strength * 1.15)
        );
        // The box stands a third of its side in front of the eye, where the particles are seen.
        const e = this.eye,
            f = this.target ? this.target.map((x, i) => x - e[i]) : [0, 0, -1],
            fl = Math.hypot(...f) || 1,
            center = e.map((x, i) => x + (f[i] / fl) * WEATHER_BOX * 0.35);
        R.drawMesh(L.mesh, this.vp, IDENTITY, {
            eye: this.eye,
            light,
            material: L.material,
            instances: key,
            instanceMode: 9,
            count,
            center,
            motion: [fall, WEATHER_BOX, W.windVector[0], W.windVector[1]],
            tint: [...color, 1],
            opacity: L.opacity,
            blend: true
        });
    },

    /** «Che cosa succede» for the weather (1.79.0): the subject of src/craft/succede.js. */
    weatherSubject() {
        const W = this.weatherNow;
        if (!W) return null;
        const C = W.climate;
        return {
            ground: true,
            kind: 'meteo',
            name: W.name,
            label: Object.keys(C.kinds).length > 1 ? 'Meteo della zona' : 'Senza meteo',
            weather: W.kind,
            strength: W.strength,
            wind: W.wind,
            from: W.from,
            fromName: pointOf(W.from),
            sight: W.sight,
            left: W.left,
            kinds: Object.keys(C.kinds),
            air: C.air,
            pressure: C.pressure,
            rain: C.rain,
            snow: C.snow,
            dust: C.dust,
            ash: C.ash,
            fog: C.fog,
            earth: EARTH_AIR
        };
    }
};
