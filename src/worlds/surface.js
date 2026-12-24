/** Landing surface of a planet, generated from its identity card (src/worlds/genome.js). It replaces the
 * three shared Blender surfaces: every planet gets its own ground, sea, light, sky, moons and a compact group
 * of four stations at the side of the view. Since 1.62.0 the ground is the piece of the planet seen from
 * orbit around its landing site (src/worlds/field.js), with rings of coarser terrain up to the horizon. */
import { planetCards, STARS, starTypes } from './genome.js';
import { colorAt } from './terrain.js';
import { stitch, CORE, RINGS, ANGLE } from './field.js';
import { frameField, regionOf, regionDay, offPlane, reachEdge } from './globe.js';
import { sunAt } from './ecosystem.js';
import { seededRandom } from '../scene/systems.js';
import { allSpecies, allEndemics } from './species/web.js';
import { populate } from './species/populate.js';
import { placeList, locatePlaces } from './places.js';
import { settle } from './settlements.js';
import { clearance } from './settlements/ground.js';

export const planetGenomes = planetCards;
let speciesCache = null;
/** Species of every planet (names unique over the galaxy), in planet order. */
export const planetSpecies = () => (speciesCache ||= allSpecies(planetGenomes()));
let endemicCache = null;
/** Endemic species of the biomes of every planet (1.72.0), numbered after the species of the planet. */
export const planetEndemics = () => (endemicCache ||= allEndemics(planetGenomes(), planetSpecies()));
export const systemStarLight = system => STARS[starTypes()[system]].light;
export const EXTENT = CORE,
    GRID = 225;
const mix = (a, b, t) => a.map((x, i) => x + (b[i] - x) * t);
const norm = v => {
    const l = Math.hypot(...v) || 1;
    return v.map(x => x / l);
};

/** The heights of the ground on the grid. */
function buildHeights({ pre, n, F, X, E, Y, lavaGrid }) {
    if (!pre)
        for (let j = 0; j < n; j++)
            for (let i = 0; i < n; i++) {
                const k = j * n + i,
                    e = F.E(X(i), X(j));
                E[k] = e;
                Y[k] = (e - F.sea) * F.S;
                if (lavaGrid) lavaGrid[k] = F.lava(X(i), X(j));
            }
}

/** The four stations: a dry and level place each, then their pads. */
function stationPads({ pre, centre, across, heightAt, seaY, stations, n, X, Y }) {
    if (!pre)
        for (let k = 0; k < 4; k++) {
            const x = centre[0] + (k - 1.5) * 6 * across[0],
                z = centre[1] + (k - 1.5) * 6 * across[1];
            let y = 0,
                c = 0;
            for (let dz = -2; dz <= 2; dz += 1)
                for (let dx = -2; dx <= 2; dx += 1) {
                    y += heightAt(x + dx, z + dz);
                    c++;
                }
            y /= c;
            const pad = seaY !== null ? Math.max(y, seaY + 0.45) : y;
            stations.push({
                index: k,
                position: [x, pad, z],
                labelPosition: [x, pad + 3.6, z],
                radius: 2.2,
                platform: seaY !== null && y < seaY + 0.45
            });
        }
    if (!pre)
        for (const s of stations)
            for (let j = 0; j < n; j++)
                for (let i = 0; i < n; i++) {
                    const d = Math.hypot(X(i) - s.position[0], X(j) - s.position[2]);
                    if (d < 3.4 && !s.platform) {
                        const w = d < 2.2 ? 1 : 1 - (d - 2.2) / 1.2;
                        Y[j * n + i] += (s.position[1] - 0.3 - Y[j * n + i]) * w;
                    }
                }
}

/** The mesh: position, normal, uv, colour, material. */
function groundMesh({ n, Y, cell, lavaGrid, g, E, F, X }) {
    // Mesh: position, normal, uv, colour, PBR (metal, roughness, emission, kind 1 = ground).
    const v = new Float32Array(n * n * 16),
        idx = new Uint32Array((n - 1) * (n - 1) * 6);
    for (let j = 0; j < n; j++)
        for (let i = 0; i < n; i++) {
            const k = j * n + i,
                hx = (Y[j * n + Math.min(n - 1, i + 1)] - Y[j * n + Math.max(0, i - 1)]) / (2 * cell),
                hz = (Y[Math.min(n - 1, j + 1) * n + i] - Y[Math.max(0, j - 1) * n + i]) / (2 * cell);
            const nn = norm([-hx, 1, -hz]),
                slope = Math.min(1, Math.hypot(hx, hz) * 0.9),
                lava = lavaGrid ? lavaGrid[k] : 0;
            const col = colorAt(g, E[k], F.sea, slope, 0, lava),
                lin = col.map(c => Math.pow(c, 1.6));
            v.set(
                [
                    X(i),
                    Y[k],
                    X(j),
                    ...nn,
                    i / (n - 1),
                    j / (n - 1),
                    ...lin,
                    1,
                    0,
                    0.88 - 0.3 * (g.family === 'arctic'),
                    lava > 0.3 ? 0.9 : 0,
                    1
                ],
                k * 16
            );
        }
    let q = 0;
    for (let j = 0; j < n - 1; j++)
        for (let i = 0; i < n - 1; i++) {
            const a = j * n + i;
            idx.set([a, a + n, a + 1, a + 1, a + n, a + n + 1], q);
            q += 6;
        }

    return { v, idx };
}

/** Surface data of planet `index` (mesh arrays included; the GPU upload is done by the caller). Since 1.81.0 the
 * heavy part, the grids, the stations, the places, the settlements, the mesh and the cells, may come already made
 * by the worker of the zone (`pre`, src/worlds/zone-jobs.js): the result is the same, without the wait. */
export function planetSurface(index, n = GRID, pre = null) {
    // Since 1.96.0 the field is that of the region of the base on the whole planet (src/worlds/globe.js): the same as
    // before over the zone of the base, joined beyond it to the ground of the regions around.
    const g = planetGenomes()[index],
        F = frameField(index, 'base'),
        r = seededRandom(g.terrain.seed ^ 0x5ea);
    const cell = EXTENT / (n - 1),
        X = i => -EXTENT / 2 + i * cell,
        Y = pre?.Y || new Float32Array(n * n),
        E = pre?.E || new Float32Array(n * n),
        lavaGrid = g.terrain.style === 'colate' ? pre?.lava || new Float32Array(n * n) : null;
    buildHeights({ pre, n, F, X, E, Y, lavaGrid });
    const seaY = F.sea >= 0 ? 0 : null;
    const sample = (A, x, z) => {
        const fx = Math.max(0, Math.min(n - 1.001, (x + EXTENT / 2) / cell)),
            fz = Math.max(0, Math.min(n - 1.001, (z + EXTENT / 2) / cell)),
            i = Math.floor(fx),
            j = Math.floor(fz),
            a = fx - i,
            b = fz - j;
        return (
            A[j * n + i] * (1 - a) * (1 - b) +
            A[j * n + i + 1] * a * (1 - b) +
            A[(j + 1) * n + i] * (1 - a) * b +
            A[(j + 1) * n + i + 1] * a * b
        );
    };
    // Beyond the detailed square the ground is the field itself, as in the rings of the horizon.
    const inside = (x, z) => Math.abs(x) <= EXTENT / 2 && Math.abs(z) <= EXTENT / 2;
    // The rare places of the zone (1.74.0, src/worlds/wonders.js) may add a relief to the field outside the square:
    // craters, lava pits, the basins of hot springs, salt flats and dunes (setRelief).
    const relief = { at: null },
        heightAt = (x, z) => {
            if (inside(x, z)) return sample(Y, x, z);
            const y = F.Y(x, z);
            return relief.at ? y + relief.at(x, z, y) : y;
        };
    const lavaAt = lavaGrid ? (x, z) => (inside(x, z) ? sample(lavaGrid, x, z) : F.lava(x, z)) : null;
    // Four stations on flattened pads, or on platforms where the ground is under water.
    // In a row across the lower left of the default view, below the panels and clear of the centre.
    const centre = [14, 28],
        across = [0.825, -0.565],
        stations = pre?.stations || [];
    stationPads({ pre, centre, across, heightAt, seaY, stations, n, X, Y });
    // The edges meet the first ring of the horizon (src/worlds/field.js) on its grid lines.
    if (!pre)
        for (const edge of [k => k, k => (n - 1) * n + k, k => k * n, k => k * n + n - 1])
            stitch(Y, n, cell, RINGS[0], edge);
    const sunAz = r() * Math.PI * 2,
        sunEl = 0.45 + r() * 0.45,
        light = norm([Math.cos(sunAz) * Math.cos(sunEl), Math.sin(sunEl), Math.sin(sunAz) * Math.cos(sunEl)]);
    const density = g.atmosphere.density,
        horizon = density > 0.04 ? g.atmosphere.sky : [0.035, 0.035, 0.04],
        top =
            density > 0.04
                ? mix(
                      [0.004, 0.006, 0.012],
                      g.atmosphere.sky.map(c => c * 0.45),
                      Math.min(1, density * 1.4)
                  )
                : [0.002, 0.002, 0.004];
    const out = {
        // Since 1.96.0 the explorer and the ship reach every point of the region of the base (edge).
        key: 'planet-' + index,
        index,
        edge: reachEdge(regionOf(index, 'base')),
        genome: g,
        n,
        cell,
        heights: Y,
        fieldGrid: E,
        lavaGrid,
        heightAt,
        lavaAt,
        seaY,
        stations,
        mesh: null,
        field: F,
        site: F.site,
        grid: { radius: 2, cells: [] },
        water: g.palette.water,
        light: { direction: light, color: g.star.light },
        fog: { color: horizon, density: 0.0004 + 0.0016 * density },
        sky: { top, horizon, sun: g.star.light, stars: Math.max(0, 1 - density * 3) },
        // Moons sit right of the screen title, from the centre of the view to its right edge.
        moons: Array.from({ length: g.satellites.moons }, (_, k) => ({
            azimuth: 0.1 + k * 0.14 + r() * 0.05,
            elevation: 0.06 + r() * 0.08,
            size: 4 + r() * 6
        })),
        vegetation: ['terrestrial', 'oceanic', 'volcanic'].includes(g.family)
            ? Math.min(1, density * 1.6) * (g.family === 'volcanic' ? 0.25 : 1)
            : 0,
        species: planetSpecies()[index],
        endemics: planetEndemics()[index],
        reliefAt: null,
        setRelief(f) {
            relief.at = f;
            this.reliefAt = f;
        }
    };
    if (pre) {
        Object.assign(out, {
            places: pre.places,
            settlements: pre.settlements,
            clear: clearance(pre.settlements),
            mesh: pre.mesh
        });
        out.grid.cells = pre.cells;
        return out;
    }
    // Points of interest, placed on the final heights (after the station pads).
    out.places = locatePlaces(out, placeList(g));
    // The colony and, on the planets with a rich biosphere, the village of a native people (1.64.0); their
    // streets and pads are graded into the heights before the mesh is built.
    out.settlements = settle(out, out.species.length, { Y, n, cell });
    out.clear = clearance(out.settlements);
    const { v, idx } = groundMesh({ n, Y, cell, lavaGrid, g, E, F, X });
    // Cells for the phenomena (same shape as the old grid): every 2 units inside ±50.
    const cells = out.grid.cells;
    for (let z = -50; z <= 50; z += 2)
        for (let x = -50; x <= 50; x += 2) {
            const y = heightAt(x, z);
            cells.push({ x, z, groundY: y, wet: seaY !== null && y <= seaY + 0.05, veg: 0 });
        }
    out.mesh = { v, i: idx, stride: 16 };
    return out;
}
/** Surface of the wild region `id` of planet `index` (1.96.0, src/worlds/globe.js), where the ship of the explorer
 * flies and lands: the ground of the whole planet on the plane of the region, with the light, sky, fog and moons of
 * the planet, and the sun of the day of the base seen from there (regionDay). It has no stations, no settlements and
 * no places of the base; its sites, rare places, minor places and species come with their own seed (s.seed), and
 * the distances from the base are measured on the sphere (fromBase). */
export function regionSurface(index, id) {
    const g = planetGenomes()[index],
        R = regionOf(index, id);
    if (!R || id === 'base') return planetSurface(index);
    const F = frameField(index, id),
        r = seededRandom(g.terrain.seed ^ 0x5ea),
        base = regionOf(index, 'base');
    r();
    r();
    const seaY = F.sea >= 0 ? 0 : null,
        D = regionDay(index, id),
        light = sunAt(D, 0).dir;
    const relief = { at: null },
        heightAt = (x, z) => {
            const y = F.Y(x, z);
            return relief.at ? y + relief.at(x, z, y) : y;
        };
    const lavaAt = g.terrain.style === 'colate' ? (x, z) => F.lava(x, z) : null;
    const density = g.atmosphere.density,
        horizon = density > 0.04 ? g.atmosphere.sky : [0.035, 0.035, 0.04],
        top =
            density > 0.04
                ? mix(
                      [0.004, 0.006, 0.012],
                      g.atmosphere.sky.map(c => c * 0.45),
                      Math.min(1, density * 1.4)
                  )
                : [0.002, 0.002, 0.004];
    const fromBase = (x, z) => {
        const p = offPlane(R, x, z);
        return (
            Math.acos(Math.max(-1, Math.min(1, p[0] * base.dir[0] + p[1] * base.dir[1] + p[2] * base.dir[2]))) / ANGLE
        );
    };
    const out = {
        key: 'planet-' + index + ':' + id,
        index,
        region: id,
        seed: R.seed,
        edge: reachEdge(R),
        pad: null,
        genome: g,
        n: 0,
        cell: 0,
        heights: null,
        fieldGrid: null,
        lavaGrid: null,
        heightAt,
        lavaAt,
        seaY,
        stations: [],
        mesh: null,
        field: F,
        site: F.site,
        grid: { radius: 2, cells: [] },
        water: g.palette.water,
        light: { direction: light, color: g.star.light },
        dayModel: D,
        fromBase,
        fog: { color: horizon, density: 0.0004 + 0.0016 * density },
        sky: { top, horizon, sun: g.star.light, stars: Math.max(0, 1 - density * 3) },
        moons: Array.from({ length: g.satellites.moons }, (_, k) => ({
            azimuth: 0.1 + k * 0.14 + r() * 0.05,
            elevation: 0.06 + r() * 0.08,
            size: 4 + r() * 6
        })),
        vegetation: ['terrestrial', 'oceanic', 'volcanic'].includes(g.family)
            ? Math.min(1, density * 1.6) * (g.family === 'volcanic' ? 0.25 : 1)
            : 0,
        species: planetSpecies()[index],
        endemics: planetEndemics()[index],
        places: [],
        settlements: [],
        clear: clearance([]),
        reliefAt: null,
        setRelief(f) {
            relief.at = f;
            this.reliefAt = f;
        }
    };
    for (let z = -50; z <= 50; z += 2)
        for (let x = -50; x <= 50; x += 2) {
            const y = heightAt(x, z);
            out.grid.cells.push({ x, z, groundY: y, wet: seaY !== null && y <= seaY + 0.05, veg: 0 });
        }
    return out;
}
/** Instances of the species (src/worlds/species.js) and of the rocks for the surface, deterministic. */
export function surfaceScatter(s) {
    const g = s.genome,
        r = seededRandom((s.seed ?? g.terrain.seed) ^ 0xf10),
        rocks = [],
        near = (x, z) => s.stations.some(st => Math.hypot(st.position[0] - x, st.position[2] - z) < 6);
    for (let k = 0; k < 900 && rocks.length < 260; k++) {
        const x = (r() - 0.5) * 130,
            z = (r() - 0.5) * 130,
            y = s.heightAt(x, z);
        if ((s.seaY !== null && y < s.seaY - 0.2) || near(x, z) || s.clear?.blocked(x, z)) continue;
        const c = g.palette.rock.map(v => v * (0.7 + r() * 0.4));
        rocks.push({ x, y: y - 0.25, z, s: 0.5 + r() * r() * 2.6, r: c[0], g: c[1], b: c[2], h: r() * 6.283 });
    }
    // Streets and buildings of the settlements stay free of plants and grazing animals; flyers and floating
    // colonies stay, and a species never loses all its individuals.
    const species = populate(s, s.species);
    if (s.clear)
        for (const p of species) {
            if (p.species.form === 'volatore' || p.species.form === 'medusa') continue;
            const kept = p.instances.filter(o => !s.clear.blocked(o.x, o.z));
            if (kept.length) p.instances = kept;
        }
    return { rocks, species };
}
