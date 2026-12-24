/** Small functions shared by the map of the biomes. */

export const smooth = (a, b, x) => {
    const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
    return t * t * (3 - 2 * t);
};

export const mix = (a, b, t) => a.map((x, i) => x + (b[i] - x) * t);

export const gauss = (d, w) => Math.exp(-(d * d) / (w * w));

/** Integer hash of three numbers to [0, 1). */
export function hash3(a, b, c) {
    let h = (Math.imul(a | 0, 0x27d4eb2d) ^ Math.imul(b | 0, 0x165667b1) ^ Math.imul(c | 0, 0x9e3779b1)) >>> 0;
    h = Math.imul(h ^ (h >>> 15), 0x85ebca6b);
    h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}
