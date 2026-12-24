/** Heat from below: chimneys, springs, travertine, lava lakes. */
import { lump, mix, surf, tint, wave } from './parts.js';
import { smooth } from './relief.js';

/** Heat from below: chimneys, springs, travertine, lava lakes. */
export const heatModels = {
    camini(k, { o, r, level, local, ground, rock, soil, block }) {
        const q = o.seed % 89,
            tuff = mix(rock, [0.84, 0.72, 0.58, 1], 0.6),
            cap = mix(rock, [0.36, 0.28, 0.24, 1], 0.5),
            light = mix(tuff, [0.96, 0.9, 0.8, 1], 0.35),
            dark = mix(tuff, [0.78, 0.5, 0.38, 1], 0.35),
            dust = soil(0, 0),
            spots = [];
        for (let t = 0; t < 400 && spots.length < o.count; t++) {
            const a = r() * Math.PI * 2,
                d = Math.sqrt(r()) * o.r * 0.78,
                x = Math.cos(a) * d,
                z = Math.sin(a) * d;
            if (spots.some(s => Math.hypot(s[0] - x, s[1] - z) < 4.2)) continue;
            spots.push([x, z]);
        }
        spots.forEach(([x, z], j) => {
            const H = o.tallest * (j === 0 ? 1 : 0.45 + r() * 0.5),
                rb = H * (0.14 + r() * 0.05),
                g = ground(x, z),
                w = q + j * 13;
            k.paint([1, 1, 1, 1], 0, 0.92);
            surf(
                k,
                level ? 7 : 14,
                level ? 5 : 16,
                (u, v) => {
                    const a = u * Math.PI * 2,
                        y = -1 + v * (H + 1),
                        f = y / H,
                        flare = 1 + 1.1 * (1 - smooth(0, 0.22, f)),
                        knob =
                            0.18 * wave(w, Math.cos(a) * 2.4, y * 0.7, Math.sin(a) * 2.4) +
                            0.08 * wave(w + 4, Math.cos(a) * 5, y * 1.6, Math.sin(a) * 5);
                    const rr =
                        rb *
                        flare *
                        (1 - 0.38 * f) *
                        (1 - 0.32 * smooth(0.76, 0.95, f)) *
                        (1 +
                            0.06 * Math.sign(Math.sin(y * 1.9 + w)) +
                            0.05 * Math.sin(y * 5.3 + w) +
                            knob -
                            0.1 * Math.abs(Math.sin(a * 4 + y * 0.3 + w)) ** 4);
                    const wx = rb * 0.3 * Math.sin(y * 0.45 + w),
                        wz = rb * 0.3 * Math.cos(y * 0.37 + w * 1.3);
                    return [x + wx * f + Math.cos(a) * rr, g + y, z + wz * f + Math.sin(a) * rr];
                },
                (u, v, p) => {
                    const b = Math.sin(p[1] * 1.9 + w) + 0.4 * wave(w, p[0], p[1] * 0.3, p[2]);
                    const c = b > 0.5 ? light : b < -0.4 ? dark : tuff;
                    return mix(c, dust, Math.max(0, 1 - (p[1] - g) / 2.5) * 0.55);
                },
                (u, v, p) => [
                    p[0] - x - rb * 0.3 * Math.sin((p[1] - g) * 0.45 + w) * Math.max(0, (p[1] - g) / H),
                    0,
                    p[2] - z - rb * 0.3 * Math.cos((p[1] - g) * 0.37 + w * 1.3) * Math.max(0, (p[1] - g) / H)
                ],
                true
            );
            const top = rb * 0.62 * 0.7;
            lump(
                k,
                [x + rb * 0.3 * Math.sin(H * 0.45 + w), g + H + top * 0.2, z + rb * 0.3 * Math.cos(H * 0.37 + w * 1.3)],
                [top * 2.3, top * 0.5, top * 2],
                w,
                0.3,
                (u2, v2, p) => tint(cap, 0.9 + 0.2 * wave(w, p[0], p[1] * 3, p[2])),
                level,
                r() * 6
            );
            // The explorer stops at the foot of each pinnacle.
            if (rb > 0.8) block(x, z, rb * 0.9);
        });
    },
    sorgente(k, { o, r, level, ground, soil }) {
        const R = o.size,
            Ro = R * 2.1,
            q = o.seed % 61,
            yw = -0.35;
        const fingers = a =>
            1 + 0.28 * Math.max(0, Math.sin(a * 3 + q)) ** 3 + 0.12 * Math.max(0, Math.sin(a * 5 - q)) ** 4;
        const bands = [
            [0, [0.02, 0.14, 0.38]],
            [0.5, [0.04, 0.28, 0.5]],
            [0.8, [0.2, 0.52, 0.55]],
            [0.96, [0.36, 0.56, 0.34]],
            [1.06, [0.66, 0.54, 0.12]],
            [1.2, [0.66, 0.3, 0.06]],
            [1.42, [0.42, 0.2, 0.08]],
            [1.75, [0.44, 0.38, 0.32]]
        ];
        const colourAt = (f, x, z) => {
            if (f >= 2.05) return [...soil(x, z), 1];
            let c = bands[0][1];
            for (let j = 1; j < bands.length; j++)
                if (f >= bands[j - 1][0]) {
                    const [a, ca] = bands[j - 1],
                        [b, cb] = bands[j];
                    c = f >= b ? cb : mix(ca, cb, (f - a) / (b - a));
                }
            return f > 1.85 ? mix(c, [...soil(x, z), 1], (f - 1.85) / 0.2) : [...c.slice(0, 3), 1];
        };
        const rings = level
            ? [0.85, 1, 1.05, 1.3, 1.6, 2.1]
            : [0.85, 0.92, 1, 1.03, 1.1, 1.2, 1.32, 1.45, 1.6, 1.75, 1.9, 2.1];
        // The water: flat, glossy, with the colours of depth and of the mats near the edge.
        k.kind = 4;
        k.paint([1, 1, 1, 1], 0, 0.06);
        surf(
            k,
            level ? 20 : 56,
            4,
            (u, v) => {
                const a = u * Math.PI * 2,
                    d = v * R * 0.99;
                return [Math.cos(a) * d, yw, Math.sin(a) * d];
            },
            (u, v) => colourAt(v * 0.99, 0, 0),
            () => [0, 1, 0],
            true
        );
        // The mats and the sinter, on the ground from the edge of the pool out to the apron, with fingers of runoff.
        k.kind = 0;
        k.paint([1, 1, 1, 1], 0, 0.72);
        surf(
            k,
            level ? 20 : 56,
            rings.length - 1,
            (u, v) => {
                const a = u * Math.PI * 2,
                    j = Math.round(v * (rings.length - 1)),
                    f = 1 + (rings[j] - 1) * (rings[j] > 1 ? fingers(a) : 1),
                    d = f * R,
                    x = Math.cos(a) * d,
                    z = Math.sin(a) * d;
                return [x, Math.max(ground(x, z), yw) + 0.05, z];
            },
            (u, v, p) => {
                const a = u * Math.PI * 2,
                    d = Math.hypot(p[0], p[2]) / R,
                    f = d > 1 ? 1 + (d - 1) / fingers(a) : d;
                return colourAt(f, p[0], p[2]);
            },
            () => [0, 1, 0],
            true
        );
        // Low terraces of sinter on the apron.
        for (let j = 0; j < (level ? 4 : 9); j++) {
            const a = r() * Math.PI * 2,
                d = R * (1.15 + r() * 0.6),
                x = Math.cos(a) * d,
                z = Math.sin(a) * d;
            lump(
                k,
                [x, ground(x, z) - 0.1, z],
                [1 + r() * 1.5, 0.22, 0.8 + r()],
                q + j,
                0.25,
                () => [0.8, 0.74, 0.6, 1],
                level,
                a
            );
        }
    },
    travertino(k, { o, r, level, ground }) {
        const gx = ground(6, 0) - ground(-6, 0),
            gz = ground(0, 6) - ground(0, -6),
            dl = Math.hypot(gx, gz) || 1,
            dir = [-gx / dl, -gz / dl],
            side = [-dir[1], dir[0]],
            q = o.seed % 53;
        const cream = [0.9, 0.86, 0.77, 1],
            ochre = [0.8, 0.56, 0.34, 1],
            brown = [0.55, 0.38, 0.26, 1],
            pool = [0.5, 0.78, 0.8, 1];
        // The basins first, so the chain is centred on the place.
        const sizes = Array.from({ length: o.count }, () => 2.6 + r() * 1.8),
            total = sizes.reduce((a, b) => a + b * 1.45, 0),
            basins = [];
        let along = -total / 2;
        for (let j = 0; j < o.count; j++) {
            const b = sizes[j],
                lat = Math.sin(j * 1.7 + q) * 3.2,
                cx = dir[0] * along + side[0] * lat,
                cz = dir[1] * along + side[1] * lat;
            basins.push({ b, cx, cz, top: ground(cx, cz) + 0.55, w: q + j * 7 });
            along += b * 1.45;
        }
        // An apron of travertine over the slope, mottled with the colours of the iron and of the microbial mats.
        const len = total / 2 + 6,
            wide = 9;
        k.paint([1, 1, 1, 1], 0, 0.8);
        surf(
            k,
            level ? 10 : 30,
            level ? 4 : 10,
            (u, v) => {
                const a = (u - 0.5) * 2 * len,
                    b = (v - 0.5) * 2 * wide * (1 - 0.35 * Math.abs(u - 0.5) * 2),
                    x = dir[0] * a + side[0] * b,
                    z = dir[1] * a + side[1] * b;
                return [x, ground(x, z) + 0.04, z];
            },
            (u, v, p) => {
                const e = Math.max(Math.abs(u - 0.5), Math.abs(v - 0.5)) * 2,
                    m = wave(q, p[0] * 0.4, 0, p[2] * 0.4);
                return mix(mix(cream, ochre, 0.3 + 0.3 * m), brown, smooth(0.75, 1, e) * 0.6);
            },
            () => [0, 1, 0]
        );
        for (const B of basins) {
            const { b, cx, cz, top, w } = B,
                edge = a =>
                    b * (1 + 0.13 * Math.sin(5 * a + w) + 0.07 * Math.sin(9 * a + 2 * w) + 0.04 * Math.sin(17 * a - w));
            // The lip: under the water inside, a scalloped crest, and outside a curtain of small vertical ribs down to
            // the ground, tinted by the iron where the water runs over it.
            const prof = [
                [0.82, -0.35],
                [0.96, 0.04],
                [1, 0.14],
                [1.05, 0.06],
                [1.1, -0.25],
                [1.18, -9]
            ];
            k.kind = 0;
            k.paint([1, 1, 1, 1], 0, 0.74);
            surf(
                k,
                level ? 14 : 44,
                prof.length - 1,
                (u, v) => {
                    const a = u * Math.PI * 2,
                        j = Math.round(v * (prof.length - 1)),
                        [f, h] = prof[j],
                        rib = j >= 3 ? 1 + 0.035 * Math.sin(a * 38 + w) : 1,
                        d = edge(a) * f * rib,
                        x = cx + Math.cos(a) * d,
                        z = cz + Math.sin(a) * d;
                    return [x, h < -5 ? Math.min(top - 0.3, ground(x, z) - 0.3) : top + h, z];
                },
                (u, v, p) => {
                    const a = u * Math.PI * 2,
                        run = Math.max(0, Math.sin(a * 23 + w)) ** 5;
                    return v > 0.55
                        ? mix(mix(cream, ochre, 0.25 + 0.5 * run), brown, run * 0.3)
                        : mix(cream, ochre, 0.08 + 0.1 * Math.max(0, Math.sin(a * 7 + w)));
                },
                (u, v, p) => [p[0] - cx, v > 0.3 ? 0 : 1.5, p[2] - cz],
                true
            );
            k.kind = 4;
            k.paint([1, 1, 1, 1], 0, 0.05);
            surf(
                k,
                level ? 14 : 44,
                3,
                (u, v) => {
                    const a = u * Math.PI * 2,
                        d = v * edge(a) * 0.92;
                    return [cx + Math.cos(a) * d, top - 0.06, cz + Math.sin(a) * d];
                },
                (u, v) => mix(mix(pool, [0.66, 0.86, 0.84, 1], v * 0.6), cream, Math.max(0, v - 0.85) * 3),
                () => [0, 1, 0],
                true
            );
        }
    },
    lava(k, { o, r, level, ground, rock, block }) {
        const R = o.size,
            q = o.seed % 13,
            floor = -o.depth + 0.6,
            rl = R - 2.4,
            hot = [0.82, 0.17, 0.02, 1],
            crust = [0.08, 0.07, 0.07, 1],
            c = 2.3;
        k.kind = 4;
        k.paint([1, 1, 1, 1], 0, 0.5, 0.55);
        surf(
            k,
            level ? 20 : 48,
            3,
            (u, v) => {
                const a = u * Math.PI * 2,
                    d = v * rl;
                return [Math.cos(a) * d, floor, Math.sin(a) * d];
            },
            (u, v) => mix(hot, [1, 0.55, 0.12, 1], 0.25 + 0.25 * Math.sin(u * 31 + q) + 0.2 * Math.sin(v * 9 + u * 13)),
            () => [0, 1, 0],
            true
        );
        // Plates of crust, with glowing cracks between them.
        k.kind = 0;
        k.paint([1, 1, 1, 1], 0, 0.92);
        const rows = Math.ceil(rl / (c * 0.866)) + 1;
        for (let j = -rows; j <= rows; j++)
            for (let i = -rows; i <= rows; i++) {
                // Irregular plates: the corners of the hexagons move by an amount that depends on where they are, so
                // neighbouring plates keep matching edges, and each plate shrinks a little towards its middle,
                // leaving narrow glowing cracks.
                const odd = ((j % 2) + 2) % 2,
                    cx = (i + odd * 0.5) * c,
                    cz = j * c * 0.866;
                if (
                    Math.hypot(cx, cz) > rl - 1 ||
                    (((i * 31 + j * 17 + q) % 9) + 9) % 9 < 1 ||
                    (level && (((i + j) % 2) + 2) % 2)
                )
                    continue;
                const R3 = c / Math.sqrt(3),
                    jit = (x, z) => {
                        const h1 = Math.sin(x * 12.99 + z * 78.23 + q) * 43758.5,
                            h2 = Math.sin(x * 39.35 + z * 11.13 - q) * 24634.6;
                        return [(h1 - Math.floor(h1) - 0.5) * c * 0.32, (h2 - Math.floor(h2) - 0.5) * c * 0.32];
                    };
                const poly = Array.from({ length: 6 }, (_, s2) => {
                    const a = (s2 / 6) * Math.PI * 2 + Math.PI / 6,
                        vx = Math.round((cx + Math.cos(a) * R3) * 100) / 100,
                        vz = Math.round((cz + Math.sin(a) * R3) * 100) / 100,
                        [jx, jz] = jit(vx, vz);
                    return [cx + (vx + jx - cx) * 0.88, cz + (vz + jz - cz) * 0.88];
                });
                const top = floor + 0.14 + 0.06 * Math.sin(i * 1.3 + j),
                    low = floor - 0.05;
                for (let s2 = 1; s2 < 5; s2++)
                    k.tri(
                        [poly[0][0], top, poly[0][1]],
                        [poly[s2 + 1][0], top, poly[s2 + 1][1]],
                        [poly[s2][0], top, poly[s2][1]],
                        tint(crust, 1 + 0.25 * Math.sin(i + j))
                    );
                for (let s2 = 0; s2 < 6; s2++) {
                    const t = (s2 + 1) % 6;
                    k.quad(
                        [poly[t][0], low, poly[t][1]],
                        [poly[s2][0], low, poly[s2][1]],
                        [poly[s2][0], top, poly[s2][1]],
                        [poly[t][0], top, poly[t][1]],
                        [0.3, 0.1, 0.05, 1]
                    );
                }
            }
        // Spatter and blocks of cooled lava on the rim.
        for (let j = 0; j < (level ? 8 : 20); j++) {
            const a = r() * Math.PI * 2,
                d = R + 1.5 + r() * 4,
                x = Math.cos(a) * d,
                z = Math.sin(a) * d,
                sz = 0.4 + r() * 1.1;
            k.paint([1, 1, 1, 1], 0, 0.9);
            lump(
                k,
                [x, ground(x, z) + sz * 0.3, z],
                [sz * 1.3, sz * 0.7, sz],
                q + j,
                0.35,
                () => tint(rock, 0.45),
                level,
                a
            );
        }
        block(0, 0, R - 1.2);
    }
};
