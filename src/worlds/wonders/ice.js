/** Ice and frost: penitents, spiders, polygons, seracs. */
import { unit } from '../../craft/kit.js';
import { axesOf } from '../compass.js';
import { lump, mix, surf } from './parts.js';
import { smooth } from './relief.js';

/** Ice and frost: penitents, spiders, polygons, seracs. */
export const iceModels = {
    penitenti(k, { s, o, r, level, ground, block }) {
        const A = axesOf(s),
            E = A.east,
            N = A.north,
            tilt = Math.min(0.7, Math.abs(A.lat)),
            lean = [A.noon[0] * Math.tan(tilt), A.noon[1] * Math.tan(tilt)],
            q = o.seed % 37,
            R = o.r * 0.62;
        const snow = [0.94, 0.96, 1, 1],
            blue = [0.66, 0.8, 0.96, 1];
        k.paint([1, 1, 1, 1], 0, 0.38, 0.02);
        for (let row = -R; row <= R; row += 2.6)
            for (let col = -R; col <= R; col += 2) {
                const x = E[0] * col + N[0] * row + (r() - 0.5) * 0.9,
                    z = E[1] * col + N[1] * row + (r() - 0.5) * 0.9,
                    d = Math.hypot(x, z);
                if (d > R) continue;
                const H = o.tallest * (0.45 + 0.55 * r()) * (1 - 0.55 * smooth(R * 0.6, R, d)),
                    g = ground(x, z),
                    sec = [0.55, 0.5, 0.4, 0.26, 0.1, 0.02];
                surf(
                    k,
                    level ? 4 : 6,
                    level ? 2 : 5,
                    (u, v) => {
                        const a = u * Math.PI * 2,
                            j = Math.round(v * 5),
                            y = -0.4 + v * (H + 0.4),
                            w = sec[j] * (1 + 0.25 * Math.sin(a * 2 + q + col)),
                            along = Math.cos(a) * w * 1.6,
                            across = Math.sin(a) * w * 0.45;
                        return [
                            x + E[0] * along + N[0] * across + lean[0] * Math.max(0, y),
                            g + y,
                            z + E[1] * along + N[1] * across + lean[1] * Math.max(0, y)
                        ];
                    },
                    (u, v) => mix(blue, snow, Math.min(1, v * 1.4)),
                    (u, v, p) => [p[0] - x, 0, p[2] - z],
                    true
                );
            }
        block(0, 0, R * 0.85);
    },
    ragni(k, { o, r, level, ground, soil }) {
        const q = o.seed % 29,
            dark = [0.05, 0.045, 0.04, 1];
        const strip = (pts, w0, w1) => {
            k.paint([1, 1, 1, 1], 0, 0.95);
            surf(
                k,
                pts.length - 1,
                1,
                (u, v) => {
                    const j = Math.round(u * (pts.length - 1)),
                        a = pts[Math.max(0, j - 1)],
                        b = pts[Math.min(pts.length - 1, j + 1)],
                        t = unit([b[0] - a[0], 0, b[1] - a[1]]),
                        w = (w0 + (w1 - w0) * u) * (v - 0.5),
                        x = pts[j][0] - t[2] * w,
                        z = pts[j][1] + t[0] * w;
                    return [x, ground(x, z) + 0.12, z];
                },
                (u, v, p) => mix([...soil(p[0], p[2]), 1], dark, 0.92 - u * 0.2),
                () => [0, 1, 0]
            );
        };
        for (let n = 0; n < o.count; n++) {
            const ca = r() * Math.PI * 2,
                cd = n ? r() * o.r * 0.65 : 0,
                cx = Math.cos(ca) * cd,
                cz = Math.sin(ca) * cd,
                size = ((n ? 0.45 + r() * 0.45 : 1) * o.widest) / 2,
                arms = 11 + Math.floor(r() * 8);
            for (let a = 0; a < arms; a++) {
                // The same random path at both levels: the far model keeps every other point and leaves out the branches.
                let ang = (a / arms) * Math.PI * 2 + r() * 0.3,
                    x = cx,
                    z = cz;
                const len = size * (0.6 + r() * 0.4),
                    pts = [[x, z]],
                    steps = 8;
                for (let t = 1; t <= steps; t++) {
                    ang += (r() - 0.5) * 0.35;
                    x += (Math.cos(ang) * len) / steps;
                    z += (Math.sin(ang) * len) / steps;
                    pts.push([x, z]);
                }
                strip(level ? pts.filter((_, t) => t % 2 === 0) : pts, 1.3, 0.2);
                for (const side of [-1, 1]) {
                    const grow = r() < 0.55,
                        from = pts[Math.floor(steps * (0.45 + r() * 0.25))],
                        sub2 = [[...from]];
                    let b = ang + side * (0.5 + r() * 0.4),
                        sx = from[0],
                        sz = from[1];
                    for (let t = 1; t <= 4; t++) {
                        b += (r() - 0.5) * 0.3;
                        sx += Math.cos(b) * len * 0.1;
                        sz += Math.sin(b) * len * 0.1;
                        sub2.push([sx, sz]);
                    }
                    if (grow && !level) strip(sub2, 0.5, 0.1);
                }
            }
            // A fan of dark dust blown from the centre.
            const fa = r() * Math.PI * 2,
                fl = size * (0.5 + r() * 0.5);
            k.paint([1, 1, 1, 1], 0, 0.95);
            surf(
                k,
                level ? 4 : 8,
                level ? 2 : 4,
                (u, v) => {
                    const d = u * fl,
                        w = Math.sin(u * Math.PI) * fl * 0.28 * (v - 0.5) * 2,
                        x = cx + Math.cos(fa) * d - Math.sin(fa) * w,
                        z = cz + Math.sin(fa) * d + Math.cos(fa) * w;
                    return [x, ground(x, z) + 0.09, z];
                },
                (u, v, p) => mix([...soil(p[0], p[2]), 1], dark, 0.45 * (1 - u) * (1 - Math.abs(v - 0.5) * 1.8)),
                () => [0, 1, 0]
            );
            lump(k, [cx, ground(cx, cz) - 0.05, cz], [0.9, 0.12, 0.9], q + n, 0.2, () => dark, level);
        }
    },
    poligoni(k, { o, r, level }) {
        const c = o.cell,
            R = o.size * (level ? 0.55 : 1),
            q = o.seed % 19,
            rows = Math.ceil(R / (c * 0.866)) + 1,
            cols = Math.ceil(R / c) + 1,
            jit = (i, j) => [
                ((Math.sin(i * 12.9 + j * 78.2 + q) * 43758.5) % 1) * c * 0.22,
                ((Math.sin(i * 39.3 + j * 11.1 + q) * 24634.6) % 1) * c * 0.22
            ];
        const odd = j => ((j % 2) + 2) % 2,
            node = (i, j) => {
                const [a, b] = jit(i, j);
                return [(i + odd(j) * 0.5) * c + a, j * c * 0.866 + b];
            };
        const salt = [0.95, 0.94, 0.91, 1],
            shade = [0.83, 0.82, 0.78, 1];
        k.paint([1, 1, 1, 1], 0, 0.82);
        const ridge = (A, B) => {
            const t = unit([B[0] - A[0], 0, B[1] - A[1]]),
                w = c * 0.11,
                h = 0.12 + 0.1 * Math.abs(Math.sin(A[0] * 3.1 + B[1] * 2.3)),
                nx = -t[2] * w,
                nz = t[0] * w;
            const top = [
                [A[0], h, A[1]],
                [B[0], h, B[1]]
            ];
            k.quad([A[0] + nx, 0, A[1] + nz], [B[0] + nx, 0, B[1] + nz], top[1], top[0], shade);
            k.quad(top[0], top[1], [B[0] - nx, 0, B[1] - nz], [A[0] - nx, 0, A[1] - nz], salt);
        };
        for (let j = -rows; j <= rows; j++)
            for (let i = -cols; i <= cols; i++) {
                const P = node(i, j);
                if (Math.hypot(P[0], P[1]) > R) continue;
                for (const [di, dj] of [
                    [1, 0],
                    [odd(j) ? 1 : 0, 1],
                    [odd(j) ? 0 : -1, 1]
                ]) {
                    const Q = node(i + di, j + dj);
                    if (Math.hypot(Q[0], Q[1]) <= R && (i + j * 7 + q) % 11 !== 0) ridge(P, Q);
                }
            }
    },
    seracchi(k, { o, r, level, ground, block }) {
        const q = o.seed % 11,
            ice = [0.46, 0.7, 0.93, 1],
            deep = [0.22, 0.44, 0.74, 1],
            snow = [0.94, 0.96, 1, 1],
            spots = [];
        for (let t = 0; t < 300 && spots.length < o.count; t++) {
            const a = r() * Math.PI * 2,
                d = Math.sqrt(r()) * o.r * 0.7,
                x = Math.cos(a) * d,
                z = Math.sin(a) * d;
            if (spots.some(p => Math.hypot(p[0] - x, p[1] - z) < 5.5)) continue;
            spots.push([x, z]);
        }
        k.paint([1, 1, 1, 1], 0.1, 0.16, 0.1);
        spots.forEach(([x, z], j) => {
            // A tower of two or three tiers: irregular prisms with faceted sides, each a little smaller and shifted
            // over the one below, and a jagged top under a cap of snow.
            const H = o.tallest * (j === 0 ? 1 : 0.3 + r() * 0.6),
                w = 2.8 + r() * 2.6,
                n = 6 + Math.floor(r() * 3),
                g = ground(x, z),
                turn = r() * 6,
                tiers = H > 4 ? 3 : 2,
                bands = level ? 1 : 3;
            const radii = Array.from({ length: n }, () => 0.55 + 0.45 * r()),
                lean = [(r() - 0.5) * 0.7, (r() - 0.5) * 0.7],
                shifts = Array.from({ length: tiers }, (_, t) => [
                    (lean[0] * t * H) / tiers + (r() - 0.5) * 1.2,
                    (lean[1] * t * H) / tiers + (r() - 0.5) * 1.2
                ]),
                jag = Array.from({ length: n }, () => r());
            let y0 = -1;
            for (let t = 0; t < tiers; t++) {
                const y1 = t === tiers - 1 ? H : y0 + ((H + 1) / tiers) * (0.9 + r() * 0.2),
                    k0 = 1 - t * 0.18,
                    k1 = 1 - (t + 1) * 0.18 + 0.05,
                    sx = shifts[t][0],
                    sz = shifts[t][1];
                const P = (s2, f) => {
                    const a = (s2 / n) * Math.PI * 2 + turn,
                        rr =
                            w *
                            radii[s2] *
                            (k0 + (k1 - k0) * f) *
                            (1 + (level ? 0 : 0.06 * Math.sin(s2 * 3.1 + f * 7 + j))),
                        y = y0 + (y1 - y0) * f;
                    return [x + sx + Math.cos(a) * rr, g + y, z + sz + Math.sin(a) * rr];
                };
                // Faces in the shade and fresh fractures are deep blue, the others whitened by frost and snow.
                for (let s2 = 0; s2 < n; s2++) {
                    const u = (s2 + 1) % n,
                        fresh = jag[s2] < 0.45;
                    for (let b = 0; b < bands; b++) {
                        const f0 = b / bands,
                            f1 = (b + 1) / bands;
                        k.quad(
                            P(u, f0),
                            P(s2, f0),
                            P(s2, f1),
                            P(u, f1),
                            fresh ? mix(deep, ice, 0.3 + 0.4 * f1) : mix(ice, [0.86, 0.92, 0.98, 1], 0.45 + 0.3 * f1)
                        );
                    }
                }
                if (t === tiers - 1) {
                    // The top: a ridge of two points over the last tier, covered by snow.
                    const c0 = [
                            x + sx + Math.cos(turn) * w * 0.2,
                            g + H * (1.04 + jag[0] * 0.06),
                            z + sz + Math.sin(turn) * w * 0.2
                        ],
                        c1 = [
                            x + sx - Math.cos(turn) * w * 0.25,
                            g + H * (0.98 + jag[1] * 0.05),
                            z + sz - Math.sin(turn) * w * 0.25
                        ];
                    for (let s2 = 0; s2 < n; s2++) {
                        const u = (s2 + 1) % n,
                            a = P(s2, 1),
                            b = P(u, 1),
                            top = s2 < n / 2 ? c0 : c1;
                        k.tri(b, a, top, snow);
                    }
                    k.tri(P(0, 1), P(Math.floor(n / 2), 1), c0, snow);
                    k.tri(P(Math.floor(n / 2), 1), P(0, 1), c1, snow);
                } else {
                    // A ledge of snow on the step between two tiers.
                    for (let s2 = 0; s2 < n; s2++) {
                        const u = (s2 + 1) % n,
                            a = P(s2, 1),
                            b = P(u, 1),
                            mid = [x + sx, g + y1 + 0.05, z + sz];
                        k.tri(b, a, mid, snow);
                    }
                }
                y0 = y1 - 0.2;
            }
            block(x, z, w * 0.85);
        });
        // Blocks of ice fallen from the towers.
        for (let j = 0; j < 12; j++) {
            const a = r() * Math.PI * 2,
                d = Math.sqrt(r()) * o.r * 0.85,
                x = Math.cos(a) * d,
                z = Math.sin(a) * d,
                sz = 0.5 + r() * 1.3;
            if (level && j >= 5) continue;
            k.paint([1, 1, 1, 1], 0.1, 0.2, 0.06);
            lump(
                k,
                [x, ground(x, z) + sz * 0.3, z],
                [sz * 1.2, sz * 0.8, sz],
                q + j,
                0.35,
                () => mix(ice, [0.86, 0.92, 0.98, 1], 0.4),
                level,
                a
            );
        }
    }
};
