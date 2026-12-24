/** The model of a site, whole, aged or in ruins. */
import { build as buildCraft, CATALOG, LOW_DETAIL } from '../../craft/catalog.js';
import { Kit } from '../../craft/kit.js';
import { seededRandom } from '../../scene/systems.js';
import { archMesh } from '../architecture.js';
import { archPalette } from '../architecture/spec.js';
import { roverMesh } from '../architecture/works.js';
import { buildingMesh } from '../buildings.js';
import { METRE } from '../explorer.js';
import { planetPhysics } from '../planet-physics.js';
import { colonyParams, colonySpec, villageParams, villageSpec } from '../settlements/rules.js';
import { BUILT, CAMP, EXPEDITION, SITE_KINDS } from './names.js';

// ---------- Models ----------
const rot = (h, ax = 0, az = 0) => {
    const [c, s, ca, sa, cz, sz] = [Math.cos(h), Math.sin(h), Math.cos(ax), Math.sin(ax), Math.cos(az), Math.sin(az)];
    return p => {
        let [x, y, z] = p;
        [y, z] = [y * ca - z * sa, y * sa + z * ca];
        [x, y] = [x * cz - y * sz, x * sz + y * cz];
        return [x * c + z * s, y, -x * s + z * c];
    };
};

/** Copy of mesh m moved: scaled by k, turned by tilts ax and az (radians) and then by the heading h, and moved by t. */
function placed(m, { t = [0, 0, 0], h = 0, ax = 0, az = 0, k = 1 } = {}) {
    const R = rot(h, ax, az),
        v = new Float32Array(m.v);
    for (let i = 0; i < v.length; i += 16) {
        const p = R([v[i] * k, v[i + 1] * k, v[i + 2] * k]),
            n = R([v[i + 3], v[i + 4], v[i + 5]]);
        v[i] = p[0] + t[0];
        v[i + 1] = p[1] + t[1];
        v[i + 2] = p[2] + t[2];
        v[i + 3] = n[0];
        v[i + 4] = n[1];
        v[i + 5] = n[2];
    }
    return { v, i: m.i, stride: 16 };
}

/** One mesh from several, in order. */
export function merged(list) {
    const v = new Float32Array(list.reduce((n, m) => n + m.v.length, 0)),
        i = new Uint32Array(list.reduce((n, m) => n + m.i.length, 0));
    let ov = 0,
        oi = 0;
    for (const m of list) {
        v.set(m.v, ov);
        const base = ov / 16;
        for (let k = 0; k < m.i.length; k++) i[oi + k] = m.i[k] + base;
        ov += m.v.length;
        oi += m.i.length;
    }
    return { v, i, stride: 16 };
}

/** The triangles of m whose centre is below `cut` (a building that lost the top of its roof). */
function cutAbove(m, cut) {
    const keep = [],
        v = m.v;
    for (let t = 0; t < m.i.length; t += 3) {
        const a = m.i[t],
            b = m.i[t + 1],
            c = m.i[t + 2];
        if ((v[a * 16 + 1] + v[b * 16 + 1] + v[c * 16 + 1]) / 3 < cut) keep.push(a, b, c);
    }
    return { v, i: new Uint32Array(keep), stride: 16 };
}

/** Years of abandonment on mesh m (height `top`): colours turn to the soil, darker towards the ground, the lights
 * and windows go out, metal turns matt. `burn` blackens in patches, as on a scorched hull. */
function aged(m, soil, top, { dust = 0.55, dark = 0.72, burn = 0, seed = 1 } = {}) {
    const v = m.v;
    for (let i = 0; i < v.length; i += 16) {
        const y = Math.max(0, v[i + 1]),
            t = Math.min(1, dust * (0.45 + 0.55 * (1 - Math.min(1, y / Math.max(1, top)))));
        let f = dark;
        if (burn) f *= 1 - burn * Math.max(0, Math.sin(v[i] * 1.7 + seed) * Math.sin(v[i + 2] * 1.3 + v[i + 1] * 0.9));
        for (let q = 0; q < 3; q++) v[i + 8 + q] = (v[i + 8 + q] + (soil[q] - v[i + 8 + q]) * t) * f;
        v[i + 12] = Math.min(v[i + 12], 0.25);
        v[i + 13] = Math.max(v[i + 13], 0.82);
        v[i + 14] = 0;
    }
    return m;
}

/** Specs of the buildings, kept per planet and kind of colony: archSpec measures the detailed model, so a spec
 * costs as much as a building. */
const specs = new Map();

const specOf = (g, P, type) => {
    const key = g.terrain.seed + ':' + P.typology + ':' + type;
    if (!specs.has(key)) {
        if (specs.size > 400) specs.clear();
        specs.set(key, colonySpec(g, P, type));
    }
    return specs.get(key);
};

const heightOf = m => {
    let top = 0;
    for (let i = 0; i < m.v.length; i += 16) top = Math.max(top, m.v[i + 1]);
    return top;
};

/** Model of site `site` on surface s at level 0 (detailed) or 1 (light): one mesh around the centre of the site,
 * whose ground is at y = 0, and the circles (x, z, radius, in the coordinates of the zone) that the explorer
 * cannot cross. */
export function siteModel(s, site, level = 0) {
    const g = s.genome,
        r = seededRandom(site.seed),
        y0 = site.y,
        parts = [],
        blocks = [],
        soil = g.palette.rock.map(v => v * 0.55);
    // Offsets from the centre of the site, in the axes of the zone; site.h turns the layout and the wreck.
    const ground = (x, z) => s.heightAt(site.x + x, site.z + z) - y0;
    const local = (x, z) => {
        const c = Math.cos(site.h),
            sn = Math.sin(site.h);
        return [x * c + z * sn, -x * sn + z * c];
    };
    const block = (x, z, radius) =>
        blocks.push([+(site.x + x).toFixed(2), +(site.z + z).toFixed(2), +radius.toFixed(2)]);
    // Buildings around the first one, facing it, each standing on the ground where it is.
    // The radii come from the specs, the same at both levels of detail, so the buildings keep their places.
    const ring = (meshes, opts = {}) => {
        const n = meshes.length,
            R0 = meshes[0].radius;
        meshes.forEach((m, k) => {
            const radius = m.radius;
            let x = 0,
                z = 0;
            if (k) {
                const a = site.h + ((k - 1) * 6.283) / Math.max(1, n - 1) + (r() - 0.5) * 0.5,
                    d = R0 + radius + 3 + r() * 3;
                x = Math.cos(a) * d;
                z = Math.sin(a) * d;
            }
            const yy = ground(x, z),
                tilt = opts.tilt ? [(r() - 0.5) * opts.tilt, (r() - 0.5) * opts.tilt] : [0, 0];
            let piece = placed(m, {
                t: [x, yy - (opts.sink || 0), z],
                h: k ? Math.atan2(z, -x) : site.h,
                ax: tilt[0],
                az: tilt[1]
            });
            if (opts.cut && (k === 0 || r() < 0.4)) piece = cutAbove(piece, yy + heightOf(m) * (opts.cut + r() * 0.2));
            parts.push(piece);
            block(x, z, radius * 0.85);
        });
        return R0;
    };
    if (site.kind === 'relitto' || site.kind === 'sonda') {
        wreck(parts, blocks, s, site, r, level, local);
    } else if (site.kind === 'rovine') {
        ruins(parts, blocks, g, r, level, ground, block);
    } else if (site.kind !== 'campo') {
        // The first expedition, its beacons and its observatory came in sealed modules, whatever the colony became.
        const expedition = ['spedizione', 'faro', 'osservatorio'].includes(site.kind),
            P = colonyParams(g, s.species?.length || 0),
            Q = expedition ? { ...P, typology: 'sigillato', colors: archPalette(g, 'sigillato') } : P;
        const kind =
            { abbandonato: 'avamposto', 'miniera-abbandonata': 'miniera', 'serre-abbandonate': 'serre' }[site.kind] ||
            site.kind;
        const types =
                site.kind === 'faro'
                    ? ['antenna', 'solare', 'radiatori']
                    : site.kind === 'osservatorio'
                      ? ['cupola', 'antenna', 'modulo']
                      : expedition
                        ? EXPEDITION
                        : BUILT[Q.typology][kind],
            meshes = types.map(type => {
                const spec = specOf(g, Q, type);
                return Object.assign(archMesh(spec, level), { radius: spec.radius });
            });
        if (SITE_KINDS[site.kind].state === 'abitato') {
            const R0 = ring(meshes);
            // A rover parked by the outposts and mines, in the style of the colony, opposite the other buildings.
            if (kind !== 'serre') {
                const a = site.h + Math.PI + (r() - 0.5) * 0.6,
                    d = R0 + 4.5,
                    x = Math.cos(a) * d,
                    z = Math.sin(a) * d;
                parts.push(placed(roverMesh(Q.colors, Q.typology, level), { t: [x, ground(x, z), z], h: r() * 6.283 }));
                block(x, z, 1.8);
            }
        } else {
            ring(
                meshes.map(m =>
                    Object.assign(
                        aged(m, soil, heightOf(m), expedition ? { dust: 0.8, dark: 0.55 } : { dust: 0.6, dark: 0.7 }),
                        { radius: m.radius }
                    )
                ),
                { tilt: expedition ? 0.18 : 0.1, sink: expedition ? 0.9 : 0.45, cut: expedition ? 0.35 : 0.55 }
            );
            debris(
                parts,
                r,
                14,
                18,
                (x, z) => ground(x, z),
                expedition ? [0.42, 0.41, 0.4, 1] : Q.colors.hull,
                soil,
                level
            );
        }
    } else {
        const V = villageParams(g),
            meshes = CAMP.map(type => {
                const spec = villageSpec(g, V, type);
                return Object.assign(buildingMesh(spec, level), { radius: spec.radius });
            });
        ring(meshes);
    }
    return { mesh: merged(parts), blocks };
}

/** Ground cleared of rocks, plants and animals around the sites (src/worlds/biomes.js, src/worlds/zone-life.js):
 * a circle round the buildings, stones and huts, and for a wreck or a probe a band along its fall, from the bow to
 * the end of the debris, as wide as the ship and its debris. Returns a test (x, z, margin) => inside. */
export function clearingOf(sites) {
    const parts = sites.map(site => {
        if (site.ship) {
            const e = CATALOG.find(c => c.id === site.ship),
                len = Math.min(60, (parseFloat(e.size.replace(/[^\d.]/g, '')) || 60) * METRE),
                c = Math.cos(site.h),
                sn = Math.sin(site.h);
            const at = z => [site.x + z * sn, site.z + z * c];
            return { a: at(len * 0.7), b: at(-len * 1.9), w: site.kind === 'sonda' ? 3 + len * 0.9 : 5 + len * 0.4 };
        }
        // Rare places (src/worlds/wonders.js) carry the radius of their ground.
        const w = site.r ?? (site.kind === 'campo' ? 15 : site.kind === 'rovine' ? 29 : 30);
        return { a: [site.x, site.z], b: [site.x, site.z], w };
    });
    return (x, z, margin = 0) =>
        parts.some(({ a, b, w }) => {
            const dx = b[0] - a[0],
                dz = b[1] - a[1],
                L = dx * dx + dz * dz,
                t = L ? Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / L)) : 0;
            return Math.hypot(x - a[0] - t * dx, z - a[1] - t * dz) < w + margin;
        });
}

/** Pieces scattered around a site: small broken panels and beams, sunk in the ground. */
function debris(parts, r, n, spread, ground, hull, soil, level) {
    const k = new Kit({
        hull,
        dark: [0.12, 0.12, 0.13, 1],
        steel: [0.4, 0.4, 0.42, 1],
        trim: [0.5, 0.5, 0.5, 1],
        accent: hull,
        glass: [0.2, 0.25, 0.3, 1],
        window: [0.3, 0.3, 0.3, 1],
        detail: level ? 0.35 : 1
    });
    for (let q = 0; q < (level ? Math.ceil(n / 2) : n); q++) {
        const a = r() * 6.283,
            d = 6 + r() * spread,
            x = Math.cos(a) * d,
            z = Math.sin(a) * d,
            y = ground(x, z),
            w = 0.3 + r() * 1.1;
        k.push([x, y + 0.05, z], [(r() - 0.5) * 0.8, r() * 6.283, (r() - 0.5) * 0.8]);
        k.paint(
            (r() < 0.6 ? hull : [0.32, 0.32, 0.34, 1]).map((v, i) => (i < 3 ? v * 0.6 + soil[i] * 0.25 : 1)),
            0.3,
            0.85
        );
        k.box([0, 0, 0], [w, 0.06 + r() * 0.12, 0.2 + r() * 0.6]);
        k.pop();
    }
    parts.push(k.mesh());
}

/** The wreck: the ship of the site in its size, broken across its length into a front and a rear part, the
 * front pitched into the ground, the rear turned aside, scorched; a trail of debris behind. */
function wreck(parts, blocks, s, site, r, level, local) {
    const entry = CATALOG.find(e => e.id === site.ship),
        model = buildCraft(entry, entry.seed, level ? { detail: LOW_DETAIL } : {});
    const hull = merged(model.parts.map(p => p.mesh)),
        lo = [Infinity, Infinity, Infinity],
        hi = [-Infinity, -Infinity, -Infinity];
    for (let i = 0; i < hull.v.length; i += 16)
        for (let a = 0; a < 3; a++) {
            lo[a] = Math.min(lo[a], hull.v[i + a]);
            hi[a] = Math.max(hi[a], hull.v[i + a]);
        }
    const metres = parseFloat(entry.size.replace(/[^\d.]/g, '')) || 60,
        k = Math.min(60, metres * METRE) / (hi[2] - lo[2]),
        cut = lo[2] + (hi[2] - lo[2]) * (0.4 + r() * 0.2);
    const front = { v: hull.v, i: [] },
        rear = { v: hull.v, i: [] };
    for (let t = 0; t < hull.i.length; t += 3) {
        const a = hull.i[t],
            b = hull.i[t + 1],
            c = hull.i[t + 2];
        ((hull.v[a * 16 + 2] + hull.v[b * 16 + 2] + hull.v[c * 16 + 2]) / 3 > cut ? front : rear).i.push(a, b, c);
    }
    const g = s.genome,
        soil = g.palette.rock.map(v => v * 0.5),
        y0 = site.y,
        half = ((hi[1] - lo[1]) * k) / 2;
    const scorch = m =>
        aged({ v: new Float32Array(m.v), i: new Uint32Array(m.i), stride: 16 }, soil, (hi[1] - lo[1]) * k, {
            dust: 0.3,
            dark: 0.62,
            burn: 0.55,
            seed: site.seed % 97
        });
    // Each part is centred on the cut, so it turns around the break; then laid on the ground where it lies.
    const shift = m => placed(m, { t: [(-(lo[0] + hi[0]) / 2) * k, (-(lo[1] + hi[1]) / 2) * k, -cut * k], k });
    // Positions along the hull (x across, z along) turn with the heading of the site, as the parts do.
    const lay = (m, x, z, opts) => {
        const [wx, wz] = local(x, z),
            y = s.heightAt(site.x + wx, site.z + wz) - y0;
        return placed(m, { t: [wx, y + half * 0.35, wz], ...opts, h: site.h + (opts.h || 0) });
    };
    const len = (hi[2] - lo[2]) * k,
        gap = 2 + r() * 4,
        yaw = (r() < 0.5 ? -1 : 1) * (0.35 + r() * 0.5);
    parts.push(lay(scorch(shift(front)), 0, gap, { h: 0, ax: 0.12 + r() * 0.14, az: (r() - 0.5) * 0.5 }));
    parts.push(lay(scorch(shift(rear)), Math.sin(yaw) * gap, -gap, { h: yaw, ax: -0.05, az: (r() - 0.5) * 0.7 }));
    for (const [z, w] of [
        [len * 0.3, 0.32],
        [len * 0.05, 0.3],
        [-len * 0.3, 0.3]
    ]) {
        const [a, b] = local(0, z);
        blocks.push([
            +(site.x + a).toFixed(2),
            +(site.z + b).toFixed(2),
            +Math.max(2, (hi[0] - lo[0]) * k * w * 1.6).toFixed(2)
        ]);
    }
    // The parachute of a probe that came down through enough air: drawn before the debris, whose count depends
    // on the level of detail, so it lies in the same place at both levels.
    const chute =
        site.kind === 'sonda' && planetPhysics()[s.index].pressure >= 0.1
            ? { bend: r() - 0.5, tint: 0.24 + r() * 0.12, pocket: 0.7 + r() * 0.2 }
            : null;
    // Debris along the path of the fall, behind the rear part, smaller for the smaller craft.
    const small = Math.min(1, 0.3 + len / 50),
        k2 = new Kit({
            hull: [0.4, 0.4, 0.42, 1],
            dark: [0.1, 0.1, 0.1, 1],
            steel: [0.35, 0.35, 0.38, 1],
            trim: [0.45, 0.45, 0.45, 1],
            accent: [0.4, 0.4, 0.4, 1],
            glass: [0.2, 0.2, 0.2, 1],
            window: [0.2, 0.2, 0.2, 1],
            detail: level ? 0.35 : 1
        });
    for (let q = 0; q < (level ? 10 : 26); q++) {
        const z = -len * 0.5 - r() * len * 1.4,
            x = (r() - 0.5) * (6 * small + Math.abs(z) * 0.15),
            [wx, wz] = local(x, z),
            y = s.heightAt(site.x + wx, site.z + wz) - y0,
            w = (0.25 + r() * r() * 1.6) * small;
        k2.push([wx, y + 0.05, wz], [r() - 0.5, r() * 6.283, r() - 0.5]);
        k2.paint([0.28 + r() * 0.2, 0.27 + r() * 0.2, 0.27 + r() * 0.2, 1], 0.4, 0.8);
        k2.box([0, 0, 0], [w, 0.08 + r() * 0.15, w * (0.4 + r())]);
        k2.pop();
    }
    // The probe lies before its parachute, which the wind has stretched out behind it: a canopy of orange and
    // white gores, narrow at the skirt, wider in the middle, with lengthwise folds and a pocket of air near the
    // apex, following the ground; the shroud lines run from the hull to the skirt.
    if (chute) {
        const R = len * 0.55,
            z0 = -len * 0.5 - R * 0.8,
            Lc = R * 1.9,
            nu = level ? 7 : 16,
            nv = level ? 8 : 16;
        const at = (u, v) => {
            const z = z0 - u * Lc,
                wide = R * (0.3 + 0.5 * Math.sin(Math.PI * (0.12 + 0.88 * u))),
                x = chute.bend * R * 0.7 * u * u + (v * wide) / 2,
                [wx, wz] = local(x, z);
            const lift =
                R *
                (0.025 + 0.15 * Math.exp(-(((u - chute.pocket) / 0.16) ** 2))) *
                Math.sqrt(Math.max(0, 1 - v * v)) *
                (0.72 + 0.28 * Math.abs(Math.cos(v * Math.PI * 2.5)));
            return [wx, s.heightAt(site.x + wx, site.z + wz) - y0 + 0.04 + lift, wz];
        };
        for (let a = 0; a < nu; a++)
            for (let b = 0; b < nv; b++) {
                const u0 = a / nu,
                    u1 = (a + 1) / nu,
                    v0 = (b / nv) * 2 - 1,
                    v1 = ((b + 1) / nv) * 2 - 1;
                k2.paint(Math.floor((b * 8) / nv) % 2 ? [0.92, 0.9, 0.85, 1] : [0.9, chute.tint, 0.07, 1], 0, 0.88);
                k2.quad(at(u0, v0), at(u0, v1), at(u1, v1), at(u1, v0));
            }
        const [ax, az] = local(0, -len * 0.45),
            ay = s.heightAt(site.x + ax, site.z + az) - y0 + half * 0.5,
            n = level ? 4 : 8;
        k2.paint([0.8, 0.78, 0.72, 1], 0, 0.9);
        for (let q = 0; q < n; q++) k2.beam([ax, ay, az], at(0, (q / (n - 1)) * 1.8 - 0.9), 0.03);
    }
    parts.push(k2.mesh());
}

/** Ruins of a native village: a circle of standing stones, some fallen, round a hearth; low broken walls of two
 * or three houses; moss on the tops where plants grow. */
function ruins(parts, blocks, g, r, level, ground, block) {
    const stone = g.palette.rock.map(v => Math.min(1, v * 0.75 + 0.18)),
        moss = g.palette.pigment,
        green =
            Math.min(1, g.atmosphere.density * 1.6) *
            (g.family === 'terrestrial' || g.family === 'oceanic' ? 0.55 : 0.25);
    const k = new Kit({
        hull: [...stone, 1],
        dark: [0.1, 0.1, 0.1, 1],
        steel: [0.4, 0.4, 0.4, 1],
        trim: [0.5, 0.5, 0.5, 1],
        accent: [...stone, 1],
        glass: [0.2, 0.2, 0.2, 1],
        window: [0.2, 0.2, 0.2, 1],
        detail: level ? 0.35 : 1
    });
    const paint = top =>
        k.paint([...stone.map((v, i) => (v + (moss[i] - v) * (top ? green : 0)) * (0.82 + r() * 0.3)), 1], 0, 0.92);
    // Stones of the circle.
    const n = 9 + Math.floor(r() * 5),
        R = 6.5 + r() * 3;
    for (let q = 0; q < n; q++) {
        const a = (q / n) * 6.283 + (r() - 0.5) * 0.2,
            x = Math.cos(a) * R,
            z = Math.sin(a) * R,
            y = ground(x, z),
            h = 1.2 + r() * 2.2,
            w = 0.45 + r() * 0.35,
            fallen = r() < 0.25;
        k.push(
            [x, y - 0.3, z],
            fallen ? [Math.PI / 2 - 0.1, a, (r() - 0.5) * 0.3] : [(r() - 0.5) * 0.16, a, (r() - 0.5) * 0.16]
        );
        paint(false);
        k.box([0, h / 2, 0], [w, h / 2, 0.32 + r() * 0.12]);
        paint(true);
        k.box([0, h + 0.04, 0], [w * 0.92, 0.05, 0.3]);
        k.pop();
        if (!fallen) block(x, z, w + 0.3);
    }
    // The hearth in the middle.
    {
        const y = ground(0, 0);
        k.push([0, y - 0.1, 0]);
        paint(false);
        k.cyl(1.4, 1.2, 0, 0.35, level ? 10 : 20, { caps: true });
        k.paint([0.08, 0.07, 0.06, 1], 0, 0.95);
        k.cyl(1, 1, 0.35, 0.36, level ? 10 : 20, { caps: true });
        k.pop();
    }
    // Broken walls of houses outside the circle, with a gap for the door.
    const houses = 2 + Math.floor(r() * 2);
    for (let q = 0; q < houses; q++) {
        const a = r() * 6.283,
            d = R + 6 + r() * 6,
            cx = Math.cos(a) * d,
            cz = Math.sin(a) * d,
            L = 3.5 + r() * 2.5,
            W = 2.5 + r() * 1.5;
        k.push([cx, ground(cx, cz) - 0.3, cz], [0, a + r() * 0.4, 0]);
        for (const [sx, sz, len, along] of [
            [0, -W, L, true],
            [0, W, L, true],
            [-L, 0, W, false],
            [L, 0, W, false]
        ]) {
            const pieces = 4;
            for (let p = 0; p < pieces; p++) {
                if (sz < 0 && p === 1) continue;
                const t = ((p + 0.5) / pieces) * 2 - 1,
                    h = 0.5 + r() * 1.7,
                    x = along ? sx + t * len : sx,
                    z = along ? sz : sz + t * len,
                    half = len / pieces;
                paint(false);
                k.box([x, h / 2, z], along ? [half, h / 2, 0.3] : [0.3, h / 2, half]);
                paint(true);
                k.box([x, h + 0.03, z], along ? [half * 0.96, 0.04, 0.28] : [0.28, 0.04, half * 0.96]);
            }
        }
        k.pop();
        block(cx, cz, Math.max(L, W) + 0.4);
    }
    parts.push(k.mesh());
}
