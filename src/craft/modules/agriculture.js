/** Greenhouses, domes and tanks. */
import { GREEN, TAU, WHITE } from '../kit.js';
import { a0, ALGAE, around, cap, LEAF, MIRROR, strut, tip } from './parts.js';

// Agriculture
export function serraModulo(k, d, L, R) {
    const r = R * 0.7,
        seg = k.style.seg(18),
        y0 = L * 0.15,
        y1 = L * 0.88;
    strut(k, y0, r);
    k.paint(LEAF, 0.05, 0.5, 0.55);
    k.cyl(r, r, y0, y1, seg, { caps: false });
    k.steel();
    for (let y = y0; y <= y1 + 0.01; y += (y1 - y0) / 4) {
        k.push([0, y, 0]);
        k.torus(r * 1.02, 0.05, seg, 4);
        k.pop();
    }
    around(6, a =>
        k.beam(
            [Math.cos(a) * r * 1.02, y0, Math.sin(a) * r * 1.02],
            [Math.cos(a) * r * 1.02, y1, Math.sin(a) * r * 1.02],
            0.03
        )
    );
    k.hull();
    cap(k, r, y1, seg);
    k.cyl(r, r, y0 - 0.05, y0 + 0.08, seg);
    k.light([0, y1 + r * 0.5, 0], WHITE, 0.08, 0.6);
}

export function biocupola(k, d, L, R) {
    const seg = k.style.seg(22),
        r = Math.min(R * 0.95, L * 0.75),
        y0 = L * 0.12;
    strut(k, y0, r * 0.5);
    k.hull();
    k.cyl(r, r, y0 - 0.05, y0 + 0.15, seg);
    k.paint(LEAF, 0.05, 0.5, 0.6);
    k.sphere([0, y0 + 0.15, 0], r * 0.97, seg, 7, 0, Math.PI / 2);
    k.steel();
    for (let m = 0; m < 4; m++) {
        k.push([0, y0 + 0.15, 0], [0, (m / 4) * Math.PI, 0]);
        k.push([0, 0, 0], [Math.PI / 2, 0, 0]);
        k.torus(r, 0.04, seg, 4, Math.PI, Math.PI);
        k.pop();
        k.pop();
    }
    k.light([0, y0 + 0.15 + r + 0.05, 0], WHITE, 0.08, 0.6);
}

export function vasche(k, d, L, R) {
    strut(k, L * 0.12, R * 0.5);
    k.steel();
    k.cyl(R * 0.8, R * 0.8, L * 0.12, L * 0.18, k.style.seg(14));
    around(
        6,
        (a, s) => {
            const h = L * (0.7 + 0.05 * (s % 3));
            k.push([Math.cos(a) * R * 0.55, 0, Math.sin(a) * R * 0.55]);
            k.paint(ALGAE, 0.05, 0.3, 1.1);
            k.cyl(R * 0.17, R * 0.17, L * 0.18, h, 10);
            k.steel();
            k.cyl(R * 0.19, R * 0.19, h, h + 0.08, 10);
            k.pop();
        },
        a0(d)
    );
    k.light([0, L * 0.2, R * 0.8], GREEN, 0.07, 0.8);
}

export function petali(k, d, L, R) {
    strut(k, L * 0.3, R * 0.4);
    k.hull();
    k.cyl(R * 0.35, R * 0.2, L * 0.3, L * 0.42, k.style.seg(12));
    around(6, a => {
        k.push([0, L * 0.4, 0], [0, -a, 0]);
        k.push([R * 0.25, 0, 0], [0, 0, 0.85]);
        k.paint(MIRROR, 0.95, 0.12);
        k.extrude(
            [
                [0, -0.25],
                [L * 0.6, -R * 0.32],
                [L * 0.62, R * 0.32],
                [0, 0.25]
            ],
            -0.02,
            0.02
        );
        k.pop();
        k.pop();
    });
    k.paint(LEAF, 0.05, 0.5, 0.7);
    k.sphere([0, L * 0.45, 0], R * 0.3, 12, 8);
    k.light([0, L * 0.45 + R * 0.35, 0], WHITE, 0.08, 0.6);
}

export function anelloVerde(k, d, L, R) {
    const y = L * 0.6,
        Rr = R * 0.8,
        seg = k.style.seg(32);
    strut(k, L * 0.95, R * 0.35);
    k.push([0, y, 0]);
    k.paint(LEAF, 0.05, 0.5, 0.6);
    k.torus(Rr, R * 0.22, seg, 10);
    k.steel();
    around(8, a => {
        k.push([Math.cos(a) * Rr, 0, Math.sin(a) * Rr], [0, -a, Math.PI / 2]);
        k.torus(R * 0.23, 0.03, 10, 4);
        k.pop();
    });
    around(3, a => k.beam([0, 0, 0], [Math.cos(a) * Rr, 0, Math.sin(a) * Rr], 0.04), a0(d));
    k.pop();
    tip(k, L, WHITE, 0.7);
}

export function alveare(k, d, L, R) {
    strut(k, L * 0.15, R * 0.45);
    const r = R * 0.32,
        h = (L * 0.82) / 3;
    for (let s = 0; s < 3; s++)
        around(
            s === 1 ? 3 : 1,
            a => {
                const x = s === 1 ? Math.cos(a) * r * 1.7 : 0,
                    z = s === 1 ? Math.sin(a) * r * 1.7 : 0,
                    y = L * 0.15 + s * h;
                k.push([x, y, z]);
                k.paint(LEAF, 0.05, 0.5, 0.55);
                k.cyl(r, r, 0, h * 0.92, 6);
                k.steel();
                k.cyl(r * 1.04, r * 1.04, h * 0.92, h, 6);
                k.pop();
            },
            TAU / 6
        );
    k.light([0, L * 0.97, 0], WHITE, 0.08, 0.6);
}
