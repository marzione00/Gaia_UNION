/** What the explorer has found on a planet, and the places of the open zone. */
import { METRE } from '../../worlds/explorer.js';
import { onPlane, regionOf as globeRegion } from '../../worlds/globe.js';
import { landerStory, prepareZone, SHIP_NAME } from '../../worlds/lander.js';
import { siteList } from '../../worlds/sites/list.js';
import { planetSurface } from '../../worlds/surface.js';
import { rareList } from '../../worlds/wonders.js';
import { world, worldIndex } from '../core/context.js';
import { state, store } from '../core/state.js';
import { exploreReady } from '../core/units.js';
import { wildRegion } from '../core/where.js';

export function exploreEntries() {
    if (!exploreReady()) return [];
    // The endemic species of the biomes (1.72.0) follow those of the planet; each is sought where it is nearest.
    const s = world.surface,
        pop = world.population || [],
        all = [...s.species, ...(s.endemics || [])];
    return [
        ...all.map((sp, k) => ({
            type: 'species',
            index: k,
            id: sp.id,
            data: sp,
            at:
                world.spotOf?.(k) ||
                (sp.kind === 'animal' ? world.liveCentre(k) || pop[k]?.centre || null : pop[k]?.centre || null)
        })),
        ...s.places.map((p, k) => ({ type: 'place', index: k, id: p.id, data: p, at: p.position })),
        ...(s.settlements || []).map((p, k) => ({ type: 'settlement', index: k, id: p.id, data: p, at: p.position })),
        // Structures, wrecks and ruins of the zone (1.73.0), with their stories.
        ...(s.sites || []).map((x, k) => ({ type: 'site', index: k, id: x.id, data: x, at: [x.x, x.y, x.z] })),
        // Rare natural places of the zone (1.74.0).
        ...(s.rares || []).map((x, k) => ({ type: 'rare', index: k, id: x.id, data: x, at: [x.x, x.y, x.z] })),
        // Minor places (1.78.0): veins, caves, meteorites, beacons, abandoned drills, cairns and skeletons.
        ...(s.finds || []).map((x, k) => ({ type: 'find', index: k, id: x.id, data: x, at: [x.x, x.y, x.z] })),
        // The ship of the explorer (1.75.0), with the physics of its descent and take-off.
        ...(state.lander?.planet === state.selected
            ? [
                  {
                      type: 'ship',
                      index: 0,
                      id: 'nave',
                      data: { name: SHIP_NAME, story: shipStory(state.selected, s.genome.gravity) },
                      at: [state.lander.x, state.lander.pose.y, state.lander.z]
                  }
              ]
            : [])
    ];
}

const shipStories = new Map(),
    shipStory = (i, g) => shipStories.get(i) || shipStories.set(i, landerStory(i, g)).get(i);

/** The record of planet `index` as the open zone sees it: in a wild region of the planet (1.96.0) the sites, rare
 * places and minor places are those of the region (z), and the places and settlements of the base are not there. */
export const exploreRecord = index => {
    const rec = store.data.explore[String(index)] || { s: [], l: [] },
        z = wildRegion();
    if (!z || index !== state.selected) return rec;
    const q = rec.z?.[z] || {};
    return { ...rec, l: [], r: q.r || [], n: q.n || [], f: q.f || [], k: q.k || [] };
};

/** Where the sites, rare places and minor places of the open zone are written: the record of the planet for the zone
 * of the base, the record of the region (z) for a wild region. */
export function zoneStore(index = state.selected) {
    const rec = (store.data.explore[String(index)] ||= { s: [], l: [] }),
        z = wildRegion();
    return z && index === state.selected ? ((rec.z ||= {})[z] ||= {}) : rec;
}

/** Sites of planet i (1.73.0): those of the open surface, or those of the planet, made once and kept. */
const siteCache = new Map();

export const sitesOf = i =>
    world?.surface?.index === i && !world.surface.region && world.surface.sites
        ? world.surface.sites
        : siteCache.get(i) || siteCache.set(i, siteList(planetSurface(i))).get(i);

/** Rare places of planet i (1.74.0), placed clear of its sites; made once and kept, like the sites. */
const rareCache = new Map();

export const raresOf = i =>
    world?.surface?.index === i && !world.surface.region && world.surface.rares
        ? world.surface.rares
        : rareCache.get(i) ||
          rareCache
              .set(
                  i,
                  (() => {
                      const s = planetSurface(i);
                      return rareList(s, siteList(s));
                  })()
              )
              .get(i);

/** Minor places of planet i (1.78.0): they come after the pad, so the whole zone is prepared once and kept. */
const findCache = new Map();

export const findsOf = i =>
    world?.surface?.index === i && !world.surface.region && world.surface.finds
        ? world.surface.finds
        : findCache.get(i) || findCache.set(i, prepareZone(planetSurface(i)).finds).get(i);

/** Distance of a point from the explorer, for the cards of the sites (1.73.0). */
export const distanceTo = at => {
    const A = state.avatar;
    if (!at || !A) return '';
    const d = Math.hypot(at[0] - A.x, at[2] - A.z) / METRE;
    return d < 30
        ? ' · qui'
        : ` · a ${d >= 1000 ? (d / 1000).toFixed(1).replace('.', ',') + ' km' : Math.round(d) + ' m'}`;
};

export const isRegistered = (e, rec) =>
    (e.type === 'species'
        ? rec.s
        : e.type === 'site'
          ? rec.r || []
          : e.type === 'rare'
            ? rec.n || []
            : e.type === 'find'
              ? rec.f || []
              : rec.l
    ).includes(e.id);

/** Totals of the explorer on the planet for the diary: metres walked and driven, best jump, jumps. */
export function explorerTotals(A = state.avatar) {
    if (!A) return null;
    const b = A.base;
    // z (1.76.0): the highest climb with the jetpack, in centimetres.
    const p = {
            w: b.w + Math.round(A.walked),
            d: b.d + Math.round(A.driven),
            j: Math.max(b.j, Math.round(A.best * 100)),
            n: b.n + A.jumps
        },
        z = Math.max(b.z || 0, Math.round((A.packBest || 0) * 100));
    return z ? { ...p, z } : p;
}

export function saveExplorer() {
    const A = state.avatar,
        p = explorerTotals(A);
    if (!p) return;
    A.savedAt = Date.now();
    if (p.w + p.d + p.n === 0) return;
    const rec = (store.data.explore[String(A.planet)] ||= { s: [], l: [] }),
        old = rec.p;
    if (old && old.w === p.w && old.d === p.d && old.j === p.j && old.n === p.n && (old.z || 0) === (p.z || 0)) return;
    rec.p = p;
    store.save();
}

/** Identifier of the model of an exploration entry in the catalogue (1.69.0): the species, or the first
 * building of the colony or of the village; places have none. */
export function entryModel(e) {
    const rec = worldIndex?.planets?.[state.selected];
    if (!rec || !e) return null;
    if (e.type === 'species') return `m${state.selected}-${e.data.id}`;
    if (e.type !== 'settlement') return null;
    return e.data.kind === 'colonia'
        ? rec.t[0]
            ? `m${state.selected}-c-${rec.t[0]}`
            : null
        : rec.v?.t[0]
          ? `m${state.selected}-v-${rec.v.t[0]}`
          : null;
}

/** The base of the landing site: the middle of the four stations. */
// In a wild region of the planet (1.96.0) the base lies far away on the plane of the region, where the compass points.
export const baseOf = () => {
    if (world?.surface?.region)
        return (
            onPlane(globeRegion(state.selected, world.surface.region), globeRegion(state.selected, 'base').dir) || [
                0, 0
            ]
        );
    const st = world.surface?.stations || [];
    return st.length
        ? [st.reduce((a, s) => a + s.position[0], 0) / st.length, st.reduce((a, s) => a + s.position[2], 0) / st.length]
        : [14, 28];
};

export const turnTo = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(b - a));
