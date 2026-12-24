/** Parts of the buildings: vectors, shells, tubes, portholes, hatches, lamps. */
import { hash, TAU } from '../../craft/kit.js';

export const PLINTH = 2.5;

export const round = x => Math.round(x * 100) / 100;

export const add = (a, b) => a.map((v, i) => v + b[i]),
    sub = (a, b) => a.map((v, i) => v - b[i]),
    mul = (a, s) => a.map(v => v * s),
    dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

export const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
    unit = a => {
        const l = Math.hypot(...a) || 1;
        return a.map(v => v / l);
    };

export const shade = (c, f) => [c[0] * f, c[1] * f, c[2] * f, c[3] ?? 1];

/** Smooth surface through rows of points with the same count, closed loops or open arcs: normals are averaged,
 * so curved shells read as curved and not as facets. Closed rows may be capped at either end. */
export function smooth(k, rows, { closed = true, capStart = false, capEnd = false, paint = null } = {}) {
    const R = rows.length,
        n = rows[0].length,
        J = j => (closed ? ((j % n) + n) % n : Math.max(0, Math.min(n - 1, j))),
        P = (i, j) => rows[Math.max(0, Math.min(R - 1, i))][J(j)];
    const centre = rows.map(r =>
            mul(
                r.reduce((a, p) => add(a, p), [0, 0, 0]),
                1 / n
            )
        ),
        base = k.v.length / 16,
        normals = [];
    for (let i = 0; i < R; i++)
        for (let j = 0; j < n; j++) {
            const raw = cross(sub(P(i + 1, j), P(i - 1, j)), sub(P(i, j + 1), P(i, j - 1)));
            let nn = unit(raw);
            // A row shrunk to a point (the tip of a seed or a pod) takes the direction of the axis.
            if (Math.hypot(...raw) < 1e-9) nn = unit(i ? sub(centre[i], centre[i - 1]) : sub(centre[0], centre[1]));
            else if (dot(nn, sub(P(i, j), centre[i])) < 0) nn = mul(nn, -1);
            if (paint) normals.push(nn);
            else k.vertex(P(i, j), nn, j / n, i / Math.max(1, R - 1));
        }
    // With `paint(i, j)` every quad takes its own colour and PBR (panels, window bands): its corners are not
    // shared, but keep the averaged normals, so the surface still reads as smooth.
    const keep = [k.color, k.pbr];
    for (let i = 0; i + 1 < R; i++)
        for (let j = 0; j < (closed ? n : n - 1); j++) {
            const j1 = (j + 1) % n,
                f = cross(sub(P(i, j1), P(i, j)), sub(P(i + 1, j), P(i, j))),
                out = dot(f, sub(P(i, j), centre[i])) > 0;
            let a, b, c, d;
            if (paint) {
                const look = paint(i, j);
                if (look) k.paint(...look);
                else [k.color, k.pbr] = keep;
                const V = (ii, jj) => k.vertex(P(ii, jj), normals[ii * n + jj]);
                a = V(i, j);
                b = V(i, j1);
                c = V(i + 1, j1);
                d = V(i + 1, j);
            } else {
                a = base + i * n + j;
                b = base + i * n + j1;
                c = base + (i + 1) * n + j1;
                d = base + (i + 1) * n + j;
            }
            if (out) k.i.push(a, b, c, a, c, d);
            else k.i.push(a, c, b, a, d, c);
        }
    [k.color, k.pbr] = keep;
    if (closed)
        for (const [i, on, s] of [
            [0, capStart, -1],
            [R - 1, capEnd, 1]
        ])
            if (on) {
                const c = centre[i],
                    nn = mul(unit(sub(centre[Math.min(R - 1, i + 1)], centre[Math.max(0, i - 1)])), s),
                    m = k.vertex(c, nn);
                for (let j = 0; j < n; j++) {
                    const p = k.vertex(rows[i][j], nn),
                        q = k.vertex(rows[i][(j + 1) % n], nn);
                    if (dot(cross(sub(rows[i][(j + 1) % n], c), sub(rows[i][j], c)), nn) > 0) k.i.push(m, q, p);
                    else k.i.push(m, p, q);
                }
            }
}

/** Tube swept along a polyline, with radius `r` (a number or a function of the fraction along the line) and
 * frames carried along the line, so twisted strands, roots and branches stay round. */
export function sweep(k, pts, r, sides = 8, { capEnd = true } = {}) {
    sides = k.low ? Math.max(4, Math.round(sides * 0.6)) : sides;
    const T = pts.map((p, i) => unit(sub(pts[Math.min(pts.length - 1, i + 1)], pts[Math.max(0, i - 1)])));
    let u = unit(cross(T[0], Math.abs(T[0][1]) < 0.9 ? [0, 1, 0] : [1, 0, 0]));
    const rows = [];
    for (let i = 0; i < pts.length; i++) {
        u = unit(sub(u, mul(T[i], dot(u, T[i]))));
        const v = cross(T[i], u),
            rr = typeof r === 'function' ? r(i / (pts.length - 1)) : r;
        rows.push(
            Array.from({ length: sides }, (_, j) => {
                const a = (j / sides) * TAU;
                return add(pts[i], add(mul(u, Math.cos(a) * rr), mul(v, Math.sin(a) * rr)));
            })
        );
    }
    smooth(k, rows, { capEnd });
}

/** Ring of `n` points of an ellipse of half axes a (along x) and b (along y) at depth z, centred on (cx, cy). */
export const ring = (n, a, b, z, cx = 0, cy = 0) =>
    Array.from({ length: n }, (_, j) => {
        const t = (j / n) * TAU;
        return [cx + Math.cos(t) * a, cy + Math.sin(t) * b, z];
    });

/** Open half ellipse from angle 0 to π, n + 1 points: the cross-section of vaults and shells on the ground. */
export const arch = (n, a, b) =>
    Array.from({ length: n + 1 }, (_, j) => {
        const t = (j / n) * Math.PI;
        return [Math.cos(t) * a, Math.sin(t) * b];
    });

/** Rounded rectangle of size w × d with corner radius r, counter-clockwise in the xz plane. */
export const rrect = (w, d, r, n = 5) => rrectBase(w, d, r, n);

export const rrectBase = (w, d, r, n = 5) => {
    r = Math.min(r, w / 2 - 0.01, d / 2 - 0.01);
    const out = [];
    for (const [cx, cz, a0] of [
        [w / 2 - r, d / 2 - r, 0],
        [-w / 2 + r, d / 2 - r, Math.PI / 2],
        [-w / 2 + r, -d / 2 + r, Math.PI],
        [w / 2 - r, -d / 2 + r, Math.PI * 1.5]
    ])
        for (let i = 0; i <= n; i++) {
            const a = a0 + ((i / n) * Math.PI) / 2;
            out.push([cx + Math.cos(a) * r, cz + Math.sin(a) * r]);
        }
    return out;
};

/** Ring of n vertical faces between a regular polygon of radius r0 at y0 and one of radius r1 at y1, flat
 * shaded, with a cap on top: hexagonal plans and sloped walls. */
export function frustumN(k, n, r0, r1, y0, y1, { rot = Math.PI / n, top = true } = {}) {
    const P = (r, y, i) => [Math.cos(rot + (i * TAU) / n) * r, y, Math.sin(rot + (i * TAU) / n) * r];
    for (let i = 0; i < n; i++) k.quad(P(r0, y0, i + 1), P(r0, y0, i), P(r1, y1, i), P(r1, y1, i + 1));
    if (top) for (let i = 0; i < n; i++) k.tri([0, y1, 0], P(r1, y1, i + 1), P(r1, y1, i));
}

/** Oblate seed: a body of revolution round the vertical axis, flatter below and domed above, centred at c with
 * radius R and height H; `paint(i, j)` may colour its panels. Returns the height of its rim. */
export function lens(k, c, R, H, M, N, paint = null) {
    const rows = [];
    for (let i = 0; i <= N; i++) {
        const t = 0.05 + (0.9 * i) / N,
            th = t * Math.PI,
            r = R * Math.sin(th) ** 0.75,
            y = c[1] - Math.cos(th) * H * (th < Math.PI / 2 ? 0.38 : 0.62);
        rows.push(
            Array.from({ length: M }, (_, j) => {
                const a = (j / M) * TAU;
                return [c[0] + Math.cos(a) * r, y, c[2] + Math.sin(a) * r];
            })
        );
    }
    smooth(k, rows, { capStart: true, capEnd: true, paint });
    return c[1];
}

/** Seed-shaped body along x, centred at c, of length L, width W and height H: blunt towards +x and tapered
 * behind, rising slightly towards the front. `paint(i, j)` may colour its panels; rows run from the back. */
export function seed(k, c, L, W, H, M, N, paint = null, rise = 0.12) {
    const rows = [];
    for (let i = 0; i <= N; i++) {
        const t = 0.03 + (0.97 * i) / N,
            f = Math.sin(Math.PI * Math.min(1, t) ** 1.35) ** 0.62,
            x = c[0] + (t - 0.5) * L,
            y = c[1] + (t - 0.5) * L * rise;
        rows.push(
            Array.from({ length: M }, (_, j) => {
                const a = (j / M) * TAU;
                return [x, y + ((Math.sin(a) * H) / 2) * f, c[2] + ((Math.cos(a) * W) / 2) * f];
            })
        );
    }
    smooth(k, rows, { capStart: true, capEnd: true, paint });
    return rows;
}

/** Soil and regolith: the colour of the ground with its grain (kind 1 of material 10). */
export const soil = (k, c) => {
    k.paint(c.soil, 0, 0.95);
    k.pbr = [0, 0.95, 0, 1];
};

/** Horizontal tube along z from z0 to z1, radius r, centred at (x, y): pressurised modules and corridors. */
export function tubeZ(k, x, y, z0, z1, r, seg, bands = 0, caps = false) {
    k.push([x, y, (z0 + z1) / 2], [Math.PI / 2, 0, 0]);
    k.cyl(r, r, -(z1 - z0) / 2, (z1 - z0) / 2, seg, { caps, bands });
    k.pop();
}

/** Horizontal tube along x from x0 to x1, radius r, centred at (y, z). */
export function tubeX(k, y, z, x0, x1, r, seg, caps = true) {
    k.push([(x0 + x1) / 2, y, z], [0, 0, -Math.PI / 2]);
    k.cyl(r, r, -(x1 - x0) / 2, (x1 - x0) / 2, seg, { caps });
    k.pop();
}

/** Shallow dome closing a tube along z: a spherical cap of base radius `r` and depth `d`. */
export function endCap(k, x, y, z, r, d, dir, seg) {
    const R = (r * r + d * d) / (2 * d),
        t1 = Math.asin(Math.min(1, r / R));
    k.push([x, y, z + dir * (d - R)], [(dir * Math.PI) / 2, 0, 0]);
    k.sphere([0, 0, 0], R, seg, Math.max(4, Math.round(seg / 3)), 0, t1);
    k.pop();
}

/** Geodesic dome: an icosahedron subdivided `f` times on each edge, upper half, with glass and opaque panels
 * and, in the detailed model, a frame of struts along the edges. */
export function geodesic(k, c, r, f, glass, frame, col, glow = 0.15) {
    const t = (1 + Math.sqrt(5)) / 2,
        V = [
            [-1, t, 0],
            [1, t, 0],
            [-1, -t, 0],
            [1, -t, 0],
            [0, -1, t],
            [0, 1, t],
            [0, -1, -t],
            [0, 1, -t],
            [t, 0, -1],
            [t, 0, 1],
            [-t, 0, -1],
            [-t, 0, 1]
        ].map(unit);
    const F = [
        [0, 11, 5],
        [0, 5, 1],
        [0, 1, 7],
        [0, 7, 10],
        [0, 10, 11],
        [1, 5, 9],
        [5, 11, 4],
        [11, 10, 2],
        [10, 7, 6],
        [7, 1, 8],
        [3, 9, 4],
        [3, 4, 2],
        [3, 2, 6],
        [3, 6, 8],
        [3, 8, 9],
        [4, 9, 5],
        [2, 4, 11],
        [6, 2, 10],
        [8, 6, 7],
        [9, 8, 1]
    ];
    // A vertex of the icosahedron at the top: the panels round the zenith form a pentagon, as in real domes.
    const tilt = Math.atan2(1, t),
        rot = p => [p[0] * Math.cos(tilt) - p[1] * Math.sin(tilt), p[0] * Math.sin(tilt) + p[1] * Math.cos(tilt), p[2]],
        edges = new Map();
    let n = 0;
    for (const [a, b, d] of F)
        for (let i = 0; i < f; i++)
            for (let j = 0; j < f - i; j++)
                for (const up of [0, 1]) {
                    if (up && j === f - i - 1) continue;
                    const P = (u, v) =>
                        unit(rot(add(add(mul(V[a], 1 - (u + v) / f), mul(V[b], u / f)), mul(V[d], v / f))));
                    const tri = up ? [P(i + 1, j), P(i + 1, j + 1), P(i, j + 1)] : [P(i, j), P(i + 1, j), P(i, j + 1)];
                    if ((tri[0][1] + tri[1][1] + tri[2][1]) / 3 < -0.05) continue;
                    const q = tri.map(p => [c[0] + p[0] * r, c[1] + Math.max(p[1], 0) * r, c[2] + p[2] * r]),
                        mid = mul(add(add(tri[0], tri[1]), tri[2]), 1 / 3);
                    // Opaque panels low down and a few glass ones; more glass towards the top.
                    const isGlass = hash(n++, f, r) < glass * (0.4 + 1.2 * Math.max(0, mid[1]));
                    if (isGlass) k.paint(col.glass, 0.85, 0.08, glow);
                    else k.paint(shade(col.hull, 0.9 + 0.2 * hash(n, r)), 0.15, 0.55);
                    k.tri(q[0], q[2], q[1]);
                    if (frame && !k.low)
                        for (const [p, s] of [
                            [q[0], q[1]],
                            [q[1], q[2]],
                            [q[2], q[0]]
                        ]) {
                            const key = [p, s]
                                .map(v => v.map(x => x.toFixed(2)).join())
                                .sort()
                                .join('|');
                            if (!edges.has(key)) edges.set(key, [p, s]);
                        }
                }
    if (frame && !k.low) {
        k.paint(col.steel, 0.7, 0.35);
        for (const [p, s] of edges.values()) k.beam(p, s, 0.045);
    }
}

/** Regolith or soil mound over a building: a rough half ellipsoid with semi-axes a (x), h (y), b (z). */
export function mound(k, c, a, b, h, seed) {
    k.push(c);
    k.sphere(
        [0, 0, 0],
        1,
        26,
        9,
        0,
        Math.PI / 2,
        nn =>
            (1 +
                0.05 * Math.sin(nn[0] * 9 + seed) * Math.sin(nn[2] * 7 - seed) +
                0.03 * Math.sin(nn[0] * 23 - nn[2] * 19)) /
            Math.hypot(nn[0] / a, nn[1] / h, nn[2] / b)
    );
    k.pop();
}

/** Row of round windows along z on the side x = ±r of a tube along z, lit from inside. */
export function portholes(k, x, y, z0, z1, side, col, gap = 1.25) {
    if (k.low) return;
    for (let z = z0, i = 0; z <= z1 + 1e-6; z += gap, i++) {
        k.push([x, y, z], [0, 0, (-side * Math.PI) / 2]);
        k.paint(col.dark, 0.6, 0.4);
        k.cyl(0.21, 0.21, -0.02, 0.06, 12, { caps: true });
        k.paint(hash(i, z, x) < 0.6 ? col.window : col.glass, 0.7, 0.25, hash(i, z, x) < 0.6 ? 1 : 0.05);
        k.cyl(0.14, 0.14, 0.06, 0.075, 12, { caps: true });
        k.pop();
    }
}

/** Pipe from a to b with flanges every 2.5 units. */
export function pipe(k, a, b, r, color) {
    const d = sub(b, a),
        L = Math.hypot(...d);
    if (L < 1e-3) return;
    k.paint(color, 0.7, 0.35);
    const yaw = Math.atan2(d[0], d[2]),
        pitch = Math.atan2(Math.hypot(d[0], d[2]), d[1]);
    k.push(a, [pitch, yaw, 0]);
    k.cyl(r, r, 0, L, 10, { caps: false });
    if (!k.low) for (let s = 1.2; s < L - 0.3; s += 2.5) k.cyl(r * 1.45, r * 1.45, s, s + 0.1, 10, { caps: true });
    k.pop();
}

/** Hatch with a frame and a status light on the face x = x0, centred at height y and depth z. */
export function hatch(k, x0, y, z, w, h, c) {
    k.paint(c.dark, 0.5, 0.5);
    k.box([x0 + 0.03, y, z], [0.05, h / 2, w / 2]);
    k.paint(c.steel, 0.7, 0.35);
    k.box([x0 + 0.07, y + h / 2 + 0.05, z], [0.05, 0.05, w / 2 + 0.08]);
    for (const s of [-1, 1]) k.box([x0 + 0.07, y, z + s * (w / 2 + 0.04)], [0.05, h / 2 + 0.1, 0.04]);
    if (!k.low) {
        k.paint(c.dark, 0.4, 0.6);
        k.box([x0 + 0.09, y + h * 0.15, z], [0.02, h * 0.25, w * 0.32]);
        k.paint(c.accent, 0.2, 0.4, 1.2);
        k.box([x0 + 0.1, y + h * 0.3, z + w / 2 + 0.18], [0.03, 0.06, 0.03]);
    }
}

/** Band of windows on a wall facing `n` (a unit axis), of length `len` along `t`, at height y: glass, lit panes
 * and mullions. A share `lit` of the panes is lit. */
export function windowBand(k, c, centre, n, t, len, y, h, lit = 0.6) {
    const ax = v => [Math.abs(v[0]), Math.abs(v[1]), Math.abs(v[2])],
        T = ax(t),
        N = ax(n),
        half = (along, across) => add(mul(T, along), mul(N, across));
    k.paint(shade(c.glass, 0.7), 0.85, 0.1, 0.03);
    k.box(add(add(centre, mul(n, 0.02)), [0, y, 0]), add(half(len / 2, 0.03), [0, h / 2, 0]));
    if (k.low) return;
    const m = Math.max(2, Math.round(len / 0.85));
    for (let i = 0; i < m; i++) {
        const u = -len / 2 + ((i + 0.5) * len) / m;
        if (hash(i, centre[0] + y * 3, centre[2] + n[0]) > lit) continue;
        k.paint(c.window, 0.7, 0.25, 1);
        k.box(
            add(add(centre, mul(n, 0.05)), add(mul(t, u), [0, y, 0])),
            add(half((len / m) * 0.38, 0.01), [0, h * 0.4, 0])
        );
    }
    k.paint(c.steel, 0.6, 0.4);
    for (let i = 0; i <= m; i++) {
        const u = -len / 2 + (i * len) / m;
        k.box(add(add(centre, mul(n, 0.06)), add(mul(t, u), [0, y, 0])), add(half(0.03, 0.02), [0, h / 2 + 0.03, 0]));
    }
}

/** Block with chamfered vertical edges, dark seams between the floors and a cornice: c is its centre on the
 * ground, w its size along x, d along z, from height y0 to y0 + h. */
export function block(k, c, w, d, h, y0, color, chamfer = 0.25, seams = 1.5) {
    const x = w / 2,
        z = d / 2,
        e = Math.min(chamfer, x * 0.4, z * 0.4),
        poly = [
            [x - e, -z],
            [x, -z + e],
            [x, z - e],
            [x - e, z],
            [-x + e, z],
            [-x, z - e],
            [-x, -z + e],
            [-x + e, -z]
        ],
        grow = g => poly.map(([px, pz]) => [px * (1 + g / x), pz * (1 + g / z)]);
    k.push([c[0], 0, c[2]]);
    k.paint(color, 0.1, 0.7);
    k.extrude(poly, y0, y0 + h);
    if (!k.low && seams) {
        k.paint(shade(color, 0.6), 0.1, 0.8);
        for (let yy = y0 + seams; yy < y0 + h - 0.2; yy += seams) k.extrude(grow(0.015), yy - 0.03, yy + 0.03);
    }
    k.paint(shade(color, 0.82), 0.15, 0.6);
    k.extrude(grow(0.06), y0 + h - 0.02, y0 + h + 0.12);
    k.pop();
}

/** Small glowing bulb: lights of pads, masts and paths. */
export function lamp(k, p, color, size = 0.12) {
    if (k.low) return;
    k.paint(color, 0, 0.4, 3);
    k.sphere(p, size, 8, 5);
}

/** Shell grown on the ground: rows of half ellipses across z, from z0 to z1, with half width w(t) and height
 * h(t) for t from 0 to 1, flaring out at the foot. */
export function shell(k, z0, z1, w, h, N, n, flare = 0.14) {
    const rows = [];
    for (let i = 0; i <= N; i++) {
        const t = i / N,
            z = z0 + (z1 - z0) * t;
        rows.push(arch(n, 1, 1).map(([cx, sy]) => [cx * w(t) * (1 + flare * (1 - sy) ** 4), sy * h(t), z]));
    }
    smooth(k, rows, { closed: false });
    return rows;
}

/** Dust: near the ground the colours turn towards the colour of the soil, as on buildings in a dusty place. */
export function weather(m, soil, top = 1.6) {
    for (let i = 0; i < m.v.length; i += 16) {
        const y = m.v[i + 1];
        if (y >= top || m.v[i + 14] > 0.5) continue;
        const t = Math.min(1, (top - Math.max(y, 0)) / top) ** 1.5 * 0.6;
        for (let q = 0; q < 3; q++) m.v[i + 8 + q] += (soil[q] - m.v[i + 8 + q]) * t;
    }
    return m;
}
