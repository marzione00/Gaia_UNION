/** Port and gate of a system. */
import { add, assemble, GREEN, Kit, RED, TAU, WHITE } from '../kit.js';
import { coil, hangar, hazardBand, mast, ornament, pipe, polyhedron, smallDish, tank, windowRing } from '../parts.js';
import { around, dockPort, ENGINE, FLARE, habitatRing, wings } from './parts.js';

/** What crowns the top of the spine. */
function crownOf(p) {
    const { d, k, top, rTop, seg } = p;
    const crown = d.choose('cima', ['cupola', 'antenna', 'parabola', 'ornamento']);
    if (crown === 'cupola') {
        k.hull();
        k.sphere([0, top, 0], rTop, seg, 8, 0, Math.PI / 2);
        k.glass(1.2);
        k.cyl(rTop, rTop * 0.92, top + 0.05, top + 0.25, seg, { caps: false });
        k.push([0, top + rTop * 0.95, 0]);
        mast(k, d.range(1.5, 2.8), 2, 1);
        k.pop();
    } else if (crown === 'antenna') {
        k.dark();
        k.cyl(rTop * 0.7, rTop * 0.4, top, top + 0.8, seg);
        k.push([0, top + 0.8, 0]);
        mast(k, d.range(2.6, 3.8), 3, 1);
        k.pop();
        k.push([0, top + 1.8, 0], [0, 0, -0.9]);
        smallDish(k, 0.7, 0.2);
        k.pop();
    } else if (crown === 'parabola') {
        k.steel();
        k.cyl(0.35, 0.45, top, top + 0.9, 12);
        k.push([0, top + 1.3, 0], [d.range(-0.5, 0.5), 0, d.range(-0.4, 0.4)]);
        smallDish(k, d.range(1.4, 2.1), 0.45);
        k.pop();
        k.light([0, top + 0.95, rTop * 0.4], WHITE, 0.1, 1);
    } else {
        k.steel();
        k.cyl(0.25, 0.25, top, top + 1.2, 10);
        k.push([0, top + 2.1, 0]);
        ornament(k, 1.8, d);
        k.pop();
        k.light([0, top + 3.2, 0], WHITE, 0.14, 1);
    }
}

/** What closes the bottom of the spine. */
function baseOf(p) {
    const { d, k, rBot, bot, seg } = p;
    const base = d.choose('base', ['reattore', 'motore', 'serbatoi']);
    if (base === 'reattore') {
        k.dark();
        k.cyl(rBot * 0.9, rBot * 0.6, bot - 1.2, bot, seg);
        k.glow(FLARE, 1.8);
        k.cyl(rBot * 0.45, rBot * 0.45, bot - 1.35, bot - 1.2, seg);
        around(d.count('alette', 3, 6), a => {
            k.push([0, bot - 0.6, 0], [0, a, 0]);
            k.steel();
            k.box([0, 0, rBot * 0.7 + 0.7], [0.04, 0.55, 0.7], 0.4);
            k.glow([1, 0.45, 0.2, 1], 1.1);
            k.box([0, -0.5, rBot * 0.7 + 0.2], [0.05, 0.05, 0.2]);
            k.pop();
        });
    } else if (base === 'motore') {
        const e = d.count('ugelli', 1, 4);
        around(e, a => {
            const x = e > 1 ? Math.cos(a) * rBot * 0.55 : 0,
                z = e > 1 ? Math.sin(a) * rBot * 0.55 : 0,
                s = e > 1 ? 0.7 : 1.2;
            k.push([x, bot, z]);
            k.steel();
            k.cyl(0.7 * s, 0.35 * s, -1.2 * s, 0, 18, { caps: false });
            k.dark();
            k.cyl(0.64 * s, 0.3 * s, -1.2 * s, 0, 18, { caps: false, outward: false });
            k.glow(ENGINE, 3);
            k.cyl(0.3 * s, 0.3 * s, -0.15 * s, -0.1 * s, 18);
            k.pop();
            k.flame([x, bot - 1.4 * s, z], ENGINE, 0.9 * s);
        });
    } else {
        k.dark();
        k.cyl(rBot * 0.5, rBot * 0.7, bot - 1, bot, seg);
        around(d.count('serbatoi', 3, 6), a => {
            const c = [Math.cos(a) * (rBot + 0.7), bot - 0.3, Math.sin(a) * (rBot + 0.7)];
            tank(k, c, 0.75);
            k.steel();
            k.beam([c[0] * 0.4, bot - 0.3, c[2] * 0.4], c, 0.06);
        });
    }
}

/** Where the crew lives: rings that turn, a disc, or the spine alone. */
function habitatOf(p) {
    const { d, segs, n, kits, st } = p;
    const hab = d.cycle('abitato', ['anello', 'due anelli', 'disco', 'nessuno']);
    const mid = segs[Math.floor(n / 2)],
        yMid = (mid[0] + mid[1]) / 2;
    if (hab === 'anello')
        kits.push([
            habitatRing(st, d.range(4.8, 6.4), d.range(0.5, 0.7), d.choose('raggi', [3, 4, 6]), mid[2], yMid),
            [0, 0.12, 0]
        ]);
    else if (hab === 'due anelli') {
        const sp = d.choose('raggi', [3, 4]);
        kits.push([
            habitatRing(st, d.range(4, 4.8), 0.45, sp, segs[n - 1][2], (segs[n - 1][0] + segs[n - 1][1]) / 2),
            [0, 0.14, 0]
        ]);
        kits.push([habitatRing(st, d.range(5, 5.8), 0.5, sp, segs[0][2], (segs[0][0] + segs[0][1]) / 2), [0, -0.1, 0]]);
    } else if (hab === 'disco') {
        const disc = new Kit(st),
            R = d.range(3.4, 4.6),
            hh = d.range(0.35, 0.55);
        disc.push([0, yMid, 0]);
        disc.hull();
        disc.cyl(R, R, -hh, hh, st.seg(40), { bands: 2 });
        disc.dark();
        disc.cyl(R * 1.03, R * 1.03, -0.08, 0.08, st.seg(40));
        disc.cyl(R, R * 0.7, hh, hh + 0.25, st.seg(40), { caps: false });
        disc.cyl(R * 0.7, R, -hh - 0.25, -hh, st.seg(40), { caps: false });
        windowRing(disc, R, hh * 0.5, Math.round(R * 12));
        windowRing(disc, R, -hh * 0.5, Math.round(R * 12));
        around(6, (a, s) =>
            disc.light([Math.cos(a) * R, hh + 0.1, Math.sin(a) * R], s % 2 ? RED : WHITE, 0.09, 1 + s * 0.2)
        );
        disc.pop();
        kits.push([disc, [0, 0.06, 0]]);
    }

    return hab;
}

/** The arms that carry the docks, clear of the rings. */
function dockingArms(p, hab) {
    const { d, n, segs, k, st } = p;
    const arms = d.choose('bracci', hab === 'nessuno' ? [3, 4, 6] : [2, 3, 4]),
        end = d.choose('attracco', ['hangar', 'anello', 'modulo']),
        off = d.range(0, TAU);
    const armAt = hab === 'due anelli' || hab === 'nessuno' ? Math.floor(n / 2) : n - 1,
        armSec = segs[armAt],
        armY = (armSec[0] + armSec[1]) / 2,
        r0 = armSec[2];
    const used = new Set([
            armAt,
            ...(hab === 'due anelli' ? [0, n - 1] : hab === 'nessuno' ? [] : [Math.floor(n / 2)])
        ]),
        free = segs.map((_, i) => i).filter(i => !used.has(i));
    const armLen = d.range(4.6, 6.4);
    around(
        arms,
        (a, s) => {
            k.push([0, armY, 0], [0, a, 0]);
            if (st.smooth) {
                k.hull();
                k.push([0, 0, 0], [0, 0, -Math.PI / 2]);
                k.cyl(0.3, 0.3, r0 * 0.9, armLen, 14, { bands: 3, caps: false });
                k.pop();
            } else if (st.facets) {
                k.hull();
                k.push([0, 0, 0], [0, 0, -Math.PI / 2]);
                k.cyl(0.34, 0.34, r0 * 0.9, armLen, 6, { bands: 3, caps: false });
                k.pop();
                k.push([(r0 + armLen) / 2, 0.9, 0]);
                ornament(k, 0.9, d);
                k.pop();
                k.steel();
                k.beam([(r0 + armLen) / 2, 0.3, 0], [(r0 + armLen) / 2, 0.55, 0], 0.05);
            } else {
                k.steel();
                k.truss([r0 * 0.9, 0, 0], [armLen, 0, 0], 0.32, 0.9, 0.045);
                k.hull();
                k.box([(r0 + armLen) / 2, 0, 0], [0.4, 0.45, 0.45], 0.3, 4);
            }
            if (end === 'hangar') {
                k.push([armLen + 1.0, 0, 0]);
                hangar(k, 0.85, 2.0, 4, st.facets ? 6 : st.smooth ? 12 : 8);
                k.pop();
            } else if (end === 'anello') {
                k.push([armLen, 0, 0], [0, 0, -Math.PI / 2]);
                k.hull();
                k.cyl(0.6, 0.6, 0, 0.6, 16, { bands: 1 });
                k.push([0, 0.9, 0]);
                k.trim();
                k.torus(0.95, 0.2, 24, 8);
                k.accent(0.8);
                k.torus(0.95, 0.23, 24, 3);
                k.pop();
                k.pop();
                around(4, b => k.light([armLen + 0.9, Math.cos(b) * 1.2, Math.sin(b) * 1.2], GREEN, 0.06, -b * 0.3));
            } else {
                k.hull();
                k.box([armLen + 0.9, 0, 0], [0.9, 0.6, 0.6], 0.35, 4);
                k.windows([armLen + 0.2, 0.2, 0.61], 6, 0.28);
                dockPort(k.push([armLen + 1.8, 0, 0]), 3);
                k.pop();
            }
            k.light(
                [armLen + 0.4, 0.8, 0],
                s === 0 ? GREEN : s === Math.floor(arms / 2) ? RED : WHITE,
                0.11,
                0.8 + s * 0.1
            );
            k.pop();
        },
        off
    );

    return { free, off, arms };
}

/** Coils, pipes and pods, according to the style. */
function details(p, off) {
    const { st, segs, d, n, k, rMax, bot, top, rBot, seg } = p;
    if (st.coils) {
        const s = segs[d.int(0, n - 1)];
        coil(k, s[2] * 1.15, s[0] + 0.1, s[1] - 0.1, Math.max(2, Math.round((s[1] - s[0]) / 0.35)), 0.06);
    }
    if (st.pipes) {
        around(
            d.count('tubi', 2, 4),
            a =>
                pipe(
                    k,
                    [
                        [Math.cos(a) * (rMax + 0.15), bot + 0.3, Math.sin(a) * (rMax + 0.15)],
                        [Math.cos(a) * (rMax + 0.15), top - 0.3, Math.sin(a) * (rMax + 0.15)]
                    ],
                    0.08
                ),
            off + 0.3
        );
        hazardBand(k, rBot * 1.02, bot + 0.1, bot + 0.4, seg);
    }
    if (st.smooth) {
        const s = segs[d.int(0, n - 1)],
            ys = (s[0] + s[1]) / 2;
        around(
            d.count('baccelli', 3, 6),
            a => {
                k.push([0, ys, 0], [0, a, 0]);
                k.steel();
                k.beam([s[2], 0, 0], [s[2] + 0.8, 0, 0], 0.06);
                k.glass(0.45);
                k.sphere([s[2] + 1.4, 0, 0], 0.65, 16, 10);
                k.hull();
                k.push([s[2] + 1.4, 0, 0]);
                k.cyl(0.67, 0.67, -0.06, 0.06, 16, { caps: false });
                k.pop();
                k.pop();
            },
            off + 0.5
        );
    }
}

/** Orbital port: spindle of stacked sections, habitat rings or disc, docking arms, wings. */
export function porto(d, st) {
    const k = new Kit(st),
        kits = [[k]],
        seg = st.seg(28);
    const n = d.count('sezioni', 3, 6),
        total = d.range(7.5, 9.5),
        lens = Array.from({ length: n }, () => d.range(0.6, 1.8)),
        sum = lens.reduce((a, b) => a + b, 0),
        segs = [];
    let y = -total / 2;
    for (const L of lens) {
        const h = (L / sum) * total;
        segs.push([y, y + h, d.range(0.8, 1.55)]);
        y += h;
    }
    segs.forEach(([a, b, r], i) => {
        if (i % 2) k.dark();
        else k.hull();
        k.cyl(r, r, a, b, seg, { bands: Math.max(1, Math.round((b - a) / 0.5)) });
        if (r > 1.05 && b - a > 0.7) windowRing(k, r, (a + b) / 2, Math.round(r * 10), 0.14, 0.08, seg);
    });
    for (let i = 0; i + 1 < n; i++) {
        const r = Math.min(segs[i][2], segs[i + 1][2]) * 1.06;
        k.steel();
        k.cyl(r, r, segs[i][1] - 0.08, segs[i][1] + 0.08, seg, { caps: false });
    }
    const big = segs.reduce((m, s) => (s[2] > m[2] ? s : m));
    k.accent(0.35);
    k.cyl(big[2] * 1.02, big[2] * 1.02, big[0] + 0.1, big[0] + 0.25, seg, { caps: false });
    const top = segs[n - 1][1],
        rTop = segs[n - 1][2],
        bot = segs[0][0],
        rBot = segs[0][2],
        rMax = big[2];
    // The kit, the random choices, and the measures of the spine.
    const p = { k, d, st, kits, segs, seg, n, top, rTop, bot, rBot, rMax };
    crownOf(p);
    baseOf(p);
    const hab = habitatOf(p);
    const { free, off, arms } = dockingArms(p, hab);
    const wing = d.choose('ali', ['solari', 'radiatori', 'nessuna']),
        pairs = wing === 'nessuna' ? 0 : d.count('coppie di ali', 1, 2);
    for (let p = 0; p < Math.min(pairs, free.length); p++) {
        const s = segs[free[p]],
            wy = (s[0] + s[1]) / 2;
        k.push([0, wy, 0], [0, off + Math.PI / arms + (p * Math.PI) / 2, 0]);
        wings(k, wing, d.range(5, 7), wing === 'radiatori' ? 1.8 : 2.4, s[2]);
        k.pop();
    }
    details(p, off);
    return assemble(kits);
}

/** The control tower on the first pylon. */
function controlTower(g, tower) {
    const { k, R, r } = g;
    k.push([R + 1.8, r + 1.2, 0]);
    if (tower === 'torre') {
        k.hull();
        k.box([0, 0.8, 0], [0.7, 1.1, 0.6], 0.35, 3);
        k.windows([-0.5, 1.2, 0.61], 5, 0.25);
        k.windows([-0.5, 0.8, 0.61], 5, 0.25);
        k.accent(0.4);
        k.box([0, 1.92, 0], [0.72, 0.03, 0.2]);
        k.push([0, 1.9, 0]);
        mast(k, 1.6, 2, 1.1);
        k.pop();
    } else {
        k.steel();
        k.cyl(0.25, 0.25, 0, 0.7, 10);
        k.hull();
        k.sphere([0, 1.6, 0], 1.0, 20, 14);
        windowRing(k, 1.0, 1.6, 14);
        k.accent(0.4);
        k.push([0, 1.6, 0]);
        k.cyl(1.02, 1.02, 0.25, 0.35, 20, { caps: false });
        k.pop();
        k.light([0, 2.7, 0], WHITE, 0.12, 1.1);
    }
    k.pop();
}

/** A pylon, with its coils and its lights. */
function pylon({ g, twist, s, pyl, kind, coils, tower }) {
    const { k, R, r, st } = g;
    const a = twist + (s / pyl) * TAU;
    k.push([0, 0, 0], [0, -a, 0]);
    if (kind === 'piramide') {
        k.push([R + r * 0.6, 0, 0], [0, 0, -Math.PI / 2]);
        k.hull();
        k.cyl(1.9, 0.9, 0, 3.2, 4, { bands: 4 });
        k.dark();
        k.cyl(0.9, 0.55, 3.2, 3.9, 4, { bands: 1 });
        k.pop();
    } else if (kind === 'cilindro') {
        k.push([R + r * 0.6, 0, 0], [0, 0, -Math.PI / 2]);
        k.hull();
        k.cyl(1.15, 1.15, 0, 3.2, 16, { bands: 4 });
        k.dark();
        k.cyl(1.22, 1.22, 1.2, 1.5, 16);
        k.hull();
        k.sphere([0, 3.2, 0], 1.15, 16, 6, 0, Math.PI / 2);
        k.pop();
    } else {
        k.steel();
        k.truss([R + r * 0.4, 0, 0], [R + 3.8, 0, 0], 0.7, 1.0, 0.07);
        k.hull();
        k.box([R + 4.1, 0, 0], [0.6, 0.9, 0.9], 0.4, 3);
    }
    k.push([R + 1.2, 0, 0], [0, 0, Math.PI / 2]);
    for (let c = 0; c < coils; c++) {
        const on = c % 2 === 0;
        k.paint(on ? st.accent : st.steel, on ? 0 : 0.8, 0.35, on ? 0.7 : 0);
        k.cyl(1.3, 1.3, -1.25 + c * (2.5 / coils), -1.25 + c * (2.5 / coils) + 0.18, 20);
    }
    k.pop();
    k.light([R + (kind === 'traliccio' ? 4.8 : 4.3), 0, 0], WHITE, 0.18, 1.4 + s * 0.33);
    k.light([R, 0, r + 0.6], s ? RED : GREEN, 0.12, 0.7);
    if (s === 0 && tower !== 'nessuna') {
        controlTower(g, tower);
    }
    k.pop();
}

/** Passage gate: a ring (round or polygonal, single or double) held by pylons, with coils, a control
 * tower, approach buoys and a field in the colour of the system's discipline. */
export function porta(d, st) {
    const k = new Kit(st),
        field = new Kit(st);
    const sides = d.cycle('forma', [96, 6, 8, 12, 4, 5]),
        R = d.range(6, 7.4),
        r = d.range(0.5, 0.85),
        layers = d.choose('anelli', [1, 1, 2]);
    // The kit, the random choices, and the radii of the ring.
    const g = { k, st, R, r };
    const pyl = d.choose(
            'piloni',
            sides === 6
                ? [2, 3, 6]
                : sides === 8
                  ? [2, 4]
                  : sides === 12
                    ? [3, 4, 6]
                    : sides === 4
                      ? [2, 4]
                      : sides === 5
                        ? [5]
                        : [2, 3, 4, 5, 6]
        ),
        kind = d.choose('pilone', ['piramide', 'cilindro', 'traliccio']);
    const coils = d.count('bobine', 3, 6),
        tower = d.choose('torre', ['nessuna', 'torre', 'sfera']),
        buoys = d.count('boe', 0, 4),
        twist = sides === 96 ? d.range(0, TAU) : 0,
        tone = st.field || st.accent;
    const corner = i => {
        const a = (i / sides) * TAU;
        return [Math.cos(a) * R, Math.sin(a) * R];
    };
    k.push([0, 0, 0], [Math.PI / 2, 0, 0]);
    for (let l = 0; l < layers; l++) {
        const z = layers === 2 ? (l ? 1.1 : -1.1) : 0,
            rr = layers === 2 ? r * 0.75 : r;
        k.push([0, z, 0]);
        k.hull();
        k.torus(R, rr, sides, 14);
        k.dark();
        k.torus(R, rr * 1.06, sides, 4);
        const collars = sides === 96 ? 24 : sides;
        for (let s = 0; s < collars; s++) {
            k.push([0, 0, 0], [0, (-s / collars) * TAU + 0.025, 0]);
            k.paint(s % 2 ? st.steel : st.dark, 0.65, 0.45);
            k.torus(R, rr * 1.16, 2, 8, 0.05);
            k.pop();
        }
        const lamps = sides === 96 ? 48 : sides * 4;
        for (let q = 0; q < lamps; q++) {
            const e = Math.floor((q * sides) / lamps),
                t = (q * sides) / lamps - e,
                A = corner(e),
                B = corner(e + 1),
                P = [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t],
                m = Math.hypot(A[0] + B[0], A[1] + B[1]),
                nx = -(A[0] + B[0]) / m,
                nz = -(A[1] + B[1]) / m;
            k.push([P[0] + nx * (rr + 0.02), 0, P[1] + nz * (rr + 0.02)], [0, Math.atan2(B[0] - A[0], B[1] - A[1]), 0]);
            k.glow(tone, 1.6);
            k.box([0, 0, 0], [0.06, 0.08, 0.3]);
            k.pop();
        }
        k.pop();
    }
    for (let s = 0; s < pyl; s++) {
        pylon({ g, twist, s, pyl, kind, coils, tower });
    }
    for (let b = 1; b <= buoys; b++)
        for (const side of [1, -1])
            for (const x of [-1, 1]) {
                const p = [x * R * 0.55, side * (2.5 + b * 2.6), 0];
                k.paint(st.hull, 0.5, 0.5);
                polyhedron(k, 'ottaedro', p, 0.32);
                k.light(add(p, [0, 0, 0.45]), side > 0 ? GREEN : RED, 0.1, -b * 0.25);
            }
    k.pop();
    // Field: bands from the centre to the inner rim of the ring, brighter towards the rim, both faces.
    field.push([0, 0, 0], [Math.PI / 2, 0, 0]);
    field.glow(tone, 1.1);
    const apothem = (sides === 96 ? R : R * Math.cos(Math.PI / sides)) - r * 0.95,
        segF = sides === 96 ? 64 : sides * 6,
        rings = 10,
        w = TAU / sides;
    const rad = a => (sides === 96 ? apothem : apothem / Math.cos((((a % w) + w) % w) - w / 2));
    for (const side of [1, -1])
        for (let j = 0; j < rings; j++)
            for (let q = 0; q < segF; q++) {
                const a0 = (q / segF) * TAU,
                    a1 = ((q + 1) / segF) * TAU,
                    t0 = j / rings,
                    t1 = (j + 1) / rings,
                    al = t => 0.02 + 0.42 * t ** 5 * (0.6 + 0.4 * Math.sin(a0 * 6 + t * 12));
                const P = (t, a) => [Math.cos(a) * rad(a) * t, side * 0.005, Math.sin(a) * rad(a) * t],
                    c = t => [tone[0], tone[1], tone[2], al(t)];
                const i0 = field.vertex(P(t0, a0), [0, side, 0], 0, 0, c(t0)),
                    i1 = field.vertex(P(t1, a0), [0, side, 0], 0, 0, c(t1)),
                    i2 = field.vertex(P(t1, a1), [0, side, 0], 0, 0, c(t1)),
                    i3 = field.vertex(P(t0, a1), [0, side, 0], 0, 0, c(t0));
                if (side > 0) field.i.push(i0, i2, i1, i0, i3, i2);
                else field.i.push(i0, i1, i2, i0, i2, i3);
            }
    field.pop();
    return { ...assemble([[k]], field), fieldColor: tone };
}
