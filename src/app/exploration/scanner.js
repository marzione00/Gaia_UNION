/** The scanner and its impulse. */
import { axesOf, bearingOf, detect, distanceText, pointOf, SCAN_COOLDOWN } from '../../worlds/compass.js';
import { forward as aheadOf, METRE } from '../../worlds/explorer.js';
import { FIND_SCAN } from '../../worlds/finds/list.js';
import { world } from '../core/context.js';
import { say } from '../core/messages.js';
import { state, store } from '../core/state.js';
import { register, selectEntry } from './explorer.js';
import { exploreEntries, exploreRecord, isRegistered, zoneStore } from './record.js';

/** Distance in metres and direction, relative to the heading of the explorer, of the point q. */
export function bearing(A, q) {
    if (!q) return {};
    const dx = q[0] - A.x,
        dz = q[2] - A.z,
        d = Math.hypot(dx, dz),
        [fx, fz] = aheadOf(A.h),
        ahead = (dx * fx + dz * fz) / (d || 1),
        left = (dx * fz - dz * fx) / (d || 1);
    const side = left > 0.38 ? 'a sinistra' : left < -0.38 ? 'a destra' : '',
        front = ahead > 0.38 ? 'davanti' : ahead < -0.38 ? 'dietro' : '';
    return { metres: d / METRE, where: d < 2 ? 'qui' : [front, side].filter(Boolean).join(' ') || 'qui vicino' };
}

/** The scanner (1.68.0): the nearest species, place or settlement within 25 units of the explorer is
 * selected and written in the diary, with its distance and direction. */
export function scan() {
    const A = state.avatar;
    if (!A) return;
    const near = world.nearest([A.x, A.y, A.z], 25);
    if (!near) {
        state.scanTarget = null;
        state.scanInfo = { name: null };
        say('Scanner: nulla entro circa 40 metri.');
        return;
    }
    const list = exploreEntries(),
        k = list.findIndex(e => e.type === near.type && e.index === near.index);
    if (k < 0) return;
    const e = list[k],
        pop = world.population?.[near.index],
        ones = pop ? pop.instances.concat(pop.zone || []) : [],
        closest =
            near.type === 'species' && ones.length
                ? ones.reduce(
                      (b, o) => (Math.hypot(o.x - A.x, o.z - A.z) < Math.hypot(b.x - A.x, b.z - A.z) ? o : b),
                      ones[0]
                  )
                : null;
    const at = closest && e.data.kind !== 'animal' ? [closest.x, closest.y, closest.z] : e.at;
    selectEntry(k, false);
    state.scanTarget = at;
    state.scanInfo = { name: e.data.name, type: e.type, ...bearing(A, at) };
    const fresh = !isRegistered(e, exploreRecord(state.selected));
    register(e);
    if (!fresh) say(`Scanner: ${e.data.name}, già nel diario.`);
}

/** The impulse of the scanner (1.74.0): the sites and rare places within SCAN_RANGE (about 1.3 km) and the minor
 * places within FIND_SCAN (500 m, 1.78.0) are detected, written in the diary of the planet (k) and shown by the
 * compass; a ring spreads from the explorer. One every SCAN_COOLDOWN milliseconds. */
export function impulse() {
    const A = state.avatar,
        s = world.surface;
    if (!A || !s) return;
    const now = Date.now();
    if (now - (state.pulseAt || 0) < SCAN_COOLDOWN) {
        say('Impulso in ricarica.');
        return;
    }
    state.pulseAt = now;
    state.scanPulse = { x: A.x, y: A.y, z: A.z, t: now };
    const wide = detect(
            [
                ...(s.sites || []).map(o => ({ ...o, type: 'site' })),
                ...(s.rares || []).map(o => ({ ...o, type: 'rare' }))
            ],
            A.x,
            A.z
        ),
        small = detect(
            (s.finds || []).map(o => ({ ...o, type: 'find' })),
            A.x,
            A.z,
            FIND_SCAN
        ),
        found = [...wide, ...small];
    const rec = (store.data.explore[String(state.selected)] ||= { s: [], l: [] }),
        zs = zoneStore(),
        k = (zs.k ||= []),
        away = o => Math.hypot(o.x - A.x, o.z - A.z),
        fresh = found.filter(o => !k.includes(o.id)).sort((a, b) => away(a) - away(b));
    if (fresh.length) {
        k.push(...fresh.map(o => o.id));
        rec.at = new Date().toISOString();
        store.save();
    }
    if (!found.length) {
        say('Impulso: nessun sito e nessun luogo raro entro 1,3 km, nessun luogo minore entro 500 m.');
        return;
    }
    const n = wide.filter(o => o.type === 'site').length,
        m = wide.length - n,
        f = small.length,
        axes = axesOf(s),
        first = fresh[0];
    const words = [
        n || m
            ? [n ? (n === 1 ? '1 sito' : n + ' siti') : '', m ? (m === 1 ? '1 luogo raro' : m + ' luoghi rari') : '']
                  .filter(Boolean)
                  .join(' e ') + ' entro 1,3 km'
            : '',
        f ? (f === 1 ? '1 luogo minore' : f + ' luoghi minori') + ' entro 500 m' : ''
    ]
        .filter(Boolean)
        .join(', ');
    say(
        `Impulso: ${words}${fresh.length ? `; ${fresh.length === 1 ? 'uno nuovo' : fresh.length + ' nuovi'}` : ''}; la bussola li indica.${first ? ` Il più vicino dei nuovi: ${first.name}, a ${distanceText(away(first))} verso ${pointOf(bearingOf(axes, first.x - A.x, first.z - A.z))}.` : ''}`
    );
}
