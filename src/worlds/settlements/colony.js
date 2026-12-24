/** The plan of a colony: hub, sectors, services, streets and people. */
import { dice, TAU } from '../../craft/kit.js';
import { COLONIST_FIGURES, colonistSpec, GEAR } from '../people.js';
import { heading, siteChecks } from './ground.js';
import { COLONY_ID, colonyParams, colonySpec, colonyTarget, EDGE, EYE, rgba, SYL, VIEW, WALK, word } from './rules.js';
import { colonyText } from './text.js';

/** Central building, zones and services of the three kinds of colony (1.66.0). The colony grows from a hub
 * along spokes and rings of streets; each sector between two spokes has one function, and the sides of the
 * streets near the hub take the homes of the core. Caps limit the buildings that a colony needs only once or
 * twice. */
export const HUB = Object.freeze({ sigillato: 'hub', simbiotico: 'cuore', adattato: 'centrale' });

export const ZONES = Object.freeze({
    sigillato: {
        nucleo: ['modulo', 'modulo', 'schermato', 'cupola'],
        abitativo: ['modulo', 'schermato', 'cupola', 'pila'],
        agricolo: ['serra', 'serra', 'cupola'],
        industriale: ['estrattore', 'reattore', 'radiatori', 'modulo'],
        scientifico: ['antenna', 'cupola', 'modulo']
    },
    simbiotico: {
        nucleo: ['baccello', 'gemelli', 'torreviva'],
        abitativo: ['baccello', 'baccello', 'gemelli', 'torreviva'],
        agricolo: ['membrana', 'membrana', 'bioreattore'],
        industriale: ['bioreattore', 'membrana', 'baccello'],
        scientifico: ['regolatore', 'ramo', 'baccello']
    },
    adattato: {
        nucleo: ['piloni', 'terrazza'],
        abitativo: ['piloni', 'piloni', 'terrazza'],
        agricolo: ['capannone', 'capannone', 'sfere'],
        industriale: ['processore', 'sfere', 'container', 'hangar'],
        scientifico: ['antenna', 'piloni', 'sfere']
    }
});

const CAPS = {
    reattore: 1,
    estrattore: 2,
    processore: 2,
    hangar: 2,
    container: 3,
    torreviva: 4,
    antenna: 2,
    regolatore: 4,
    ramo: 3,
    pila: 4
};

const SECTORS = {
    5: ['abitativo', 'agricolo', 'abitativo', 'industriale', 'scientifico'],
    6: ['abitativo', 'agricolo', 'abitativo', 'industriale', 'abitativo', 'scientifico'],
    7: ['abitativo', 'agricolo', 'abitativo', 'industriale', 'abitativo', 'agricolo', 'scientifico']
};

const SERVICES = {
    sigillato: [
        ['piattaforma', 2],
        ['solare', 3],
        ['radiatori', 1],
        ['antenna', 1]
    ],
    simbiotico: [
        ['foglia', 2],
        ['regolatore', 2],
        ['ramo', 1]
    ],
    adattato: [
        ['piattaforma', 1],
        ['energia', 2],
        ['antenna', 1]
    ]
};

/** Colours of the roles of the colonists and of the buildings of the zones; white parts of the models take them. */
export const ROLE_COLORS = Object.freeze([
    [0.86, 0.46, 0.16],
    [0.27, 0.42, 0.66],
    [0.86, 0.72, 0.22],
    [0.9, 0.9, 0.88],
    [0.68, 0.22, 0.16],
    [0.3, 0.56, 0.36]
]);

const ROLES = ROLE_COLORS;

/** The colony: a hub at the centre, streets along spokes and rings grown over the flat dry ground, buildings
 * along the streets by zone, services at the edge, inhabitants walking along the streets. */
export function colonyPlan(s, ops = [], reserve = null) {
    const g = s.genome,
        d = dice(g.terrain.seed ^ 0xc0105),
        P = colonyParams(g, s.species?.length ?? 0),
        typ = P.typology,
        sea = s.seaY;
    const target = colonyTarget(g, d.next()),
        name = d.pick(['Portus', 'Nova', 'Colonia', 'Statio', 'Vicus', 'Appulsus']) + ' ' + word(d, SYL, d.int(2, 3));
    const C0 = siteChecks(s, [], [], reserve),
        stilts = g.family === 'oceanic' && sea !== null;
    const wetAt = (x, z) => sea !== null && C0.ground(x, z) < sea + 0.3;
    const smooth = (x, z) =>
        (C0.ground(x, z) * 2 + C0.ground(x + 2, z) + C0.ground(x - 2, z) + C0.ground(x, z + 2) + C0.ground(x, z - 2)) /
        6;
    // Centres: beyond the view target, away from the default camera, where the ground is flat and dry. The
    // best six, at least 20 units apart, are tried in turn until one carries most of the colony.
    const away = [VIEW[0][0] - EYE[0], VIEW[0][1] - EYE[1]],
        al = Math.hypot(...away),
        base = Math.atan2(away[1] / al, away[0] / al),
        found = [];
    for (const dist of [34, 42, 50, 58, 66, 76])
        for (const da of [0, 0.3, -0.3, 0.6, -0.6, 0.9, -0.9, 1.25, -1.25, 1.6, -1.6, 2, -2, 2.5, -2.5, 3.1]) {
            const x = VIEW[0][0] + Math.cos(base + da) * dist,
                z = VIEW[0][1] + Math.sin(base + da) * dist;
            if (
                Math.abs(x) > EDGE - 20 ||
                Math.abs(z) > EDGE - 20 ||
                !C0.clearOf(x, z, 8) ||
                C0.level(x, z, 8, null, 3) === null
            )
                continue;
            let dry = 0,
                n = 0,
                lo = Infinity,
                hi = -Infinity;
            for (let a = 0; a < 12; a++)
                for (const rr of [6, 12, 18, 26]) {
                    const y = C0.ground(x + Math.cos(a * 0.5236) * rr, z + Math.sin(a * 0.5236) * rr);
                    n++;
                    if (sea === null || y > sea + 0.3) dry++;
                    lo = Math.min(lo, y);
                    hi = Math.max(hi, y);
                }
            found.push({ x, z, score: (dry / n) * 10 - (hi - lo) * 0.25 - Math.abs(da) * 0.8 - dist * 0.02 });
        }
    found.sort((p, q) => q.score - p.score);
    const centres = [];
    for (const c of found)
        if (centres.length < 6 && centres.every(o => Math.hypot(o[0] - c.x, o[1] - c.z) >= 20))
            centres.push([c.x, c.z]);
    if (!centres.length) centres.push([VIEW[0][0] + Math.cos(base) * 40, VIEW[0][1] + Math.sin(base) * 40]);
    // On rugged planets (canyons, steep relief) a second round accepts steeper streets and deeper cuts, as in
    // the hill towns of the Earth. A plan with its hub beats one without.
    // The spec of a type does not depend on the attempt, so every attempt shares it.
    const specs = new Map();
    const better = (t, o) => !o || t.placed.length + (t.hub ? 15 : 0) > o.placed.length + (o.hub ? 15 : 0);
    let plan = null;
    for (const steep of [false, true]) {
        for (const [k, c] of centres.entries()) {
            const t = layout(c, k, steep);
            if (better(t, plan)) plan = t;
            if (plan.hub && plan.placed.length >= target * 0.8) break;
        }
        if (plan.hub && plan.placed.length >= target * 0.5) break;
    }
    ops.push(...plan.ops);
    const { placed, streets, edges, types, centre } = plan,
        dd = plan.d,
        C = siteChecks(s, placed, streets, reserve);
    function layout(centre, attempt, steep) {
        const d = dice((g.terrain.seed ^ 0xc0105) + 101 * (attempt + 1) + (steep ? 7 : 0)),
            CUT = steep ? 6 : 3.5,
            placed = [],
            streets = [],
            ops = [],
            C = siteChecks(s, placed, streets, reserve),
            W = 2.4,
            RISE = steep ? 0.4 : 0.28;
        const types = {},
            spec = t => (types[t] ||= specs.get(t) || specs.set(t, colonySpec(g, P, t)).get(t)),
            SQUARE = spec(HUB[typ]).radius + 0.5;
        // Polar lattice: S spokes from the hub, rings R1 + (i − 1) B apart; on the second and the fourth ring every
        // arc is split in two, so the blocks stay about as long as they are deep.
        const S = d.int(5, 7),
            T0 = d.range(0, TAU),
            R1 = SQUARE + d.range(8, 10),
            B = d.range(14, 17),
            RINGS = 6,
            per = i => S * (i >= 4 ? 4 : i >= 2 ? 2 : 1);
        const moved = new Map(),
            ideal = (i, j, da = 0, dr = 0) => {
                if (!i) return centre;
                const a = T0 + ((j + da) * TAU) / per(i),
                    r = R1 + (i - 1 + dr) * B;
                return [centre[0] + Math.cos(a) * r, centre[1] + Math.sin(a) * r];
            },
            node = (i, j) => moved.get(i + ',' + j) || ideal(i, j);
        const around = (i, j) => {
            if (!i) return Array.from({ length: S }, (_, q) => [1, q]);
            const out = [
                [i, (j + 1) % per(i)],
                [i, (j + per(i) - 1) % per(i)]
            ];
            if (i < RINGS) out.push([i + 1, (j * per(i + 1)) / per(i)]);
            const f = per(i) / (i > 1 ? per(i - 1) : S);
            if (i === 1) out.push([0, 0]);
            else if (j % f === 0) out.push([i - 1, j / f]);
            return out;
        };
        // A street runs straight between two crossings with a linear profile of at most 28 % slope: the ground
        // is cut or filled by at most 3.5 units, and over shallow sea a boardwalk on piles carries it.
        // The profile is flat for `fa` units from the start and `fb` from the end, so the streets meeting at a
        // crossing, or at the hub, share its level.
        const profile = (len, ya, yb, fa, fb) => t =>
            t <= fa ? ya : t >= len - fb ? yb : ya + ((yb - ya) * (t - fa)) / (len - fa - fb);
        const streetOf = (a, b, ya, yb, width = W, fa = W / 2 + 0.6, fb = W / 2 + 0.6) => {
            const len = Math.hypot(b[0] - a[0], b[1] - a[1]),
                n = Math.ceil(len),
                pts = [],
                dry = [],
                prof = profile(len, ya, yb, fa, fb);
            if (len - fa - fb < 2 || Math.abs(yb - ya) > RISE * (len - fa - fb)) return null;
            for (let k = 0; k <= n; k++) {
                const x = a[0] + ((b[0] - a[0]) * k) / n,
                    z = a[1] + ((b[1] - a[1]) * k) / n,
                    raw = C.ground(x, z),
                    wet = sea !== null && raw < sea + 0.3;
                if (Math.abs(x) > EDGE || Math.abs(z) > EDGE || !C.free(x, z, width / 2 + 1)) return null;
                if (
                    s.stations.some(st => Math.hypot(st.position[0] - x, st.position[2] - z) < 5) ||
                    s.places.some(p => Math.hypot(p.position[0] - x, p.position[2] - z) < 3.5)
                )
                    return null;
                if (placed.some(o => o.type !== HUB[typ] && Math.hypot(o.x - x, o.z - z) < o.radius + width / 2 + 0.3))
                    return null;
                if (wet && !(stilts && raw > sea - 3.5)) return null;
                const y = wet ? sea + 0.9 : Math.max(prof((len * k) / n), sea === null ? -1e9 : sea + 0.35);
                if (!wet && Math.abs(raw - y) > CUT) return null;
                // From the ground to a boardwalk the step must stay gentle too.
                if (k && Math.abs(y - pts[k - 1][1]) > (RISE * len) / n + 0.01) return null;
                pts.push([x, y, z]);
                dry.push(!wet);
            }
            return {
                points: pts.map(p => [p[0], p[1] + 0.08, p[2]].map(c => Math.round(c * 1000) / 1000)),
                width,
                dry,
                ground: pts.map(p => p[1]),
                prof
            };
        };
        const levelOf = new Map([['0,0', smooth(...centre)]]),
            queue = [[0, 0, 0]],
            edges = [],
            ids = new Set();
        const grow = count => {
            const before = edges.length;
            while (queue.length && edges.length < before + count) {
                queue.sort((a, b) => a[2] - b[2]);
                const [i, j] = queue.shift(),
                    yi = levelOf.get(i + ',' + j);
                for (const [ni, nj] of around(i, j)) {
                    const key = ni + ',' + nj,
                        id = [i + ',' + j, key].sort().join('|');
                    if (ids.has(id)) continue;
                    // A crossing not yet built may move by up to a third of a block, so the streets follow the lie of
                    // the land, as the streets of a real colony do.
                    let st = null,
                        yj = null,
                        q = null;
                    for (const [da, dr] of levelOf.has(key)
                        ? [[0, 0]]
                        : [
                              [0, 0],
                              [0.3, 0],
                              [-0.3, 0],
                              [0, 0.3],
                              [0, -0.3],
                              [0.3, 0.3],
                              [-0.3, -0.3]
                          ]) {
                        q = levelOf.has(key) ? node(ni, nj) : ideal(ni, nj, da, dr);
                        const len = Math.hypot(q[0] - node(i, j)[0], q[1] - node(i, j)[1]);
                        yj = levelOf.has(key)
                            ? levelOf.get(key)
                            : wetAt(...q)
                              ? stilts
                                  ? sea + 0.9
                                  : null
                              : Math.max(yi - RISE * len, Math.min(yi + RISE * len, smooth(...q)));
                        if (yj === null) continue;
                        st = streetOf(node(i, j), q, yi, yj, W, i ? W / 2 + 0.6 : SQUARE, ni ? W / 2 + 0.6 : SQUARE);
                        if (st) break;
                    }
                    if (!st) continue;
                    if (!levelOf.has(key)) moved.set(key, q);
                    st.kind = i !== ni ? 'raggio' : 'anello';
                    ids.add(id);
                    edges.push({ id, a: [i, j], b: [ni, nj], ya: yi, yb: yj, ...st });
                    streets.push(st);
                    if (!levelOf.has(key)) {
                        levelOf.set(key, yj);
                        queue.push([ni, nj, ni + d.next() * 0.8]);
                    }
                }
            }
            return edges.slice(before);
        };
        // Buildings. The hub first, then the zones along the streets by distance from the centre, then the
        // services at the edge of the colony; every pad is levelled.
        const counts = {},
            put = (t, x, z, h, y, tint, zone) => {
                const sp = spec(t);
                counts[t] = (counts[t] || 0) + 1;
                placed.push({ type: t, x, y, z, h, s: 1, radius: sp.radius, height: sp.height, tint, zone });
                ops.push({ pad: [x, z], y, r: sp.radius + 0.2, fall: 1.5 });
            };
        const hub = spec(HUB[typ]),
            y0 = C.level(centre[0], centre[1], hub.radius * 0.8, levelOf.get('0,0'), 5),
            white = [1, 1, 1, 1];
        const hasHub = y0 !== null && C.clearOf(centre[0], centre[1], hub.radius);
        if (hasHub) put(HUB[typ], centre[0], centre[1], T0, y0, white, 'nucleo');
        const sectorOf = (x, z) =>
            SECTORS[S][
                Math.floor(((((Math.atan2(z - centre[1], x - centre[0]) - T0) % TAU) + TAU) % TAU) / (TAU / S)) % S
            ];
        const choose = list => {
            const ok = list.filter(t => !CAPS[t] || (counts[t] || 0) < CAPS[t]);
            return ok.length ? d.pick(ok) : null;
        };
        // The streets grow a few at a time and buildings fill their sides, until the colony reaches its size or
        // the ground runs out. Along each side buildings follow one another with 0.8 units between them and keep
        // clear of the crossing streets.
        const homesTarget = target - Math.round(target / 8);
        const fill = list => {
            const sides = [];
            for (const e of list) {
                const [ax, az] = node(...e.a),
                    [bx, bz] = node(...e.b);
                for (const side of [1, -1])
                    sides.push({
                        e,
                        ax,
                        az,
                        bx,
                        bz,
                        side,
                        r: Math.hypot((ax + bx) / 2 - centre[0], (az + bz) / 2 - centre[1])
                    });
            }
            sides.sort((p, q) => p.r - q.r);
            for (const { e, ax, az, bx, bz, side } of sides) {
                const L = Math.hypot(bx - ax, bz - az),
                    tx = (bx - ax) / L,
                    tz = (bz - az) / L,
                    nx = -tz * side,
                    nz = tx * side;
                for (
                    let cursor = (e.a[0] ? W / 2 + 0.6 : SQUARE) + 0.3, tries = 0;
                    placed.length < homesTarget && tries < 6;
                    tries++
                ) {
                    const mx = ax + tx * (cursor + 3) + nx * 6,
                        mz = az + tz * (cursor + 3) + nz * 6,
                        rr = Math.hypot(mx - centre[0], mz - centre[1]),
                        zone = rr < R1 + B * 0.45 ? 'nucleo' : sectorOf(mx, mz);
                    const t = choose(ZONES[typ][zone]);
                    if (!t) break;
                    const sp = spec(t),
                        at = cursor + sp.radius;
                    if (at + sp.radius > L - W / 2 - 0.6) break;
                    const off = W / 2 + 0.8 + sp.radius,
                        x = ax + tx * at + nx * off,
                        z = az + tz * at + nz * off,
                        ly = e.prof(at);
                    const y = C.clearOf(x, z, sp.radius) ? C.level(x, z, sp.radius, ly, CUT) : null;
                    if (y === null) {
                        cursor += 2;
                        continue;
                    }
                    put(t, x, z, heading(-nx, -nz), y, d.pick(ROLES).concat(1), zone);
                    cursor = at + sp.radius + 0.8;
                }
            }
        };
        // Room is kept for the services: about one building in eight.
        for (let batch = grow(4); batch.length && placed.length < homesTarget; batch = grow(4)) fill(batch);
        // Services at the edge: sampled around the outer crossings, facing the nearest street.
        const outer = [...levelOf.keys()]
            .map(k => k.split(',').map(Number))
            .sort((a, b) => b[0] - a[0] || a[1] - b[1])
            .map(([i, j]) => node(i, j));
        for (const [t, n] of SERVICES[typ])
            for (let m = 0; m < n; m++) {
                const sp = spec(t);
                for (let tries = 0; tries < 60; tries++) {
                    const o = outer[(m * 3 + tries) % outer.length],
                        a = d.range(0, TAU),
                        rr = W / 2 + sp.radius + 0.8 + d.range(0, 6),
                        x = o[0] + Math.cos(a) * rr,
                        z = o[1] + Math.sin(a) * rr;
                    if (!C.clearOf(x, z, sp.radius)) continue;
                    const y = C.level(x, z, sp.radius, null, CUT - 0.5);
                    if (y === null) continue;
                    put(t, x, z, heading(o[0] - x, o[1] - z), y, white, 'servizi');
                    break;
                }
            }
        // Every function has its place: a zone that found no ground in its sector gets one building at the edge.
        for (const zone of ['agricolo', 'industriale', 'scientifico'])
            if (!placed.some(b => b.zone === zone)) {
                const t = choose(ZONES[typ][zone]),
                    sp = t && spec(t);
                if (!t) continue;
                for (let tries = 0; tries < 80; tries++) {
                    const o = outer[(tries * 7) % outer.length],
                        a = d.range(0, TAU),
                        rr = W / 2 + sp.radius + 0.8 + d.range(0, 8),
                        x = o[0] + Math.cos(a) * rr,
                        z = o[1] + Math.sin(a) * rr;
                    if (!C.clearOf(x, z, sp.radius)) continue;
                    const y = C.level(x, z, sp.radius, null, CUT);
                    if (y === null) continue;
                    put(t, x, z, heading(o[0] - x, o[1] - z), y, d.pick(ROLES).concat(1), zone);
                    break;
                }
            }
        // A road from the stations to the nearest crossing of the colony.
        const port = [14, 28],
            keys = [...levelOf.keys()].map(k => k.split(',').map(Number)),
            nearest = keys.sort(
                (a, b) =>
                    Math.hypot(node(...a)[0] - port[0], node(...a)[1] - port[1]) -
                    Math.hypot(node(...b)[0] - port[0], node(...b)[1] - port[1])
            )[0],
            near = node(...nearest),
            gap = Math.hypot(near[0] - port[0], near[1] - port[1]);
        if (gap > 14) {
            const start = [port[0] + ((near[0] - port[0]) * 12) / gap, port[1] + ((near[1] - port[1]) * 12) / gap],
                y1 = levelOf.get(nearest.join()),
                ys = Math.max(y1 - RISE * (gap - 12), Math.min(y1 + RISE * (gap - 12), smooth(...start))),
                road = streetOf(start, near, ys, y1, 2.8, 0, nearest[0] ? W / 2 + 0.6 : SQUARE);
            if (road) {
                road.kind = 'accesso';
                streets.push(road);
            }
        }
        // The streets are graded: a flat strip 0.4 units wider than the street, then a slope of 1.5 units.
        for (const st of streets)
            for (let k = 1; k < st.points.length; k++)
                if (st.dry[k] && st.dry[k - 1])
                    ops.push({
                        seg: [st.points[k - 1][0], st.points[k - 1][2], st.points[k][0], st.points[k][2]],
                        ya: st.ground[k - 1],
                        yb: st.ground[k],
                        half: st.width / 2 + 0.4,
                        fall: 1.5
                    });
        return { placed, streets, ops, edges, types, centre, d, steep, hub: hasHub, spokes: S };
    }
    // Inhabitants walking along the streets: one for about every building and a half, in the colours of
    // their roles.
    const figures = COLONIST_FIGURES.map((f, k) => colonistSpec(f, GEAR[typ], k + (g.index % 4))),
        walkers = [];
    const L = WALK.colonia,
        legs = edges.filter(e => e.points.length > L + 2);
    for (let k = 0; k < Math.round(placed.length * 0.7) && legs.length; k++) {
        const e = legs[Math.floor(dd.next() * legs.length)],
            n = e.points.length - 1,
            c0 = 1 + Math.floor(dd.next() * (n - L - 1)),
            a = e.points[c0],
            b = e.points[c0 + L],
            back = dd.next() < 0.5;
        const [p, q] = back ? [b, a] : [a, b],
            slope = (q[1] - p[1]) / L,
            f = dd.next() < 0.6 ? 0 : dd.next() < 0.7 ? 1 : 2;
        walkers.push({
            x: (p[0] + q[0]) / 2,
            y: (p[1] + q[1]) / 2,
            z: (p[2] + q[2]) / 2,
            h: heading(q[0] - p[0], q[2] - p[2]),
            slope,
            s: 0.94 + dd.next() * 0.12,
            figure: f,
            tint: rgba(dd.pick(ROLES))
        });
    }
    const counts = {};
    for (const b of placed) counts[b.type] = (counts[b.type] || 0) + 1;
    for (const t of Object.keys(types)) if (!counts[t]) delete types[t];
    const zones = {};
    for (const b of placed) if (b.zone !== 'servizi') zones[b.zone] = (zones[b.zone] || 0) + 1;
    const square = placed.find(b => b.type === HUB[typ]) ||
        placed[0] || { x: centre[0], y: C.ground(...centre), z: centre[1] };
    for (const st of streets) {
        delete st.dry;
        delete st.ground;
        delete st.prof;
    }
    const colony = {
        id: COLONY_ID,
        kind: 'colonia',
        typology: typ,
        name,
        params: P,
        types,
        buildings: placed,
        streets,
        walkers,
        figures,
        counts,
        zones,
        spokes: plan.spokes,
        target,
        steep: plan.steep,
        position: [square.x, square.y, square.z]
    };
    colony.traits = colonyText(g, colony);
    colony.text = colony.traits.join(' ');
    return colony;
}
