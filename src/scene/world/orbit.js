/** A planet seen from space. */
import { transform } from '../../renderer/math.js';
import { LANDING_SITES } from '../../worlds/landing-sites.js';
import { orbitMap } from '../../worlds/orbit-texture.js';
import { APPRECIABLE_DENSITY, pressureFromDensity } from '../../worlds/physics.js';
import { planetGenomes } from '../../worlds/surface.js';
import { clock, DISGUISE } from './constants.js';
import { normal, shellOf } from './meshes.js';

export const orbitMethods = {
    /** Orbit map of explorable planet `index`, generated from its identity card. A 128 × 64 map is made at
     * once; 512 × 256 maps and, for the planet seen from orbit, a 1024 × 512 map are built a few rows per
     * frame in orbitTick. Least recently used maps are released (12 medium, 3 large). */
    orbitTexture(index, detailed) {
        const R = this.R;
        if (!R.uploadPixels) return null;
        const M = (this.orbitMaps ||= { low: new Map(), mid: new Map(), high: new Map(), jobs: [] }),
            g = planetGenomes()[index];
        if (!M.low.has(index)) {
            const m = orbitMap(g, 128, 64);
            m.step();
            M.low.set(index, R.uploadPixels(128, 64, m.pixels));
        }
        const want = (tier, w, h, keep) => {
            const cache = M[tier];
            if (cache.has(index)) {
                const t = cache.get(index);
                cache.delete(index);
                cache.set(index, t);
                return t;
            }
            if (!M.jobs.some(j => j.index === index && j.tier === tier))
                M.jobs.push({ index, tier, keep, map: orbitMap(g, w, h) });
            return null;
        };
        const mid = want('mid', 512, 256, 12),
            high = detailed ? want('high', 1024, 512, 3) : null;
        return high || mid || M.low.get(index);
    },

    /** Advances the pending orbit maps for about `ms` milliseconds; the planet seen from orbit goes first. */
    orbitTick(ms = 6, first = -1) {
        const M = this.orbitMaps;
        if (!M?.jobs.length) return;
        M.jobs.sort(
            (a, b) =>
                (b.index === first) - (a.index === first) || (a.tier === 'mid' ? 0 : 1) - (b.tier === 'mid' ? 0 : 1)
        );
        const job = M.jobs[0];
        if (!job.map.step(ms)) return;
        M.jobs.shift();
        const cache = M[job.tier];
        cache.set(job.index, this.R.uploadPixels(job.map.width, job.map.height, job.map.pixels));
        while (cache.size > job.keep) {
            const oldest = cache.keys().next().value;
            this.R.gl?.deleteTexture(cache.get(oldest));
            cache.delete(oldest);
        }
    },

    drawPlanet(body, time, center, radius, light, detailed = false, tint = null) {
        const moons = Array.from({ length: body.moons }, (_, j) => {
            const a = time * (0.06 / (j + 1)) + body.phase + j * 2.4,
                d = radius * (2.8 + j * 0.65);
            return {
                center: center.map((v, i) => v + [Math.cos(a) * d, Math.sin(a) * d * 0.12, Math.sin(a) * d][i]),
                radius: radius * (0.12 + j * 0.025),
                angle: a
            };
        });
        // Explorable planets use the map generated from their identity card, so orbit and surface agree.
        const card = body.explorable ? planetGenomes()[body.index] : null,
            generated = card ? this.orbitTexture(body.index, detailed) : null,
            sky = card ? card.atmosphere.sky : null,
            skyMax = sky ? Math.max(...sky, 0.01) : 1;
        // A sharper map fades in over 0.6 s instead of replacing the previous one at once (1.62.0).
        let fadeFrom = null,
            fade = 1;
        if (generated) {
            const F = (this.mapFades ??= new Map()),
                now = clock(),
                e = F.get(body.index);
            if (!e) F.set(body.index, { tex: generated, prev: null, t0: now });
            else if (e.tex !== generated) {
                F.set(body.index, { tex: generated, prev: e.tex, t0: now });
            }
            const f = F.get(body.index);
            if (f.prev && this.R.gl?.isTexture && !this.R.gl.isTexture(f.prev)) f.prev = null;
            if (f.prev) {
                fade = (now - f.t0) / 600;
                if (fade >= 1) f.prev = null;
                else fadeFrom = f.prev;
            }
        }
        const R = this.R,
            profile = body.profile,
            options = {
                eye: this.eye,
                light,
                material: 12,
                center,
                radius,
                textureFrom: fadeFrom,
                textureFade: fade,
                texture:
                    generated || this.planetTextures?.get(profile.texture, detailed) || this.textures[profile.texture],
                atmosphere: generated ? sky.map(v => (v / skyMax) * 0.9) : profile.atmosphere,
                ocean: generated ? false : profile.ocean,
                disguise: generated ? 0 : DISGUISE[profile.texture] || 0,
                tint: tint || [1, 1, 1, 1],
                occluders: moons.map(m => [...m.center, m.radius])
            },
            size = radius / 5.3;
        // The atmosphere follows the card: pressure from its density, haze, sky (1.59.0).
        const pressure = generated
                ? card.atmosphere.density < APPRECIABLE_DENSITY
                    ? 0
                    : pressureFromDensity(card.atmosphere.density)
                : profile.atmosphere
                  ? body.type === 'desert'
                      ? 0.07
                      : 1
                  : 0,
            air = shellOf(pressure, generated ? card.atmosphere.haze : 0.5);
        options.shell = air || [0, 0, 0, 0];
        const geometry = this.R.meshes.has('planet-' + profile.texture)
                ? 'planet-' + profile.texture
                : detailed
                  ? 'fineSphere'
                  : 'sphere',
            rotation = time * body.spin + body.rotation;
        const model = transform(...center, radius, rotation, body.tilt);
        R.drawMesh(geometry, this.vp, model, options);
        // The landing site (1.62.0, src/worlds/landing-sites.js) as a small light on the planet seen from orbit,
        // on the side facing the camera: «Scendi in superficie» lands there.
        if (detailed && card && LANDING_SITES[body.index]) {
            const [x, y, z] = LANDING_SITES[body.index],
                p = [0, 1, 2].map(i => model[i] * x + model[4 + i] * y + model[8 + i] * z + model[12 + i]),
                n = normal(p.map((v, i) => v - center[i]));
            if (n.reduce((a, v, i) => a + v * (this.eye[i] - p[i]), 0) > 0) {
                const q = p.map((v, i) => v + n[i] * radius * 0.01);
                R.drawMesh('lowSphere', this.vp, transform(...q, radius * 0.018), {
                    eye: this.eye,
                    material: 17,
                    tint: [1, 0.82, 0.35, 1],
                    opacity: 0.95,
                    radius: radius * 0.018,
                    center: q
                });
                this.landingMark = q;
            } else this.landingMark = null;
        }
        // Clouds and atmosphere follow the card: cloud cover and density decide whether and how strongly they show.
        const clouds = generated
            ? card.atmosphere.clouds > 0
                ? Math.min(0.9, card.atmosphere.clouds * 1.4)
                : 0
            : profile.clouds
              ? 0.9
              : 0;
        if (clouds)
            R.drawMesh(geometry, this.vp, transform(...center, radius * 1.006, rotation + time * 0.002, body.tilt), {
                ...options,
                texture: this.planetTextures?.get('clouds', detailed) || this.textures.clouds,
                material: 5,
                opacity: clouds
            });
        if (air)
            R.drawMesh(geometry, this.vp, transform(...center, radius * air[0]), {
                ...options,
                material: 6,
                opacity: 0.95
            });
        if (body.rings)
            R.drawMesh('planet-rings', this.vp, transform(...center, radius, 0, body.tilt), {
                eye: this.eye,
                light,
                texture: this.textures.rings,
                material: 13,
                opacity: 0.88
            });
        for (const moon of moons)
            R.drawMesh(detailed ? 'sphere' : 'lowSphere', this.vp, transform(...moon.center, moon.radius, moon.angle), {
                eye: this.eye,
                light,
                material: 12,
                texture: this.textures.moon,
                occluders: [[...center, radius]]
            });
        if (detailed && body.explorable) {
            const probe = center.map((v, i) => v + [-4.9, -2.6, 2.1][i] * size);
            R.drawMesh('box', this.vp, transform(...probe, 0.07 * size, 0.3), {
                eye: this.eye,
                light,
                tint: [0.76, 0.68, 0.47, 1]
            });
            for (const side of [-1, 1]) {
                const m = transform(probe[0] + side * 0.24 * size, probe[1], probe[2], 0.1 * size, 0.3);
                for (const i of [0, 1, 2]) m[i] *= 1.55;
                for (const i of [4, 5, 6]) m[i] *= 0.08;
                R.drawMesh('box', this.vp, m, { eye: this.eye, light, tint: [0.08, 0.18, 0.29, 1] });
            }
        }
    }
};
