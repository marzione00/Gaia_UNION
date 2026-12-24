/** Plants and fungi. */
import { curve, noise, WHITE } from '../organic.js';
import { add, cross, mul, shade, TAU, unit } from './parts.js';

export function tuft({ low, p, ring, S, D }) {
    const n = low ? Math.min(5, p.blades) : p.blades;
    for (let k = 0; k < n; k++) {
        const a = ring(n, k, 0.3),
            d = p.spread * (0.4 + (0.6 * ((k * 7) % 5)) / 5),
            h = p.height * (0.7 + (0.3 * ((k * 3) % 4)) / 4),
            o = [Math.cos(a), 0, Math.sin(a)],
            side = [-o[2], 0, o[0]],
            lean = 0.35 + 0.5 * p.curl;
        const pts = curve(
            [
                mul(o, d * 0.2),
                add(mul(o, d * 0.5), [0, h * 0.5, 0]),
                add(mul(o, d * (1 + lean)), [0, h * 0.92, 0]),
                add(mul(o, d * (1.3 + lean * 1.6)), [0, h * (0.95 - 0.25 * p.curl), 0])
            ],
            S.n(2, 1)
        );
        S.ribbon(
            pts,
            t => 0.035 * (1 - t * 0.85),
            side,
            i => (i ? WHITE : D),
            { fold: 0.3 }
        );
    }
}

export function fern({ S, p, ring, low, A }) {
    const n = S.n(p.fronds, 4);
    for (let k = 0; k < n; k++) {
        const a = ring(n, k),
            o = [Math.cos(a), 0, Math.sin(a)],
            side = [-o[2], 0, o[0]],
            L = p.length * (0.85 + 0.15 * (k % 2)),
            rise = p.rise + 0.15 * (k % 2);
        const pts = curve(
            [
                [0, 0.06, 0],
                add(mul(o, L * 0.35), [0, 0.06 + rise * L * 0.55, 0]),
                add(mul(o, L * 0.75), [0, 0.06 + rise * L * 0.5, 0]),
                add(mul(o, L), [0, 0.06 + rise * L * 0.15, 0])
            ],
            S.n(3, 2)
        );
        // Pinnae: the frond widens and narrows with a saw tooth along its edge.
        S.ribbon(
            pts,
            t =>
                p.width *
                Math.sin(Math.PI * Math.min(1, 0.05 + t)) ** 0.8 *
                (low ? 1 : 0.8 + 0.4 * (Math.round(t * 24) % 2)),
            side,
            WHITE,
            { fold: 0.35 }
        );
    }
    if (p.heart > 0.4 && !low) {
        const pts = [];
        for (let i = 0; i <= 12; i++) {
            const t = i / 12,
                a = t * TAU * 1.2,
                r = 0.09 * (1 - t * 0.8);
            pts.push([Math.cos(a) * r * 0.3, 0.1 + 0.12 * t + Math.sin(a) * r, Math.sin(a) * r * 0.2]);
        }
        S.tube(pts, t => 0.025 * (1 - t * 0.6), 5, A);
    }
}

export function reeds({ low, p, ring, S, D, leaf, A }) {
    const n = Math.min(low ? 4 : 8, p.stems);
    for (let k = 0; k < n; k++) {
        const a = ring(n, k, 1.1),
            d = 0.08 + 0.1 * (k % 3),
            o = [Math.cos(a), 0, Math.sin(a)],
            h = p.height * (0.75 + (0.25 * ((k * 5) % 4)) / 4),
            tip = add(mul(o, d * 1.6 + 0.08), [0, h, 0]);
        const stem = curve([mul(o, d), add(mul(o, d * 1.25), [0, h * 0.55, 0]), tip], S.n(3, 1));
        S.tube(
            stem,
            t => 0.024 * (1 - t * 0.5),
            4,
            i => (i ? WHITE : D),
            { capEnd: false }
        );
        for (const q of low ? [] : [0.3 + 0.2 * (k % 2)]) {
            const at = stem[Math.round(q * (stem.length - 1))],
                dir = unit(add(o, [Math.sin(a + q * 9) * 0.6, 0.8, Math.cos(a + q * 9) * 0.6]));
            leaf(at, dir, unit(cross(dir, [0, 1, 0])), h * 0.45, 0.03, WHITE, 0.5, 4);
        }
        if (p.plume > 0.3 && (!low || k % 2 === 0))
            S.ellipsoid(
                add(tip, [0, 0.1 + 0.05 * p.plume, 0]),
                [0.04 + 0.03 * p.plume, 0.12 + 0.1 * p.plume, 0.04 + 0.03 * p.plume],
                5,
                3,
                k % 2 ? A : WHITE,
                dd => 1 + 0.15 * Math.sin(dd[1] * 9 + k)
            );
    }
}

export function tree({ p, S, D, low, lerp, ring, foliage, A }) {
    const H = p.height,
        top = [p.bend * H * 0.3, H, 0],
        W = p.width * 1.2;
    const trunk = curve(
        [[0, 0, 0], [p.bend * H * 0.1, H * 0.4, 0], [p.bend * H * 0.25, H * 0.75, 0.02], top],
        S.n(3, 2)
    );
    S.tube(trunk, t => p.trunk * (1 + 0.7 * Math.max(0, 1 - t * 6) ** 2) * (1 - 0.45 * t), 7, D, {
        capEnd: false
    });
    if (!low)
        for (let k = 0; k < 4; k++) {
            const a = k * 1.7 + 0.4,
                o = [Math.cos(a), 0, Math.sin(a)];
            S.tube(
                curve(
                    [
                        add(mul(o, p.trunk * 0.5), [0, H * 0.06, 0]),
                        add(mul(o, p.trunk * 1.6), [0, 0.02, 0]),
                        add(mul(o, p.trunk * 2.6), [0, -0.04, 0])
                    ],
                    1
                ),
                t => p.trunk * 0.45 * (1 - t * 0.8),
                4,
                D
            );
        }
    // Branches from the upper trunk towards the crown; `ends` keeps where they arrive.
    const branch = (from, to, r, lift = 0.15) => {
        S.tube(
            curve([from, add(lerp(from, to, 0.5), [0, lift, 0]), to], S.n(2, 1)),
            t => r * (1 - 0.6 * t),
            low ? 3 : 5,
            D,
            { capEnd: !low }
        );
        return to;
    };
    const at = t => trunk[Math.round(t * (trunk.length - 1))];
    if (p.crown === 'ombrello') {
        const n = S.n(5, 2);
        for (let k = 0; k < n; k++) {
            const a = ring(n, k, 0.5),
                o = [Math.cos(a), 0, Math.sin(a)];
            branch(at(0.72), add(top, add(mul(o, W * 0.5), [0, 0.08, 0])), p.trunk * 0.55, 0.2);
        }
        for (let k = 0; k < p.layers; k++) {
            const m = low ? 1 : p.layers > 1 ? 3 : 4;
            for (let q = 0; q < m; q++) {
                const a = (q * TAU) / m + k,
                    d = m > 1 ? W * (1 - k * 0.28) * 0.42 : 0;
                foliage(
                    [top[0] + Math.cos(a) * d, H + 0.14 + k * 0.26 + 0.05 * (q % 2), top[2] + Math.sin(a) * d],
                    [
                        W * (1 - k * 0.28) * (m > 1 ? 0.62 : 1),
                        0.27 - 0.04 * k,
                        W * (1 - k * 0.28) * (m > 1 ? 0.56 : 0.92)
                    ],
                    k * 3.1 + q * 1.7 + H,
                    WHITE,
                    9,
                    6
                );
            }
        }
    } else if (p.crown === 'cono') {
        const n = p.layers + 2,
            step = (H * 0.66) / n;
        for (let k = 0; k < n; k++) {
            const w = W * 0.62 * (1 - k / (n + 0.5)),
                y0 = H * 0.34 + k * step,
                y1 = y0 + step * 1.35,
                cx = top[0] * (0.4 + (0.6 * k) / n),
                M = S.n(14, 7);
            const ringAt = (r, y, jag = 0) =>
                Array.from({ length: M }, (_, j) => {
                    const a = (j / M) * TAU,
                        rr = r * (1 + jag * (j % 2 ? -1 : 1));
                    return [cx + Math.cos(a) * rr, y, Math.sin(a) * rr];
                });
            S.surface(
                [
                    ringAt(0.02, y1),
                    ringAt(w * 0.55, y0 + step * 0.55),
                    ringAt(w, y0 - step * 0.15, 0.12),
                    ringAt(w * 0.35, y0 + step * 0.2)
                ],
                WHITE,
                { capEnd: true }
            );
        }
    } else if (p.crown === 'sfere') {
        const n = 3 + p.layers;
        for (let k = 0; k < n; k++) {
            const a = k * 2.2,
                o = [Math.cos(a), 0, Math.sin(a)],
                end = add(top, add(mul(o, 0.4 * W), [0, 0.12 * (k % 2), 0]));
            if (!low || k < 2) branch(at(0.7 + 0.05 * (k % 3)), end, p.trunk * 0.5);
            foliage(add(end, [0, 0.12, 0]), [0.36 * W, 0.28 * W, 0.36 * W], k * 1.9);
        }
    } else if (p.crown === 'salice') {
        foliage([top[0], H + 0.05, top[2]], [0.72 * W, 0.48, 0.72 * W], H);
        const n = S.n(14, 6);
        for (let k = 0; k < n; k++) {
            const a = ring(n, k, 0.2),
                o = [Math.cos(a), 0, Math.sin(a)],
                s = add(top, add(mul(o, (0.4 + (0.25 * (k % 3)) / 2) * W), [0, -0.15, 0])),
                drop = H * (0.3 + 0.35 * noise(k, H));
            S.ribbon(
                curve(
                    [s, add(s, add(mul(o, 0.15), [0, -drop * 0.5, 0])), add(s, add(mul(o, 0.2), [0, -drop, 0]))],
                    S.n(2, 1)
                ),
                t => 0.08 * (1 - t * 0.6),
                [-o[2], 0, o[0]],
                WHITE,
                { fold: 0.2 }
            );
        }
    } else {
        // Palm: rings along the trunk and arched fronds with leaflets.
        const n = S.n(7, 5);
        for (let k = 0; k < n; k++) {
            const a = ring(n, k),
                o = [Math.cos(a), 0, Math.sin(a)],
                side = [-o[2], 0, o[0]],
                L = 1.15 * W,
                up = 0.35 + 0.15 * (k % 2);
            const pts = curve(
                [
                    top,
                    add(top, add(mul(o, L * 0.35), [0, L * up * 0.6, 0])),
                    add(top, add(mul(o, L * 0.75), [0, L * up * 0.35, 0])),
                    add(top, add(mul(o, L), [0, -L * 0.2, 0]))
                ],
                S.n(3, 2)
            );
            S.ribbon(
                pts,
                t =>
                    0.2 *
                    Math.sin(Math.PI * Math.min(1, 0.05 + t)) ** 0.5 *
                    (low ? 1 : 0.75 + 0.5 * (Math.round(t * 20) % 2)),
                side,
                WHITE,
                { fold: 0.45 }
            );
        }
        if (!low) S.ellipsoid(add(top, [0, -0.05, 0]), [0.13, 0.1, 0.13], 8, 5, A);
    }
}

export function shrub({ S, p, low, D, foliage, A }) {
    const n = S.n(p.clumps, 3);
    for (let k = 0; k < n; k++) {
        const a = k * 2.4,
            d = p.width * (0.2 + (0.25 * (k % 3)) / 2),
            h = p.height * (0.6 + (0.4 * ((k * 5) % 3)) / 2),
            c = [Math.cos(a) * d, h, Math.sin(a) * d];
        if (!low)
            S.tube(
                curve(
                    [
                        [0, 0, 0],
                        [c[0] * 0.3, h * 0.35, c[2] * 0.3],
                        [c[0] * 0.8, h * 0.8, c[2] * 0.8]
                    ],
                    1
                ),
                t => 0.03 * (1 - t * 0.5),
                4,
                D
            );
        foliage(
            c,
            [0.24 * p.width + 0.06, 0.2 * p.height + 0.06, 0.24 * p.width + 0.06],
            k * 2.7,
            WHITE,
            low ? 9 : 11,
            low ? 6 : 7
        );
        if (p.berries && !low && k % 2 === 0)
            S.ellipsoid(add(c, [Math.cos(a) * 0.14, 0.1, Math.sin(a) * 0.14]), [0.04, 0.04, 0.04], 5, 3, A);
    }
}

export function column({ low, S, p, ring, leaf, A }) {
    const M = low ? 12 : 40,
        R = S.n(10, 4),
        prof = t => (t < 0.72 ? 1 : Math.sqrt(Math.max(0, 1 - ((t - 0.72) / 0.28) ** 2)) * 0.94 + 0.06);
    const rows = [];
    for (let i = 0; i <= R; i++) {
        const t = i / R,
            y = p.height * t;
        rows.push(
            Array.from({ length: M }, (_, j) => {
                const a = (j / M) * TAU,
                    r = p.girth * prof(t) * (1 - 0.14 * ((1 - Math.cos(a * p.ribs)) / 2) ** 3) * (1 + 0.08 * (1 - t));
                return [Math.cos(a) * r, y, Math.sin(a) * r];
            })
        );
    }
    S.surface(rows, WHITE, { capEnd: true });
    for (let k = 0; k < p.arms; k++) {
        const a = k * 2.3 + 0.4,
            y = p.height * (0.35 + 0.15 * k),
            o = [Math.cos(a), 0, Math.sin(a)];
        S.tube(
            curve(
                [
                    add(mul(o, p.girth * 0.6), [0, y, 0]),
                    add(mul(o, p.girth * 1.7), [0, y + 0.05, 0]),
                    add(mul(o, p.girth * 1.9), [0, y + 0.35, 0]),
                    add(mul(o, p.girth * 1.9), [0, y + 0.7, 0])
                ],
                2
            ),
            p.girth * 0.45,
            8,
            WHITE
        );
    }
    if (p.flower)
        for (let k = 0; k < S.n(6, 4); k++) {
            const a = ring(S.n(6, 4), k),
                o = [Math.cos(a), 0, Math.sin(a)];
            leaf([0, p.height + 0.01, 0], unit(add(o, [0, 0.8, 0])), [-o[2], 0, o[0]], 0.14, 0.05, A, 0.1, 3);
        }
}

export function cushion({ low, S, p, leaf }) {
    const M = low ? 8 : 22,
        R = S.n(7, 3),
        rows = [];
    for (let i = 0; i <= R; i++) {
        const t = i / R,
            th = (t * Math.PI) / 2;
        rows.push(
            Array.from({ length: M }, (_, j) => {
                const a = (j / M) * TAU,
                    b = 1 + 0.1 * Math.sin(a * 5 + t * 6) * Math.sin(t * 3);
                return [
                    Math.cos(a) * p.width * Math.cos(th) * b,
                    0.02 + p.height * Math.sin(th) * b,
                    Math.sin(a) * p.width * Math.cos(th) * b
                ];
            })
        );
    }
    S.surface(rows, WHITE, { capEnd: true });
    if (!low)
        for (let k = 0; k < p.shoots; k++) {
            const a = k * 2.4,
                d = p.width * (0.3 + (0.55 * (k % 3)) / 2),
                y = 0.02 + p.height * Math.cos(Math.asin(Math.min(1, d / p.width)));
            for (let q = 0; q < 4; q++) {
                const b = (q * TAU) / 4 + a,
                    o = [Math.cos(b), 0, Math.sin(b)];
                leaf(
                    [Math.cos(a) * d, y, Math.sin(a) * d],
                    unit(add(o, [0, 0.6, 0])),
                    [-o[2], 0, o[0]],
                    0.09,
                    0.035,
                    WHITE,
                    0.2,
                    2
                );
            }
        }
}

export function cup({ S, p, low }) {
    const n = S.n(p.tubes, 2);
    for (let k = 0; k < n; k++) {
        const a = k * 2.3,
            d = k ? 0.18 + 0.08 * (k % 2) : 0,
            x = Math.cos(a) * d,
            z = Math.sin(a) * d,
            h = p.height * (1 - 0.15 * k),
            M = S.n(11, 6),
            R = S.n(4, 2),
            rows = [];
        // A vase open at the top: the wall goes up outside and comes back down inside.
        const outer = t => 0.055 + 0.04 * Math.sin(t * Math.PI * 0.9) + 0.1 * t ** 4;
        for (let i = 0; i <= R; i++) {
            const t = i / R;
            rows.push(
                Array.from({ length: M }, (_, j) => {
                    const b = (j / M) * TAU;
                    return [x + Math.cos(b) * outer(t), h * t, z + Math.sin(b) * outer(t)];
                })
            );
        }
        rows.push(rows[R].map(q => [x + (q[0] - x) * 0.7, h * 0.92, z + (q[2] - z) * 0.7]));
        S.surface(rows, i => (i >= R ? WHITE : [0.86, 0.84, 0.78, 1]));
        if (!low)
            S.ellipsoid(
                [x, h * 0.95, z],
                [p.plume * 0.7, p.plume * 0.5, p.plume * 0.7],
                7,
                4,
                WHITE,
                dd => 1 + 0.2 * Math.sin(dd[0] * 7 + k) * Math.sin(dd[2] * 6)
            );
    }
}

export function crust({ S, p, low, D, A }) {
    const n = S.n(p.lobes, 2);
    for (let k = 0; k < n; k++) {
        const a = k * 2.1,
            d = k ? 0.3 : 0,
            c = [Math.cos(a) * d, 0.015, Math.sin(a) * d],
            M = S.n(12, 7),
            rows = [];
        for (const [f, y] of [
            [0.05, 0.045],
            [0.6, 0.04],
            [1, 0.01]
        ])
            rows.push(
                Array.from({ length: M }, (_, j) => {
                    const b = (j / M) * TAU,
                        r = (0.32 + 0.08 * Math.sin(b * 3 + k * 1.7) + 0.04 * Math.sin(b * 7 + k)) * f;
                    return [c[0] + Math.cos(b) * r * 1.15, c[1] + y, c[2] + Math.sin(b) * r];
                })
            );
        S.surface(rows, WHITE, { capStart: true });
    }
    if (!low)
        for (let k = 0; k < Math.min(4, p.bumps); k++) {
            const a = k * 1.9,
                d = 0.2 + 0.1 * (k % 3);
            S.ellipsoid([Math.cos(a) * d, 0.06, Math.sin(a) * d], [0.06, 0.04, 0.06], 6, 3, k % 3 ? D : A);
        }
}

export function fungus({ S, p, D }) {
    const n = S.n(p.caps, 1);
    for (let k = 0; k < n; k++) {
        const a = k * 2.5,
            d = k ? 0.25 + 0.1 * k : 0,
            x = Math.cos(a) * d,
            z = Math.sin(a) * d,
            h = p.height * (1 - 0.2 * k),
            c = p.cap * (1 - 0.15 * k),
            pale = [0.9, 0.86, 0.78, 1];
        S.tube(
            curve(
                [
                    [x, 0, z],
                    [x + 0.02, h * 0.55, z],
                    [x, h, z]
                ],
                S.n(2, 1)
            ),
            t => c * (0.3 - 0.1 * t) * (1 + 0.5 * Math.max(0, 1 - t * 5)),
            7,
            pale,
            { capEnd: false }
        );
        const depth = p.shape === 'piatto' ? 0.25 : p.shape === 'cupola' ? 0.6 : 0.95,
            M = S.n(14, 7),
            R = S.n(4, 2),
            rows = [];
        // The cap: top surface out to a rolled rim, then the gills underneath back to the stem.
        for (let i = 0; i <= R; i++) {
            const t = i / R,
                r = c * Math.sin((t * Math.PI) / 2) ** (p.shape === 'cono' ? 1.4 : 0.8),
                y = h + c * depth * Math.cos((t * Math.PI) / 2) * (p.shape === 'cono' ? 1 : 0.9);
            rows.push(
                Array.from({ length: M }, (_, j) => {
                    const b = (j / M) * TAU,
                        rr = r * (1 + 0.04 * Math.sin(b * 5 + k));
                    return [x + Math.cos(b) * rr, y, z + Math.sin(b) * rr];
                })
            );
        }
        rows.push(rows[R].map(q => [x + (q[0] - x) * 0.96, h - c * 0.06, z + (q[2] - z) * 0.96]));
        rows.push(rows[R].map(q => [x + (q[0] - x) * 0.25, h + 0.01, z + (q[2] - z) * 0.25]));
        S.surface(rows, i => (i > R ? shade(D, 1.4) : WHITE));
    }
}
