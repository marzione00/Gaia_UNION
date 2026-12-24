/** Rondone, the light ship of the hangar (1.99.0, src/craft/hangar.js): a slim scout of 50 m with forward swept
 * wings, in the flat facets of the Rondine (src/craft/rondine.js, src/craft/scafi.js). A narrow needle fuselage with a
 * bubble canopy far forward and canards beside it; wings swept forward by about 34° from roots behind the middle,
 * with small fins at their tips; a V tail of two fins canted outwards by 40°; one large engine with a rectangular
 * nozzle at the stern, fed by two caret intakes under the roots of the wings. The livery is charcoal above and near
 * black below, with amber seams. The design is original.
 *
 * Units and axes as the Rondine: the bow along +z, the nose at +L/2 and the nozzle at −L/2, the lowest point at y = 0. */
import { METRE } from '../worlds/explorer.js';
import { hull, canopy, wing, fin, engine, intake, exhaust, shade, Facets, PAINT, GLOW, STEEL } from './scafi.js';

const L = 50 * METRE,
    HALF = L / 2;
/** Colours of the livery (linear values for the vertex colour). */
export const RONDONE_LIVERY = Object.freeze({
    hull: [0.095, 0.088, 0.082, 1],
    plate: [0.068, 0.063, 0.058, 1],
    belly: [0.032, 0.03, 0.028, 1],
    edge: [0.38, 0.36, 0.33, 1],
    line: [0.016, 0.015, 0.014, 1],
    glow: [1, 0.48, 0.1, 1],
    core: [1, 0.82, 0.5, 1],
    glass: [0.05, 0.04, 0.03, 1],
    steel: [0.28, 0.27, 0.26, 1],
    mark: [0.56, 0.53, 0.49, 1],
    red: [1, 0.18, 0.14, 1],
    green: [0.2, 1, 0.4, 1],
    white: [1, 1, 1, 1],
    intake: [0.02, 0.02, 0.02, 1]
});
const V = RONDONE_LIVERY;
/** A style for the kit of src/craft/kit.js (legs, ramp and pad). */
export const RONDONE_STYLE = Object.freeze({
    key: 'rondone',
    name: 'Apus',
    hull: V.hull,
    dark: V.belly,
    steel: V.steel,
    trim: V.edge,
    accent: V.glow,
    glass: V.glass,
    window: [1, 0.8, 0.5, 1],
    panel: [0.1, 0.06, 0.03, 1]
});
// The fuselage at its key stations, as the table of the Rondine: z; spine r, yT; shoulder xS, yS; chine xC, yC and
// its glowing strip bh; lower shoulder xL, yL; belly xB, yB.
const FUS = [
    [-14.9, 0.3, 1.75, 1.05, 1.62, 1.75, 1.0, 0.05, 1.45, 0.35, 0.9, 0.05],
    [-11, 0.32, 1.95, 1.2, 1.82, 1.95, 1.08, 0.06, 1.6, 0.25, 1.05, 0],
    [-5, 0.3, 2.1, 1.15, 1.95, 1.85, 1.12, 0.06, 1.5, 0.22, 1.0, 0],
    [1, 0.26, 2.15, 1.0, 1.98, 1.55, 1.1, 0.055, 1.25, 0.3, 0.8, 0.05],
    [6, 0.2, 2.05, 0.78, 1.86, 1.2, 1.05, 0.05, 0.95, 0.45, 0.55, 0.2],
    [10.5, 0.12, 1.7, 0.48, 1.55, 0.74, 0.98, 0.04, 0.58, 0.62, 0.3, 0.45],
    [13.6, 0.04, 1.25, 0.18, 1.18, 0.28, 0.92, 0.02, 0.22, 0.78, 0.1, 0.7],
    [HALF, 0, 0.9, 0, 0.9, 0, 0.9, 0, 0, 0.9, 0, 0.9]
];
const LINES = [-12.6, -8.6, -4.4, -0.6, 3.2, 8.2],
    CAN = [
        [11.6, 0.08, 0],
        [10.4, 0.42, 0.44],
        [8.8, 0.62, 0.7],
        [7.0, 0.66, 0.74],
        [5.4, 0.6, 0.58],
        [4.4, 0.5, 0.4],
        [1, 0.42, 0.28],
        [-6, 0.36, 0.22],
        [-11, 0.24, 0.1],
        [-12.8, 0.1, 0]
    ];
/** The nozzle: middle, inner half sizes. */
const NOZ = [0, 0.98],
    NOZ_IN = [0.72, 0.4];

/** The meshes of the Rondone at level of detail `level` (0 near, 1 far): the hull, its nozzle and the tip of its
 * nose. */
export function rondoneModel(level = 0) {
    const S = new Facets(),
        near = level === 0;
    const topAt = hull(S, FUS, V, { near, lines: LINES, plates: [[-8.6, -0.6]], axisY: 1.0 });
    const ridge = canopy(S, CAN, topAt, V, {
        glassFrom: 4.0,
        frames: [
            [8.1, 8.2],
            [5.9, 5.98]
        ]
    });
    if (near)
        for (const z of [-1.6, -2.1, -2.6]) {
            const y = ridge(z) + 0.006,
                w = 0.14;
            S.poly(
                [
                    [w, y, z - 0.08],
                    [w, y, z + 0.08],
                    [-w, y, z + 0.08],
                    [-w, y, z - 0.08]
                ],
                V.glow,
                GLOW,
                [0, y - 1, z]
            );
        }
    for (const side of [1, -1]) {
        // Forward swept wings: the root behind the middle, the tip ahead of it.
        const WING = [
            { o: [0.9, 1.08], le: -2.5, te: -10.6, t: 0.3, p: 0.9 },
            { o: [1.8, 1.1], le: -2.2, te: -9.8, t: 0.28, p: 1.8 },
            { o: [9.0, 1.3], le: 2.6, te: -1.0, t: 0.1, p: 9.0 }
        ];
        wing(S, side, WING, V, { near, glow: [[2.2, 7.6]], mark: [7.9, 8.2], lines: [4.4, 6.4], elevon: 5.4 });
        // Canards beside the canopy.
        wing(
            S,
            side,
            [
                { o: [0.5, 1.02], le: 9.6, te: 6.9, t: 0.14, p: 0.5 },
                { o: [3.1, 1.05], le: 8.1, te: 6.8, t: 0.06, p: 3.1 }
            ],
            V,
            { near }
        );
        // Small fins at the tips of the wings, and the lights.
        fin(
            S,
            side,
            [
                { o: [8.9, 1.2], le: 2.1, te: -0.9, t: 0.08, p: 0 },
                { o: [8.95, 2.15], le: 1.2, te: -0.8, t: 0.05, p: 0.95 }
            ],
            [1, 0],
            V,
            { near, tip: 0.7 }
        );
        S.gem([side * 9.02, 1.32, 2.5], 0.07, side > 0 ? V.green : V.red, [0, 0.4, 3, 4]);
        // The V tail: two fins canted outwards by 40°.
        const cant = 0.7,
            sx = Math.sin(cant),
            cy = Math.cos(cant),
            fx = 0.7,
            fy = topAt(fx, -12) - 0.2;
        fin(
            S,
            side,
            [
                { o: [fx, fy], le: -9.4, te: -14.8, t: 0.2, p: 0 },
                { o: [fx + 3.0 * sx, fy + 3.0 * cy], le: -13.0, te: -15.3, t: 0.07, p: 3.0 }
            ],
            [cy, -sx],
            V,
            { near, tip: 2.5, line: 1.2 }
        );
        S.gem([side * (fx + 3.05 * sx), fy + 3.05 * cy, -15.2], 0.05, V.white, [0, 0.4, 3, 4]);
        // Caret intakes under the roots of the wings.
        const x = q => side * q;
        intake(
            S,
            [
                [x(1.05), 0.98, -0.6],
                [x(1.95), 0.98, -1.25],
                [x(1.8), 0.3, -1.05],
                [x(1.05), 0.32, -0.4]
            ],
            [
                [x(1.0), 0.96, -8],
                [x(1.6), 0.96, -8],
                [x(1.5), 0.32, -8],
                [x(1.0), 0.34, -8]
            ],
            V,
            [x(1.3), 0.65]
        );
    }
    // One large engine at the stern.
    engine(
        S,
        NOZ[0],
        NOZ[1],
        [
            [-11.5, 0.85, 0.55],
            [-14.4, 1.0, 0.64],
            [-HALF, 0.96, 0.6]
        ],
        V,
        { inner: NOZ_IN, depth: 0.9, metal: -14.6, near }
    );
    // Pale marks on the nose.
    if (near)
        for (const side of [1, -1]) {
            const y = topAt(0.3, 12.2) + 0.006;
            S.poly(
                [
                    [side * 0.12, y, 12.0],
                    [side * 0.4, y - 0.03, 12.0],
                    [side * 0.4, topAt(0.3, 12.4) - 0.02, 12.4],
                    [side * 0.12, topAt(0.3, 12.4) + 0.006, 12.4]
                ],
                V.mark,
                PAINT,
                [0, 0, 12.2]
            );
        }
    return { mesh: S.mesh(), nozzles: [[NOZ[0], NOZ[1], -HALF]], nose: [0, 0.9, HALF] };
}
/** The exhaust of the Rondone: amber glow round a pale core, as wide as its nozzle. */
export const rondoneExhaust = (level = 0) =>
    exhaust(level, NOZ_IN[0] / NOZ_IN[1], [1, 0.58, 0.22, 1], [1, 0.9, 0.7, 1], 0.45);
