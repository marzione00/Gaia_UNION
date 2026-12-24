/** The twelve ship classes. A ship points its bow towards +z with y up; red light to port (+x), green to
 * starboard (−x). Hulls are lofted through seeded sections, and each class adds its own modules:
 * containers, tanks, claws, booms, rings, buoy racks, cranes. Choices are written down as the recipe. */
import { Kit, TAU, hash, section, mirror, assemble, WHITE, RED, GREEN } from './kit.js';
import {
    solarWing,
    radiator,
    mast,
    smallDish,
    tank,
    capsuleTank,
    hazardBand,
    coil,
    pipe,
    polyhedron,
    ornament,
    shade,
    windowRing
} from './parts.js';

const ENGINE = [0.6, 0.8, 1, 1],
    HOT = [1, 0.65, 0.35, 1],
    AMBER = [1, 0.7, 0.25, 1];
const around = (n, f, offset = 0) => {
    for (let s = 0; s < n; s++) f(offset + (s / n) * TAU, s);
};

/** Hull through sections from the bow (+z) to the stern, with the style's cross-section: octagonal in
 * mathematics, round in biology. `prof` lists [t, width, height, centre] with t from 0 (bow) to 1. */
function hull(k, d, L, prof, livery) {
    const st = k.style,
        n = st.facets ? 8 : st.smooth ? 20 : 16,
        e = st.facets ? 2 : st.smooth ? 2.1 : 2.6;
    const sec = prof.map(([t, w, h, cy = 0]) => section(L / 2 - t * L, Math.max(0.05, w), Math.max(0.05, h), cy, n, e));
    const accent = st.accent,
        dark = st.dark;
    const side = Math.round(n / 4),
        top = Math.round(n / 2);
    const paint = (m, s, q) => {
        const f = q / n;
        if (f > 0.88 || f < 0.12) return dark;
        if (livery === 'fascia' && (q === side || q === n - side - 1) && s > 0) return accent;
        if (livery === 'dorso' && (q === top || q === top - 1) && s > 0) return accent;
        if (livery === 'prua' && s === 1) return accent;
        if (livery === 'scacchi' && (s + q) % 4 === 0 && f > 0.2 && f < 0.8) return shade(st.hull, 0.72);
        return shade(st.hull, 0.9 + 0.16 * hash(s, q, L));
    };
    k.hull();
    k.loft(sec, { paint });
    return sec;
}
/** Half width of a hull section at height y (largest crossing of its outline). */
function widthAt(sec, y) {
    const P = sec.pts;
    let w = 0;
    for (let i = 0; i < P.length; i++) {
        const a = P[i],
            b = P[(i + 1) % P.length];
        if ((a[1] - y) * (b[1] - y) <= 0 && a[1] !== b[1])
            w = Math.max(w, a[0] + ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]));
    }
    return w;
}
/** Band wrapped on the hull at z: a short loft of the hull outline, slightly enlarged. `paint` colours
 * each quad by its index around the outline. */
function band(k, sec, z, len, paint) {
    const S = sec.reduce((m, s) => (Math.abs(s.z - z) < Math.abs(m.z - z) ? s : m)),
        grow = 1.03;
    k.loft(
        [
            { z: z + len / 2, pts: S.pts.map(([x, y]) => [x * grow, y * grow]) },
            { z: z - len / 2, pts: S.pts.map(([x, y]) => [x * grow, y * grow]) }
        ],
        { closeFront: false, closeBack: false, paint: (m, s, q) => paint(q) }
    );
}
/** Rows of lit windows on both sides of the hull, at height y between z0 and z1. */
function sideWindows(k, sec, y, z0, z1, n, w = 0.16, h = 0.08) {
    for (let s = 0; s < n; s++) {
        if (hash(s, y * 7, z0) < 0.15) continue;
        const z = z0 + ((z1 - z0) * (s + 0.5)) / n,
            S = sec.reduce((m, c) => (Math.abs(c.z - z) < Math.abs(m.z - z) ? c : m)),
            x = widthAt(S, y) + 0.015;
        for (const sx of [1, -1]) k.pane([sx * x, y, z], [sx, 0, 0], [0, 0, 1], w, h);
    }
}
/** Canopy over the hull, from z0 to z1 at height y. */
function canopy(k, z0, z1, w, y, h = 0.2) {
    const n = k.style.facets ? 8 : 12;
    k.glass(0.35);
    k.loft([
        section(z0, w * 0.55, h * 0.7, y - h * 0.1, n),
        section((z0 * 2 + z1) / 3, w, h, y, n),
        section((z0 + z1 * 2) / 3, w * 0.9, h * 0.9, y + h * 0.1, n),
        section(z1, w * 0.5, h * 0.5, y + h * 0.15, n)
    ]);
}
/** Engine nozzle at p pointing to −z, radius r, with its flame. */
function nozzle(k, p, r, len = r * 1.6, color = ENGINE) {
    const seg = k.style.facets ? 8 : 16;
    k.push(p, [-Math.PI / 2, 0, 0]);
    k.steel();
    k.cyl(r * 1.15, r * 0.9, len * 0.55, len, seg, { caps: false });
    k.paint([0.2, 0.2, 0.22, 1], 0.5, 0.7);
    k.cyl(r, r * 0.8, len * 0.55, len, seg, { caps: false, outward: false });
    k.dark();
    k.cyl(r * 0.9, r * 0.9, 0, len * 0.55, seg, { bands: 2 });
    k.glow(color, 3);
    k.cyl(r * 0.75, r * 0.75, len * 0.6, len * 0.62, seg);
    if (k.style.coils) coil(k, r * 1.2, len * 0.1, len * 0.45, 2, r * 0.1);
    k.pop();
    k.flame([p[0], p[1], p[2] - len * 1.1], color, r * 1.6);
}
/** Engine layout at the stern z: 1 centred, 2 side by side, 3 in a triangle, 4 in a square. */
function engines(k, n, z, spread, r, y = 0, color = ENGINE) {
    const at =
        n === 1
            ? [[0, 0]]
            : n === 2
              ? [
                    [-1, 0],
                    [1, 0]
                ]
              : n === 3
                ? [
                      [-1, 0.5],
                      [1, 0.5],
                      [0, -0.7]
                  ]
                : [
                      [-1, 0.6],
                      [1, 0.6],
                      [-1, -0.6],
                      [1, -0.6]
                  ];
    for (const [x, yy] of at) nozzle(k, [x * spread, y + yy * spread * 0.8, z], r, r * 1.6, color);
}
/** Flat wing on both sides at height y: planform from a list of [x, z] for the port side. */
function wingPair(k, plan, y, t = 0.05, tip = null) {
    for (const sx of [1, -1]) {
        const poly = sx > 0 ? plan : mirror(plan);
        k.hull();
        k.extrude(poly, y - t, y + t);
        if (tip) {
            k.accent(0.35);
            k.extrude(sx > 0 ? tip : mirror(tip), y - t - 0.01, y + t + 0.01);
        }
        const far = poly.reduce((m, p) => (Math.abs(p[0]) > Math.abs(m[0]) ? p : m));
        k.light([far[0], y, far[1]], sx > 0 ? RED : GREEN, 0.07, 0.9);
    }
}
const WINGS = {
    freccia: (W, L) => [
        [W * 0.9, L * 0.1],
        [W * 2.6, -L * 0.2],
        [W * 2.7, -L * 0.32],
        [W * 0.95, -L * 0.3]
    ],
    delta: (W, L) => [
        [W * 0.9, L * 0.2],
        [W * 2.4, -L * 0.33],
        [W * 0.95, -L * 0.36]
    ],
    dritta: (W, L) => [
        [W * 0.9, L * 0.02],
        [W * 2.5, -L * 0.02],
        [W * 2.5, -L * 0.15],
        [W * 0.9, -L * 0.17]
    ],
    gabbiano: (W, L) => [
        [W * 0.9, L * 0.08],
        [W * 1.8, -L * 0.05],
        [W * 2.6, -L * 0.25],
        [W * 2.4, -L * 0.3],
        [W * 0.95, -L * 0.25]
    ]
};
/** Vertical or canted fins at the stern. */
function fins(k, n, z, h, len, y, W) {
    const cant = n === 1 ? [0] : n === 2 ? [-0.4, 0.4] : [-0.7, 0, 0.7];
    for (const c of cant) {
        k.push([n === 1 ? 0 : Math.sign(c) * W * 0.6, y, z], [0, 0, -c]);
        k.hull();
        k.push([0, 0, 0], [0, 0, Math.PI / 2]);
        k.extrude(
            [
                [0, len * 0.4],
                [h, -len * 0.2],
                [h, -len * 0.55],
                [0, -len * 0.6]
            ],
            -0.035,
            0.035
        );
        k.pop();
        k.accent(0.3);
        k.box([0, h * 0.92, -len * 0.4], [0.04, h * 0.07, len * 0.14]);
        k.pop();
    }
}
/** Style detail on the hull: polyhedron, coils, hazard band and tank, or glass pods. */
function styleDetail(k, d, z, W, H, sec = null) {
    const st = k.style;
    if (st.facets) {
        k.push([0, H + 0.25, z]);
        ornament(k, Math.min(0.7, W * 0.6), d);
        k.pop();
    } else if (st.coils) {
        if (sec) {
            k.trim();
            band(k, sec, z, 0.3, () => st.trim);
            k.accent(1.4);
            band(k, sec, z, 0.1, () => st.accent);
            for (const sx of [1, -1]) {
                k.steel();
                k.beam([sx * W * 0.5, H * 0.7, z], [sx * W * 1.1, H + 1.1, z - 0.6], 0.025);
                k.light([sx * W * 1.1, H + 1.15, z - 0.6], st.accent, 0.05, 1.3);
            }
        } else {
            k.push([0, 0, z], [Math.PI / 2, 0, 0]);
            coil(k, Math.max(W, H) * 1.08, -0.3, 0.3, 2, 0.05);
            k.pop();
        }
    } else if (st.pipes) {
        if (sec) {
            k.paint(st.trim, 0.3, 0.5);
            band(k, sec, z, 0.35, q => (q % 2 ? st.trim : [0.08, 0.08, 0.08, 1]));
        } else {
            k.push([0, 0, z], [Math.PI / 2, 0, 0]);
            hazardBand(k, Math.max(W, H) * 1.02, -0.15, 0.15, 16);
            k.pop();
        }
    } else if (st.smooth) {
        for (const sx of [1, -1]) {
            k.glass(0.4);
            k.sphere([sx * W * 1.05, 0, z], Math.min(W, H) * 0.45, 14, 10);
        }
    }
}

/** Shuttle: short hull, canopy, wings, one or two engines in the tail or in nacelles, fins. */
function navetta(d, st) {
    const k = new Kit(st),
        L = d.range(4.4, 6),
        W = d.range(0.75, 1),
        H = W * d.range(0.6, 0.75),
        wing = d.cycle('ali', ['freccia', 'delta', 'dritta', 'gabbiano']),
        eng = d.choose('motori', ['coda', 'gondole']),
        nEng = d.count('ugelli', 1, 2),
        nFin = d.count('derive', 1, 3),
        liv = d.choose('livrea', ['fascia', 'dorso', 'prua']);
    const sec = hull(
        k,
        d,
        L,
        [
            [0, 0.12, 0.1],
            [0.08, W * 0.5, H * 0.55],
            [0.25, W * 0.85, H * 0.9],
            [0.5, W, H],
            [0.75, W * 0.95, H * 0.95],
            [0.92, W * 0.8, H * 0.8],
            [1, W * 0.62, H * 0.6]
        ],
        liv
    );
    canopy(k, L * 0.42, L * 0.1, W * 0.55, H * 0.55, H * 0.32);
    wingPair(k, WINGS[wing](W, L), -H * 0.35, 0.05, null);
    if (eng === 'coda') engines(k, nEng, -L / 2, W * 0.45, W * (nEng === 1 ? 0.45 : 0.32));
    else
        for (const sx of [1, -1]) {
            k.push([sx * W * 1.7, -H * 0.35, -L * 0.12], [Math.PI / 2, 0, 0]);
            k.dark();
            k.capsule(W * 0.28, -L * 0.25, L * 0.2, 12);
            k.pop();
            nozzle(k, [sx * W * 1.7, -H * 0.35, -L * 0.37], W * 0.25);
        }
    fins(k, nFin, -L * 0.38, H * 1.1, L * 0.3, H * 0.7, W);
    styleDetail(k, d, -L * 0.1, W, H, sec);
    k.light([0, H + 0.05, -L * 0.05], WHITE, 0.07, 1.1);
    k.light([0, -H, L * 0.2], WHITE, 0.06, 1.6);
    return assemble([[k]]);
}

/** Courier: long narrow hull with a needle bow, a large main engine and boosters, canards. */
function corriere(d, st) {
    const k = new Kit(st),
        L = d.range(6.5, 8.5),
        W = d.range(0.55, 0.75),
        H = W * d.range(0.75, 0.95),
        boosters = d.cycle('propulsori', [0, 2, 3, 4]),
        canards = d.flag('alette di prua', 0.5),
        fin = d.choose('derive', ['dorsale', 'ventrale', 'doppia']),
        liv = d.choose('livrea', ['fascia', 'dorso', 'scacchi']);
    const sec = hull(
        k,
        d,
        L,
        [
            [0, 0.05, 0.05],
            [0.12, W * 0.35, H * 0.35],
            [0.3, W * 0.75, H * 0.75],
            [0.55, W, H],
            [0.8, W * 1.05, H * 1.05],
            [1, W * 0.9, H * 0.9]
        ],
        liv
    );
    canopy(k, L * 0.25, L * 0.05, W * 0.5, H * 0.55, H * 0.3);
    nozzle(k, [0, 0, -L / 2], W * 0.8, W * 1.6, st.coils ? ENGINE : HOT);
    around(
        boosters,
        a => {
            const p = [Math.cos(a) * W * 1.25, Math.sin(a) * W * 1.25, -L * 0.32];
            k.push(p, [Math.PI / 2, 0, 0]);
            k.dark();
            k.capsule(W * 0.22, -L * 0.12, L * 0.12, 10);
            k.pop();
            nozzle(k, [p[0], p[1], -L * 0.44], W * 0.2);
            k.steel();
            k.beam([p[0] * 0.5, p[1] * 0.5, -L * 0.32], p, 0.04);
        },
        Math.PI / 2
    );
    if (canards)
        wingPair(
            k,
            [
                [W * 0.7, L * 0.22],
                [W * 1.6, L * 0.14],
                [W * 1.6, L * 0.1],
                [W * 0.7, L * 0.1]
            ],
            0,
            0.03
        );
    wingPair(
        k,
        [
            [W * 0.9, -L * 0.18],
            [W * 1.9, -L * 0.4],
            [W * 1.9, -L * 0.45],
            [W * 0.9, -L * 0.42]
        ],
        0,
        0.03
    );
    if (fin !== 'ventrale') fins(k, 1, -L * 0.3, H * 1.4, L * 0.3, H * 0.8, W);
    if (fin !== 'dorsale') {
        k.push([0, -H * 0.8, -L * 0.3], [0, 0, Math.PI]);
        fins(k, 1, 0, H * 1.0, L * 0.25, 0, W);
        k.pop();
    }
    styleDetail(k, d, L * 0.05, W, H, sec);
    k.light([0, H + 0.05, 0], WHITE, 0.06, 1.4);
    return assemble([[k]]);
}

/** Bridge module at the bow: short lofted block with a window band. */
function bridge(k, d, z, W, H, liv, raised = false) {
    if (raised) {
        k.steel();
        k.box([0, H * 0.9, z - 0.4], [W * 0.3, H * 0.9, 0.5], 0.4);
    }
    k.push([0, raised ? H * 1.6 : 0, z]);
    const sec = hull(
        k,
        d,
        3.2,
        [
            [0, W * 0.3, H * 0.3],
            [0.15, W * 0.75, H * 0.65],
            [0.4, W, H * 0.9],
            [0.8, W, H],
            [1, W * 0.8, H * 0.8]
        ],
        liv
    );
    k.paint(k.style.glass, 0.9, 0.08, 0.3);
    k.loft([
        section(1.3, W * 0.55, H * 0.18, H * 0.55, 12),
        section(0.8, W * 0.8, H * 0.25, H * 0.7, 12),
        section(0.2, W * 0.7, H * 0.2, H * 0.82, 12)
    ]);
    sideWindows(k, sec, H * 0.1, 0.9, -1.4, 7);
    sideWindows(k, sec, -H * 0.25, 0.9, -1.4, 7);
    k.push([0, H, -0.6]);
    mast(k, 0.9, 1, 1.3);
    k.pop();
    k.pop();
}

/** Freighter: bridge, spine and rows of containers, engine block. */
function cargo(d, st) {
    const k = new Kit(st),
        raised = d.choose('ponte', ['basso', 'alto']) === 'alto',
        rows = d.count('file', 3, 6),
        grid = d.cycle('container per fila', [2, 4, 6]),
        nEng = d.count('ugelli', 2, 4),
        liv = d.choose('livrea', ['fascia', 'prua', 'dorso']),
        stack = d.flag('container alti', 0.4);
    const cw = 0.75,
        ch = stack ? 1.05 : 0.75,
        cz = 0.95,
        pitch = 2.1,
        Lc = rows * pitch,
        z0 = Lc / 2;
    bridge(k, d, z0 + 1.6, 1.3, 0.9, liv, raised);
    k.steel();
    k.truss([0, 0, z0 + 0.2], [0, 0, -z0 - 0.4], 0.35, 1.1, 0.05);
    const COL = [
        [0.75, 0.38, 0.16, 1],
        [0.16, 0.45, 0.52, 1],
        [0.62, 0.62, 0.58, 1],
        st.accent,
        [0.45, 0.24, 0.16, 1],
        [0.26, 0.32, 0.4, 1],
        [0.6, 0.52, 0.2, 1]
    ];
    const cells =
        grid === 2
            ? [
                  [-1, 0],
                  [1, 0]
              ]
            : grid === 4
              ? [
                    [-1, 1],
                    [1, 1],
                    [-1, -1],
                    [1, -1]
                ]
              : [
                    [-1, 1],
                    [1, 1],
                    [-1, -1],
                    [1, -1],
                    [0, 1.95],
                    [0, -1.95]
                ];
    for (let s = 0; s < rows; s++)
        for (const [x, y] of cells) {
            if (hash(s, x + 3, y + rows) < 0.08) continue;
            const z = z0 - pitch / 2 - s * pitch,
                c = COL[Math.floor(hash(s, x, y + grid) * COL.length)],
                px = x * (cw + 0.1),
                py = y * (ch + 0.1) * (grid === 2 ? 0 : 1);
            k.paint(c, 0.35, 0.55);
            k.box([px, py, z], [cw, ch, cz], 0.95);
            k.dark();
            for (const dz of [-cz - 0.02, cz + 0.02]) k.box([px, py, z + dz], [cw * 0.96, ch * 0.96, 0.02]);
            k.trim();
            k.box([px + Math.sign(x || 1) * (cw + 0.01), py, z], [0.01, 0.12, cz * 0.9]);
        }
    k.hull();
    k.box([0, 0, -z0 - 1.2], [1.6, 1.3, 0.95], 0.55);
    k.accent(0.4);
    k.box([0, 1.32, -z0 - 1.2], [1.35, 0.03, 0.55]);
    engines(k, nEng, -z0 - 2.15, 0.8, 0.45, 0, HOT);
    for (const sx of [1, -1]) {
        k.steel();
        k.box([sx * 2.0, 0, -z0 - 1.0], [0.45, 0.05, 1.2], 0.45);
        k.light([sx * 2.45, 0, -z0 - 1.0], sx > 0 ? RED : GREEN, 0.1, 0.8);
    }
    styleDetail(k, d, -z0 - 1.2, 1.6, 1.3);
    return assemble([[k]]);
}

/** Tanker: bridge, spine with spherical or cylindrical tanks, engine block. */
function cisterna(d, st) {
    const k = new Kit(st),
        raised = d.choose('ponte', ['basso', 'alto']) === 'alto',
        shape = d.cycle('serbatoi', ['sfere', 'cilindri', 'coppie']),
        n = d.count('serbatoi', 2, 5),
        nEng = d.count('ugelli', 2, 3),
        liv = d.choose('livrea', ['fascia', 'prua', 'dorso']),
        r = d.range(1.0, 1.35);
    const pitch = shape === 'cilindri' ? r * 2.6 : r * 2.2,
        Lt = n * pitch,
        z0 = Lt / 2;
    bridge(k, d, z0 + 1.6, 1.2, 0.85, liv, raised);
    k.push([0, 0, 0], [Math.PI / 2, 0, 0]);
    k.steel();
    k.cyl(0.35, 0.35, -z0 - 0.6, z0 + 0.2, 12, { bands: n * 2 });
    k.pop();
    for (let s = 0; s < n; s++) {
        const z = z0 - pitch / 2 - s * pitch,
            tint = s % 2 ? null : shade(st.trim, 0.9);
        if (shape === 'sfere') tank(k, [0, 0, z], r, tint);
        else if (shape === 'coppie') {
            for (const sx of [1, -1]) tank(k, [sx * r * 0.95, 0, z], r * 0.8, tint);
        } else {
            k.push([0, 0, z], [Math.PI / 2, 0, 0]);
            capsuleTank(k, r * 0.85, -pitch * 0.5 + r * 0.85, pitch * 0.5 - r * 0.85, tint);
            k.pop();
        }
        if (st.pipes || st.civil)
            pipe(
                k,
                [
                    [0, r * 0.9, z + pitch * 0.3],
                    [0, r * 1.1, z],
                    [0, r * 0.9, z - pitch * 0.3]
                ],
                0.06
            );
    }
    k.hull();
    k.box([0, 0, -z0 - 1.0], [1.3, 1.1, 0.8], 0.5);
    k.accent(0.4);
    k.box([0, 1.12, -z0 - 1.0], [1.1, 0.03, 0.4]);
    engines(k, nEng, -z0 - 1.8, 0.7, 0.45, 0, HOT);
    for (const sx of [1, -1]) k.light([sx * 1.35, 0, -z0 - 1.0], sx > 0 ? RED : GREEN, 0.1, 0.8);
    styleDetail(k, d, z0 + 0.2, 1.2, 0.85);
    return assemble([[k]]);
}

/** Mining tug: stubby wide hull, claws at the bow, an ore bin behind the cockpit, large engines, floodlights. */
function rimorchiatore(d, st) {
    const k = new Kit(st),
        L = d.range(4, 5),
        W = d.range(1.2, 1.5),
        H = W * d.range(0.65, 0.8),
        claws = d.count('pinze', 2, 3),
        bin = d.cycle('cassone', ['aperto', 'chiuso', 'nessuno']),
        nEng = d.count('ugelli', 2, 4),
        liv = d.choose('livrea', ['fascia', 'prua', 'scacchi']);
    const sec = hull(
        k,
        d,
        L,
        [
            [0, W * 0.7, H * 0.6],
            [0.15, W * 0.95, H * 0.9],
            [0.5, W, H],
            [0.85, W * 0.95, H * 0.95],
            [1, W * 0.8, H * 0.8]
        ],
        liv
    );
    canopy(k, L * 0.45, L * 0.2, W * 0.45, H * 0.7, H * 0.3);
    k.paint(st.trim, 0.5, 0.5);
    k.box([0, -H * 0.3, L / 2 + 0.1], [W * 0.8, H * 0.35, 0.12], 0.3);
    const at =
        claws === 2
            ? [
                  [-1, 0],
                  [1, 0]
              ]
            : [
                  [-1, 0.4],
                  [1, 0.4],
                  [0, -0.8]
              ];
    for (const [x, y] of at) {
        const base = [x * W * 0.6, y * H * 0.7, L / 2],
            elbow = [x * W * 0.95, y * H, L / 2 + 1.1],
            tip = [x * W * 0.45, y * H * 0.5, L / 2 + 2.0];
        k.steel();
        k.beam(base, elbow, 0.1);
        k.trim();
        k.beam(elbow, tip, 0.08);
        k.dark();
        k.sphere(elbow, 0.16, 8, 6);
        k.trim();
        k.beam(tip, [tip[0] - x * 0.3, tip[1] + 0.25, tip[2] - 0.3], 0.05);
        k.beam(tip, [tip[0] - x * 0.3, tip[1] - 0.25, tip[2] - 0.3], 0.05);
    }
    if (bin !== 'nessuno') {
        k.paint(shade(st.trim, 0.8), 0.5, 0.6);
        k.box([0, H + 0.55, -L * 0.15], [W * 0.85, 0.55, L * 0.28], 0.5);
        if (bin === 'aperto') {
            k.paint([0.25, 0.22, 0.2, 1], 0.05, 0.95);
            k.box([0, H + 1.0, -L * 0.15], [W * 0.75, 0.15, L * 0.24]);
        }
    }
    engines(k, nEng, -L / 2, W * 0.55, W * 0.3, 0, HOT);
    for (const sx of [1, -1]) {
        k.light([sx * W * 0.9, H * 0.6, L / 2], WHITE, 0.18, 0);
        k.light([sx * W * 1.02, 0, 0], sx > 0 ? RED : GREEN, 0.09, 0.8);
    }
    k.light([0, H + 1.2, 0], AMBER, 0.1, 2);
    styleDetail(k, d, -L * 0.35, W, H, sec);
    return assemble([[k]]);
}

/** Science ship: medium hull, radial sensor booms with pods, a dish, an optional instrument ring. */
function scientifica(d, st) {
    const k = new Kit(st),
        ring = new Kit(st),
        kits = [[k]],
        L = d.range(6, 7.5),
        W = d.range(0.8, 1.0),
        H = W * 0.75,
        booms = d.count('bracci', 2, 4),
        dish = d.cycle('antenna', ['grande', 'piccola', 'doppia']),
        withRing = d.flag('anello strumenti', 0.5),
        nEng = d.count('ugelli', 1, 3),
        liv = d.choose('livrea', ['fascia', 'dorso']);
    const sec = hull(
        k,
        d,
        L,
        [
            [0, 0.1, 0.08],
            [0.1, W * 0.6, H * 0.55],
            [0.3, W * 0.9, H * 0.9],
            [0.6, W, H],
            [0.85, W * 1.1, H * 1.05],
            [1, W * 0.9, H * 0.9]
        ],
        liv
    );
    canopy(k, L * 0.38, L * 0.12, W * 0.5, H * 0.6, H * 0.28);
    around(
        booms,
        (a, s) => {
            const dir = [Math.cos(a), Math.sin(a)],
                len = d.range(2.2, 3.2),
                end = [dir[0] * (W + len), dir[1] * (H + len * 0.6), -L * 0.05];
            k.steel();
            k.beam([dir[0] * W * 0.8, dir[1] * H * 0.8, -L * 0.05], end, 0.05);
            k.push(end, [Math.PI / 2, 0, 0]);
            k.hull();
            k.capsule(0.22, -0.5, 0.5, 10);
            k.trim();
            k.cyl(0.24, 0.24, -0.15, 0.15, 10, { caps: false });
            k.pop();
            k.light([end[0], end[1] + 0.3, end[2]], s % 2 ? RED : GREEN, 0.07, 0.9 + s * 0.2);
        },
        Math.PI / 4
    );
    const dishes =
            dish === 'doppia'
                ? [
                      [-0.6, L * 0.2],
                      [0.6, L * 0.2]
                  ]
                : [[0, L * 0.15]],
        R = dish === 'grande' ? 1.4 : 0.8;
    for (const [x, z] of dishes) {
        k.push([x, H, z], [-0.6, 0, 0]);
        smallDish(k, R, R * 0.3);
        k.pop();
    }
    if (withRing) {
        ring.push([0, 0, -L * 0.25], [Math.PI / 2, 0, 0]);
        ring.hull();
        ring.torus(W + 1.2, 0.22, 40, 8);
        ring.accent(0.5);
        ring.torus(W + 1.2, 0.24, 40, 3);
        around(3, a => {
            ring.push([0, 0, 0], [0, a, 0]);
            ring.steel();
            ring.push([0, 0, 0], [0, 0, -Math.PI / 2]);
            ring.cyl(0.06, 0.06, W * 0.9, W + 1, 6, { caps: false });
            ring.pop();
            ring.pop();
        });
        ring.pop();
        kits.push([ring, [0, 0, 0.25]]);
    }
    engines(k, nEng, -L / 2, W * 0.45, W * 0.3);
    k.push([0, H, -L * 0.3]);
    mast(k, 1.1, 2, 1.2);
    k.pop();
    styleDetail(k, d, -L * 0.38, W, H, sec);
    return assemble(kits);
}

/** Exploration ship: slender hull, instrument wings with pods, a sensor dish, an optional slow ring. */
function esploratrice(d, st) {
    const k = new Kit(st),
        ring = new Kit(st),
        kits = [[k]],
        L = d.range(8.5, 10.5),
        W = d.range(0.75, 0.95),
        H = W * 0.72,
        bow = d.choose('prua', ['ago', 'tozza']),
        pods = d.count('moduli', 0, 2),
        wing = d.cycle('ali', ['freccia', 'dritta', 'nessuna']),
        withRing = d.flag('anello', 0.6),
        nEng = d.count('ugelli', 2, 4),
        liv = d.choose('livrea', ['fascia', 'dorso', 'prua']);
    const sec = hull(
        k,
        d,
        L,
        bow === 'ago'
            ? [
                  [0, 0.1, 0.08],
                  [0.06, W * 0.5, H * 0.45],
                  [0.18, W * 0.85, H * 0.85],
                  [0.45, W * 0.9, H * 0.9],
                  [0.72, W * 0.85, H * 0.85],
                  [0.88, W * 1.2, H * 1.2],
                  [1, W * 1.05, H * 1.05]
              ]
            : [
                  [0, W * 0.55, H * 0.5],
                  [0.05, W * 0.9, H * 0.85],
                  [0.2, W * 1.05, H * 1.0],
                  [0.45, W * 0.8, H * 0.8],
                  [0.72, W * 0.85, H * 0.85],
                  [0.88, W * 1.2, H * 1.2],
                  [1, W * 1.05, H * 1.05]
              ],
        liv
    );
    for (let p = 0; p < pods; p++) {
        const z = -L * (0.02 + p * 0.16);
        for (const sx of [1, -1]) {
            k.push([sx * (W + 0.35), -H * 0.2, z], [Math.PI / 2, 0, 0]);
            k.hull();
            k.capsule(0.32, -0.6, 0.6, 12, 2);
            k.trim();
            k.cyl(0.34, 0.34, -0.1, 0.1, 12, { caps: false });
            k.pop();
            k.steel();
            k.beam([sx * W * 0.8, -H * 0.2, z], [sx * (W + 0.1), -H * 0.2, z], 0.08);
        }
    }
    canopy(k, L * 0.43, L * 0.28, W * 0.5, H * 0.55, H * 0.26);
    sideWindows(k, sec, H * 0.15, L * 0.25, -L * 0.1, 9, 0.14, 0.07);
    k.push([0, -H * 0.9, L * 0.3], [Math.PI * 0.72, 0, 0]);
    k.steel();
    k.cyl(0.1, 0.1, 0, 0.45, 8);
    k.push([0, 0.5, 0]);
    k.paint([0.9, 0.9, 0.92, 1], 0.3, 0.35);
    k.dish(0.85, 0.28, 24, 5);
    k.pop();
    k.pop();
    if (wing !== 'nessuna') {
        const plan =
            wing === 'freccia'
                ? [
                      [W * 0.9, -L * 0.1],
                      [W * 4.2, -L * 0.22],
                      [W * 4.4, -L * 0.28],
                      [W * 0.95, -L * 0.3]
                  ]
                : [
                      [W * 0.9, -L * 0.12],
                      [W * 4.3, -L * 0.12],
                      [W * 4.3, -L * 0.22],
                      [W * 0.9, -L * 0.22]
                  ];
        wingPair(k, plan, 0, 0.05);
        for (const sx of [1, -1]) {
            const far = sx * W * 4.45,
                z = -L * (wing === 'freccia' ? 0.25 : 0.17);
            k.push([far, 0, z], [Math.PI / 2, 0, 0]);
            k.hull();
            k.cyl(0.26, 0.26, -1.1, 1.1, 14, { bands: 3 });
            k.paint(st.trim, 0.9, 0.35);
            k.cyl(0.28, 0.28, -0.35, 0.35, 14, { caps: false });
            k.accent(1.4);
            k.cyl(0.2, 0.2, 1.1, 1.14, 14);
            k.pop();
        }
    }
    if (withRing) {
        ring.push([0, 0, -L * 0.22], [Math.PI / 2, 0, 0]);
        ring.hull();
        ring.torus(W + 1.1, 0.26, 48, 10);
        ring.accent(0.5);
        ring.torus(W + 1.1, 0.28, 48, 3);
        around(3, a => {
            ring.push([0, 0, 0], [0, a, 0]);
            ring.steel();
            ring.push([0, 0, 0], [0, 0, -Math.PI / 2]);
            ring.cyl(0.06, 0.06, W * 0.8, W + 0.9, 6, { caps: false });
            ring.pop();
            ring.pop();
        });
        ring.pop();
        kits.push([ring, [0, 0, 0.25]]);
    }
    engines(k, nEng, -L / 2, W * 0.5, W * 0.32);
    k.push([0, H, 0]);
    mast(k, 1.2, 1, 1.2);
    k.pop();
    styleDetail(k, d, L * 0.1, W, H, sec);
    return assemble(kits);
}

/** Passenger liner: long smooth hull with rows of windows, an observation dome, an optional spin ring. */
function passeggeri(d, st) {
    const k = new Kit(st),
        ring = new Kit(st),
        kits = [[k]],
        L = d.range(9, 11.5),
        W = d.range(1.1, 1.4),
        H = W * d.range(0.8, 0.95),
        nFin = d.count('derive', 0, 2),
        decks = d.count('ponti', 3, 5),
        dome = d.cycle('cupola', ['prua', 'dorso', 'nessuna']),
        withRing = d.flag('anello', 0.4),
        nEng = d.count('ugelli', 2, 4),
        liv = d.choose('livrea', ['fascia', 'dorso']);
    const sec = hull(
        k,
        d,
        L,
        [
            [0, W * 0.2, H * 0.2],
            [0.08, W * 0.7, H * 0.7],
            [0.22, W * 0.95, H * 0.95],
            [0.5, W, H],
            [0.78, W * 0.98, H * 0.98],
            [0.93, W * 0.85, H * 0.85],
            [1, W * 0.7, H * 0.7]
        ],
        liv
    );
    for (let r = 0; r < decks; r++)
        sideWindows(
            k,
            sec,
            H * (-0.5 + (0.9 * (r + 0.5)) / decks),
            L * 0.36,
            -L * 0.36,
            Math.round(L * 2.2),
            0.2,
            0.09
        );
    if (dome === 'prua') {
        k.glass(0.6);
        k.sphere([0, H * 0.3, L * 0.3], W * 0.6, 18, 8, 0, Math.PI / 2);
    } else if (dome === 'dorso') {
        k.glass(0.6);
        k.push([0, H * 0.85, 0], [Math.PI / 2, 0, 0]);
        k.capsule(W * 0.4, -L * 0.15, L * 0.15, 14);
        k.pop();
    }
    canopy(k, L * 0.48, L * 0.38, W * 0.45, H * 0.6, H * 0.25);
    if (withRing) {
        ring.push([0, 0, -L * 0.2], [Math.PI / 2, 0, 0]);
        ring.hull();
        ring.torus(W + 1.6, 0.35, 56, 10);
        windowRing(ring, W + 1.95, 0, 40, 0.2, 0.1);
        around(4, a => {
            ring.push([0, 0, 0], [0, a, 0]);
            ring.steel();
            ring.push([0, 0, 0], [0, 0, -Math.PI / 2]);
            ring.cyl(0.09, 0.09, W * 0.9, W + 1.3, 6, { caps: false });
            ring.pop();
            ring.pop();
        });
        ring.pop();
        kits.push([ring, [0, 0, 0.2]]);
    }
    engines(k, nEng, -L / 2, W * 0.5, W * 0.3);
    if (nFin) fins(k, nFin, -L * 0.4, H * 0.9, L * 0.2, H * 0.6, W);
    for (const sx of [1, -1]) k.light([sx * W * 1.02, 0, L * 0.2], sx > 0 ? RED : GREEN, 0.09, 0.8);
    k.light([0, H + 0.05, -L * 0.3], WHITE, 0.08, 1.2);
    styleDetail(k, d, -L * 0.4, W, H, sec);
    return assemble(kits);
}

/** Buoy layer: hull with a cradle of navigation buoys and a crane arm at the stern. */
function posaboe(d, st) {
    const k = new Kit(st),
        L = d.range(5.5, 7),
        W = d.range(0.9, 1.1),
        H = W * 0.7,
        buoys = d.count('boe', 4, 8),
        rows = d.count('file di boe', 1, 2),
        kind = d.cycle('boa', ['ottaedro', 'cilindro', 'icosaedro']),
        nEng = d.count('ugelli', 1, 2),
        liv = d.choose('livrea', ['fascia', 'prua', 'scacchi']);
    const sec = hull(
        k,
        d,
        L,
        [
            [0, W * 0.4, H * 0.4],
            [0.12, W * 0.85, H * 0.85],
            [0.35, W, H],
            [0.7, W, H],
            [1, W * 0.85, H * 0.85]
        ],
        liv
    );
    canopy(k, L * 0.45, L * 0.3, W * 0.5, H * 0.6, H * 0.28);
    const per = Math.ceil(buoys / rows);
    for (let r = 0; r < rows; r++)
        for (let b = 0; b < per && r * per + b < buoys; b++) {
            const x = rows === 2 ? (r ? -0.55 : 0.55) : 0,
                z = L * 0.2 - b * 0.9,
                p = [x, H + 0.55, z];
            k.steel();
            k.beam([x, H, z], [x, H + 0.3, z], 0.04);
            if (kind === 'cilindro') {
                k.paint(st.accent, 0.4, 0.5, 0.3);
                k.push(p);
                k.cyl(0.28, 0.28, -0.3, 0.3, 10);
                k.pop();
            } else {
                k.paint(st.accent, 0.4, 0.5, 0.3);
                polyhedron(k, kind, p, 0.36);
            }
            k.light([x, H + 1.0, z], AMBER, 0.05, 1 + b * 0.17);
        }
    k.steel();
    k.box([0, H + 0.1, L * 0.2 - per * 0.45 + 0.45], [rows === 2 ? 1.0 : 0.5, 0.05, per * 0.45 + 0.2], 0.4);
    k.push([0, H, -L * 0.3]);
    k.trim();
    k.cyl(0.18, 0.22, 0, 0.6, 10);
    k.push([0, 0.6, 0], [-0.5, 0, 0]);
    k.beam([0, 0, 0], [0, 2.4, 0], 0.07);
    k.beam([0, 2.4, 0], [0, 1.6, 0.2], 0.02);
    k.pop();
    k.pop();
    engines(k, nEng, -L / 2, W * 0.45, W * 0.32);
    for (const sx of [1, -1]) k.light([sx * W * 1.02, 0, 0], sx > 0 ? RED : GREEN, 0.08, 0.8);
    styleDetail(k, d, -L * 0.1, W, H, sec);
    return assemble([[k]]);
}

/** Rescue ship: hull with high-visibility bands, floodlights, a docking collar, a care module, beacons. */
function soccorso(d, st) {
    const k = new Kit(st),
        L = d.range(5.5, 7),
        W = d.range(0.95, 1.15),
        H = W * 0.78,
        lamps = d.count('fari', 2, 4),
        collar = d.cycle('attracco', ['prua', 'fianco', 'ventre']),
        module = d.choose('modulo', ['cilindro', 'blocco']),
        nEng = d.count('ugelli', 2, 3);
    const sec = hull(
        k,
        d,
        L,
        [
            [0, W * 0.35, H * 0.35],
            [0.1, W * 0.8, H * 0.8],
            [0.3, W, H],
            [0.7, W, H],
            [1, W * 0.8, H * 0.8]
        ],
        'fascia'
    );
    canopy(k, L * 0.44, L * 0.26, W * 0.5, H * 0.6, H * 0.28);
    for (const z of [L * 0.15, -L * 0.15]) {
        k.paint([0.9, 0.9, 0.88, 1], 0.3, 0.5);
        band(k, sec, z, 0.36, () => [0.9, 0.9, 0.88, 1]);
        k.accent(0.6);
        band(k, sec, z, 0.12, () => k.style.accent);
    }
    if (module === 'cilindro') {
        k.push([0, H + 0.55, -L * 0.1], [Math.PI / 2, 0, 0]);
        k.paint([0.9, 0.9, 0.88, 1], 0.3, 0.5);
        k.capsule(0.5, -L * 0.18, L * 0.18, 14);
        k.pop();
    } else {
        k.paint([0.9, 0.9, 0.88, 1], 0.3, 0.5);
        k.box([0, H + 0.5, -L * 0.1], [W * 0.7, 0.45, L * 0.2], 0.4);
    }
    k.pane([W * 0.71, H + 0.5, -L * 0.1], [1, 0, 0], [0, 0, 1], L * 0.3, 0.12);
    k.pane([-W * 0.71, H + 0.5, -L * 0.1], [-1, 0, 0], [0, 0, 1], L * 0.3, 0.12);
    const cAt =
        collar === 'prua'
            ? [
                  [0, 0, L / 2 + 0.1],
                  [0, 0, 0]
              ]
            : collar === 'fianco'
              ? [
                    [W + 0.05, 0, 0],
                    [0, 0, -Math.PI / 2]
                ]
              : [
                    [0, -H - 0.05, 0],
                    [Math.PI, 0, 0]
                ];
    k.push(cAt[0], collar === 'prua' ? [Math.PI / 2, 0, 0] : cAt[1]);
    k.steel();
    k.cyl(0.45, 0.45, 0, 0.4, 16);
    k.trim();
    k.cyl(0.55, 0.55, 0.4, 0.5, 16);
    k.glow(st.window, 1.6);
    k.cyl(0.35, 0.35, 0.5, 0.52, 16);
    k.pop();
    around(
        lamps,
        (a, s) => {
            const p = [Math.cos(a) * W * 0.9, Math.sin(a) * H * 0.9, L * 0.38];
            k.dark();
            k.box(p, [0.12, 0.12, 0.12]);
            k.light([p[0], p[1], p[2] + 0.15], WHITE, 0.2, 0);
        },
        Math.PI / 4
    );
    k.light([0.3, H + 1.0, -L * 0.1], AMBER, 0.1, 2.2);
    k.light([-0.3, H + 1.0, -L * 0.1], st.accent, 0.1, -1.1);
    engines(k, nEng, -L / 2, W * 0.45, W * 0.3);
    for (const sx of [1, -1]) k.light([sx * W * 1.02, 0, -L * 0.3], sx > 0 ? RED : GREEN, 0.08, 0.8);
    styleDetail(k, d, -L * 0.32, W, H, sec);
    return assemble([[k]]);
}

/** Probe ship: uncrewed bus with a dish, power booms, a magnetometer boom and small thrusters. */
function sonda(d, st) {
    const k = new Kit(st),
        bus = d.cycle('corpo', ['prisma', 'cubo', 'poliedro']),
        power = d.choose('energia', ['pannelli', 'generatori']),
        nPow = d.count('bracci di energia', 1, 3),
        dishR = { grande: 1.7, media: 1.25, piccola: 0.85 }[d.choose('antenna', ['grande', 'media', 'piccola'])],
        magnet = d.flag('magnetometro', 0.6);
    if (bus === 'prisma') {
        k.push([0, 0, 0], [Math.PI / 2, 0, 0]);
        k.hull();
        k.cyl(0.8, 0.8, -0.7, 0.7, st.facets ? 6 : 8, { bands: 2 });
        k.pop();
    } else if (bus === 'cubo') {
        k.hull();
        k.box([0, 0, 0], [0.75, 0.75, 0.75], 0.5, 3);
    } else {
        k.hull();
        polyhedron(k, st.facets ? 'icosaedro troncato' : 'dodecaedro', [0, 0, 0], 1.0, null, 0.05);
    }
    k.paint(st.trim, 0.9, 0.35);
    k.box([0, -0.78, 0], [0.6, 0.04, 0.6]);
    k.push([0, 0.8, 0.1], [-0.2, 0, 0]);
    smallDish(k, dishR, dishR * 0.32);
    k.pop();
    around(
        nPow,
        (a, s) => {
            const dir = [Math.cos(a), 0, Math.sin(a)];
            if (power === 'pannelli') {
                k.steel();
                k.beam([dir[0] * 0.8, 0, dir[2] * 0.8], [dir[0] * 1.6, 0, dir[2] * 1.6], 0.04);
                k.push([dir[0] * 3.0, 0, dir[2] * 3.0], [0, -a, 0]);
                solarWing(k, 2.8, 1.2, [4, 2]);
                k.pop();
            } else {
                k.steel();
                k.beam([dir[0] * 0.8, -0.3, dir[2] * 0.8], [dir[0] * 2.6, -0.5, dir[2] * 2.6], 0.04);
                k.push([dir[0] * 2.8, -0.5, dir[2] * 2.8]);
                k.dark();
                k.cyl(0.18, 0.18, -0.4, 0.4, 10);
                for (let f = 0; f < 6; f++) {
                    k.push([0, 0, 0], [0, (f * TAU) / 6, 0]);
                    k.box([0.24, 0, 0], [0.08, 0.38, 0.015]);
                    k.pop();
                }
                k.glow(HOT, 0.8);
                k.cyl(0.12, 0.12, 0.4, 0.44, 10);
                k.pop();
            }
        },
        Math.PI / 2
    );
    if (magnet) {
        k.steel();
        k.beam([0, 0, -0.8], [0, 0, -4.2], 0.025);
        k.dark();
        k.box([0, 0, -4.3], [0.08, 0.08, 0.12]);
        k.light([0, 0, -4.45], WHITE, 0.05, 1.5);
    }
    for (const [x, y] of [
        [0.6, 0.6],
        [-0.6, 0.6],
        [0.6, -0.6],
        [-0.6, -0.6]
    ]) {
        k.steel();
        k.push([x, y, -0.8], [-Math.PI / 2, 0, 0]);
        k.cyl(0.05, 0.08, 0, 0.15, 6);
        k.pop();
    }
    nozzle(k, [0, 0, -0.8], 0.22, 0.4);
    k.light([0.85, 0, 0], RED, 0.06, 0.9);
    k.light([-0.85, 0, 0], GREEN, 0.06, 0.9);
    styleDetail(k, d, 0.3, 0.8, 0.8);
    return assemble([[k]]);
}

/** Crane ship: hull with one or two crane booms, a hook, a counterweight and outriggers. */
function gru(d, st) {
    const k = new Kit(st),
        L = d.range(6, 7.5),
        W = d.range(1.0, 1.25),
        H = W * 0.7,
        cabin = d.choose('cabina', ['torre', 'bassa']),
        booms = d.cycle('bracci', [1, 2]),
        reach = d.range(4, 5.5),
        outriggers = d.flag('stabilizzatori', 0.6),
        nEng = d.count('ugelli', 2, 4),
        liv = d.choose('livrea', ['fascia', 'scacchi', 'prua']);
    const sec = hull(
        k,
        d,
        L,
        [
            [0, W * 0.5, H * 0.5],
            [0.1, W * 0.9, H * 0.9],
            [0.3, W, H],
            [0.75, W, H],
            [1, W * 0.9, H * 0.85]
        ],
        liv
    );
    if (cabin === 'torre') {
        k.hull();
        k.box([0, H + 0.7, L * 0.32], [W * 0.45, 0.7, 0.5], 0.35, 2);
        k.pane([0, H + 1.05, L * 0.32 + 0.51], [0, 0, 1], [1, 0, 0], W * 0.7, 0.25);
        k.light([0, H + 1.5, L * 0.32], WHITE, 0.07, 1.2);
    } else canopy(k, L * 0.46, L * 0.32, W * 0.5, H * 0.6, H * 0.28);
    const at = booms === 1 ? [0] : [L * 0.12, -L * 0.2];
    at.forEach((z, b) => {
        k.push([0, H, z], [0, b ? Math.PI * 0.8 : -0.4, 0]);
        k.trim();
        k.cyl(0.45, 0.5, 0, 0.45, 12);
        k.dark();
        k.box([0, 0.7, -0.3], [0.4, 0.3, 0.4], 0.3);
        k.push([0, 0.9, 0], [0.55, 0, 0]);
        k.paint(st.trim, 0.6, 0.45);
        k.truss([0, 0, 0], [0, reach, 0], 0.16, 0.6, 0.03);
        k.pop();
        const tip = [0, 0.9 + Math.cos(0.55) * reach, Math.sin(0.55) * reach];
        k.steel();
        k.beam(tip, [tip[0], tip[1] - 1.6, tip[2]], 0.015);
        k.trim();
        k.box([tip[0], tip[1] - 1.7, tip[2]], [0.14, 0.1, 0.14]);
        k.light([tip[0], tip[1] + 0.15, tip[2]], RED, 0.07, 1 + b * 0.5);
        k.dark();
        k.box([0, 0.8, -0.9], [0.35, 0.3, 0.35], 0.3);
        k.pop();
    });
    if (outriggers)
        for (const sx of [1, -1]) {
            k.steel();
            k.beam([sx * W * 0.9, -H * 0.4, 0], [sx * W * 2.0, -H * 0.9, 0], 0.07);
            k.dark();
            k.box([sx * W * 2.0, -H * 0.95, 0], [0.25, 0.08, 0.4]);
            k.light([sx * W * 2.0, -H * 0.85, 0.4], AMBER, 0.06, 1.6);
        }
    engines(k, nEng, -L / 2, W * 0.5, W * 0.3);
    for (const sx of [1, -1]) k.light([sx * W * 1.02, 0, L * 0.3], sx > 0 ? RED : GREEN, 0.08, 0.8);
    styleDetail(k, d, -L * 0.38, W, H, sec);
    return assemble([[k]]);
}

export const SHIPS = {
    navetta: {
        name: 'Navicula',
        build: navetta,
        size: 'circa 50 m',
        about: 'Porta gli equipaggi fra le stazioni del sistema.'
    },
    corriere: {
        name: 'Tabellarius',
        build: corriere,
        size: 'circa 70 m',
        about: 'Nave veloce per dati e passeggeri urgenti.'
    },
    cargo: {
        name: 'Oneraria',
        build: cargo,
        size: 'circa 150 m',
        about: 'Trasporta in container minerale, parti, cibo e celle di energia.'
    },
    cisterna: {
        name: 'Cisterna',
        build: cisterna,
        size: 'circa 140 m',
        about: 'Trasporta carburante dalle raffinerie ai depositi e ai porti.'
    },
    rimorchiatore: {
        name: 'Tractor metallicus',
        build: rimorchiatore,
        size: 'circa 45 m',
        about: 'Porta il minerale dalla miniera al cantiere.'
    },
    scientifica: {
        name: 'Speculatrix',
        build: scientifica,
        size: 'circa 80 m',
        about: 'Osserva i pianeti del sistema e porta i dati alla porta.'
    },
    esploratrice: {
        name: 'Exploratrix',
        build: esploratrice,
        size: 'circa 100 m',
        about: 'Esplora i pianeti del sistema e ne riporta i dati.'
    },
    passeggeri: {
        name: 'Vectoria',
        build: passeggeri,
        size: 'circa 120 m',
        about: 'Collega porto, porta e stazioni con decine di passeggeri.'
    },
    posaboe: {
        name: 'Signifera',
        build: posaboe,
        size: 'circa 60 m',
        about: 'Mantiene le boe di segnalazione attorno alla porta.'
    },
    soccorso: {
        name: 'Auxiliatrix',
        build: soccorso,
        size: 'circa 60 m',
        about: 'Pattuglia le stazioni e porta celle di energia e cibo dove servono.'
    },
    sonda: {
        name: 'Bolis',
        build: sonda,
        size: 'circa 15 m',
        about: 'Sonda senza equipaggio che raccoglie dati sui pianeti.'
    },
    gru: {
        name: 'Tolleno',
        build: gru,
        size: 'circa 70 m',
        about: 'Lavora al cantiere e sposta parti di nave fra cantiere e porto.'
    }
};
/** Hull helpers shared with the ship classes of the grammar (src/craft/shipclasses.js). */
export { hull, widthAt, band, sideWindows, canopy, nozzle, engines, wingPair, fins, styleDetail, WINGS };
