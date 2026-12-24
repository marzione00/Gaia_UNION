/** Parts of the ships of the hangar (1.99.0, src/craft/hangar.js), built with the flat facets of src/craft/facets.js in
 * the manner of the Rondine (src/craft/rondine.js): the hull from a table of stations, the canopy, the wings and fins
 * with double wedge sections, the engines with rectangular nozzles, the caret intakes. Each part takes the livery of
 * its ship, an object with the colours hull, plate, belly, edge, line, glow, core, glass, steel, mark, intake. With
 * `near` false (the far level of detail) the panel lines are left out. */
import {
    Facets,
    mix,
    tint,
    hash,
    centroid,
    rowAt,
    sectionRing,
    topOn,
    sideOf,
    panelOf,
    onLine,
    LINE_W,
    WING_SEC,
    FIN_SEC,
    foil,
    rect8,
    facingAxis,
    PAINT,
    PLATE,
    BELLY,
    EDGE,
    LINE,
    GLOW,
    HOT,
    GLASS,
    MATTE,
    STEEL
} from './facets.js';

/** A shade of colour c between 1 − span/2 and 1 + span/2, fixed by two numbers: plates of slightly different tone. */
export const shade = (c, a, b, span = 0.32) => tint(c, 1 - span / 2 + span * hash(a, b));

/** The hull from the table T of stations (src/craft/facets.js, sectionRing), with panel lines across it at the z of
 * `lines`, darker plates on the spine between the pairs of `plates`, the chine glowing; closed at the stern by a dark
 * plate and, when its last station is no point, at the nose by a bright one. Returns the height of its top. */
export function hull(S, T, L, { near = true, lines = [], plates = [], axisY = 1.2 } = {}) {
    const rings = T.map(sectionRing);
    S.loft(
        rings,
        T.map(f => f[0]),
        {
            cuts: near ? lines.flatMap(z => [z - LINE_W, z + LINE_W]) : [],
            inside: (k, t) => [0, axisY, t],
            paint: (k, z0, z1) => {
                const s = sideOf(k),
                    zm = (z0 + z1) / 2;
                if (s === 6) return [L.glow, GLOW];
                if (s === 4) return [L.edge, EDGE];
                if (s === 8) return [tint(L.edge, 0.55), EDGE];
                if (s === 1)
                    return near && zm > T[0][0] + 1 && zm < T.at(-1)[0] - 3
                        ? [L.line, LINE]
                        : [shade(L.hull, 0, panelOf(zm, lines)), PAINT];
                if (s <= 5 || s === 21) {
                    if (near && onLine(z0, z1, lines, LINE_W)) return [L.line, LINE];
                    const plate = (s === 0 || s === 2 || s === 21) && plates.some(([a, b]) => zm > a && zm < b),
                        panel = s === 2 ? 0 : s;
                    return [shade(plate ? L.plate : L.hull, panel, panelOf(zm, lines)), plate ? PLATE : PAINT];
                }
                return [shade(L.belly, s + 20, panelOf(zm, lines), 0.16), BELLY];
            }
        }
    );
    S.poly(rings[0], L.plate, PLATE, [0, axisY, T[0][0] + 2]);
    const last = rings.at(-1);
    if (Math.hypot(last[0][0] - last[10][0], last[0][1] - last[10][1]) > 1e-6)
        S.poly(last, L.edge, EDGE, [0, axisY, T.at(-1)[0] - 2]);
    return topOn(T);
}
/** A canopy of faceted glass on the hull, running back into a dorsal ridge: rows [z, half width, height over the
 * hull]; glass ahead of z = `glassFrom`, with frames of steel between the pairs of `frames`. Returns the height of
 * the top of the ridge at z. */
export function canopy(S, C, topAt, L, { glassFrom = 0, frames = [] } = {}) {
    const ring = ([z, w, h]) => {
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
    S.loft(
        C.map(ring),
        C.map(c => c[0]),
        {
            closed: false,
            cuts: [glassFrom, ...frames.flat()],
            inside: (k, t) => [0, topAt(0, t) - 0.3, t],
            paint: (k, z0, z1) => {
                const zm = (z0 + z1) / 2,
                    side = k <= 3 ? k : 6 - k;
                if (zm > glassFrom)
                    return side === 0 || frames.some(([a, b]) => zm > a && zm < b)
                        ? [L.steel, STEEL]
                        : [L.glass, GLASS];
                return side === 3 ? [L.plate, PLATE] : [shade(L.hull, 40 + side, Math.round(zm)), PAINT];
            }
        }
    );
    return z => {
        const [, w, h] = rowAt(C, z);
        return topAt(w, z) - 0.03 + h;
    };
}
/** A wing on side `side` from its stations (src/craft/facets.js, foil) with the section WING_SEC: a bright leading
 * edge, the seam behind it glowing along the spans `glow`, a pale band along `mark`, panel lines at `lines`, the line of
 * the elevons and their split at `elevon`; the tip closed. */
export function wing(S, side, st, L, { near = true, glow = [], mark = null, lines = [], elevon = null } = {}) {
    const cuts = [
        ...glow.flat(),
        ...(mark || []),
        ...(near ? [...lines, ...(elevon ? [elevon] : [])].flatMap(x => [x - LINE_W, x + LINE_W]) : [])
    ];
    foil(S, side, st, WING_SEC, [0, 1], {
        cuts,
        cap: [L.edge, EDGE],
        paint: (k, x0, x1) => {
            const xm = (x0 + x1) / 2,
                line = near && onLine(x0, x1, lines, LINE_W),
                pale = mark && xm > mark[0] && xm < mark[1];
            if (k === 0) return [L.edge, EDGE];
            if (k === 11) return [tint(L.edge, 0.5), EDGE];
            if (k === 2)
                return glow.some(([a, b]) => xm > a && xm < b)
                    ? [L.glow, GLOW]
                    : [shade(L.hull, 50, panelOf(xm, lines)), PAINT];
            if (k === 1 || k === 3 || k === 4)
                return line
                    ? [L.line, LINE]
                    : pale && k !== 1
                      ? [L.mark, PAINT]
                      : [shade(L.hull, 50 + (k === 4), panelOf(xm, lines)), PAINT];
            if (k === 5) return [L.line, LINE];
            if (k === 6)
                return near && elevon && onLine(x0, x1, [elevon], LINE_W)
                    ? [L.line, LINE]
                    : [shade(L.plate, 60, +(elevon && xm > elevon)), PLATE];
            return [shade(L.belly, 70 + k, panelOf(xm, lines), 0.12), BELLY];
        }
    });
}
/** A fin on side `side` from its stations along the span axis, with the thickness axis `ax`: a bright leading edge, a
 * dark trailing edge, a pale tip beyond `tip` and a panel line at `line`. */
export function fin(S, side, st, ax, L, { near = true, tip = Infinity, line = null } = {}) {
    foil(S, side, st, FIN_SEC, ax, {
        cuts: [
            ...(Number.isFinite(tip) ? [tip] : []),
            ...(near && line !== null ? [line - LINE_W, line + LINE_W] : [])
        ],
        cap: [L.mark, PAINT],
        paint: (k, p0, p1) => {
            const pm = (p0 + p1) / 2;
            if (k === 0 || k === 6) return [L.edge, EDGE];
            if (k === 3) return [L.belly, BELLY];
            if (pm > tip) return [L.mark, PAINT];
            if (near && line !== null && onLine(p0, p1, [line], LINE_W)) return [L.line, LINE];
            return [shade(L.hull, 80 + k, +(line !== null && pm > line)), PAINT];
        }
    });
}
/** An engine at (cx, cy): a housing of chamfered rectangles through the rows `rows` [z, half width, half height], of
 * hull colour forward and bare metal behind `metal`; at the exit (the last row) a bright rim round a nozzle of half
 * sizes `inner`, a dark duct `depth` deep, the glowing core and, near, two vanes across it. */
export function engine(S, cx, cy, rows, L, { inner, depth = 0.86, metal = -Infinity, near = true } = {}) {
    const exit = rows.at(-1),
        z = exit[0],
        back = Math.sign(rows[0][0] - z),
        zd = z + back * depth;
    S.loft(
        rows.map(([zz, w, h]) => rect8(cx, cy, zz, w, h, Math.min(w, h) * 0.28)),
        rows.map(r => r[0]),
        {
            cuts: near && Number.isFinite(metal) ? [metal - 0.03, metal + 0.03] : [],
            inside: (k, t) => [cx, cy, t],
            paint: (k, z0, z1) => {
                const zm = (z0 + z1) / 2;
                return Math.abs(zm - metal) < 0.031 && near
                    ? [L.line, LINE]
                    : (zm - metal) * back > 0
                      ? [shade(L.hull, 95, 0), PAINT]
                      : [L.steel, STEEL];
            }
        }
    );
    const outer = rect8(cx, cy, z, exit[1], exit[2], Math.min(exit[1], exit[2]) * 0.28),
        mouth = rect8(cx, cy, z, inner[0], inner[1], Math.min(...inner) * 0.3),
        deep = rect8(cx, cy, zd, inner[0] * 0.88, inner[1] * 0.82, Math.min(...inner) * 0.24);
    for (let k = 0; k < 8; k++)
        S.poly([outer[k], outer[(k + 1) % 8], mouth[(k + 1) % 8], mouth[k]], L.edge, EDGE, [cx, cy, z + back]);
    S.loft([mouth, deep], [z, zd], { inside: facingAxis(cx, cy), paint: () => [L.intake, MATTE] });
    S.poly(deep, L.core, HOT, [cx, cy, zd + back]);
    if (near)
        for (const dy of [-0.33, 0.33])
            S.box(
                [cx - inner[0] * 0.9, cy + dy * inner[1] - 0.015, Math.min(z + back * 0.1, z + back * 0.32)],
                [cx + inner[0] * 0.9, cy + dy * inner[1] + 0.015, Math.max(z + back * 0.1, z + back * 0.32)],
                L.plate,
                PLATE
            );
}
/** A caret intake: the mouth (four points, in order round it) with a bright lip and a dark duct, and its body back
 * to the four points `back`, of hull colour on its outer face (side 1). */
export function intake(S, mouth, back, L, inside) {
    const mc = centroid(mouth);
    S.loft([mouth, back], [mouth[0][2], back[0][2]], {
        inside: (k, t, G) => [inside[0], inside[1], G[2]],
        paint: k => (k === 1 ? [shade(L.hull, 90, 0), PAINT] : [L.belly, BELLY])
    });
    const lip = mouth.map(p => mix(p, mc, 0.16)),
        duct = lip.map(p => [p[0], p[1], p[2] - 1.1]);
    for (let k = 0; k < 4; k++)
        S.poly([mouth[k], mouth[(k + 1) % 4], lip[(k + 1) % 4], lip[k]], L.edge, EDGE, [mc[0], mc[1], mc[2] - 1]);
    S.loft([lip, duct], [0, 1], { inside: facingAxis(mc[0], mc[1]), paint: () => [L.intake, MATTE] });
    S.poly(duct, L.intake, MATTE, [mc[0], mc[1], mc[2] - 3]);
}
/** The exhaust of one engine in flight: a hot core and a soft glow along −z from the exit, flattened `wide` times in x,
 * one unit long, to be stretched with the throttle; colours of the glow and of the core. */
export function exhaust(level, wide, glow, core, r = 0.4) {
    const S = new Facets(),
        seg = level ? 12 : 24;
    const cone = (r0, r1, color) => {
        const rings = [0, 0.25, 0.5, 0.75, 1].map(t =>
            Array.from({ length: seg }, (_, k) => {
                const a = (k * 2 * Math.PI) / seg,
                    q = r0 + (r1 - r0) * t;
                return [q * wide * Math.cos(a), q * Math.sin(a), -t];
            })
        );
        S.loft(rings, [0, 0.25, 0.5, 0.75, 1], {
            inside: (k, t) => [0, 0, -t],
            paint: () => [color, [0, 0.4, 2.4, 4]]
        });
    };
    cone(r, r / 4, glow);
    cone(r * 0.675, r * 0.05, core);
    return S.mesh();
}
export { Facets, PAINT, PLATE, BELLY, EDGE, LINE, GLOW, HOT, GLASS, MATTE, STEEL };
