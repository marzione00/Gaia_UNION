/** Animals. */
import { curve, profile, WHITE } from '../organic.js';
import { shade, TAU, unit } from './parts.js';

export function grazer({ p, body, limb, low, S, D, A, leaf, eye }) {
    const L = p.length,
        h = p.height,
        y = p.legs + h * 0.38,
        hx = L + p.neck * 0.5,
        hy = y + p.neck * 0.9,
        Z = h * 0.3;
    body(
        [
            [-L * 1.02, y + h * 0.02, 0],
            [-L * 0.72, y + h * 0.05, 0],
            [0, y, 0],
            [L * 0.58, y + h * 0.03, 0],
            [L * 0.9, y + h * 0.12, 0],
            [L + p.neck * 0.22, y + p.neck * 0.5 + h * 0.1, 0],
            [hx - 0.02, hy + 0.02, 0],
            [hx + 0.17, hy - 0.05, 0]
        ],
        [h * 0.14, h * 0.34, h * 0.38, h * 0.35, h * 0.24, 0.12, 0.12, 0.05],
        [h * 0.12, Z * 0.92, Z, Z * 0.9, Z * 0.6, 0.1, 0.1, 0.045],
        9,
        WHITE,
        3
    );
    for (const [fx, front] of [
        [0.62, true],
        [-0.62, false]
    ])
        for (const s of [1, -1]) {
            const x = fx * L,
                z = s * Z * 0.55,
                top = [x, y - h * 0.05, z];
            limb(
                front
                    ? [top, [x + 0.02, p.legs * 0.72, z], [x + 0.01, p.legs * 0.32, z], [x + 0.04, 0.05, z]]
                    : [
                          [x, y, z],
                          [x + 0.07, p.legs * 0.72, z],
                          [x - 0.07, p.legs * 0.38, z],
                          [x - 0.01, 0.05, z]
                      ],
                p.thick * (front ? 1.7 : 2.1),
                p.thick * 0.75,
                0.45
            );
            if (!low)
                S.ellipsoid(
                    [x + (front ? 0.055 : 0.01), 0.03, z],
                    [p.thick * 1.25, 0.035, p.thick * 1.1],
                    6,
                    3,
                    [0.12, 0.1, 0.09, 1]
                );
        }
    S.tube(
        curve(
            [
                [-L * 1.02, y + h * 0.02, 0],
                [-L * 1.1, y - h * 0.1, 0],
                [-L * 1.12, y - h * 0.2 - p.tail, 0]
            ],
            2
        ),
        t => 0.035 * (1 - t * 0.5),
        4,
        i => (i > 3 ? D : WHITE)
    );
    for (let k = 0; k < p.horns; k++) {
        const z = k ? -1 : 1;
        S.tube(
            curve(
                [
                    [hx - 0.02, hy + 0.08, z * 0.05],
                    [hx - 0.08, hy + 0.2, z * 0.1],
                    [hx - 0.2, hy + 0.26, z * 0.16]
                ],
                2
            ),
            t => 0.028 * (1 - t * 0.85),
            5,
            A
        );
    }
    if (!low)
        for (const z of [1, -1])
            leaf([hx - 0.06, hy + 0.08, z * 0.07], unit([-0.4, 0.5, z * 0.8]), [1, 0, 0], 0.11, 0.035, WHITE, 0.05, 3);
    if (p.crest && !low)
        S.ribbon(
            curve(
                [
                    [L * 0.2, y + h * 0.36, 0],
                    [L * 0.8, y + h * 0.3, 0],
                    [L + p.neck * 0.2, y + p.neck * 0.55 + h * 0.2, 0],
                    [hx - 0.06, hy + 0.1, 0]
                ],
                2
            ),
            0.05,
            [0, 1, 0],
            A
        );
    for (const z of [1, -1]) eye([hx + 0.07, hy + 0.03, z * 0.085]);
}

export function hunter({ p, body, low, S, D, limb, leaf, eye, A }) {
    const L = p.length,
        h = p.height,
        y = p.legs + h * 0.34,
        Z = h * 0.24,
        hx = L + 0.25,
        hy = y + 0.07;
    body(
        [
            [-L, y + 0.03, 0],
            [-L * 0.7, y + 0.05, 0],
            [-L * 0.1, y + 0.02, 0],
            [L * 0.5, y + 0.01, 0],
            [L * 0.82, y + 0.07, 0],
            [L + 0.1, y + 0.1, 0],
            [hx + 0.02, hy + 0.02, 0],
            [hx + 0.2 + p.jaw * 0.6, hy - 0.02, 0]
        ],
        [0.07, h * 0.26, h * 0.22, h * 0.33, h * 0.27, 0.1, 0.11, 0.045],
        [0.06, Z * 0.9, Z * 0.75, Z, Z * 0.85, 0.09, 0.1, 0.04],
        9,
        WHITE,
        3
    );
    if (!low)
        S.tube(
            curve(
                [
                    [hx + 0.02, hy - 0.07, 0],
                    [hx + 0.15 + p.jaw * 0.5, hy - 0.1, 0]
                ],
                1
            ),
            t => [0.03 * (1 - t * 0.4), 0.045 * (1 - t * 0.4)],
            5,
            D
        );
    for (const [fx, front] of [
        [0.55, true],
        [-0.62, false]
    ])
        for (const s of [1, -1]) {
            const x = fx * L,
                z = s * Z * 0.6;
            limb(
                front
                    ? [
                          [x, y, z],
                          [x - 0.05, p.legs * 0.62, z * 1.1],
                          [x + 0.02, p.legs * 0.2, z * 1.1],
                          [x + 0.09, 0.03, z * 1.1]
                      ]
                    : [
                          [x, y + 0.02, z],
                          [x + 0.09, p.legs * 0.62, z * 1.1],
                          [x - 0.1, p.legs * 0.3, z * 1.1],
                          [x - 0.02, 0.03, z * 1.1]
                      ],
                p.thick * 1.8,
                p.thick * 0.7,
                0.35
            );
            if (!low) S.ellipsoid([x + (front ? 0.11 : 0.01), 0.025, z * 1.1], [0.05, 0.025, 0.035], 6, 3, D);
        }
    S.tube(
        curve(
            [
                [-L, y + 0.03, 0],
                [-L - p.tail * 0.4, y + 0.12, 0],
                [-L - p.tail * 0.8, y + 0.06, 0],
                [-L - p.tail, y - 0.06, 0]
            ],
            2
        ),
        t => 0.05 * (1 - t * 0.55),
        5,
        i => (i > 6 ? D : WHITE)
    );
    if (!low)
        for (const z of [1, -1])
            leaf([hx - 0.03, hy + 0.07, z * 0.06], unit([-0.2, 0.9, z * 0.3]), [1, 0, 0], 0.09, 0.03, WHITE, 0, 2);
    for (const z of [1, -1]) eye([hx + 0.09, hy + 0.04, z * 0.07], 0.02, A);
}

export function biped({ p, body, low, S, D, limb, A, eye }) {
    const hip = p.height * 0.55,
        H0 = [0.36, hip + p.height * 0.42, 0],
        ph = p.head;
    body(
        [
            [-0.3 - p.tail, hip - 0.1, 0],
            [-0.3 - p.tail * 0.5, hip + 0.02, 0],
            [-0.14, hip + 0.12, 0],
            [0.06, hip + 0.14, 0],
            [0.2, hip + 0.2, 0],
            [0.3, hip + 0.34, 0],
            [H0[0] - 0.02, H0[1] - 0.02, 0],
            [H0[0] + ph * 1.3, H0[1] - ph * 0.2, 0]
        ],
        [0.02, 0.08, 0.21, 0.22, 0.19, 0.08, ph * 0.7, ph * 0.3],
        [0.02, 0.07, 0.17, 0.18, 0.15, 0.07, ph * 0.6, ph * 0.28],
        9,
        WHITE,
        3
    );
    if (!low)
        S.tube(
            curve(
                [
                    [H0[0] + 0.02, H0[1] - ph * 0.45, 0],
                    [H0[0] + ph * 1.1, H0[1] - ph * 0.55, 0]
                ],
                1
            ),
            () => [ph * 0.14, ph * 0.22],
            5,
            D
        );
    for (const z of [0.12, -0.12]) {
        limb(
            [
                [0, hip + 0.08, z],
                [0.12, hip * 0.6, z * 1.15],
                [-0.08, hip * 0.22, z * 1.15],
                [0.06, 0.055, z * 1.15]
            ],
            p.thick * 2,
            p.thick * 0.7,
            0.4
        );
        if (!low) S.ellipsoid([0.12, 0.025, z * 1.15], [0.09, 0.025, 0.04], 6, 3, D);
        limb(
            [
                [0.22, hip + 0.18, z * 0.75],
                [0.28, hip + 0.08 - p.arms * 0.3, z * 0.95],
                [0.36, hip + 0.08 - p.arms, z * 0.85]
            ],
            0.03,
            0.018,
            0.3,
            5
        );
    }
    if (p.crest)
        S.ribbon(
            curve(
                [
                    [H0[0] - ph * 0.9, H0[1] + ph * 0.4, 0],
                    [H0[0] - ph * 0.2, H0[1] + ph * 0.95, 0],
                    [H0[0] + ph * 0.5, H0[1] + ph * 0.55, 0]
                ],
                2
            ),
            ph * 0.35,
            [0, 1, 0],
            A
        );
    for (const z of [1, -1]) eye([H0[0] + ph * 0.45, H0[1] + ph * 0.15, z * ph * 0.5], 0.02, A);
}

export function jumper({ p, body, limb, leaf, eye }) {
    const y = p.legs + 0.2,
        h = p.height;
    body(
        [
            [-0.18 - p.tail, 0.04, 0],
            [-0.18 - p.tail * 0.4, y * 0.45, 0],
            [-0.1, y - 0.04, 0],
            [0, y + 0.06, 0],
            [0.07, y + h * 0.22, 0],
            [0.11, y + h * 0.32, 0],
            [0.16, y + h * 0.36, 0],
            [0.27, y + h * 0.33, 0]
        ],
        [0.025, 0.06, 0.19, 0.18, 0.13, 0.07, 0.09, 0.035],
        [0.025, 0.05, 0.17, 0.16, 0.12, 0.065, 0.08, 0.03],
        9,
        WHITE,
        3
    );
    for (const z of [0.12, -0.12]) {
        limb(
            [
                [-0.04, y - 0.05, z],
                [0.12, p.legs * 0.5, z * 1.05],
                [-0.13, p.legs * 0.12, z * 1.05],
                [0.12, 0.015, z * 1.05]
            ],
            0.07,
            0.025,
            0.35
        );
        limb(
            [
                [0.09, y + 0.1, z * 0.6],
                [0.15, y - 0.04, z * 0.7],
                [0.15, y - 0.15, z * 0.65]
            ],
            0.03,
            0.018,
            0.3,
            5
        );
    }
    for (const z of [1, -1])
        leaf(
            [0.12, y + h * 0.38 + 0.04, z * 0.045],
            unit([-0.35, 1, z * 0.25]),
            [1, 0, 0],
            p.ears * 1.8 + 0.06,
            0.04,
            WHITE,
            -0.05,
            4
        );
    for (const z of [1, -1]) eye([0.21, y + h * 0.37, z * 0.06]);
}

export function hexapod({ p, body, D, limb, S, A }) {
    const s = p.size,
        yb = p.legs * 0.9,
        segs = p.segments + 1,
        front = (segs / 2 - 0.5) * 0.26 * s;
    // Abdomen, thorax and head along one spine, narrowed at the joints.
    const ctrl = [],
        ry = [],
        rz = [];
    for (let k = 0; k < segs; k++) {
        const x = (k - segs / 2 + 0.5) * 0.26 * s,
            last = k === segs - 1;
        ctrl.push([x - 0.1 * s, yb, 0], [x, yb + 0.01, 0]);
        ry.push(0.05 * s, last ? 0.1 * s : 0.14 * s);
        rz.push(0.06 * s, last ? 0.11 * s : 0.17 * s);
    }
    ctrl.push([front + 0.2 * s, yb - 0.02, 0]);
    ry.push(0.04 * s);
    rz.push(0.05 * s);
    body(ctrl, ry, rz, 8, i => (i > ctrl.length * 2 ? D : WHITE), 2);
    for (let k = 0; k < 3; k++)
        for (const side of [1, -1]) {
            const x = (k - 1) * 0.16 * s;
            limb(
                [
                    [x, yb, 0.08 * side * s],
                    [x + 0.04, p.legs * 1.15, 0.3 * side * s],
                    [x + 0.1, p.legs * 0.45, 0.42 * side * s],
                    [x + 0.14, 0, 0.5 * side * s]
                ],
                0.025,
                0.01,
                0.7,
                4
            );
        }
    for (const side of [1, -1])
        S.tube(
            curve(
                [
                    [front + 0.1 * s, yb + 0.03, 0.03 * side],
                    [front + 0.1 + p.antennae * 0.6, yb + p.antennae * 0.8, 0.1 * side],
                    [front + 0.14 + p.antennae, yb + p.antennae * 0.9, 0.16 * side]
                ],
                2
            ),
            0.01,
            3,
            D
        );
    if (p.shell)
        for (const side of [1, -1])
            S.ellipsoid([-0.08 * s, yb + 0.08 * s, 0.06 * side * s], [0.3 * s, 0.07 * s, 0.1 * s], 10, 5, A);
}

export function octopod({ p, S, ring, limb, low, A }) {
    const y = p.legs * 0.7,
        b = p.body;
    S.ellipsoid(
        [-b * 0.9, y + 0.02, 0],
        [b * 1.3, b * 0.95, b * 1.15],
        12,
        8,
        WHITE,
        d => 1 + 0.05 * Math.sin(d[0] * 9)
    );
    S.ellipsoid([b * 0.55, y, 0], [b * 0.7, b * 0.55, b * 0.65], 10, 6, WHITE);
    const n = S.n(8, 6);
    for (let k = 0; k < n; k++) {
        const a = ring(n, k, 0.2),
            x = Math.cos(a),
            z = Math.sin(a);
        limb(
            [
                [b * 0.5 + x * b * 0.5, y, z * b * 0.5],
                [b * 0.4 + x * p.spread * 0.7, y + p.legs * 0.5, z * p.spread * 0.7],
                [b * 0.4 + x * p.spread * 1.25, p.legs * 0.35, z * p.spread * 1.25],
                [b * 0.4 + x * p.spread * 1.6, 0, z * p.spread * 1.6]
            ],
            0.03,
            0.01,
            0.55,
            4
        );
    }
    for (let k = 0; k < (low ? 0 : p.eyes); k++)
        S.ellipsoid(
            [b * 1.15, y + 0.05 + 0.03 * (k >> 1), (k % 2 ? 1 : -1) * (0.04 + 0.03 * (k >> 1))],
            [0.022, 0.022, 0.022],
            6,
            4,
            A
        );
}

export function serpent({ p, S, D, low, limb, eye, A }) {
    const n = p.segments,
        len = n * p.width * 1.6,
        pts = [],
        N = S.n(n * 2, 8);
    for (let i = 0; i <= N; i++) {
        const t = i / N;
        pts.push([(t - 0.5) * len, p.width, Math.sin(t * Math.PI * 2) * p.wave * n * 0.25]);
    }
    const fr = profile([
        [0, 0.15],
        [0.25, 0.8],
        [0.6, 1],
        [0.86, 0.7],
        [0.93, 1.15],
        [1, 0.5]
    ]);
    S.tube(
        pts,
        t => [p.width * fr(t) * 0.85, p.width * fr(t) * 1.05],
        8,
        i => (i >= N - 1 ? D : WHITE),
        { capStart: true }
    );
    if (p.legs && !low)
        for (const t of [0.38, 0.72]) {
            const i = Math.round(t * N),
                c = pts[i];
            for (const s of [1, -1])
                limb(
                    [
                        [c[0], c[1], c[2] + s * p.width * 0.6],
                        [c[0] + 0.03, c[1] + 0.02, c[2] + s * p.width * 1.6],
                        [c[0] + 0.08, 0, c[2] + s * p.width * 2.1]
                    ],
                    p.width * 0.3,
                    p.width * 0.15,
                    0.5,
                    4
                );
        }
    const head = pts[N - 1];
    for (const s of [1, -1])
        eye([head[0] + p.width * 0.2, head[1] + p.width * 0.5, head[2] + s * p.width * 0.55], p.width * 0.18, A);
}

export function flyer({ p, body, low, S, A, lerp, D, eye }) {
    const B = p.body;
    body(
        [
            [-B - p.tail * 0.3, 0.01, 0],
            [-B * 0.5, 0, 0],
            [B * 0.35, 0.02, 0],
            [B * 0.75, 0.05, 0],
            [B + 0.04, 0.07, 0],
            [B + 0.14, 0.06, 0]
        ],
        [0.03, 0.1, 0.11, 0.065, 0.065, 0.03],
        [0.035, 0.11, 0.12, 0.06, 0.06, 0.03],
        8,
        WHITE,
        2
    );
    if (!low)
        S.tube(
            curve(
                [
                    [B + 0.12, 0.06, 0],
                    [B + 0.26, 0.035, 0]
                ],
                1
            ),
            t => 0.03 * (1 - t * 0.9),
            4,
            A,
            { capEnd: false }
        );
    // Wings: a surface from the body to the tip, with a feathered trailing edge, lying along z.
    for (const side of [1, -1]) {
        const R = S.n(6, 3),
            rows = [];
        for (let i = 0; i <= R; i++) {
            const t = i / R,
                z = side * (0.07 + t * (p.span * 1.05)),
                lead = [B * 0.35 - t * B * 0.55, 0.03 + 0.05 * Math.sin(t * Math.PI), z],
                trail = [
                    -B * 0.35 - t * B * (0.2 + 0.15 * Math.sin(t * Math.PI)) - (low ? 0 : 0.05 * (i % 2)),
                    0.02 + 0.03 * Math.sin(t * Math.PI),
                    z
                ];
            const w = 1 - t * t * 0.75;
            rows.push([
                lead,
                lerp(lead, trail, 0.5 * w + 0.25).map((v, q) => (q === 1 ? v + 0.015 : v)),
                lerp(lead, trail, w)
            ]);
        }
        S.surface(rows, i => (i >= R - 1 ? D : WHITE), { closed: false });
    }
    S.ribbon(
        curve(
            [
                [-B, 0.01, 0],
                [-B - p.tail * 0.5, 0.015, 0],
                [-B - p.tail - 0.05, 0.02, 0]
            ],
            2
        ),
        t => 0.05 + 0.1 * t,
        [0, 0, 1],
        WHITE,
        { fold: -0.1 }
    );
    if (p.crest)
        S.ribbon(
            curve(
                [
                    [B - 0.04, 0.11, 0],
                    [B + 0.03, 0.17, 0],
                    [B + 0.1, 0.1, 0]
                ],
                2
            ),
            0.03,
            [0, 1, 0],
            A
        );
    for (const z of [1, -1]) eye([B + 0.1, 0.09, z * 0.05], 0.015);
}

export function jelly({ S, p, A, ring }) {
    const M = S.n(20, 10),
        R = S.n(7, 4),
        rows = [];
    for (let i = 0; i <= R; i++) {
        const t = i / R,
            th = (t * Math.PI) / 2;
        rows.push(
            Array.from({ length: M }, (_, j) => {
                const a = (j / M) * TAU,
                    frill = t > 0.85 ? 1 + 0.06 * Math.sin(a * 9) : 1;
                return [
                    Math.cos(a) * p.dome * Math.sin(th) * frill,
                    0.1 + p.dome * 0.45 * Math.cos(th) - (t > 0.85 ? 0.04 * (j % 2) : 0),
                    Math.sin(a) * p.dome * 0.75 * Math.sin(th) * frill
                ];
            })
        );
    }
    rows.push(rows[R].map(q => [q[0] * 0.8, 0.06, q[2] * 0.8]));
    S.surface(rows, i => (i > R ? shade(A, 0.8) : WHITE));
    const sail = curve(
        [
            [-p.dome * 0.6, 0.14, 0],
            [-p.dome * 0.2, 0.14 + p.sail * 1.4, 0],
            [p.dome * 0.4, 0.14 + p.sail * 0.9, 0],
            [p.dome * 0.6, 0.14, 0]
        ],
        S.n(3, 2)
    );
    S.surface([sail.map(q => [q[0] * 0.9, 0.14, 0]), sail], i => (i ? WHITE : WHITE), { closed: false });
    const n = S.n(p.tentacles, 3);
    for (let k = 0; k < n; k++) {
        const a = ring(n, k),
            x = Math.cos(a) * p.dome * 0.5,
            z = Math.sin(a) * p.dome * 0.37;
        S.tube(
            curve(
                [
                    [x, 0.05, z],
                    [x * 1.2, -p.drop * 0.35, z * 1.2 + 0.05 * Math.sin(k)],
                    [x * 0.95, -p.drop * 0.7, z * 0.9],
                    [x * 0.8, -p.drop, z * 0.85]
                ],
                2
            ),
            t => 0.03 * (1 - t * 0.7),
            4,
            shade(A, 1)
        );
    }
}
