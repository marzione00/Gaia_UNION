/** Albatro, the heavy ship of the hangar (1.99.0, src/craft/hangar.js): a broad explorer of 50 m with a lifting body,
 * in the flat facets of the Rondine (src/craft/rondine.js, src/craft/scafi.js). A wide and flat hull with a blunt
 * chisel nose, a panoramic canopy and a dark sensor dome under the nose; on its back a flat radar disc on a pylon,
 * ringed with a green light; short broad wings carrying two large engine nacelles, each with a caret intake, a
 * rectangular nozzle and an upright fin; four thruster plates under the belly. The livery is slate above and near
 * black below, with green seams. The design is original.
 *
 * Units and axes as the Rondine: the bow along +z, the nose at +L/2 and the nozzles at −L/2, the lowest point at y = 0. */
import { METRE } from '../worlds/explorer.js';
import { hull, canopy, wing, fin, engine, intake, exhaust, Facets, PAINT, PLATE, GLOW, GLASS, STEEL, EDGE, MATTE } from './scafi.js';

const L = 50 * METRE, HALF = L / 2;
/** Colours of the livery (linear values for the vertex colour). */
export const ALBATRO_LIVERY = Object.freeze({ hull: [.075, .088, .088, 1], plate: [.055, .064, .064, 1], belly: [.028, .032, .032, 1], edge: [.33, .38, .37, 1], line: [.014, .017, .017, 1], glow: [.3, 1, .45, 1], core: [.72, 1, .8, 1], glass: [.03, .06, .06, 1], steel: [.26, .29, .29, 1], mark: [.5, .57, .55, 1], red: [1, .18, .14, 1], green: [.2, 1, .4, 1], white: [1, 1, 1, 1], intake: [.018, .022, .022, 1] });
const V = ALBATRO_LIVERY;
/** A style for the kit of src/craft/kit.js (legs, ramp and pad). */
export const ALBATRO_STYLE = Object.freeze({ key: 'albatro', name: 'Diomedea', hull: V.hull, dark: V.belly, steel: V.steel, trim: V.edge, accent: V.glow, glass: V.glass, window: [.6, 1, .75, 1], panel: [.03, .1, .06, 1] });
// The hull at its key stations, as the table of the Rondine; the last station is a blunt nose, closed by a plate.
const FUS = [
    [-14.2, .7, 2.9, 2.6, 2.75, 4.1, 1.75, .09, 3.6, .55, 2.6, .05],
    [-10, .8, 3.25, 3.0, 3.1, 4.5, 1.85, .1, 4.0, .4, 3.0, 0],
    [-3, .8, 3.45, 3.1, 3.3, 4.5, 1.9, .1, 4.0, .35, 3.0, 0],
    [3, .75, 3.45, 2.9, 3.28, 4.2, 1.9, .1, 3.7, .4, 2.8, 0],
    [8, .6, 3.2, 2.4, 3.0, 3.4, 1.85, .09, 3.0, .55, 2.2, .1],
    [11.5, .45, 2.75, 1.8, 2.55, 2.5, 1.75, .08, 2.2, .75, 1.6, .3],
    [14, .3, 2.2, 1.1, 2.05, 1.5, 1.6, .06, 1.3, .95, .9, .6],
    [HALF, .1, 1.65, .35, 1.6, .5, 1.45, .02, .4, 1.25, .25, 1.15]
];
const LINES = [-11.8, -7.4, -3, 1.4, 5.6, 9.8], CAN = [[13.6, .4, 0], [12.6, 1.5, .34], [11.0, 1.9, .5], [9.0, 1.95, .52], [7.4, 1.8, .4], [6.2, 1.4, .26], [3, 1.0, .2], [-8, .9, .18], [-12.6, .6, 0]];
/** The two nacelles: middle (x, y), half sizes, and the inner half sizes of their nozzles. */
const NAC = [7.6, 1.55], NAC_SIZE = [1.0, .9], NOZ_IN = [.72, .55];

/** The meshes of the Albatro at level of detail `level` (0 near, 1 far): the hull, its two nozzles and the middle of
 * its nose. */
export function albatroModel(level = 0) {
    const S = new Facets(), near = level === 0;
    const topAt = hull(S, FUS, V, { near, lines: LINES, plates: [[-7.4, 1.4]], axisY: 1.6 });
    canopy(S, CAN, topAt, V, { glassFrom: 6.6, frames: [[10.1, 10.2], [8.2, 8.28]] });
    // The sensor dome under the nose: a faceted half ball of dark glass.
    const dome = [[0, .62], [.35, .58], [.6, .45], [.78, .22], [.82, 0]].map(([y, r]) => [y, r]);
    const DZ = 12.2, DY = .78, rings = dome.map(([dy, r]) => Array.from({ length: 10 }, (_, k) => { const a = k * Math.PI / 5; return [r * Math.cos(a), DY - dy * .8, DZ + r * Math.sin(a)]; }));
    S.loft(rings, dome.map((_, k) => k), { inside: () => [0, DY + .3, DZ], paint: () => [V.glass, GLASS] });
    // The radar disc on its pylon, with a ring of light round its rim.
    const DX = -4.5, top = topAt(0, DX), py = top + .9, R = 2.1;
    S.box([-.16, top - .1, DX - .6], [.16, py, DX + .6], V.steel, STEEL);
    const disc = (y, r) => Array.from({ length: 12 }, (_, k) => { const a = (k + .5) * Math.PI / 6; return [r * Math.cos(a), y, DX + r * Math.sin(a)]; });
    S.loft([disc(py, R * .82), disc(py + .14, R), disc(py + .24, R), disc(py + .4, R * .82)], [0, 1, 2, 3], { inside: () => [0, py + .2, DX], paint: (k, a, b) => (a + b) / 2 > 1 && (a + b) / 2 < 2 ? [V.glow, GLOW] : [V.plate, PLATE] });
    S.poly(disc(py + .4, R * .82), V.hull, PAINT, [0, py, DX]); S.poly(disc(py, R * .82), V.belly, PLATE, [0, py + 1, DX]);
    for (const side of [1, -1]) {
        // Short broad wings out to the nacelles.
        wing(S, side, [{ o: [3.6, 1.7], le: 1.2, te: -9.6, t: .5, p: 3.6 }, { o: [7.2, 1.75], le: -1.6, te: -8.6, t: .42, p: 7.2 }], V, { near, glow: [[4.6, 6.6]], lines: [5.6], elevon: 5.6 });
        // The nacelle: an intake in front, the housing, the nozzle at the stern.
        const nx = side * NAC[0], ny = NAC[1], [w, h] = NAC_SIZE;
        engine(S, nx, ny, [[-.4, w * .86, h * .82], [-3, w, h], [-13.4, w, h], [-HALF, w * .94, h * .94]], V, { inner: NOZ_IN, depth: 1.0, metal: -14.4, near });
        intake(S, [[nx - side * .7, ny + .55, .6], [nx + side * .85, ny + .55, -.2], [nx + side * .75, ny - .6, 0], [nx - side * .7, ny - .6, .8]], [[nx - side * .6, ny + .5, -.6], [nx + side * .6, ny + .5, -.6], [nx + side * .6, ny - .5, -.6], [nx - side * .6, ny - .5, -.6]], V, [nx, ny]);
        // An upright fin on each nacelle, with a light at its top.
        fin(S, side, [{ o: [NAC[0], ny + h - .1], le: -9.0, te: -14.4, t: .22, p: 0 }, { o: [NAC[0], ny + h + 3.0], le: -12.3, te: -14.9, t: .08, p: 3.1 }], [1, 0], V, { near, tip: 2.6, line: 1.3 });
        S.gem([nx, ny + h + 3.05, -14.6], .06, V.white, [0, .4, 3, 4]);
        S.gem([nx + side * (w + .02), ny, -2.5], .07, side > 0 ? V.green : V.red, [0, .4, 3, 4]);
        // Two thruster plates under the belly on each side, with a glowing grille.
        if (near) for (const z of [6.5, -7.5]) { const x0 = side * 1.2, x1 = side * 2.4, y = -.006; S.poly([[x0, y, z - .9], [x1, y, z - .9], [x1, y, z + .9], [x0, y, z + .9]], V.steel, EDGE, [0, 1, z]); S.poly([[x0 + side * .15, y - .004, z - .7], [x1 - side * .15, y - .004, z - .7], [x1 - side * .15, y - .004, z + .7], [x0 + side * .15, y - .004, z + .7]], V.intake, MATTE, [0, 1, z]); }
    }
    return { mesh: S.mesh(), nozzles: [[NAC[0], NAC[1], -HALF], [-NAC[0], NAC[1], -HALF]], nose: [0, 1.45, HALF] };
}
/** The exhaust of the Albatro: green glow round a pale core, as wide as its nozzles. */
export const albatroExhaust = (level = 0) => exhaust(level, NOZ_IN[0] / NOZ_IN[1], [.4, 1, .55, 1], [.85, 1, .9, 1], .55);
