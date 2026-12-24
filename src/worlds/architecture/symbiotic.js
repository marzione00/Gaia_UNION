/** The settlements that grow together with the living things of the planet. */
import { hash, TAU } from '../../craft/kit.js';
import { add, arch, lamp, mul, PLINTH, ring, seed, shade, shell, smooth, soil, sub, sweep, unit } from './parts.js';

export function livingHeart({ disc, s, low, k, c, seg }) {
    // A gridshell grown from biomass, as the lattice shells of Frei Otto: a lobed plan, a diagonal lattice
    // of ribs, membrane below and glazing above, an oculus at the top and an entrance shell on every lobe.
    disc(s.R * 1.2 + 0.4);
    const L = s.lobes,
        rOf = th => s.R * (1 + 0.16 * Math.cos(L * th)),
        M = low ? 24 : 48,
        N = low ? 6 : 14,
        F0 = 0.12;
    const Pt = (f, th, lift = 0) => {
        const r = rOf(th) * f * (1 + lift * 0.012),
            h = s.H * Math.max(0, 1 - f * f) ** 0.55 * (1 + 0.07 * Math.cos(L * th)) + lift * 0.07;
        return [Math.cos(th) * r, h, Math.sin(th) * r];
    };
    const rows = [];
    for (let i = 0; i <= N; i++) {
        const f = F0 + ((1 - F0) * i) / N;
        rows.push(Array.from({ length: M }, (_, j) => Pt(f, (j / M) * TAU)));
    }
    smooth(k, rows, {
        paint: i => (i < N * 0.45 ? [c.glass, 0.35, 0.25, 0.22] : [shade(c.hull, 0.92 + 0.1 * (i % 2)), 0.05, 0.6])
    });
    k.paint(c.trim, 0.1, 0.5);
    if (!low)
        for (let q = 0; q < s.ribs; q++)
            for (const dir of [-1, 1])
                sweep(
                    k,
                    Array.from({ length: 10 }, (_, i) => {
                        const f = 1 - ((1 - F0) * i) / 9;
                        return Pt(f, (q / s.ribs) * TAU + dir * s.twist * (1 - f), 1);
                    }),
                    0.07,
                    4,
                    { capEnd: false }
                );
    sweep(
        k,
        Array.from({ length: (low ? 24 : 48) + 1 }, (_, j) => Pt(1, (j / (low ? 24 : 48)) * TAU, 1)),
        0.16,
        6,
        { capEnd: false }
    );
    k.paint(c.accent, 0, 0.4, 1.2);
    sweep(
        k,
        Array.from({ length: 25 }, (_, j) => Pt(F0, (j / 24) * TAU, 1)),
        0.09,
        5,
        { capEnd: false }
    );
    k.paint(c.glass, 0.4, 0.2, 0.35);
    k.sphere([0, Pt(F0, 0)[1] - 0.05, 0], rOf(0) * F0 * 1.02, low ? 10 : 20, 4, 0, Math.PI / 2.4);
    for (let m = 0; m < L; m++) {
        const th = (m * TAU) / L,
            r0 = rOf(th) * 0.9;
        k.push([Math.cos(th) * r0, 0, Math.sin(th) * r0], [0, Math.PI / 2 - th, 0]);
        k.paint(shade(c.hull, 0.95), 0.05, 0.6);
        shell(
            k,
            -0.6,
            2.4,
            t => 1.45 - 0.25 * t,
            t => 2.5 - 0.45 * t,
            low ? 3 : 7,
            seg(16),
            0.1
        );
        k.paint(c.trim, 0.1, 0.5);
        sweep(
            k,
            arch(low ? 8 : 14, 1.22, 2.07).map(([x, y]) => [x, y, 2.4]),
            0.11,
            5,
            { capEnd: false }
        );
        k.paint(c.window, 0, 0.4, 0.9);
        k.box([0, 0.7, 2.38], [0.55, 0.65, 0.04]);
        k.pop();
    }
}

export function pods({ s, disc, k, c, seg, low }) {
    // Seed pods on stems that flare into buttress roots, with a band of windows round the rim; twin pods
    // are joined by a glazed bridge.
    const gap = s.w + 1.6;
    disc(s.w * 0.45 + ((s.n - 1) * gap) / 2 + 0.6);
    const pods = Array.from({ length: s.n }, (_, n) => ({
        z: (n - (s.n - 1) / 2) * gap,
        y: s.stem + n * 0.9 + s.h * 0.38
    }));
    for (const [n, p] of pods.entries()) {
        k.push([0, 0, p.z]);
        k.paint(c.trim, 0.05, 0.65);
        k.cyl(0.42, 0.34, 0, p.y, seg(12), { caps: false });
        for (let i = 0; i < 5; i++) {
            const a = (i * TAU) / 5 + n;
            sweep(
                k,
                [0, 0.3, 0.6, 0.85, 1].map(t => [
                    Math.cos(a) * (0.3 + t * t * 1.5),
                    1.5 * (1 - t) ** 1.4 - 0.12 * t,
                    Math.sin(a) * (0.3 + t * t * 1.5)
                ]),
                q => 0.26 - q * 0.17,
                6
            );
        }
        // Body: a seed with a band of windows along each side and a ridge along the back.
        const M = seg(28),
            N = low ? 8 : 18,
            L = s.w * 1.45,
            Wd = s.w * 0.72,
            side = j => Math.abs(Math.sin((j / M) * TAU + Math.PI / M)) < 0.16;
        k.paint(c.hull, 0.05, 0.55);
        seed(k, [0, p.y, 0], L, Wd, s.h, M, N, (i, j) =>
            side(j) && i >= N * 0.3 && i < N * 0.86
                ? hash(i, j, n) < 0.4
                    ? [c.window, 0.7, 0.25, 1]
                    : [shade(c.glass, 0.7), 0.8, 0.12, 0.03]
                : [shade(c.hull, 0.95 + 0.07 * ((i + (j > M / 2 ? 1 : 0)) % 2)), 0.05, 0.55]
        );
        if (!low) {
            const along = (t0, t1, f0) =>
                Array.from({ length: 11 }, (_, q) => {
                    const t = t0 + ((t1 - t0) * q) / 10,
                        f = Math.sin(Math.PI * t ** 1.35) ** 0.62;
                    return f0(t, f);
                });
            k.paint(c.trim, 0.1, 0.55);
            sweep(
                k,
                along(0.12, 0.88, (t, f) => [(t - 0.5) * L, p.y + (t - 0.5) * L * 0.12 + (s.h / 2) * f + 0.03, 0]),
                0.07,
                5
            );
            k.paint(c.accent, 0, 0.4, 1);
            sweep(
                k,
                along(0.2, 0.8, (t, f) => [(t - 0.5) * L, p.y + (t - 0.5) * L * 0.12 - (s.h / 2) * f - 0.02, 0]),
                0.035,
                4
            );
            k.paint(c.trim, 0.1, 0.55);
            k.push([-L * 0.2, 0, 0]);
            k.cyl(0.08, 0.05, p.y + s.h * 0.35, p.y + s.h * 0.35 + 1.2, 6, { caps: true });
            k.pop();
            lamp(k, [-L * 0.2, p.y + s.h * 0.35 + 1.25, 0], c.accent, 0.07);
        }
        if (n === 0) {
            // A glazed lift beside the stem, from a lit door on the ground to the belly of the pod.
            const lx = 0.95,
                top = p.y - s.h * 0.3;
            k.paint(c.glass, 0.5, 0.15, 0.25);
            k.push([lx, 0, 0]);
            k.cyl(0.42, 0.42, 0.05, top, seg(14), { caps: false });
            k.paint(c.trim, 0.1, 0.55);
            for (let y = 0.05; y <= top + 1e-6; y += Math.max(0.6, (top - 0.05) / 4))
                k.cyl(0.47, 0.47, y, y + 0.1, seg(14), { caps: true });
            k.cyl(0.48, 0.4, top - 0.1, top + 0.25, seg(14), { caps: true });
            k.paint(c.window, 0, 0.4, 0.9);
            k.box([0.43, 0.65, 0], [0.03, 0.6, 0.26]);
            k.pop();
        }
        k.pop();
    }
    if (s.n > 1) {
        const a = [0, pods[0].y, pods[0].z + s.w * 0.3],
            b = [0, pods[1].y, pods[1].z - s.w * 0.3];
        k.paint(c.glass, 0.4, 0.2, 0.25);
        sweep(k, [a, mul(add(a, b), 0.5), b], 0.42, low ? 6 : 10, { capEnd: false });
        k.paint(c.trim, 0.1, 0.55);
        for (const t of [0.2, 0.5, 0.8]) {
            k.push(add(a, mul(sub(b, a), t)), [Math.PI / 2 - Math.atan2(b[1] - a[1], b[2] - a[2]), 0, 0]);
            k.torus(0.45, 0.05, 16, 4);
            k.pop();
        }
    }
}

export function livingTower({ disc, s, low, k, c, seg }) {
    disc(s.r + 1.4);
    const M = low ? 8 : 20,
        axis = t => [0, t * s.h, 0];
    // Strands twisting round the core, flaring into roots at the foot.
    k.paint(c.hull, 0.05, 0.55);
    for (let q = 0; q < s.strands; q++)
        sweep(
            k,
            Array.from({ length: M + 1 }, (_, i) => {
                const t = i / M,
                    a = (q * TAU) / s.strands + t * s.twist * TAU,
                    rr = s.r * (1 - t * 0.5) * (1 + 1.4 * (1 - t) ** 6);
                return add(axis(t), [Math.cos(a) * rr, 0, Math.sin(a) * rr]);
            }),
            t => 0.45 * (1 - t * 0.55),
            8
        );
    k.paint(c.trim, 0.05, 0.6);
    k.cyl(s.r * 0.7, s.r * 0.38, 0, s.h, seg(14), { caps: false, bands: 0 });
    if (!low) {
        k.paint(c.window, 0, 0.4, 0.9);
        for (let i = 0; i < Math.floor(s.h / 2.2); i++) {
            const y = 1.6 + i * 2.2,
                a = i * 1.7,
                rr = s.r * (1 - (y / s.h) * 0.5) * 0.72;
            k.push([Math.cos(a) * rr, y, Math.sin(a) * rr], [0, -a, 0]);
            k.box([0, 0, 0], [0.05, 0.3, 0.22]);
            k.pop();
        }
    }
    // Rooms: seed pods cantilevered on curved struts round the trunk, with a band of windows.
    for (let l = 0; l < s.leaves; l++) {
        const y = s.h * (0.36 + l * 0.2),
            a = l * 2.3 + 0.4,
            out = s.r * 0.5 + 2.1,
            p = [Math.cos(a) * out, y, Math.sin(a) * out];
        k.paint(c.trim, 0.05, 0.6);
        sweep(
            k,
            [
                [Math.cos(a) * s.r * 0.4, y - 1.6, Math.sin(a) * s.r * 0.4],
                [Math.cos(a) * out * 0.55, y - 1.1, Math.sin(a) * out * 0.55],
                add(p, [0, -0.45, 0])
            ],
            t => 0.2 - t * 0.06,
            6
        );
        const N = low ? 5 : 12,
            M = seg(20);
        k.push(p, [0, -a, 0]);
        k.paint(c.hull, 0.05, 0.55);
        seed(k, [0.4, 0, 0], 3.4, 2, 1.5, M, N, (i, j) =>
            Math.abs(Math.sin((j / M) * TAU + Math.PI / M)) < 0.26 && i >= N * 0.3 && i < N * 0.85
                ? hash(j, i, l) < 0.45
                    ? [c.window, 0.7, 0.25, 1]
                    : [shade(c.glass, 0.7), 0.8, 0.12, 0.03]
                : [c.hull, 0.05, 0.55]
        );
        k.pop();
    }
    // Crown: five sails of membrane rising from the top, as the leaves of a plant, each on a rib.
    for (let q = 0; q < 5; q++) {
        const a = (q * TAU) / 5 + 0.3,
            o = [Math.cos(a), 0, Math.sin(a)],
            t = [-o[2], 0, o[0]],
            top = [0, s.h - 0.2, 0],
            rows = [],
            spine = [];
        for (let i = 0; i <= (low ? 4 : 8); i++) {
            const u = i / (low ? 4 : 8),
                w = Math.sin(Math.PI * Math.min(1, u * 1.1)) ** 0.8 * 1.15 + 0.02,
                base = add(add(top, mul(o, 0.3 + u * 3.3)), [0, u * 2.6 - u * u * 0.9, 0]);
            spine.push(base);
            rows.push([-1, -0.5, 0, 0.5, 1].map(e => add(add(base, mul(t, e * w)), [0, -Math.abs(e) * w * 0.3, 0])));
        }
        k.paint(c.glass, 0.3, 0.3, 0.3);
        smooth(k, rows, { closed: false });
        k.paint(c.trim, 0.1, 0.5);
        sweep(k, spine, r => 0.1 - r * 0.06, 5);
    }
    lamp(k, [0, s.h + 1.5, 0], c.accent, 0.22);
}

export function membrane({ pad, s, k, low, c, seg }) {
    pad(s.w + 0.8, s.len + 0.8);
    k.paint([0.15, 0.27, 0.12, 1], 0, 0.9);
    for (let i = -1; i <= 1; i++) k.box([i * s.w * 0.28, 0.25, 0], [s.w * 0.1, 0.14, s.len / 2 - 0.6]);
    if (!low) {
        k.paint([0.3, 0.5, 0.2, 1], 0, 0.8);
        for (let i = -1; i <= 1; i++)
            for (let z = -s.len / 2 + 0.9; z < s.len / 2 - 0.6; z += 0.6)
                k.sphere([i * s.w * 0.28 + (hash(i, z) - 0.5) * 0.3, 0.45, z], 0.26, 8, 4, 0, Math.PI / 2);
    }
    const W = () => s.w / 2,
        H = t => s.h * (1 - 0.18 * Math.abs(t - 0.5) * 2);
    k.paint(c.glass, 0.3, 0.2, 0.28);
    shell(k, -s.len / 2, s.len / 2, W, H, low ? 4 : 12, seg(20), 0.05);
    k.paint(c.trim, 0.1, 0.5);
    for (let i = 0; i <= s.ribs; i++) {
        const t = i / s.ribs,
            z = (t - 0.5) * s.len;
        sweep(
            k,
            arch(low ? 8 : 16, 1, 1).map(([cx, sy]) => [
                cx * (W() * (1 + 0.05 * (1 - sy) ** 4) + 0.05),
                sy * (H(t) + 0.05),
                z
            ]),
            0.09,
            6,
            { capEnd: false }
        );
    }
    for (const dir of [-1, 1]) {
        const pts = arch(seg(20), W(), H(dir < 0 ? 0 : 1)).map(([x, y]) => [x, y, (dir * s.len) / 2]);
        k.paint(c.glass, 0.3, 0.2, 0.28);
        for (let j = 0; j + 1 < pts.length; j++) k.tri([0, 0, (dir * s.len) / 2], pts[j], pts[j + 1]);
    }
    k.paint(c.window, 0, 0.4, 0.9);
    k.box([0, 0.8, s.len / 2 + 0.02], [0.55, 0.7, 0.04]);
}

export function bioreactor({ disc, s, k, c, seg, low }) {
    disc(s.r + 0.8);
    k.paint(c.trim, 0.05, 0.7);
    k.cyl(s.r + 0.65, s.r + 0.45, 0.1, 0.6, seg(28), { caps: true });
    for (let i = 0; i < s.n; i++) {
        const a = (i * TAU) / s.n,
            x = Math.cos(a) * s.r,
            z = Math.sin(a) * s.r,
            f = 0.55 + 0.4 * hash(i, s.h);
        k.push([x, 0.6, z]);
        k.paint(c.glass, 0.4, 0.12, 0.12);
        k.cyl(0.44, 0.44, 0, s.h, seg(16), { caps: false });
        k.paint(c.accent, 0, 0.5, 1.1);
        k.cyl(0.36, 0.36, 0.05, s.h * f, seg(12), { caps: true });
        k.paint(c.trim, 0.05, 0.6);
        k.cyl(0.5, 0.5, -0.05, 0.25, seg(16), { caps: true });
        k.cyl(0.48, 0.3, s.h - 0.1, s.h + 0.3, seg(16), { caps: true });
        k.pop();
    }
    if (!low) {
        k.paint(c.trim, 0.05, 0.6);
        for (let i = 0; i < s.n; i++) {
            const a = (i * TAU) / s.n;
            sweep(
                k,
                [
                    [Math.cos(a) * s.r, s.h + 0.85, Math.sin(a) * s.r],
                    [Math.cos(a) * s.r * 0.6, s.h + 1.35, Math.sin(a) * s.r * 0.6],
                    [0, s.h + 1.3, 0]
                ],
                0.08,
                5
            );
        }
    }
    k.paint(c.hull, 0.05, 0.55);
    k.cyl(0.85, 0.7, 0.6, s.h + 1.1, seg(16), { caps: true });
    k.paint(c.trim, 0.05, 0.6);
    k.cyl(0.9, 0.9, s.h + 1.1, s.h + 1.3, seg(16), { caps: true });
    k.paint(c.accent, 0, 0.4, 1);
    sweep(
        k,
        Array.from({ length: low ? 12 : 40 }, (_, i) => {
            const t = i / (low ? 11 : 39),
                a = t * TAU * 3;
            return [Math.cos(a) * 0.92, 0.8 + t * (s.h - 0.2), Math.sin(a) * 0.92];
        }),
        0.07,
        4
    );
    lamp(k, [0, s.h + 1.4, 0], c.accent, 0.12);
}

export function regulator({ k, c, s, low, seg }) {
    // Tiles of high and low albedo round a mast with sensors: the colony tunes how much light the ground
    // reflects, like the daisies of Daisyworld.
    soil(k, c);
    k.cyl(0.7, 0.7, -PLINTH, 0.1, 10, { caps: true });
    let i = 0;
    for (let r = 1; r <= s.rings; r++) {
        const n = r * 6;
        for (let j = 0; j < n; j++) {
            const a = (j * TAU) / n + r * 0.3,
                R = r * 2.1,
                x = Math.cos(a) * R,
                z = Math.sin(a) * R;
            k.push([x, 0, z]);
            k.paint(c.trim, 0.2, 0.6);
            if (!low) k.cyl(0.07, 0.07, 0, 0.5, 5, { caps: false });
            k.push([0, 0.55, 0], [hash(i, r) * 0.25 - 0.12, a, 0]);
            const light = (i++ + r) % 3 === 0;
            k.paint(light ? [0.92, 0.91, 0.86, 1] : [0.07, 0.08, 0.08, 1], light ? 0.05 : 0.4, light ? 0.7 : 0.35);
            if (low)
                k.extrude(
                    Array.from({ length: 6 }, (_, q) => [
                        Math.cos((q * TAU) / 6) * 0.97,
                        Math.sin((q * TAU) / 6) * 0.97
                    ]),
                    -0.04,
                    0.04
                );
            else {
                k.cyl(0.97, 0.97, -0.04, 0.04, 6, { caps: true });
                k.paint(c.trim, 0.2, 0.6);
                k.cyl(1, 1, -0.06, -0.04, 6, { caps: true });
            }
            k.pop();
            k.pop();
        }
    }
    k.paint(c.trim, 0.2, 0.5);
    k.cyl(0.32, 0.16, 0, s.mast, seg(10), { caps: false });
    k.paint(c.accent, 0, 0.4, 1.3);
    for (const y of [s.mast * 0.55, s.mast * 0.78]) {
        k.push([0, y, 0]);
        k.torus(0.55, 0.05, 24, 4);
        k.pop();
    }
    k.paint(c.hull, 0.2, 0.5);
    k.sphere([0, s.mast + 0.3, 0], 0.45, 14, 9);
    k.paint(c.steel, 0.6, 0.4);
    k.beam([0, s.mast + 0.7, 0], [0, s.mast + 0.8, 0], 0.02);
    lamp(k, [0, s.mast + 0.8, 0], c.accent, 0.1);
}

export function leafRoof({ k, c, low, s, seg }) {
    soil(k, c);
    k.cyl(2.2, 2.2, -PLINTH, 0.1, 14, { caps: true });
    const N = low ? 6 : 14,
        rows = [];
    for (let i = 0; i <= N; i++) {
        const t = i / N,
            w = (Math.sin(t * Math.PI) ** 0.75 * s.w) / 2 + 0.03,
            x = (t - 0.5) * s.len;
        rows.push(
            ring(seg(26), w, 0.13, 0, 0, 0.34 + Math.sin(t * Math.PI) * 0.1).map(([u, v]) => [
                x,
                v - Math.abs(u) * 0.05,
                u
            ])
        );
    }
    k.paint(c.hull, 0.05, 0.55);
    smooth(k, rows, { capStart: true, capEnd: true });
    if (!low) {
        k.paint(c.trim, 0.05, 0.6);
        sweep(
            k,
            [
                [-s.len / 2, 0.5, 0],
                [0, 0.58, 0],
                [s.len / 2, 0.5, 0]
            ],
            0.08,
            6
        );
        for (let i = 1; i < 7; i++) {
            const x = (i / 7 - 0.5) * s.len;
            for (const sd of [-1, 1])
                sweep(
                    k,
                    [
                        [x, 0.55, 0],
                        [x + s.len * 0.05, 0.53, sd * s.w * 0.2],
                        [x + s.len * 0.09, 0.48, sd * s.w * 0.44 * Math.sin((i / 7) * Math.PI)]
                    ],
                    0.04,
                    5
                );
        }
        k.paint(c.accent, 0, 0.4, 1.4);
        k.push([0, 0.56, 0]);
        k.torus(Math.min(s.w, s.len) * 0.28, 0.045, 36, 4);
        k.pop();
    }
}

export function branch({ disc, k, c, low, s }) {
    disc(1.3);
    const grow = (p, dir, len, r, depth, seed) => {
        const bend = unit(add(dir, [Math.sin(seed) * 0.25, 0.1, Math.cos(seed) * 0.25])),
            mid = add(p, mul(dir, len * 0.5)),
            q = add(mid, mul(bend, len * 0.5));
        k.paint(c.hull, 0.05, 0.55);
        sweep(k, [p, mid, q], t => r * (1 - t * 0.35), low ? 5 : 8, { capEnd: depth === 0 });
        if (depth === 0) {
            lamp(k, q, c.accent, 0.08);
            if (!low) {
                k.paint(c.steel, 0.6, 0.4);
                k.beam(q, add(q, mul(bend, 0.8)), 0.02);
            }
            return;
        }
        for (let b = 0; b < (low ? 2 : 3); b++) {
            const a = (b * TAU) / 3 + depth * 1.3 + seed;
            grow(
                q,
                unit(add(bend, [Math.cos(a) * 0.75, 0.25, Math.sin(a) * 0.75])),
                len * 0.64,
                r * 0.6,
                depth - 1,
                seed + b * 2.1
            );
        }
    };
    grow([0, 0, 0], [0, 1, 0], s.h * 0.42, 0.36, s.depth, 1);
    k.paint(c.trim, 0.05, 0.6);
    for (let i = 0; i < 5; i++) {
        const a = (i * TAU) / 5;
        sweep(
            k,
            [
                [0, 0.9, 0],
                [Math.cos(a) * 0.7, 0.3, Math.sin(a) * 0.7],
                [Math.cos(a) * 1.2, -0.1, Math.sin(a) * 1.2]
            ],
            0.14,
            6
        );
    }
}
