/** Small meshes for the planet phenomena. Every vertex: position, normal, uv, colour (12 floats). */
import { sphereMesh } from '../renderer/meshes.js';
import { tubePath, mergeMeshes } from '../education/geometry.js';

/** Copy of a mesh with a transform applied to positions and normals and a uniform colour. */
export function shaped(mesh, { scale = [1, 1, 1], move = [0, 0, 0], turn = 0, tilt = 0, color = null } = {}) {
    const v = new Float32Array(mesh.v),
        c = Math.cos(turn),
        s = Math.sin(turn),
        ct = Math.cos(tilt),
        st = Math.sin(tilt);
    const rot = p => {
        let [x, y, z] = p;
        [y, z] = [y * ct - z * st, y * st + z * ct];
        return [c * x + s * z, y, -s * x + c * z];
    };
    for (let i = 0; i < v.length; i += 12) {
        const p = rot([v[i] * scale[0], v[i + 1] * scale[1], v[i + 2] * scale[2]]),
            n = rot([v[i + 3] / scale[0], v[i + 4] / scale[1], v[i + 5] / scale[2]]),
            l = Math.hypot(...n) || 1;
        v.set([p[0] + move[0], p[1] + move[1], p[2] + move[2], n[0] / l, n[1] / l, n[2] / l], i);
        if (color) v.set(color, i + 8);
    }
    return { v, i: new Uint32Array(mesh.i), stride: 12 };
}
const tinted = (mesh, color) => shaped(mesh, { color });

/** Flat disc facing up, centred at the origin, radius 1. */
export function disc(segments = 40) {
    const v = [0, 0, 0, 0, 1, 0, 0.5, 0.5, 1, 1, 1, 1],
        i = [];
    for (let k = 0; k <= segments; k++) {
        const a = (k / segments) * Math.PI * 2;
        v.push(Math.cos(a), 0, Math.sin(a), 0, 1, 0, 0.5 + Math.cos(a) / 2, 0.5 + Math.sin(a) / 2, 1, 1, 1, 1);
        if (k < segments) i.push(0, k + 2, k + 1);
    }
    return { v: new Float32Array(v), i: new Uint32Array(i), stride: 12 };
}
/** Plane grid facing up, used for the open sea; vertex heights are displaced in the shader. */
export function seaPlane(width = 150, depth = 110, nx = 150, nz = 110, cx = -2, cz = -1) {
    const v = [],
        i = [];
    for (let z = 0; z <= nz; z++)
        for (let x = 0; x <= nx; x++)
            v.push(
                cx - width / 2 + (width * x) / nx,
                0,
                cz - depth / 2 + (depth * z) / nz,
                0,
                1,
                0,
                x / nx,
                z / nz,
                1,
                1,
                1,
                1
            );
    for (let z = 0; z < nz; z++)
        for (let x = 0; x < nx; x++) {
            const a = z * (nx + 1) + x;
            i.push(a, a + nx + 1, a + 1, a + 1, a + nx + 1, a + nx + 2);
        }
    return { v: new Float32Array(v), i: new Uint32Array(i), stride: 12 };
}
/** Flat square ring of sea from half side `inner` to half side `outer` (1.62.0), under the edge of the near
 * sea plane so the two overlap, with the layout of seaPlane. */
export function seaRing(outer = 1792, inner = 448, step = 64) {
    const v = [],
        i = [],
        n = Math.round((2 * outer) / step) + 1,
        X = k => -outer + k * step;
    for (let z = 0; z < n; z++)
        for (let x = 0; x < n; x++) v.push(X(x), -0.06, X(z), 0, 1, 0, x / (n - 1), z / (n - 1), 1, 1, 1, 1);
    for (let z = 0; z < n - 1; z++)
        for (let x = 0; x < n - 1; x++) {
            if (Math.abs(X(x) + step / 2) < inner && Math.abs(X(z) + step / 2) < inner) continue;
            const a = z * n + x;
            i.push(a, a + n, a + 1, a + 1, a + n, a + n + 1);
        }
    return { v: new Float32Array(v), i: new Uint32Array(i), stride: 12 };
}
/** A daisy about one unit tall: green stem, ten petals, a yellow centre. Petals take the instance colour. */
export function daisy() {
    const stem = tinted(
        tubePath(
            [
                [0, 0, 0],
                [0.04, 0.45, 0.02],
                [0, 0.9, 0]
            ],
            0.05,
            5
        ),
        [0.28, 0.52, 0.22, 1]
    );
    const petal = shaped(sphereMesh(8, 6), { scale: [0.32, 0.045, 0.11], move: [0.3, 0, 0] }),
        parts = [];
    for (let k = 0; k < 10; k++)
        parts.push(shaped(petal, { turn: (k * Math.PI) / 5, move: [0, 0.92, 0], color: [1, 1, 1, 1] }));
    const head = mergeMeshes(parts);
    const centre = shaped(sphereMesh(10, 8), {
        scale: [0.17, 0.08, 0.17],
        move: [0, 0.95, 0],
        color: [0.98, 0.78, 0.22, 1]
    });
    return mergeMeshes([stem, head, centre]);
}
/** Grazing animal facing +x, about 1.3 units long: body, neck, head, four legs and a tail. */
export function grazer() {
    const sphere = sphereMesh(14, 10),
        parts = [];
    parts.push(shaped(sphere, { scale: [0.62, 0.36, 0.3], move: [0, 0.78, 0], color: [1, 1, 1, 1] }));
    parts.push(shaped(sphere, { scale: [0.22, 0.16, 0.15], move: [0.72, 1.05, 0], color: [0.92, 0.9, 0.86, 1] }));
    parts.push(
        tinted(
            tubePath(
                [
                    [0.45, 0.9, 0],
                    [0.66, 1.04, 0]
                ],
                0.11,
                6
            ),
            [1, 1, 1, 1]
        )
    );
    for (const [x, z] of [
        [0.36, 0.16],
        [0.36, -0.16],
        [-0.38, 0.16],
        [-0.38, -0.16]
    ])
        parts.push(
            tinted(
                tubePath(
                    [
                        [x, 0.7, z],
                        [x + 0.02, 0.35, z],
                        [x, 0, z]
                    ],
                    0.055,
                    5
                ),
                [0.55, 0.5, 0.45, 1]
            )
        );
    parts.push(
        tinted(
            tubePath(
                [
                    [-0.6, 0.86, 0],
                    [-0.78, 0.7, 0],
                    [-0.82, 0.5, 0]
                ],
                0.04,
                5
            ),
            [0.7, 0.66, 0.6, 1]
        )
    );
    for (const z of [0.07, -0.07])
        parts.push(shaped(sphere, { scale: [0.035, 0.035, 0.035], move: [0.9, 1.1, z], color: [0.05, 0.05, 0.05, 1] }));
    return mergeMeshes(parts);
}
/** Tuft of grass blades, colour from the instance. */
export function tuft() {
    const parts = [];
    for (let k = 0; k < 5; k++) {
        const a = k * 1.3,
            r = 0.12;
        parts.push(
            tinted(
                tubePath(
                    [
                        [Math.cos(a) * r * 0.3, 0, Math.sin(a) * r * 0.3],
                        [Math.cos(a) * r, 0.35, Math.sin(a) * r],
                        [Math.cos(a) * r * 2.2, 0.7, Math.sin(a) * r * 2.2]
                    ],
                    0.035,
                    4
                ),
                [1, 1, 1, 1]
            )
        );
    }
    return mergeMeshes(parts);
}
/** Low dark cone with a glowing mouth, for the geothermal vent. */
export function vent() {
    const ring = (y, r) =>
        Array.from({ length: 25 }, (_, k) => {
            const a = (k / 24) * Math.PI * 2;
            return [Math.cos(a) * r, y, Math.sin(a) * r];
        });
    const parts = [];
    for (const [y, r] of [
        [0, 2.4],
        [0.6, 1.9],
        [1.2, 1.4],
        [1.7, 1.0]
    ])
        parts.push(tinted(tubePath(ring(y, r), 0.42, 6), [0.16, 0.13, 0.12, 1]));
    parts.push(
        shaped(sphereMesh(16, 10), { scale: [0.85, 0.25, 0.85], move: [0, 1.75, 0], color: [1, 0.45, 0.15, 1] })
    );
    return mergeMeshes(parts);
}

/** Compact research station facing +x: hexagonal pad, white dome, antenna with a glowing tip. */
export function station() {
    const hex = Array.from({ length: 7 }, (_, k) => {
        const a = Math.PI / 6 + (k * Math.PI) / 3;
        return [Math.cos(a) * 2.6, 0.15, Math.sin(a) * 2.6];
    });
    const pad = shaped(disc(6), {
        scale: [2.6, 1, 2.6],
        move: [0, 0.3, 0],
        turn: Math.PI / 6,
        color: [0.42, 0.46, 0.5, 1]
    });
    const rim = tinted(tubePath(hex, 0.16, 5), [0.3, 0.33, 0.36, 1]);
    const dome = shaped(sphereMesh(20, 12), {
        scale: [1.45, 1.15, 1.45],
        move: [0, 0.3, 0],
        color: [0.9, 0.92, 0.94, 1]
    });
    const band = tinted(
        tubePath(
            Array.from({ length: 25 }, (_, k) => {
                const a = (k / 24) * Math.PI * 2;
                return [Math.cos(a) * 1.46, 0.62, Math.sin(a) * 1.46];
            }),
            0.07,
            5
        ),
        [0.3, 0.62, 0.9, 1]
    );
    const mast = tinted(
        tubePath(
            [
                [0.9, 1, 0.5],
                [0.95, 2.6, 0.5],
                [1, 3.4, 0.5]
            ],
            0.05,
            5
        ),
        [0.75, 0.78, 0.8, 1]
    );
    const tip = shaped(sphereMesh(8, 6), {
        scale: [0.16, 0.16, 0.16],
        move: [1, 3.45, 0.5],
        color: [1, 0.78, 0.35, 1]
    });
    return mergeMeshes([pad, rim, dome, band, mast, tip]);
}
/** Rock: a flattened, slightly irregular sphere. */
export function rock() {
    const m = shaped(sphereMesh(10, 7), { scale: [1, 0.55, 0.8] });
    for (let i = 0; i < m.v.length; i += 12) {
        const k = 1 + 0.18 * Math.sin(m.v[i] * 7.1 + m.v[i + 2] * 5.3);
        m.v[i] *= k;
        m.v[i + 1] *= k;
        m.v[i + 2] *= k;
    }
    return m;
}
/** Rocks of the biomes (1.71.0), besides the boulder: a slab of layered rock, wide and thin, with its edges broken
 * into facets, and a spire of columnar rock, narrow and tall. Both stand on their base, about half sunk. */
function broken(m, a, b) {
    const v = m.v,
        n = new Float32Array((v.length / 12) * 3);
    for (let i = 0; i < v.length; i += 12) {
        const x = v[i],
            y = v[i + 1],
            z = v[i + 2],
            k = 1 + a * Math.sin(x * 6.3 + z * 4.1) + b * Math.sin(y * 11.7 + x * 3.3 - z * 5.9);
        v[i] *= k;
        v[i + 2] *= k;
        v[i + 1] *= 1 + 0.5 * (k - 1);
    }
    // Normals of the displaced surface, from the faces around each vertex (the triangles of sphereMesh turn inwards).
    for (let t = 0; t < m.i.length; t += 3) {
        const [p, q, r] = [m.i[t], m.i[t + 1], m.i[t + 2]],
            e = [0, 1, 2].map(c => v[q * 12 + c] - v[p * 12 + c]),
            f = [0, 1, 2].map(c => v[r * 12 + c] - v[p * 12 + c]);
        const c = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]];
        for (const w of [p, q, r]) for (let k = 0; k < 3; k++) n[w * 3 + k] -= c[k];
    }
    for (let w = 0; w < n.length / 3; w++) {
        const l = Math.hypot(n[w * 3], n[w * 3 + 1], n[w * 3 + 2]);
        if (l > 1e-9) for (let k = 0; k < 3; k++) v[w * 12 + 3 + k] = n[w * 3 + k] / l;
    }
    return m;
}
export function slab() {
    return broken(shaped(sphereMesh(8, 5), { scale: [1.35, 0.3, 1] }), 0.16, 0.08);
}
export function spire() {
    return broken(shaped(sphereMesh(6, 9), { scale: [0.42, 1.7, 0.4], move: [0, 0.45, 0] }), 0.12, 0.1);
}

// Body plans of the species (src/worlds/species.js). White parts take the colour of the species.
const WHITE = [1, 1, 1, 1];
/** Fern rosette: seven leaves rising from a bud. */
export function frond() {
    const leaf = shaped(sphereMesh(8, 5), { scale: [0.13, 0.035, 0.5], move: [0, 0, 0.5] }),
        parts = [];
    for (let k = 0; k < 7; k++)
        parts.push(
            shaped(shaped(leaf, { tilt: -0.55 - 0.18 * (k % 2) }), {
                turn: (k * Math.PI * 2) / 7,
                move: [0, 0.08, 0],
                color: WHITE
            })
        );
    parts.push(shaped(sphereMesh(8, 6), { scale: [0.12, 0.14, 0.12], move: [0, 0.1, 0], color: [0.3, 0.25, 0.18, 1] }));
    return mergeMeshes(parts);
}
/** Umbrella tree: slender trunk, two flat layers of leaves. */
export function tree() {
    const trunk = tinted(
        tubePath(
            [
                [0, 0, 0],
                [0.06, 1.1, 0.02],
                [-0.02, 2.2, 0.05],
                [0, 2.65, 0]
            ],
            0.13,
            7
        ),
        [0.34, 0.26, 0.2, 1]
    );
    const crown = shaped(sphereMesh(18, 10), { scale: [1.5, 0.36, 1.5], move: [0, 2.7, 0], color: WHITE });
    const top = shaped(sphereMesh(14, 8), { scale: [0.95, 0.3, 0.95], move: [0.1, 3, -0.05], color: WHITE });
    return mergeMeshes([trunk, crown, top]);
}
/** Ribbed column with two arms and a flower, like a cactus. */
export function column() {
    const body = shaped(sphereMesh(16, 14), { scale: [0.32, 1.2, 0.32], move: [0, 1.1, 0], color: WHITE });
    for (let i = 0; i < body.v.length; i += 12) {
        const k = 1 + 0.09 * Math.cos(Math.atan2(body.v[i + 2], body.v[i]) * 8);
        body.v[i] *= k;
        body.v[i + 2] *= k;
    }
    const arm = (a, b, c, r) => [
        tinted(tubePath([a, b, c], r, 7), WHITE),
        shaped(sphereMesh(8, 6), { scale: [r, r, r], move: c, color: WHITE })
    ];
    const flower = shaped(sphereMesh(8, 6), {
        scale: [0.13, 0.1, 0.13],
        move: [0, 2.32, 0],
        color: [0.96, 0.6, 0.66, 1]
    });
    return mergeMeshes([
        body,
        ...arm([0.2, 0.9, 0], [0.55, 1, 0], [0.62, 1.5, 0], 0.14),
        ...arm([-0.2, 1.2, 0.05], [-0.5, 1.3, 0.05], [-0.55, 1.75, 0.05], 0.12),
        flower
    ]);
}
/** Low cushion of small rounded shoots. */
export function cushion() {
    const parts = [shaped(sphereMesh(12, 8), { scale: [0.6, 0.3, 0.6], move: [0, 0.02, 0], color: WHITE })];
    for (let k = 0; k < 9; k++) {
        const a = k * 2.4,
            d = 0.2 + 0.125 * (k % 3);
        parts.push(
            shaped(sphereMesh(6, 4), {
                scale: [0.16, 0.12, 0.16],
                move: [Math.cos(a) * d, 0.18 + 0.08 * (1 - d), Math.sin(a) * d],
                color: WHITE
            })
        );
    }
    return mergeMeshes(parts);
}
/** Group of pale tubes with coloured plumes, like the tube worms of hydrothermal vents. */
export function cup() {
    const parts = [];
    for (const [x, z, h] of [
        [0, 0, 1.1],
        [0.28, 0.12, 0.8],
        [-0.22, 0.2, 0.65],
        [0.05, -0.3, 0.9]
    ]) {
        parts.push(
            tinted(
                tubePath(
                    [
                        [x, 0, z],
                        [x + 0.03, h * 0.5, z],
                        [x, h, z]
                    ],
                    0.09,
                    7
                ),
                [0.86, 0.84, 0.78, 1]
            )
        );
        parts.push(shaped(sphereMesh(10, 6), { scale: [0.17, 0.14, 0.17], move: [x, h + 0.08, z], color: WHITE }));
    }
    return mergeMeshes(parts);
}
/** Flat irregular crust with a few small bumps. */
export function patch() {
    const m = shaped(disc(18), { move: [0, 0.03, 0], color: WHITE });
    for (let i = 12; i < m.v.length; i += 12) {
        const a = Math.atan2(m.v[i + 2], m.v[i]),
            k = 0.75 + 0.25 * Math.sin(a * 3 + 1) + 0.1 * Math.sin(a * 7);
        m.v[i] *= k;
        m.v[i + 2] *= k;
    }
    const bumps = Array.from({ length: 6 }, (_, k) => {
        const a = k * 1.9,
            d = 0.25 + (0.1 * k) / 6;
        return shaped(sphereMesh(6, 4), {
            scale: [0.12, 0.05, 0.12],
            move: [Math.cos(a) * d, 0.04, Math.sin(a) * d],
            color: WHITE
        });
    });
    return mergeMeshes([m, ...bumps]);
}
/** Six-legged walker facing +x: abdomen, thorax, head, legs and antennae. */
export function hexapod() {
    const s = sphereMesh(12, 8),
        dark = [0.2, 0.18, 0.16, 1],
        parts = [];
    parts.push(shaped(s, { scale: [0.42, 0.2, 0.27], move: [-0.28, 0.34, 0], color: WHITE }));
    parts.push(shaped(s, { scale: [0.22, 0.16, 0.2], move: [0.14, 0.36, 0], color: WHITE }));
    parts.push(shaped(s, { scale: [0.13, 0.11, 0.13], move: [0.38, 0.38, 0], color: [0.16, 0.14, 0.13, 1] }));
    for (const x of [0.22, 0.08, -0.08])
        for (const side of [1, -1])
            parts.push(
                tinted(
                    tubePath(
                        [
                            [x, 0.32, 0.12 * side],
                            [x + 0.06, 0.42, 0.36 * side],
                            [x + 0.12, 0, 0.5 * side]
                        ],
                        0.028,
                        4
                    ),
                    dark
                )
            );
    for (const side of [1, -1])
        parts.push(
            tinted(
                tubePath(
                    [
                        [0.46, 0.42, 0.04 * side],
                        [0.62, 0.6, 0.14 * side],
                        [0.72, 0.62, 0.2 * side]
                    ],
                    0.015,
                    4
                ),
                dark
            )
        );
    return mergeMeshes(parts);
}
/** Flyer facing +x with the wings along z (they flap in the shader, instance mode 4). */
export function flyer() {
    const s = sphereMesh(10, 6),
        parts = [];
    parts.push(shaped(s, { scale: [0.42, 0.12, 0.13], color: WHITE }));
    parts.push(shaped(s, { scale: [0.11, 0.1, 0.1], move: [0.44, 0.04, 0], color: WHITE }));
    parts.push(shaped(s, { scale: [0.07, 0.03, 0.03], move: [0.58, 0.03, 0], color: [0.9, 0.7, 0.3, 1] }));
    for (const side of [1, -1])
        parts.push(shaped(s, { scale: [0.26, 0.02, 0.7], move: [-0.02, 0.03, 0.72 * side], color: WHITE }));
    parts.push(shaped(s, { scale: [0.22, 0.015, 0.14], move: [-0.5, 0.02, 0], color: WHITE }));
    return mergeMeshes(parts);
}
/** Floating colony: gas float, a sail and tentacles under the water. */
export function floater() {
    const s = sphereMesh(14, 8),
        parts = [
            shaped(s, { scale: [0.6, 0.28, 0.45], move: [0, 0.1, 0], color: WHITE }),
            shaped(s, { scale: [0.42, 0.3, 0.05], move: [0, 0.42, 0], color: WHITE })
        ];
    for (let k = 0; k < 6; k++) {
        const a = (k * Math.PI) / 3,
            x = Math.cos(a) * 0.3,
            z = Math.sin(a) * 0.22;
        parts.push(
            tinted(
                tubePath(
                    [
                        [x, 0, z],
                        [x * 1.2, -0.5, z * 1.2],
                        [x * 0.9, -1, z * 0.9]
                    ],
                    0.03,
                    4
                ),
                [0.75, 0.8, 0.95, 1]
            )
        );
    }
    return mergeMeshes(parts);
}
/** Marker of a point of interest: base and pole (the coloured top is drawn separately). */
export function beacon() {
    return mergeMeshes([
        tinted(
            tubePath(
                [
                    [0, 0, 0],
                    [0, 2.5, 0],
                    [0, 5, 0]
                ],
                0.08,
                6
            ),
            [0.82, 0.85, 0.88, 1]
        ),
        shaped(disc(18), { scale: [0.9, 1, 0.9], move: [0, 0.05, 0], color: [0.5, 0.55, 0.6, 1] })
    ]);
}
/** Aurora curtain in sky coordinates around the eye: an arc of `span` radians centred on `azimuth`,
 * between two wavy elevations, opaque at the bottom and transparent at the top (vertex alpha). */
export function curtain(azimuth, span, seed, distance = 260, low = 0.012, height = 0.14) {
    const v = [],
        i = [],
        n = 96;
    for (let k = 0; k <= n; k++) {
        const u = k / n,
            a = azimuth - span / 2 + span * u,
            d = distance * (1 + 0.05 * Math.sin(u * 9 + seed)),
            e0 = low + 0.01 * Math.sin(u * 5 + seed * 2),
            e1 = e0 + height * (0.75 + 0.25 * Math.sin(u * 13 + seed));
        const x = Math.cos(a),
            z = Math.sin(a),
            edge = Math.min(1, Math.min(u, 1 - u) * 8);
        for (const [e, alpha] of [
            [e0, 0.95 * edge],
            [e1, 0]
        ])
            v.push(x * d, Math.tan(e) * d, z * d, -x, 0, -z, u, e === e0 ? 0 : 1, 1, 1, 1, alpha);
        if (k < n) {
            const b = k * 2;
            i.push(b, b + 1, b + 2, b + 1, b + 3, b + 2, b, b + 2, b + 1, b + 1, b + 2, b + 3);
        }
    }
    return { v: new Float32Array(v), i: new Uint32Array(i), stride: 12 };
}
