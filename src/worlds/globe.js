/** The whole planet (1.96.0). Until 1.95 the ground of a planet was the zone of about 4 km × 4 km around its landing
 * site (src/worlds/field.js). Here the sphere is cut into regions: the region of the base, round the landing site,
 * and up to 150 wild regions, whose middles lie at the centres of the cells of a cube projected on the sphere, five
 * by five on each face and spaced evenly in angle (about 0.31 rad, 4.2 km in the scale of the scene); the cells
 * whose middle falls within BASE_CLEAR of the landing site are left out, so the region of the base keeps the whole
 * zone of the base. Each region has the field of a zone, with its plane tangent to the sphere at its middle, the
 * local style of the planet shifted and biomes of its own; the region of the base keeps the field of 1.95.
 *
 * A point of the sphere belongs to the region with the nearest middle. Within BLEND units of the line halfway
 * between two middles the ground blends the fields of both regions, each read on its own plane, so the ground is a
 * function of the point of the sphere alone: whatever the region whose plane draws it, a point has the same height
 * and colour (globe). A region draws the ground with frameField, whose points near its middle read its own field
 * directly; inside the zone of the base that is the field of 1.95, unchanged.
 *
 * The sun is one for the whole planet: the day of the base (src/worlds/ecosystem.js, dayOf) gives the axis of
 * rotation and the hour, and the day of each region is the same sun seen from its middle (regionDay). */
import { surfaceField, siteOf, tangent, ANGLE } from './field.js';
import { sphereTerrain } from './orbit-texture.js';
import { styleField } from './terrain.js';
import { planetCards } from './genome.js';
import { LANDING_SITES } from './landing-sites.js';
import { hash3 } from './biomes/noise.js';
import { dayOf, sunAt } from './ecosystem.js';
import { seededRandom } from '../scene/systems.js';

/** Cells along the side of a face of the cube, distance from the landing site within which no wild region has its
 * middle (radians), and half width of the blend between two regions (scene units). */
export const FACE_CELLS = 5,
    BASE_CLEAR = 0.46,
    BLEND = 140;
/** Radius of the sphere in scene units: the field reads ANGLE radians of the sphere per unit (src/worlds/field.js). */
export const RADIUS = 1 / ANGLE;
const unit = v => {
    const l = Math.hypot(v[0], v[1], v[2]) || 1;
    return [v[0] / l, v[1] / l, v[2] / l];
};
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const smooth = t => {
    const k = Math.max(0, Math.min(1, t));
    return k * k * (3 - 2 * k);
};
/** The six faces of the cube: the axis through the middle of each and the two along its sides. */
const FACES = Object.freeze([
    [
        [1, 0, 0],
        [0, 0, -1],
        [0, 1, 0]
    ],
    [
        [-1, 0, 0],
        [0, 0, 1],
        [0, 1, 0]
    ],
    [
        [0, 1, 0],
        [1, 0, 0],
        [0, 0, -1]
    ],
    [
        [0, -1, 0],
        [1, 0, 0],
        [0, 0, 1]
    ],
    [
        [0, 0, 1],
        [1, 0, 0],
        [0, 1, 0]
    ],
    [
        [0, 0, -1],
        [-1, 0, 0],
        [0, 1, 0]
    ]
]);

/** Middle of cell (i, j) of face f, evenly spaced in angle along the sides of the face. */
export function cellMiddle(f, i, j, n = FACE_CELLS) {
    const [a, u, v] = FACES[f],
        tu = Math.tan(-Math.PI / 4 + ((i + 0.5) * Math.PI) / 2 / n),
        tv = Math.tan(-Math.PI / 4 + ((j + 0.5) * Math.PI) / 2 / n);
    return unit([0, 1, 2].map(k => a[k] + u[k] * tu + v[k] * tv));
}
/** The light of the base (src/worlds/surface.js): the first two numbers of the generator of the surface. */
export function baseLight(g) {
    const r = seededRandom(g.terrain.seed ^ 0x5ea),
        az = r() * Math.PI * 2,
        el = 0.45 + r() * 0.45;
    return unit([Math.cos(az) * Math.cos(el), Math.sin(el), Math.sin(az) * Math.cos(el)]);
}

/** Regions of planet `index`: the base first, with id 'base' and the stored landing site, then the wild regions,
 * with id 'z' and the number of their cell (face × 25 + row × 5 + column), a shift of the local style and a seed
 * of their own. Each region has the angle from its middle within which its own field holds alone (`safe`). */
const regionCache = new Map();
export function regionsOf(index) {
    if (regionCache.has(index)) return regionCache.get(index);
    const g = planetCards()[index],
        stored = LANDING_SITES[index],
        base = { id: 'base', index, stored, seed: g.terrain.seed, ...siteOf(stored) },
        out = [base];
    for (let f = 0; f < 6; f++)
        for (let j = 0; j < FACE_CELLS; j++)
            for (let i = 0; i < FACE_CELLS; i++) {
                const k = f * FACE_CELLS * FACE_CELLS + j * FACE_CELLS + i,
                    dir = cellMiddle(f, i, j);
                if (Math.acos(Math.max(-1, Math.min(1, dot(dir, base.dir)))) < BASE_CLEAR) continue;
                const off = [
                        +(hash3(k, 1, g.terrain.seed) * 6).toFixed(6),
                        +(hash3(k, 2, g.terrain.seed) * 6).toFixed(6)
                    ],
                    site = [...dir.map(v => +v.toFixed(6)), ...off];
                out.push({
                    id: 'z' + k,
                    index,
                    stored: site,
                    seed: Math.floor(hash3(k, 3, g.terrain.seed) * 2147483647),
                    ...siteOf(site)
                });
            }
    for (const r of out) {
        let near = Math.PI;
        for (const q of out)
            if (q !== r) near = Math.min(near, Math.acos(Math.max(-1, Math.min(1, dot(r.dir, q.dir)))));
        r.safe = Math.max(0, near / 2 - BLEND * ANGLE);
        r.near = near;
        r.reach = reachOf(r, out);
    }
    regionCache.set(index, out);
    if (regionCache.size > 8) regionCache.delete(regionCache.keys().next().value);
    return out;
}
/** The region with id `id` of planet `index`, or null. */
export const regionOf = (index, id) => regionsOf(index).find(r => r.id === (id || 'base')) || null;
/** The farthest angle from the middle of region r of the points it holds, along 64 directions of its plane, with a
 * margin: along
 * the direction u the line halfway to the middle of region q lies where tan t = (1 − c·q) / (u·q). */
function reachOf(r, all) {
    let most = 0;
    for (let k = 0; k < 64; k++) {
        const a = (k / 64) * Math.PI * 2,
            u = [0, 1, 2].map(j => r.e1[j] * Math.cos(a) + r.e2[j] * Math.sin(a));
        let t = Math.PI / 2;
        for (const q of all) {
            if (q === r) continue;
            const uq = dot(u, q.dir);
            if (uq > 1e-9) t = Math.min(t, Math.atan((1 - dot(r.dir, q.dir)) / uq));
        }
        most = Math.max(most, t);
    }
    // The corners of a cell may fall between two of the directions: a margin of 0,02 rad covers them.
    return most + 0.02;
}
/** Half side of the square of the plane of region r that holds all its points (scene units), for the walk of the
 * explorer and the landing of the ship. */
export const reachEdge = r => Math.ceil(Math.tan(r.reach) / ANGLE / 10) * 10 + 40;
/** Coordinates (x, z) on the plane of region r of the unit direction p, in scene units; null on the far half. */
export function onPlane(r, p) {
    const c = dot(p, r.dir);
    if (c <= 1e-6) return null;
    return [dot(p, r.e1) / c / ANGLE, dot(p, r.e2) / c / ANGLE];
}
/** Unit direction of the point (x, z) of the plane of region r. */
export const offPlane = (r, x, z) => unit([0, 1, 2].map(k => r.dir[k] + (x * r.e1[k] + z * r.e2[k]) * ANGLE));

/** The ground of the whole planet `index` as a function of the point of the sphere (see above). */
const globeCache = new Map();
export function globe(index) {
    if (globeCache.has(index)) return globeCache.get(index);
    const g = planetCards()[index],
        T = sphereTerrain(g),
        style = styleField(g),
        regions = regionsOf(index),
        fields = new Map(),
        n = regions.length;
    const D = new Float64Array(n * 3);
    regions.forEach((r, k) => D.set(r.dir, k * 3));
    const fieldOf = r => {
        let F = fields.get(r.id);
        if (!F) {
            F = surfaceField(g, r.stored, { T, style, wild: r.id !== 'base', seed: r.seed });
            fields.set(r.id, F);
        }
        return F;
    };
    // The two regions with the nearest middles and the weight of the nearest: 1 beyond BLEND units from the line
    // halfway between them, a half on that line.
    const pair = p => {
        let a = -1,
            b = -1,
            ca = -2,
            cb = -2;
        for (let k = 0; k < n; k++) {
            const c = D[k * 3] * p[0] + D[k * 3 + 1] * p[1] + D[k * 3 + 2] * p[2];
            if (c > ca) {
                b = a;
                cb = ca;
                a = k;
                ca = c;
            } else if (c > cb) {
                b = k;
                cb = c;
            }
        }
        const t = (Math.acos(Math.min(1, cb)) - Math.acos(Math.min(1, ca))) / 2 / ANGLE;
        return { a: regions[a], b: regions[b], w: t >= BLEND ? 1 : 0.5 + 0.5 * smooth(t / BLEND) };
    };
    const read = (r, p, what) => {
        const F = fieldOf(r),
            q = onPlane(r, p);
        return q ? what(F, q[0], q[1]) : null;
    };
    const blend = (p, what, mix) => {
        const { a, b, w } = pair(p),
            A = read(a, p, what);
        if (w >= 1) return A;
        const B = read(b, p, what);
        return B === null ? A : mix(A, B, w);
    };
    const num = (A, B, w) => A * w + B * (1 - w),
        list = (A, B, w) => A.map((v, i) => v * w + (B[i] ?? v) * (1 - w));
    const G = {
        index,
        genome: g,
        terrain: T,
        style,
        regions,
        sea: T.sea,
        field: fieldOf,
        pair,
        E: p => blend(p, (F, x, z) => F.E(x, z), num),
        lava: p => blend(p, (F, x, z) => F.lava(x, z), num),
        colour: (p, e, slope, lv) => blend(p, (F, x, z) => F.colour(x, z, e, slope, lv), list),
        biomeAt: p => {
            const { a } = pair(p);
            return read(a, p, (F, x, z) => F.biomeAt(x, z));
        },
        /** The region whose middle is nearest to the unit direction p. */
        owner: p => pair(p).a
    };
    globeCache.set(index, G);
    if (globeCache.size > 3) globeCache.delete(globeCache.keys().next().value);
    return G;
}
/** The field of region `id` of planet `index` as the surfaces read it (src/worlds/surface.js): the interface of
 * surfaceField, with E, Y, lava, colour and biomeAt of the whole planet. Within the safe angle of the region its own
 * field is read directly; elsewhere the globe. The biomes are those of the region. */
export function frameField(index, id = 'base') {
    const G = globe(index),
        r = regionOf(index, id),
        F = G.field(r),
        safe2 = (Math.tan(r.safe) / ANGLE) ** 2,
        own = (x, z) => x * x + z * z < safe2;
    const E = (x, z) => (own(x, z) ? F.E(x, z) : G.E(F.dir(x, z)));
    return {
        ...F,
        region: r,
        E,
        Y: (x, z) => (E(x, z) - F.sea) * F.S,
        lava: (x, z) => (own(x, z) ? F.lava(x, z) : G.lava(F.dir(x, z))),
        colour: (x, z, e, slope, lv = 0) =>
            own(x, z) ? F.colour(x, z, e, slope, lv) : G.colour(F.dir(x, z), e, slope, lv),
        biomeAt: (x, z) => (own(x, z) ? F.biomeAt(x, z) : G.biomeAt(F.dir(x, z)))
    };
}
/** Moves a point (x, y, z) of the plane of region `from` to the plane of region `to`, with the heading h (radians,
 * as the explorer and the ship count it: x along cos h, z along −sin h) turned with it. The height y is kept: it is
 * measured along the radius in both. */
export function changePlane(from, to, x, y, z, h = 0) {
    const p = offPlane(from, x, z),
        q = onPlane(to, p);
    if (!q) return null;
    const d = 1,
        a = offPlane(from, x + Math.cos(h) * d, z - Math.sin(h) * d),
        b = onPlane(to, a);
    return { x: q[0], y, z: q[1], h: b ? Math.atan2(-(b[1] - q[1]), b[0] - q[0]) : h };
}

/** The day of region `id` of planet `index`: the sun of the base (dayOf, sunAt) seen from the middle of the region.
 * The sun of the base turns about the axis of the planet; its direction in space, written on the plane of the region,
 * is the sun of the region at every time (`at`, which sunAt uses when present). The latitude is that of the middle
 * of the region from the axis; east is where the sun rises there, found on 240 instants of a day, and the clock starts
 * so that the sun rises at a quarter of the day, as in sunAt. */
export function regionDay(index, id) {
    const g = planetCards()[index],
        regions = regionsOf(index),
        b = regions[0],
        r = regionOf(index, id),
        D = dayOf(g, b, baseLight(g));
    if (!r || r.id === 'base') return D;
    const s = D.lat < 0 ? -1 : 1,
        noon = [Math.cos(D.az), Math.sin(D.az)],
        north = [-noon[0] * s, -noon[1] * s];
    const world = (v, f) => [0, 1, 2].map(k => v[0] * f.e1[k] + v[1] * f.dir[k] + v[2] * f.e2[k]),
        local = (w, f) => [dot(w, f.e1), dot(w, f.dir), dot(w, f.e2)];
    const axis = world([Math.cos(D.lat) * north[0], Math.sin(D.lat), Math.cos(D.lat) * north[1]], b),
        lat = Math.asin(Math.max(-1, Math.min(1, dot(axis, r.dir))));
    const dirAt = t => local(world(sunAt(D, t).dir, b), r);
    let east = null,
        rise = 0;
    for (let k = 0; k < 240 && !east; k++) {
        const t0 = (k / 240) * D.seconds,
            t1 = ((k + 1) / 240) * D.seconds,
            a = dirAt(t0),
            c = dirAt(t1);
        if (a[1] < 0 && c[1] >= 0) {
            const u = a[1] / (a[1] - c[1]),
                x = a[0] + (c[0] - a[0]) * u,
                z = a[2] + (c[2] - a[2]) * u,
                l = Math.hypot(x, z) || 1;
            east = [x / l, z / l];
            rise = t0 + (t1 - t0) * u;
        }
    }
    if (!east) {
        const w = local(
                [
                    axis[1] * r.dir[2] - axis[2] * r.dir[1],
                    axis[2] * r.dir[0] - axis[0] * r.dir[2],
                    axis[0] * r.dir[1] - axis[1] * r.dir[0]
                ],
                r
            ),
            l = Math.hypot(w[0], w[2]) || 1;
        east = [w[0] / l, w[2] / l];
    }
    const noonR = [east[1], -east[0]],
        frac = t => ((((t - rise) / D.seconds + 0.25) % 1) + 1) % 1;
    return {
        hours: D.hours,
        seconds: D.seconds,
        lat,
        az: Math.atan2(noonR[1], noonR[0]),
        start: frac(0),
        at: t => {
            const dir = dirAt(t),
                f = frac(t);
            return { dir, height: Math.asin(Math.max(-1, Math.min(1, dir[1]))), fraction: f, hour: f * D.hours };
        }
    };
}
