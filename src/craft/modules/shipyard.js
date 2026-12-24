/** Docks, cranes, hangars and workshops. */
import { AMBER, GREEN, RED, WHITE } from '../kit.js';
import { hangar } from '../parts.js';
import { a0, around, strut } from './parts.js';

// Shipyard
export function scalo(k, d, L, R) {
    const w = R * 0.85,
        z = R * 0.55,
        y0 = L * 0.1,
        n = Math.max(2, Math.round((L - y0) / 0.9));
    strut(k, y0, R * 0.6);
    k.steel();
    for (const sx of [1, -1]) for (const sz of [1, -1]) k.beam([sx * w, y0, sz * z], [sx * w, L, sz * z], 0.06);
    for (let i = 0; i <= n; i++) {
        const y = y0 + ((L - y0) * i) / n;
        for (const sz of [1, -1]) k.beam([-w, y, sz * z], [w, y, sz * z], 0.04);
        for (const sx of [1, -1]) k.beam([sx * w, y, -z], [sx * w, y, z], 0.04);
    }
    k.dark();
    k.beam([0, y0 + 0.25, 0], [0, L - 0.3, 0], 0.07);
    for (let i = 1; i < n; i++) {
        k.push([0, y0 + ((L - y0) * i) / n, 0]);
        k.trim();
        k.torus(w * 0.62, 0.045, 16, 4, Math.PI * 1.3, Math.PI * 0.35);
        k.pop();
    }
    around(
        3,
        (a, s) =>
            k.light(
                [Math.cos(a) * w * 0.6, y0 + (L - y0) * (0.3 + 0.2 * s), Math.sin(a) * z * 0.6],
                AMBER,
                0.08,
                2.6 + s * 0.7
            ),
        a0(d)
    );
    k.light([w, L, z], GREEN, 0.08, 0.9);
    k.light([-w, L, -z], RED, 0.08, 0.9);
}

export function gru(k, d, L, R) {
    const h = L * 0.82,
        arm = R * 1.6;
    strut(k, 0.3, R * 0.5);
    k.steel();
    k.truss([0, 0.3, 0], [0, h, 0], 0.22, 0.6, 0.035);
    k.truss([-arm * 0.35, h + 0.25, 0], [arm, h + 0.25, 0], 0.18, 0.55, 0.03);
    k.dark();
    k.box([-arm * 0.35 - 0.25, h + 0.25, 0], [0.3, 0.3, 0.3]);
    k.steel();
    k.beam([arm * 0.85, h + 0.1, 0], [arm * 0.85, h - L * 0.35, 0], 0.015);
    k.trim();
    k.box([arm * 0.85, h - L * 0.35 - 0.12, 0], [0.12, 0.12, 0.12]);
    k.light([arm, h + 0.45, 0], RED, 0.09, 1);
    k.light([0, h + 0.6, 0], WHITE, 0.09, 0.6);
}

export function bacino(k, d, L, R) {
    const w = R * 0.75,
        y0 = L * 0.1;
    strut(k, y0, R * 0.6);
    k.steel();
    for (const sx of [1, -1]) {
        k.box([sx * w, (y0 + L) / 2, 0], [0.12, (L - y0) / 2, 0.16], 0.5);
        for (let b = 1; b <= 4; b++) k.light([sx * w, y0 + ((L - y0) * b) / 4.5, 0.2], GREEN, 0.06, -b * 0.2);
    }
    k.box([0, y0 + 0.1, 0], [w, 0.1, 0.2]);
    k.hull();
    k.push([0, y0 + 0.2, 0]);
    k.capsule(w * 0.5, 0.4, L * 0.7 - y0, k.style.seg(14), 2);
    k.pop();
    k.glow(k.style.window, 1.6);
    k.cyl(w * 0.3, w * 0.3, y0 + 0.3, y0 + 0.38, 12);
    k.light([0, L, 0], WHITE, 0.1, 0.8);
}

export function hangarModulo(k, d, L, R) {
    const Lh = Math.max(1.2, L - 2.4),
        r = R * 0.7;
    strut(k, 0.25, r);
    k.push([0, 0.75 + Lh / 2, 0], [0, 0, Math.PI / 2]);
    hangar(k, r, Lh, 3, k.style.facets ? 6 : k.style.smooth ? 12 : 8);
    k.pop();
}

export function rampa(k, d, L, R) {
    const w = R * 0.5,
        y0 = L * 0.08;
    strut(k, y0, R * 0.5);
    k.steel();
    for (const sx of [1, -1]) {
        k.beam([sx * w, y0, 0], [sx * w, L, 0], 0.07);
        for (let b = 1; b <= 5; b++) k.light([sx * w, y0 + ((L - y0) * b) / 5, 0], AMBER, 0.05, -b * 0.15);
    }
    for (let i = 0; i <= 4; i++) k.beam([-w, y0 + ((L - y0) * i) / 4, 0], [w, y0 + ((L - y0) * i) / 4, 0], 0.04);
    k.hull();
    k.push([0, L * 0.55, 0.25]);
    k.cyl(w * 0.55, w * 0.2, 0, L * 0.3, k.style.seg(10));
    k.cyl(w * 0.55, w * 0.55, -L * 0.2, 0, k.style.seg(10), { caps: false });
    k.pop();
    k.flame([0, L * 0.55 - L * 0.25, 0.25], [0.6, 0.8, 1, 1], 0.4);
}

export function officina(k, d, L, R) {
    const w = R * 0.8,
        z = R * 0.55,
        y0 = L * 0.12,
        y1 = L * 0.62;
    strut(k, y0, R * 0.5);
    k.hull();
    k.box([0, (y0 + y1) / 2, 0], [w, (y1 - y0) / 2, z], 0.45, 3);
    k.paint([0.5, 0.46, 0.38, 1], 0.2, 0.6, 0.5);
    k.box([0, (y0 + y1) / 2, z + 0.01], [w * 0.7, (y1 - y0) * 0.4, 0.02]);
    k.glow(k.style.window, 2);
    k.box([0, y0 + 0.1, z + 0.02], [w * 0.66, 0.04, 0.02]);
    for (const sx of [1, -1]) {
        const P = [
            [sx * w * 0.7, y1, 0],
            [sx * w * 0.9, y1 + L * 0.2, z * 0.4],
            [sx * w * 0.4, L * 0.95, z * 0.6]
        ];
        k.steel();
        k.beam(P[0], P[1], 0.06);
        k.beam(P[1], P[2], 0.05);
        k.dark();
        k.sphere(P[1], 0.1, 8, 6);
        k.light(P[2], AMBER, 0.07, 2.4 + sx * 0.4);
    }
    k.light([w, y1, z], GREEN, 0.07, 0.9);
    k.light([-w, y1, z], RED, 0.07, 0.9);
}
