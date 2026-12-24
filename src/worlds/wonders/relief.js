/** The relief of the rare places that shape the ground: craters, dunes, terraces. */
import { seededRandom } from '../../scene/systems.js';

export const smooth = (a, b, x) => {
    const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
    return t * t * (3 - 2 * t);
};

/** Dunes of a field of barchans, in world coordinates: centre, height, downwind direction. */
export function dunesOf(place) {
    const r = seededRandom(place.seed ^ 0xd0e),
        w = place.wind,
        c = [-w[1], w[0]],
        out = [];
    for (let t = 0; t < 200 && out.length < place.count; t++) {
        const H = place.lowest + (place.highest - place.lowest) * (out.length === 0 ? 1 : out.length === 1 ? 0 : r()),
            a = (r() - 0.5) * 1.6 * place.r,
            b = (r() - 0.5) * 1.1 * place.r;
        const x = place.x + w[0] * a + c[0] * b,
            z = place.z + w[1] * a + c[1] * b;
        if (Math.hypot(x - place.x, z - place.z) + 7.6 * H > place.r * 0.95) continue;
        if (out.some(o => Math.hypot(o.x - x, o.z - z) < (o.H + H) * 4.2)) continue;
        out.push({ x, z, H, w, c });
    }
    return out;
}

/** Height of a barchan at a point: gentle windward slope, a crest bent downwind into two horns, and a slip face
 * at the angle of repose of sand (about 33°). */
export function duneAt(d, x, z) {
    const dx = x - d.x,
        dz = z - d.z,
        u = dx * d.w[0] + dz * d.w[1],
        v = dx * d.c[0] + dz * d.c[1],
        W = 6 * d.H;
    if (Math.abs(v) >= W) return 0;
    const q = v / W,
        crest = 0.9 * W * q * q,
        Hc = d.H * (1 - q * q),
        du = u - crest;
    if (du <= 0) return Hc * Math.exp(-((du / (4.5 * d.H * (1 - q * q) + 1)) ** 2) * 1.8);
    return Math.max(0, Hc - du * Math.tan((33 * Math.PI) / 180));
}

/** Change of height of the ground made by the rare places of a list, as a function (x, z, y) of a point and of
 * its height on the field: bowls and rims of craters, lava pits, the basins of the hot springs, flattened salt
 * flats and dunes. Null when no place of the list shapes the ground. */
export function reliefOf(list) {
    const parts = [];
    for (const p of list) {
        if (p.kind === 'cratere') {
            const R = p.size;
            parts.push({
                p,
                reach: R * 2.3,
                f: d =>
                    (d < R ? -p.depth * (1 - (d / R) ** 2) : 0) + R * 0.055 * Math.exp(-(((d - R) / (0.25 * R)) ** 2))
            });
        } else if (p.kind === 'lava') {
            const R = p.size;
            parts.push({
                p,
                reach: R + 9,
                level: d => -p.depth + 1.2 * Math.exp(-(((d - R - 2.5) / 2.2) ** 2)),
                f: d => 1 - smooth(R - 3, R + 1, d),
                rim: d => 1.2 * Math.exp(-(((d - R - 2.5) / 2.2) ** 2))
            });
        } else if (p.kind === 'sorgente') {
            const R = p.size;
            parts.push({
                p,
                reach: R * 2.2,
                level: d =>
                    -1.4 * (1 - smooth(R * 0.75, R * 1.02, d)) + 0.4 * Math.exp(-(((d - R * 1.3) / (R * 0.45)) ** 2)),
                f: d => 1 - smooth(R * 1.6, R * 2.2, d)
            });
        } else if (p.kind === 'poligoni') {
            const R = p.size;
            parts.push({ p, reach: R + 8, flat: true, f: d => 1 - smooth(R, R + 8, d) });
        } else if (p.kind === 'barcane') {
            const D = dunesOf(p);
            parts.push({ p, reach: p.r + 4, dunes: D });
        }
    }
    if (!parts.length) return null;
    return (x, z, y) => {
        let dy = 0;
        for (const q of parts) {
            const ax = Math.abs(x - q.p.x),
                az = Math.abs(z - q.p.z);
            if (ax > q.reach || az > q.reach) continue;
            if (q.dunes) {
                let h = 0;
                for (const d of q.dunes) h = Math.max(h, duneAt(d, x, z));
                dy += h;
                continue;
            }
            const d = Math.hypot(ax, az);
            if (d > q.reach) continue;
            dy += q.level
                ? (q.p.y + q.level(d) - y) * q.f(d) + (q.rim ? q.rim(d) * (1 - q.f(d)) : 0)
                : q.flat
                  ? (q.p.y - y) * q.f(d)
                  : q.f(d);
        }
        return dy;
    };
}
