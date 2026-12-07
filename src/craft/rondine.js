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

const L = 50 * METRE, HALF = L / 2;
/** Colours of the livery and of the parts (linear values for the vertex colour). */
export const LIVERY = Object.freeze({ hull: [.085, .09, .1, 1], plate: [.06, .064, .072, 1], belly: [.03, .032, .036, 1], edge: [.34, .36, .39, 1], line: [.015, .016, .02, 1], glow: [.14, .48, 1, 1], core: [.62, .86, 1, 1], glass: [.025, .05, .09, 1], steel: [.26, .27, .3, 1], mark: [.5, .52, .55, 1], red: [1, .18, .14, 1], green: [.2, 1, .4, 1], white: [1, 1, 1, 1], intake: [.018, .02, .024, 1] });
/** PBR of the parts: metal, roughness, emission, kind. */
const PAINT = [.6, .36, 0, 5], PLATE = [.55, .42, 0, 5], BELLY = [.4, .55, 0, 5], EDGE = [.95, .22, 0, 5], LINE = [.2, .85, 0, 4], GLOW = [0, .4, 1.6, 4], HOT = [0, .3, 3.6, 4], GLASS = [.1, .04, 0, 6], MATTE = [0, .9, 0, 4], STEEL = [.9, .3, 0, 5], LAMP = [0, .4, 3, 4];
/** A style for the kit of src/craft/kit.js, so legs, ramp and housings wear the livery. */
export const RONDINE_STYLE = Object.freeze({ key: 'rondine', name: 'Rondine', hull: LIVERY.hull, dark: LIVERY.belly, steel: LIVERY.steel, trim: LIVERY.edge, accent: LIVERY.glow, glass: LIVERY.glass, window: [.45, .75, 1, 1], panel: [.03, .06, .12, 1] });

const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const lerp = (a, b, t) => a + (b - a) * t;
const tint = (c, k) => [c[0] * k, c[1] * k, c[2] * k, 1];
/** Deterministic value in [0, 1) from two numbers, for the shade of the plates. */
const hash = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
const centroid = P => { const c = [0, 0, 0]; for (const p of P) { c[0] += p[0]; c[1] += p[1]; c[2] += p[2]; } return c.map(v => v / P.length); };
/** Normal of a polygon by Newell's method (right-hand rule on the order of the points), or null if it has no area. */
function newell(P) {
    let x = 0, y = 0, z = 0;
    for (let k = 0; k < P.length; k++) { const a = P[k], b = P[(k + 1) % P.length]; x += (a[1] - b[1]) * (a[2] + b[2]); y += (a[2] - b[2]) * (a[0] + b[0]); z += (a[0] - b[0]) * (a[1] + b[1]); }
    const l = Math.hypot(x, y, z); return l > 1e-12 ? [x / l, y / l, z / l] : null;
}

/** Mesh of flat facets. */
class Facets {
    constructor() { this.v = []; this.i = []; }
    vertex(p, n, c, m) { this.v.push(p[0], p[1], p[2], n[0], n[1], n[2], 0, 0, c[0], c[1], c[2], c[3] ?? 1, m[0], m[1], m[2], m[3]); return this.v.length / 16 - 1; }
    /** A flat convex polygon with the normal n, its points in the order of n; triangles without area are left out. */
    face(P, n, c, m) {
        const base = this.v.length / 16; for (const p of P) this.vertex(p, n, c, m);
        for (let k = 1; k + 1 < P.length; k++) { const a = P[0], u = sub(P[k], a), w = sub(P[k + 1], a); if (Math.hypot(u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]) > 1e-9) this.i.push(base, base + k, base + k + 1); }
    }
    /** A polygon turned to face away from the point `inside`. */
    poly(P, c, m, inside) {
        let n = newell(P); if (!n) return;
        if (dot(n, sub(centroid(P), inside)) < 0) { P = [...P].reverse(); n = n.map(x => -x); }
        this.face(P, n, c, m);
    }
    /** Panels between consecutive rings of points: rings[j][k] is point k of ring j, at the parameter ts[j]. Each
     * panel between two rings is flat, with the normal of the whole panel, turned away from inside(k, t, centre);
     * the parameters `cuts` split it into bands, each painted by paint(k, t0, t1) as [colour, PBR] or left out
     * with null. `closed` joins the last point of the rings to the first. */
    loft(rings, ts, { closed = true, cuts = [], paint, inside }) {
        const n = rings[0].length, sides = closed ? n : n - 1;
        for (let j = 0; j + 1 < rings.length; j++) {
            const t0 = ts[j], t1 = ts[j + 1], lo = Math.min(t0, t1), hi = Math.max(t0, t1);
            const fr = [0, ...cuts.filter(c => c > lo + 1e-6 && c < hi - 1e-6).map(c => (c - t0) / (t1 - t0)).sort((a, b) => a - b), 1];
            for (let k = 0; k < sides; k++) {
                const A = rings[j][k], B = rings[j][(k + 1) % n], C = rings[j + 1][(k + 1) % n], D = rings[j + 1][k];
                let nn = newell([A, B, C, D]); if (!nn) continue;
                const G = centroid([A, B, C, D]), flip = dot(nn, sub(G, inside(k, (t0 + t1) / 2, G))) < 0; if (flip) nn = nn.map(x => -x);
                for (let q = 0; q + 1 < fr.length; q++) {
                    const a = fr[q], b = fr[q + 1], look = paint(k, lerp(t0, t1, a), lerp(t0, t1, b)); if (!look) continue;
                    const P = [mix(A, D, a), mix(B, C, a), mix(B, C, b), mix(A, D, b)];
                    this.face(flip ? P.reverse() : P, nn, look[0], look[1]);
                }
            }
        }
    }
    /** A box between the corners lo and hi. */
    box(lo, hi, c, m) {
        const x = [lo[0], hi[0]], y = [lo[1], hi[1]], z = [lo[2], hi[2]], mid = mix(lo, hi, .5), P = (a, b, d) => [x[a], y[b], z[d]];
        for (const f of [[P(1, 0, 0), P(1, 1, 0), P(1, 1, 1), P(1, 0, 1)], [P(0, 0, 0), P(0, 0, 1), P(0, 1, 1), P(0, 1, 0)], [P(0, 1, 0), P(0, 1, 1), P(1, 1, 1), P(1, 1, 0)], [P(0, 0, 0), P(1, 0, 0), P(1, 0, 1), P(0, 0, 1)], [P(0, 0, 1), P(1, 0, 1), P(1, 1, 1), P(0, 1, 1)], [P(0, 0, 0), P(0, 1, 0), P(1, 1, 0), P(1, 0, 0)]]) this.poly(f, c, m, mid);
    }
    /** A thin plate from the quad Q, `t` thick along its normal. */
    slab(Q, t, c, m) {
        const n = newell(Q), off = s => Q.map(p => [p[0] + n[0] * s, p[1] + n[1] * s, p[2] + n[2] * s]), up = off(t / 2), dn = off(-t / 2), mid = centroid(Q);
        this.poly(up, c, m, mid); this.poly(dn, c, m, mid);
        for (let k = 0; k < 4; k++) this.poly([up[k], up[(k + 1) % 4], dn[(k + 1) % 4], dn[k]], c, m, mid);
    }
    /** A light: a small octahedron. */
    gem(c0, r, c, m) {
        const at = d => [c0[0] + d[0], c0[1] + d[1], c0[2] + d[2]];
        for (const x of [r, -r]) for (const y of [r, -r]) for (const z of [r, -r]) this.poly([at([x, 0, 0]), at([0, y, 0]), at([0, 0, z])], c, m, c0);
    }
    mesh() { return { v: new Float32Array(this.v), i: new Uint32Array(this.i), stride: 16 }; }
}

// The fuselage at its key stations: z; half width r and height yT of the flat spine; shoulder (xS, yS); chine
// (xC, yC) with its glowing strip of half height bh; lower shoulder (xL, yL); half width xB and height yB of the
// flat belly. Between the stations the edges run straight, so every panel is a flat plate.
const FUS = [
    [-14.6, .36, 2.12, 1.6, 2.0, 2.95, 1.26, .07, 2.5, .42, 1.55, .04],
    [-12, .4, 2.38, 1.8, 2.22, 3.15, 1.32, .08, 2.75, .3, 1.9, 0],
    [-6, .4, 2.6, 1.9, 2.4, 3.1, 1.36, .08, 2.7, .25, 2.0, 0],
    [0, .36, 2.74, 1.76, 2.46, 2.76, 1.36, .08, 2.36, .3, 1.72, 0],
    [4, .3, 2.7, 1.46, 2.36, 2.2, 1.3, .07, 1.86, .4, 1.26, .1],
    [8, .22, 2.36, 1.06, 2.06, 1.6, 1.21, .06, 1.3, .55, .82, .3],
    [11.5, .12, 1.82, .62, 1.6, .96, 1.1, .045, .76, .7, .42, .55],
    [14, .04, 1.3, .22, 1.22, .38, 1.02, .02, .3, .85, .15, .8],
    [HALF, 0, 1.0, 0, 1.0, 0, 1.0, 0, 0, 1.0, 0, 1.0]
];
/** Values of a table of key rows (the first column is the parameter) at t, straight between the rows. */
function rowAt(T, t) {
    let k = 0; while (k + 2 < T.length && (t - T[k + 1][0]) * Math.sign(T[1][0] - T[0][0]) > 0) k++;
    const a = T[k], b = T[k + 1], f = Math.max(0, Math.min(1, (t - a[0]) / (b[0] - a[0])));
    return a.map((v, i) => lerp(v, b[i], f));
}
/** The point at distance d from the corner b along the edge towards a (at most 30 % of the edge). */
const toward = (b, a, d) => { const l = Math.hypot(a[0] - b[0], a[1] - b[1]); if (l < 1e-9) return [b[0], b[1]]; const s = Math.min(d, .3 * l) / l; return [b[0] + (a[0] - b[0]) * s, b[1] + (a[1] - b[1]) * s]; };
/** The ring of 22 points of the fuselage section at the station F: the right half from the spine down to the belly,
 * then the left half back up. The top plate rises to a crease at two thirds of its width and carries a panel line.
 * Sides of the ring: 0 inner top plate, 1 its panel line, 2 inner top plate, 3 outer top plate, 4 shoulder chamfer,
 * 5 upper side, 6 chine, 7 lower side, 8 lower chamfer, 9 belly side, 10 belly; 11 to 20 mirror 9 to 0; 21 the
 * spine. */
function fusRing(F) {
    const [z, r, yT, xS, yS, xC, yC, bh, xL, yL, xB, yB] = F, top = [r, yT], S = [xS, yS], C0 = [xC, yC + bh], C1 = [xC, yC - bh], Lw = [xL, yL], B = [xB, yB];
    const crease = [lerp(r, xS, .66), lerp(yT, yS, .66) + .05 * Math.min(1, xS - r)], at = f => [lerp(top[0], crease[0], f), lerp(top[1], crease[1], f)];
    const right = [top, at(.5), at(.54), crease, toward(S, crease, .14), toward(S, C0, .14), C0, C1, toward(Lw, C1, .11), toward(Lw, B, .11), B];
    return [...right, ...right.slice().reverse().map(p => [-p[0], p[1]])].map(p => [p[0], p[1], z]);
}
/** Height of the top of the fuselage over the point (x, z), on the spine, the top plate or the upper side. */
function topAt(x, z) {
    const R = fusRing(rowAt(FUS, z)), ax = Math.abs(x);
    if (ax <= R[0][0]) return R[0][1];
    for (let k = 0; k < 6; k++) { const a = R[k], b = R[k + 1]; if (ax <= b[0] + 1e-9) return lerp(a[1], b[1], (ax - a[0]) / Math.max(1e-9, b[0] - a[0])); }
    return R[6][1];
}
/** Side of the fuselage ring k as one of the right half (0 to 10) or the spine (21). */
const fusSide = k => k <= 10 || k === 21 ? k : 20 - k;
const LINES_Z = [-11.2, -8, -4.6, -1.2, 2.0, 6.0, 9.6, 12.6], LINE_W = .035;
const panelOf = (t, list) => list.filter(x => x < t).length;
const onLine = (t0, t1, list, w) => t1 - t0 < 2 * w + 1e-6 && list.some(x => Math.abs((t0 + t1) / 2 - x) < w + 1e-6);

/** The section of a lifting surface: points (s, h) round the chord, s from the leading edge (0) to the trailing edge
 * (1) and h a fraction of the half thickness. The wing is a double wedge with a chamfered leading edge, a glowing
 * seam on the front plate, a ridge at 42 % of the chord and the line of the elevons at 80 %. */
const sAt = (p, q, s) => [s, lerp(p[1], q[1], (s - p[0]) / (q[0] - p[0]))];
const WING_SEC = (() => {
    const U1 = [.025, .4], U2 = [.42, 1], U3 = [.8, .55];
    return [[0, 0], U1, sAt(U1, U2, .12), sAt(U1, U2, .135), U2, sAt(U2, U3, .785), U3, [1, .22], [1, -.22], [.8, -.5], [.45, -1], [.025, -.4]];
})();
const FIN_SEC = [[0, 0], [.03, .45], [.45, 1], [1, .3], [1, -.3], [.45, -1], [.03, -.45]];
/** A lifting surface: stations {o: origin [x, y] of the chord line, le, te: z of the edges, t: thickness, p: the
 * parameter of the cuts}, the section `sec`, the thickness axis `ax` (in x, y), the side (1 right, −1 left), and a
 * cap [colour, PBR] that closes the tip. */
function foil(S, side, st, sec, ax, { cuts = [], paint, cap = null }) {
    const ring = s => sec.map(([c, h]) => { const d = h * s.t / 2; return [side * (s.o[0] + ax[0] * d), s.o[1] + ax[1] * d, lerp(s.le, s.te, c)]; });
    const rings = st.map(ring), ts = st.map(s => s.p);
    const mid = j => { const a = st[j], b = st[j + 1]; return [side * (a.o[0] + b.o[0]) / 2, (a.o[1] + b.o[1]) / 2, (a.le + a.te + b.le + b.te) / 4]; };
    S.loft(rings, ts, { cuts, paint, inside: (k, t) => { let j = 0; while (j + 2 < ts.length && t > ts[j + 1]) j++; return mid(j); } });
    if (cap) { const e = st.at(-1), f = st.at(-2); S.poly(rings.at(-1), cap[0], cap[1], [side * lerp(e.o[0], f.o[0], .3), lerp(e.o[1], f.o[1], .3), (e.le + e.te) / 2]); }
}
/** A ring of n points round the axis (cx, cy) at z, radius r. */
const ringAt = (cx, cy, z, r, n = 8) => Array.from({ length: n }, (_, k) => { const a = Math.PI / n + k * 2 * Math.PI / n; return [cx + r * Math.cos(a), cy + r * Math.sin(a), z]; });
/** A rectangle with chamfered corners, centred on (cx, cy) at z: half sizes hw, hh, chamfer ch. */
const rect8 = (cx, cy, z, hw, hh, ch) => [[cx + hw, cy + hh - ch], [cx + hw - ch, cy + hh], [cx - hw + ch, cy + hh], [cx - hw, cy + hh - ch], [cx - hw, cy - hh + ch], [cx - hw + ch, cy - hh], [cx + hw - ch, cy - hh], [cx + hw, cy - hh + ch]].map(p => [p[0], p[1], z]);
/** Inside point for walls that face their axis: the centre pushed away from the axis through the wall. */
const facingAxis = (cx, cy) => (k, t, G) => [G[0] + (G[0] - cx), G[1] + (G[1] - cy), G[2]];

/** Exits of the two nozzles and their inner half sizes. */
const NOZ_X = 1.3, NOZ_Y = 1.25, NOZ_IN = [.64, .33];
/** Canopy of faceted glass running back into the dorsal ridge: z, half width, height over the hull. */
const CAN = [[10.8, .1, 0], [9.4, .52, .48], [7.6, .8, .8], [5.6, .9, .9], [3.6, .86, .76], [2.4, .74, .5], [0, .6, .36], [-6, .52, .3], [-10, .4, .2], [-12.2, .16, 0]];
const canTop = z => { const [, w, h] = rowAt(CAN, z); return topAt(w, z) - .03 + h; };

/** The meshes of the ship at level of detail `level` (0 near, 1 far): the hull, the points of its two nozzles and the
 * tip of its nose. */
export function rondineModel(level = 0) {
    const S = new Facets(), near = level === 0, shade = (c, a, b, span = .32) => tint(c, 1 - span / 2 + span * hash(a, b));

    // Fuselage, closed at the stern by a dark plate; a darker plate on the spine round the hatch of the cockpit.
    const rings = FUS.map(fusRing), plates = [[-4.6, 2.0]];
    S.loft(rings, FUS.map(f => f[0]), {
        cuts: near ? LINES_Z.flatMap(z => [z - LINE_W, z + LINE_W]) : [], inside: (k, t) => [0, 1.2, t],
        paint: (k, z0, z1) => {
            const s = fusSide(k), zm = (z0 + z1) / 2;
            if (s === 6) return [LIVERY.glow, GLOW];
            if (s === 4) return [LIVERY.edge, EDGE];
            if (s === 8) return [tint(LIVERY.edge, .55), EDGE];
            if (s === 1) return near && zm > -12.5 && zm < 9.6 ? [LIVERY.line, LINE] : [shade(LIVERY.hull, 0, panelOf(zm, LINES_Z)), PAINT];
            if (s <= 5 || s === 21) {
                if (near && onLine(z0, z1, LINES_Z, LINE_W)) return [LIVERY.line, LINE];
                const plate = (s === 0 || s === 2 || s === 21) && plates.some(([a, b]) => zm > a && zm < b), panel = s === 2 ? 0 : s;
                return [shade(plate ? LIVERY.plate : LIVERY.hull, panel, panelOf(zm, LINES_Z)), plate ? PLATE : PAINT];
            }
            return [shade(LIVERY.belly, s + 20, panelOf(zm, LINES_Z), .16), BELLY];
        }
    });
    S.poly(rings[0], LIVERY.plate, PLATE, [0, 1.2, -12]);

    // Canopy and dorsal ridge: an open ring of eight points whose lowest edges sink into the hull.
    const canRing = ([z, w, h]) => { const yb = topAt(w, z) - .03, half = [[w, yb], [.93 * w, yb + .45 * h], [.62 * w, yb + .88 * h], [.22 * w, yb + h]]; return [...half, ...half.slice().reverse().map(p => [-p[0], p[1]])].map(p => [p[0], p[1], z]); };
    const frames = [[7.5, 7.62], [5.0, 5.1]];
    S.loft(CAN.map(canRing), CAN.map(c => c[0]), {
        closed: false, cuts: [3.0, ...frames.flat()], inside: (k, t) => [0, topAt(0, t) - .3, t],
        paint: (k, z0, z1) => {
            const zm = (z0 + z1) / 2, side = k <= 3 ? k : 6 - k;
            if (zm > 3.0) return side === 0 || frames.some(([a, b]) => zm > a && zm < b) ? [LIVERY.steel, STEEL] : [LIVERY.glass, GLASS];
            return side === 3 ? [LIVERY.plate, PLATE] : [shade(LIVERY.hull, 40 + side, panelOf(zm, LINES_Z)), PAINT];
        }
    });
    if (near) {
        // Vents that shine on the ridge behind the canopy, and a blade antenna.
        for (const z of [-2.0, -2.6, -3.2]) { const w = .16 * rowAt(CAN, z)[1] / .6, y = canTop(z) + .006; S.poly([[w, y, z - .09], [w, y, z + .09], [-w, y, z + .09], [-w, y, z - .09]], LIVERY.glow, GLOW, [0, y - 1, z]); }
        const ay = canTop(-7) - .05; S.slab([[0, ay, -6.5], [0, ay, -7.6], [0, ay + .42, -7.75], [0, ay + .42, -7.3]], .04, LIVERY.steel, STEEL);
    }

    // Wings with the strakes along the nose: stations at the root (inside the fuselage), at the end of the strake
    // and at the tip.
    // A dogtooth at 6.5 units from the axis breaks the leading edge.
    const tipX = 13.2, WING = [{ o: [1.2, 1.25], le: 10.0, te: -15.0, t: .42, p: 1.2 }, { o: [3.0, 1.25], le: 2.8, te: -15.0, t: .4, p: 3.0 }, { o: [6.5, 1.3], le: -2.75, te: -14.75, t: .32, p: 6.5 }, { o: [6.56, 1.3], le: -2.2, te: -14.75, t: .32, p: 6.56 }, { o: [tipX, 1.47], le: -11.0, te: -13.9, t: .12, p: tipX }];
    const W_LINES = [5.2, 9.2], ELEVON = 8.0, GLOW_X = [3.3, 6.45], GLOW_X2 = [6.7, 10.6], MARK_X = [11.4, 11.75];
    const wCuts = [...GLOW_X, ...GLOW_X2, ...MARK_X, ...(near ? [...W_LINES, ELEVON].flatMap(x => [x - LINE_W, x + LINE_W]) : [])];
    for (const side of [1, -1]) {
        foil(S, side, WING, WING_SEC, [0, 1], {
            cuts: wCuts, cap: [LIVERY.edge, EDGE],
            paint: (k, x0, x1) => {
                const xm = (x0 + x1) / 2, line = near && onLine(x0, x1, W_LINES, LINE_W), mark = xm > MARK_X[0] && xm < MARK_X[1];
                if (k === 0) return [LIVERY.edge, EDGE];
                if (k === 11) return [tint(LIVERY.edge, .5), EDGE];
                if (k === 2) return (xm > GLOW_X[0] && xm < GLOW_X[1]) || (xm > GLOW_X2[0] && xm < GLOW_X2[1]) ? [LIVERY.glow, GLOW] : [shade(LIVERY.hull, 50, panelOf(xm, W_LINES)), PAINT];
                if (k === 1 || k === 3 || k === 4) return line ? [LIVERY.line, LINE] : mark && k !== 1 ? [LIVERY.mark, PAINT] : [shade(LIVERY.hull, 50 + (k === 4), panelOf(xm, W_LINES)), PAINT];
                if (k === 5) return [LIVERY.line, LINE];
                if (k === 6) return near && onLine(x0, x1, [ELEVON], LINE_W) ? [LIVERY.line, LINE] : [shade(LIVERY.plate, 60, +(xm > ELEVON)), PLATE];
                return [shade(LIVERY.belly, 70 + k, panelOf(xm, W_LINES), .12), BELLY];
            }
        });
        // Missile on the wing tip, on a short rail: tail, body, a red band, a dark seeker head.
        const mx = side * (tipX + .22), my = 1.46, MS = [[-12.7, .12], [-9.4, .12], [-9.1, .09], [-8.75, 0]];
        S.loft(MS.map(([z, r]) => ringAt(mx, my, z, r)), MS.map(m => m[0]), {
            cuts: [-10.0, -9.86], inside: (k, t) => [mx, my, t],
            paint: (k, z0, z1) => { const zm = (z0 + z1) / 2; return zm > -9.4 ? [LIVERY.plate, PLATE] : zm > -10.0 && zm < -9.86 ? [LIVERY.red, MATTE] : [LIVERY.mark, PAINT]; }
        });
        S.poly(ringAt(mx, my, -12.7, .12), LIVERY.plate, PLATE, [mx, my, -12]);
        if (near) {
            for (let q = 0; q < 4; q++) { const a = Math.PI / 4 + q * Math.PI / 2, c = Math.cos(a), s = Math.sin(a); S.slab([[mx + .1 * c, my + .1 * s, -12.65], [mx + .1 * c, my + .1 * s, -12.05], [mx + .3 * c, my + .3 * s, -12.3], [mx + .3 * c, my + .3 * s, -12.65]], .02, LIVERY.plate, PLATE); }
            S.box([Math.min(side * (tipX - .02), side * (tipX + .12)), 1.42, -12.3], [Math.max(side * (tipX - .02), side * (tipX + .12)), 1.47, -9.9], LIVERY.steel, STEEL);
        }
        S.gem([side * tipX, 1.55, -13.2], .07, side > 0 ? LIVERY.green : LIVERY.red, LAMP);

        // Fins canted outwards on the rear of the fuselage, with a pale tip and a strobe.
        const cant = .32, sx = Math.sin(cant), cy = Math.cos(cant), fx = 2.35, fy = topAt(fx, -12) - .25;
        const FIN = [{ o: [fx, fy], le: -8.4, te: -15.3, t: .24, p: 0 }, { o: [fx + 3.0 * sx, fy + 3.0 * cy], le: -12.6, te: -15.45, t: .1, p: 3.0 }, { o: [fx + 3.55 * sx, fy + 3.55 * cy], le: -13.4, te: -15.5, t: .08, p: 3.55 }];
        foil(S, side, FIN, FIN_SEC, [cy, -sx], {
            cuts: near ? [1.4 - LINE_W, 1.4 + LINE_W] : [], cap: [LIVERY.mark, PAINT],
            paint: (k, p0, p1) => {
                const pm = (p0 + p1) / 2;
                if (k === 0 || k === 6) return [LIVERY.edge, EDGE];
                if (k === 3) return [LIVERY.belly, BELLY];
                if (pm > 3.0) return [LIVERY.mark, PAINT];
                if (near && onLine(p0, p1, [1.4], LINE_W)) return [LIVERY.line, LINE];
                return [shade(LIVERY.hull, 80 + k, +(pm > 1.4)), PAINT];
            }
        });
        S.gem([side * (fx + 3.6 * sx), fy + 3.6 * cy, -15.3], .06, LIVERY.white, LAMP);

        // Caret intake under the strake: the swept mouth with a bright lip, a dark duct and the body back into the
        // fuselage.
        const ix = x => side * x, mouth = [[ix(1.45), 1.12, 5.1], [ix(2.62), 1.12, 4.35], [ix(2.42), .32, 4.55], [ix(1.45), .36, 5.3]], back = [[ix(1.4), 1.1, -3], [ix(2.3), 1.1, -3], [ix(2.2), .36, -3], [ix(1.4), .38, -3]];
        const mc = centroid(mouth);
        S.loft([mouth, back], [5, -3], { inside: (k, t, G) => [ix(1.9), .74, G[2]], paint: k => k === 1 ? [shade(LIVERY.hull, 90, 0), PAINT] : [LIVERY.belly, BELLY] });
        const lip = mouth.map(p => mix(p, mc, .16)), duct = lip.map(p => [p[0], p[1], p[2] - 1.1]);
        for (let k = 0; k < 4; k++) S.poly([mouth[k], mouth[(k + 1) % 4], lip[(k + 1) % 4], lip[k]], LIVERY.edge, EDGE, [mc[0], mc[1], mc[2] - 1]);
        S.loft([lip, duct], [0, 1], { inside: facingAxis(mc[0], mc[1]), paint: () => [LIVERY.intake, MATTE] });
        S.poly(duct, LIVERY.intake, MATTE, [mc[0], mc[1], mc[2] - 3]);

        // Cannon in the root of the strake.
        if (near) {
            const gx = side * 1.62, gy = 1.18;
            S.loft([ringAt(gx, gy, 7.6, .065), ringAt(gx, gy, 11.6, .065)], [7.6, 11.6], { inside: (k, t) => [gx, gy, t], paint: () => [LIVERY.steel, STEEL] });
            S.loft([ringAt(gx, gy, 11.6, .095), ringAt(gx, gy, 11.95, .095)], [11.6, 11.95], { inside: (k, t) => [gx, gy, t], paint: () => [LIVERY.plate, PLATE] });
            S.poly(ringAt(gx, gy, 11.95, .095), LIVERY.intake, MATTE, [gx, gy, 11]);
        }

        // Engine: a housing of bare metal at the stern, a rectangular nozzle with a bright rim, a dark duct, the
        // glowing core and two vanes.
        const nx = side * NOZ_X, ny = NOZ_Y, nz = -HALF;
        const HS = [[-11.5, .7, .42], [-14.3, .84, .52], [nz, .8, .48]];
        S.loft(HS.map(([z, w, h]) => rect8(nx, ny, z, w, h, .14)), HS.map(h => h[0]), {
            cuts: near ? [-15.0, -14.94] : [], inside: (k, t) => [nx, ny, t],
            paint: (k, z0, z1) => { const zm = (z0 + z1) / 2; return zm > -14.55 ? [shade(LIVERY.hull, 95, 0), PAINT] : zm > -15.0 && zm < -14.94 ? [LIVERY.line, LINE] : [LIVERY.steel, STEEL]; }
        });
        const outer = rect8(nx, ny, nz, .8, .48, .14), inner = rect8(nx, ny, nz, NOZ_IN[0], NOZ_IN[1], .1), deep = rect8(nx, ny, -14.85, .56, .27, .08);
        for (let k = 0; k < 8; k++) S.poly([outer[k], outer[(k + 1) % 8], inner[(k + 1) % 8], inner[k]], LIVERY.edge, EDGE, [nx, ny, nz + 1]);
        S.loft([inner, deep], [nz, -14.85], { inside: facingAxis(nx, ny), paint: () => [LIVERY.intake, MATTE] });
        S.poly(deep, LIVERY.core, HOT, [nx, ny, -14]);
        if (near) for (const dy of [-.11, .11]) S.box([nx - .58, ny + dy - .015, -15.38], [nx + .58, ny + dy + .015, -15.2], LIVERY.plate, PLATE);
    }

    // Tail cone between the engines, with a white light.
    const TC = [[-14.6, .34, .9, 1.78], [-15.35, .1, 1.2, 1.42]];
    S.loft(TC.map(([z, w, y0, y1]) => [[w, y1, z], [-w, y1, z], [-w, y0, z], [w, y0, z]]), TC.map(t => t[0]), { inside: (k, t) => [0, 1.3, t], paint: () => [LIVERY.plate, PLATE] });
    S.poly([[.1, 1.42, -15.35], [-.1, 1.42, -15.35], [-.1, 1.2, -15.35], [.1, 1.2, -15.35]], LIVERY.plate, PLATE, [0, 1.3, -14]);
    S.gem([0, 1.31, -15.42], .06, LIVERY.white, LAMP);
    // Pale marks on the top plates of the nose, ahead of the canopy.
    if (near) for (const side of [1, -1]) {
        const z0 = 11.9, z1 = 12.25, p = z => { const R = fusRing(rowAt(FUS, z)); return [R[0], R[1]].map(q => [q[0] * side, q[1] + .006, z]); }, a = p(z0), b = p(z1);
        S.poly([mix(a[0], a[1], .25), mix(a[0], a[1], .85), mix(b[0], b[1], .85), mix(b[0], b[1], .25)], LIVERY.mark, PAINT, [0, 0, (z0 + z1) / 2]);
    }

    if (near) {
        // Ports of the reaction thrusters on the sides of the nose.
        for (const side of [1, -1]) for (const [z0, z1] of [[11.0, 11.3], [11.6, 11.9]]) {
            const P = z => { const R = fusRing(rowAt(FUS, z)); return [.3, .7].map(f => { const q = mix(R[5], R[6], f); return [side * (q[0] + .006), q[1], z]; }); }, a = P(z0), b = P(z1);
            S.poly([a[0], a[1], b[1], b[0]], LIVERY.intake, MATTE, [0, 1.2, (z0 + z1) / 2]);
        }
        // Outline of the hatch of the ramp on the belly (src/worlds/lander.js: hinge at 0.12 L behind the middle, 7
        // units long and 3.4 wide).
        const hz = -.12 * L, ez = hz - 7, hw = 1.75, y = -.004, w = .04, strip = (x0, x1, z0, z1) => S.poly([[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]], LIVERY.line, LINE, [0, 1, 0]);
        strip(-hw, hw, hz - w, hz + w); strip(-hw, hw, ez - w, ez + w); strip(-hw - w, -hw + w, ez, hz); strip(hw - w, hw + w, ez, hz);
    }

    const nozzles = [[NOZ_X, NOZ_Y, -HALF], [-NOZ_X, NOZ_Y, -HALF]];
    return { mesh: S.mesh(), nozzles, nose: [0, 1.0, HALF] };
}

/** The exhaust of one engine in flight: a hot core and a soft glow along −z from the exit of the nozzle, flattened
 * like the nozzle (half height 0.4 at the exit) and one unit long, to be stretched with the throttle; drawn
 * translucent (material 17). */
export function rondineExhaust(level = 0) {
    const S = new Facets(), seg = level ? 12 : 24, wide = NOZ_IN[0] / NOZ_IN[1];
    const cone = (r0, r1, color) => {
        const rings = [0, .25, .5, .75, 1].map(t => Array.from({ length: seg }, (_, k) => { const a = k * 2 * Math.PI / seg, r = lerp(r0, r1, t); return [r * wide * Math.cos(a), r * Math.sin(a), -t]; }));
        S.loft(rings, [0, .25, .5, .75, 1], { inside: (k, t) => [0, 0, -t], paint: () => [color, [0, .4, 2.4, 4]] });
    };
    cone(.4, .1, [.4, .66, 1, 1]); cone(.27, .02, [.88, .96, 1, 1]);
    return S.mesh();
}
