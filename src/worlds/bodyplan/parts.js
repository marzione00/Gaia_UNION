/** What the bodies share: vectors, levels of detail and the joining of their pieces. */
import { V3 } from '../organic.js';

export const { add, mul, cross, unit } = V3,
    TAU = Math.PI * 2;

/** Detail of the two levels: segments of the spheres and sides of the tubes, and the share of repeated parts. */
export const LEVELS = Object.freeze([
    { sphere: [9, 6], tiny: [5, 3], wide: [18, 8], mid: [12, 6], tube: 6, share: 1 },
    { sphere: [6, 4], tiny: [4, 2], wide: [10, 4], mid: [7, 3], tube: 3, share: 0.5 }
]);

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

export const shade = (c, k) => [...c.slice(0, 3).map(x => Math.max(0, Math.min(1, x * k))), 1];
