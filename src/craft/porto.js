/** The polar port of a planet (1.102.0): a large station that stands above the north pole of each planet with
 * units, where the cruiser docks and the shuttle leaves for the surface (src/scene/porto.js). A vertical spindle with
 * a command deck at the top, a docking hub lit by rows of windows and a reactor stack with radiators below; a
 * habitation ring on four spokes that turns on its own; five arms with two berths each for the ships of the port,
 * and a longer pier with a cross cradle for the cruiser. The design is original, in the flat facets of the ships of
 * the explorer (src/craft/facets.js).
 *
 * Port units: y up, the pier of the cruiser along +z with its tip at PIER_TIP; the scene scales the port to
 * PORT.size (src/scene/porto.js). Besides the meshes the module gives the places of the lights, of the berths and of
 * the pier, so the scene can make the lights blink and moor the ships. */
import { Facets, shade, PAINT, PLATE, EDGE, GLOW, GLASS, STEEL, MATTE } from './scafi.js';

/** Colours of the port (linear values for the vertex colour). */
export const PORT_LIVERY = Object.freeze({ hull: [.4, .41, .43, 1], plate: [.27, .28, .3, 1], dark: [.075, .08, .09, 1], band: [.16, .17, .19, 1], window: [.95, .62, .3, 1], deck: [.55, .82, 1, 1], mark: [.86, .36, .08, 1], steel: [.5, .52, .55, 1], radiator: [.12, .06, .045, 1], heat: [1, .38, .14, 1], glow: [.45, .9, 1, 1], cells: [.05, .09, .2, 1] });
const V = PORT_LIVERY, WARM = [0, .5, 1.1, 4], HEAT = [0, .6, .9, 4], CELL = [.3, .25, .05, 6];
/** The tip of the pier of the cruiser, the radius of the habitation ring and its height, the arms (their angle from
 * the pier, around the spindle), their tip and height, and the side offset of a berth from the axis of its arm. */
/** The cargo ring under the arms and the height of the solar wings. */
export const CARGO_R = .4, CARGO_Y = -.13, WING_Y = .27;
export const PIER_TIP = .95, RING_R = .62, RING_Y = .12, ARMS = Object.freeze([1, 2, 3, 4, 5].map(k => k * Math.PI / 3)), ARM_TIP = .8, ARM_Y = -.05, BERTH_SIDE = .065;
/** Direction of the angle a around the spindle (the heading of the scenes: a = 0 is +z). */
export const along = a => [Math.sin(a), 0, Math.cos(a)];
const across = a => [Math.cos(a), 0, -Math.sin(a)];
const ring = (y, r, n = 12, rot = 0) => Array.from({ length: n }, (_, k) => { const a = rot + (k + .5) * 2 * Math.PI / n; return [r * Math.sin(a), y, r * Math.cos(a)]; });
const at = (a, r, y, s = 0) => { const d = along(a), c = across(a); return [d[0] * r + c[0] * s, y, d[2] * r + c[2] * s]; };

/** The spindle, bottom to top: [y, radius]. */
const SPINDLE = [[-.56, .012], [-.5, .045], [-.42, .07], [-.36, .13], [-.3, .13], [-.25, .09], [-.05, .1], [.0, .18], [.04, .205], [.2, .205], [.24, .17], [.3, .085], [.35, .12], [.38, .135], [.43, .12], [.47, .06], [.5, .02]];
const WINDOWS = [[.07, .17], [.37, .42]];

/** A beam of rectangular section along the angle a, from r0 to r1, at height y. */
function beam(S, a, r0, r1, y, hw, hh, paint) {
    const C = [at(a, (r0 + r1) / 2, y)], pts = [];
    for (const r of [r0, r1]) for (const [s, h] of [[-hw, -hh], [hw, -hh], [hw, hh], [-hw, hh]]) pts.push(at(a, r, y + h, s));
    const F = [[0, 1, 2, 3], [4, 7, 6, 5], [0, 4, 5, 1], [1, 5, 6, 2], [2, 6, 7, 3], [3, 7, 4, 0]];
    F.forEach((f, k) => { const [c, m] = paint(k); S.poly(f.map(i => pts[i]), c, m, C[0]); });
}

/** The body of the port: spindle, arms, pier and radiators, at level 0 (near) or 1 (far). */
export function portBody(level = 0) {
    const S = new Facets(), near = level === 0, n = near ? 12 : 8;
    const cuts = WINDOWS.flat();
    S.loft(SPINDLE.map(([y, r]) => ring(y, r, n)), SPINDLE.map(r => r[0]), { cuts, inside: (k, t) => [0, t, 0], paint: (k, y0, y1) => {
        const y = (y0 + y1) / 2;
        if (y > WINDOWS[0][0] && y < WINDOWS[0][1]) return near && k % 3 !== 2 ? [V.window, WARM] : [V.dark, MATTE];
        if (y > WINDOWS[1][0] && y < WINDOWS[1][1]) return [V.deck, GLOW];
        if (y < -.3 && y > -.36) return [V.band, PLATE];
        return [shade(k % 2 ? V.hull : V.plate, k, Math.round(y * 20)), PAINT];
    } });
    // The pier of the cruiser: a long beam with a band of orange marks, a cross cradle and a docking collar.
    beam(S, 0, .18, PIER_TIP - .02, 0, .028, .022, k => [k === 4 ? V.plate : shade(V.hull, k, 3), PAINT]);
    if (near) for (let r = .3; r < PIER_TIP - .05; r += .12) beam(S, 0, r, r + .035, .0, .031, .025, () => [V.mark, PAINT]);
    S.box([-.16, -.02, PIER_TIP - .055], [.16, .02, PIER_TIP - .015], V.steel, STEEL);
    S.box([-.035, -.03, PIER_TIP - .02], [.035, .03, PIER_TIP], V.plate, PLATE);
    // The arms, each with a cradle across its tip.
    for (const a of ARMS) {
        beam(S, a, .17, ARM_TIP, ARM_Y, .022, .018, k => [shade(V.hull, k, Math.round(a * 10)), PAINT]);
        beam(S, a, ARM_TIP - .03, ARM_TIP, ARM_Y, .09, .014, () => [V.steel, STEEL]);
        if (near) for (const s of [-1, 1]) { const p = at(a, ARM_TIP - .06, ARM_Y, s * .09); S.box([p[0] - .012, ARM_Y - .02, p[2] - .012], [p[0] + .012, ARM_Y + .02, p[2] + .012], V.dark, MATTE); }
    }
    // Radiators on the reactor stack: four vertical vanes, dark, with a hot edge.
    for (let k = 0; k < 4; k++) {
        const a = Math.PI / 4 + k * Math.PI / 2, c = across(a), t = .006, P = (r, y, s) => { const p = at(a, r, y); return [p[0] + c[0] * s, y, p[2] + c[2] * s]; };
        const mid = at(a, .24, -.29);
        for (const s of [t, -t]) S.poly([P(.11, -.38, s), P(.37, -.34, s), P(.37, -.22, s), P(.11, -.2, s)], V.radiator, MATTE, P(.24, -.29, -s * 4));
        S.poly([P(.37, -.34, t), P(.37, -.34, -t), P(.37, -.22, -t), P(.37, -.22, t)], V.heat, HEAT, mid);
        S.poly([P(.11, -.38, t), P(.37, -.34, t), P(.37, -.34, -t), P(.11, -.38, -t)], V.radiator, MATTE, mid);
        S.poly([P(.11, -.2, t), P(.11, -.2, -t), P(.37, -.22, -t), P(.37, -.22, t)], V.radiator, MATTE, mid);
    }
    // The mast with its dish.
    S.box([-.008, .5, -.008], [.008, .66, .008], V.steel, STEEL);
    if (near) S.box([-.04, .56, -.004], [.04, .6, .004], V.plate, PLATE);
    // The cargo ring under the arms, on six struts: dark, with orange marks.
    const N = near ? 24 : 12, rr = .03, cargo = [];
    for (let j = 0; j <= N; j++) { const t = j / N * 2 * Math.PI; cargo.push(Array.from({ length: 6 }, (_, m) => { const f = (m + .5) * Math.PI / 3, R = CARGO_R + rr * Math.cos(f); return [R * Math.sin(t), CARGO_Y + rr * Math.sin(f), R * Math.cos(t)]; })); }
    S.loft(cargo, cargo.map((_, j) => j), { inside: (k, t) => { const a = t / N * 2 * Math.PI; return [CARGO_R * Math.sin(a), CARGO_Y, CARGO_R * Math.cos(a)]; }, paint: (k, t0) => Math.floor(t0 + 1e-6) % 4 === 0 ? [V.mark, PAINT] : [shade(V.band, k, Math.floor(t0)), PLATE] });
    for (let k = 0; k < 6; k++) beam(S, k * Math.PI / 3 + Math.PI / 6, .1, CARGO_R - rr, CARGO_Y, .012, .012, () => [V.steel, STEEL]);
    // Two wings of solar cells over the ring, across the pier: blue cells between steel frames.
    for (const side of [-1, 1]) {
        beam(S, side * Math.PI / 2, .13, .8, WING_Y, .008, .008, () => [V.steel, STEEL]);
        const cells = near ? 8 : 2;
        for (let q = 0; q < cells; q++) for (const w of [-1, 1]) {
            const r0 = .2 + q * .6 / cells + .006, r1 = .2 + (q + 1) * .6 / cells - .006, z0 = w > 0 ? .012 : -.13, z1 = w > 0 ? .13 : -.012;
            S.slab([[side * r0, WING_Y, z0], [side * r1, WING_Y, z0], [side * r1, WING_Y, z1], [side * r0, WING_Y, z1]], .006, shade(V.cells, q, w), CELL);
        }
    }
    // Dishes on the command deck.
    if (near) for (const a of [Math.PI * .75, -Math.PI * .75]) { const p = at(a, .14, .44); S.box([p[0] - .006, .43, p[2] - .006], [p[0] + .006, .47, p[2] + .006], V.steel, STEEL); S.loft([ring(.47, .01, 8).map(q => [q[0] + p[0], q[1], q[2] + p[2]]), ring(.49, .045, 8).map(q => [q[0] + p[0], q[1], q[2] + p[2]])], [0, 1], { inside: () => [p[0], .52, p[2]], paint: () => [V.steel, STEEL] }); }
    return S.mesh();
}

/** The habitation ring with its four spokes, turned by the scene about the spindle: a torus of octagonal section
 * with a row of lit windows outside. */
export function portRing(level = 0) {
    const S = new Facets(), near = level === 0, N = near ? 48 : 24, r = .05, rings = [];
    for (let j = 0; j <= N; j++) { const t = j / N * 2 * Math.PI; rings.push(Array.from({ length: 8 }, (_, m) => { const f = (m + .5) * Math.PI / 4, R = RING_R + r * Math.cos(f); return [R * Math.sin(t), RING_Y + r * Math.sin(f), R * Math.cos(t)]; })); }
    S.loft(rings, rings.map((_, j) => j), { inside: (k, t) => { const a = t / N * 2 * Math.PI; return [RING_R * Math.sin(a), RING_Y, RING_R * Math.cos(a)]; }, paint: (k, t0) => {
        const j = Math.floor(t0 + 1e-6);
        if ((k === 0 || k === 7) && near) return j % 2 ? [V.band, PLATE] : k === 0 ? [V.window, WARM] : [V.dark, MATTE];
        if (k === 0 || k === 7) return [V.window, WARM];
        if (k === 3 || k === 4) return [V.dark, MATTE];
        return [shade(V.hull, j, k), PAINT];
    } });
    for (const a of [0, Math.PI / 2, Math.PI, 3 * Math.PI / 2]) beam(S, a + Math.PI / 4, .2, RING_R - r * .8, RING_Y, .014, .014, k => [shade(V.plate, k, 1), PLATE]);
    // Eight pods on the ring, each with a band of windows on its outer face.
    if (near) for (let k = 0; k < 8; k++) beam(S, k * Math.PI / 4, RING_R - .03, RING_R + .075, RING_Y, .045, .035, f => [f === 1 ? V.window : shade(V.plate, k, f), f === 1 ? WARM : PLATE]);
    return S.mesh();
}

/** The berths of the ships: on each side of each arm, a ship lies along the arm with its bow out. */
export const BERTHS = Object.freeze(ARMS.flatMap(a => [-1, 1].map(s => Object.freeze({ a, position: at(a, ARM_TIP - .06, ARM_Y, s * BERTH_SIDE), forward: along(a) }))));

/** The lights of the port, in port units: the colour and the pattern that the scene gives them (src/scene/porto.js,
 * portLights). 'nav' red and green at the tips of the arms, blinking; 'strobe' white at the top and the bottom,
 * flashing twice; 'beacon' amber on the mast; 'approach' the row along the pier of the cruiser, lit in sequence
 * towards its tip; 'flood' soft lights over the berths; 'hub' a red crown round the hub. */
export const PORT_LIGHTS = Object.freeze([
    ...ARMS.map((a, k) => ({ kind: 'nav', position: at(a, ARM_TIP + .01, ARM_Y + .02), color: k % 2 ? [1, .2, .15] : [.2, 1, .45], phase: k * .37 })),
    { kind: 'strobe', position: [0, -.58, 0], color: [1, 1, 1], phase: 0 },
    { kind: 'strobe', position: [0, .68, 0], color: [1, 1, 1], phase: .5 },
    { kind: 'beacon', position: [0, .6, .05], color: [1, .62, .2], phase: 0 },
    ...Array.from({ length: 9 }, (_, k) => ({ kind: 'approach', position: [0, .035, .26 + k * .08], color: [.55, .9, 1], phase: k / 9 })),
    ...[-1, 1].map(s => ({ kind: 'nav', position: [s * .17, .025, PIER_TIP - .035], color: s > 0 ? [.2, 1, .45] : [1, .2, .15], phase: .2 })),
    ...BERTHS.map((b, k) => ({ kind: 'flood', position: [b.position[0], b.position[1] + .05, b.position[2]], color: [1, .86, .62], phase: k * .21 })),
    ...Array.from({ length: 12 }, (_, k) => ({ kind: 'hub', position: ring(.02, .215, 12)[k], color: [1, .25, .2], phase: 0 }))
]);
