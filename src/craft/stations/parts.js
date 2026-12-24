/** Pieces shared by the stations: hub, wings, docks, rings. */
import { GREEN, hash, Kit, RED, TAU, WHITE } from '../kit.js';
import { coil, hazardBand, pipe, radiator, solarWing, windowRing } from '../parts.js';

export const around = (n, f, offset = 0) => {
    for (let s = 0; s < n; s++) f(offset + (s / n) * TAU, s);
};

export const ROCK = [0.17, 0.155, 0.14, 1],
    FROST = [0.88, 0.9, 0.93, 1],
    FOIL = [0.78, 0.6, 0.3, 1],
    SILVER = [0.8, 0.82, 0.86, 1],
    FLARE = [1, 0.58, 0.2, 1],
    ENGINE = [0.6, 0.8, 1, 1];

/** Style hub: hexagonal prism in mathematics, coiled drum in physics, drum with pipes in chemistry, rounded
 * pod in biology. Height 2h, radius r, centred at the origin along y. */
export function hub(k, d, r, h) {
    const st = k.style,
        seg = st.seg(20);
    k.hull();
    k.cyl(r, r, -h, h, seg, { bands: Math.max(2, Math.round(h * 2)) });
    k.dark();
    k.cyl(r * 1.08, r * 1.08, -0.18, 0.18, seg);
    windowRing(k, r, h * 0.55, Math.round(r * 8), 0.14, 0.08, seg);
    windowRing(k, r, -h * 0.55, Math.round(r * 8), 0.14, 0.08, seg);
    k.accent(0.4);
    k.cyl(r * 1.02, r * 1.02, h * 0.82, h * 0.92, seg, { caps: false });
    if (st.smooth) {
        k.hull();
        k.sphere([0, h, 0], r, seg, 6, 0, Math.PI / 2);
        k.sphere([0, -h, 0], r, seg, 6, Math.PI / 2, Math.PI);
    }
    if (st.coils) coil(k, r * 1.12, -h * 0.7, -h * 0.25, 2, 0.06);
    if (st.pipes) {
        around(
            4,
            a =>
                pipe(
                    k,
                    [
                        [Math.cos(a) * r * 1.1, -h, Math.sin(a) * r * 1.1],
                        [Math.cos(a) * r * 1.1, h, Math.sin(a) * r * 1.1]
                    ],
                    0.07
                ),
            0.4
        );
        hazardBand(k, r * 1.03, -h * 0.95, -h * 0.7, seg);
    }
}

/** Pair of solar wings or radiators on a boom along z, at the current origin. */
export function wings(k, kind, span, width, gap) {
    for (const side of [1, -1]) {
        k.steel();
        k.beam([0, 0, side * gap], [0, 0, side * (gap + 1.2)], 0.07);
        k.push([0, 0, side * (gap + 1.2 + span / 2)], [0, Math.PI / 2, 0]);
        if (kind === 'radiatori') radiator(k, span, width, Math.round(span / 0.7), k.style.coils ? 1 : 0.6);
        else solarWing(k, span, width, [Math.round(span / 0.75), 3]);
        k.pop();
    }
}

/** Small docking port facing +x with a lit collar and beacons. */
export function dockPort(k, beacons = 3) {
    k.push([0, 0, 0], [0, 0, -Math.PI / 2]);
    k.hull();
    k.cyl(0.55, 0.55, 0, 0.7, 16, { bands: 1 });
    k.trim();
    k.cyl(0.68, 0.68, 0.7, 0.86, 16);
    k.glow(k.style.window, 1.8);
    k.cyl(0.4, 0.4, 0.86, 0.88, 16);
    k.pop();
    for (let b = 1; b <= beacons; b++) k.light([0.9 + b * 0.5, 0.55, 0], b === beacons ? WHITE : GREEN, 0.05, -b * 0.2);
}

/** Spinning habitat ring of radius R and tube r around y at height y, with spokes to a hub of radius h. */
export function habitatRing(st, R, r, spokes, h, y = 0) {
    const ring = new Kit(st),
        seg = st.seg(72),
        sides = st.smooth ? 14 : st.facets ? 6 : 12;
    ring.push([0, y, 0]);
    ring.hull();
    ring.torus(R, r, seg, sides);
    ring.dark();
    ring.torus(R, r * 1.06, seg, 4);
    for (let s = 0; s < seg; s += Math.max(1, Math.round(seg / 24))) {
        ring.push([0, 0, 0], [0, (-s / seg) * TAU - 0.012, 0]);
        ring.paint(s % 3 ? st.dark : st.steel, 0.65, 0.45);
        ring.torus(R, r * 1.1, 2, 8, 0.024);
        ring.pop();
    }
    ring.accent(0.45);
    ring.push([0, r * 0.93, 0]);
    ring.torus(R, 0.07, seg, 5);
    ring.pop();
    around(spokes, a => {
        ring.push([0, 0, 0], [0, a, 0]);
        ring.steel();
        ring.push([0, 0, 0], [0, 0, -Math.PI / 2]);
        ring.cyl(0.2, 0.2, h, R - r * 0.8, 10, { caps: false });
        ring.pop();
        ring.pop();
    });
    ring.steel();
    ring.cyl(h + 0.1, h + 0.1, -0.35, 0.35, st.seg(28));
    const n = Math.round(R * 11);
    for (let s = 0; s < n; s++) {
        if (hash(s, R) < 0.22) continue;
        const a = (s / n) * TAU,
            c = Math.cos(a),
            q = Math.sin(a),
            t = [-q, 0, c];
        ring.pane([c * (R + r), 0, q * (R + r)], [c, 0, q], t, 0.2, 0.12);
        for (const sy of [1, -1]) ring.pane([c * R, sy * r, q * R], [0, sy, 0], t, 0.2, 0.12);
    }
    around(
        4,
        (a, s) => ring.light([Math.cos(a) * R, r + 0.12, Math.sin(a) * R], s % 2 ? RED : WHITE, 0.1, 1.2 + s * 0.3),
        TAU / 8
    );
    ring.pop();
    return ring;
}

export const unitv = a => {
    const l = Math.hypot(...a);
    return a.map(v => v / l);
};

export const AMBER_LIGHT = [1, 0.7, 0.25, 1];
