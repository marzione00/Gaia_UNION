/** Where people live. */
import { RED, WHITE } from '../kit.js';
import { windowRing } from '../parts.js';
import { a0, around, cap, LEAF, side, strut, tip } from './parts.js';

// Habitation
export function abitativo(k, d, L, R) {
    const seg = k.style.seg(20),
        r = R * 0.78,
        y0 = L * 0.16,
        y1 = L * 0.8;
    strut(k, y0, r);
    k.hull();
    k.cyl(r, r, y0, y1, seg, { bands: Math.max(1, Math.round((y1 - y0) / 0.7)) });
    for (const f of [0.3, 0.55, 0.8]) windowRing(k, r, y0 + (y1 - y0) * f, Math.round(r * 9), 0.13, 0.08, seg);
    k.accent(0.4);
    k.cyl(r * 1.04, r * 1.04, y0 + 0.05, y0 + 0.2, seg, { caps: false });
    k.hull();
    cap(k, r, y1, seg);
    side(k, r * 1.05, y1);
}

export function cupola(k, d, L, R) {
    const seg = k.style.seg(24),
        r = R * 0.95,
        y0 = L * 0.12,
        h = Math.min(L * 0.28, 0.9),
        top = y0 + h,
        rr = Math.min(r, L - top);
    strut(k, y0, r * 0.5);
    k.dark();
    k.cyl(r, r, y0, top, seg, { bands: 1 });
    windowRing(k, r, y0 + h * 0.5, Math.round(r * 10), 0.14, 0.09, seg);
    k.glass(0.7);
    if (k.style.facets) k.cyl(rr, rr * 0.3, top, top + rr * 0.75, seg);
    else k.sphere([0, top, 0], rr, seg, 8, 0, Math.PI / 2);
    k.trim();
    k.cyl(r * 1.02, r * 1.02, top - 0.06, top + 0.06, seg, { caps: false });
    tip(k, top + rr + 0.1, WHITE, 0.7);
}

export function baccelli(k, d, L, R) {
    const seg = k.style.seg(16),
        x = R * 0.55,
        rr = R * 0.4;
    strut(k, L * 0.92, R * 0.45);
    around(
        3,
        (a, s) => {
            const y = L * (0.34 + 0.24 * s),
                c = [Math.cos(a) * x, y, Math.sin(a) * x];
            k.steel();
            k.beam([0, y, 0], c, 0.05);
            k.hull();
            k.sphere(c, rr, seg, Math.max(6, Math.round(seg / 2)));
            k.push(c);
            windowRing(k, rr, 0, Math.round(rr * 13), 0.12, 0.07);
            k.pop();
        },
        a0(d)
    );
    tip(k, L * 0.95);
}

export function anelloAbitato(k, d, L, R) {
    const y = L * 0.62,
        Rr = R * 0.88,
        seg = k.style.seg(36),
        sides = k.style.facets ? 6 : 10;
    strut(k, L * 0.95, R * 0.4);
    k.push([0, y, 0]);
    k.hull();
    k.torus(Rr, R * 0.17, seg, sides);
    around(3, a => {
        k.steel();
        k.beam([0, 0, 0], [Math.cos(a) * Rr, 0, Math.sin(a) * Rr], 0.05);
    });
    around(Math.round(Rr * 7), a =>
        k.pane(
            [Math.cos(a) * (Rr + R * 0.17), 0, Math.sin(a) * (Rr + R * 0.17)],
            [Math.cos(a), 0, Math.sin(a)],
            [-Math.sin(a), 0, Math.cos(a)],
            0.14,
            0.08
        )
    );
    k.pop();
    tip(k, L * 0.98, RED, 1.3);
}

export function blocco(k, d, L, R) {
    const n = 3;
    let y = L * 0.12;
    strut(k, y, R * 0.5);
    for (let s = 0; s < n; s++) {
        const w = R * (0.9 - s * 0.2),
            z = R * (0.6 - s * 0.12),
            h = (L * 0.82 - L * 0.12) / n;
        k.hull();
        k.box([0, y + h / 2, 0], [w, h / 2 - 0.03, z], 0.45, s === 0 ? 3 : 0);
        for (const sz of [1, -1])
            k.windows([-w + 0.2, y + h * 0.55, sz * (z + 0.02)], Math.max(2, Math.round((w * 2) / 0.3)), 0.3);
        k.accent(0.3);
        k.box([0, y + h - 0.02, 0], [w + 0.04, 0.04, z + 0.04]);
        y += h;
    }
    tip(k, y + 0.1);
}

export function parco(k, d, L, R) {
    const seg = k.style.seg(24),
        r = R * 0.9,
        y0 = L * 0.14,
        rr = Math.min(r, L - y0 - 0.2);
    strut(k, y0, r * 0.5);
    k.hull();
    k.cyl(r, r, y0 - 0.1, y0 + 0.25, seg);
    k.paint(LEAF, 0.05, 0.7, 0.5);
    k.sphere([0, y0 + 0.25, 0], rr * 0.92, seg, 6, 0, Math.PI / 2);
    k.steel();
    for (let m = 0; m < 6; m++) {
        k.push([0, y0 + 0.25, 0], [0, (m / 6) * Math.PI, 0]);
        k.torus(rr * 0.95, 0.035, seg, 4, Math.PI, 0);
        k.pop();
    }
    k.light([0, y0 + 0.25 + rr, 0], WHITE, 0.1, 0.6);
}
