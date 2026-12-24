/** What every module is built with: struts, caps, lights. */
import { GREEN, RED, TAU, WHITE } from '../kit.js';

export const around = (n, f, offset = 0) => {
    for (let s = 0; s < n; s++) f(offset + (s / n) * TAU, s);
};

export const HOT = [1, 0.42, 0.16, 1],
    FLARE = [1, 0.58, 0.2, 1],
    LEAF = [0.25, 0.6, 0.28, 1],
    ALGAE = [0.3, 0.95, 0.55, 1],
    ICE = [0.82, 0.9, 0.98, 1],
    ORE = [0.24, 0.2, 0.17, 1],
    MIRROR = [0.86, 0.88, 0.92, 1];

export const BOXES = [
    [0.62, 0.3, 0.18, 1],
    [0.2, 0.36, 0.5, 1],
    [0.55, 0.52, 0.2, 1],
    [0.3, 0.45, 0.3, 1],
    [0.5, 0.5, 0.52, 1]
];

/** Neck from the socket to the base of a module at height h, with a collar on the hull. */
export function strut(k, h, r) {
    const st = k.style;
    k.dark();
    k.cyl(r * 0.62, r * 0.62, -0.05, 0.12, st.seg(14));
    if (h <= 0.12) return;
    if (st.smooth) {
        k.hull();
        k.cyl(r * 0.5, r * 0.36, 0.1, h, st.seg(14), { caps: false });
    } else if (st.facets) {
        k.steel();
        k.cyl(r * 0.42, r * 0.42, 0.1, h, 6, { caps: false });
        k.trim();
        k.cyl(r * 0.48, r * 0.48, h * 0.5 - 0.06, h * 0.5 + 0.06, 6, { caps: false });
    } else if (h > 1.3) {
        k.steel();
        k.truss([0, 0.1, 0], [0, h, 0], Math.min(0.3, r * 0.38), 0.75, 0.035);
    } else {
        k.steel();
        k.cyl(r * 0.3, r * 0.3, 0.1, h, 10, { caps: false });
    }
}

/** Top of a cylindrical module: dome in biology, cone in mathematics, flat cap with a rim elsewhere. */
export function cap(k, r, y, seg) {
    const st = k.style;
    if (st.smooth) k.sphere([0, y, 0], r, seg, Math.max(4, Math.round(seg / 4)), 0, Math.PI / 2);
    else if (st.facets) k.cyl(r, r * 0.35, y, y + r * 0.55, seg);
    else {
        k.cyl(r, r * 0.82, y, y + r * 0.22, seg);
        k.dark();
        k.cyl(r * 0.45, r * 0.45, y + r * 0.22, y + r * 0.3, seg);
    }
}

export const tip = (k, y, color = WHITE, blink = 1) => k.light([0, y, 0], color, 0.1, blink);

export const side = (k, r, y, blink = 1.1) => {
    k.light([r, y, 0], GREEN, 0.08, blink);
    k.light([-r, y, 0], RED, 0.08, blink);
};

/** Seeded angular offset of a module, so neighbouring modules do not line up. */
export function a0(d) {
    return d.range(0, TAU);
}
