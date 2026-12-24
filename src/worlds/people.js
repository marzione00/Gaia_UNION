/** Inhabitants of the settlements (1.64.0): the colonists, in three figures, and the native people of the
 * villages, whose body is drawn for each village from the card of its planet. Meshes face +x, are about 1.1
 * units tall at scale 1 for an adult colonist and have white clothes or skin, which take the colour of each
 * instance. The legs end at the hip height `legs`, which the shader uses to swing them while walking. */
import { Kit } from '../craft/kit.js';
import { smooth, sweep } from './architecture/parts.js';
import { curve, profile, Shape } from './organic.js';

const WHITE = [1, 1, 1, 1],
    round = x => Math.round(x * 1000) / 1000;

/** Skin tones of the colonists. */
const SKINS = [
    [0.96, 0.8, 0.68, 1],
    [0.82, 0.62, 0.46, 1],
    [0.6, 0.42, 0.3, 1],
    [0.38, 0.26, 0.19, 1]
];
export const COLONIST_FIGURES = Object.freeze(['adulto', 'zaino', 'bambino']);
/** Gear of the colonists by kind of settlement: a pressure suit with helmet in the sealed outposts, a coverall
 * with hood and respirator in the adapted towns, light work clothes in the symbiotic settlements. */
export const GEAR = Object.freeze({ sigillato: 'tuta', adattato: 'maschera', simbiotico: 'leggero' });

/** Spec of a colonist figure (1.66.0): adults are 7.5 heads tall, 1.1 units in all, as a person of 1.75 m;
 * children 0.8 units. Parts painted white take the colour of the role of each instance. */
export function colonistSpec(figure, gear, k = 0) {
    const child = figure === 'bambino',
        h = child ? 0.8 : 1.1;
    return {
        figure,
        gear,
        skin: SKINS[k % SKINS.length],
        height: h,
        legs: round(h * (child ? 0.44 : 0.5)),
        heads: child ? 5.5 : 7.5,
        hair: [
            [0.1, 0.07, 0.05, 1],
            [0.25, 0.16, 0.09, 1],
            [0.05, 0.05, 0.05, 1],
            [0.45, 0.3, 0.16, 1]
        ][(k + 1) % 4]
    };
}
/** Ellipsoid with semi-axes ax and true normals. */
function ellipsoid(K, c, ax, u = 12, w = 8) {
    u = K.seg(u, 6, 6);
    w = K.seg(w, 4, 4);
    const base = K.v.length / 16;
    for (let j = 0; j <= w; j++)
        for (let i = 0; i <= u; i++) {
            const t = (j / w) * Math.PI,
                f = (i / u) * 2 * Math.PI,
                d = [Math.cos(f) * Math.sin(t), Math.cos(t), Math.sin(f) * Math.sin(t)];
            K.vertex(
                [c[0] + d[0] * ax[0], c[1] + d[1] * ax[1], c[2] + d[2] * ax[2]],
                [d[0] / ax[0], d[1] / ax[1], d[2] / ax[2]]
            );
        }
    for (let j = 0; j < w; j++)
        for (let i = 0; i < u; i++) {
            const a = base + j * (u + 1) + i,
                b = a + u + 1;
            K.i.push(a, b, a + 1, a + 1, b, b + 1);
        }
}
/** Legs: hip, knee and ankle, with the boots. */
function colonistLegs(b) {
    const { K, fabric, hip, bulk, knee, sides, boot, low } = b;
    // Legs: hip, knee and ankle, with boots; z > 0 is the left side, which the shader swings in opposite phase.
    for (const z of [1, -1]) {
        K.paint(fabric, 0.05, 0.8);
        sweep(
            K,
            [
                [0, hip + 0.02, z * 0.075 * bulk],
                [0.012, knee, z * 0.07 * bulk],
                [-0.005, 0.08, z * 0.068 * bulk]
            ],
            t => (0.058 - t * 0.02) * bulk,
            sides,
            { capEnd: true }
        );
        K.paint(boot, 0.2, 0.6);
        ellipsoid(K, [0.035, 0.035, z * 0.068 * bulk], [0.07, 0.038, 0.036 * bulk], low ? 6 : 10, low ? 4 : 6);
    }
}

/** Pelvis and torso, lofted through rings. */
function torso(b) {
    const { sides, bulk, K, fabric, hip, waist, H, shoulder, chin, low } = b;
    // Pelvis and torso, lofted through sections: deeper at the chest, narrow at the waist, wide at the shoulders.
    const ring = (y, a, b, n = sides + 3, cx = 0) =>
        Array.from({ length: n }, (_, j) => {
            const t = (j / n) * 2 * Math.PI;
            return [cx + Math.cos(t) * a * bulk, y, Math.sin(t) * b * bulk];
        });
    K.paint(fabric, 0.05, 0.8);
    smooth(
        K,
        [
            ring(hip - 0.03, 0.068, 0.095),
            ring(hip + 0.06, 0.08, 0.115),
            ring(waist, 0.07, 0.105),
            ring(waist + 0.14 * H, 0.09, 0.135, undefined, 0.005),
            ring(shoulder - 0.02, 0.082, 0.155),
            ring(shoulder + 0.03, 0.06, 0.115),
            ring(chin - 0.02, 0.035, 0.04)
        ],
        { capStart: true, capEnd: true }
    );
    if (!low) {
        K.paint(WHITE, 0.05, 0.7);
        smooth(K, [
            ring(waist + 0.07 * H, 0.099, 0.144, undefined, 0.005),
            ring(waist + 0.1 * H, 0.1, 0.148, undefined, 0.006)
        ]);
        K.paint(WHITE, 0.05, 0.7);
        smooth(K, [ring(shoulder - 0.1, 0.093, 0.155), ring(shoulder - 0.05, 0.09, 0.158)]);
    }
}

/** The helmet with its visor, and the pack of the suit. */
function helmet(b, hc) {
    const { K, low, bulk, waist, H } = b;
    K.paint([0.86, 0.87, 0.88, 1], 0.2, 0.45);
    ellipsoid(K, add3(hc, [-0.005, 0.005, 0]), [0.1, 0.105, 0.095], low ? 10 : 18, low ? 6 : 12);
    K.paint([0.12, 0.1, 0.06, 1], 0.9, 0.08);
    const rows = [];
    for (let i = 0; i <= (low ? 3 : 6); i++) {
        const t = 0.32 + (0.3 * i) / (low ? 3 : 6);
        rows.push(
            Array.from({ length: low ? 5 : 9 }, (_, j) => {
                const f = -0.85 + (1.7 * j) / (low ? 4 : 8);
                return [
                    hc[0] - 0.005 + Math.cos(f) * Math.sin(t * Math.PI) * 0.103,
                    hc[1] + 0.005 + Math.cos(t * Math.PI) * 0.107,
                    Math.sin(f) * Math.sin(t * Math.PI) * 0.098
                ];
            })
        );
    }
    smooth(K, rows, { closed: false });
    K.paint([0.82, 0.83, 0.84, 1], 0.3, 0.5);
    K.box([-0.15 * bulk, waist + 0.2 * H, 0], [0.055, 0.14, 0.11]);
    K.paint(WHITE, 0.1, 0.6);
    K.box([-0.15 * bulk, waist + 0.32 * H, 0], [0.057, 0.03, 0.112]);
    if (!low) {
        K.paint([1, 0.3, 0.2, 1], 0, 0.4, 2);
        K.box([-0.2, waist + 0.36 * H, 0.07], [0.01, 0.012, 0.012]);
        K.paint([0.3, 1, 0.4, 1], 0, 0.4, 2);
        K.box([-0.2, waist + 0.36 * H, -0.07], [0.01, 0.012, 0.012]);
    }
}

export function colonistMesh(p, level = 0) {
    const K = new Kit({
        hull: WHITE,
        dark: [0.12, 0.12, 0.13, 1],
        steel: [0.5, 0.52, 0.55, 1],
        trim: [0.7, 0.7, 0.7, 1],
        accent: WHITE,
        glass: [0.2, 0.25, 0.3, 1],
        window: [1, 0.9, 0.7, 1],
        detail: level ? 0.4 : 1
    });
    const S = p.height / 1.1,
        H = 1.1,
        u = H / p.heads,
        hip = p.legs / S,
        low = level > 0,
        sides = low ? 5 : 9,
        suit = p.gear === 'tuta',
        mask = p.gear === 'maschera';
    const fabric = suit ? [0.86, 0.87, 0.88, 1] : mask ? [0.36, 0.38, 0.4, 1] : [0.42, 0.4, 0.34, 1],
        boot = [0.16, 0.15, 0.15, 1],
        bulk = suit ? 1.18 : 1;
    const chin = H - u,
        shoulder = H - 1.35 * u,
        waist = H - 3 * u,
        knee = hip * 0.52;
    // The figure being built, its level of detail, and its measures.
    const b = { K, H, hip, low, sides, bulk, fabric, boot, chin, shoulder, waist, knee };
    colonistLegs(b);
    torso(b);
    // Arms, slightly bent, and hands.
    for (const z of [1, -1]) {
        const s0 = [0, shoulder - 0.01, z * 0.165 * bulk],
            el = [-0.01, shoulder - (0.26 * H) / 1.1, z * 0.185 * bulk],
            wr = [0.04, waist - (0.2 * H) / 1.1, z * 0.175 * bulk];
        K.paint(fabric, 0.05, 0.8);
        sweep(K, [s0, el, wr], t => (0.042 - t * 0.012) * bulk, sides);
        K.paint(suit ? [0.3, 0.3, 0.32, 1] : p.skin, 0.1, 0.6);
        ellipsoid(K, add3(wr, [0.01, -0.045, 0]), [0.025, 0.045, 0.02], low ? 6 : 8, low ? 4 : 5);
    }
    // Head, hair, and the helmet or the respirator.
    const hc = [0.008, chin + u * 0.5, 0];
    K.paint(p.skin, 0.05, 0.65);
    ellipsoid(K, hc, [(0.06 * H) / 1.1, u * 0.5, (0.052 * H) / 1.1], low ? 8 : 14, low ? 6 : 10);
    K.paint(p.skin, 0.05, 0.65);
    sweep(
        K,
        [
            [0, shoulder + 0.02, 0],
            [0, chin + 0.02, 0]
        ],
        (0.028 * H) / 1.1,
        6,
        { capEnd: false }
    );
    if (suit) {
        helmet(b, hc);
    } else {
        K.paint(p.hair, 0.05, 0.8);
        ellipsoid(
            K,
            add3(hc, [-0.01, 0.018, 0]),
            [(0.064 * H) / 1.1, u * 0.44, (0.056 * H) / 1.1],
            low ? 8 : 12,
            low ? 4 : 6
        );
        if (mask) {
            K.paint([0.2, 0.21, 0.22, 1], 0.4, 0.5);
            ellipsoid(K, add3(hc, [0.045, -0.03, 0]), [0.03, 0.03, 0.035], 8, 5);
            K.paint(fabric, 0.05, 0.8);
            ellipsoid(
                K,
                add3(hc, [-0.012, 0.01, 0]),
                [(0.066 * H) / 1.1, u * 0.5, (0.058 * H) / 1.1],
                low ? 8 : 12,
                low ? 4 : 7
            );
            K.paint([0.5, 0.52, 0.55, 1], 0.5, 0.4);
            K.push([-0.13, waist + 0.2 * H, 0]);
            K.cyl(0.035, 0.035, -0.12, 0.12, 8, { caps: true });
            K.pop();
        }
    }
    if (p.figure === 'zaino') {
        K.paint([0.4, 0.42, 0.38, 1], 0.1, 0.7);
        K.box([-0.13 * bulk - (suit ? 0.07 : 0), waist + 0.16 * H, 0], [0.05, 0.1, 0.09]);
        K.paint([0.5, 0.52, 0.55, 1], 0.6, 0.4);
        sweep(
            K,
            [
                [0.05, waist - 0.17 * H, 0.2 * bulk],
                [0.07, waist + 0.1 * H, 0.22 * bulk],
                [0.09, waist + 0.25 * H, 0.22 * bulk]
            ],
            0.012,
            5
        );
    }
    // Built at the height of an adult and scaled: a child keeps a larger head for its size.
    const m = K.mesh();
    for (let i = 0; i < m.v.length; i += 16) for (let q = 0; q < 3; q++) m.v[i + q] *= S;
    return m;
}
const add3 = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];

/** Body of the natives of a village, from its random source `r` and the identity card of the planet. Under
 * low gravity they are taller and slimmer, under high gravity shorter with thicker legs. */
export function nativeSpec(r, card) {
    const g = card.gravity,
        tall = Math.pow(1 / g, 0.25);
    return {
        height: round((0.95 + r() * 0.45) * tall),
        neck: round(0.04 + r() * 0.2),
        arms: r() < 0.3 ? 4 : 2,
        crest: r() < 0.5,
        tail: round(r() < 0.4 ? 0.3 + r() * 0.3 : 0),
        ears: round(r() * 0.14),
        thick: round(0.04 + 0.02 * g),
        head: round(0.09 + r() * 0.05),
        cloth: [...[0, 1, 2].map(() => round(0.3 + r() * 0.6)), 1],
        eye: [...[0, 1, 2].map(() => round(r() * 0.3)), 1]
    };
}
/** Legs, long and jointed, with the foot. */
function legs(b) {
    const { S, hip, low, thick } = b;
    for (const z of [1, -1]) {
        const w = z * 0.075;
        S.tube(
            curve(
                [
                    [0, hip + 0.02, w],
                    [0.07, hip * 0.62, w * 1.05],
                    [-0.06, hip * 0.28, w * 1.1],
                    [0.03, 0.06, w * 1.1],
                    [0.11, 0.02, w * 1.1]
                ],
                S.n(2, 1)
            ),
            q => thick * (1.45 - q * 1.05),
            7,
            WHITE,
            { capStart: true }
        );
        if (!low)
            for (const dz of [-0.025, 0, 0.025])
                S.tube(
                    [
                        [0.09, 0.02, w * 1.1 + dz],
                        [0.15, 0.01, w * 1.1 + dz * 1.6]
                    ],
                    0.012,
                    3,
                    WHITE
                );
    }
}

/** Pelvis, waist, ribcage and shoulders along the spine. */
function trunk(b) {
    const { hip, H, chest, neckTop, S } = b;
    // Pelvis, waist, ribcage and shoulders, then the neck and a small head looking forward.
    const spine = curve(
        [
            [0, hip - 0.04, 0],
            [0.01, hip + 0.06, 0],
            [0.0, hip + H * 0.14, 0],
            [0.02, chest - 0.02, 0],
            [0.03, chest + 0.05, 0],
            [0.05, neckTop - 0.02, 0]
        ],
        S.n(2, 1)
    );
    const wy = profile([
            [0, 0.07],
            [0.18, 0.1],
            [0.42, 0.075],
            [0.72, 0.1],
            [0.84, 0.08],
            [1, 0.035]
        ]),
        wz = profile([
            [0, 0.11],
            [0.18, 0.13],
            [0.42, 0.09],
            [0.72, 0.14],
            [0.84, 0.1],
            [1, 0.035]
        ]);
    S.tube(spine, q => [wy(q), wz(q)], 9, WHITE, { capStart: true, capEnd: false, up: [1, 0, 0] });
}

/** Neck and head, with eyes, ears and crest. */
function head(b) {
    const { S, neckTop, hc, ph, low, p } = b;
    S.tube(
        curve(
            [
                [0.04, neckTop - 0.04, 0],
                [hc[0] - ph * 0.6, hc[1] - ph * 0.3, 0],
                [hc[0], hc[1], 0],
                [hc[0] + ph * 1.05, hc[1] - ph * 0.25, 0]
            ],
            S.n(2, 1)
        ),
        q => [
            ph * (0.5 + 0.55 * Math.sin(Math.PI * Math.min(1, q * 1.15))),
            ph * (0.45 + 0.45 * Math.sin(Math.PI * Math.min(1, q * 1.15)))
        ],
        9,
        WHITE,
        { capStart: true }
    );
    if (!low)
        for (const z of [1, -1])
            S.ellipsoid(
                [hc[0] + ph * 0.55, hc[1] + ph * 0.2, z * ph * 0.42],
                [ph * 0.22, ph * 0.18, ph * 0.14],
                7,
                5,
                p.eye
            );
    if (p.ears)
        for (const z of [1, -1])
            S.ribbon(
                curve(
                    [
                        [hc[0] - ph * 0.1, hc[1] + ph * 0.5, z * ph * 0.5],
                        [
                            hc[0] - ph * 0.4 - p.ears * 0.3,
                            hc[1] + ph * 0.7 + p.ears * 0.6,
                            z * (ph * 0.6 + p.ears * 0.5)
                        ]
                    ],
                    2
                ),
                q => ph * 0.25 * (1 - q * 0.8),
                [1, 0, 0],
                WHITE,
                { fold: 0.2 }
            );
    if (p.crest)
        S.ribbon(
            curve(
                [
                    [hc[0] - ph * 0.9, hc[1] + ph * 0.4, 0],
                    [hc[0] - ph * 0.2, hc[1] + ph * 1.2, 0],
                    [hc[0] + ph * 0.5, hc[1] + ph * 0.9, 0]
                ],
                2
            ),
            ph * 0.3,
            [0, 1, 0],
            p.cloth
        );
}

/** Arms, in one or two pairs, and the tail. */
function armsAndTail(b) {
    const { p, chest, H, S, hip } = b;
    // Arms: one or two pairs, long and thin, slightly bent forward.
    for (const [k, y] of (p.arms === 4 ? [chest, chest - H * 0.1] : [chest]).entries())
        for (const z of [1, -1]) {
            const sh = [0.02, y, z * 0.13];
            S.tube(
                curve(
                    [
                        sh,
                        [0.04, y - H * 0.16, z * 0.16],
                        [0.12, y - H * 0.29, z * 0.15],
                        [0.16, y - H * 0.35 - 0.02 * k, z * 0.14]
                    ],
                    S.n(2, 1)
                ),
                q => 0.032 - q * 0.016,
                6,
                WHITE,
                { capStart: true }
            );
        }
    if (p.tail)
        S.tube(
            curve(
                [
                    [-0.08, hip + 0.02, 0],
                    [-0.1 - p.tail * 0.5, hip - 0.05, 0],
                    [-0.1 - p.tail, hip - 0.2, 0]
                ],
                2
            ),
            q => 0.045 * (1 - q * 0.8),
            6,
            WHITE
        );
}

/** A wrap from the hips and a sash from the shoulder. */
function clothes(b) {
    const { hip, H, S, low, p, chest } = b;
    // Cloth: a wrap from the hips to mid thigh and a sash from the shoulder across the body.
    const wrap = [];
    for (const [y, k] of [
        [hip + 0.08, 1.05],
        [hip - 0.02, 1.12],
        [hip - H * 0.1, 1.25]
    ])
        wrap.push(
            Array.from({ length: S.n(14, 7) }, (_, j) => {
                const a = (j / S.n(14, 7)) * Math.PI * 2;
                return [
                    Math.cos(a) * 0.085 * k + 0.005,
                    y + (low ? 0 : 0.015 * Math.sin(a * 3)),
                    Math.sin(a) * 0.135 * k
                ];
            })
        );
    S.surface(wrap, p.cloth);
    if (!low)
        S.tube(
            curve(
                [
                    [0.1, chest + 0.03, 0.1],
                    [0.115, hip + H * 0.17, 0],
                    [0.07, hip + 0.05, -0.11],
                    [-0.06, hip + 0.08, -0.1],
                    [-0.09, hip + H * 0.2, 0.02],
                    [-0.05, chest + 0.04, 0.11],
                    [0.1, chest + 0.03, 0.1]
                ],
                2
            ),
            0.018,
            4,
            p.cloth,
            { capEnd: false }
        );
}

/** A native body (1.67.0): digitigrade legs that walk on the balls of the feet, a slender torso on a long
 * neck, a small head with large eyes, two or four long arms, a tail where the plan has one, and a wrap of
 * cloth round the hips with a sash across the body. The skin is white and takes the tint of each inhabitant. */
export function nativeMesh(p, level = 0) {
    const S = new Shape(level),
        low = level > 0,
        H = p.height,
        hip = H * 0.46,
        chest = hip + H * 0.3,
        neckTop = chest + H * 0.1 + p.neck,
        ph = p.head,
        thick = p.thick,
        hc = [0.06 + ph * 0.35, neckTop + ph * 0.75, 0];
    // The body being built, its level of detail, and its measures.
    const b = { p, S, low, H, hip, chest, neckTop, thick, ph, hc };
    legs(b);
    trunk(b);
    head(b);
    armsAndTail(b);
    clothes(b);
    // The body is built with a long neck and then scaled, so the top of the head is at the height of the plan.
    const m = S.mesh(),
        k = nativeScale(p);
    for (let i = 0; i < m.v.length; i += 12) for (let q = 0; q < 3; q++) m.v[i + q] *= k;
    return m;
}
/** Scale that brings the top of the head of a native body to its height. */
const nativeScale = p => p.height / (p.height * 0.86 + p.neck + p.head * 1.7);
/** Hip height of a native body: the legs below it swing while walking. */
export const nativeLegs = p => p.height * 0.46 * nativeScale(p);
