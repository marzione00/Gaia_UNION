/** The regions seen from the ship and its scanner. */
import { axesOf, bearingOf, detect, distanceText, pointOf, SCAN_COOLDOWN } from '../../worlds/compass.js';
import { METRE } from '../../worlds/explorer.js';
import { FIND_SCAN } from '../../worlds/finds/list.js';
import { currentShip } from '../../worlds/lander.js';
import { markRegion, scanReach } from '../../worlds/regioni.js';
import { world } from '../core/context.js';
import { say } from '../core/messages.js';
import { state, store } from '../core/state.js';
import { exploreRecord, zoneStore } from '../exploration/record.js';

/** The regions of the planet from the ship (1.97.0, src/worlds/regioni.js). Region `id` of the open planet is noted as
 * flown over (o) or as the place of a landing (u) in the record of the planet; true when it is new. The base counts
 * as flown over from the start. */
export function noteRegion(id, key = 'o') {
    if (!id || (key === 'o' && id === 'base')) return false;
    const rec = (store.data.explore[String(state.selected)] ||= { s: [], l: [] });
    if (!markRegion(rec, key, id)) return false;
    rec.at = new Date().toISOString();
    store.save();
    return true;
}

/** SCANNER of the ship: the sites and rare places of the region below it out to the horizon of the planet, which
 * depends on the height of the ship (scanReach, from 500 m to 3 km), and the minor places within FIND_SCAN of the
 * point below it. They go in the diary of the region as detected (k), their columns take their colours and a ring
 * spreads on the ground; one every SCAN_COOLDOWN milliseconds, as the impulse of the explorer. */
export function flightScan() {
    const FL = state.flight,
        s = world.surface;
    if (!FL || !s?.heightAt || FL.travel) return;
    const now = Date.now();
    if (now - (state.pulseAt || 0) < SCAN_COOLDOWN) {
        say('Scanner di bordo in ricarica.');
        return;
    }
    const F = FL.F,
        ground = Math.max(s.heightAt(F.x, F.z), s.seaY ?? -99),
        over = Math.max(0, F.y - ground) / METRE,
        reach = scanReach(over, currentShip().handling.scan) * METRE;
    state.pulseAt = now;
    state.scanPulse = { x: F.x, y: ground, z: F.z, t: now, r: reach };
    const wide = detect(
            [
                ...(s.sites || []).map(o => ({ ...o, type: 'site' })),
                ...(s.rares || []).map(o => ({ ...o, type: 'rare' }))
            ],
            F.x,
            F.z,
            reach
        ),
        small = detect(
            (s.finds || []).map(o => ({ ...o, type: 'find' })),
            F.x,
            F.z,
            FIND_SCAN
        ),
        found = [...wide, ...small];
    const rec = (store.data.explore[String(state.selected)] ||= { s: [], l: [] }),
        k = (zoneStore().k ||= []),
        away = o => Math.hypot(o.x - F.x, o.z - F.z),
        fresh = found.filter(o => !k.includes(o.id)).sort((a, b) => away(a) - away(b));
    if (fresh.length) {
        k.push(...fresh.map(o => o.id));
        rec.at = new Date().toISOString();
        store.save();
    }
    const head = `Scanner di bordo fino all’orizzonte, a ${distanceText(reach)} dalla quota di ${Math.round(over).toLocaleString('it-IT')} m`;
    if (!found.length) {
        say(`${head}: nessun sito e nessun luogo raro in vista.`);
        return;
    }
    const n = wide.filter(o => o.type === 'site').length,
        m = wide.length - n,
        f = small.length,
        first = fresh[0],
        axes = axesOf(s);
    const words = [
        n ? (n === 1 ? '1 sito' : n + ' siti') : '',
        m ? (m === 1 ? '1 luogo raro' : m + ' luoghi rari') : '',
        f ? (f === 1 ? '1 luogo minore' : f + ' luoghi minori') + ' sotto la nave' : ''
    ]
        .filter(Boolean)
        .join(', ');
    say(
        `${head}: ${words}${fresh.length ? `; ${fresh.length === 1 ? 'uno nuovo' : fresh.length + ' nuovi'}` : ''}.${first ? ` Il più vicino dei nuovi: ${first.name}, a ${distanceText(away(first))} verso ${pointOf(bearingOf(axes, first.x - F.x, first.z - F.z))}.` : ''}`
    );
}

/** Columns of light over the sites and rare places of the region in flight, drawn by the World (drawBeacons): tall
 * and in the colour of the place when it is in the diary, lower and pale when it is still to be found. Height in
 * scene units. */
export const BEACON = Object.freeze({ known: 380, hidden: 220 }),
    LABEL_FAR = 4000 * METRE;

export const knownHere = () => {
    const r = exploreRecord(state.selected);
    return new Set([...(r.k || []), ...(r.r || []), ...(r.n || [])]);
};

export function flightBeacons() {
    const s = world.surface;
    if (!state.flight || !s?.sites) {
        state.flightBeacons = null;
        return;
    }
    const known = knownHere(),
        key = s.key + ':' + [...known].sort().join(',');
    if (state.flightBeacons?.key === key) return;
    const pack = list => {
        const a = new Float32Array(Math.max(1, list.length) * 8);
        list.forEach((o, i) =>
            a.set([o.x, o.y, o.z, known.has(o.id) ? BEACON.known : BEACON.hidden, 0, 1, 0, 0], i * 8)
        );
        return { data: a, count: list.length };
    };
    const all = [...s.sites, ...(s.rares || [])];
    state.flightBeacons = {
        key,
        site: pack(s.sites.filter(o => known.has(o.id))),
        rare: pack((s.rares || []).filter(o => known.has(o.id))),
        hidden: pack(all.filter(o => !known.has(o.id)))
    };
}
