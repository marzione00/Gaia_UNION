/** Rare natural places of the zone of a landing site (1.74.0): rock arches, hoodoos, hot springs with rings of
 * microbial mats, travertine terraces, young impact craters, giant gypsum crystals, penitentes, the radial
 * channels that carbon dioxide carves on cold thin-aired worlds, stromatolites, polygons of salt crust,
 * granite monoliths, balancing rocks, petrified forests, lava lakes, blue ice seracs and barchan dunes.
 * Each kind appears only where the physics of the planet allows it and only in the biomes where it forms, at
 * most once per planet; a planet has up to MOST_RARE of them, at least RARE_GAP units apart, RARE_INNER units
 * from the base and clear of the sites (src/worlds/sites.js). Every place has a story for the diary with the
 * numbers of the identity card (src/worlds/planet-physics.js).
 * Craters, lava pits, the basins of the hot springs, the salt flats and the dunes shape the ground itself:
 * reliefOf gives the change of height that the surface (src/worlds/surface.js) and the streamed ground
 * (src/worlds/clipmap.js) add to the field. The models, in two levels of detail, are built in code with the
 * mesh kit (src/craft/kit.js) when the camera comes near (src/scene/world.js). */
import { Kit } from '../craft/kit.js';
import { seededRandom } from '../scene/systems.js';
import { axesOf } from './compass.js';
import { EDGE } from './explorer.js';
import { planetPhysics } from './planet-physics.js';
import { clearingOf } from './sites/model.js';
import { crystalModels } from './wonders/crystal.js';
import { heatModels } from './wonders/heat.js';
import { iceModels } from './wonders/ice.js';
import { CORE_EDGE, MOST_RARE, NAMES, RARE_GAP, RARE_INNER, RARE_KINDS, SYL } from './wonders/kinds.js';
import { rockModels } from './wonders/rock.js';
import { sizes, storyOf } from './wonders/stories.js';

const shuffle = (list, r) => {
    for (let i = list.length - 1; i > 0; i--) {
        const j = Math.floor(r() * (i + 1));
        [list[i], list[j]] = [list[j], list[i]];
    }
    return list;
};

export const word = r => {
    let w = '';
    for (let k = 0; k < 2; k++) w += SYL[Math.floor(r() * SYL.length)];
    return w[0].toUpperCase() + w.slice(1);
};

/** Largest change of height between the point and eight points at distance d around it. */
const riseAt = (s, x, z, y, d) =>
    Math.max(
        ...Array.from({ length: 8 }, (_, k) =>
            Math.abs(s.heightAt(x + Math.cos((k * Math.PI) / 4) * d, z + Math.sin((k * Math.PI) / 4) * d) - y)
        )
    );

/** Rare places of a surface `s` with its sites, in order of placement: { id 'n0'…, kind, x, y, z, h, r, biome,
 * seed, name, story, and the sizes of its model }. */
export function rareList(s, sites = s.sites || []) {
    const F = s.field;
    if (!F?.biomes) return [];
    const g = s.genome,
        p = planetPhysics()[s.index],
        r = seededRandom((s.seed ?? g.terrain.seed) ^ 0x2a7e5),
        sea = s.seaY,
        clear = clearingOf(sites);
    const off = [r() * 30, r() * 30],
        cells = [];
    for (let z = -EDGE + 120 + off[1]; z <= EDGE - 120; z += 30)
        for (let x = -EDGE + 120 + off[0]; x <= EDGE - 120; x += 30)
            if (Math.hypot(x, z) >= RARE_INNER) cells.push({ x, z, b: F.biomeAt(x, z).id });
    const kinds = shuffle(
            Object.keys(RARE_KINDS).filter(k => RARE_KINDS[k].when(p, s)),
            r
        ),
        out = [],
        used = new Set();
    for (const kind of kinds) {
        if (out.length >= MOST_RARE) break;
        const K = RARE_KINDS[kind],
            pool = shuffle(
                cells.filter(c => K.biomes.includes(c.b)),
                r
            );
        for (const c of pool.slice(0, 220)) {
            let x = c.x,
                z = c.z;
            if (
                Math.hypot(x, z) < RARE_INNER + K.r ||
                out.some(o => Math.hypot(o.x - x, o.z - z) < RARE_GAP) ||
                clear(x, z, K.r + 30)
            )
                continue;
            if (
                (K.relief && Math.max(Math.abs(x), Math.abs(z)) - K.r < CORE_EDGE + 10) ||
                Math.abs(x) > EDGE - K.r - 20 ||
                Math.abs(z) > EDGE - K.r - 20
            )
                continue;
            if (K.shore) {
                // The waterline: the point of the cell nearest to the level of the sea, with water within 12 units.
                if (sea === null) continue;
                let best = null;
                for (let a = 0; a < 48; a++) {
                    const q = [x + Math.cos(a * 2.4) * (a % 16), z + Math.sin(a * 2.4) * (a % 16)],
                        y = s.heightAt(q[0], q[1]);
                    if (!best || Math.abs(y - sea - 0.1) < Math.abs(best[2] - sea - 0.1)) best = [q[0], q[1], y];
                }
                if (Math.abs(best[2] - sea - 0.1) > 0.35) continue;
                if (
                    ![0, 1, 2, 3, 4, 5, 6, 7].some(
                        k =>
                            s.heightAt(best[0] + Math.cos(k * 0.785) * 12, best[1] + Math.sin(k * 0.785) * 12) <
                            sea - 0.4
                    )
                )
                    continue;
                [x, z] = best;
            }
            const y = s.heightAt(x, z);
            if (!K.shore && sea !== null && y < sea + 1.5) continue;
            const rise = riseAt(s, x, z, y, K.r * 0.7);
            if (rise > K.rise || (K.slope && rise < K.slope)) continue;
            out.push({ kind, x, z, y, b: c.b });
            break;
        }
    }
    const axes = axesOf(s),
        plants = s.species.filter(sp => sp.kind === 'plant');
    return out.map((o, j) => {
        const rr = seededRandom(((s.seed ?? g.terrain.seed) ^ 0x51de) + j * 7919),
            K = RARE_KINDS[o.kind];
        let name;
        do name = NAMES[o.kind] + ' ' + word(rr);
        while (used.has(name));
        used.add(name);
        const place = {
            id: 'n' + j,
            kind: o.kind,
            x: +o.x.toFixed(2),
            y: 0,
            z: +o.z.toFixed(2),
            h: +(rr() * Math.PI * 2).toFixed(4),
            r: K.r,
            biome: o.b,
            seed: Math.floor(rr() * 1e9),
            name
        };
        place.y = +s.heightAt(place.x, place.z).toFixed(3);
        sizes(place, rr, axes);
        place.story = storyOf(place, p, g, s, axes, plants);
        return place;
    });
}

/** Mesh of rare place `o` of surface `s` at level of detail `level` (0 near, 1 far), in coordinates relative to
 * the place, with the circles (x, z, r, in zone coordinates) that stop the explorer. */
export function rareModel(s, o, level) {
    const k = new Kit({
        hull: [0.6, 0.6, 0.6, 1],
        dark: [0.1, 0.1, 0.1, 1],
        steel: [0.5, 0.5, 0.5, 1],
        trim: [0.6, 0.6, 0.6, 1],
        accent: [1, 0.6, 0.2, 1],
        glass: [0.5, 0.6, 0.7, 1],
        window: [1, 0.8, 0.5, 1]
    });
    // Rock, ice, sand and mats are lit as the ground (kind 0 of material 10: its grain, its tint and its exposure),
    // so they belong to the landscape; water, crystals and lava are lit as smooth surfaces (kind 4).
    const plain = k.paint.bind(k);
    k.kind = 0;
    k.paint = (col, metal = 0.55, rough = 0.5, glow = 0) => {
        plain(col, metal, rough, glow);
        k.pbr[3] = k.kind;
        return k;
    };
    const r = seededRandom(o.seed),
        blocks = [],
        c = Math.cos(o.h),
        sn = Math.sin(o.h),
        y0 = o.y;
    const local = (x, z) => [x * c + z * sn, -x * sn + z * c],
        ground = (x, z) => s.heightAt(o.x + x, o.z + z) - y0;
    const rock = s.genome.palette.rock,
        soil = (x, z) => {
            const F = s.field,
                e = F.E(o.x + x, o.z + z);
            return F.colour(o.x + x, o.z + z, e, 0).slice(0, 3);
        };
    const block = (x, z, rr) => blocks.push([+(o.x + x).toFixed(2), +(o.z + z).toFixed(2), +rr.toFixed(2)]);
    MODELS[o.kind](k, { s, o, r, level, local, ground, rock, soil, block });
    const mesh = k.v.length ? k.mesh() : null;
    return { mesh, blocks };
}

const MODELS = { ...heatModels, ...iceModels, ...rockModels, ...crystalModels };
