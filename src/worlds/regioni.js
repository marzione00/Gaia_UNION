/** The regions of the whole planet seen from the ship (1.97.0): the chart of the planet, which takes the colours of
 * the ground region by region as the ship flies over them; the reach of the scanner of the ship, which ends at the
 * horizon; the names and the record of the regions flown over and of the landings; the point where a quick travel
 * between regions arrives.
 *
 * The chart is equirectangular, as the map of the orbit (src/worlds/orbit-texture.js, texelDirection): longitude
 * along the width and colatitude along the height, both in proportion, so near the poles a region looks wider than
 * it is. Each pixel belongs to the region with the nearest middle (src/worlds/globe.js), which is how the globe
 * divides the sphere. */
import { regionsOf, RADIUS } from './globe.js';
import { orbitMap, texelDirection } from './orbit-texture.js';
import { planetCards } from './genome.js';
import { METRE } from './explorer.js';

/** Size of the chart in pixels; the reach of the scanner of the ship in metres, at least and at most. */
export const CHART_W = 192,
    CHART_H = 96,
    SCAN_MIN = 500,
    SCAN_MAX = 3000;
/** Height over the base and distance from it of the arrival of a quick travel to the base, in scene units (as the
 * flight from the orbit, src/app.js). */
export const ARRIVE_OVER = 640,
    BASE_AWAY = 950;

/** Distance of the horizon, along the ground, from a height h over a sphere of radius r (same units):
 * r · arccos(r / (r + h)), close to √(2 r h) when h is small against r. */
export const horizonDistance = (h, r) => (h > 0 ? r * Math.acos(r / (r + h)) : 0);
/** Reach of the scanner of the ship at a height of `metres` over the ground: the horizon of the planet in the scale
 * of the scene (GLOBE radius), between SCAN_MIN and SCAN_MAX metres; since 1.99.0 times the `factor` of the scanner of
 * the ship of the hangar (src/craft/hangar.js). */
export const scanReach = (metres, factor = 1) =>
    Math.max(SCAN_MIN, Math.min(SCAN_MAX, horizonDistance(metres, RADIUS / METRE))) * factor;

/** Name of a region: the region of the base, or the number of its cell. */
export const regionName = id => (!id || id === 'base' ? 'Regione della base' : 'Regione ' + id.slice(1));
/** Number of regions of planet `index`, the base included. */
export const regionCount = index => regionsOf(index).length;

/** Point (u, v) of the chart, both from 0 to 1, of the unit direction p: the inverse of texelDirection. */
export function toChart(p) {
    const phi = Math.atan2(p[2], p[0]),
        u = (((1 - phi / (2 * Math.PI)) % 1) + 1) % 1,
        v = Math.acos(Math.max(-1, Math.min(1, p[1]))) / Math.PI;
    return [u, v];
}
/** Unit direction of the point (u, v) of the chart. */
export const fromChart = (u, v) => texelDirection(u * CHART_W - 0.5, v * CHART_H - 0.5, CHART_W, CHART_H);
/** Index, in regionsOf(index), of the region with the nearest middle to the unit direction p. */
export function ownerIndex(regions, p) {
    let best = 0,
        c0 = -2;
    for (let k = 0; k < regions.length; k++) {
        const d = regions[k].dir,
            c = d[0] * p[0] + d[1] * p[1] + d[2] * p[2];
        if (c > c0) {
            c0 = c;
            best = k;
        }
    }
    return best;
}

/** The chart of planet `index`, made a few rows at a time: `step(ms)` works for about `ms` milliseconds and returns
 * true when done. `owner` holds the index of the region of each pixel and `colours` the map of the orbit (RGBA, the
 * sea transparent). */
export function planetChart(index, w = CHART_W, h = CHART_H) {
    const g = planetCards()[index],
        regions = regionsOf(index),
        map = orbitMap(g, w, h),
        owner = new Int16Array(w * h);
    let rows = 0;
    return {
        index,
        width: w,
        height: h,
        regions,
        owner,
        colours: map.pixels,
        water: g.palette.water,
        get done() {
            return rows === h && map.done;
        },
        step(ms = Infinity) {
            const t0 = performance.now();
            while (rows < h && performance.now() - t0 < ms) {
                for (let i = 0; i < w; i++) owner[rows * w + i] = ownerIndex(regions, texelDirection(i, rows, w, h));
                rows++;
            }
            if (rows === h && !map.done) map.step(Math.max(1, ms - (performance.now() - t0)));
            return rows === h && map.done;
        }
    };
}
/** The pixels of the chart for the regions flown over (`seen`, a set of ids, which takes the colours of the ground)
 * and the others (grey and dark): the sea in the colour of the water of the planet, a darker line where two regions
 * meet, a pale one round the region of the base. */
export function chartPixels(C, seen) {
    const { width: w, height: h, owner, colours, regions, water } = C,
        out = new Uint8ClampedArray(w * h * 4),
        wet = water.map(v => Math.round(Math.min(1, v * 1.1) * 255));
    for (let j = 0; j < h; j++)
        for (let i = 0; i < w; i++) {
            const k = j * w + i,
                r = regions[owner[k]],
                lit = seen.has(r.id),
                sea = colours[k * 4 + 3] === 0;
            let c = sea ? wet : [colours[k * 4], colours[k * 4 + 1], colours[k * 4 + 2]];
            if (!lit) {
                const grey = (c[0] + c[1] + c[2]) / 3;
                c = c.map(v => (v * 0.25 + grey * 0.75) * 0.34 + 10);
            }
            const right = owner[j * w + ((i + 1) % w)],
                below = j + 1 < h ? owner[k + w] : owner[k],
                edge = right !== owner[k] || below !== owner[k];
            const base = edge && (r.id === 'base' || regions[right]?.id === 'base' || regions[below]?.id === 'base');
            const f = base ? 1 : edge ? (lit ? 0.62 : 0.7) : 1;
            for (let q = 0; q < 3; q++) out[k * 4 + q] = base ? [150, 225, 240][q] : Math.round(c[q] * f);
            out[k * 4 + 3] = 255;
        }
    return out;
}

/** The regions flown over (o) and those where the ship landed (u) in the record `rec` of a planet, as sets; the base
 * counts as flown over. */
export function regionsSeen(rec) {
    return { over: new Set(['base', ...(rec?.o || [])]), landed: new Set(rec?.u || []) };
}
/** Adds region `id` to the list `key` (o or u) of the record; true when it was new. */
export function markRegion(rec, key, id) {
    const list = (rec[key] ||= []);
    if (list.includes(id)) return false;
    list.push(id);
    return true;
}
/** Places of the diary in region `id` of the record of a planet: registered sites, rare places and minor places, and
 * those detected by a scanner. */
export function regionPlaces(rec, id) {
    const z = id === 'base' ? rec : rec?.z?.[id];
    if (!z) return 0;
    return new Set([...(z.r || []), ...(z.n || []), ...(z.f || []), ...(z.k || [])]).size;
}
/** Distance along the ground between two unit directions, in metres. */
export const groundMetres = (p, q) =>
    (Math.acos(Math.max(-1, Math.min(1, p[0] * q[0] + p[1] * q[1] + p[2] * q[2]))) * RADIUS) / METRE;
/** Where a quick travel to region `id` arrives on its plane: over the middle of a wild region, or BASE_AWAY units
 * from the base facing it, as the flight from the orbit; with the heading of the ship. */
export function arrival(id, base, h = 0) {
    if (id !== 'base') return { x: 0, z: 0, h };
    const a = 2.3,
        x = base[0] + Math.cos(a) * BASE_AWAY,
        z = base[1] + Math.sin(a) * BASE_AWAY;
    return { x, z, h: Math.atan2(base[0] - x, base[1] - z) };
}
