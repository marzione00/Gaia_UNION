/** Pieces shared by the bodies: spheres, blobs, leaves, and the levels of detail. */
import { tubePath } from '../../education/geometry.js';
import { sphereMesh } from '../../renderer.js';
import { shaped } from '../geometry.js';
import { V3, WHITE } from '../organic.js';

export const { add, mul, cross, unit } = V3,
    TAU = Math.PI * 2;

/** Detail of the two levels: segments of the spheres and sides of the tubes, and the share of repeated parts. */
export const LEVELS = Object.freeze([
    { sphere: [9, 6], small: [6, 4], tiny: [5, 3], wide: [18, 8], mid: [12, 6], tube: 6, share: 1 },
    { sphere: [6, 4], small: [4, 2], tiny: [4, 2], wide: [10, 4], mid: [7, 3], tube: 3, share: 0.5 }
]);

const spheres = new Map(),
    sphere = (u, v) =>
        spheres.get(u * 100 + v) || (spheres.set(u * 100 + v, sphereMesh(u, v)), spheres.get(u * 100 + v));

export const round = x => Math.round(x * 1000) / 1000;

/** Meshes of 12 floats per vertex joined in one, with typed arrays. */
export function merge(parts) {
    let nv = 0,
        ni = 0;
    for (const p of parts) {
        nv += p.v.length;
        ni += p.i.length;
    }
    const v = new Float32Array(nv),
        i = new Uint32Array(ni);
    let ov = 0,
        oi = 0;
    for (const p of parts) {
        v.set(p.v, ov);
        const base = ov / 12;
        for (let k = 0; k < p.i.length; k++) i[oi + k] = p.i[k] + base;
        ov += p.v.length;
        oi += p.i.length;
    }
    return { v, i, stride: 12 };
}

const tube = (points, r, sides, color) => shaped(tubePath(points, r, sides), { color });

const blob = (L, scale, move, color, turn = 0, tilt = 0, small = false) =>
    shaped(sphere(...(typeof small === 'string' ? L[small] : small ? L.small : L.sphere)), {
        scale,
        move,
        turn,
        tilt,
        color
    });

/** Leaf of length `length` from point `at`, raised by `-tilt` (lowered when `tilt` is positive), turned by `turn`. */
const leaf = (L, length, width, tilt, turn, at) =>
    shaped(shaped(sphere(...L.small), { scale: [width, 0.035, length / 2], move: [0, 0, length / 2] }), {
        tilt,
        turn,
        move: at,
        color: WHITE
    });

const count = (n, L) => Math.max(1, Math.round(n * L.share));

export const shade = (c, k) => [...c.slice(0, 3).map(x => Math.max(0, Math.min(1, x * k))), 1];
