/** The stones on the ground, in tiles. */
import { biomeWeight } from '../biomes.js';
import { hash3, mix } from './noise.js';

/** Side of a chunk of rocks, and the greatest number of rocks in one. */
export const CHUNK = 64,
    CHUNK_MOST = 64;

/** Rocks of the chunk (ci, cj) of surface s, beyond the square of the stations (1.71.0): 64 candidate points
 * from a hash of the chunk, each kept with the share of rocks of the biomes there (rocks[0] / 64), on dry
 * ground and away from the sites of the zone (1.73.0, s.siteClear); the biome with most weight gives size, shape
 * and colour. Three lists of instances of 8 numbers (x, y, z, size, r, g, b, heading): boulders, slabs and spires. */
export function chunkRocks(s, ci, cj) {
    const F = s.field,
        g = s.genome,
        out = [[], [], []];
    if (!F?.biomes) return out;
    const B = F.biomes(),
        seed = g.terrain.seed % 1000003;
    for (let k = 0; k < CHUNK_MOST; k++) {
        const h = q => hash3(ci * 977 + k, cj * 991 + q, seed),
            x = (ci + h(1)) * CHUNK,
            z = (cj + h(2)) * CHUNK;
        if (Math.max(Math.abs(x), Math.abs(z)) <= 120) continue;
        const w = B.weights(x, z);
        let want = 0,
            top = 0;
        for (let t = 0; t < B.types.length; t++) {
            want += w[t] * B.types[t].rocks[0];
            if (w[t] > w[top]) top = t;
        }
        if (h(3) * CHUNK_MOST >= want * biomeWeight(Math.hypot(x, z))) continue;
        if (s.siteClear?.(x, z, 2)) continue;
        const y = s.heightAt(x, z);
        if (s.seaY !== null && y < s.seaY - 0.2) continue;
        const b = B.types[top],
            [, size, shares] = b.rocks,
            sum = shares[0] + shares[1] + shares[2],
            u = h(4) * sum,
            shape = u < shares[0] ? 0 : u < shares[0] + shares[1] ? 1 : 2;
        const sc = size * (0.45 + 1.9 * h(5) * h(5)),
            lit = 0.55 + 0.4 * h(6),
            c = (b.tone ? mix(g.palette.rock, b.tone, 0.35) : g.palette.rock).map(v => v * lit);
        out[shape].push(x, y - 0.25 * sc, z, sc, c[0], c[1], c[2], h(7) * 6.283);
    }
    return out;
}
