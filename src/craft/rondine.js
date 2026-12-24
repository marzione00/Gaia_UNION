/** Rondine, the ship of the explorer (1.96.0): a dark blade of 50 m, modelled in code as a hard surface of flat
 * facets. The fuselage is a long wedge with a pointed nose: its section has a narrow flat spine, sloping top
 * plates, a vertical chine that shines in blue along the sides, sloping lower sides and a flat belly, with chamfers
 * on the edges that catch the light. A faceted canopy of tinted glass sits on the spine and runs back into a dorsal
 * ridge. The wing is a delta with a strake along the nose (swept by 76°) and a dogtooth in its leading edge (58°
 * inboard, 53° outboard), a double wedge section, glowing seams behind the leading edge, elevons and a missile on
 * each tip; two caret intakes sit under the strakes. Two
 * engines with rectangular nozzles end the hull at the stern, under two fins canted outwards. The livery is gunmetal
 * above and near black below, with plates of slightly different shade, panel lines, a few pale marks and the blue
 * seams. Every facet is flat and keeps one normal, so the edges stay sharp; the colours split the facets into bands,
 * so seams and lines are crisp. The design is original: it takes from arcade flight games of the 1990s only the
 * dark, angular kind of fighter.
 *
 * Units are those of the scene, with the bow along +z, the nose at +L/2 and the nozzles at −L/2 (L = 50 m), the
 * lowest point of the hull at y = 0 before src/worlds/lander.js lifts it on its legs. Kind 5 of the vertex is the
 * glossy paint of material 10, kind 6 its glass (src/scene/shaders.js). */
import { METRE } from '../worlds/explorer.js';
import {
    BELLY,
    centroid,
    EDGE,
    Facets,
    facingAxis,
    FIN_SEC,
    foil,
    GLASS,
    GLOW,
    hash,
    HOT,
    LAMP,
    lerp,
    LINE,
    LINE_W,
    MATTE,
    mix,
    onLine,
    PAINT,
    panelOf,
    PLATE,
    rect8,
    ringAt,
    rowAt,
    sectionRing,
    sideOf,
    STEEL,
    tint,
    topOn,
    WING_SEC
} from './facets.js';

const L = 50 * METRE,
    HALF = L / 2;
/** Colours of the livery and of the parts (linear values for the vertex colour). */
export const LIVERY = Object.freeze({
    hull: [0.085, 0.09, 0.1, 1],
    plate: [0.06, 0.064, 0.072, 1],
    belly: [0.03, 0.032, 0.036, 1],
    edge: [0.34, 0.36, 0.39, 1],
    line: [0.015, 0.016, 0.02, 1],
    glow: [0.14, 0.48, 1, 1],
    core: [0.62, 0.86, 1, 1],
    glass: [0.025, 0.05, 0.09, 1],
    steel: [0.26, 0.27, 0.3, 1],
    mark: [0.5, 0.52, 0.55, 1],
    red: [1, 0.18, 0.14, 1],
    green: [0.2, 1, 0.4, 1],
    white: [1, 1, 1, 1],
    intake: [0.018, 0.02, 0.024, 1]
});
/** A style for the kit of src/craft/kit.js, so legs, ramp and housings wear the livery. */
export const RONDINE_STYLE = Object.freeze({
    key: 'rondine',
    name: 'Hirundo',
    hull: LIVERY.hull,
    dark: LIVERY.belly,
    steel: LIVERY.steel,
    trim: LIVERY.edge,
    accent: LIVERY.glow,
    glass: LIVERY.glass,
    window: [0.45, 0.75, 1, 1],
    panel: [0.03, 0.06, 0.12, 1]
});

// The fuselage at its key stations: z; half width r and height yT of the flat spine; shoulder (xS, yS); chine
// (xC, yC) with its glowing strip of half height bh; lower shoulder (xL, yL); half width xB and height yB of the
// flat belly. Between the stations the edges run straight, so every panel is a flat plate.
const FUS = [
    [-14.6, 0.36, 2.12, 1.6, 2.0, 2.95, 1.26, 0.07, 2.5, 0.42, 1.55, 0.04],
    [-12, 0.4, 2.38, 1.8, 2.22, 3.15, 1.32, 0.08, 2.75, 0.3, 1.9, 0],
    [-6, 0.4, 2.6, 1.9, 2.4, 3.1, 1.36, 0.08, 2.7, 0.25, 2.0, 0],
    [0, 0.36, 2.74, 1.76, 2.46, 2.76, 1.36, 0.08, 2.36, 0.3, 1.72, 0],
    [4, 0.3, 2.7, 1.46, 2.36, 2.2, 1.3, 0.07, 1.86, 0.4, 1.26, 0.1],
    [8, 0.22, 2.36, 1.06, 2.06, 1.6, 1.21, 0.06, 1.3, 0.55, 0.82, 0.3],
    [11.5, 0.12, 1.82, 0.62, 1.6, 0.96, 1.1, 0.045, 0.76, 0.7, 0.42, 0.55],
    [14, 0.04, 1.3, 0.22, 1.22, 0.38, 1.02, 0.02, 0.3, 0.85, 0.15, 0.8],
    [HALF, 0, 1.0, 0, 1.0, 0, 1.0, 0, 0, 1.0, 0, 1.0]
];
/** Height of the top of the fuselage over the point (x, z). */
const topAt = topOn(FUS),
    fusRing = sectionRing,
    fusSide = sideOf;
const LINES_Z = [-11.2, -8, -4.6, -1.2, 2.0, 6.0, 9.6, 12.6];

/** Exits of the two nozzles and their inner half sizes. */
const NOZ_X = 1.3,
    NOZ_Y = 1.25,
    NOZ_IN = [0.64, 0.33];
/** Canopy of faceted glass running back into the dorsal ridge: z, half width, height over the hull. */
const CAN = [
    [10.8, 0.1, 0],
    [9.4, 0.52, 0.48],
    [7.6, 0.8, 0.8],
    [5.6, 0.9, 0.9],
    [3.6, 0.86, 0.76],
    [2.4, 0.74, 0.5],
    [0, 0.6, 0.36],
    [-6, 0.52, 0.3],
    [-10, 0.4, 0.2],
    [-12.2, 0.16, 0]
];
const canTop = z => {
    const [, w, h] = rowAt(CAN, z);
    return topAt(w, z) - 0.03 + h;
};

/** Fuselage, closed at the stern by a dark plate; a darker plate on the spine. */
function fuselage(m) {
    const { S, near, shade } = m;
    // Fuselage, closed at the stern by a dark plate; a darker plate on the spine round the hatch of the cockpit.
    const rings = FUS.map(fusRing),
        plates = [[-4.6, 2.0]];
    S.loft(
        rings,
        FUS.map(f => f[0]),
        {
            cuts: near ? LINES_Z.flatMap(z => [z - LINE_W, z + LINE_W]) : [],
            inside: (k, t) => [0, 1.2, t],
            paint: (k, z0, z1) => {
                const s = fusSide(k),
                    zm = (z0 + z1) / 2;
                if (s === 6) return [LIVERY.glow, GLOW];
                if (s === 4) return [LIVERY.edge, EDGE];
                if (s === 8) return [tint(LIVERY.edge, 0.55), EDGE];
                if (s === 1)
                    return near && zm > -12.5 && zm < 9.6
                        ? [LIVERY.line, LINE]
                        : [shade(LIVERY.hull, 0, panelOf(zm, LINES_Z)), PAINT];
                if (s <= 5 || s === 21) {
                    if (near && onLine(z0, z1, LINES_Z, LINE_W)) return [LIVERY.line, LINE];
                    const plate = (s === 0 || s === 2 || s === 21) && plates.some(([a, b]) => zm > a && zm < b),
                        panel = s === 2 ? 0 : s;
                    return [
                        shade(plate ? LIVERY.plate : LIVERY.hull, panel, panelOf(zm, LINES_Z)),
                        plate ? PLATE : PAINT
                    ];
                }
                return [shade(LIVERY.belly, s + 20, panelOf(zm, LINES_Z), 0.16), BELLY];
            }
        }
    );
    S.poly(rings[0], LIVERY.plate, PLATE, [0, 1.2, -12]);
}

/** Canopy and dorsal ridge, with the frames of the glass. */
function canopy(m) {
    const { S, shade } = m;
    // Canopy and dorsal ridge: an open ring of eight points whose lowest edges sink into the hull.
    const canRing = ([z, w, h]) => {
        const yb = topAt(w, z) - 0.03,
            half = [
                [w, yb],
                [0.93 * w, yb + 0.45 * h],
                [0.62 * w, yb + 0.88 * h],
                [0.22 * w, yb + h]
            ];
        return [
            ...half,
            ...half
                .slice()
                .reverse()
                .map(p => [-p[0], p[1]])
        ].map(p => [p[0], p[1], z]);
    };
    const frames = [
        [7.5, 7.62],
        [5.0, 5.1]
    ];
    S.loft(
        CAN.map(canRing),
        CAN.map(c => c[0]),
        {
            closed: false,
            cuts: [3.0, ...frames.flat()],
            inside: (k, t) => [0, topAt(0, t) - 0.3, t],
            paint: (k, z0, z1) => {
                const zm = (z0 + z1) / 2,
                    side = k <= 3 ? k : 6 - k;
                if (zm > 3.0)
                    return side === 0 || frames.some(([a, b]) => zm > a && zm < b)
                        ? [LIVERY.steel, STEEL]
                        : [LIVERY.glass, GLASS];
                return side === 3
                    ? [LIVERY.plate, PLATE]
                    : [shade(LIVERY.hull, 40 + side, panelOf(zm, LINES_Z)), PAINT];
            }
        }
    );
}

/** The missile on its rail and the navigation light, at the tip of the wing. */
function wingTip(m, side, tipX) {
    const { S, near } = m;
    // Missile on the wing tip, on a short rail: tail, body, a red band, a dark seeker head.
    const mx = side * (tipX + 0.22),
        my = 1.46,
        MS = [
            [-12.7, 0.12],
            [-9.4, 0.12],
            [-9.1, 0.09],
            [-8.75, 0]
        ];
    S.loft(
        MS.map(([z, r]) => ringAt(mx, my, z, r)),
        MS.map(m => m[0]),
        {
            cuts: [-10.0, -9.86],
            inside: (k, t) => [mx, my, t],
            paint: (k, z0, z1) => {
                const zm = (z0 + z1) / 2;
                return zm > -9.4
                    ? [LIVERY.plate, PLATE]
                    : zm > -10.0 && zm < -9.86
                      ? [LIVERY.red, MATTE]
                      : [LIVERY.mark, PAINT];
            }
        }
    );
    S.poly(ringAt(mx, my, -12.7, 0.12), LIVERY.plate, PLATE, [mx, my, -12]);
    if (near) {
        for (let q = 0; q < 4; q++) {
            const a = Math.PI / 4 + (q * Math.PI) / 2,
                c = Math.cos(a),
                s = Math.sin(a);
            S.slab(
                [
                    [mx + 0.1 * c, my + 0.1 * s, -12.65],
                    [mx + 0.1 * c, my + 0.1 * s, -12.05],
                    [mx + 0.3 * c, my + 0.3 * s, -12.3],
                    [mx + 0.3 * c, my + 0.3 * s, -12.65]
                ],
                0.02,
                LIVERY.plate,
                PLATE
            );
        }
        S.box(
            [Math.min(side * (tipX - 0.02), side * (tipX + 0.12)), 1.42, -12.3],
            [Math.max(side * (tipX - 0.02), side * (tipX + 0.12)), 1.47, -9.9],
            LIVERY.steel,
            STEEL
        );
    }
    S.gem([side * tipX, 1.55, -13.2], 0.07, side > 0 ? LIVERY.green : LIVERY.red, LAMP);
}

/** A fin canted outwards on the rear of the fuselage. */
function fin(m, side) {
    const { S, near, shade } = m;
    // Fins canted outwards on the rear of the fuselage, with a pale tip and a strobe.
    const cant = 0.32,
        sx = Math.sin(cant),
        cy = Math.cos(cant),
        fx = 2.35,
        fy = topAt(fx, -12) - 0.25;
    const FIN = [
        { o: [fx, fy], le: -8.4, te: -15.3, t: 0.24, p: 0 },
        { o: [fx + 3.0 * sx, fy + 3.0 * cy], le: -12.6, te: -15.45, t: 0.1, p: 3.0 },
        { o: [fx + 3.55 * sx, fy + 3.55 * cy], le: -13.4, te: -15.5, t: 0.08, p: 3.55 }
    ];
    foil(S, side, FIN, FIN_SEC, [cy, -sx], {
        cuts: near ? [1.4 - LINE_W, 1.4 + LINE_W] : [],
        cap: [LIVERY.mark, PAINT],
        paint: (k, p0, p1) => {
            const pm = (p0 + p1) / 2;
            if (k === 0 || k === 6) return [LIVERY.edge, EDGE];
            if (k === 3) return [LIVERY.belly, BELLY];
            if (pm > 3.0) return [LIVERY.mark, PAINT];
            if (near && onLine(p0, p1, [1.4], LINE_W)) return [LIVERY.line, LINE];
            return [shade(LIVERY.hull, 80 + k, +(pm > 1.4)), PAINT];
        }
    });
    S.gem([side * (fx + 3.6 * sx), fy + 3.6 * cy, -15.3], 0.06, LIVERY.white, LAMP);
}

/** The intake of the engine on the flank. */
function intake(m, side) {
    const { S, shade } = m;
    // Caret intake under the strake: the swept mouth with a bright lip, a dark duct and the body back into the
    // fuselage.
    const ix = x => side * x,
        mouth = [
            [ix(1.45), 1.12, 5.1],
            [ix(2.62), 1.12, 4.35],
            [ix(2.42), 0.32, 4.55],
            [ix(1.45), 0.36, 5.3]
        ],
        back = [
            [ix(1.4), 1.1, -3],
            [ix(2.3), 1.1, -3],
            [ix(2.2), 0.36, -3],
            [ix(1.4), 0.38, -3]
        ];
    const mc = centroid(mouth);
    S.loft([mouth, back], [5, -3], {
        inside: (k, t, G) => [ix(1.9), 0.74, G[2]],
        paint: k => (k === 1 ? [shade(LIVERY.hull, 90, 0), PAINT] : [LIVERY.belly, BELLY])
    });
    const lip = mouth.map(p => mix(p, mc, 0.16)),
        duct = lip.map(p => [p[0], p[1], p[2] - 1.1]);
    for (let k = 0; k < 4; k++)
        S.poly([mouth[k], mouth[(k + 1) % 4], lip[(k + 1) % 4], lip[k]], LIVERY.edge, EDGE, [mc[0], mc[1], mc[2] - 1]);
    S.loft([lip, duct], [0, 1], { inside: facingAxis(mc[0], mc[1]), paint: () => [LIVERY.intake, MATTE] });
    S.poly(duct, LIVERY.intake, MATTE, [mc[0], mc[1], mc[2] - 3]);
}

/** An engine: the housing, the rectangular nozzle, the glowing core, the vanes. */
function engine(m, side) {
    const { S, near, shade } = m;
    // Engine: a housing of bare metal at the stern, a rectangular nozzle with a bright rim, a dark duct, the
    // glowing core and two vanes.
    const nx = side * NOZ_X,
        ny = NOZ_Y,
        nz = -HALF;
    const HS = [
        [-11.5, 0.7, 0.42],
        [-14.3, 0.84, 0.52],
        [nz, 0.8, 0.48]
    ];
    S.loft(
        HS.map(([z, w, h]) => rect8(nx, ny, z, w, h, 0.14)),
        HS.map(h => h[0]),
        {
            cuts: near ? [-15.0, -14.94] : [],
            inside: (k, t) => [nx, ny, t],
            paint: (k, z0, z1) => {
                const zm = (z0 + z1) / 2;
                return zm > -14.55
                    ? [shade(LIVERY.hull, 95, 0), PAINT]
                    : zm > -15.0 && zm < -14.94
                      ? [LIVERY.line, LINE]
                      : [LIVERY.steel, STEEL];
            }
        }
    );
    const outer = rect8(nx, ny, nz, 0.8, 0.48, 0.14),
        inner = rect8(nx, ny, nz, NOZ_IN[0], NOZ_IN[1], 0.1),
        deep = rect8(nx, ny, -14.85, 0.56, 0.27, 0.08);
    for (let k = 0; k < 8; k++)
        S.poly([outer[k], outer[(k + 1) % 8], inner[(k + 1) % 8], inner[k]], LIVERY.edge, EDGE, [nx, ny, nz + 1]);
    S.loft([inner, deep], [nz, -14.85], { inside: facingAxis(nx, ny), paint: () => [LIVERY.intake, MATTE] });
    S.poly(deep, LIVERY.core, HOT, [nx, ny, -14]);
    if (near)
        for (const dy of [-0.11, 0.11])
            S.box([nx - 0.58, ny + dy - 0.015, -15.38], [nx + 0.58, ny + dy + 0.015, -15.2], LIVERY.plate, PLATE);
}

/** Tail cone between the engines, with a white light. */
function tailCone(m) {
    const { S } = m;
    // Tail cone between the engines, with a white light.
    const TC = [
        [-14.6, 0.34, 0.9, 1.78],
        [-15.35, 0.1, 1.2, 1.42]
    ];
    S.loft(
        TC.map(([z, w, y0, y1]) => [
            [w, y1, z],
            [-w, y1, z],
            [-w, y0, z],
            [w, y0, z]
        ]),
        TC.map(t => t[0]),
        { inside: (k, t) => [0, 1.3, t], paint: () => [LIVERY.plate, PLATE] }
    );
    S.poly(
        [
            [0.1, 1.42, -15.35],
            [-0.1, 1.42, -15.35],
            [-0.1, 1.2, -15.35],
            [0.1, 1.2, -15.35]
        ],
        LIVERY.plate,
        PLATE,
        [0, 1.3, -14]
    );
    S.gem([0, 1.31, -15.42], 0.06, LIVERY.white, LAMP);
}

/** The meshes of the ship at level of detail `level` (0 near, 1 far): the hull, the points of its two nozzles and the
 * tip of its nose. */
export function rondineModel(level = 0) {
    const S = new Facets(),
        near = level === 0,
        shade = (c, a, b, span = 0.32) => tint(c, 1 - span / 2 + span * hash(a, b));
    // The faceted solid being built, and what every part of the ship needs.
    const m = { S, near, shade };

    fuselage(m);

    canopy(m);
    if (near) {
        // Vents that shine on the ridge behind the canopy, and a blade antenna.
        for (const z of [-2.0, -2.6, -3.2]) {
            const w = (0.16 * rowAt(CAN, z)[1]) / 0.6,
                y = canTop(z) + 0.006;
            S.poly(
                [
                    [w, y, z - 0.09],
                    [w, y, z + 0.09],
                    [-w, y, z + 0.09],
                    [-w, y, z - 0.09]
                ],
                LIVERY.glow,
                GLOW,
                [0, y - 1, z]
            );
        }
        const ay = canTop(-7) - 0.05;
        S.slab(
            [
                [0, ay, -6.5],
                [0, ay, -7.6],
                [0, ay + 0.42, -7.75],
                [0, ay + 0.42, -7.3]
            ],
            0.04,
            LIVERY.steel,
            STEEL
        );
    }

    // Wings with the strakes along the nose: stations at the root (inside the fuselage), at the end of the strake
    // and at the tip.
    // A dogtooth at 6.5 units from the axis breaks the leading edge.
    const tipX = 13.2,
        WING = [
            { o: [1.2, 1.25], le: 10.0, te: -15.0, t: 0.42, p: 1.2 },
            { o: [3.0, 1.25], le: 2.8, te: -15.0, t: 0.4, p: 3.0 },
            { o: [6.5, 1.3], le: -2.75, te: -14.75, t: 0.32, p: 6.5 },
            { o: [6.56, 1.3], le: -2.2, te: -14.75, t: 0.32, p: 6.56 },
            { o: [tipX, 1.47], le: -11.0, te: -13.9, t: 0.12, p: tipX }
        ];
    const W_LINES = [5.2, 9.2],
        ELEVON = 8.0,
        GLOW_X = [3.3, 6.45],
        GLOW_X2 = [6.7, 10.6],
        MARK_X = [11.4, 11.75];
    const wCuts = [
        ...GLOW_X,
        ...GLOW_X2,
        ...MARK_X,
        ...(near ? [...W_LINES, ELEVON].flatMap(x => [x - LINE_W, x + LINE_W]) : [])
    ];
    for (const side of [1, -1]) {
        foil(S, side, WING, WING_SEC, [0, 1], {
            cuts: wCuts,
            cap: [LIVERY.edge, EDGE],
            paint: (k, x0, x1) => {
                const xm = (x0 + x1) / 2,
                    line = near && onLine(x0, x1, W_LINES, LINE_W),
                    mark = xm > MARK_X[0] && xm < MARK_X[1];
                if (k === 0) return [LIVERY.edge, EDGE];
                if (k === 11) return [tint(LIVERY.edge, 0.5), EDGE];
                if (k === 2)
                    return (xm > GLOW_X[0] && xm < GLOW_X[1]) || (xm > GLOW_X2[0] && xm < GLOW_X2[1])
                        ? [LIVERY.glow, GLOW]
                        : [shade(LIVERY.hull, 50, panelOf(xm, W_LINES)), PAINT];
                if (k === 1 || k === 3 || k === 4)
                    return line
                        ? [LIVERY.line, LINE]
                        : mark && k !== 1
                          ? [LIVERY.mark, PAINT]
                          : [shade(LIVERY.hull, 50 + (k === 4), panelOf(xm, W_LINES)), PAINT];
                if (k === 5) return [LIVERY.line, LINE];
                if (k === 6)
                    return near && onLine(x0, x1, [ELEVON], LINE_W)
                        ? [LIVERY.line, LINE]
                        : [shade(LIVERY.plate, 60, +(xm > ELEVON)), PLATE];
                return [shade(LIVERY.belly, 70 + k, panelOf(xm, W_LINES), 0.12), BELLY];
            }
        });
        wingTip(m, side, tipX);

        fin(m, side);

        intake(m, side);

        // Cannon in the root of the strake.
        if (near) {
            const gx = side * 1.62,
                gy = 1.18;
            S.loft([ringAt(gx, gy, 7.6, 0.065), ringAt(gx, gy, 11.6, 0.065)], [7.6, 11.6], {
                inside: (k, t) => [gx, gy, t],
                paint: () => [LIVERY.steel, STEEL]
            });
            S.loft([ringAt(gx, gy, 11.6, 0.095), ringAt(gx, gy, 11.95, 0.095)], [11.6, 11.95], {
                inside: (k, t) => [gx, gy, t],
                paint: () => [LIVERY.plate, PLATE]
            });
            S.poly(ringAt(gx, gy, 11.95, 0.095), LIVERY.intake, MATTE, [gx, gy, 11]);
        }

        engine(m, side);
    }

    tailCone(m);
    // Pale marks on the top plates of the nose, ahead of the canopy.
    if (near)
        for (const side of [1, -1]) {
            const z0 = 11.9,
                z1 = 12.25,
                p = z => {
                    const R = fusRing(rowAt(FUS, z));
                    return [R[0], R[1]].map(q => [q[0] * side, q[1] + 0.006, z]);
                },
                a = p(z0),
                b = p(z1);
            S.poly(
                [mix(a[0], a[1], 0.25), mix(a[0], a[1], 0.85), mix(b[0], b[1], 0.85), mix(b[0], b[1], 0.25)],
                LIVERY.mark,
                PAINT,
                [0, 0, (z0 + z1) / 2]
            );
        }

    if (near) {
        // Ports of the reaction thrusters on the sides of the nose.
        for (const side of [1, -1])
            for (const [z0, z1] of [
                [11.0, 11.3],
                [11.6, 11.9]
            ]) {
                const P = z => {
                        const R = fusRing(rowAt(FUS, z));
                        return [0.3, 0.7].map(f => {
                            const q = mix(R[5], R[6], f);
                            return [side * (q[0] + 0.006), q[1], z];
                        });
                    },
                    a = P(z0),
                    b = P(z1);
                S.poly([a[0], a[1], b[1], b[0]], LIVERY.intake, MATTE, [0, 1.2, (z0 + z1) / 2]);
            }
        // Outline of the hatch of the ramp on the belly (src/worlds/lander.js: hinge at 0.12 L behind the middle, 7
        // units long and 3.4 wide).
        const hz = -0.12 * L,
            ez = hz - 7,
            hw = 1.75,
            y = -0.004,
            w = 0.04,
            strip = (x0, x1, z0, z1) =>
                S.poly(
                    [
                        [x0, y, z0],
                        [x1, y, z0],
                        [x1, y, z1],
                        [x0, y, z1]
                    ],
                    LIVERY.line,
                    LINE,
                    [0, 1, 0]
                );
        strip(-hw, hw, hz - w, hz + w);
        strip(-hw, hw, ez - w, ez + w);
        strip(-hw - w, -hw + w, ez, hz);
        strip(hw - w, hw + w, ez, hz);
    }

    const nozzles = [
        [NOZ_X, NOZ_Y, -HALF],
        [-NOZ_X, NOZ_Y, -HALF]
    ];
    return { mesh: S.mesh(), nozzles, nose: [0, 1.0, HALF] };
}

/** The exhaust of one engine in flight: a hot core and a soft glow along −z from the exit of the nozzle, flattened
 * like the nozzle (half height 0.4 at the exit) and one unit long, to be stretched with the throttle; drawn
 * translucent (material 17). */
export function rondineExhaust(level = 0) {
    const S = new Facets(),
        seg = level ? 12 : 24,
        wide = NOZ_IN[0] / NOZ_IN[1];
    const cone = (r0, r1, color) => {
        const rings = [0, 0.25, 0.5, 0.75, 1].map(t =>
            Array.from({ length: seg }, (_, k) => {
                const a = (k * 2 * Math.PI) / seg,
                    r = lerp(r0, r1, t);
                return [r * wide * Math.cos(a), r * Math.sin(a), -t];
            })
        );
        S.loft(rings, [0, 0.25, 0.5, 0.75, 1], {
            inside: (k, t) => [0, 0, -t],
            paint: () => [color, [0, 0.4, 2.4, 4]]
        });
    };
    cone(0.4, 0.1, [0.4, 0.66, 1, 1]);
    cone(0.27, 0.02, [0.88, 0.96, 1, 1]);
    return S.mesh();
}
