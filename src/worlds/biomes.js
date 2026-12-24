/** Biomes of the zone of a landing site (1.71.0). Every planet has five to eight kinds of ground, chosen from
 * those its family and its physics allow: forests need a dense air, marshes and lagoons wide seas, fields of
 * craters on deserts a thin air that does not erode them. The zone of about 4 km × 4 km is cut into cells
 * about 320 units (510 m) apart, as a Voronoi diagram of jittered points; each cell takes a biome from its
 * height, slope and nearness to the sea in the map of the planet, with a share of chance, and every biome of
 * the planet appears in the zone at least three times and none in more than three tenths of it. A biome has
 * its own shapes (a terrain style of src/worlds/terrain.js, with its own seed, scale and relief, or a basin
 * flattened towards the sea or the floor of the cell), its own colours of rock, vegetation and snow and its own
 * rocks. Neighbouring cells blend over about 110 units, along winding borders. The seas, the coasts and the square of the stations
 * keep the ground of 1.70.0: on dry land the biomes take the place of the local style between 160 and 360
 * units from the base, and the cells near the base are the biome of the planet's own style. */
import { seededRandom } from '../scene/systems.js';
import { allows, BIOME, BIOMES, FAMILY_GREEN, SAND, SNOW, STYLE_BIOME } from './biomes/catalogue.js';
import { gauss, hash3, mix, smooth } from './biomes/noise.js';
import { EDGE } from './explorer.js';
import { planetCards } from './genome.js';
import { colorAt, FEATURES, features, noiseField, styleHeight } from './terrain.js';

/** Spacing of the cells, width of the blend between two cells, and distance from the base over which the
 * biomes replace the local style of the planet (scene units). */
export const SPACING = 320,
    BLEND = 110,
    INNER = 160,
    OUTER = 360;

/** Twice the greatest shift of a point before its cell is found (the borders wind). */
const WARP = 220;

/** Smallest number of cells of each biome of a planet in the zone. */
export const MIN_CELLS = 3;

const decimal = v => String(v).replace('.', ',');

/** Conditions of a biome in words, for docs/generati/BIOMI.md. */
export function conditionOf(b) {
    if (b.base) return 'solo come terreno proprio del pianeta';
    const n = b.needs || {},
        out = [];
    if (n.air !== undefined) out.push('aria con densità almeno ' + decimal(n.air));
    if (n.thin !== undefined) out.push('aria con densità sotto ' + decimal(n.thin));
    if (n.sea !== undefined) out.push('mare su almeno il ' + Math.round(n.sea * 100) + ' % della superficie');
    return out.join(', ') || 'nessuna';
}

/** The biomes of planet g, attempt k: its own style first, then four to seven more of its family that its
 * physics allows, in the order of the catalogue. */
function draw(g, k) {
    const r = seededRandom((g.terrain.seed ^ 0xb10e5) + k * 0x9e3779b1),
        base = STYLE_BIOME[g.terrain.style];
    const pool = BIOMES.filter(
            b => b.id !== base && b.families.includes(g.family) && !b.base && allows(g, b) && (!b.rare || r() < b.rare)
        ).map(b => b.id),
        count = Math.min(pool.length, 4 + Math.floor(r() * 4));
    for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(r() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    const chosen = new Set(pool.slice(0, count));
    return [base, ...BIOMES.filter(b => chosen.has(b.id)).map(b => b.id)];
}

let lists = null;

/** Biomes of every planet, in planet order: no two planets have the same set (a repeated set is drawn again). */
export function planetBiomes() {
    if (lists) return lists;
    const seen = new Set();
    lists = [];
    for (const g of planetCards()) {
        let k = 0,
            list;
        do list = draw(g, k++);
        while (seen.has([...list].sort().join()));
        seen.add([...list].sort().join());
        lists.push(Object.freeze(list));
    }
    return lists;
}

export const biomesOf = g => planetBiomes()[g.index];

/** Weight of the biomes at distance r from the base: 0 over the square of the stations, 1 from 360 units. */
export const biomeWeight = r => smooth(INNER, OUTER, r);

/** Shape of biome b on planet g, in scene units around zero: the style with its own seed, scale and relief; the
 * features of the styles with cones and craters are placed on a lattice of tiles of the style, so they cover
 * the zone. `own` is the local style of the planet (field units), used by the biome of its own style. */
function shapeOf(g, b, t, own, S, L) {
    const relief = 0.75 + 0.5 * g.terrain.relief,
        Nd = noiseField(g.terrain.seed ^ 0xd37a11),
        fine = (x, z) => (Nd.fbm(x / 5.6, z / 5.6, 3) - 0.5) * 2 * b.detail;
    if (b.id === STYLE_BIOME[g.terrain.style]) return { h: (x, z) => (own(x, z) - 0.5) * L * S, lava: null };
    const [style, scale] = b.shape,
        N = noiseField(Math.floor(hash3(g.terrain.seed, t, 0x51) * 1e9)),
        spec = FEATURES[style],
        ou = hash3(g.terrain.seed, t, 1) * 50,
        ov = hash3(g.terrain.seed, t, 2) * 50;
    // Features of the 3 × 3 tiles around a quarter of a tile, kept if they reach it.
    const tiles = new Map(),
        near = (u, v) => {
            const qi = Math.floor(u * 4),
                qj = Math.floor(v * 4),
                key = qi * 65536 + qj;
            let F = tiles.get(key);
            if (F) return F;
            F = [];
            const ti = Math.floor(qi / 4),
                tj = Math.floor(qj / 4),
                x0 = qi / 4,
                y0 = qj / 4;
            for (let dj = -1; dj <= 1; dj++)
                for (let di = -1; di <= 1; di++) {
                    const tile = features(
                        seededRandom(Math.floor(hash3(ti + di, tj + dj, t * 131 + (g.terrain.seed % 100003)) * 1e9)),
                        ...spec
                    );
                    for (const f of tile) {
                        const c = { x: f.x + ti + di, y: f.y + tj + dj, R: f.R },
                            dx = Math.max(x0 - c.x, 0, c.x - x0 - 0.25),
                            dy = Math.max(y0 - c.y, 0, c.y - y0 - 0.25);
                        if (Math.hypot(dx, dy) < 1.9 * c.R) F.push(c);
                    }
                }
            if (tiles.size > 4096) tiles.clear();
            tiles.set(key, F);
            return F;
        };
    const raw = (u, v) => styleHeight(style, N, spec ? near(u, v) : [], u, v, true);
    // Mean and range of the style over three by three tiles, so the relief (1st to 99th percentile) is the one
    // of the catalogue.
    const s = [];
    for (let j = 0; j < 36; j++) for (let i = 0; i < 36; i++) s.push(raw(ou + i / 12, ov + j / 12));
    const mean = s.reduce((a, x) => a + x, 0) / s.length;
    s.sort((a, x) => a - x);
    const amp = (b.relief * relief) / Math.max(0.02, s[Math.floor(s.length * 0.99)] - s[Math.floor(s.length * 0.01)]);
    const lava = b.lava
        ? (x, z) => {
              const u = x / scale + ou,
                  v = z / scale + ov;
              return gauss(Math.abs(N.fbm(u * 5 + 3, v * 9) - 0.5), 0.02);
          }
        : null;
    return { h: (x, z) => (raw(x / scale + ou, z / scale + ov) - mean) * amp + fine(x, z), lava, amp, mean };
}

/** Biome map of planet g on its field. `T` is the map of the sphere, `dir(x, z)` the direction of a point,
 * `own(x, z)` the local style in field units (around 0.5), S and L the scales of the field. */
export function biomeMap(g, { T, dir, own, S, L, wild = false, seed = g.terrain.seed }) {
    // A wild region of the planet (1.96.0, src/worlds/globe.js) has its own seed and no base: no cell is fixed.
    const ids = biomesOf(g),
        types = ids.map(id => BIOME[id]),
        sea = T.sea;
    const shapes = types.map((b, t) => shapeOf(g, b, BIOMES.indexOf(b) * 7 + t, own, S, L));
    const height = (x, z) => (T.height(dir(x, z)) - sea) * S;
    // Points of the cells: one per square of the lattice, jittered by up to 0.35 of the spacing.
    const point = (i, j) => [
        (i + 0.15 + 0.7 * hash3(i, j, seed)) * SPACING,
        (j + 0.15 + 0.7 * hash3(i, j, seed ^ 0x2545)) * SPACING
    ];
    const survey = (i, j) => {
        const [x, z] = point(i, j),
            h = height(x, z),
            d = 40,
            gx = (height(x + d, z) - height(x - d, z)) / (2 * d),
            gz = (height(x, z + d) - height(x, z - d)) / (2 * d);
        let wet = 0;
        for (let k = 0; k < 8; k++)
            wet += height(x + Math.cos((k * Math.PI) / 4) * 160, z + Math.sin((k * Math.PI) / 4) * 160) < 0;
        return { i, j, x, z, h, slope: Math.hypot(gx, gz), wet: wet / 8 };
    };
    // The cells of the zone, surveyed first: their heights and slopes give the scale of the preferences.
    const lo = Math.floor(-EDGE / SPACING),
        hi = Math.floor(EDGE / SPACING),
        zone = [];
    for (let j = lo; j <= hi; j++) for (let i = lo; i <= hi; i++) zone.push(survey(i, j));
    const hs = zone.map(c => c.h).sort((a, b) => a - b),
        ss = zone.map(c => c.slope).sort((a, b) => a - b);
    const rank = (list, v) => {
        let a = 0,
            b = list.length;
        while (a < b) {
            const m = (a + b) >> 1;
            if (list[m] < v) a = m + 1;
            else b = m;
        }
        return a / list.length;
    };
    const PREFER = {
        basso: c => 1 - rank(hs, c.h),
        alto: c => rank(hs, c.h),
        medio: c => 1 - 2 * Math.abs(rank(hs, c.h) - 0.5),
        ripido: c => rank(ss, c.slope),
        piano: c => 1 - rank(ss, c.slope),
        umido: c => 0.5 * (1 - rank(hs, c.h)) + c.wet
    };
    const score = (c, t) =>
        PREFER[types[t].prefer](c) +
        1.25 * hash3(c.i * 31 + t, c.j, seed ^ 0x5c0) -
        (types[t].flat?.[0] === 'mare' && c.h > 25 ? 2 : 0);
    const pick = c => {
        let best = 0,
            top = -Infinity;
        for (let t = 0; t < types.length; t++) {
            const s = score(c, t);
            if (s > top) {
                top = s;
                best = t;
            }
        }
        return best;
    };
    // The cells within 330 units of the base, and the nearest one, are the biome of the planet's own style.
    let first = zone[0];
    for (const c of zone) if (Math.hypot(c.x, c.z) < Math.hypot(first.x, first.z)) first = c;
    for (const c of zone) {
        c.fixed = !wild && (c === first || Math.hypot(c.x, c.z) < 330);
        c.t = c.fixed ? 0 : pick(c);
    }
    // Every biome in the zone at least MIN_CELLS times: the missing ones take the cells that suit them best
    // among those of the most common biomes.
    const inZone = c => Math.abs(c.x) <= EDGE && Math.abs(c.z) <= EDGE,
        count = t => zone.filter(c => inZone(c) && c.t === t).length;
    for (let t = 1; t < types.length; t++)
        while (count(t) < MIN_CELLS) {
            let best = null,
                top = -Infinity;
            for (const c of zone)
                if (inZone(c) && !c.fixed && c.t !== t && count(c.t) > MIN_CELLS) {
                    const s = score(c, t);
                    if (s > top) {
                        top = s;
                        best = c;
                    }
                }
            if (!best) break;
            best.t = t;
        }
    // No biome takes more than three tenths of the zone: the cells that suit it least go to the biome that
    // suits them best among those with room.
    const most = Math.ceil(0.3 * zone.filter(inZone).length);
    for (let t = 0; t < types.length; t++)
        while (count(t) > most) {
            let best = null,
                to = -1,
                top = -Infinity;
            for (const c of zone)
                if (inZone(c) && !c.fixed && c.t === t)
                    for (let u = 0; u < types.length; u++)
                        if (u !== t && count(u) < most) {
                            const s = score(c, u) - score(c, t);
                            if (s > top) {
                                top = s;
                                best = c;
                                to = u;
                            }
                        }
            if (!best) break;
            best.t = to;
        }
    const cells = new Map(zone.map(c => [c.i * 65536 + c.j, c]));
    const cell = (i, j) => {
        const key = i * 65536 + j;
        let c = cells.get(key);
        if (!c) {
            c = survey(i, j);
            c.t = pick(c);
            cells.set(key, c);
        }
        return c;
    };
    // Weights of the biomes at a point: the cells of the 5 × 5 squares around it whose point is within BLEND of
    // the nearest one, weighted (1 - excess / BLEND)², summed by biome; H holds the height of the cells of each
    // biome there, averaged with the same weights, the floor of the basins. Scratch arrays, no allocation.
    // The point is first moved by a smooth noise, along each axis about 20 units in the median and at most about
    // 100, so the borders between cells, straight in a Voronoi diagram, wind like the edges of real biomes.
    const W = new Float64Array(types.length),
        H = new Float64Array(types.length),
        D = new Float64Array(25),
        C = new Array(25),
        last = [NaN, NaN],
        Nw = noiseField(seed ^ 0x3a7f1);
    const weights = (x0, z0) => {
        const x = x0 + WARP * (Nw.fbm(x0 / 260, z0 / 260, 3) - 0.5),
            z = z0 + WARP * (Nw.fbm(x0 / 260 + 17.3, z0 / 260 - 9.1, 3) - 0.5);
        const ci = Math.floor(x / SPACING),
            cj = Math.floor(z / SPACING),
            n = 25;
        let near = Infinity;
        if (ci !== last[0] || cj !== last[1]) {
            let k = 0;
            for (let dj = -2; dj <= 2; dj++) for (let di = -2; di <= 2; di++) C[k++] = cell(ci + di, cj + dj);
            last[0] = ci;
            last[1] = cj;
        }
        for (let k = 0; k < n; k++) {
            const dx = x - C[k].x,
                dz = z - C[k].z,
                d = dx * dx + dz * dz;
            D[k] = d;
            if (d < near) near = d;
        }
        near = Math.sqrt(near);
        const reach = (near + BLEND) * (near + BLEND);
        W.fill(0);
        H.fill(0);
        let sum = 0;
        for (let k = 0; k < n; k++)
            if (D[k] < reach) {
                const e = (Math.sqrt(D[k]) - near) / BLEND,
                    w = (1 - e) * (1 - e);
                W[C[k].t] += w;
                H[C[k].t] += w * C[k].h;
                sum += w;
            }
        for (let t = 0; t < types.length; t++) {
            if (W[t]) H[t] /= W[t];
            W[t] /= sum;
        }
        return W;
    };
    return {
        ids,
        types,
        zone,
        cell,
        weights,
        shapes,
        /** Height in scene units of a point of dry land: h0 is the height of the earlier field (map of the sphere
         * and local style), `own` the shapes of the planet's style there at full weight and `near` the share of
         * them in h0. The biomes take the place of that share, in proportion to wb and less up to 1.5 units above
         * the sea, so the ground meets the coast without a step; the point stays above the sea, at no less than a
         * quarter of h0. */
        height(x, z, h0, wb, own, near) {
            const w = weights(x, z);
            let B = 0;
            for (let t = 0; t < types.length; t++) {
                if (!w[t]) continue;
                const b = types[t];
                let term = t === 0 ? own : shapes[t].h(x, z);
                if (b.flat) {
                    const [to, q] = b.flat,
                        lim = to === 'mare' ? 10 : 20,
                        ref = to === 'mare' ? 0 : H[t];
                    term += -(1 - q) * Math.max(-lim, Math.min(lim, h0 - ref));
                }
                B += w[t] * term;
            }
            return Math.max(0.25 * h0, h0 + wb * smooth(0, 1.5, h0) * (B - near));
        },
        /** Lava mask of the biomes with lava channels. */
        lava(x, z) {
            const w = weights(x, z);
            let m = 0;
            for (let t = 0; t < types.length; t++) if (w[t] && shapes[t].lava) m += w[t] * shapes[t].lava(x, z);
            return m;
        },
        /** Index of the biome with most weight at a point. */
        at(x, z) {
            const w = weights(x, z);
            let best = 0;
            for (let t = 1; t < types.length; t++) if (w[t] > w[best]) best = t;
            return best;
        }
    };
}

/** Ground colour of biome b at a point: the rock, the colour of the biome, the shore, the vegetation of the
 * biome where the air allows it, snow on arctic planets. The biome of the planet's style keeps colorAt. */
export function biomeColour(g, b, own, height, sea, slope, wet = 0) {
    if (own || height <= sea) return colorAt(g, height, sea, slope, wet, 0);
    const p = g.palette;
    let c = b.tone
        ? mix(p.rock, b.tone, b.toneMix * (1 - 0.4 * slope))
        : g.family === 'desert'
          ? mix(p.rock, [0.86, 0.7, 0.5], 0.35 * (1 - slope))
          : p.rock.slice();
    if (height - sea < 0.025 && sea > 0) c = mix(c, SAND, 0.7);
    const veg = (b.veg ?? FAMILY_GREEN[g.family] ?? 0) * Math.min(1, g.atmosphere.density * 1.6);
    if (veg > 0)
        c = mix(
            c,
            b.vegTone ? mix(p.pigment, ...b.vegTone) : p.pigment,
            veg * (1 - smooth(0.25, 0.6, slope)) * (0.7 + 0.3 * wet)
        );
    if (g.family === 'arctic') {
        const cover = b.snow ?? 0.75;
        if (cover) c = mix(c, SNOW, cover * (1 - smooth(0.35, 0.8, slope)));
    } else if (g.atmosphere.density > 0.2 && height > 0.86) c = mix(c, [0.95, 0.96, 0.98], smooth(0.86, 0.93, height));
    return c;
}
