/** Panels, reactors, radiators and accumulators. */
import { GREEN, RED, WHITE } from '../kit.js';
import { coil, radiator, solarWing } from '../parts.js';
import { a0, around, FLARE, MIRROR, strut, tip } from './parts.js';

// Energy
export function pannelli(k, d, L, R) {
    strut(k, 0.2, R * 0.35);
    k.steel();
    k.cyl(0.1, 0.1, 0.2, L, 8);
    for (const f of [0.42, 0.8]) {
        k.push([0, L * f, 0]);
        for (const sx of [1, -1]) {
            k.steel();
            k.beam([0, 0, 0], [sx * 0.5, 0, 0], 0.04);
            k.push([sx * (0.5 + R * 0.9), 0, 0]);
            solarWing(k, R * 1.8, L * 0.3, [Math.round(R * 2.2), 2]);
            k.pop();
        }
        k.pop();
    }
    tip(k, L + 0.1, RED, 1);
}

export function toroFusione(k, d, L, R) {
    const y = L * 0.55,
        Rr = R * 0.72,
        seg = k.style.seg(32);
    strut(k, y - 0.3, R * 0.5);
    k.dark();
    k.cyl(R * 0.32, R * 0.32, y - 0.5, y + 0.5, k.style.seg(14));
    k.push([0, y, 0]);
    k.hull();
    k.torus(Rr, R * 0.22, seg, k.style.facets ? 6 : 10);
    around(8, a => {
        k.push([Math.cos(a) * Rr, 0, Math.sin(a) * Rr], [0, -a, Math.PI / 2]);
        coil(k, R * 0.27, -0.1, 0.1, 1, 0.05);
        k.pop();
    });
    k.glow(k.style.accent, 1.6);
    k.torus(Rr, R * 0.08, seg, 6);
    k.pop();
    around(
        3,
        a => {
            k.steel();
            k.beam([0, y, 0], [Math.cos(a) * Rr, y, Math.sin(a) * Rr], 0.05);
        },
        a0(d)
    );
    tip(k, y + 0.7, WHITE, 0.5);
}

export function radiatori(k, d, L, R) {
    strut(k, 0.2, R * 0.35);
    k.steel();
    k.cyl(0.12, 0.12, 0.2, L, 8);
    for (const sx of [1, -1]) {
        k.push([sx * R * 0.55, L * 0.55, 0]);
        radiator(k, R * 0.9, L * 0.82, 7, 0);
        k.pop();
    }
    tip(k, L + 0.1);
}

export function trallicioElettrico(k, d, L, R) {
    strut(k, 0.2, R * 0.4);
    k.steel();
    k.truss([0, 0.2, 0], [0, L * 0.8, 0], 0.2, 0.6, 0.03);
    for (let s = 0; s < 5; s++) {
        k.push([0, L * (0.82 + s * 0.03), 0]);
        k.paint([0.75, 0.72, 0.62, 1], 0.1, 0.4);
        k.cyl(R * (0.35 - s * 0.03), R * (0.35 - s * 0.03), -0.03, 0.03, 10);
        k.pop();
    }
    k.glow(k.style.accent, 2.2);
    k.sphere([0, L * 0.98, 0], R * 0.18, 10, 8);
    k.light([0, L, 0], WHITE, 0.12, 0);
}

export function accumulatori(k, d, L, R) {
    const w = R * 0.7,
        y0 = L * 0.12;
    strut(k, y0, R * 0.5);
    k.steel();
    for (const sx of [1, -1])
        for (const sz of [1, -1]) k.beam([sx * w, y0, sz * w * 0.6], [sx * w, L * 0.95, sz * w * 0.6], 0.05);
    for (let s = 0; s < 4; s++) {
        const y = y0 + ((L * 0.95 - y0) * (s + 0.5)) / 4;
        k.dark();
        k.box([0, y, 0], [w * 0.85, (L - y0) / 10, w * 0.5]);
        k.glow(k.style.accent, 1.4);
        k.box([0, y, w * 0.51], [w * 0.7, 0.03, 0.01]);
    }
    k.light([w, L * 0.95, 0], GREEN, 0.07, 0.7);
}

export function specchio(k, d, L, R) {
    strut(k, L * 0.35, R * 0.4);
    k.push([0, L * 0.4, 0]);
    k.paint(MIRROR, 0.95, 0.1);
    k.dish(R, R * 0.35, k.style.seg(28), 6);
    k.steel();
    around(3, a => k.beam([Math.cos(a) * R * 0.9, R * 0.32, Math.sin(a) * R * 0.9], [0, R * 1.1, 0], 0.03));
    k.glow(FLARE, 2.4);
    k.sphere([0, R * 1.1, 0], 0.14, 8, 6);
    k.pop();
    k.light([0, L * 0.4 + R * 1.15, 0], FLARE, 0.12, 0);
}
