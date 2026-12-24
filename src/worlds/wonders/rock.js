/** Rock and wind: arches, craters, monoliths, balanced boulders, dunes. */
import { cross, sub, unit } from '../../craft/kit.js';
import { lump, mix, surf, tint, wave } from './parts.js';
import { duneAt, dunesOf, smooth } from './relief.js';

/** Rock and wind: arches, craters, monoliths, balanced boulders, dunes. */
export const rockModels = {
    arco(k, { s, o, r, level, local, ground, rock, soil, block }) {
        const L = o.span,
            H = o.height,
            T = o.thick,
            [ax, az] = local(-L / 2, 0),
            [bx, bz] = local(L / 2, 0),
            gA = ground(ax, az),
            gB = ground(bx, bz),
            q = o.seed % 97,
            dust = soil(0, 0);
        const dark = ['volcanic', 'barren'].includes(s.genome.family),
            base = mix(rock, dark ? [0.36, 0.33, 0.31, 1] : [0.7, 0.5, 0.37, 1], dark ? 0.3 : 0.5),
            light = mix(base, [0.92, 0.84, 0.72, 1], 0.3),
            deep = tint(base, 0.62);
        const centre = t => {
            const e = Math.abs(2 * t - 1),
                y = e <= 1 ? H * Math.pow(Math.max(0, 1 - Math.pow(e, 2.4)), 1 / 1.6) : -(e - 1) * H * 4;
            const [x, z] = local((t - 0.5) * L, T * 0.25 * wave(q, t * 3, 0, 1));
            return [x, gA + (gB - gA) * t + y, z];
        };
        const side3 = (() => {
                const [lx, lz] = local(0, 1);
                return [lx, 0, lz];
            })(),
            frame = t => {
                const p = centre(t),
                    tg = unit(sub(centre(t + 0.01), centre(t - 0.01)));
                return [p, unit(cross(side3, tg))];
            };
        k.paint([1, 1, 1, 1], 0, 0.9);
        // A fin of layered rock: a squarish section, thinner at the top of the vault and flaring into the ground,
        // with ledges where harder layers stand out.
        surf(
            k,
            level ? 8 : 18,
            level ? 20 : 60,
            (v, u) => {
                const t = -0.05 + u * 1.1,
                    e = Math.min(1.1, Math.abs(2 * t - 1)),
                    [p, nrm] = frame(t),
                    a = v * Math.PI * 2,
                    ca = Math.cos(a),
                    sa = Math.sin(a);
                const sq = (c2, k2) => Math.sign(c2) * Math.abs(c2) ** k2,
                    w = T * (1.5 + 1.8 * e ** 3),
                    hh = T * (0.75 + 1.3 * e ** 3);
                const yw = p[1] + (nrm[1] * sq(ca, 0.6) * hh) / 2,
                    ledge = 0.06 * Math.sign(Math.sin(yw * 1.4 + q)),
                    f =
                        1 +
                        0.16 * wave(q, t * 7, a * 1.3, 0) +
                        0.07 * wave(q + 3, t * 19, a * 3, 1) +
                        ledge -
                        0.06 * Math.abs(Math.sin(t * 31 + a * 2)) ** 4;
                return [
                    p[0] + ((nrm[0] * sq(ca, 0.6) * hh) / 2 + (side3[0] * sq(sa, 0.6) * w) / 2) * f,
                    p[1] + ((nrm[1] * sq(ca, 0.6) * hh) / 2) * f,
                    p[2] + ((nrm[2] * sq(ca, 0.6) * hh) / 2 + (side3[2] * sq(sa, 0.6) * w) / 2) * f
                ];
            },
            (u, v, p) => {
                const band = Math.sin(p[1] * 1.4 + q + 0.6 * wave(q, p[0] * 0.15, 0, p[2] * 0.15)),
                    streak = Math.max(0, Math.sin(p[0] * 2.3 + p[2] * 1.7 + q)) ** 8;
                let c = band > 0.35 ? light : band < -0.5 ? deep : base;
                c = mix(c, deep, streak * 0.4);
                return mix(c, dust, Math.max(0, 1 - (p[1] - Math.min(gA, gB)) / 3) * 0.5);
            },
            (v, u, p) => sub(p, centre(-0.05 + u * 1.1)),
            true
        );
        for (const [x, z] of [
            [ax, az],
            [bx, bz]
        ])
            block(x, z, T * 1.6);
        // Blocks fallen from the vault lie in cones of debris at the feet.
        for (let j = 0; j < 12; j++) {
            const t = r() < 0.5 ? r() * 0.22 : 0.78 + r() * 0.22,
                [x, z] = local((t - 0.5) * L + (r() - 0.5) * 6, (r() - 0.5) * 10),
                sz = 0.5 + r() * 1.5;
            if (level && j >= 5) continue;
            lump(
                k,
                [x, ground(x, z) + sz * 0.3, z],
                [sz * 1.4, sz * 0.75, sz],
                q + j,
                0.3,
                () => mix(base, light, (j % 3) * 0.3),
                level,
                r() * 6
            );
        }
    },
    cratere(k, { o, r, level, ground, rock, soil, block }) {
        const R = o.size,
            q = o.seed % 71,
            bright = mix(rock, [0.92, 0.9, 0.86, 1], 0.35),
            iron = [0.26, 0.24, 0.22, 1];
        // Rays of bright ejecta on the ground around the rim.
        for (let j = 0; j < 11; j++) {
            const a = (j / 11) * Math.PI * 2 + r() * 0.4,
                len = R * (0.5 + r() * 0.7),
                w0 = 1.6 + r() * 1.6;
            if (level && j % 2) continue;
            k.paint([1, 1, 1, 1], 0, 0.9);
            surf(
                k,
                level ? 6 : 14,
                2,
                (u, v) => {
                    const d = R * 1.02 + u * len,
                        w = w0 * (1 - u * 0.85) * (v - 0.5),
                        b = a + 0.02 * Math.sin(u * 9 + q),
                        x = Math.cos(b) * d - Math.sin(b) * w,
                        z = Math.sin(b) * d + Math.cos(b) * w;
                    return [x, ground(x, z) + 0.05, z];
                },
                (u, v, p) => mix([...soil(p[0], p[2]), 1], bright, (1 - u) * 0.55 * (1 - Math.abs(v - 0.5) * 1.6)),
                () => [0, 1, 0]
            );
        }
        // Blocks thrown on the rim, and fragments of the iron body.
        const n = level ? 10 : 26;
        for (let j = 0; j < 26; j++) {
            const a = r() * Math.PI * 2,
                d = R * (0.92 + r() * 0.75),
                x = Math.cos(a) * d,
                z = Math.sin(a) * d,
                sz = 0.3 + r() ** 2 * 1.5,
                metal = j % 5 === 0,
                shade = tint(bright, 0.85 + r() * 0.25);
            if (j >= n && sz < 1) continue;
            k.paint([1, 1, 1, 1], metal ? 0.85 : 0, metal ? 0.38 : 0.88);
            lump(
                k,
                [x, ground(x, z) + sz * 0.3, z],
                [sz * 1.2, sz * 0.75, sz],
                q + j,
                metal ? 0.35 : 0.22,
                () => (metal ? iron : shade),
                level,
                a
            );
            if (sz > 1.2) block(x, z, sz);
        }
    },
    inselberg(k, { s, o, r, level, local, ground, rock, soil, block }) {
        const a = o.long,
            b = o.wide,
            H = o.height,
            q = o.seed % 41,
            outline = th =>
                1 + 0.1 * Math.sin(2 * th + q) + 0.07 * Math.sin(3 * th + q * 1.7) + 0.04 * Math.sin(5 * th - q);
        const low =
            Math.min(
                ...Array.from({ length: 32 }, (_, j) => {
                    const th = (j * Math.PI) / 16,
                        [x, z] = local(Math.cos(th) * a * outline(th), Math.sin(th) * b * outline(th));
                    return ground(x, z);
                })
            ) - 1.5;
        const granite = mix(rock, [0.6, 0.52, 0.47, 1], 0.55),
            varnish = mix(rock, [0.16, 0.12, 0.1, 1], 0.7),
            pale = mix(granite, [0.82, 0.78, 0.72, 1], 0.3),
            lichen = s.species.length ? [0.55, 0.52, 0.3, 1] : pale,
            dust = soil(0, 0);
        // Steep sides and a rounded top (a bornhardt), cut by vertical flutes where rain runs and by the steps of the
        // curved sheets that come away from the surface.
        const shape = (th, rho) => {
            const steep = smooth(0.35, 0.95, rho),
                flute =
                    Math.max(0, Math.sin(th * 31 + 2.2 * wave(q, Math.cos(th) * 3, rho * 2, Math.sin(th) * 3))) ** 3,
                sheet = Math.floor(rho * 7 + 0.4 * wave(q + 2, Math.cos(th) * 2, 0, Math.sin(th) * 2)) / 7;
            const f =
                outline(th) *
                (1 +
                    0.03 * wave(q, Math.cos(th) * 5, rho * 7, Math.sin(th) * 5) -
                    0.11 * flute * steep +
                    0.05 * (sheet - rho) * 7 * steep);
            return { f, flute, steep };
        };
        k.paint([1, 1, 1, 1], 0, 0.86);
        surf(
            k,
            level ? 32 : 112,
            level ? 12 : 40,
            (u, v) => {
                const th = u * Math.PI * 2,
                    rho = v * 1.08,
                    { f } = shape(th, Math.min(rho, 1)),
                    [x, z] = local(Math.cos(th) * a * Math.min(rho, 1) * f, Math.sin(th) * b * Math.min(rho, 1) * f);
                const y =
                    rho <= 1
                        ? low +
                          (H - low) *
                              Math.pow(Math.max(0, 1 - rho ** 5.5), 0.3) *
                              (1 + 0.05 * wave(q + 7, Math.cos(th) * 4, rho * 4, Math.sin(th) * 4))
                        : ground(x, z) - 2.5;
                return [x, y, z];
            },
            (u, v, p) => {
                const th = u * Math.PI * 2,
                    { flute, steep } = shape(th, Math.min(1, v * 1.08)),
                    spot = wave(q + 11, p[0] * 0.25, p[1] * 0.25, p[2] * 0.25);
                let c = mix(pale, granite, smooth(0.05, 0.45, v));
                c = mix(c, varnish, Math.min(1, flute * 1.2 * steep + Math.max(0, spot) * 0.35 * steep));
                if (v < 0.5 && spot > 0.45) c = mix(c, lichen, 0.45);
                return mix(c, dust, smooth(0.88, 1.02, v) * 0.6);
            },
            (u, v, p) => [p[0], (p[1] - low) * 0.5, p[2]],
            true
        );
        // Slabs and boulders fallen at the foot.
        for (let j = 0; j < 14; j++) {
            const th = r() * Math.PI * 2,
                e = 1.02 + r() * 0.15,
                [x, z] = local(Math.cos(th) * a * e * outline(th), Math.sin(th) * b * e * outline(th)),
                sz = 1 + r() * 2.4;
            if (level && j >= 6) continue;
            lump(
                k,
                [x, ground(x, z) + sz * 0.25, z],
                [sz * 1.5, sz * 0.7, sz],
                q + j,
                0.3,
                () => tint(granite, 0.88),
                level,
                th
            );
        }
        for (const t of [-0.62, 0, 0.62]) {
            const [x, z] = local(t * a, 0);
            block(x, z, b * (t ? 0.72 : 0.95));
        }
    },
    masso(k, { s, o, r, level, ground, rock, block }) {
        const [a, b, c] = o.boulder,
            hs = o.stand,
            g = ground(0, 0),
            q = o.seed % 31,
            glacial = s.genome.family === 'arctic' || ['morene', 'ghiacciaio', 'nevaio', 'tundra'].includes(o.biome),
            stranger = mix(rock, glacial ? [0.62, 0.6, 0.62, 1] : [0.62, 0.42, 0.32, 1], 0.55);
        k.paint([1, 1, 1, 1], 0, 0.88);
        if (glacial) {
            // A knob of bedrock, smoothed by the ice, with the erratic resting on its top.
            lump(
                k,
                [0, g + hs * 0.2, 0],
                [2.6, hs * 0.8, 2.2],
                q + 40,
                0.22,
                (u, v, p) => tint(rock, 0.78 + 0.08 * Math.sin(p[1] * 4 + p[0])),
                level,
                o.h * 0.5
            );
        } else {
            // A pedestal cut lower down by the sand carried by the wind, in layers of different hardness.
            surf(
                k,
                level ? 9 : 18,
                level ? 5 : 14,
                (u, v) => {
                    const t = u * Math.PI * 2,
                        y = -0.6 + v * (hs + 0.6),
                        f = Math.max(0, y / hs),
                        rr =
                            (1.5 - 0.75 * Math.sin(Math.min(1, f) * Math.PI * 0.75) + 0.12 * Math.sin(y * 6 + q)) *
                            (1 +
                                0.16 * wave(q, Math.cos(t) * 2.5, y * 1.4, Math.sin(t) * 2.5) -
                                0.08 * Math.abs(Math.sin(t * 3 + q)) ** 3);
                    return [Math.cos(t) * rr * 1.15, g + y, Math.sin(t) * rr];
                },
                (u, v, p) => mix(tint(rock, 0.8), stranger, 0.25 + 0.2 * Math.sin(p[1] * 5 + q)),
                (u, v, p) => [p[0], 0, p[2]],
                true
            );
        }
        lump(
            k,
            [0.12, g + hs * (glacial ? 0.95 : 1) + b * 0.84, -0.08],
            [a, b, c],
            q,
            0.3,
            (u, v, p) => tint(stranger, 0.86 + 0.16 * wave(q + 9, p[0] * 0.6, p[1] * 0.6, p[2] * 0.6)),
            level,
            o.h
        );
        block(0, 0, Math.max(a, c) * 0.85);
        if (glacial)
            for (let j = 0; j < 6; j++) {
                const t = r() * Math.PI * 2,
                    d = 7 + r() * 7,
                    x = Math.cos(t) * d,
                    z = Math.sin(t) * d,
                    sz = 0.6 + r() * 1.2;
                if (level && j >= 3) continue;
                lump(
                    k,
                    [x, ground(x, z) + sz * 0.4, z],
                    [sz * 1.2, sz * 0.8, sz],
                    q + j + 1,
                    0.3,
                    () => tint(stranger, 0.85),
                    level,
                    t
                );
            }
    },
    barcane(k, { s, o, level, ground, soil }) {
        // A skin over the dunes made by the relief (reliefOf): lighter on the windward slopes, with ripples across the
        // wind, darker on the slip faces, so the crescents stand out from the ground around them.
        const snow = o.biome === 'nevaio',
            step = level ? 2.4 : 1.2;
        for (const d of dunesOf(o)) {
            const W = 6 * d.H,
                back = 5 * d.H + 4,
                front = 0.9 * W + d.H * 2,
                nu = Math.ceil((back + front) / step),
                nv = Math.ceil((2 * W) / step),
                pts = [];
            for (let j = 0; j <= nv; j++)
                for (let i = 0; i <= nu; i++) {
                    const u = -back + (i * (back + front)) / nu,
                        v = -W + (j * 2 * W) / nv,
                        x = d.x - o.x + d.w[0] * u + d.c[0] * v,
                        z = d.z - o.z + d.w[1] * u + d.c[1] * v,
                        h = duneAt(d, o.x + x, o.z + z);
                    pts.push({ x, z, h, u, v });
                }
            const at = (i, j) => pts[j * (nu + 1) + i],
                ids = new Map(),
                base = soil(d.x - o.x, d.z - o.z);
            const vertex = (i, j) => {
                const key = j * (nu + 1) + i;
                if (ids.has(key)) return ids.get(key);
                const p = at(i, j),
                    gx = ground(p.x + 0.5, p.z) - ground(p.x - 0.5, p.z),
                    gz = ground(p.x, p.z + 0.5) - ground(p.x, p.z - 0.5),
                    n = unit([-gx, 1, -gz]);
                const lee = gx * d.w[0] + gz * d.w[1] < -0.25,
                    fade = Math.min(1, p.h / 1.2),
                    ripple = lee ? 0 : 0.05 * Math.sin(p.u * 4.2 + Math.sin(p.v * 0.3) * 2),
                    shade = 1 + ((lee ? 0.8 : 1.06 + ripple) - 1) * fade;
                k.paint([1, 1, 1, 1], 0, snow ? 0.55 : 0.9);
                const id = k.vertex([p.x, ground(p.x, p.z) + 0.06, p.z], n, 0, 0, [
                    Math.min(1, base[0] * shade),
                    Math.min(1, base[1] * shade),
                    Math.min(1, base[2] * (snow && lee ? Math.max(shade, 0.9) : shade)),
                    1
                ]);
                ids.set(key, id);
                return id;
            };
            for (let j = 0; j < nv; j++)
                for (let i = 0; i < nu; i++) {
                    if (Math.max(at(i, j).h, at(i + 1, j).h, at(i, j + 1).h, at(i + 1, j + 1).h) < 0.05) continue;
                    const a = vertex(i, j),
                        b = vertex(i + 1, j),
                        c = vertex(i, j + 1),
                        e = vertex(i + 1, j + 1);
                    k.i.push(a, b, e, a, e, c);
                }
        }
    }
};
