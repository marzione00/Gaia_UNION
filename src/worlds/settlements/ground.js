/** The ground of a settlement: grading, clearances and the checks of a site. */
import { EDGE, VIEW } from './rules.js';

/** Levels the height grid under the streets (a linear profile between crossings) and the building pads,
 * with a slope of 1.5 units round them; where two works meet, the one whose edge is nearer decides. */
export function grade(T, ops) {
    const { Y, n, cell } = T,
        X0 = (-(n - 1) * cell) / 2,
        best = new Float32Array(n * n).fill(Infinity),
        target = new Float32Array(n * n),
        weight = new Float32Array(n * n);
    for (const o of ops) {
        const [x0, z0, x1, z1] = o.seg
                ? [
                      Math.min(o.seg[0], o.seg[2]),
                      Math.min(o.seg[1], o.seg[3]),
                      Math.max(o.seg[0], o.seg[2]),
                      Math.max(o.seg[1], o.seg[3])
                  ]
                : [o.pad[0], o.pad[1], o.pad[0], o.pad[1]],
            reach = (o.seg ? o.half : o.r) + o.fall;
        const i0 = Math.max(0, Math.floor((x0 - reach - X0) / cell)),
            i1 = Math.min(n - 1, Math.ceil((x1 + reach - X0) / cell)),
            j0 = Math.max(0, Math.floor((z0 - reach - X0) / cell)),
            j1 = Math.min(n - 1, Math.ceil((z1 + reach - X0) / cell));
        for (let j = j0; j <= j1; j++)
            for (let i = i0; i <= i1; i++) {
                const x = X0 + i * cell,
                    z = X0 + j * cell;
                let dist, y;
                if (o.seg) {
                    const [ax, az, bx, bz] = o.seg,
                        dx = bx - ax,
                        dz = bz - az,
                        l = dx * dx + dz * dz || 1,
                        t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / l));
                    dist = Math.hypot(x - ax - t * dx, z - az - t * dz) - o.half;
                    y = o.ya + (o.yb - o.ya) * t;
                } else {
                    dist = Math.hypot(x - o.pad[0], z - o.pad[1]) - o.r;
                    y = o.y;
                }
                const k = j * n + i;
                if (dist < o.fall && dist < best[k]) {
                    best[k] = dist;
                    target[k] = y;
                    weight[k] = dist <= 0 ? 1 : 1 - dist / o.fall;
                }
            }
    }
    for (let k = 0; k < n * n; k++) if (weight[k] > 0) Y[k] += (target[k] - Y[k]) * weight[k];
}

/** Spatial index of the footprints and streets of the settlements: what the species must leave free and what
 * the camera must stay above. `solid` tells only the buildings, which the explorer of 1.68.0 walks round. */
export function clearance(settlements) {
    const cell = 4,
        map = new Map(),
        key = (i, j) => i * 4096 + j,
        roofs = new Map();
    const add = (x0, z0, x1, z1, item) => {
        for (let i = Math.floor(x0 / cell); i <= Math.floor(x1 / cell); i++)
            for (let j = Math.floor(z0 / cell); j <= Math.floor(z1 / cell); j++) {
                const k = key(i, j);
                if (!map.has(k)) map.set(k, []);
                map.get(k).push(item);
            }
    };
    for (const t of settlements) {
        for (const b of t.buildings) {
            const r = b.radius + 0.4;
            add(b.x - r, b.z - r, b.x + r, b.z + r, { c: [b.x, b.z, r], r: b.radius });
            for (let i = Math.floor((b.x - b.radius) / 2); i <= Math.floor((b.x + b.radius) / 2); i++)
                for (let j = Math.floor((b.z - b.radius) / 2); j <= Math.floor((b.z + b.radius) / 2); j++) {
                    const k = key(i, j);
                    roofs.set(k, Math.max(roofs.get(k) ?? -1e9, b.y + b.height));
                }
        }
        for (const st of t.streets)
            for (let k = 1; k < st.points.length; k++) {
                const a = st.points[k - 1],
                    b = st.points[k],
                    w = st.width / 2 + 0.5;
                add(
                    Math.min(a[0], b[0]) - w,
                    Math.min(a[2], b[2]) - w,
                    Math.max(a[0], b[0]) + w,
                    Math.max(a[2], b[2]) + w,
                    { s: [a[0], a[2], b[0], b[2], w] }
                );
            }
    }
    const blocked = (x, z) =>
        (map.get(key(Math.floor(x / cell), Math.floor(z / cell))) || []).some(it =>
            it.c ? Math.hypot(x - it.c[0], z - it.c[1]) < it.c[2] : segment(x, z, ...it.s.slice(0, 4)) < it.s[4]
        );
    const solid = (x, z) =>
        (map.get(key(Math.floor(x / cell), Math.floor(z / cell))) || []).some(
            it => it.c && Math.hypot(x - it.c[0], z - it.c[1]) < it.r
        );
    const roofAt = (x, z) => roofs.get(key(Math.floor(x / 2), Math.floor(z / 2))) ?? -1e9;
    return { blocked, solid, roofAt };
}

function segment(x, z, ax, az, bx, bz) {
    const dx = bx - ax,
        dz = bz - az,
        l = dx * dx + dz * dz || 1,
        t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / l));
    return Math.hypot(x - ax - t * dx, z - az - t * dz);
}

/** Common checks of a footprint: inside the square, clear of stations, places, the view and other buildings. */
export function siteChecks(s, placed, streets, reserve = null) {
    const sea = s.seaY,
        free = (x, z, r) => !reserve || Math.hypot(x - reserve[0], z - reserve[1]) > reserve[2] + r;
    const ground = (x, z) => s.heightAt(x, z);
    const clearOf = (x, z, r) =>
        free(x, z, r) &&
        Math.abs(x) + r < EDGE &&
        Math.abs(z) + r < EDGE &&
        s.stations.every(st => Math.hypot(st.position[0] - x, st.position[2] - z) > r + 5) &&
        s.places.every(p => Math.hypot(p.position[0] - x, p.position[2] - z) > r + 4) &&
        VIEW.every(v => Math.hypot(v[0] - x, v[1] - z) > r + 7) &&
        placed.every(b => Math.hypot(b.x - x, b.z - z) > b.radius + r + 0.6) &&
        streets.every(st =>
            st.points.every(
                (p, k) =>
                    !k || segment(x, z, st.points[k - 1][0], st.points[k - 1][2], p[0], p[2]) > r + st.width / 2 + 0.3
            )
        );
    // Ground that can be levelled for a footprint: dry, with the heights at the centre and at eight points of
    // the rim within `cut` units of the floor `y`. On piles: shallow sea, floor 1.1 units over the water.
    const level = (x, z, r, y = null, cut = 3, water = false) => {
        const h = [
            ground(x, z),
            ...[0, 1, 2, 3, 4, 5, 6, 7].map(k => ground(x + Math.cos(k * 0.785) * r, z + Math.sin(k * 0.785) * r))
        ];
        if (water) return sea !== null && h.every(q => q < sea + 0.3 && q > sea - 4) ? sea + 1.1 : null;
        if (sea !== null && h.some(q => q < sea + 0.3)) return null;
        const floor = y ?? h.reduce((a, b) => a + b, 0) / h.length;
        return h.every(q => Math.abs(q - floor) <= cut) && (sea === null || floor > sea + 0.35) ? floor : null;
    };
    return { clearOf, level, ground, free };
}

export const heading = (dx, dz) => Math.atan2(-dz, dx);
