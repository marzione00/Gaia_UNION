/** Laboratories, accelerators and vacuum chambers. */
import { AMBER, RED, TAU, WHITE } from '../kit.js';
import { coil, smallDish } from '../parts.js';
import { around, side, strut, tip } from './parts.js';

// Research
export function laboratorio(k, d, L, R) {
    const w = R * 0.75,
        z = R * 0.5,
        y0 = L * 0.14,
        y1 = L * 0.7;
    strut(k, y0, R * 0.5);
    k.hull();
    k.box([0, (y0 + y1) / 2, 0], [w, (y1 - y0) / 2, z], 0.4, 4);
    for (const sz of [1, -1])
        for (const f of [0.35, 0.7])
            k.windows([-w + 0.2, y0 + (y1 - y0) * f, sz * (z + 0.02)], Math.round((w * 2) / 0.3), 0.3);
    k.steel();
    k.cyl(R * 0.14, R * 0.14, y1, L * 0.85, 8);
    k.push([0, L * 0.85, 0]);
    smallDish(k, R * 0.35, 0.1);
    k.pop();
    k.trim();
    k.cyl(R * 0.2, R * 0.2, y1, y1 + 0.4, 10);
    k.push([w * 0.6, y1, 0]);
    k.cyl(R * 0.16, R * 0.16, 0, 0.5, 10);
    k.pop();
    side(k, w, y1);
}

export function bobine(k, d, L, R) {
    const r = R * 0.3;
    strut(k, 0.2, r * 1.4);
    k.dark();
    k.cyl(r, r, 0.2, L * 0.92, k.style.seg(12));
    coil(k, R * 0.62, L * 0.2, L * 0.85, Math.max(3, Math.round(L / 0.55)), 0.07);
    k.glow(k.style.accent, 2);
    k.sphere([0, L * 0.95, 0], r * 0.9, 12, 8);
    tip(k, L + 0.15, WHITE, 0.5);
}

export function acceleratore(k, d, L, R) {
    const y = L * 0.7,
        Rr = R * 0.95,
        seg = k.style.seg(36);
    strut(k, y, R * 0.4);
    k.push([0, y, 0]);
    k.steel();
    k.torus(Rr, 0.14, seg, 6);
    around(8, a => {
        k.push([Math.cos(a) * Rr, 0, Math.sin(a) * Rr], [0, -a, 0]);
        k.dark();
        k.box([0, 0, 0], [0.2, 0.22, 0.26]);
        k.accent(1.2);
        k.box([0, 0.23, 0], [0.16, 0.02, 0.2]);
        k.pop();
    });
    around(
        4,
        a => {
            k.steel();
            k.beam([0, 0, 0], [Math.cos(a) * Rr, 0, Math.sin(a) * Rr], 0.04);
        },
        TAU / 16
    );
    k.pop();
    k.light([Rr, y + 0.3, 0], k.style.accent, 0.09, 0.8);
    k.light([-Rr, y + 0.3, 0], k.style.accent, 0.09, 0.8);
}

export function braccio(k, d, L, R) {
    strut(k, 0.2, R * 0.35);
    k.steel();
    k.cyl(0.07, 0.05, 0.2, L * 0.95, 8);
    for (let s = 1; s <= 3; s++) k.box([0, (L * s) / 4, 0], [R * 0.3, 0.02, 0.02]);
    k.dark();
    k.box([0, L * 0.95, 0], [R * 0.22, R * 0.16, R * 0.22], 0, 2);
    k.push([0, L * 0.95 + R * 0.16, 0]);
    smallDish(k, R * 0.3, 0.08);
    k.pop();
    k.light([R * 0.3, L * 0.5, 0], RED, 0.07, 1.4);
    k.light([0, L + 0.1, 0], WHITE, 0.08, 0.9);
}

export function cameraVuoto(k, d, L, R) {
    const r = R * 0.62,
        c = L * 0.55;
    strut(k, c - r * 0.9, r * 0.6);
    k.hull();
    k.sphere([0, c, 0], r, k.style.seg(18), Math.max(6, Math.round(k.style.seg(18) / 2)));
    for (const n of [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 0, 1],
        [0, 0, -1],
        [0, 1, 0]
    ]) {
        k.push([n[0] * r * 0.9, c + n[1] * r * 0.9, n[2] * r * 0.9], [0, Math.atan2(-n[2], n[0]), -Math.acos(n[1])]);
        k.steel();
        k.cyl(r * 0.2, r * 0.2, 0, r * 0.4, 10);
        k.glow(k.style.window, 1.6);
        k.cyl(r * 0.14, r * 0.14, r * 0.4, r * 0.42, 10);
        k.pop();
    }
    k.accent(0.6);
    k.cyl(r * 1.01, r * 1.01, c - 0.06, c + 0.06, k.style.seg(18), { caps: false });
    k.light([0, c + r * 1.35, 0], WHITE, 0.08, 0.7);
}

export function campionatore(k, d, L, R) {
    strut(k, 0.2, R * 0.4);
    const P = [
        [0, 0.2, 0],
        [R * 0.55, L * 0.4, 0],
        [-R * 0.2, L * 0.72, 0],
        [R * 0.3, L * 0.95, 0]
    ];
    for (let s = 0; s + 1 < P.length; s++) {
        k.steel();
        k.beam(P[s], P[s + 1], 0.07 - s * 0.012);
        k.dark();
        k.sphere(P[s + 1], 0.13, 8, 6);
    }
    k.trim();
    for (const sz of [1, -1]) k.beam(P[3], [P[3][0] + 0.25, P[3][1] + 0.2, sz * 0.15], 0.025);
    k.light(P[2], AMBER, 0.07, 1.5);
}
