/** Hard surfaces of flat facets for the ships of the explorer (1.99.0), taken out of the Rondine of 1.96.0
 * (src/craft/rondine.js) so the ships of the hangar (src/craft/hangar.js) share them: the mesh of flat facets with
 * lofts of polygonal rings, the hull section of 22 points, lifting surfaces with double wedge sections, chamfered
 * rectangles and rings, and the PBR of the parts. Every facet is flat and keeps one normal (Newell's method on the
 * whole panel), turned away from a point inside. */
/** PBR of the parts: metal, roughness, emission, kind (5 glossy paint, 6 glass, 4 matte or glowing). */
export const PAINT = [0.6, 0.36, 0, 5],
    PLATE = [0.55, 0.42, 0, 5],
    BELLY = [0.4, 0.55, 0, 5],
    EDGE = [0.95, 0.22, 0, 5],
    LINE = [0.2, 0.85, 0, 4],
    GLOW = [0, 0.4, 1.6, 4],
    HOT = [0, 0.3, 3.6, 4],
    GLASS = [0.1, 0.04, 0, 6],
    MATTE = [0, 0.9, 0, 4],
    STEEL = [0.9, 0.3, 0, 5],
    LAMP = [0, 0.4, 3, 4];

export const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]],
    dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
export const lerp = (a, b, t) => a + (b - a) * t;
export const tint = (c, k) => [c[0] * k, c[1] * k, c[2] * k, 1];
/** Deterministic value in [0, 1) from two numbers, for the shade of the plates. */
export const hash = (a, b) => {
    const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
    return s - Math.floor(s);
};
export const centroid = P => {
    const c = [0, 0, 0];
    for (const p of P) {
        c[0] += p[0];
        c[1] += p[1];
        c[2] += p[2];
    }
    return c.map(v => v / P.length);
};
/** Normal of a polygon by Newell's method (right-hand rule on the order of the points), or null if it has no area. */
export function newell(P) {
    let x = 0,
        y = 0,
        z = 0;
    for (let k = 0; k < P.length; k++) {
        const a = P[k],
            b = P[(k + 1) % P.length];
        x += (a[1] - b[1]) * (a[2] + b[2]);
        y += (a[2] - b[2]) * (a[0] + b[0]);
        z += (a[0] - b[0]) * (a[1] + b[1]);
    }
    const l = Math.hypot(x, y, z);
    return l > 1e-12 ? [x / l, y / l, z / l] : null;
}

/** Mesh of flat facets. */
export class Facets {
    constructor() {
        this.v = [];
        this.i = [];
    }
    vertex(p, n, c, m) {
        this.v.push(p[0], p[1], p[2], n[0], n[1], n[2], 0, 0, c[0], c[1], c[2], c[3] ?? 1, m[0], m[1], m[2], m[3]);
        return this.v.length / 16 - 1;
    }
    /** A flat convex polygon with the normal n, its points in the order of n; triangles without area are left out. */
    face(P, n, c, m) {
        const base = this.v.length / 16;
        for (const p of P) this.vertex(p, n, c, m);
        for (let k = 1; k + 1 < P.length; k++) {
            const a = P[0],
                u = sub(P[k], a),
                w = sub(P[k + 1], a);
            if (Math.hypot(u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]) > 1e-9)
                this.i.push(base, base + k, base + k + 1);
        }
    }
    /** A polygon turned to face away from the point `inside`. */
    poly(P, c, m, inside) {
        let n = newell(P);
        if (!n) return;
        if (dot(n, sub(centroid(P), inside)) < 0) {
            P = [...P].reverse();
            n = n.map(x => -x);
        }
        this.face(P, n, c, m);
    }
    /** Panels between consecutive rings of points: rings[j][k] is point k of ring j, at the parameter ts[j]. Each
     * panel between two rings is flat, with the normal of the whole panel, turned away from inside(k, t, centre);
     * the parameters `cuts` split it into bands, each painted by paint(k, t0, t1) as [colour, PBR] or left out
     * with null. `closed` joins the last point of the rings to the first. */
    loft(rings, ts, { closed = true, cuts = [], paint, inside }) {
        const n = rings[0].length,
            sides = closed ? n : n - 1;
        for (let j = 0; j + 1 < rings.length; j++) {
            const t0 = ts[j],
                t1 = ts[j + 1],
                lo = Math.min(t0, t1),
                hi = Math.max(t0, t1);
            const fr = [
                0,
                ...cuts
                    .filter(c => c > lo + 1e-6 && c < hi - 1e-6)
                    .map(c => (c - t0) / (t1 - t0))
                    .sort((a, b) => a - b),
                1
            ];
            for (let k = 0; k < sides; k++) {
                const A = rings[j][k],
                    B = rings[j][(k + 1) % n],
                    C = rings[j + 1][(k + 1) % n],
                    D = rings[j + 1][k];
                let nn = newell([A, B, C, D]);
                if (!nn) continue;
                const G = centroid([A, B, C, D]),
                    flip = dot(nn, sub(G, inside(k, (t0 + t1) / 2, G))) < 0;
                if (flip) nn = nn.map(x => -x);
                for (let q = 0; q + 1 < fr.length; q++) {
                    const a = fr[q],
                        b = fr[q + 1],
                        look = paint(k, lerp(t0, t1, a), lerp(t0, t1, b));
                    if (!look) continue;
                    const P = [mix(A, D, a), mix(B, C, a), mix(B, C, b), mix(A, D, b)];
                    this.face(flip ? P.reverse() : P, nn, look[0], look[1]);
                }
            }
        }
    }
    /** A box between the corners lo and hi. */
    box(lo, hi, c, m) {
        const x = [lo[0], hi[0]],
            y = [lo[1], hi[1]],
            z = [lo[2], hi[2]],
            mid = mix(lo, hi, 0.5),
            P = (a, b, d) => [x[a], y[b], z[d]];
        for (const f of [
            [P(1, 0, 0), P(1, 1, 0), P(1, 1, 1), P(1, 0, 1)],
            [P(0, 0, 0), P(0, 0, 1), P(0, 1, 1), P(0, 1, 0)],
            [P(0, 1, 0), P(0, 1, 1), P(1, 1, 1), P(1, 1, 0)],
            [P(0, 0, 0), P(1, 0, 0), P(1, 0, 1), P(0, 0, 1)],
            [P(0, 0, 1), P(1, 0, 1), P(1, 1, 1), P(0, 1, 1)],
            [P(0, 0, 0), P(0, 1, 0), P(1, 1, 0), P(1, 0, 0)]
        ])
            this.poly(f, c, m, mid);
    }
    /** A thin plate from the quad Q, `t` thick along its normal. */
    slab(Q, t, c, m) {
        const n = newell(Q),
            off = s => Q.map(p => [p[0] + n[0] * s, p[1] + n[1] * s, p[2] + n[2] * s]),
            up = off(t / 2),
            dn = off(-t / 2),
            mid = centroid(Q);
        this.poly(up, c, m, mid);
        this.poly(dn, c, m, mid);
        for (let k = 0; k < 4; k++) this.poly([up[k], up[(k + 1) % 4], dn[(k + 1) % 4], dn[k]], c, m, mid);
    }
    /** A light: a small octahedron. */
    gem(c0, r, c, m) {
        const at = d => [c0[0] + d[0], c0[1] + d[1], c0[2] + d[2]];
        for (const x of [r, -r])
            for (const y of [r, -r])
                for (const z of [r, -r]) this.poly([at([x, 0, 0]), at([0, y, 0]), at([0, 0, z])], c, m, c0);
    }
    mesh() {
        return { v: new Float32Array(this.v), i: new Uint32Array(this.i), stride: 16 };
    }
}

/** Values of a table of key rows (the first column is the parameter) at t, straight between the rows. */
export function rowAt(T, t) {
    let k = 0;
    while (k + 2 < T.length && (t - T[k + 1][0]) * Math.sign(T[1][0] - T[0][0]) > 0) k++;
    const a = T[k],
        b = T[k + 1],
        f = Math.max(0, Math.min(1, (t - a[0]) / (b[0] - a[0])));
    return a.map((v, i) => lerp(v, b[i], f));
}
/** The point at distance d from the corner b along the edge towards a (at most 30 % of the edge). */
export const toward = (b, a, d) => {
    const l = Math.hypot(a[0] - b[0], a[1] - b[1]);
    if (l < 1e-9) return [b[0], b[1]];
    const s = Math.min(d, 0.3 * l) / l;
    return [b[0] + (a[0] - b[0]) * s, b[1] + (a[1] - b[1]) * s];
};
/** The ring of 22 points of a hull section at the station F, a row of a table like FUS of src/craft/rondine.js: the right half from the spine down to the belly,
 * then the left half back up. The top plate rises to a crease at two thirds of its width and carries a panel line.
 * Sides of the ring: 0 inner top plate, 1 its panel line, 2 inner top plate, 3 outer top plate, 4 shoulder chamfer,
 * 5 upper side, 6 chine, 7 lower side, 8 lower chamfer, 9 belly side, 10 belly; 11 to 20 mirror 9 to 0; 21 the
 * spine. */
export function sectionRing(F) {
    const [z, r, yT, xS, yS, xC, yC, bh, xL, yL, xB, yB] = F,
        top = [r, yT],
        S = [xS, yS],
        C0 = [xC, yC + bh],
        C1 = [xC, yC - bh],
        Lw = [xL, yL],
        B = [xB, yB];
    const crease = [lerp(r, xS, 0.66), lerp(yT, yS, 0.66) + 0.05 * Math.min(1, xS - r)],
        at = f => [lerp(top[0], crease[0], f), lerp(top[1], crease[1], f)];
    const right = [
        top,
        at(0.5),
        at(0.54),
        crease,
        toward(S, crease, 0.14),
        toward(S, C0, 0.14),
        C0,
        C1,
        toward(Lw, C1, 0.11),
        toward(Lw, B, 0.11),
        B
    ];
    return [
        ...right,
        ...right
            .slice()
            .reverse()
            .map(p => [-p[0], p[1]])
    ].map(p => [p[0], p[1], z]);
}
/** For a table of hull stations, the height of the top of the hull over the point (x, z): on the spine, the top
 * plate or the upper side. */
export const topOn = T => (x, z) => {
    const R = sectionRing(rowAt(T, z)),
        ax = Math.abs(x);
    if (ax <= R[0][0]) return R[0][1];
    for (let k = 0; k < 6; k++) {
        const a = R[k],
            b = R[k + 1];
        if (ax <= b[0] + 1e-9) return lerp(a[1], b[1], (ax - a[0]) / Math.max(1e-9, b[0] - a[0]));
    }
    return R[6][1];
};
/** Side of the hull ring k as one of the right half (0 to 10) or the spine (21). */
export const sideOf = k => (k <= 10 || k === 21 ? k : 20 - k);
export const LINE_W = 0.035;
export const panelOf = (t, list) => list.filter(x => x < t).length;
export const onLine = (t0, t1, list, w) =>
    t1 - t0 < 2 * w + 1e-6 && list.some(x => Math.abs((t0 + t1) / 2 - x) < w + 1e-6);

/** The section of a lifting surface: points (s, h) round the chord, s from the leading edge (0) to the trailing edge
 * (1) and h a fraction of the half thickness. The wing is a double wedge with a chamfered leading edge, a glowing
 * seam on the front plate, a ridge at 42 % of the chord and the line of the elevons at 80 %. */
export const sAt = (p, q, s) => [s, lerp(p[1], q[1], (s - p[0]) / (q[0] - p[0]))];
export const WING_SEC = (() => {
    const U1 = [0.025, 0.4],
        U2 = [0.42, 1],
        U3 = [0.8, 0.55];
    return [
        [0, 0],
        U1,
        sAt(U1, U2, 0.12),
        sAt(U1, U2, 0.135),
        U2,
        sAt(U2, U3, 0.785),
        U3,
        [1, 0.22],
        [1, -0.22],
        [0.8, -0.5],
        [0.45, -1],
        [0.025, -0.4]
    ];
})();
export const FIN_SEC = [
    [0, 0],
    [0.03, 0.45],
    [0.45, 1],
    [1, 0.3],
    [1, -0.3],
    [0.45, -1],
    [0.03, -0.45]
];
/** A lifting surface: stations {o: origin [x, y] of the chord line, le, te: z of the edges, t: thickness, p: the
 * parameter of the cuts}, the section `sec`, the thickness axis `ax` (in x, y), the side (1 right, −1 left), and a
 * cap [colour, PBR] that closes the tip. */
export function foil(S, side, st, sec, ax, { cuts = [], paint, cap = null }) {
    const ring = s =>
        sec.map(([c, h]) => {
            const d = (h * s.t) / 2;
            return [side * (s.o[0] + ax[0] * d), s.o[1] + ax[1] * d, lerp(s.le, s.te, c)];
        });
    const rings = st.map(ring),
        ts = st.map(s => s.p);
    const mid = j => {
        const a = st[j],
            b = st[j + 1];
        return [(side * (a.o[0] + b.o[0])) / 2, (a.o[1] + b.o[1]) / 2, (a.le + a.te + b.le + b.te) / 4];
    };
    S.loft(rings, ts, {
        cuts,
        paint,
        inside: (k, t) => {
            let j = 0;
            while (j + 2 < ts.length && t > ts[j + 1]) j++;
            return mid(j);
        }
    });
    if (cap) {
        const e = st.at(-1),
            f = st.at(-2);
        S.poly(rings.at(-1), cap[0], cap[1], [
            side * lerp(e.o[0], f.o[0], 0.3),
            lerp(e.o[1], f.o[1], 0.3),
            (e.le + e.te) / 2
        ]);
    }
}
/** A ring of n points round the axis (cx, cy) at z, radius r. */
export const ringAt = (cx, cy, z, r, n = 8) =>
    Array.from({ length: n }, (_, k) => {
        const a = Math.PI / n + (k * 2 * Math.PI) / n;
        return [cx + r * Math.cos(a), cy + r * Math.sin(a), z];
    });
/** A rectangle with chamfered corners, centred on (cx, cy) at z: half sizes hw, hh, chamfer ch. */
export const rect8 = (cx, cy, z, hw, hh, ch) =>
    [
        [cx + hw, cy + hh - ch],
        [cx + hw - ch, cy + hh],
        [cx - hw + ch, cy + hh],
        [cx - hw, cy + hh - ch],
        [cx - hw, cy - hh + ch],
        [cx - hw + ch, cy - hh],
        [cx + hw - ch, cy - hh],
        [cx + hw, cy - hh + ch]
    ].map(p => [p[0], p[1], z]);
/** Inside point for walls that face their axis: the centre pushed away from the axis through the wall. */
export const facingAxis = (cx, cy) => (k, t, G) => [G[0] + (G[0] - cx), G[1] + (G[1] - cy), G[2]];
