/** Refinery, mine, shipyard, power station. */
import { add, assemble, GREEN, hash, Kit, RED, scale, section, TAU, WHITE } from '../kit.js';
import {
    capsuleTank,
    coil,
    hangar,
    mast,
    ornament,
    pipe,
    radiator,
    shade,
    solarWing,
    tank,
    tube,
    windowRing
} from '../parts.js';
import { AMBER_LIGHT, around, dockPort, FLARE, ROCK, unitv, wings } from './parts.js';

/** Refinery: tanks, distillation columns, flare stacks, gas scoops and crew quarters, laid along one truss,
 * along two parallel trusses, or around a vertical tower. */
export function raffineria(d, st) {
    const k = new Kit(st),
        layout = d.cycle('schema', ['linea', 'doppia', 'torre']),
        seg = st.seg(18);
    const rows = d.count('file di serbatoi', 3, 5),
        shape = d.choose('serbatoi', ['sfere', 'capsule', 'misto']),
        cols = d.count('colonne', 1, 4),
        flares = d.count('torce', 1, 2),
        scoop = d.choose('presa', ['imbuto', 'doppia', 'nessuna']);
    const column = (x, y0, z, h, c) => {
        k.push([x, y0, z]);
        k.hull();
        k.cyl(0.5, 0.5, 0, h, seg, { bands: Math.round(h / 0.7) });
        k.cyl(0.57, 0.57, -0.1, 0.25, seg);
        for (let y = 1.1; y < h - 0.3; y += 1.3) {
            k.accent(0.8);
            k.cyl(0.52, 0.52, y, y + 0.1, seg, { caps: false });
        }
        k.dark();
        k.sphere([0, h, 0], 0.5, 16, 8, 0, Math.PI / 2);
        k.light([0, h + 0.6, 0], RED, 0.1, 1 + c * 0.13);
        k.pop();
    };
    const flare = (x, y0, z, h) => {
        k.push([x, y0, z]);
        k.steel();
        k.cyl(0.16, 0.11, 0, h, 10);
        k.glow(FLARE, 3);
        k.sphere([0, h + 0.15, 0], 0.24, 10, 8);
        k.pop();
        k.flame([x, y0 + h + 0.2, z], FLARE, 0.9);
    };
    const tankAt = (c, r, s) => {
        const tint = s % 2 ? null : shade(st.trim, 0.95);
        if (shape === 'sfere' || (shape === 'misto' && s % 2 === 0)) tank(k, c, r, tint);
        else {
            k.push(c);
            capsuleTank(k, r * 0.6, -r * 1.1, r * 0.6, tint);
            k.pop();
        }
    };
    const funnel = (p, s) => {
        k.push(p);
        k.dark();
        k.cyl(1.8 * s, 0.5 * s, -2.6 * s, -0.1, 24, { caps: false });
        k.accent(1.2);
        k.cyl(1.82 * s, 1.82 * s, -2.7 * s, -2.55 * s, 24, { caps: false });
        k.dark();
        k.cyl(1.75 * s, 0.45 * s, -2.58 * s, -0.12, 24, { caps: false, outward: false });
        k.pop();
    };
    const crewBlock = (p, w) => {
        k.push(p);
        k.hull();
        k.box([0, 0, 0], [w, 0.7, 1.1], 0.45, 5);
        k.windows([-w + 0.3, 0.25, 1.12], Math.round(w * 6), 0.28);
        k.windows([-w + 0.3, -0.1, 1.12], Math.round(w * 6), 0.28);
        k.accent(0.4);
        k.box([0, 0.72, 0], [w - 0.1, 0.03, 0.3]);
        k.push([0, 0.7, 0]);
        mast(k, 1.7, 2, 1.3);
        k.pop();
        k.pop();
    };
    if (layout === 'torre') {
        const H = d.range(5, 6.2),
            ring = d.range(2.1, 2.5);
        k.steel();
        k.truss([0, -H, 0], [0, H, 0], 1.0, 1.3, 0.07);
        for (let s = 0; s < rows; s++) {
            const y = -H + 1.5 + (s * (2 * H - 3)) / (rows - 1);
            around(
                shape === 'capsule' ? 3 : 4,
                a => {
                    const c = [Math.cos(a) * ring, y, Math.sin(a) * ring];
                    tankAt(c, 0.85, s);
                    k.steel();
                    k.beam(
                        [Math.cos(a) * 1.0, y, Math.sin(a) * 1.0],
                        [Math.cos(a) * (ring - 0.7), y, Math.sin(a) * (ring - 0.7)],
                        0.06
                    );
                },
                s * 0.5
            );
        }
        k.hull();
        k.cyl(2.8, 2.8, H, H + 0.3, st.seg(24), { bands: 1 });
        k.accent(0.5);
        k.cyl(2.83, 2.83, H + 0.1, H + 0.2, st.seg(24), { caps: false });
        if (cols === 1) column(0, H + 0.3, 0, d.range(4, 6), 0);
        else around(cols, (a, c) => column(Math.cos(a) * 1.5, H + 0.3, Math.sin(a) * 1.5, d.range(3.6, 6), c), 0.3);
        around(flares, a => flare(Math.cos(a) * 2.5, H + 0.3, Math.sin(a) * 2.5, d.range(4.5, 6.5)), 1.9);
        k.push([0, -H - 0.9, 0]);
        k.hull();
        k.cyl(1.6, 1.6, -0.7, 0.7, st.seg(20), { bands: 2 });
        windowRing(k, 1.6, 0.25, 14, 0.14, 0.08, st.seg(20));
        windowRing(k, 1.6, -0.2, 14, 0.14, 0.08, st.seg(20));
        k.push([1.6, 0, 0]);
        dockPort(k, 3);
        k.pop();
        k.pop();
        if (scoop === 'nessuna') {
            k.push([0, -H - 1.6, 0], [Math.PI, 0, 0]);
            mast(k, 1.6, 2, 1.1);
            k.pop();
        } else
            for (const x of scoop === 'doppia' ? [-1.7, 1.7] : [0])
                funnel([x, -H - 1.6, 0], scoop === 'doppia' ? 0.65 : 0.9);
        k.light([ring + 0.9, H, 0], GREEN, 0.1, 0.9);
        k.light([-ring - 0.9, H, 0], RED, 0.1, 0.9);
        return assemble([[k]]);
    }
    const L = d.range(5.5, 7.2),
        lanes = layout === 'doppia' ? [-2.0, 2.0] : [0];
    for (const z of lanes) {
        k.steel();
        k.truss([-L, 0, z], [L, 0, z], 1.0, 1.4, 0.07);
    }
    if (layout === 'doppia') {
        for (let x = -L; x <= L + 0.01; x += L / 2) {
            k.steel();
            k.beam([x, 0.9, -2], [x, 0.9, 2], 0.07);
        }
        k.push([0, -1.3, 0], [0, 0, Math.PI / 2]);
        capsuleTank(k, 1.1, -L * 0.7, L * 0.7, shade(st.trim, 0.9));
        k.pop();
    }
    const sides = layout === 'doppia' ? [-3.5, 3.5] : [-1.5, 1.5],
        pitch = (2 * L - 2.6) / Math.max(1, rows - 1),
        r = Math.min(0.95, pitch * 0.46);
    for (let s = 0; s < rows; s++)
        for (const z of sides) {
            const x = -L + 1.3 + s * pitch,
                c = [x, -1.15, z];
            tankAt(c, r, s);
            k.steel();
            k.beam([x, -0.1, z * 0.7], [x, -1.15 + r * 0.8, z], 0.06);
        }
    const x0 = -L + 2.7,
        x1 = L * 0.1;
    for (let c = 0; c < cols; c++) {
        const x = cols > 1 ? x0 + (c * (x1 - x0)) / (cols - 1) : (x0 + x1) / 2;
        column(x, 1.0, lanes[c % lanes.length], d.range(3.8, 6.6), c);
    }
    for (let f = 0; f < flares; f++)
        flare(L * (0.3 + f * 0.16), 0, lanes.length > 1 ? lanes[f % 2] : f ? -0.9 : 0, d.range(5.5, 7.5));
    crewBlock([L - 0.9, 1.9, lanes[lanes.length - 1]], 1.2);
    k.push([L + 1.1, 0, lanes[0]]);
    hangar(k, 0.75, 1.6, 4, st.facets ? 6 : 8);
    k.pop();
    const scoopAt = scoop === 'doppia' ? [-1.7, 1.7] : scoop === 'imbuto' ? [0] : [];
    for (const z of scoopAt) {
        const s = scoop === 'doppia' ? 0.7 : 1;
        k.steel();
        k.truss([-L, 0, z], [-L, -3.2 * s, z], 0.45, 1.0, 0.05);
        funnel([-L, -3.2 * s, z], s);
    }
    if (!scoopAt.length) {
        k.push([-L - 0.5, 0, 0]);
        k.hull();
        k.box([0, 0, 0], [0.5, 1.3, layout === 'doppia' ? 2.6 : 1.3], 0.45, 3);
        k.pop();
        k.push([-L - 1, 0, 0], [0, Math.PI, 0]);
        dockPort(k, 3);
        k.pop();
    }
    for (const x of [-L, L])
        for (const z of [Math.min(...lanes) - 1, Math.max(...lanes) + 1])
            k.light([x, 1.05, z], x > 0 ? GREEN : RED, 0.1, 0.9);
    return assemble([[k]]);
}

/** Modules and crates in a line beside the rock. */
function chainMine(m) {
    const { rigs, rig, k, mods, d, module, st, crates, crate } = m;
    for (let s = 0; s < rigs; s++) {
        const a = Math.PI * 0.5 + (s - (rigs - 1) / 2) * 1.0,
            u = unitv([Math.cos(a) * 0.55, Math.sin(a), 0.55 * (s % 2 ? 1 : -1)]),
            root = rig(u, s);
        k.steel();
        k.beam(root, [0, root[1] * 0.4, root[2] * 0.4], 0.07);
    }
    let x = 0;
    for (let m = 0; m < mods; m++) {
        const w = d.range(0.8, 1.2),
            h = d.range(0.8, 1.2);
        module([x + w, 0, 0], w, h);
        if (st.coils) {
            k.push([x + w, 0, 0], [0, 0, Math.PI / 2]);
            coil(k, h * 1.5, -w * 0.6, w * 0.6, 2, 0.06);
            k.pop();
        }
        x += w * 2 + 0.3;
        k.steel();
        k.beam([x - 0.3, 0, 0], [x, 0, 0], 0.2);
    }
    const yard = x + 0.2;
    k.steel();
    k.truss([yard, 0, 0], [yard + crates * 1.5, 0, 0], 0.3, 0.8, 0.04);
    for (let c = 0; c < crates; c++)
        for (const [yy, zz] of [
            [0.8, 0.8],
            [0.8, -0.8],
            [-0.8, 0.8],
            [-0.8, -0.8]
        ])
            crate([yard + 0.75 + c * 1.5, yy, zz], c, yy + zz * 3);
    const hx = yard + crates * 1.5 + 1.5;
    k.push([hx, 0, 0], [0, 0, -Math.PI / 2]);
    k.hull();
    k.cyl(1.2, 1.2, -1.2, 1.2, st.seg(20), { bands: 3 });
    windowRing(k, 1.2, 0.3, 12);
    k.pop();
    k.push([hx + 1.3, 0, 0]);
    dockPort(k, 3);
    k.pop();
    k.push([hx, 1.2, 0]);
    mast(k, 1.8, 2, 1.2);
    k.pop();
    k.push([x * 0.5, -1.4, 0]);
    wings(k, st.coils ? 'radiatori' : 'solari', 4, 1.8, 1.0);
    k.pop();
}

/** A platform anchored on the rock. */
function anchoredMine(m) {
    const { R, k, mods, d, module, crates, crate, st, rigs, rig } = m;
    const top = R * 0.92,
        plat = [R * 1.5, 0.12, R * 0.9];
    k.steel();
    for (const [x, z] of [
        [-1, -1],
        [1, -1],
        [-1, 1],
        [1, 1]
    ])
        k.beam([x * plat[0] * 0.7, top, z * plat[2] * 0.7], [x * R * 0.45, R * 0.55, z * R * 0.45], 0.1);
    k.dark();
    k.box([0, top + 0.1, 0], plat, 0.6);
    for (let m = 0; m < mods; m++) {
        const w = d.range(0.7, 1.0),
            h = d.range(0.6, 0.9),
            x = -plat[0] + 0.9 + (m * (plat[0] * 2 - 1.8)) / Math.max(1, mods - 1);
        module([x, top + 0.22 + h, -plat[2] * 0.45], w, h);
    }
    for (let c = 0; c < crates; c++)
        for (const q of [0, 1]) crate([-plat[0] + 0.8 + c * 1.35, top + 0.82 + q * 1.18, plat[2] * 0.5], c, q);
    k.hull();
    k.sphere([plat[0] - 0.9, top + 1.0, plat[2] * 0.5], 0.9, st.seg(20), 12, 0, Math.PI / 2);
    windowRing(k.push([plat[0] - 0.9, top + 1.0, plat[2] * 0.5]), 0.9, 0.2, 10);
    k.pop();
    k.push([plat[0], top + 0.5, 0]);
    dockPort(k, 3);
    k.pop();
    k.push([-plat[0] + 0.3, top + 0.2, -plat[2] + 0.3]);
    mast(k, 2.2, 2, 1.2);
    k.pop();
    for (let s = 0; s < rigs; s++) {
        const a = (s / rigs) * TAU + 0.4,
            u = unitv([Math.cos(a), -0.35, Math.sin(a)]);
        rig(u, s, 2.0);
    }
    for (const side of [1, -1]) {
        k.steel();
        k.beam([0, top + 0.1, side * plat[2]], [0, top + 0.1, side * (plat[2] + 1.0)], 0.07);
        k.push([0, top + 0.1, side * (plat[2] + 1.0 + 2.0)], [0, Math.PI / 2, 0]);
        solarWing(k, 4, 1.8, [5, 3]);
        k.pop();
    }
}

/** A ring of modules around the rock. */
function ringMine(m) {
    const { R, k, st, rigs, rig, mods, crates, module, crate } = m;
    const Rr = R + 2.4;
    k.steel();
    k.torus(Rr, 0.22, st.seg(64), 8);
    k.trim();
    k.torus(Rr, 0.25, st.seg(64), 3);
    for (let s = 0; s < rigs; s++) {
        const a = (s / rigs) * TAU,
            u = [Math.cos(a), 0, Math.sin(a)];
        rig(u, s, 2.4);
    }
    const slots = mods + crates;
    for (let i = 0; i < slots; i++) {
        const a = ((i + 0.5) / slots) * TAU,
            c = [Math.cos(a) * Rr, 0, Math.sin(a) * Rr];
        k.push(c, [0, -a, 0]);
        if (i < mods) {
            module([0, 0, 0], 0.7, 0.75);
        } else {
            for (const [y, z] of [
                [0.65, 0],
                [-0.65, 0]
            ])
                crate([0, y, z], i, y);
        }
        k.pop();
    }
    k.hull();
    k.cyl(1.0, 1.0, R * 0.85, R * 0.85 + 1.6, st.seg(20), { bands: 2 });
    windowRing(k, 1.0, R * 0.85 + 0.9, 10);
    k.push([0, R * 0.85 + 1.6, 0]);
    mast(k, 1.8, 2, 1.2);
    k.pop();
    k.push([1.0, R * 0.85 + 0.8, 0]);
    dockPort(k, 3);
    k.pop();
    k.push([0, -R * 0.9, 0], [Math.PI, 0, 0]);
    k.steel();
    k.beam([0, 0, 0], [0, 1.0, 0], 0.08);
    k.push([0, 1.0, 0]);
    wings(k, st.coils ? 'radiatori' : 'solari', 3.6, 1.6, 0.3);
    k.pop();
    k.pop();
}

/** Mining station on a captured asteroid: a chain of processing modules beside it, a base anchored on its
 * surface, or a ring of modules around it, always with drill rigs and ore containers. */
export function miniera(d, st) {
    const k = new Kit(st),
        layout = d.cycle('schema', ['catena', 'ancorata', 'anello']),
        R = d.range(3.0, 4.0),
        rigs = d.count('trivelle', 2, 4),
        mods = d.count('moduli', 2, 3),
        crates = d.count('file di container', 2, 3);
    const ph = [d.range(0, TAU), d.range(0, TAU), d.range(0, TAU)],
        lumps = d.int(3, 5),
        rock = layout === 'catena' ? [-R - 0.5, 0, 0] : [0, 0, 0];
    const bump = (n, i, j) =>
        1 +
        0.14 * Math.sin(n[0] * lumps + ph[0]) * Math.cos(n[1] * 3 + ph[1]) +
        0.1 * Math.sin(n[2] * (lumps + 2) + ph[2]) +
        0.05 * (hash(i, j, R) - 0.5);
    k.paint(ROCK, 0.05, 0.95);
    k.sphere(rock, R, 36, 24, 0, Math.PI, bump);
    for (let c = 0; c < 6; c++) {
        const a = hash(c, R) * TAU,
            b = hash(c, 2, R) * Math.PI,
            n = [Math.cos(a) * Math.sin(b), Math.cos(b), Math.sin(a) * Math.sin(b)];
        k.paint(shade(ROCK, 0.6), 0.05, 0.95);
        k.sphere(add(rock, scale(n, R * 0.93)), R * 0.22, 10, 6);
    }
    const rig = (u, s, standoff = 2.6) => {
        const tip = add(rock, scale(u, R * 0.95)),
            root = add(rock, scale(u, R + standoff));
        k.steel();
        k.truss(root, add(rock, scale(u, R + 0.6)), 0.35, 0.8, 0.04);
        k.dark();
        k.beam(add(rock, scale(u, R + 0.7)), tip, 0.25);
        k.glow(FLARE, 1.6);
        k.beam(add(rock, scale(u, R + 0.05)), tip, 0.3);
        k.hull();
        k.box(root, [0.5, 0.5, 0.5], 0.35, 3);
        k.light(add(root, scale(u, 0.7)), WHITE, 0.14, 0);
        k.light(add(root, [0, 0.6, 0]), AMBER_LIGHT, 0.08, 1.5 + s * 0.3);
        return root;
    };
    const COL = [[0.75, 0.38, 0.16, 1], [0.16, 0.45, 0.52, 1], [0.62, 0.62, 0.58, 1], st.accent, [0.45, 0.24, 0.16, 1]];
    const crate = (p, c, q) => {
        k.paint(COL[Math.floor(hash(c, q, R) * COL.length)], 0.35, 0.6);
        k.box(p, [0.62, 0.58, 0.58], 0.7);
    };
    const module = (p, w, h) => {
        k.hull();
        k.box(p, [w, h, h], 0.45, 4);
        k.windows([p[0] - w + 0.3, p[1] + h * 0.4, p[2] + h + 0.01], Math.round(w * 4), 0.3);
        k.accent(0.4);
        k.box([p[0], p[1] + h + 0.02, p[2]], [w * 0.9, 0.03, h * 0.3]);
        if (st.pipes)
            pipe(
                k,
                [
                    [p[0] - w + 0.2, p[1] + h + 0.1, p[2] + h * 0.5],
                    [p[0] + w - 0.2, p[1] + h + 0.1, p[2] + h * 0.5]
                ],
                0.07
            );
    };
    // The kit, the random choices, and the parts every layout uses.
    const m = { k, d, st, R, rigs, mods, crates, rig, crate, module };
    if (layout === 'catena') {
        chainMine(m);
    } else if (layout === 'ancorata') {
        anchoredMine(m);
    } else {
        ringMine(m);
    }
    return assemble([[k]]);
}

/** The frame of the yard: a cage, a row of rings or a bridge. */
function cage(c, frame) {
    const { d, L, H, W, k, st } = c;
    if (frame === 'gabbia') {
        const bays = d.count('campate', 2, 4),
            C = (x, y, z) => [x * L, y * H, z * W];
        k.steel();
        for (const y of [-1, 1]) for (const z of [-1, 1]) k.truss(C(-1, y, z), C(1, y, z), 0.2, 0.9, 0.035);
        for (let b = 0; b <= bays; b++) {
            const xb = -1 + (2 * b) / bays;
            for (const y of [-1, 1]) k.truss(C(xb, y, -1), C(xb, y, 1), 0.15, 0.9, 0.03);
            for (const z of [-1, 1]) k.truss(C(xb, -1, z), C(xb, 1, z), 0.15, 0.9, 0.03);
        }
    } else if (frame === 'anelli') {
        const n = d.count('anelli', 4, 7);
        for (let i = 0; i < n; i++) {
            const x = -L + (2 * L * i) / (n - 1);
            k.push([x, 0, 0], [0, 0, Math.PI / 2]);
            k.steel();
            k.torus(W + 0.6, 0.16, st.seg(32), 6);
            k.accent(0.5);
            k.torus(W + 0.6, 0.19, st.seg(32), 3);
            k.pop();
        }
        around(
            d.choose('correnti', [3, 4]),
            a => {
                k.steel();
                k.beam(
                    [-L, Math.cos(a) * (W + 0.6), Math.sin(a) * (W + 0.6)],
                    [L, Math.cos(a) * (W + 0.6), Math.sin(a) * (W + 0.6)],
                    0.07
                );
            },
            Math.PI / 4
        );
    } else {
        const n = d.count('bracci', 3, 5);
        k.steel();
        k.truss([-L, H + 0.6, 0], [L, H + 0.6, 0], 0.4, 1.0, 0.05);
        for (let i = 0; i < n; i++) {
            const x = -L + 0.6 + ((2 * L - 1.2) * i) / (n - 1);
            for (const z of [-1, 1]) k.beam([x, H + 0.6, 0], [x, -H * 0.2, z * W * 0.9], 0.06);
        }
    }
}

/** The ship under construction: plated up to a point, bare ribs beyond. */
function shipInYard(c, done) {
    const { d, L, W, H, k, st } = c;
    // Hull under construction along x: plated sections up to `done`, bare frames beyond.
    const hullShape = d.choose('scafo', ['tozzo', 'snello', 'a cuneo']),
        prof =
            hullShape === 'tozzo'
                ? [
                      [1, 0.6, 0.5],
                      [0.7, 0.95, 0.8],
                      [0.3, 1, 0.9],
                      [-0.3, 1, 0.9],
                      [-0.8, 0.95, 0.85],
                      [-1, 0.7, 0.6]
                  ]
                : hullShape === 'snello'
                  ? [
                        [1, 0.15, 0.15],
                        [0.6, 0.55, 0.5],
                        [0.2, 0.7, 0.62],
                        [-0.3, 0.72, 0.62],
                        [-0.8, 0.65, 0.55],
                        [-1, 0.5, 0.45]
                    ]
                  : [
                        [1, 0.1, 0.25],
                        [0.7, 0.5, 0.45],
                        [0.3, 0.8, 0.6],
                        [-0.3, 1, 0.7],
                        [-0.8, 1, 0.75],
                        [-1, 0.9, 0.7]
                    ];
    const S = prof.map(([z, w, h]) => [z * L * 0.82, w * W * 0.7, h * H * 0.7]);
    const ribs = [];
    for (let i = 0; i + 1 < S.length; i++)
        for (let t = 0; t < 3; t++) {
            const f = t / 3,
                a = S[i],
                b = S[i + 1];
            ribs.push(a.map((v, j) => v + (b[j] - v) * f));
        }
    ribs.push(S.at(-1));
    const cut = Math.max(2, Math.round(ribs.length * done));
    k.push([0, 0, 0], [0, Math.PI / 2, 0]);
    k.paint(st.hull, 0.5, 0.45);
    k.loft(
        ribs.slice(0, cut).map(([z, w, h]) => section(z, w, h, 0, 14)),
        { closeFront: true, closeBack: false, paint: (m, s, q) => (q >= 12 || q <= 1 ? st.dark : null) }
    );
    for (const [z, w, h] of ribs.slice(cut - 1)) {
        k.paint(st.steel, 0.7, 0.4);
        tube(
            k,
            section(z, w, h, 0, 14).pts.map(([x, y]) => [x, y, z]),
            0.05,
            5,
            true
        );
    }
    const keel = -Math.max(...ribs.map(r => r[2])) - 0.06;
    k.steel();
    k.beam([0, keel, ribs[0][0]], [0, keel, ribs.at(-1)[0]], 0.08);
    k.pop();
}

/** The workshops at the ends of the yard. */
function workshops(c, shop) {
    const { L, k, st } = c;
    const ox = L + 1.4;
    if (shop !== 'torre') {
        k.hull();
        k.box([ox, 0, 0], [1.2, 1.0, 1.4], 0.4, 4);
        k.windows([ox - 0.9, 0.4, 1.41], 7, 0.28);
        k.windows([ox - 0.9, 0, 1.41], 7, 0.28);
        k.accent(0.4);
        k.box([ox, 1.02, 0], [1.1, 0.03, 0.4]);
        k.push([ox + 1.2, 0, 0]);
        dockPort(k, 3);
        k.pop();
    }
    if (shop !== 'blocco') {
        const tx = shop === 'doppia' ? -ox : ox;
        k.push([tx, 0, 0]);
        k.hull();
        k.cyl(0.9, 0.9, -1.4, 1.4, st.seg(16), { bands: 3 });
        windowRing(k, 0.9, 0.5, 10);
        windowRing(k, 0.9, -0.2, 10);
        k.push([0, 1.4, 0]);
        mast(k, 1.5, 2, 1);
        k.pop();
        k.pop();
    }
}

/** Shipyard: an open frame (cage, rings or gantry bridge) around a hull under construction, cranes,
 * floodlights and welding sparks. */
export function cantiere(d, st) {
    const k = new Kit(st),
        frame = d.cycle('struttura', ['gabbia', 'anelli', 'ponte']),
        L = d.range(5, 6.8),
        W = d.range(2.2, 2.9),
        H = W * d.range(0.9, 1.1);
    // The kit, the random choices, and half the length, height and width of the yard.
    const c = { k, d, st, L, H, W };
    const done = d.range(0.3, 0.8),
        cranes = d.count('gru', 1, 3),
        shop = d.choose('officina', ['blocco', 'torre', 'doppia']);
    cage(c, frame);
    shipInYard(c, done);
    for (let c = 0; c < cranes; c++) {
        const x = cranes === 1 ? L * 0.3 : -L * 0.6 + (c * L * 1.2) / (cranes - 1),
            hy = H;
        k.trim();
        k.box([x, hy + 0.1, 0], [0.15, 0.15, W * 1.05], 0.3);
        k.dark();
        k.box([x, hy - 0.1, 0], [0.25, 0.12, 0.25], 0.2);
        k.steel();
        k.beam([x, hy - 0.2, 0], [x, hy - 1.2, 0], 0.02);
        k.trim();
        k.box([x, hy - 1.3, 0], [0.12, 0.1, 0.12]);
        k.light([x, hy + 0.35, W * 1.05], AMBER_LIGHT, 0.08, 1.3 + c * 0.4);
    }
    for (const [x, y, z] of [
        [-1, 1, 1],
        [1, 1, -1],
        [-1, -1, -1],
        [1, -1, 1]
    ])
        k.light([x * L, y * H, z * W], WHITE, 0.2, 0);
    for (let s = 0; s < 3; s++)
        k.light([(hash(s, L) - 0.5) * L, (hash(s, 3) - 0.5) * H * 0.6, W * 0.62], [0.7, 0.85, 1, 1], 0.1, 6 + s);
    workshops(c, shop);
    k.push([0, -H, 0], [Math.PI, 0, 0]);
    k.steel();
    k.beam([0, 0, 0], [0, 1.0, 0], 0.1);
    k.push([0, 1.0, 0], [0, 0, 0]);
    wings(k, 'solari', 3.6, 1.8, 0.2);
    k.pop();
    k.pop();
    if (st.coils) (coil(k.push([0, 0, 0], [0, 0, Math.PI / 2]), W + 0.9, -L * 0.95, -L * 0.75, 2, 0.07), k.pop());
    if (st.pipes)
        pipe(
            k,
            [
                [-L, H, W],
                [-L * 0.2, H + 0.5, W],
                [L, H, W]
            ],
            0.08
        );
    return assemble([[k]]);
}

/** Power station: a reactor (tokamak, sphere or column) behind a shadow shield, large radiator panels and
 * a habitat, arranged along a vertical spine, along a horizontal boom, or as a radial star. */
export function centrale(d, st) {
    const k = new Kit(st),
        layout = d.cycle('schema', ['verticale', 'orizzontale', 'raggiera']),
        core = d.choose('nucleo', ['tokamak', 'sfera', 'colonna']),
        shield = d.choose('scudo', ['cono', 'disco']);
    const reactor = () => {
        if (core === 'tokamak') {
            const R = d.range(1.8, 2.2),
                r = R * 0.38,
                coils = d.count('bobine', 10, 16);
            k.hull();
            k.torus(R, r, st.seg(40), 12);
            k.glow(st.accent, 1.5);
            k.torus(R, r * 1.02, st.seg(40), 4, TAU, 0, -0.15, 0.15);
            around(coils, a => {
                k.push([0, 0, 0], [0, -a, 0]);
                k.push([R, 0, 0], [Math.PI / 2, 0, 0]);
                k.trim();
                k.torus(r * 1.2, 0.12, 18, 6);
                k.pop();
                k.pop();
            });
            k.dark();
            k.cyl(R * 0.4, R * 0.4, -r * 1.3, r * 1.3, 16);
            k.glow(st.accent, 2);
            k.cyl(R * 0.42, R * 0.42, -0.1, 0.1, 16, { caps: false });
            return R + r;
        }
        if (core === 'sfera') {
            const r = d.range(1.7, 2.2);
            k.hull();
            k.sphere([0, 0, 0], r, st.seg(28), 18);
            for (const y of [-0.6, 0, 0.6]) {
                const rr = Math.sqrt(1 - y * y) * r * 1.01;
                k.dark();
                k.cyl(rr, rr, y * r - 0.07, y * r + 0.07, st.seg(28), { caps: false });
            }
            k.glow(FLARE, 1.4);
            k.cyl(r * 0.99, r * 0.99, r * 0.25, r * 0.32, st.seg(28), { caps: false });
            return r;
        }
        const n = d.count('anelli del nucleo', 3, 5);
        for (let i = 0; i < n; i++) {
            const y = -1.6 + (i * 3.2) / (n - 1);
            k.hull();
            k.cyl(1.4, 1.4, y - 0.35, y + 0.35, st.seg(20), { bands: 1 });
            if (i + 1 < n) {
                k.glow(FLARE, 2);
                k.cyl(1.0, 1.0, y + 0.35, y + 3.2 / (n - 1) - 0.35, st.seg(20), { caps: false });
            }
        }
        return 1.9;
    };
    const shieldAt = y => {
        k.paint(st.dark, 0.6, 0.5);
        if (shield === 'cono') k.cyl(2.4, 0.5, y - 0.6, y, st.seg(28));
        else k.cyl(2.3, 2.3, y - 0.15, y, st.seg(28));
    };
    const habitat = () => {
        k.hull();
        k.cyl(1.2, 1.2, -1.0, 1.0, st.seg(20), { bands: 3 });
        windowRing(k, 1.2, 0.3, 12, 0.14, 0.08, st.seg(20));
        windowRing(k, 1.2, -0.3, 12, 0.14, 0.08, st.seg(20));
        k.accent(0.4);
        k.cyl(1.22, 1.22, 0.75, 0.85, st.seg(20), { caps: false });
        k.push([1.2, 0, 0]);
        dockPort(k, 3);
        k.pop();
        if (st.smooth)
            around(
                3,
                a => {
                    k.glass(0.4);
                    k.sphere([Math.cos(a) * 2, 0, Math.sin(a) * 2], 0.6, 14, 10);
                    k.steel();
                    k.beam([Math.cos(a) * 1.2, 0, Math.sin(a) * 1.2], [Math.cos(a) * 1.5, 0, Math.sin(a) * 1.5], 0.06);
                },
                1
            );
        if (st.facets) {
            k.push([0, -1.9, 0]);
            ornament(k, 1.2, d);
            k.pop();
        }
    };
    const w = d.range(1.6, 2.2),
        span = d.range(3.6, 5.2);
    if (layout === 'verticale') {
        const levels = d.count('livelli di radiatori', 1, 3),
            per = d.choose('pannelli per livello', [2, 3, 4]),
            spine = 3.4 + levels * (w + 0.4);
        k.push([0, spine / 2 + 2.6, 0]);
        const rr = reactor();
        k.light([0, rr * 0.6 + 1, 0], RED, 0.12, 1);
        k.pop();
        shieldAt(spine / 2);
        k.steel();
        k.truss([0, spine / 2 - 0.6, 0], [0, -spine / 2, 0], 0.35, 1.0, 0.05);
        for (let l = 0; l < levels; l++) {
            const y = spine / 2 - 1.2 - w / 2 - l * (w + 0.4);
            around(
                per,
                a => {
                    k.push([0, y, 0], [0, a, 0]);
                    k.push([0.4 + span / 2, 0, 0]);
                    radiator(k, span, w, 6, 1);
                    k.pop();
                    k.pop();
                },
                l * 0.4
            );
        }
        k.push([0, -spine / 2 - 1.0, 0]);
        habitat();
        k.push([0, -1.0, 0], [Math.PI, 0, 0]);
        mast(k, 1.4, 1, 1);
        k.pop();
        k.pop();
        if (st.pipes)
            pipe(
                k,
                [
                    [0.6, spine / 2 - 0.6, 0.6],
                    [0.6, -spine / 2, 0.6]
                ],
                0.09
            );
    } else if (layout === 'orizzontale') {
        const bays = d.count('campate di radiatori', 2, 4),
            L = bays * (w + 0.3) + 3.4;
        k.push([-L / 2 - 2.4, 0, 0], [0, 0, Math.PI / 2]);
        const rr = reactor();
        k.pop();
        k.push([-L / 2, 0, 0], [0, 0, Math.PI / 2]);
        shieldAt(0);
        k.pop();
        k.steel();
        k.truss([-L / 2 + 0.6, 0, 0], [L / 2, 0, 0], 0.35, 1.0, 0.05);
        for (let b = 0; b < bays; b++) {
            const x = -L / 2 + 1.6 + w / 2 + b * (w + 0.3);
            for (const side of [1, -1]) {
                k.push([x, 0, side * (0.4 + span / 2)], [Math.PI / 2, 0, 0]);
                radiator(k, w, span, 6, 1);
                k.pop();
            }
        }
        k.push([L / 2 + 1.0, 0, 0], [0, 0, -Math.PI / 2]);
        habitat();
        k.pop();
        k.light([-L / 2 - 2.4, rr + 0.4, 0], RED, 0.12, 1);
        if (st.pipes)
            pipe(
                k,
                [
                    [-L / 2 + 0.6, 0.5, 0.5],
                    [L / 2, 0.5, 0.5]
                ],
                0.09
            );
    } else {
        const arms = d.choose('raggi di radiatori', [4, 5, 6, 8]);
        const rr = reactor();
        k.light([0, rr * 0.6 + 0.8, 0], RED, 0.12, 1);
        shieldAt(-rr - 0.2);
        around(
            arms,
            a => {
                k.push([0, 0, 0], [0, a, 0]);
                k.steel();
                k.beam([rr * 0.9, 0, 0], [rr + 0.6, 0, 0], 0.08);
                k.push([rr + 0.6 + span / 2, 0, 0], [Math.PI / 2, 0, 0]);
                radiator(k, span, w * 0.8, 6, 1);
                k.pop();
                k.pop();
            },
            0.2
        );
        k.steel();
        k.truss([0, -rr - 0.8, 0], [0, -rr - 3.6, 0], 0.3, 0.9, 0.05);
        k.push([0, -rr - 4.6, 0]);
        habitat();
        k.pop();
    }
    return assemble([[k]]);
}
