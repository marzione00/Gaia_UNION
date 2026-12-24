/** Jobs of the worker of the zone (1.81.0, src/worlds/zone-worker.js): the surface of a planet with its zone, the
 * grids of the ground built at the landing, the meshes of its species, buildings and inhabitants, and the models
 * of its sites, rare places and minor places. They are pure functions of the planet, so the worker and the main
 * thread make the same results; the worker keeps the last surfaces it made, for the models that follow. */
import { planetSurface, regionSurface, surfaceScatter } from './surface.js';
import { prepareZone } from './lander.js';
import { GroundClipmap } from './clipmap.js';
import { siteModel } from './sites/model.js';
import { rareModel } from './wonders.js';
import { findModel } from './finds/models.js';
import { bodyMesh } from './bodyplan.js';
import { archMesh } from './architecture.js';
import { worksMesh, roverMesh } from './architecture/works.js';
import { archPalette, typologyOf } from './architecture/spec.js';
import { buildingMesh } from './buildings.js';
import { colonistMesh, nativeMesh } from './people.js';

const surfaces = new Map(),
    KEEP = 2;
/** The prepared surface of planet `index`, made once and kept for the next jobs. */
export function preparedSurface(index) {
    let s = surfaces.get(index);
    if (!s) {
        s = prepareZone(planetSurface(index));
        surfaces.set(index, s);
        if (surfaces.size > KEEP) surfaces.delete(surfaces.keys().next().value);
    }
    return s;
}
/** The prepared surface of the wild region `id` of planet `index` (1.96.0, src/worlds/globe.js), or of the base. */
export function preparedRegion(index, id) {
    if (!id || id === 'base') return preparedSurface(index);
    const key = index + ':' + id;
    let s = surfaces.get(key);
    if (!s) {
        s = prepareZone(regionSurface(index, id));
        surfaces.set(key, s);
        if (surfaces.size > KEEP + 2) surfaces.delete(surfaces.keys().next().value);
    }
    return s;
}
/** A region of the whole planet for the flight of the ship (1.96.0): its sites, rare places and minor places, and
 * every grid of its ground built round the point `focus` of its plane, from the level `finest` out. */
export function regionData({ index, id, focus, finest = 0 }) {
    const s = preparedRegion(index, id),
        g = new GroundClipmap(s);
    g.finest = finest;
    g.update(focus[0], focus[1]);
    return { zone: { sites: s.sites, rares: s.rares, pad: s.pad, finds: s.finds }, ground: g.state() };
}
/** Meshes of the landing on surface `s` (src/scene/world.js, activatePlanet), by the name the World gives them: the
 * two levels of detail of every species of the planet and of the biomes, of every type of building and of every
 * figure of inhabitant of each settlement (the groups drawn with instances), then the lamps and pipelines of the
 * colony and the rover of the explorer. */
export function landingMeshes(s) {
    const out = [],
        species = [...surfaceScatter(s).species.map(p => p.species), ...(s.endemics || [])];
    species.forEach((sp, k) => {
        for (const l of [0, 1]) out.push([`life-mesh-${k}-${l}`, bodyMesh(sp.plan, l)]);
    });
    (s.settlements || []).forEach((t, a) => {
        Object.values(t.types).forEach((spec, b) => {
            for (const l of [0, 1])
                out.push([
                    `town-${a}-${b}-mesh-${l}`,
                    t.kind === 'colonia' ? archMesh(spec, l) : buildingMesh(spec, l)
                ]);
        });
        t.figures.forEach((f, b) => {
            for (const l of [0, 1])
                out.push([`folk-${a}-${b}-mesh-${l}`, t.kind === 'colonia' ? colonistMesh(f, l) : nativeMesh(f, l)]);
        });
    });
    const colony = (s.settlements || []).find(t => t.kind === 'colonia'),
        typ = colony?.typology || typologyOf(s.genome, s.species.length);
    if (colony) out.push(['planet-works', worksMesh(colony)]);
    out.push(['planet-rover', roverMesh(archPalette(s.genome, typ), typ, 0)]);
    return out;
}
/** The surface of planet `index` as data for planetSurface(index, GRID, pre) and adoptZone: the grids (copied, the
 * worker still needs them), the stations, places, settlements and cells, the mesh (its buffers can be moved), and
 * the sites, rare places, pad and minor places; then the grids of the ground the World builds first, centred on
 * the view of the stations (the first `eager` levels), and the meshes of the landing. */
export function surfaceData(index, eager = 0) {
    const s = preparedSurface(index),
        copy = a => a && new Float32Array(a),
        data = {
            pre: {
                Y: copy(s.heights),
                E: copy(s.fieldGrid),
                lava: copy(s.lavaGrid),
                stations: s.stations,
                places: s.places,
                settlements: s.settlements,
                cells: s.grid.cells,
                mesh: { v: new Float32Array(s.mesh.v), i: new Uint32Array(s.mesh.i), stride: s.mesh.stride }
            },
            zone: { sites: s.sites, rares: s.rares, pad: s.pad, finds: s.finds }
        };
    if (eager) {
        const g = new GroundClipmap(s);
        g.update(2, 2, eager);
        data.ground = g.state();
    }
    data.meshes = landingMeshes(s);
    return data;
}
/** The model of one feature of the zone of planet `index`: `type` site, rare or find, `j` its place in its list,
 * `level` 0 near or 1 far. */
export function featureModel({ index, type, j, level, region = null }) {
    const s = preparedRegion(index, region),
        list = type === 'site' ? s.sites : type === 'rare' ? s.rares : s.finds,
        o = list[j];
    if (!o) throw Error(`Elemento della zona sconosciuto: ${type} ${j} del pianeta ${index}`);
    return (type === 'site' ? siteModel : type === 'rare' ? rareModel : findModel)(s, o, level);
}
/** One job: { kind: 'surface', index, eager } or { kind: 'model', index, type, j, level }. */
export function runJob(job) {
    return job.kind === 'surface'
        ? surfaceData(job.index, job.eager)
        : job.kind === 'region'
          ? regionData(job)
          : featureModel(job);
}
/** The buffers of a result that can be moved to the main thread instead of copied. */
export function movable(result) {
    const meshes = result?.pre ? [result.pre.mesh, ...(result.meshes || []).map(([, m]) => m)] : [result?.mesh],
        out = [];
    for (const m of meshes) if (m) out.push(m.v.buffer, m.i.buffer);
    if (result?.ground) out.push(...GroundClipmap.buffers(result.ground));
    return [...new Set(out)];
}
