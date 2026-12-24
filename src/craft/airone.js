/** Airone, the cruiser of the explorer (1.100.0): a long ship for the space of the systems, in the flat facets of the
 * ships of the hangar (src/craft/facets.js, src/craft/scafi.js). A long hull with a narrow neck and a broad prow cut
 * square like a hammer; a bridge tower on the back with a band of windows and a mast; two long sponsons along the
 * flanks, each ending in an engine, beside a larger engine in the middle of the stern; three turrets on the neck,
 * radiator fins on the sponsons and a hangar bay under the belly, framed by lights, for the landing modules. The
 * livery is a light grey for the dark of space, with orange marks and pale blue seams. The design is original.
 *
 * The model is drawn in units of the ships of the hangar (bow along +z, about 31.4 units long, lowest point at
 * y = 0) and scaled down in the scene of a system (src/scene/cruise.js, CRUISER). */
import { METRE } from '../worlds/explorer.js';
import { rect8 } from './facets.js';
import {
    canopy,
    EDGE,
    engine,
    exhaust,
    Facets,
    GLASS,
    GLOW,
    hull,
    MATTE,
    PAINT,
    PLATE,
    shade,
    STEEL
} from './scafi.js';

const L = 50 * METRE,
    HALF = L / 2;
/** Colours of the livery (linear values for the vertex colour). */
export const AIRONE_LIVERY = Object.freeze({
    hull: [0.3, 0.31, 0.33, 1],
    plate: [0.22, 0.23, 0.25, 1],
    belly: [0.11, 0.115, 0.12, 1],
    edge: [0.6, 0.62, 0.65, 1],
    line: [0.07, 0.072, 0.078, 1],
    glow: [0.45, 0.92, 1, 1],
    core: [0.8, 0.96, 1, 1],
    glass: [0.04, 0.07, 0.1, 1],
    steel: [0.42, 0.43, 0.45, 1],
    mark: [0.9, 0.42, 0.12, 1],
    red: [1, 0.18, 0.14, 1],
    green: [0.2, 1, 0.4, 1],
    white: [1, 1, 1, 1],
    intake: [0.02, 0.022, 0.025, 1]
});
const V = AIRONE_LIVERY,
    LAMP = [0, 0.4, 3, 4];
// The hull at its key stations, as the table of the Rondine: a broad stern, a narrow neck, a prow that widens again.
const FUS = [
    [-14.6, 0.5, 2.9, 2.2, 2.7, 3.4, 1.3, 0.1, 2.9, 0.4, 2.0, 0.05],
    [-10, 0.6, 3.3, 2.4, 3.0, 3.5, 1.4, 0.1, 3.0, 0.3, 2.2, 0],
    [-3, 0.55, 3.35, 2.2, 3.05, 3.1, 1.45, 0.1, 2.6, 0.35, 1.9, 0],
    [3, 0.4, 2.95, 1.5, 2.7, 2.0, 1.4, 0.08, 1.7, 0.55, 1.2, 0.2],
    [8, 0.35, 2.6, 1.3, 2.4, 1.75, 1.35, 0.07, 1.5, 0.65, 1.0, 0.3],
    [12.5, 0.3, 2.25, 1.6, 2.05, 2.3, 1.3, 0.07, 1.9, 0.7, 1.2, 0.35],
    [14.6, 0.2, 1.8, 1.2, 1.7, 1.8, 1.25, 0.05, 1.5, 0.8, 0.9, 0.45],
    [HALF, 0.05, 1.5, 0.5, 1.45, 0.9, 1.2, 0.02, 0.7, 0.95, 0.3, 0.75]
];
const LINES = [-12, -7.5, -3, 1, 5, 9.5, 13.2];

/** A block standing on the hull: horizontal rings (rect8 in x and z) at the heights of `rows` [y, half width, half
 * length], centred on z = zc; the band between the heights of `band` is glass. */
function tower(S, zc, rows, band = null) {
    const ring = ([y, hw, hl]) => rect8(0, zc, 0, hw, hl, Math.min(hw, hl) * 0.3).map(p => [p[0], y, p[1]]);
    S.loft(
        rows.map(ring),
        rows.map(r => r[0]),
        {
            inside: (k, t) => [0, t, zc],
            paint: (k, y0, y1) =>
                band && (y0 + y1) / 2 > band[0] && (y0 + y1) / 2 < band[1]
                    ? [V.glass, GLASS]
                    : [shade(V.hull, 30 + (k % 4), 0), PAINT],
            cuts: band || []
        }
    );
    const top = rows.at(-1);
    S.poly(ring(top), V.plate, PLATE, [0, top[0] - 1, zc]);
}

/** The bridge tower, with its band of windows, and the mast. */
function bridge(m) {
    const { topAt, S, near } = m;
    // The bridge tower, with its band of windows, and a mast with a small dish.
    const ty = topAt(0, -4) - 0.1;
    tower(
        S,
        -4.2,
        [
            [ty, 1.15, 2.8],
            [ty + 1.3, 1.05, 2.4],
            [ty + 1.7, 1.0, 2.25],
            [ty + 1.95, 0.88, 2.0],
            [ty + 2.15, 0.66, 1.6]
        ],
        [ty + 1.35, ty + 1.65]
    );
    if (near) {
        S.box([-0.06, ty + 2.1, -5.2], [0.06, ty + 3.5, -5.0], V.steel, STEEL);
        S.loft(
            [
                [ty + 3.1, 0.0],
                [ty + 3.25, 0.35],
                [ty + 3.35, 0.35]
            ].map(([y, r]) =>
                Array.from({ length: 8 }, (_, k) => {
                    const a = ((k + 0.5) * Math.PI) / 4;
                    return [r * Math.cos(a), y, -5.1 + r * Math.sin(a)];
                })
            ),
            [0, 1, 2],
            { inside: () => [0, ty + 2.4, -5.1], paint: () => [V.steel, STEEL] }
        );
        S.gem([0, ty + 3.55, -5.1], 0.07, V.red, LAMP);
    }
}

/** A sponson along the flank, which ends in an engine. */
function sponson(m, side) {
    const { S, near } = m;
    const x = side * 3.55;
    // A sponson along the flank, its front cut at a slant, ending in an engine.
    const SP = [
        [-1.2, 0.45, 0.35],
        [-2.6, 0.72, 0.55],
        [-12.5, 0.72, 0.55]
    ];
    S.loft(
        SP.map(([z, w, h]) => rect8(x, 1.2, z, w, h, Math.min(w, h) * 0.3)),
        SP.map(r => r[0]),
        {
            inside: (k, t) => [x, 1.2, t],
            paint: (k, z0, z1) => ((z0 + z1) / 2 > -2.6 ? [V.edge, EDGE] : [shade(V.hull, 60 + (k % 3), 0), PAINT])
        }
    );
    S.poly(rect8(x, 1.2, -1.2, 0.45, 0.35, 0.1), V.glow, GLOW, [x, 1.2, -3]);
    engine(
        S,
        x,
        1.2,
        [
            [-12.5, 0.72, 0.55],
            [-14.4, 0.78, 0.6],
            [-HALF, 0.74, 0.56]
        ],
        V,
        { inner: [0.56, 0.38], depth: 0.8, metal: -14.8, near }
    );
    // Orange marks along the sponson, and radiator fins with glowing edges on its top.
    if (near) {
        for (const z of [-5, -8.5])
            S.poly(
                [
                    [x + side * 0.725, 1.0, z - 0.6],
                    [x + side * 0.725, 1.0, z + 0.6],
                    [x + side * 0.725, 1.4, z + 0.6],
                    [x + side * 0.725, 1.4, z - 0.6]
                ],
                V.mark,
                PAINT,
                [x, 1.2, z]
            );
        for (const z of [-6.2, -9.8]) {
            S.slab(
                [
                    [x, 1.76, z - 0.9],
                    [x, 1.76, z + 0.9],
                    [x, 2.6, z + 0.5],
                    [x, 2.6, z - 0.7]
                ],
                0.05,
                V.plate,
                PLATE
            );
            S.box([x - 0.03, 2.58, z - 0.7], [x + 0.03, 2.64, z + 0.5], V.glow, GLOW);
        }
    }
    S.gem([x + side * 0.76, 1.2, -2.8], 0.08, side > 0 ? V.green : V.red, LAMP);
    // Running lights along the hull.
    if (near)
        for (const z of [-11, -6, -1, 4, 9]) {
            const r = sectionAt(z);
            S.gem([side * (r + 0.02), 1.4, z], 0.045, V.white, LAMP);
        }
}

/** The hangar bay under the belly and the marks on the prow. */
function hangarBay(m) {
    const { S, topAt } = m;
    const y = -0.006,
        x0 = 1.1,
        z0 = -9,
        z1 = -3,
        w = 0.06,
        dark = [
            [-x0, y, z0],
            [x0, y, z0],
            [x0, y, z1],
            [-x0, y, z1]
        ];
    S.poly(dark, V.intake, MATTE, [0, 1, (z0 + z1) / 2]);
    for (const [a, b] of [
        [
            [-x0 - w, z0 - w],
            [x0 + w, z0]
        ],
        [
            [-x0 - w, z1],
            [x0 + w, z1 + w]
        ],
        [
            [-x0 - w, z0],
            [-x0, z1]
        ],
        [
            [x0, z0],
            [x0 + w, z1]
        ]
    ])
        S.poly(
            [
                [a[0], y - 0.002, a[1]],
                [b[0], y - 0.002, a[1]],
                [b[0], y - 0.002, b[1]],
                [a[0], y - 0.002, b[1]]
            ],
            V.glow,
            GLOW,
            [0, 1, z0]
        );
    // Orange marks on the prow.
    for (const side of [1, -1]) {
        const y2 = topAt(1.0, 13.6) + 0.006;
        S.poly(
            [
                [side * 0.5, y2, 13.2],
                [side * 1.4, y2 - 0.07, 13.2],
                [side * 1.4, topAt(1.4, 14) - 0.02, 14],
                [side * 0.5, topAt(0.5, 14) + 0.006, 14]
            ],
            V.mark,
            PAINT,
            [0, 0, 13.6]
        );
    }
}

/** The meshes of the Airone at level of detail `level` (0 near, 1 far): the hull, its three nozzles and the middle
 * of its prow. */
export function aironeModel(level = 0) {
    const S = new Facets(),
        near = level === 0;
    const topAt = hull(S, FUS, V, { near, lines: LINES, plates: [[-7.5, 1]], axisY: 1.4 });
    // The faceted solid being built, and what every part of the ship needs.
    const m = { S, near, topAt };
    // A dorsal ridge from the stern to the prow, of hull colour.
    canopy(
        S,
        [
            [-14.4, 0.3, 0],
            [-12, 0.7, 0.32],
            [-1, 0.6, 0.3],
            [8, 0.45, 0.24],
            [12.8, 0.2, 0]
        ],
        topAt,
        V,
        { glassFrom: 99 }
    );
    bridge(m);
    // The central engine.
    engine(
        S,
        0,
        1.35,
        [
            [-12, 1.0, 0.65],
            [-14.3, 1.15, 0.75],
            [-HALF, 1.1, 0.72]
        ],
        V,
        { inner: [0.86, 0.5], depth: 1.0, metal: -14.7, near }
    );
    for (const side of [1, -1]) {
        sponson(m, side);
    }
    // Three turrets on the neck, each with two barrels towards the prow.
    if (near)
        for (const z of [3.5, 6.2, 9]) {
            const y = topAt(0, z) - 0.05;
            S.box([-0.35, y, z - 0.35], [0.35, y + 0.32, z + 0.35], V.steel, STEEL);
            for (const dx of [-0.12, 0.12])
                S.box([dx - 0.035, y + 0.14, z + 0.3], [dx + 0.035, y + 0.21, z + 1.3], V.plate, PLATE);
        }
    // The hangar bay under the belly: a dark opening framed by lights.
    if (near) {
        hangarBay(m);
    }
    return {
        mesh: S.mesh(),
        nozzles: [
            [0, 1.35, -HALF],
            [3.55, 1.2, -HALF],
            [-3.55, 1.2, -HALF]
        ],
        nose: [0, 1.2, HALF]
    };
}
/** Half width of the hull at the chine at z. */
function sectionAt(z) {
    let k = 0;
    while (k + 2 < FUS.length && z > FUS[k + 1][0]) k++;
    const a = FUS[k],
        b = FUS[k + 1],
        t = Math.max(0, Math.min(1, (z - a[0]) / (b[0] - a[0])));
    return a[5] + (b[5] - a[5]) * t;
}
/** The exhaust of the Airone: pale blue glow round a white core, as wide as its central nozzle. */
export const aironeExhaust = (level = 0) => exhaust(level, 0.86 / 0.5, [0.45, 0.8, 1, 1], [0.9, 0.97, 1, 1], 0.5);
/** The docking tube of the stations (1.101.0, src/scene/cruise.js, tubeEnds): an octagonal sleeve of radius 1 from
 * z = 0, at the station, to z = 1, at the flank of the cruiser, steel collars at the ends and a band of light
 * before the hatch of the cruiser. Scaled and turned in the scene of the system. */
export function dockTubeModel() {
    const S = new Facets(),
        ring = z =>
            Array.from({ length: 8 }, (_, k) => {
                const a = ((k + 0.5) * Math.PI) / 4;
                return [Math.cos(a), Math.sin(a), z];
            });
    S.loft([ring(0), ring(1)], [0, 1], {
        cuts: [0.06, 0.86, 0.93],
        inside: (k, t) => [0, 0, t],
        paint: (k, z0, z1) => {
            const m = (z0 + z1) / 2;
            return m < 0.06 || m > 0.93
                ? [V.steel, STEEL]
                : m > 0.86
                  ? [V.glow, GLOW]
                  : [shade(V.plate, 80 + (k % 2), 0), PLATE];
        }
    });
    return S.mesh();
}
