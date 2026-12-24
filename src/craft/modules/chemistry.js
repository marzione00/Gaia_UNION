/** Columns, spheres, reactors and exchangers. */
import { AMBER, RED } from '../kit.js';
import { capsuleTank, hazardBand, pipe, tank } from '../parts.js';
import { a0, around, cap, FLARE, strut } from './parts.js';

// Chemistry
export function colonna(k, d, L, R) {
    const r = R * 0.38,
        seg = k.style.seg(14);
    strut(k, 0.25, r * 1.4);
    k.hull();
    k.cyl(r, r, 0.25, L * 0.9, seg, { bands: Math.max(2, Math.round(L / 0.8)) });
    cap(k, r, L * 0.9, seg);
    for (let y = 0.7; y < L * 0.85; y += 0.65) {
        k.push([0, y, 0]);
        k.trim();
        k.torus(r * 1.04, 0.035, seg, 4);
        k.pop();
    }
    pipe(
        k,
        [
            [r * 1.6, 0.3, 0],
            [r * 1.6, L * 0.7, 0],
            [r * 1.05, L * 0.78, 0]
        ],
        0.06
    );
    k.light([0, L * 0.9 + r * 0.4, 0], RED, 0.08, 0.9);
}

export function sfere(k, d, L, R) {
    const r = R * 0.48;
    strut(k, L * 0.9, R * 0.3);
    tank(k, [R * 0.45, L * 0.32, 0], r);
    tank(k, [-R * 0.45, L * 0.32, 0], r);
    tank(k, [0, L * 0.74, 0], r * 0.9);
    k.steel();
    k.beam([R * 0.45, L * 0.32, 0], [-R * 0.45, L * 0.32, 0], 0.05);
    k.light([0, L * 0.74 + r * 0.95, 0], AMBER, 0.08, 1.1);
}

export function torcia(k, d, L, R) {
    strut(k, 0.2, R * 0.4);
    k.steel();
    k.truss([0, 0.2, 0], [0, L * 0.9, 0], 0.16, 0.55, 0.03);
    k.dark();
    k.cyl(0.12, 0.1, L * 0.5, L * 0.92, 8);
    hazardBand(k, 0.14, L * 0.85, L * 0.9, 10);
    k.glow(FLARE, 2.4);
    k.sphere([0, L * 0.94, 0], 0.12, 8, 6);
    k.flame([0, L + 0.25, 0], FLARE, 0.9);
}

export function reattoreChimico(k, d, L, R) {
    const r = R * 0.6,
        y0 = L * 0.2;
    strut(k, y0, r);
    capsuleTank(k, r, y0 + r, L - r);
    hazardBand(k, r * 1.02, y0 + r + 0.2, y0 + r + 0.45, k.style.seg(18));
    hazardBand(k, r * 1.02, L - r - 0.45, L - r - 0.2, k.style.seg(18));
    around(
        3,
        a =>
            pipe(
                k,
                [
                    [Math.cos(a) * r * 1.25, y0, Math.sin(a) * r * 1.25],
                    [Math.cos(a) * r * 1.25, L - r, Math.sin(a) * r * 1.25],
                    [Math.cos(a) * r * 0.6, L - r * 0.3, Math.sin(a) * r * 0.6]
                ],
                0.06
            ),
        a0(d)
    );
    k.light([0, L + 0.05, 0], AMBER, 0.08, 1.2);
}

export function fascio(k, d, L, R) {
    strut(k, 0.2, R * 0.5);
    const n = 5;
    for (let p = 0; p < n; p++) {
        const x = (p - (n - 1) / 2) * R * 0.28,
            bend = (p % 2 ? 1 : -1) * R * 0.4;
        pipe(
            k,
            [
                [x, 0.15, 0],
                [x, L * (0.55 + 0.07 * p), 0],
                [x, L * (0.62 + 0.07 * p), bend],
                [x, L * 0.95, bend]
            ],
            0.07,
            p % 2 ? null : k.style.steel
        );
    }
    k.steel();
    k.box([0, L * 0.4, 0], [R * 0.75, 0.06, 0.12]);
    k.light([0, L * 0.97, R * 0.4], AMBER, 0.07, 1.3);
}

export function scambiatore(k, d, L, R) {
    const w = R * 0.8,
        y0 = L * 0.15;
    strut(k, y0, R * 0.5);
    k.steel();
    for (const sx of [1, -1]) k.beam([sx * w, y0, 0], [sx * w, L * 0.95, 0], 0.06);
    for (let s = 0; s < 3; s++) {
        const y = y0 + ((L * 0.95 - y0) * (s + 0.5)) / 3;
        k.push([0, y, 0], [0, 0, Math.PI / 2]);
        k.hull();
        k.cyl(R * 0.28, R * 0.28, -w, w, k.style.seg(14), { bands: 3 });
        k.pop();
    }
    pipe(
        k,
        [
            [w * 0.9, y0 + 0.3, R * 0.3],
            [w * 0.9, L * 0.9, R * 0.3]
        ],
        0.06
    );
    k.light([0, L, 0], RED, 0.07, 1);
}
