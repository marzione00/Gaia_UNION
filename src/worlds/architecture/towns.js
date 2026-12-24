/** The towns adapted to the climate, with their machines and stores. */
import { hash, TAU } from '../../craft/kit.js';
import {
    add,
    arch,
    block,
    frustumN,
    hatch,
    lamp,
    lens,
    mul,
    pipe,
    PLINTH,
    ring,
    shade,
    shell,
    smooth,
    soil,
    sweep,
    tubeX,
    windowBand
} from './parts.js';

export function plant({ s, k, c, low, seg }) {
    // Hexagonal command centre: a base with sloped walls, bands of glazing, buttresses at three corners
    // and a mast with an observation pod.
    const R = s.R;
    soil(k, c);
    k.cyl(R + 1.4, R + 1.4, -PLINTH, 0.06, 6, { caps: true });
    k.paint(c.hull, 0.15, 0.6);
    frustumN(k, 6, R, R * 0.94, 0.06, 1.8);
    k.paint(shade(c.glass, 0.8), 0.85, 0.1, 0.2);
    frustumN(k, 6, R * 0.94, R * 0.96, 1.8, 2.5);
    k.paint(c.hull, 0.15, 0.6);
    frustumN(k, 6, R * 0.96, R * 0.72, 2.5, 4.4);
    let y = 4.4,
        r = R * 0.72;
    if (s.tiers > 1) {
        k.paint(shade(c.glass, 0.8), 0.85, 0.1, 0.2);
        frustumN(k, 6, r, r * 1.02, y, y + 0.7);
        k.paint(c.hull, 0.15, 0.6);
        frustumN(k, 6, r * 1.02, r * 0.75, y + 0.7, y + 2.2);
        y += 2.2;
        r *= 0.75;
    }
    k.paint(c.trim, 0.2, 0.55);
    frustumN(k, 6, r + 0.15, r + 0.15, y, y + 0.25);
    if (!low) {
        k.paint(c.window, 0.7, 0.25, 1);
        for (let i = 0; i < 6; i++) {
            const a = (i * TAU) / 6,
                ap = R * 0.95 * Math.cos(Math.PI / 6) + 0.02;
            for (let q = -2; q <= 2; q++)
                if (hash(i, q) < 0.55) {
                    k.push([Math.cos(a) * ap, 2.15, Math.sin(a) * ap], [0, -a, 0]);
                    k.box([0, 0, q * R * 0.17], [0.02, 0.26, R * 0.07]);
                    k.pop();
                }
        }
    }
    k.paint(shade(c.hull, 0.85), 0.15, 0.6);
    for (let i = 0; i < 3; i++) {
        const a = Math.PI / 6 + ((2 * i + 1) * Math.PI) / 3,
            o = [Math.cos(a), 0, Math.sin(a)],
            t = [-o[2], 0, o[0]],
            A = mul(o, R * 0.9),
            B = mul(o, R + 1.5),
            w = 0.38;
        for (const sd of [-1, 1])
            k.quad(
                add(A, mul(t, sd * w)),
                add(B, mul(t, sd * w)),
                add(add(A, mul(t, sd * w)), [0, 2.8, 0]),
                add(add(A, mul(t, sd * w)), [0, 2.8, 0])
            );
        k.quad(
            add(B, mul(t, -w)),
            add(B, mul(t, w)),
            add(add(A, mul(t, w)), [0, 2.8, 0]),
            add(add(A, mul(t, -w)), [0, 2.8, 0])
        );
    }
    k.paint(c.hull, 0.2, 0.55);
    k.cyl(0.55, 0.4, y, y + s.tower, seg(12), { caps: false, bands: 2 });
    lens(k, [0, y + s.tower, 0], 1.6, 1.1, seg(24), low ? 5 : 9, i =>
        i >= (low ? 2 : 4) && i <= (low ? 3 : 5) ? [c.glass, 0.85, 0.08, 0.45] : null
    );
    k.paint(c.steel, 0.7, 0.35);
    k.cyl(0.05, 0.04, y + s.tower + 0.6, y + s.tower + 2.4, 6, { caps: true });
    lamp(k, [0, y + s.tower + 2.5, 0], [1, 0.3, 0.25, 1], 0.13);
    k.push([R * 0.5, y + 0.25, R * 0.3]);
    k.paint(c.steel, 0.6, 0.4);
    k.cyl(0.12, 0.1, 0, 0.9, 6, { caps: true });
    k.push([0, 0.9, 0], [0, 0, -0.7]);
    k.paint([0.9, 0.9, 0.92, 1], 0.3, 0.45);
    k.dish(0.75, 0.22, seg(20), 4);
    k.pop();
    k.pop();
    // Entrance canopy on the face towards +x.
    const ap = R * Math.cos(Math.PI / 6);
    k.paint(c.trim, 0.2, 0.55);
    k.box([ap + 0.7, 1.5, 0], [0.8, 0.07, 1.1]);
    for (const z of [-1, 1]) k.box([ap + 1.4, 0.75, z * 1], [0.06, 0.72, 0.06]);
    hatch(k, ap - 0.05, 0.8, 0, 1, 1.35, c);
}

export function pylons({ pad, s, k, c, rrect, low, seg }) {
    // Habitat on pillars: a rounded hull on V-shaped columns, ribbon windows, a stair tower and roof plant.
    pad(s.w + 1.6, s.dz + 1.4);
    const h = s.floors * 1.5,
        rr = s.dz * 0.42,
        top = s.lift + h;
    k.paint(c.steel, 0.5, 0.5);
    for (let i = 0; i < 3; i++)
        for (const z of [-1, 1]) {
            const x = (i - 1) * (s.w / 2 - 1),
                zz = z * (s.dz / 2 - 0.7);
            for (const sd of [-1, 1])
                sweep(
                    k,
                    [
                        [x + sd * 0.7, 0.04, zz],
                        [x, s.lift - 0.1, zz]
                    ],
                    0.13,
                    6
                );
        }
    k.paint(c.trim, 0.2, 0.55);
    k.extrude(rrect(s.w + 0.25, s.dz + 0.25, rr + 0.1), s.lift - 0.22, s.lift);
    k.paint(c.hull, 0.1, 0.65);
    k.extrude(rrect(s.w, s.dz, rr), s.lift, top);
    for (let f = 0; f < s.floors; f++) {
        const y0 = s.lift + f * 1.5 + 0.55;
        k.paint(shade(c.glass, 0.7), 0.85, 0.1, 0.03);
        k.extrude(rrect(s.w + 0.05, s.dz + 0.05, rr + 0.02), y0, y0 + 0.5);
        if (!low) {
            for (const sd of [-1, 1])
                for (let q = 0; q < 6; q++) {
                    if (hash(f, q, sd) > 0.45) continue;
                    const x = -s.w / 2 + rr + ((q + 0.5) * (s.w - 2 * rr)) / 6;
                    k.paint(c.window, 0.7, 0.25, 1);
                    k.box([x, y0 + 0.25, sd * (s.dz / 2 + 0.03)], [(s.w - 2 * rr) / 14, 0.2, 0.015]);
                }
            k.paint(shade(c.hull, 0.65), 0.1, 0.8);
            k.extrude(rrect(s.w + 0.03, s.dz + 0.03, rr + 0.01), y0 + 1.15, y0 + 1.2);
        }
    }
    k.paint(shade(c.hull, 0.85), 0.15, 0.6);
    k.extrude(rrect(s.w + 0.15, s.dz + 0.15, rr + 0.05), top, top + 0.14);
    k.paint(c.dark, 0.3, 0.55);
    k.box([-s.w * 0.2, top + 0.45, 0], [0.8, 0.32, 0.6], low ? 0 : 0.5);
    k.paint(c.steel, 0.6, 0.4);
    for (const z of [-0.3, 0.3]) {
        k.push([-s.w * 0.2 + 0.3, top + 0.78, z]);
        k.cyl(0.24, 0.24, 0, 0.1, 10, { caps: true });
        k.pop();
    }
    k.push([s.w * 0.22, top + 0.5, 0], [0, 0, 0.5]);
    k.paint([0.05, 0.08, 0.17, 1], 0.85, 0.12, 0.02);
    k.box([0, 0, 0], [0.8, 0.03, 0.6]);
    k.pop();
    k.paint(c.steel, 0.6, 0.4);
    k.box([s.w * 0.22, top + 0.25, 0], [0.05, 0.2, 0.05]);
    k.push([s.w / 2 - 0.2, 0, -s.dz / 2 + 0.3]);
    k.paint(c.hull, 0.1, 0.65);
    k.cyl(0.85, 0.85, 0.04, top + 0.7, seg(16), { caps: true, bands: s.floors });
    k.paint(c.glass, 0.85, 0.1, 0.25);
    k.push([0.84, (top + 0.7) / 2 + 0.5, 0]);
    k.box([0, 0, 0], [0.03, (top + 0.7) / 2 - 0.6, 0.22]);
    k.pop();
    hatch(k, 0.84, 0.75, 0, 0.7, 1.2, c);
    k.pop();
}

export function terrace({ pad, s, k, c, rrect, low }) {
    // Terraced block: each level steps back and its terrace is covered by a lean-to greenhouse.
    pad(s.w + 1, s.dz + 1);
    const rr = 1.2,
        H = 1.7;
    for (let t = 0; t < s.steps; t++) {
        const d = s.dz * (1 - (t / s.steps) * 0.62),
            z = -(s.dz - d) / 2,
            y0 = 0.06 + t * H,
            front = z + d / 2;
        k.push([0, 0, z]);
        k.paint(c.hull, 0.1, 0.65);
        k.extrude(rrect(s.w, d, rr), y0, y0 + H);
        k.paint(shade(c.glass, 0.7), 0.85, 0.1, 0.03);
        k.extrude(rrect(s.w + 0.04, d + 0.04, rr + 0.02), y0 + 0.6, y0 + 1.15);
        k.paint(shade(c.hull, 0.82), 0.15, 0.6);
        k.extrude(rrect(s.w + 0.12, d + 0.12, rr + 0.06), y0 + H - 0.06, y0 + H + 0.06);
        k.pop();
        if (!low)
            for (let q = 0; q < 7; q++)
                if (hash(t, q) < 0.5) {
                    k.paint(c.window, 0.7, 0.25, 1);
                    k.box(
                        [-s.w / 2 + rr + ((q + 0.5) * (s.w - 2 * rr)) / 7, y0 + 0.87, front + 0.03],
                        [(s.w - 2 * rr) / 16, 0.22, 0.015]
                    );
                }
        if (t + 1 < s.steps) {
            const d2 = s.dz * (1 - ((t + 1) / s.steps) * 0.62),
                f2 = -(s.dz - d2) / 2 + d2 / 2,
                yb = y0 + H + 0.06,
                x0 = -s.w / 2 + rr,
                x1 = s.w / 2 - rr;
            k.paint(c.glass, 0.85, 0.08, 0.28);
            k.quad(
                [x1, yb, front - 0.1],
                [x0, yb, front - 0.1],
                [x0, yb + 1.25, f2 + 0.02],
                [x1, yb + 1.25, f2 + 0.02]
            );
            for (const x of [x0, x1]) k.tri([x, yb, front - 0.1], [x, yb + 1.25, f2 + 0.02], [x, yb, f2 + 0.02]);
            if (!low) {
                k.paint(c.steel, 0.6, 0.4);
                for (let q = 0; q <= 6; q++) {
                    const x = x0 + ((x1 - x0) * q) / 6;
                    k.beam([x, yb, front - 0.1], [x, yb + 1.25, f2 + 0.02], 0.03);
                }
                k.paint([0.3, 0.48, 0.22, 1], 0, 0.8);
                k.box([0, yb + 0.12, (front + f2) / 2], [(x1 - x0) / 2 - 0.2, 0.1, (front - f2) / 2 - 0.25]);
            }
        }
    }
    hatch(k, s.w / 2, 0.8, s.dz * 0.25, 0.9, 1.3, c);
}

export function processor({ pad, s, k, c, seg, low }) {
    pad(s.r * 2 + 3.6, s.r * 2 + 3.6);
    k.paint(c.hull, 0.3, 0.55);
    k.cyl(s.r, s.r * 0.78, 0.12, s.h, seg(32), { caps: false, bands: 4 });
    k.paint(c.dark, 0.5, 0.45);
    k.cyl(s.r * 0.8, s.r * 0.7, s.h, s.h + 1.2, seg(32), { caps: false });
    k.cyl(s.r * 0.66, s.r * 0.66, s.h + 0.8, s.h + 0.82, seg(24), { caps: true });
    k.paint(c.accent, 0.2, 0.45);
    for (const y of [s.h * 0.33, s.h * 0.66])
        k.cyl(s.r * (1 - (y / s.h) * 0.22) + 0.03, s.r * (1 - ((y + 0.25) / s.h) * 0.22) + 0.03, y, y + 0.25, seg(32), {
            caps: false
        });
    if (!low) {
        k.paint(c.steel, 0.6, 0.4);
        k.push([s.r * 0.9, 0, 0]);
        k.truss([0, 0.12, 0], [-0.6, s.h, 0], 0.25, 1.2, 0.04);
        k.pop();
    }
    for (let i = 0; i < s.fans; i++) {
        const a = ((i + 0.5) * TAU) / s.fans;
        k.push([Math.cos(a) * (s.r + 0.75), 1.9, Math.sin(a) * (s.r + 0.75)], [0, -a, 0]);
        k.paint(c.steel, 0.6, 0.4);
        tubeX(k, 0, 0, -0.6, 0.6, 1.55, seg(22), false);
        k.paint(c.dark, 0.5, 0.5);
        tubeX(k, 0, 0, -0.55, 0.55, 1.48, seg(22), false);
        k.box([0, -1.2, 0], [0.55, 0.7, 0.9]);
        if (!low) {
            k.paint(c.dark, 0.5, 0.5);
            for (let b = 0; b < 7; b++) {
                const t = (b * TAU) / 7;
                k.push([0.45, 0, 0], [t, 0, 0]);
                k.box([0, 0.75, 0], [0.03, 0.65, 0.16]);
                k.pop();
            }
            k.paint(c.steel, 0.6, 0.4);
            tubeX(k, 0, 0, 0.3, 0.62, 0.3, 12);
        }
        k.pop();
    }
    pipe(k, [s.r * 0.95, s.h * 0.4, 0], [s.r + 2.4, s.h * 0.4, 0], 0.3, c.steel);
    pipe(k, [s.r + 2.4, s.h * 0.4 + 0.3, 0], [s.r + 2.4, 0.1, 0], 0.3, c.steel);
    lamp(k, [0, s.h + 1.3, 0], [1, 0.3, 0.25, 1], 0.18);
}

export function energyTower({ s, disc, k, seg, low, pad, c }) {
    if (s.kind === 'vento') {
        disc(1.6);
        k.paint([0.88, 0.89, 0.9, 1], 0.2, 0.45);
        k.cyl(0.6, 0.28, 0.1, s.h, seg(18), { caps: false, bands: 2 });
        k.push([0, s.h, 0]);
        k.paint([0.88, 0.89, 0.9, 1], 0.2, 0.45);
        k.box([0.2, 0.3, 0], [1.3, 0.42, 0.48], low ? 0 : 0.6);
        k.sphere([1.65, 0.3, 0], 0.4, 14, 9);
        for (let b = 0; b < 3; b++) {
            const a = (b * TAU) / 3 + 0.4,
                rows = [];
            for (let i = 0; i <= (low ? 3 : 7); i++) {
                const t = i / (low ? 3 : 7),
                    w = 0.38 * (1 - t * 0.78) * (t < 0.15 ? 0.5 + t * 3.3 : 1) + 0.04,
                    L = 0.3 + t * 4.3,
                    tw = (1 - t) * 0.5;
                rows.push(
                    ring(8, 0.07, w, 0).map(([u, v]) => {
                        const v2 = v * Math.cos(tw) - u * Math.sin(tw),
                            u2 = u * Math.cos(tw) + v * Math.sin(tw);
                        return [
                            1.85 + u2,
                            0.3 + Math.cos(a) * L - Math.sin(a) * v2,
                            Math.sin(a) * L + Math.cos(a) * v2
                        ];
                    })
                );
            }
            k.paint([0.9, 0.91, 0.92, 1], 0.15, 0.45);
            smooth(k, rows, { capEnd: true });
        }
        k.pop();
        lamp(k, [-0.9, s.h + 0.8, 0], [1, 0.3, 0.25, 1], 0.12);
        return;
    }
    if (s.kind === 'geotermia') {
        pad(12, 7.2);
        block(k, [2, 0, 0], 5, 4.2, 3.2, 0.12, c.hull, 0.3, 1.6);
        windowBand(k, c, [4.5, 0, 0], [1, 0, 0], [0, 0, 1], 3, 2.2, 0.5, 0.6);
        hatch(k, 4.5, 0.85, -1.2, 0.9, 1.3, c);
        const rows = [];
        for (let i = 0; i <= (low ? 6 : 14); i++) {
            const t = i / (low ? 6 : 14),
                r = 2.5 * (1 - 0.4 * Math.sin(t * Math.PI * 0.82));
            rows.push(ring(seg(30), r, r, 0).map(([u, v]) => [u - 3.2, 0.1 + t * s.h, v]));
        }
        k.paint([0.76, 0.75, 0.72, 1], 0.1, 0.8);
        smooth(k, rows);
        k.paint(shade([0.76, 0.75, 0.72, 1], 0.5), 0.1, 0.9);
        k.push([-3.2, 0, 0]);
        k.cyl(2.5, 2.5, 0.1, 0.5, seg(30), { caps: false });
        k.cyl(2.05, 2.05, s.h - 0.2, s.h, seg(30), { caps: false });
        k.pop();
        pipe(k, [-0.7, 2.2, 0], [-0.5, 2.2, 0], 0.4, c.steel);
        pipe(k, [-0.6, 2.2, 0.9], [-0.6, 0.1, 0.9], 0.3, c.steel);
        pipe(k, [4.5, 1.2, 1.6], [6, 1.2, 1.6], 0.3, c.steel);
        lamp(k, [-3.2 + 2.1, s.h + 0.1, 0], [1, 0.3, 0.25, 1], 0.15);
        return;
    }
    for (let i = 0; i < 2; i++)
        for (let j = 0; j < 3; j++) {
            const x = (i - 0.5) * 3.2,
                z = (j - 1) * 2.6;
            k.push([x, 0, z]);
            k.paint(c.steel, 0.7, 0.35);
            k.cyl(0.09, 0.09, 0, 1.05, 6, { caps: true });
            k.push([0, 1.1, 0], [0, 0, 0.5]);
            k.paint([0.05, 0.08, 0.17, 1], 0.85, 0.12, 0.02);
            k.box([0, 0, 0], [1.3, 0.035, 1.15]);
            if (!low) {
                k.paint(c.steel, 0.6, 0.4);
                for (const w of [-0.58, 0, 0.58]) k.box([0, 0.04, w], [1.3, 0.008, 0.012]);
            }
            k.pop();
            k.pop();
        }
}

export function spheres({ pad, s, k, c, seg, low }) {
    pad(s.n * s.r * 2.5 + 1, s.r * 2.5 + 0.6);
    for (let i = 0; i < s.n; i++) {
        const x = (i - (s.n - 1) / 2) * s.r * 2.5,
            y = s.r + 1.2;
        k.paint(c.steel, 0.6, 0.4);
        for (let a = 0; a < 6; a++) {
            const t = (a * TAU) / 6;
            k.beam(
                [x + Math.cos(t) * s.r * 0.95, 0.1, Math.sin(t) * s.r * 0.95],
                [x + Math.cos(t) * s.r * 0.78, y, Math.sin(t) * s.r * 0.78],
                0.08
            );
        }
        k.paint(c.hull, 0.3, 0.4);
        k.sphere([x, y, 0], s.r, seg(28), seg(18));
        k.paint(c.trim, 0.3, 0.5);
        k.push([x, y, 0]);
        k.torus(s.r + 0.02, 0.07, seg(28), 4);
        k.pop();
        if (!low) {
            k.paint(c.accent, 0.2, 0.45);
            k.push([x, y, 0]);
            k.torus(s.r * 0.7, 0.05, 24, 4, TAU, 0, 0, TAU);
            k.pop();
            k.paint(c.steel, 0.6, 0.4);
            k.beam([x + s.r * 0.6, y + s.r * 0.8, 0], [x + s.r * 0.6, 0.1, s.r * 0.6], 0.03);
        }
    }
    pipe(
        k,
        [(-(s.n - 1) / 2) * s.r * 2.5, 0.9, s.r * 0.95],
        [((s.n - 1) / 2) * s.r * 2.5, 0.9, s.r * 0.95],
        0.2,
        c.steel
    );
}

export function shed({ pad, s, k, c, rrect, low }) {
    // Hydroponic hall: a faceted glazed vault on a low wall, with frames on every edge and grow lights.
    pad(s.w + 1, s.len + 1);
    const n = 5,
        sec = Array.from({ length: n + 1 }, (_, i) => {
            const a = (i / n) * Math.PI;
            return [(Math.cos(a) * s.w) / 2, 0.55 + Math.sin(a) * (s.h - 0.55)];
        });
    k.paint(c.hull, 0.1, 0.65);
    k.extrude(rrect(s.w + 0.1, s.len + 0.1, 0.3, 2), 0.06, 0.55);
    k.paint([0.16, 0.26, 0.12, 1], 0, 0.9);
    for (const x of [-0.25, 0.25]) k.box([x * s.w, 0.7, 0], [s.w * 0.16, 0.16, s.len / 2 - 0.5]);
    if (!low) {
        k.paint([0.3, 0.5, 0.2, 1], 0, 0.8);
        for (const x of [-0.25, 0.25])
            for (let z = -s.len / 2 + 0.8; z < s.len / 2 - 0.5; z += 0.5)
                k.sphere([x * s.w, 0.85, z], 0.2, 8, 4, 0, Math.PI / 2);
        k.paint([0.95, 0.45, 0.9, 1], 0, 0.5, 1.5);
        for (const x of [-0.25, 0.25]) k.box([x * s.w, s.h * 0.8, 0], [0.05, 0.03, s.len / 2 - 0.6]);
    }
    const Z = j => -s.len / 2 + (j * s.len) / s.bays;
    k.paint(c.glass, 0.85, 0.08, 0.26);
    for (let j = 0; j < s.bays; j++)
        for (let i = 0; i < n; i++) {
            const [x0, y0] = sec[i],
                [x1, y1] = sec[i + 1];
            k.quad([x0, y0, Z(j)], [x1, y1, Z(j)], [x1, y1, Z(j + 1)], [x0, y0, Z(j + 1)]);
        }
    for (const z of [-s.len / 2, s.len / 2])
        for (let i = 0; i < n; i++) k.tri([0, 0.55, z], sec[i].concat(z), sec[i + 1].concat(z));
    k.paint(c.steel, 0.6, 0.4);
    for (let j = 0; j <= s.bays; j++)
        for (let i = 0; i < n; i++) k.beam([...sec[i], Z(j)], [...sec[i + 1], Z(j)], 0.06);
    for (let i = 0; i <= n; i++) k.beam([...sec[i], -s.len / 2], [...sec[i], s.len / 2], 0.05);
    k.paint(c.hull, 0.1, 0.65);
    k.box([s.w / 2 + 0.4, 0.95, s.len * 0.3], [0.5, 0.85, 0.7]);
    hatch(k, s.w / 2 + 0.9, 0.85, s.len * 0.3, 0.8, 1.25, c);
}

export function hangar({ pad, s, k, c, low, seg }) {
    pad(s.len + 1.2, s.r * 2 + 1.2);
    k.push([0, 0.1, 0], [0, Math.PI / 2, 0]);
    k.paint(c.hull, 0.3, 0.5);
    shell(
        k,
        -s.len / 2,
        s.len / 2,
        () => s.r,
        () => s.r,
        low ? 4 : 10,
        seg(28),
        0
    );
    k.paint(c.steel, 0.6, 0.4);
    for (let i = 0; i <= 5; i++) {
        const z = (i / 5 - 0.5) * s.len;
        sweep(
            k,
            arch(low ? 8 : 18, s.r + 0.08, s.r + 0.08).map(([x, y]) => [x, y, z]),
            0.1,
            5,
            { capEnd: false }
        );
    }
    k.pop();
    for (const dir of [-1, 1]) {
        const pts = arch(seg(24), s.r * 0.99, s.r * 0.99).map(([z, y]) => [(dir * s.len) / 2, 0.1 + y, z]),
            mid = [(dir * s.len) / 2, 0.1, 0];
        k.paint(dir > 0 ? c.dark : c.hull, 0.4, 0.5);
        for (let j = 0; j + 1 < pts.length; j++) k.tri(mid, pts[j], pts[j + 1]);
        if (dir > 0 && !low) {
            k.paint(c.steel, 0.6, 0.4);
            for (let z = -s.r * 0.7; z <= s.r * 0.7 + 1e-6; z += s.r * 0.35)
                k.box(
                    [s.len / 2 + 0.03, 0.1 + Math.sqrt(Math.max(0, s.r * s.r - z * z)) * 0.5, z],
                    [0.03, Math.sqrt(Math.max(0, s.r * s.r - z * z)) * 0.48, 0.04]
                );
            k.paint(c.accent, 0.2, 0.5, 0.3);
            k.box([s.len / 2 + 0.05, s.r * 0.86, 0], [0.03, 0.08, s.r * 0.55]);
        }
    }
    lamp(k, [s.len / 2 + 0.1, s.r + 0.15, 0], [1, 0.7, 0.3, 1], 0.12);
}

export function containers({ pad, s, k, c, seg, low }) {
    // Cargo yard: pressurised canisters on racks, in muted colours with bands, under a gantry crane.
    const tints = [
            [0.42, 0.24, 0.17, 1],
            [0.22, 0.27, 0.32, 1],
            [0.46, 0.39, 0.22, 1],
            [0.26, 0.3, 0.21, 1],
            [0.38, 0.38, 0.36, 1],
            [0.33, 0.24, 0.22, 1]
        ],
        X = 3.2,
        Zs = 1.45;
    pad(s.cols * X + 1.6, s.rows * Zs * 2 + 1.4);
    for (let i = 0; i < s.rows; i++) {
        const z0 = (i - (s.rows - 1) / 2) * Zs * 2;
        k.paint(c.steel, 0.6, 0.45);
        for (const sd of [-1, 1]) k.box([0, 0.3, z0 + sd * 0.55], [(s.cols * X) / 2, 0.06, 0.05]);
        for (let j = 0; j <= s.cols; j++) {
            const x = (j - s.cols / 2) * X;
            for (const sd of [-1, 1]) k.box([x, 0.17, z0 + sd * 0.55], [0.06, 0.17, 0.06]);
        }
        for (let j = 0; j < s.cols; j++)
            for (let q = 0; q < 1 + (hash(i, j) < 0.55 ? 1 : 0); q++) {
                const x = (j - (s.cols - 1) / 2) * X,
                    y = 0.98 + q * 1.22,
                    col = tints[s.colors[(i * 3 + j + q) % 5]];
                k.push([x, y, z0], [0, 0, -Math.PI / 2]);
                k.paint(col, 0.35, 0.55);
                k.cyl(0.6, 0.6, -1.35, 1.35, seg(14), { caps: true, bands: low ? 0 : 1 });
                if (!low) {
                    k.paint(c.hull, 0.3, 0.5);
                    for (const e of [-1, 1])
                        k.cyl(0.62, 0.62, e * 1.35 - 0.1, e * 1.35 + 0.02 * e, 14, { caps: false });
                    k.paint(shade(col, 0.55), 0.3, 0.6);
                    k.cyl(0.62, 0.62, -0.15, 0.15, 14, { caps: false });
                }
                k.pop();
            }
    }
    k.paint(c.steel, 0.6, 0.4);
    const gx = (s.cols * X) / 2 + 0.5,
        gz = s.rows * Zs + 0.5,
        gh = 3.6;
    for (const x of [-gx, gx]) {
        for (const z of [-gz, gz]) k.box([x, gh / 2, z], [0.12, gh / 2, 0.12]);
        k.box([x, gh + 0.05, 0], [0.14, 0.14, gz + 0.1]);
        k.box([x, 0.5, 0], [0.08, 0.08, gz]);
    }
    for (const z of [-gz, gz]) {
        k.box([0, gh + 0.1, z], [gx + 0.1, 0.1, 0.1]);
        k.box([0, gh + 0.5, z], [gx + 0.1, 0.08, 0.08]);
        if (!low) for (let x = -gx; x < gx - 0.1; x += 1.2) k.beam([x, gh + 0.1, z], [x + 1.2, gh + 0.5, z], 0.03);
    }
    k.paint(c.accent, 0.3, 0.5);
    k.box([gx * 0.3, gh + 0.3, 0], [0.5, 0.3, gz + 0.3]);
    k.paint(c.steel, 0.6, 0.4);
    k.beam([gx * 0.3, gh, 0], [gx * 0.3, 2.6, 0], 0.015);
}
