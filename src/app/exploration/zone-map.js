/** The map of the zone: its image, the known places and the landing points. */
import { distanceText } from '../../worlds/compass.js';
import { EDGE, METRE } from '../../worlds/explorer.js';
import { landerPose, landingSpot, SHIP_NAME } from '../../worlds/lander.js';
import { knownPlaces, minutesText, PLACE_WORDS, placeAt, travelTimes } from '../../worlds/travel.js';
import { renderer, world } from '../core/context.js';
import { say } from '../core/messages.js';
import { state } from '../core/state.js';
import { board } from '../lander/lander.js';
import { startAvatar, startExplore } from './explorer.js';
import { baseOf, exploreRecord } from './record.js';

/** Map of the zone of the landing site (1.75.0): the colours of the ground with the light of a low sun from the
 * north-west, grey and darker where the ship cannot land (water, or ground steeper than its legs take: the middle of
 * each of MAP_CELLS × MAP_CELLS cells is tried with the nose to the north and to the east); the base, the pad, the
 * ship, the explorer and the sites and rare places known. It is made a few rows at a frame, once a planet. */
/** Half side of the zone drawn on the map (1.96.0): the zone of the base, or the wider square of a wild region. */
export const zoneEdge = () => (world?.surface?.region ? world.surface.edge : EDGE);

export const zoneMaps = new Map(),
    MAP_PIXELS = 128,
    MAP_CELLS = 40;

export function zoneMapTick() {
    const s = world?.surface;
    if (!state.zoneMap || !s?.heightAt) return;
    let M = zoneMaps.get(s.key);
    if (!M) {
        if (zoneMaps.size > 2) zoneMaps.delete(zoneMaps.keys().next().value);
        M = {
            heights: new Float32Array((MAP_PIXELS + 1) ** 2),
            ok: new Float32Array(MAP_CELLS * MAP_CELLS),
            row: 0,
            cell: 0,
            pixels: null,
            texture: null
        };
        zoneMaps.set(s.key, M);
    }
    if (M.pixels) return M;
    const t0 = performance.now(),
        n = MAP_PIXELS + 1,
        at = k => (k / MAP_PIXELS) * 2 * zoneEdge() - zoneEdge();
    while (performance.now() - t0 < 7 && (M.row < n || M.cell < MAP_CELLS * MAP_CELLS)) {
        if (M.row < n) {
            for (let i = 0; i < n; i++) M.heights[M.row * n + i] = s.heightAt(at(i), at(M.row));
            M.row++;
            continue;
        }
        for (let j = 0; j < 8 && M.cell < MAP_CELLS * MAP_CELLS; j++, M.cell++) {
            const c = q => ((q + 0.5) / MAP_CELLS) * 2 * zoneEdge() - zoneEdge(),
                x = c(M.cell % MAP_CELLS),
                z = c(Math.floor(M.cell / MAP_CELLS));
            M.ok[M.cell] = landerPose(s, x, z, 0).ok || landerPose(s, x, z, Math.PI / 2).ok ? 1 : 0;
        }
    }
    if (M.row < n || M.cell < MAP_CELLS * MAP_CELLS) return M;
    const F = s.field,
        px = new Uint8Array(MAP_PIXELS * MAP_PIXELS * 4),
        step = (2 * zoneEdge()) / MAP_PIXELS,
        water = s.water || [0.2, 0.35, 0.5];
    for (let j = 0; j < MAP_PIXELS; j++)
        for (let i = 0; i < MAP_PIXELS; i++) {
            const h = (a, b) => M.heights[b * n + a],
                y = (h(i, j) + h(i + 1, j) + h(i, j + 1) + h(i + 1, j + 1)) / 4,
                x = at(i + 0.5),
                z = at(j + 0.5);
            const hx = (h(i + 1, j) + h(i + 1, j + 1) - h(i, j) - h(i, j + 1)) / (2 * step),
                hz = (h(i, j + 1) + h(i + 1, j + 1) - h(i, j) - h(i + 1, j)) / (2 * step),
                slope = Math.min(1, Math.hypot(hx, hz) * 0.9);
            const wet = s.seaY !== null && y < s.seaY,
                e = F?.E ? F.E(x, z) : 0,
                c = wet
                    ? water.map(v => v * (0.75 + 0.25 * Math.max(0, 1 - (s.seaY - y) / 12)))
                    : F?.colour
                      ? F.colour(x, z, e, slope, F.lava ? F.lava(x, z) : 0)
                      : [0.5, 0.5, 0.5];
            // The cells where the ship can land, read between their middles; elsewhere the colour fades to grey.
            const u = Math.max(0, Math.min(MAP_CELLS - 1.001, ((i + 0.5) / MAP_PIXELS) * MAP_CELLS - 0.5)),
                v = Math.max(0, Math.min(MAP_CELLS - 1.001, ((j + 0.5) / MAP_PIXELS) * MAP_CELLS - 0.5)),
                i0 = Math.floor(u),
                j0 = Math.floor(v),
                fu = u - i0,
                fv = v - j0;
            const r = (a, b) => M.ok[b * MAP_CELLS + a],
                good =
                    (r(i0, j0) * (1 - fu) + r(i0 + 1, j0) * fu) * (1 - fv) +
                    (r(i0, j0 + 1) * (1 - fu) + r(i0 + 1, j0 + 1) * fu) * fv;
            const shade = wet ? 1 : Math.max(0.45, Math.min(1.35, 1 + (hx - hz) * 1.4)),
                bad = wet ? 0 : Math.max(0, Math.min(1, 1.25 - good * 1.5)),
                grey = (c[0] + c[1] + c[2]) / 3;
            for (let q = 0; q < 3; q++)
                px[(j * MAP_PIXELS + i) * 4 + q] = Math.max(
                    0,
                    Math.min(255, Math.round((c[q] + (grey - c[q]) * 0.75 * bad) * shade * (1 - 0.45 * bad) * 255))
                );
            px[(j * MAP_PIXELS + i) * 4 + 3] = 255;
        }
    M.pixels = px;
    M.texture = renderer.uploadPixels ? renderer.uploadPixels(MAP_PIXELS, MAP_PIXELS, px) : null;
    return M;
}

export function openZoneMap() {
    state.zoneMap = { pick: null, spot: null, dest: null, note: '', page: 0 };
}

/** The places known on the open surface, for the map and the quick travel (1.76.0, src/worlds/travel.js). */
export const placesKnown = () => {
    const s = world.surface,
        L = state.lander;
    if (!s) return [];
    const known = knownPlaces(
        s,
        exploreRecord(state.selected),
        L?.planet === state.selected && L.phase === 'parked'
            ? { name: SHIP_NAME, x: L.pose.end[0], z: L.pose.end[2] }
            : null
    ).filter(p => !s.region || p.id !== 'base');
    // The places of the teaching modules (1.91.0): on the map and in its list even before they are discovered.
    for (const g of state.moduleSignals || []) {
        const p = known.find(q => q.id === (g.type === 'base' ? 'base' : g.id));
        if (p) {
            p.modulo = g;
            continue;
        }
        const o =
            g.type === 'site'
                ? s.sites[g.index]
                : g.type === 'rare'
                  ? s.rares[g.index]
                  : g.type === 'find'
                    ? s.finds[g.index]
                    : s.settlements?.[g.index];
        known.push({
            id: g.id,
            name: g.name,
            kind:
                g.type === 'site'
                    ? 'sito'
                    : g.type === 'rare'
                      ? 'raro'
                      : g.type === 'find'
                        ? 'minore'
                        : o?.kind || 'luogo',
            state: o?.state,
            x: g.x,
            z: g.z,
            gap:
                g.type === 'site'
                    ? 22
                    : g.type === 'rare'
                      ? Math.min(40, (o?.r || 20) * 0.6)
                      : g.type === 'find'
                        ? (o?.r || 2) + 2
                        : 6,
            modulo: g
        });
    }
    return known;
};

/** Where the times of the map are counted from: the explorer, or the base from the stations. */
export const travelFrom = () =>
    state.explore && state.avatar && !state.avatar.aboard ? [state.avatar.x, state.avatar.z] : baseOf();

/** A point tapped on the map. Near a known place it chooses that place (1.76.0), with the times of the way there
 * and a quick travel; anywhere it looks for the nearest point within 189 units (300 m) where the ship can land,
 * with the nose towards the direction of the flight. */
export function zoneTap(x, y) {
    const Z = state.zoneMap,
        s = world.surface,
        L = state.lander;
    if (!Z?.rect || !s?.heightAt) return;
    const [mx, my, size] = Z.rect;
    if (x < mx || y < my || x > mx + size || y > my + size) return;
    const toS = (px, pz) => [
            mx + ((px + zoneEdge()) / (2 * zoneEdge())) * size,
            my + ((pz + zoneEdge()) / (2 * zoneEdge())) * size
        ],
        dest = placeAt(placesKnown(), toS, x, y, 16);
    if (dest) {
        chooseDest(dest);
        return;
    }
    Z.dest = null;
    const px = ((x - mx) / size) * 2 * zoneEdge() - zoneEdge(),
        pz = ((y - my) / size) * 2 * zoneEdge() - zoneEdge();
    Z.pick = [px, pz];
    Z.spot = shipSpot(px, pz);
    Z.note = Z.spot?.note || Z.why;
}

/** The point where the ship would land near (x, z), with a note; null with the reason in S.zoneMap.why. */
function shipSpot(x, z) {
    const s = world.surface,
        L = state.lander,
        Z = state.zoneMap,
        from = L ? [L.x, L.z] : baseOf();
    if (Math.hypot(x - from[0], z - from[1]) < 40) {
        Z.why = 'La nave è già qui: scegli un punto più lontano.';
        return null;
    }
    const P = landingSpot(s, x, z, Math.atan2(x - from[0], z - from[1]), 189);
    if (!P) {
        Z.why = 'Nessun punto adatto entro 300 m: acqua, pendii troppo ripidi o costruzioni. Scegli un altro punto.';
        return null;
    }
    const b = s.field?.biomeAt?.(P.x, P.z)?.name,
        d = distanceText(Math.hypot(P.x - from[0], P.z - from[1]));
    P.note = `Punto adatto a ${d} dalla nave${b ? ', ' + b.toLowerCase() : ''}: le gambe compensano fino a ${(Math.max(...P.drop) / METRE).toFixed(1).replace('.', ',')} m di dislivello.`;
    return P;
}

/** PIAZZOLA: the ship lands at the middle of the pad of the base. */
export function padPick() {
    const Z = state.zoneMap,
        pad = world.surface?.pad;
    if (!Z || !pad) return;
    Z.dest = null;
    Z.pick = [pad.x, pad.z];
    Z.spot = shipSpot(pad.x, pad.z);
    Z.note = Z.spot?.note || Z.why;
}

/** A known place chosen on the map or in its list: the times of the way there, a quick travel and, when the ship
 * can land near it, a flight. */
export function chooseDest(p) {
    const Z = state.zoneMap;
    if (!Z) return;
    const from = travelFrom(),
        d = Math.hypot(p.x - from[0], p.z - from[1]),
        t = travelTimes(d);
    Z.dest = p;
    Z.pick = [p.x, p.z];
    Z.spot = p.kind === 'nave' ? null : shipSpot(p.x, p.z);
    Z.note =
        d < 30
            ? `${p.name}, ${PLACE_WORDS[p.kind]}: sei già qui.`
            : `${p.name}, ${PLACE_WORDS[p.kind]}, a ${distanceText(d)}: a piedi ${minutesText(t.walk)}, di corsa ${minutesText(t.run)}, in rover ${minutesText(t.rover)}.`;
}

/** ATTERRA QUI: the explorer boards the ship, which flies to the point chosen; from the stations the exploration begins. */
export function landHere() {
    const Z = state.zoneMap,
        L = state.lander;
    if (!Z?.spot || !L) return;
    if (L.phase !== 'parked') {
        Z.note = 'La nave sta ancora atterrando: aspetta che sia a terra.';
        return;
    }
    const env = world.explorerEnv?.();
    if (!env) return;
    if (!state.explore) startExplore();
    if (!state.avatar || state.avatar.planet !== state.selected) startAvatar(env);
    if (board('hop', Z.spot)) {
        state.zoneMap = null;
        say(
            `Rotta verso il punto scelto: decollo, volo di ${distanceText(Math.hypot(Z.spot.x - L.x, Z.spot.z - L.z))} e discesa.`
        );
    }
}
