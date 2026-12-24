/** Tanks, containers, silos and racks. */
import { AMBER, RED, TAU } from '../kit.js';
import { capsuleTank, radiator, tank } from '../parts.js';
import { a0, around, BOXES, ICE, strut } from './parts.js';

// Storage
export function serbatoi(k, d, L, R) {
    const n = 3,
        r = R * 0.42;
    strut(k, L * 0.85, R * 0.3);
    around(
        n,
        (a, s) => {
            const c = [Math.cos(a) * R * 0.55, L * (0.35 + 0.15 * (s % 2)), Math.sin(a) * R * 0.55];
            tank(k, c, r);
            k.steel();
            k.beam([0, c[1], 0], c, 0.05);
        },
        a0(d)
    );
    tank(k, [0, L * 0.85, 0], r * 0.7);
    k.light([0, L * 0.85 + r * 0.75, 0], AMBER, 0.08, 1);
}

export function container(k, d, L, R) {
    const y0 = L * 0.14,
        w = R * 0.3;
    strut(k, y0, R * 0.5);
    k.steel();
    k.box([0, y0, 0], [R * 0.7, 0.05, R * 0.5]);
    for (let i = 0; i < 2; i++)
        for (let j = 0; j < 2; j++)
            for (let s = 0; s < 3; s++) {
                k.paint(BOXES[(i * 5 + j * 3 + s) % BOXES.length], 0.4, 0.6);
                k.box(
                    [(i - 0.5) * w * 2.1, y0 + 0.05 + w * 0.62 * (s * 2 + 1), (j - 0.5) * w * 1.4],
                    [w, w * 0.6, w * 0.66],
                    0,
                    0
                );
            }
    k.light([R * 0.7, y0 + w * 4, 0], AMBER, 0.07, 1.2);
}

export function silo(k, d, L, R) {
    const r = R * 0.62,
        seg = k.style.seg(16),
        y0 = L * 0.14,
        y1 = L * 0.78;
    strut(k, y0, r);
    k.paint([0.78, 0.76, 0.72, 1], 0.35, 0.5);
    k.cyl(r, r, y0, y1, seg, { bands: 4 });
    k.steel();
    k.cyl(r, r * 0.2, y1, L * 0.98, seg);
    k.trim();
    k.cyl(r * 1.02, r * 1.02, y0 + 0.05, y0 + 0.2, seg, { caps: false });
    k.light([0, L, 0], RED, 0.08, 0.9);
}

export function rastrelliera(k, d, L, R) {
    const w = R * 0.7,
        y0 = L * 0.12,
        n = 3;
    strut(k, y0, R * 0.5);
    k.steel();
    for (const sx of [1, -1])
        for (const sz of [1, -1]) k.beam([sx * w, y0, sz * w * 0.5], [sx * w, L, sz * w * 0.5], 0.045);
    for (let s = 0; s < n; s++) {
        const y = y0 + ((L - y0) * (s + 0.5)) / n;
        k.steel();
        k.box([0, y - ((L - y0) / n) * 0.45, 0], [w, 0.03, w * 0.5]);
        k.paint(BOXES[(s * 2 + 1) % BOXES.length], 0.4, 0.6);
        k.box([-w * 0.45, y - 0.02, 0], [w * 0.42, ((L - y0) / n) * 0.35, w * 0.42]);
        k.paint(BOXES[(s * 3 + 2) % BOXES.length], 0.4, 0.6);
        k.box([w * 0.45, y - 0.05, 0], [w * 0.4, ((L - y0) / n) * 0.3, w * 0.4]);
    }
    k.light([w, L, 0], AMBER, 0.07, 1.1);
}

export function capsule(k, d, L, R) {
    strut(k, L * 0.12, R * 0.45);
    k.steel();
    k.box([0, L * 0.14, 0], [R * 0.75, 0.05, R * 0.3]);
    for (const x of [-1, 0, 1]) {
        k.push([x * R * 0.5, 0, 0]);
        capsuleTank(k, R * 0.24, L * 0.14 + R * 0.24, L * 0.9 - R * 0.24);
        k.pop();
    }
    k.light([0, L * 0.95, 0], AMBER, 0.07, 1);
}

export function criogenico(k, d, L, R) {
    const r = R * 0.55,
        c = L * 0.55;
    strut(k, c - r, r * 0.6);
    k.paint(ICE, 0.2, 0.35);
    k.sphere([0, c, 0], r, k.style.seg(18), Math.max(6, Math.round(k.style.seg(18) / 2)));
    around(
        4,
        a => {
            k.push([Math.cos(a) * r * 1.4, c, Math.sin(a) * r * 1.4], [0, -a, 0]);
            radiator(k, 0.06, r * 1.4, 2, 0);
            k.pop();
            k.steel();
            k.beam([Math.cos(a) * r, c, Math.sin(a) * r], [Math.cos(a) * r * 1.4, c, Math.sin(a) * r * 1.4], 0.04);
        },
        TAU / 8
    );
    k.accent(0.8);
    k.cyl(r * 1.01, r * 1.01, c - 0.05, c + 0.05, k.style.seg(18), { caps: false });
    k.light([0, c + r + 0.1, 0], [0.6, 0.85, 1, 1], 0.09, 0.5);
}
