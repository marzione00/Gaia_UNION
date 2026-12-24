/** Crystals and traces of life: crystals, stromatolites, petrified forest. */
import { cross, unit } from '../../craft/kit.js';
import { lump, mix, surf, tint } from './parts.js';

/** Crystals and traces of life: crystals, stromatolites, petrified forest. */
export const crystalModels = {
    cristalli(k, { o, r, level, ground, rock, block }) {
        const q = o.seed % 43,
            clusters = 2 + Math.floor(r() * 3),
            body = [0.9, 0.89, 0.84, 1],
            tip = [0.97, 0.97, 0.95, 1];
        for (let cI = 0; cI < clusters; cI++) {
            const ca = r() * Math.PI * 2,
                cd = cI ? 5 + r() * o.r * 0.45 : 0,
                cx = Math.cos(ca) * cd,
                cz = Math.sin(ca) * cd,
                g = ground(cx, cz),
                n = 5 + Math.floor(r() * 7);
            for (let j = 0; j < n; j++) {
                const L = o.longest * (cI === 0 && j === 0 ? 1 : 0.3 + r() * 0.6),
                    th = Math.max(0.25, L * (0.07 + r() * 0.04)),
                    az = r() * Math.PI * 2,
                    tilt = 0.15 + r() * 0.75;
                const d = [Math.sin(tilt) * Math.cos(az), Math.cos(tilt), Math.sin(tilt) * Math.sin(az)],
                    e1 = unit(cross(d, [0, 0, 1])),
                    e2 = cross(d, e1);
                const b0 = [cx + d[0] * -1 + (r() - 0.5) * 1.2, g + d[1] * -1, cz + d[2] * -1 + (r() - 0.5) * 1.2],
                    ring = (t, rr) =>
                        Array.from({ length: 6 }, (_, s) => {
                            const a = (s / 6) * Math.PI * 2 + j;
                            return [
                                b0[0] + d[0] * t + (e1[0] * Math.cos(a) + e2[0] * Math.sin(a)) * rr,
                                b0[1] + d[1] * t + (e1[1] * Math.cos(a) + e2[1] * Math.sin(a)) * rr,
                                b0[2] + d[2] * t + (e1[2] * Math.cos(a) + e2[2] * Math.sin(a)) * rr
                            ];
                        });
                const lo = ring(0, th),
                    hi = ring(L * 0.84, th),
                    apex = [b0[0] + d[0] * L, b0[1] + d[1] * L, b0[2] + d[2] * L],
                    shade = 0.92 + 0.08 * Math.sin(j + q);
                k.kind = 4;
                k.paint([1, 1, 1, 1], 0.05, 0.12, level ? 0 : 0.05);
                for (let s = 0; s < 6; s++) {
                    const t = (s + 1) % 6;
                    k.quad(lo[s], lo[t], hi[t], hi[s], tint(body, shade - 0.06 * (s % 2)));
                    k.tri(hi[s], hi[t], apex, tip);
                }
            }
            k.kind = 0;
            k.paint([1, 1, 1, 1], 0, 0.9);
            lump(k, [cx, g - 0.2, cz], [3 + r(), 0.9, 2.6 + r()], q + cI, 0.3, () => tint(rock, 0.7), level, ca);
            block(cx, cz, 2.6);
        }
    },
    stromatoliti(k, { s, o, r, level, ground }) {
        const q = o.seed % 23,
            light = [0.74, 0.7, 0.6, 1],
            dark = [0.5, 0.45, 0.37, 1],
            mat = [0.27, 0.31, 0.16, 1],
            spots = [];
        for (let t = 0; t < 600 && spots.length < o.count; t++) {
            const a = r() * Math.PI * 2,
                d = Math.sqrt(r()) * o.r * 0.8,
                x = Math.cos(a) * d,
                z = Math.sin(a) * d;
            if (spots.some(p => Math.hypot(p[0] - x, p[1] - z) < 2.4)) continue;
            spots.push([x, z]);
        }
        spots.forEach(([x, z], j) => {
            const rb = 0.5 + r() * 0.9,
                H = o.tallest * (j === 0 ? 1 : 0.4 + r() * 0.6),
                column = r() < 0.4,
                g = ground(x, z),
                w = q + j;
            k.paint([1, 1, 1, 1], 0, 0.8);
            surf(
                k,
                level ? 7 : 14,
                level ? 3 : 8,
                (u, v) => {
                    const a = u * Math.PI * 2,
                        y = -0.4 + v * (H + 0.4),
                        f = Math.max(0, y / H),
                        rr =
                            rb *
                            (column
                                ? (f < 0.8 ? 1 - 0.1 * f : Math.sqrt(Math.max(0, 1 - ((f - 0.8) / 0.2) ** 2))) * 1
                                : Math.sqrt(Math.max(0, 1 - f * f))) *
                            (1 + 0.06 * Math.sin(a * 5 + w));
                    return [x + Math.cos(a) * rr, g + y, z + Math.sin(a) * rr];
                },
                (u, v, p) => {
                    const f = (p[1] - g) / H;
                    return f > 0.86 ? mat : mix(light, dark, 0.5 + 0.5 * Math.sin(p[1] * 18 + w));
                },
                (u, v, p) => [p[0] - x, p[1] - g, p[2] - z],
                true
            );
        });
    },
    fossili(k, { o, r, level, ground, block }) {
        const q = o.seed % 17,
            palettes = [
                [0.62, 0.25, 0.18],
                [0.75, 0.58, 0.3],
                [0.42, 0.28, 0.36],
                [0.45, 0.33, 0.24],
                [0.17, 0.14, 0.13]
            ];
        const logs = [];
        for (let t = 0; t < 300 && logs.length < o.count; t++) {
            const a = r() * Math.PI,
                d = Math.sqrt(r()) * o.r * 0.7,
                cx = Math.cos(r() * 6.283) * d,
                cz = Math.sin(r() * 6.283) * d,
                L = o.longest * (logs.length ? 0.45 + r() * 0.5 : 1);
            if (logs.some(l => Math.hypot(l.cx - cx, l.cz - cz) < (l.L + L) * 0.35)) continue;
            logs.push({ a, cx, cz, L, rad: 0.45 + r() * 0.45 });
        }
        logs.forEach((l, j) => {
            const dir = [Math.cos(l.a), Math.sin(l.a)],
                side = [-dir[1], dir[0]],
                pa = palettes[(j + q) % 5],
                pb = palettes[(j * 3 + q + 1) % 5],
                parts = 3 + Math.floor(r() * 4),
                gap = 0.18;
            for (let s2 = 0; s2 < parts; s2++) {
                const t0 = -l.L / 2 + (s2 * l.L) / parts + gap / 2,
                    t1 = -l.L / 2 + ((s2 + 1) * l.L) / parts - gap / 2,
                    off = (r() - 0.5) * 0.12,
                    rad = l.rad * (1 - 0.25 * (s2 / parts));
                const at = t => [l.cx + dir[0] * t + side[0] * off, l.cz + dir[1] * t + side[1] * off],
                    gy = t => {
                        const [x, z] = at(t);
                        return ground(x, z) + rad * 0.38;
                    };
                k.paint([1, 1, 1, 1], 0.05, 0.4);
                surf(
                    k,
                    level ? 7 : 14,
                    level ? 2 : 3,
                    (u, v) => {
                        const th = u * Math.PI * 2,
                            t = t0 + v * (t1 - t0),
                            [x, z] = at(t),
                            rr = rad * (1 + 0.05 * Math.sin(th * 9 + t * 2 + q));
                        return [
                            x + side[0] * Math.cos(th) * rr,
                            gy(t) + Math.sin(th) * rr,
                            z + side[1] * Math.cos(th) * rr
                        ];
                    },
                    (u, v, p) => {
                        const c = mix(
                            [...pa, 1],
                            [...pb, 1],
                            0.5 + 0.5 * Math.sin(u * 12 + p[0] * 0.7 + p[2] * 0.5 + q)
                        );
                        return tint(c, 0.85 + 0.15 * Math.sin(u * 40));
                    },
                    (u, v, p) => {
                        const t = t0 + v * (t1 - t0),
                            [x, z] = at(t);
                        return [p[0] - x, p[1] - gy(t), p[2] - z];
                    },
                    true
                );
                // The broken ends show the rings of growth, now in coloured quartz.
                for (const t of [t0, t1]) {
                    const [x, z] = at(t),
                        y = gy(t),
                        n = [dir[0] * (t === t0 ? -1 : 1), 0, dir[1] * (t === t0 ? -1 : 1)];
                    surf(
                        k,
                        level ? 7 : 14,
                        level ? 2 : 3,
                        (u, v) => {
                            const th = u * Math.PI * 2,
                                rr = rad * v;
                            return [
                                x + side[0] * Math.cos(th) * rr,
                                y + Math.sin(th) * rr,
                                z + side[1] * Math.cos(th) * rr
                            ];
                        },
                        (u, v) => mix([...pa, 1], [...pb, 1], 0.5 + 0.5 * Math.sin(v * 22)),
                        () => n,
                        true
                    );
                }
                if (s2 % 2 === 0) {
                    const [x, z] = at((t0 + t1) / 2);
                    block(x, z, rad * 1.2);
                }
            }
        });
        // Stumps still upright.
        for (let j = 0; j < 2; j++) {
            const a = r() * Math.PI * 2,
                d = o.r * (0.3 + r() * 0.4),
                x = Math.cos(a) * d,
                z = Math.sin(a) * d,
                H = 0.6 + r() * 0.8,
                rr = 0.6 + r() * 0.4,
                g = ground(x, z),
                pa = palettes[(j + 2) % 5];
            surf(
                k,
                level ? 7 : 14,
                2,
                (u, v) => {
                    const th = u * Math.PI * 2,
                        y = -0.3 + v * (H + 0.3) - (v === 1 ? 0.15 * Math.sin(th * 2) : 0);
                    return [x + Math.cos(th) * rr, g + y, z + Math.sin(th) * rr];
                },
                () => [...pa, 1],
                (u, v, p) => [p[0] - x, 0, p[2] - z],
                true
            );
            block(x, z, rr);
        }
    }
};
