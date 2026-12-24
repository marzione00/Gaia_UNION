/** The site and the plan of a village. */
import { dice } from '../../craft/kit.js';
import { nativeSpec } from '../people.js';
import { heading, siteChecks } from './ground.js';
import { EYE, mix, NATIVE_SYL, rgba, VIEW, VILLAGE_ID, villageParams, villageSpec, WALK, word } from './rules.js';
import { villageText } from './text.js';

export const VILLAGE_RADIUS = 24;

/** Ground of a village: dry and gentle within 16 units, near the water if possible, at least 26 units from
 * the stations and 20 from the view target, and far from where the colony grows. */
export function villageSite(s) {
    const sea = s.seaY,
        ground = (x, z) => s.heightAt(x, z),
        away = [VIEW[0][0] - EYE[0], VIEW[0][1] - EYE[1]],
        al = Math.hypot(...away),
        town = [VIEW[0][0] + (away[0] / al) * 50, VIEW[0][1] + (away[1] / al) * 50];
    let best = null,
        top = -Infinity;
    for (let x = -80; x <= 80; x += 4)
        for (let z = -80; z <= 80; z += 4) {
            if (
                Math.hypot(x - town[0], z - town[1]) < 48 ||
                s.stations.some(st => Math.hypot(st.position[0] - x, st.position[2] - z) < 26) ||
                VIEW.some(v => Math.hypot(v[0] - x, v[1] - z) < 20) ||
                s.places.some(p => Math.hypot(p.position[0] - x, p.position[2] - z) < 8)
            )
                continue;
            let dry = 0,
                n = 0,
                lo = Infinity,
                hi = -Infinity,
                water = 99;
            for (let a = 0; a < 12; a++)
                for (const rr of [5, 10, 16]) {
                    const y = ground(x + Math.cos(a * 0.5236) * rr, z + Math.sin(a * 0.5236) * rr);
                    n++;
                    if (sea === null || y > sea + 0.3) dry++;
                    lo = Math.min(lo, y);
                    hi = Math.max(hi, y);
                }
            if (dry < n * 0.85) continue;
            for (let a = 0; a < 16 && sea !== null; a++)
                for (let rr = 18; rr <= 40; rr += 4)
                    if (ground(x + Math.cos(a * 0.3927) * rr, z + Math.sin(a * 0.3927) * rr) < sea - 0.3) {
                        water = Math.min(water, rr);
                        break;
                    }
            const score =
                -(hi - lo) * 0.5 - (n - dry) * 0.5 - (water < 99 ? water * 0.05 : 3) - Math.hypot(x, z) * 0.01;
            if (score > top) {
                top = score;
                best = [x, z, water];
            }
        }
    return best;
}

/** The village: a fire in the middle, huts on rings facing it, granaries and long houses, paths to the huts
 * and to the water, and its people. */
export function villagePlan(s, colony, ops = [], site = villageSite(s)) {
    const g = s.genome,
        d = dice(g.terrain.seed ^ 0x51ae),
        sea = s.seaY,
        placed = [],
        streets = [],
        C = siteChecks(s, placed, streets),
        centre = site;
    if (!centre) return null;
    const P = villageParams(g);
    d.next();
    const types = {},
        spec = t => (types[t] ||= villageSpec(g, P, t));
    const mud = [
        rgba(mix(g.palette.rock, [0.8, 0.7, 0.55], 0.5)),
        rgba(mix(g.palette.rock, [0.6, 0.45, 0.3], 0.4)),
        rgba(mix(g.palette.rock, [0.9, 0.85, 0.75], 0.6))
    ];
    const [cx, cz] = centre,
        put = (t, x, z, h, tint) => {
            const sp = spec(t),
                y = C.level(x, z, sp.radius, null, 2);
            if (y === null || !C.clearOf(x, z, sp.radius)) return false;
            placed.push({ type: t, x, y, z, h, s: 1, radius: sp.radius, height: sp.height, tint });
            ops.push({ pad: [x, z], y, r: sp.radius + 0.1, fall: 1.2 });
            return true;
        };
    put('focolare', cx, cz, 0, [1, 1, 1, 1]);
    const huts = 12 + Math.round(d.next() * 16),
        rings = [7, 12, 17, 22];
    for (const R of rings) {
        const n = Math.floor((2 * Math.PI * R) / 5.2),
            a0 = d.range(0, 1);
        for (let k = 0; k < n && placed.filter(b => b.type !== 'focolare' && b.type !== 'totem').length < huts; k++) {
            const a = a0 + (k * 2 * Math.PI) / n,
                x = cx + Math.cos(a) * R,
                z = cz + Math.sin(a) * R,
                t =
                    R === 7 && k % 3 === 0
                        ? 'totem'
                        : R >= 12 && k % 4 === 0
                          ? 'casalunga'
                          : k % 5 === 2
                            ? 'granaio'
                            : 'capanna';
            put(t, x, z, heading(cx - x, cz - z), t === 'totem' ? [1, 1, 1, 1] : d.pick(mud));
        }
    }
    // Paths from the fire to each door, and to the water when it is near.
    const path = (a, b) => {
        const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1])),
            pts = [];
        for (let k = 0; k <= n; k++) {
            const x = a[0] + ((b[0] - a[0]) * k) / n,
                z = a[1] + ((b[1] - a[1]) * k) / n,
                y = C.ground(x, z);
            if (sea !== null && y < sea + 0.3) break;
            pts.push([x, y + 0.08, z].map(c => Math.round(c * 1000) / 1000));
        }
        return pts.length > 2 ? { points: pts, width: 0.9 } : null;
    };
    const fire = placed[0] ? spec('focolare').radius + 0.4 : 1.5;
    for (const b of placed.filter(b => b.type === 'capanna' || b.type === 'casalunga')) {
        const dx = b.x - cx,
            dz = b.z - cz,
            l = Math.hypot(dx, dz),
            p = path(
                [cx + (dx / l) * fire, cz + (dz / l) * fire],
                [b.x - (dx / l) * (b.radius - 0.1), b.z - (dz / l) * (b.radius - 0.1)]
            );
        if (p) streets.push(p);
    }
    if (centre[2] < 99) {
        let bestA = 0,
            bestY = Infinity;
        for (let a = 0; a < 16; a++) {
            const y = C.ground(cx + Math.cos(a * 0.3927) * centre[2], cz + Math.sin(a * 0.3927) * centre[2]);
            if (y < bestY) {
                bestY = y;
                bestA = a * 0.3927;
            }
        }
        const p = path(
            [cx + Math.cos(bestA) * 3, cz + Math.sin(bestA) * 3],
            [cx + Math.cos(bestA) * (centre[2] + 2), cz + Math.sin(bestA) * (centre[2] + 2)]
        );
        if (p) streets.push(p);
    }
    // The people: walking along the paths, and a few round the fire.
    const body = nativeSpec(d.next, g),
        people = word(d, NATIVE_SYL, 2),
        walkers = [],
        skins = [0, 1, 2].map(k =>
            rgba(mix(g.palette.pigment, g.palette.rock, 0.3 + k * 0.2).map(v => v * (1.1 - k * 0.1)))
        );
    const L = WALK.villaggio,
        legs = streets.filter(p => p.points.length > L + 1),
        dwellers = Math.round((placed.length - 1) * (1.5 + d.next()));
    for (let k = 0; k < dwellers && legs.length; k++) {
        const e = legs[Math.floor(d.next() * legs.length)],
            n = e.points.length - 1,
            c0 = Math.floor(d.next() * (n - L + 1)),
            back = d.next() < 0.5,
            [p, q] = back ? [e.points[c0 + L], e.points[c0]] : [e.points[c0], e.points[c0 + L]];
        walkers.push({
            x: (p[0] + q[0]) / 2,
            y: (p[1] + q[1]) / 2,
            z: (p[2] + q[2]) / 2,
            h: heading(q[0] - p[0], q[2] - p[2]),
            slope: (q[1] - p[1]) / L,
            s: k % 4 === 3 ? 0.62 : 0.92 + d.next() * 0.16,
            figure: 0,
            tint: d.pick(skins)
        });
    }
    const counts = {};
    for (const b of placed) counts[b.type] = (counts[b.type] || 0) + 1;
    const village = {
        id: VILLAGE_ID,
        kind: 'villaggio',
        name: 'Pagus ' + word(d, NATIVE_SYL, 3),
        people,
        body,
        types,
        buildings: placed,
        streets,
        walkers,
        figures: [body],
        counts,
        position: [cx, C.ground(cx, cz), cz],
        water: centre[2] < 99 ? centre[2] : null
    };
    village.traits = villageText(g, village, s.species);
    village.text = village.traits.join(' ');
    return village;
}
