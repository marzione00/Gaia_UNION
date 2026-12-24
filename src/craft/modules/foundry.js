/** Furnaces, hoppers, crushers and chimneys. */
import { AMBER, RED, TAU } from '../kit.js';
import { hazardBand, radiator } from '../parts.js';
import { around, FLARE, HOT, ORE, strut, tip } from './parts.js';

// Foundry
export function forno(k, d, L, R) {
    const seg = k.style.seg(18),
        r = R * 0.85,
        y0 = L * 0.1,
        y1 = L * 0.55;
    strut(k, y0, r);
    k.dark();
    k.cyl(r, r * 0.92, y0, y1, seg, { bands: 2 });
    for (const f of [0.3, 0.62]) {
        k.glow(HOT, 1.6);
        k.cyl(r * 1.01, r * 0.99, y0 + (y1 - y0) * f, y0 + (y1 - y0) * f + 0.12, seg, { caps: false });
    }
    k.steel();
    k.cyl(r * 0.92, r * 0.3, y1, y1 + r * 0.5, seg);
    k.dark();
    k.cyl(r * 0.22, r * 0.18, y1 + r * 0.5, L * 0.96, 10);
    k.glow(FLARE, 2);
    k.cyl(r * 0.2, r * 0.2, L * 0.96, L * 0.98, 10);
    k.flame([0, L, 0], FLARE, 0.5);
}

export function tramoggia(k, d, L, R) {
    const r = R * 0.9,
        y0 = L * 0.35;
    strut(k, 0.2, R * 0.4);
    k.steel();
    around(
        4,
        a =>
            k.beam(
                [Math.cos(a) * r * 0.5, 0.15, Math.sin(a) * r * 0.5],
                [Math.cos(a) * r * 0.8, y0 + 0.2, Math.sin(a) * r * 0.8],
                0.05
            ),
        TAU / 8
    );
    k.trim();
    k.cyl(r * 0.25, r, y0, L * 0.85, k.style.seg(14), { caps: false });
    k.cyl(r * 0.25, r, y0, L * 0.85, k.style.seg(14), { caps: false, outward: false });
    k.paint(ORE, 0.1, 0.9);
    k.sphere([0, L * 0.78, 0], r * 0.92, k.style.seg(14), 4, 0, Math.PI * 0.28);
    hazardBand(k, r * 1.01, L * 0.8, L * 0.86, k.style.seg(14));
    k.light([r, L * 0.86, 0], AMBER, 0.08, 1.5);
}

export function frantoio(k, d, L, R) {
    const w = R * 0.85,
        y0 = L * 0.15,
        h = L * 0.45;
    strut(k, y0, R * 0.5);
    k.dark();
    k.box([0, y0 + h / 2, 0], [w, h / 2, R * 0.5], 0.5, 4);
    for (const sz of [1, -1]) {
        k.push([0, y0 + h + 0.25, sz * R * 0.25], [0, 0, Math.PI / 2]);
        k.steel();
        k.cyl(0.28, 0.28, -w * 0.9, w * 0.9, 12, { bands: 3 });
        k.pop();
    }
    k.trim();
    k.push([w * 0.6, y0 + h, 0], [0, 0, -0.6]);
    k.box([0, L * 0.22, 0], [0.14, L * 0.24, 0.25]);
    k.pop();
    k.glow(HOT, 1.2);
    k.box([0, y0 + 0.2, R * 0.51], [w * 0.7, 0.06, 0.02]);
    k.light([-w, y0 + h, 0], AMBER, 0.08, 1.2);
}

export function camino(k, d, L, R) {
    const r = R * 0.45,
        seg = k.style.seg(14);
    strut(k, 0.25, r * 1.3);
    k.dark();
    k.cyl(r, r * 0.6, 0.25, L * 0.94, seg, { bands: 4 });
    hazardBand(k, r * 0.68, L * 0.78, L * 0.86, seg);
    k.glow(FLARE, 2.2);
    k.cyl(r * 0.58, r * 0.58, L * 0.94, L * 0.96, seg);
    k.flame([0, L + 0.2, 0], FLARE, 0.7);
    k.light([r * 0.7, L * 0.6, 0], RED, 0.08, 0.8);
}

export function radiatoriCaldi(k, d, L, R) {
    strut(k, L * 0.15, R * 0.4);
    k.steel();
    k.cyl(0.14, 0.14, L * 0.15, L, 8);
    for (const sx of [1, -1]) {
        k.push([sx * R * 0.55, L * 0.58, 0]);
        radiator(k, R * 0.9, L * 0.75, 6, 1.4);
        k.pop();
    }
    tip(k, L + 0.1, RED, 1);
}

export function colata(k, d, L, R) {
    const w = R * 0.5,
        y0 = L * 0.12;
    strut(k, y0, R * 0.5);
    k.dark();
    k.box([0, (y0 + L) / 2, 0], [w, (L - y0) / 2, w * 0.7], 0.6);
    for (let s = 0; s < 4; s++) {
        const y = y0 + ((L - y0) * (s + 0.6)) / 4.4;
        k.glow(HOT, 1.8);
        k.box([0, y, w * 0.71], [w * 0.7, 0.05, 0.02]);
        k.box([0, y, -w * 0.71], [w * 0.7, 0.05, 0.02]);
    }
    k.steel();
    k.box([0, L + 0.05, 0], [w * 1.1, 0.06, w * 0.8]);
    k.light([w, L + 0.1, 0], AMBER, 0.08, 1.4);
}
