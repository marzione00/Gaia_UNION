/** What every ship is built with: hull, windows, nozzles, wings, fins, bridge. */
import { GREEN, hash, mirror, RED, section, TAU } from '../kit.js';
import { coil, hazardBand, mast, ornament, shade } from '../parts.js';

export const ENGINE = [0.6, 0.8, 1, 1],
    HOT = [1, 0.65, 0.35, 1],
    AMBER = [1, 0.7, 0.25, 1];

export const around = (n, f, offset = 0) => {
    for (let s = 0; s < n; s++) f(offset + (s / n) * TAU, s);
};

/** Hull through sections from the bow (+z) to the stern, with the style's cross-section: octagonal in
 * mathematics, round in biology. `prof` lists [t, width, height, centre] with t from 0 (bow) to 1. */
export function hull(k, d, L, prof, livery) {
    const st = k.style,
        n = st.facets ? 8 : st.smooth ? 20 : 16,
        e = st.facets ? 2 : st.smooth ? 2.1 : 2.6;
    const sec = prof.map(([t, w, h, cy = 0]) => section(L / 2 - t * L, Math.max(0.05, w), Math.max(0.05, h), cy, n, e));
    const accent = st.accent,
        dark = st.dark;
    const side = Math.round(n / 4),
        top = Math.round(n / 2);
    const paint = (m, s, q) => {
        const f = q / n;
        if (f > 0.88 || f < 0.12) return dark;
        if (livery === 'fascia' && (q === side || q === n - side - 1) && s > 0) return accent;
        if (livery === 'dorso' && (q === top || q === top - 1) && s > 0) return accent;
        if (livery === 'prua' && s === 1) return accent;
        if (livery === 'scacchi' && (s + q) % 4 === 0 && f > 0.2 && f < 0.8) return shade(st.hull, 0.72);
        return shade(st.hull, 0.9 + 0.16 * hash(s, q, L));
    };
    k.hull();
    k.loft(sec, { paint });
    return sec;
}

/** Half width of a hull section at height y (largest crossing of its outline). */
export function widthAt(sec, y) {
    const P = sec.pts;
    let w = 0;
    for (let i = 0; i < P.length; i++) {
        const a = P[i],
            b = P[(i + 1) % P.length];
        if ((a[1] - y) * (b[1] - y) <= 0 && a[1] !== b[1])
            w = Math.max(w, a[0] + ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]));
    }
    return w;
}

/** Band wrapped on the hull at z: a short loft of the hull outline, slightly enlarged. `paint` colours
 * each quad by its index around the outline. */
export function band(k, sec, z, len, paint) {
    const S = sec.reduce((m, s) => (Math.abs(s.z - z) < Math.abs(m.z - z) ? s : m)),
        grow = 1.03;
    k.loft(
        [
            { z: z + len / 2, pts: S.pts.map(([x, y]) => [x * grow, y * grow]) },
            { z: z - len / 2, pts: S.pts.map(([x, y]) => [x * grow, y * grow]) }
        ],
        { closeFront: false, closeBack: false, paint: (m, s, q) => paint(q) }
    );
}

/** Rows of lit windows on both sides of the hull, at height y between z0 and z1. */
export function sideWindows(k, sec, y, z0, z1, n, w = 0.16, h = 0.08) {
    for (let s = 0; s < n; s++) {
        if (hash(s, y * 7, z0) < 0.15) continue;
        const z = z0 + ((z1 - z0) * (s + 0.5)) / n,
            S = sec.reduce((m, c) => (Math.abs(c.z - z) < Math.abs(m.z - z) ? c : m)),
            x = widthAt(S, y) + 0.015;
        for (const sx of [1, -1]) k.pane([sx * x, y, z], [sx, 0, 0], [0, 0, 1], w, h);
    }
}

/** Canopy over the hull, from z0 to z1 at height y. */
export function canopy(k, z0, z1, w, y, h = 0.2) {
    const n = k.style.facets ? 8 : 12;
    k.glass(0.35);
    k.loft([
        section(z0, w * 0.55, h * 0.7, y - h * 0.1, n),
        section((z0 * 2 + z1) / 3, w, h, y, n),
        section((z0 + z1 * 2) / 3, w * 0.9, h * 0.9, y + h * 0.1, n),
        section(z1, w * 0.5, h * 0.5, y + h * 0.15, n)
    ]);
}

/** Engine nozzle at p pointing to −z, radius r, with its flame. */
export function nozzle(k, p, r, len = r * 1.6, color = ENGINE) {
    const seg = k.style.facets ? 8 : 16;
    k.push(p, [-Math.PI / 2, 0, 0]);
    k.steel();
    k.cyl(r * 1.15, r * 0.9, len * 0.55, len, seg, { caps: false });
    k.paint([0.2, 0.2, 0.22, 1], 0.5, 0.7);
    k.cyl(r, r * 0.8, len * 0.55, len, seg, { caps: false, outward: false });
    k.dark();
    k.cyl(r * 0.9, r * 0.9, 0, len * 0.55, seg, { bands: 2 });
    k.glow(color, 3);
    k.cyl(r * 0.75, r * 0.75, len * 0.6, len * 0.62, seg);
    if (k.style.coils) coil(k, r * 1.2, len * 0.1, len * 0.45, 2, r * 0.1);
    k.pop();
    k.flame([p[0], p[1], p[2] - len * 1.1], color, r * 1.6);
}

/** Engine layout at the stern z: 1 centred, 2 side by side, 3 in a triangle, 4 in a square. */
export function engines(k, n, z, spread, r, y = 0, color = ENGINE) {
    const at =
        n === 1
            ? [[0, 0]]
            : n === 2
              ? [
                    [-1, 0],
                    [1, 0]
                ]
              : n === 3
                ? [
                      [-1, 0.5],
                      [1, 0.5],
                      [0, -0.7]
                  ]
                : [
                      [-1, 0.6],
                      [1, 0.6],
                      [-1, -0.6],
                      [1, -0.6]
                  ];
    for (const [x, yy] of at) nozzle(k, [x * spread, y + yy * spread * 0.8, z], r, r * 1.6, color);
}

/** Flat wing on both sides at height y: planform from a list of [x, z] for the port side. */
export function wingPair(k, plan, y, t = 0.05, tip = null) {
    for (const sx of [1, -1]) {
        const poly = sx > 0 ? plan : mirror(plan);
        k.hull();
        k.extrude(poly, y - t, y + t);
        if (tip) {
            k.accent(0.35);
            k.extrude(sx > 0 ? tip : mirror(tip), y - t - 0.01, y + t + 0.01);
        }
        const far = poly.reduce((m, p) => (Math.abs(p[0]) > Math.abs(m[0]) ? p : m));
        k.light([far[0], y, far[1]], sx > 0 ? RED : GREEN, 0.07, 0.9);
    }
}

export const WINGS = {
    freccia: (W, L) => [
        [W * 0.9, L * 0.1],
        [W * 2.6, -L * 0.2],
        [W * 2.7, -L * 0.32],
        [W * 0.95, -L * 0.3]
    ],
    delta: (W, L) => [
        [W * 0.9, L * 0.2],
        [W * 2.4, -L * 0.33],
        [W * 0.95, -L * 0.36]
    ],
    dritta: (W, L) => [
        [W * 0.9, L * 0.02],
        [W * 2.5, -L * 0.02],
        [W * 2.5, -L * 0.15],
        [W * 0.9, -L * 0.17]
    ],
    gabbiano: (W, L) => [
        [W * 0.9, L * 0.08],
        [W * 1.8, -L * 0.05],
        [W * 2.6, -L * 0.25],
        [W * 2.4, -L * 0.3],
        [W * 0.95, -L * 0.25]
    ]
};

/** Vertical or canted fins at the stern. */
export function fins(k, n, z, h, len, y, W) {
    const cant = n === 1 ? [0] : n === 2 ? [-0.4, 0.4] : [-0.7, 0, 0.7];
    for (const c of cant) {
        k.push([n === 1 ? 0 : Math.sign(c) * W * 0.6, y, z], [0, 0, -c]);
        k.hull();
        k.push([0, 0, 0], [0, 0, Math.PI / 2]);
        k.extrude(
            [
                [0, len * 0.4],
                [h, -len * 0.2],
                [h, -len * 0.55],
                [0, -len * 0.6]
            ],
            -0.035,
            0.035
        );
        k.pop();
        k.accent(0.3);
        k.box([0, h * 0.92, -len * 0.4], [0.04, h * 0.07, len * 0.14]);
        k.pop();
    }
}

/** Style detail on the hull: polyhedron, coils, hazard band and tank, or glass pods. */
export function styleDetail(k, d, z, W, H, sec = null) {
    const st = k.style;
    if (st.facets) {
        k.push([0, H + 0.25, z]);
        ornament(k, Math.min(0.7, W * 0.6), d);
        k.pop();
    } else if (st.coils) {
        if (sec) {
            k.trim();
            band(k, sec, z, 0.3, () => st.trim);
            k.accent(1.4);
            band(k, sec, z, 0.1, () => st.accent);
            for (const sx of [1, -1]) {
                k.steel();
                k.beam([sx * W * 0.5, H * 0.7, z], [sx * W * 1.1, H + 1.1, z - 0.6], 0.025);
                k.light([sx * W * 1.1, H + 1.15, z - 0.6], st.accent, 0.05, 1.3);
            }
        } else {
            k.push([0, 0, z], [Math.PI / 2, 0, 0]);
            coil(k, Math.max(W, H) * 1.08, -0.3, 0.3, 2, 0.05);
            k.pop();
        }
    } else if (st.pipes) {
        if (sec) {
            k.paint(st.trim, 0.3, 0.5);
            band(k, sec, z, 0.35, q => (q % 2 ? st.trim : [0.08, 0.08, 0.08, 1]));
        } else {
            k.push([0, 0, z], [Math.PI / 2, 0, 0]);
            hazardBand(k, Math.max(W, H) * 1.02, -0.15, 0.15, 16);
            k.pop();
        }
    } else if (st.smooth) {
        for (const sx of [1, -1]) {
            k.glass(0.4);
            k.sphere([sx * W * 1.05, 0, z], Math.min(W, H) * 0.45, 14, 10);
        }
    }
}

/** Bridge module at the bow: short lofted block with a window band. */
export function bridge(k, d, z, W, H, liv, raised = false) {
    if (raised) {
        k.steel();
        k.box([0, H * 0.9, z - 0.4], [W * 0.3, H * 0.9, 0.5], 0.4);
    }
    k.push([0, raised ? H * 1.6 : 0, z]);
    const sec = hull(
        k,
        d,
        3.2,
        [
            [0, W * 0.3, H * 0.3],
            [0.15, W * 0.75, H * 0.65],
            [0.4, W, H * 0.9],
            [0.8, W, H],
            [1, W * 0.8, H * 0.8]
        ],
        liv
    );
    k.paint(k.style.glass, 0.9, 0.08, 0.3);
    k.loft([
        section(1.3, W * 0.55, H * 0.18, H * 0.55, 12),
        section(0.8, W * 0.8, H * 0.25, H * 0.7, 12),
        section(0.2, W * 0.7, H * 0.2, H * 0.82, 12)
    ]);
    sideWindows(k, sec, H * 0.1, 0.9, -1.4, 7);
    sideWindows(k, sec, -H * 0.25, 0.9, -1.4, 7);
    k.push([0, H, -0.6]);
    mast(k, 0.9, 1, 1.3);
    k.pop();
    k.pop();
}
