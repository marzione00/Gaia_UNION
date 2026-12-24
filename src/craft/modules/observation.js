/** Dishes, telescopes and domes. */
import { GREEN, RED, WHITE } from '../kit.js';
import { smallDish } from '../parts.js';
import { MIRROR, strut } from './parts.js';

// Observation
export function parabola(k, d, L, R) {
    strut(k, L * 0.45, R * 0.35);
    k.push([0, L * 0.5, 0], [d.range(-0.25, 0.25), 0, d.range(-0.25, 0.25)]);
    smallDish(k, R * 0.95, R * 0.32);
    k.pop();
    k.light([0, L * 0.5 + R * 0.95, 0], RED, 0.08, 0.8);
}

export function telescopioModulo(k, d, L, R) {
    const r = R * 0.45,
        seg = k.style.seg(16),
        y0 = L * 0.18;
    strut(k, y0, r);
    k.hull();
    k.cyl(r, r, y0, L * 0.85, seg, { bands: 3 });
    k.dark();
    k.cyl(r * 0.85, r * 0.85, L * 0.85, L * 0.7, seg, { caps: false, outward: false });
    k.trim();
    k.cyl(r * 1.25, r * 1.05, L * 0.85, L, seg, { caps: false });
    k.cyl(r * 1.23, r * 1.03, L * 0.85, L, seg, { caps: false, outward: false });
    k.paint(k.style.panel, 0.2, 0.3);
    k.box([0, L * 0.45, r + 0.25], [r * 0.8, L * 0.2, 0.02]);
    k.light([r, y0 + 0.3, 0], GREEN, 0.07, 1);
}

export function schiera(k, d, L, R) {
    const w = R * 0.8,
        y0 = L * 0.4;
    strut(k, y0, R * 0.4);
    k.steel();
    k.box([0, y0, 0], [w, 0.06, w * 0.6]);
    for (let i = 0; i < 2; i++)
        for (let j = 0; j < 2; j++) {
            k.push([(i - 0.5) * w, y0 + 0.5, (j - 0.5) * w * 0.7]);
            smallDish(k, R * 0.36, 0.1);
            k.pop();
        }
    k.light([w, y0 + 0.1, 0], RED, 0.07, 1.1);
}

export function schermoSolare(k, d, L, R) {
    const y0 = L * 0.3;
    strut(k, y0, R * 0.4);
    for (let s = 0; s < 4; s++) {
        k.paint(s % 2 ? MIRROR : [0.75, 0.55, 0.3, 1], 0.7, 0.3);
        k.cyl(R * (1 - s * 0.06), R * (1 - s * 0.06), y0 + s * 0.14, y0 + s * 0.14 + 0.025, 6);
    }
    k.steel();
    k.cyl(R * 0.12, R * 0.12, y0 + 0.5, L * 0.9, 8);
    k.hull();
    k.cyl(R * 0.3, R * 0.3, L * 0.6, L * 0.92, k.style.seg(12));
    k.dark();
    k.cyl(R * 0.26, R * 0.26, L * 0.92, L * 0.8, 12, { caps: false, outward: false });
    k.light([R, y0, 0], WHITE, 0.07, 0.9);
}

export function interferometro(k, d, L, R) {
    strut(k, 0.2, R * 0.35);
    k.steel();
    k.cyl(0.08, 0.08, 0.2, L * 0.9, 8);
    k.beam([-R * 1.2, L * 0.9, 0], [R * 1.2, L * 0.9, 0], 0.05);
    for (const x of [-R * 1.2, 0, R * 1.2]) {
        k.paint(MIRROR, 0.95, 0.1);
        k.cyl(R * 0.2, R * 0.2, L * 0.9, L * 0.9 + 0.05, 12);
        k.light([x, L * 0.9 + 0.1, 0], WHITE, 0.06, x ? 1.3 : 0);
        k.push([x, L * 0.9, 0]);
        k.paint(MIRROR, 0.95, 0.1);
        k.cyl(R * 0.22, R * 0.22, 0.05, 0.09, 12);
        k.pop();
    }
}

export function cupolaOttica(k, d, L, R) {
    const seg = k.style.seg(20),
        r = R * 0.75,
        y0 = L * 0.2,
        y1 = L * 0.5;
    strut(k, y0, r);
    k.hull();
    k.cyl(r, r, y0, y1, seg, { bands: 1 });
    k.paint(MIRROR, 0.7, 0.25);
    k.sphere([0, y1, 0], r, seg, 8, 0, Math.PI / 2);
    k.dark();
    k.box([0, y1 + r * 0.55, r * 0.45], [r * 0.14, r * 0.5, r * 0.5]);
    k.light([0, y1 + r + 0.1, 0], RED, 0.08, 0.6);
}
