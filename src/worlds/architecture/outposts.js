/** The sealed outposts of the worlds without breathable air. */
import { hash, TAU } from '../../craft/kit.js';
import {
    arch,
    block,
    endCap,
    geodesic,
    hatch,
    lamp,
    mound,
    pipe,
    PLINTH,
    portholes,
    ring,
    shade,
    smooth,
    soil,
    sweep,
    tubeX,
    tubeZ,
    windowBand
} from './parts.js';

/** A sealed module on supports, with an airlock towards the street; «schermato» without portholes. */
export function sealedModule({ s, pad, k, c, seg, low }) {
    const L = s.len,
        r = s.r,
        y = r + 0.55,
        shield = s.type === 'schermato';
    pad(r * 2 + 1.4, L + 1.6);
    k.paint(c.steel, 0.6, 0.45);
    for (const z of [-L * 0.32, L * 0.32]) {
        k.box([0, 0.35, z], [r * 0.95, 0.3, 0.28]);
        k.box([0, 0.72, z], [r * 0.72, 0.12, 0.3]);
    }
    k.paint(c.hull, 0.2, 0.55);
    tubeZ(k, 0, y, -L / 2, L / 2, r, seg(28), s.bands);
    for (const dir of [-1, 1]) endCap(k, 0, y, (dir * L) / 2, r, r * 0.42, dir, seg(24));
    k.paint(c.trim, 0.3, 0.5);
    for (const z of [-L / 2, L / 2]) tubeZ(k, 0, y, z - 0.14, z + 0.14, r + 0.05, seg(28), 0, true);
    if (!low) {
        k.paint(c.accent, 0.2, 0.45);
        tubeZ(k, 0, y, -L / 2 + 0.7, -L / 2 + 0.95, r + 0.025, seg(28));
    }
    if (!shield) {
        portholes(k, r - 0.03, y + 0.25, -L / 2 + 1.4, L / 2 - 1.4, 1, c);
        portholes(k, -r + 0.03, y + 0.25, -L / 2 + 1.4, L / 2 - 1.4, -1, c);
    }
    // Airlock towards the street: a short tube across the module, with a hatch on its end and steps.
    const ax = r + (shield ? 2.1 : 1.35),
        ay = y - 0.3;
    k.paint(c.hull, 0.2, 0.55);
    tubeX(k, ay, 0, 0, ax, 0.78, seg(18));
    k.paint(c.trim, 0.3, 0.5);
    tubeX(k, ay, 0, ax - 0.32, ax - 0.12, 0.84, seg(18));
    hatch(k, ax, ay, 0, 0.72, 1.1, c);
    k.paint(c.steel, 0.6, 0.45);
    for (let i = 0; i < 3; i++)
        k.box(
            [ax + 0.25 + i * 0.3, ((ay - 0.55) * (1 - i / 3)) / 2, 0],
            [0.16, ((ay - 0.55) * (1 - i / 3)) / 2 + 0.04, 0.5]
        );
    if (s.roof === 'radiatore') {
        k.paint(c.steel, 0.6, 0.4);
        k.box([0, y + r + 0.2, 0], [0.08, 0.22, L * 0.3]);
        k.paint([0.88, 0.89, 0.9, 1], 0.25, 0.45);
        for (const sd of [-1, 1]) k.box([sd * 1, y + r + 0.42, 0], [0.85, 0.025, L * 0.28]);
        if (!low) {
            k.paint(c.steel, 0.6, 0.4);
            for (const sd of [-1, 1])
                for (let zz = -L * 0.28; zz <= L * 0.28 + 1e-6; zz += L * 0.14)
                    k.box([sd * 1, y + r + 0.45, zz], [0.86, 0.02, 0.03]);
        }
    } else if (s.roof === 'tubi') {
        for (const x of [-0.45, 0.45])
            pipe(k, [x, y + r * 0.93, -L / 2 + 0.5], [x, y + r * 0.93, L / 2 - 0.5], 0.11, c.steel);
        k.paint(c.dark, 0.5, 0.5);
        k.box([0, y + r + 0.15, L * 0.2], [0.7, 0.25, 0.5]);
    } else {
        k.paint(c.steel, 0.7, 0.35);
        k.cyl(0.12, 0.08, y + r - 0.1, y + r + 2.2, 8, { caps: true });
        k.push([0, y + r + 2.2, 0], [0, 0, -0.6]);
        k.paint([0.9, 0.9, 0.92, 1], 0.3, 0.45);
        k.dish(0.6, 0.2, seg(24), 4);
        k.pop();
        lamp(k, [0, y + r + 2.5, 0], [1, 0.3, 0.25, 1]);
    }
    if (shield) {
        soil(k, c);
        mound(k, [-0.2, 0, 0], r * 2 + 0.3, L / 2 + 1.1, y + r + 0.25, L);
    }
}

export function hub({ disc, s, k, c, seg, low }) {
    disc(s.r + 1.2);
    k.paint(c.hull, 0.2, 0.55);
    k.cyl(s.r + 0.15, s.r + 0.15, 0.1, 1.2, seg(40), { caps: false, bands: 2 });
    k.paint(c.trim, 0.3, 0.5);
    k.cyl(s.r + 0.25, s.r + 0.25, 1.1, 1.3, seg(40), { caps: false });
    if (!low)
        for (let i = 0; i < 16; i++) {
            const a = ((i + 0.5) * TAU) / 16;
            k.push([Math.cos(a) * (s.r + 0.16), 0.65, Math.sin(a) * (s.r + 0.16)], [0, -a, 0]);
            k.paint(c.window, 0.7, 0.25, 1);
            k.box([0, 0, 0], [0.03, 0.18, 0.35]);
            k.pop();
        }
    geodesic(k, [0, 1.2, 0], s.r, low ? 2 : 4, 0.55, true, c, 0.25);
    for (let i = 0; i < s.locks; i++) {
        const a = ((i + 0.5) * TAU) / s.locks;
        k.push([Math.cos(a) * (s.r - 0.3), 0, -Math.sin(a) * (s.r - 0.3)], [0, a, 0]);
        k.paint(c.hull, 0.2, 0.55);
        tubeX(k, 1.05, 0, 0, 2.6, 0.95, seg(18));
        k.paint(c.trim, 0.3, 0.5);
        tubeX(k, 1.05, 0, 2.3, 2.5, 1.02, seg(18));
        hatch(k, 2.62, 0.95, 0, 0.85, 1.3, c);
        k.paint(c.steel, 0.6, 0.4);
        k.box([1.4, 0.08, 0], [1.3, 0.08, 0.9]);
        k.pop();
    }
    // Control tower behind, with a lit ring of windows and a beacon.
    k.push([-s.r - 0.6, 0, 0]);
    k.paint(c.hull, 0.2, 0.55);
    k.cyl(1.3, 0.95, 0.1, s.tower, seg(18), { caps: false, bands: 3 });
    k.paint(c.dark, 0.4, 0.5);
    k.cyl(1.4, 1.4, s.tower, s.tower + 0.25, seg(20), { caps: true });
    k.paint(c.glass, 0.85, 0.08, 0.5);
    k.cyl(1.45, 1.55, s.tower + 0.25, s.tower + 1.2, seg(20), { caps: false });
    k.paint(c.hull, 0.2, 0.55);
    k.cyl(1.6, 1.1, s.tower + 1.2, s.tower + 1.6, seg(20), { caps: true });
    k.paint(c.steel, 0.7, 0.35);
    k.cyl(0.07, 0.05, s.tower + 1.6, s.tower + 3.2, 6, { caps: true });
    lamp(k, [0, s.tower + 3.3, 0], [1, 0.3, 0.25, 1], 0.16);
    k.pop();
}

export function dome({ disc, s, k, c, seg, low }) {
    disc(s.r + 0.5);
    k.paint(c.hull, 0.2, 0.55);
    k.cyl(s.r + 0.12, s.r + 0.12, 0.1, 0.85, seg(32), { caps: false, bands: 1 });
    geodesic(k, [0, 0.85, 0], s.r, low ? 2 : 3, s.glass, true, c, 0.2);
    k.paint(c.hull, 0.2, 0.55);
    tubeX(k, 0.95, 0, s.r - 0.5, s.r + s.lock, 0.82, seg(16));
    k.paint(c.trim, 0.3, 0.5);
    tubeX(k, 0.95, 0, s.r + s.lock - 0.3, s.r + s.lock - 0.1, 0.88, seg(16));
    hatch(k, s.r + s.lock + 0.02, 0.9, 0, 0.8, 1.25, c);
    k.paint(c.steel, 0.6, 0.4);
    for (const z of [-1.2, 1.2]) {
        k.push([-s.r - 0.5, 0, z]);
        k.cyl(0.5, 0.5, 0, 1.7, seg(14), { caps: false });
        k.sphere([0, 1.7, 0], 0.5, seg(14), 4, 0, Math.PI / 2);
        k.pop();
    }
    pipe(k, [-s.r - 0.5, 1.2, -1.2], [-s.r + 0.1, 1.2, -1.2], 0.09, c.steel);
}

export function stack({ disc, s, k, c, seg, low }) {
    disc(s.r + 1.3);
    k.paint(c.steel, 0.7, 0.35);
    k.truss([s.r + 0.55, 0.1, 0], [s.r + 0.55, s.levels * 2.6 + 0.3, 0], 0.32, 1.3, 0.05);
    for (let i = 0; i < s.levels; i++) {
        const y0 = 0.1 + i * 2.6;
        k.paint(c.hull, 0.2, 0.55);
        k.cyl(s.r, s.r, y0, y0 + 2.35, seg(24), { caps: true, bands: 1 });
        k.paint(c.trim, 0.3, 0.5);
        k.cyl(s.r + 0.07, s.r + 0.07, y0 + 2.35, y0 + 2.6, seg(24), { caps: true });
        if (!low)
            for (let a = 0; a < 6; a++) {
                const t = (a * TAU) / 6 + i * 0.5;
                k.push([Math.cos(t) * (s.r - 0.02), y0 + 1.3, Math.sin(t) * (s.r - 0.02)], [0, -t, -Math.PI / 2]);
                k.paint(c.dark, 0.6, 0.4);
                k.cyl(0.22, 0.22, 0, 0.06, 10, { caps: true });
                k.paint(hash(i, a) < 0.7 ? c.window : c.glass, 0.7, 0.25, hash(i, a) < 0.7 ? 1 : 0.05);
                k.cyl(0.16, 0.16, 0.06, 0.08, 10, { caps: true });
                k.pop();
            }
        if (s.platform && i === s.levels - 1) {
            k.paint(c.steel, 0.6, 0.4);
            k.cyl(s.r + 0.9, s.r + 0.9, y0 + 2.6, y0 + 2.72, seg(24), { caps: true });
        }
    }
    geodesic(k, [0, 0.1 + s.levels * 2.6, 0], s.r * 0.92, 2, 0.6, true, c, 0.2);
    hatch(k, s.r - 0.06, 0.85, 0, 0.8, 1.25, c);
}

export function greenhouse({ pad, s, k, low, c }) {
    pad(s.r * 2 + 0.7, s.len + 0.7);
    k.paint([0.16, 0.26, 0.12, 1], 0, 0.9);
    for (const x of [-0.6, 0.6]) k.box([x * s.r, 0.3, 0], [s.r * 0.28, 0.18, s.len / 2 - 0.5]);
    if (!low) {
        k.paint([0.36, 0.55, 0.22, 1], 0, 0.8);
        for (const x of [-0.6, 0.6])
            for (let z = -s.len / 2 + 0.8; z < s.len / 2 - 0.6; z += 0.55)
                k.sphere([x * s.r, 0.55, z], 0.22, 8, 4, 0, Math.PI / 2);
        k.paint([0.95, 0.45, 0.9, 1], 0, 0.5, 1.6);
        for (const x of [-0.6, 0.6]) k.box([x * s.r, s.r * 0.8, 0], [0.05, 0.03, s.len / 2 - 0.7]);
    }
    k.paint(c.glass, 0.85, 0.06, 0.18);
    tubeZ(k, 0, 0.12, -s.len / 2, s.len / 2, s.r, low ? 8 : 16);
    k.paint(c.hull, 0.2, 0.55);
    for (let i = 0; i <= s.ribs; i++) {
        const z = -s.len / 2 + (i * s.len) / s.ribs;
        tubeZ(k, 0, 0.12, z - 0.08, z + 0.08, s.r + 0.05, low ? 8 : 16);
    }
    for (const dir of [-1, 1]) {
        const pts = arch(low ? 6 : 12, s.r + 0.06, s.r + 0.06).map(([x, y]) => [x, 0.12 + y, dir * (s.len / 2 + 0.1)]);
        k.paint(c.hull, 0.2, 0.55);
        for (let j = 0; j + 1 < pts.length; j++) k.tri([0, 0.12, dir * (s.len / 2 + 0.1)], pts[j], pts[j + 1]);
    }
    k.paint(c.hull, 0.2, 0.55);
    k.box([s.r + 0.35, 0.85, s.len * 0.3], [0.45, 0.75, 0.6]);
    hatch(k, s.r + 0.8, 0.8, s.len * 0.3, 0.75, 1.2, c);
}

export function radiators({ pad, s, k, c, low }) {
    pad(3, s.n * 1.1 + 0.8);
    pipe(k, [0, 0.55, -s.n * 0.55], [0, 0.55, s.n * 0.55], 0.16, c.steel);
    for (let i = 0; i < s.n; i++) {
        const z = (i - (s.n - 1) / 2) * 1.1;
        k.paint(c.steel, 0.7, 0.35);
        k.box([0, 0.5, z], [0.1, 0.42, 0.1]);
        k.paint([0.9, 0.91, 0.92, 1], 0.25, 0.4);
        k.box([0, 0.95 + s.h / 2, z], [1.25, s.h / 2, 0.03]);
        if (!low) {
            k.paint(c.steel, 0.6, 0.4);
            for (let yy = 1.1; yy < s.h + 0.8; yy += 0.42) k.box([0, yy, z], [1.27, 0.015, 0.045]);
            k.box([0, 0.95 + s.h / 2, z], [0.04, s.h / 2 + 0.02, 0.05]);
        }
    }
}

export function solarField({ k, c, s, low }) {
    soil(k, c);
    k.box([0, -PLINTH / 2, 0], [s.rows * 1.6, PLINTH / 2, s.cols * 1.3]);
    for (let i = 0; i < s.rows; i++)
        for (let j = 0; j < s.cols; j++) {
            const x = (i - (s.rows - 1) / 2) * 3.2,
                z = (j - (s.cols - 1) / 2) * 2.6;
            k.paint(c.steel, 0.7, 0.35);
            k.push([x, 0, z]);
            k.cyl(0.09, 0.09, 0, 1.05, 6, { caps: true });
            k.push([0, 1.1, 0], [0, 0, s.tilt]);
            k.paint([0.05, 0.08, 0.17, 1], 0.85, 0.12, 0.02);
            k.box([0, 0, 0], [1.3, 0.035, 1.15]);
            if (!low) {
                k.paint(c.steel, 0.6, 0.4);
                for (let u = -1; u <= 1.01; u += 0.5) k.box([u * 1.25, 0.04, 0], [0.012, 0.008, 1.15]);
                for (const w of [-0.58, 0, 0.58]) k.box([0, 0.04, w], [1.3, 0.008, 0.012]);
            }
            k.pop();
            k.pop();
        }
}

export function reactor({ k, c, s, seg }) {
    soil(k, c);
    mound(k, [0, 0, 0], s.r + 2.2, s.r + 2.2, s.h * 0.62, 3);
    k.paint(c.hull, 0.2, 0.5);
    k.cyl(s.r, s.r, 0, s.h, seg(28), { caps: false, bands: 2 });
    k.sphere([0, s.h, 0], s.r, seg(28), 7, 0, Math.PI / 2);
    k.paint(c.accent, 0.2, 0.45);
    k.cyl(s.r + 0.02, s.r + 0.02, s.h * 0.72, s.h * 0.72 + 0.18, seg(28), { caps: false });
    k.paint([0.9, 0.91, 0.92, 1], 0.25, 0.4);
    for (const sd of [-1, 1]) {
        k.box([0, s.h * 0.75, sd * (s.r + 1.45)], [1, s.h * 0.32, 0.035]);
        k.paint(c.steel, 0.6, 0.4);
        k.box([0, s.h * 0.75, sd * (s.r + 0.55)], [0.08, 0.08, 0.9]);
        k.paint([0.9, 0.91, 0.92, 1], 0.25, 0.4);
    }
    k.paint(c.hull, 0.2, 0.55);
    k.box([s.r + 0.9, 0.8, 0], [1, 0.8, 0.8]);
    hatch(k, s.r + 1.9, 0.8, 0, 0.8, 1.25, c);
    lamp(k, [0, s.h + s.r + 0.1, 0], [1, 0.3, 0.25, 1], 0.15);
}

export function extractor({ pad, k, c, s, seg, low }) {
    pad(9, 6.5);
    k.paint(c.steel, 0.6, 0.45);
    for (const [x, z] of [
        [1, 1],
        [1, -1],
        [-1, 1],
        [-1, -1]
    ])
        k.beam([2.4 + x * 0.8, 0.1, z * 0.8], [2.4 + x * 0.6, s.h * 0.55, z * 0.6], 0.09);
    k.paint(c.hull, 0.3, 0.55);
    k.push([2.4, s.h * 0.55, 0]);
    k.cyl(0.3, 1.3, 0, 1.6, seg(14), { caps: true });
    k.pop();
    k.paint(c.dark, 0.5, 0.5);
    k.push([2.4, s.h * 0.55 - 0.5, 0]);
    k.cyl(0.25, 0.3, 0, 0.5, 8, { caps: false });
    k.pop();
    k.paint(c.steel, 0.7, 0.35);
    k.truss([1.6, s.h * 0.55 + 1.4, 0], [-1.2, s.h - 0.3, 0], 0.25, 1, 0.04);
    block(k, [-2.3, 0, 0], 3.2, 3.4, s.h - 0.7, 0.1, c.hull, 0.3, 1.4);
    windowBand(k, c, [-0.7, 0, 0], [1, 0, 0], [0, 0, 1], 2.4, s.h - 1.6, 0.5, 0.7);
    k.paint(c.dark, 0.4, 0.5);
    k.push([-3.1, 0, 0.8]);
    k.cyl(0.28, 0.24, s.h - 0.6, s.h + 1.6, 10, { caps: false });
    k.pop();
    lamp(k, [-3.1, s.h + 1.7, 0.8], [1, 0.55, 0.2, 1], 0.16);
    for (const z of [-2.5, 2.5]) {
        k.paint(c.steel, 0.6, 0.4);
        for (const x of [-3.3, -1.3]) k.box([x, 0.35, z], [0.15, 0.3, 0.5]);
        k.paint(c.hull, 0.2, 0.5);
        k.push([-2.3, 1.15, z], [0, 0, -Math.PI / 2]);
        k.capsule(0.75, -1.3, 1.3, seg(16), low ? 0 : 2);
        k.pop();
    }
    hatch(k, -0.68, 0.85, -0.9, 0.8, 1.25, c);
}

export function platform({ s, k, c, seg, low }) {
    if (s.organic) {
        soil(k, c);
        k.cyl(s.r * 0.8, s.r * 0.8, -PLINTH, 0.1, seg(18), { caps: true });
        const rows = [];
        for (let i = 0; i <= (low ? 6 : 12); i++) {
            const t = i / (low ? 6 : 12),
                z = (t - 0.5) * s.r * 2.1,
                w = Math.sin(t * Math.PI) ** 0.7 * s.r + 0.05;
            rows.push(ring(seg(24), w, 0.12, z, 0, 0.3 + Math.sin(t * Math.PI) * 0.1));
        }
        k.paint(c.hull, 0.05, 0.6);
        smooth(k, rows, { capStart: true, capEnd: true });
        if (!low) {
            k.paint(c.accent, 0, 0.4, 1.4);
            k.push([0, 0.45, 0]);
            k.torus(s.r * 0.55, 0.05, 36, 4);
            k.pop();
            k.paint(c.trim, 0.1, 0.7);
            sweep(
                k,
                [
                    [0, 0.43, -s.r * 1.02],
                    [0, 0.47, 0],
                    [0, 0.43, s.r * 1.02]
                ],
                0.07,
                6
            );
            for (let i = 1; i < 6; i++) {
                const z = (i / 6 - 0.5) * s.r * 2;
                for (const sd of [-1, 1])
                    sweep(
                        k,
                        [
                            [0, 0.45, z],
                            [sd * s.r * 0.45, 0.43, z + s.r * 0.12],
                            [sd * s.r * 0.8 * Math.sin((i / 6) * Math.PI), 0.4, z + s.r * 0.2]
                        ],
                        0.035,
                        5
                    );
            }
        }
        return;
    }
    soil(k, c);
    k.cyl(s.r + 0.4, s.r + 0.4, -PLINTH, 0.1, 8, { caps: true });
    k.paint(c.trim, 0.2, 0.7);
    k.cyl(s.r, s.r + 0.3, 0.1, 0.32, 8, { caps: true });
    k.paint(shade(c.trim, 0.75), 0.2, 0.8);
    k.cyl(s.r * 0.92, s.r * 0.92, 0.32, 0.34, 8, { caps: true });
    k.paint([0.85, 0.78, 0.2, 1], 0.1, 0.6, 0.08);
    k.push([0, 0.35, 0]);
    k.torus(s.r * 0.62, 0.06, 40, 3);
    k.pop();
    k.paint(c.dark, 0.2, 0.7);
    k.cyl(s.r * 0.4, s.r * 0.4, 0.34, 0.36, 24, { caps: true });
    for (let i = 0; i < 8; i++) {
        const a = ((i + 0.5) * TAU) / 8;
        lamp(
            k,
            [Math.cos(a) * s.r * 0.97, 0.42, Math.sin(a) * s.r * 0.97],
            i % 2 ? [1, 0.7, 0.3, 1] : [0.4, 1, 0.5, 1],
            0.12
        );
    }
    k.paint(c.steel, 0.5, 0.5);
    for (let i = 0; i < 3; i++) {
        const a = Math.PI * 0.7 + i * 0.3;
        k.push([Math.cos(a) * (s.r + 0.9), 0, Math.sin(a) * (s.r + 0.9)], [0, -a, 0]);
        k.box([0, 0.9, 0], [0.07, 0.9, 1.2]);
        if (!low) for (const z of [-1, 0, 1]) k.box([0, 0.9, z * 1.1], [0.12, 0.9, 0.06]);
        k.pop();
    }
    if (s.lander) {
        k.push([0, 0.36, 0], [0, 0.4, 0]);
        k.paint(c.steel, 0.6, 0.4);
        for (let i = 0; i < 4; i++) {
            const a = (i * TAU) / 4 + 0.785;
            k.beam([Math.cos(a) * 0.9, 1.25, Math.sin(a) * 0.9], [Math.cos(a) * 1.85, 0.05, Math.sin(a) * 1.85], 0.07);
            k.push([Math.cos(a) * 1.85, 0, Math.sin(a) * 1.85]);
            k.cyl(0.28, 0.28, 0, 0.06, 8, { caps: true });
            k.pop();
        }
        k.paint(c.dark, 0.6, 0.4);
        k.cyl(0.6, 0.32, 0.35, 1, 14, { caps: false });
        k.paint(c.hull, 0.2, 0.5);
        k.cyl(1.25, 1.05, 1, 2.1, seg(10), { caps: true, bands: 1 });
        k.cyl(1.05, 0.55, 2.1, 2.8, seg(10), { caps: true });
        k.paint(c.glass, 0.85, 0.08, 0.35);
        k.push([0.82, 2.35, 0], [0, 0, -0.6]);
        k.box([0, 0, 0], [0.05, 0.18, 0.38]);
        k.pop();
        k.paint(c.accent, 0.2, 0.45);
        k.cyl(1.27, 1.27, 1.6, 1.72, seg(10), { caps: false });
        lamp(k, [0, 2.9, 0], [1, 0.3, 0.25, 1], 0.12);
        k.pop();
    }
}

export function antenna({ pad, k, c, s, seg, low }) {
    pad(3.2, 3.2);
    k.paint(c.hull, 0.2, 0.55);
    k.cyl(1, 0.75, 0.12, s.h * 0.55, seg(16), { caps: true, bands: 1 });
    k.paint(c.steel, 0.7, 0.35);
    for (const z of [-0.55, 0.55]) k.box([0, s.h * 0.55 + 0.55, z], [0.22, 0.6, 0.07]);
    k.push([0, s.h, 0], [0, 0, -0.65]);
    k.paint([0.9, 0.9, 0.92, 1], 0.3, 0.45);
    k.dish(s.dish, s.dish * 0.3, seg(36), low ? 4 : 8);
    k.paint(c.steel, 0.6, 0.4);
    k.cyl(0.35, 0.35, -0.4, 0.05, 10, { caps: true });
    if (!low) {
        k.paint(c.steel, 0.7, 0.35);
        for (let i = 0; i < 3; i++) {
            const a = (i * TAU) / 3;
            k.beam(
                [Math.cos(a) * s.dish * 0.85, s.dish * 0.22, Math.sin(a) * s.dish * 0.85],
                [0, s.dish * 0.85, 0],
                0.03
            );
        }
        k.paint(c.dark, 0.5, 0.5);
        k.cyl(0.14, 0.1, s.dish * 0.8, s.dish * 0.98, 8, { caps: true });
    }
    k.pop();
    hatch(k, 0.98, 0.8, 0, 0.7, 1.1, c);
    lamp(k, [0, s.h + s.dish * 0.9, 0], [1, 0.3, 0.25, 1]);
}
