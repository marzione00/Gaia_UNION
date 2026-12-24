/** Surfaces and blocks shared by the models of the rare places. */
import { cross, sub, unit } from '../../craft/kit.js';

// ─── Models ────────────────────────────────────────────────────────────────────────────────────────────────
export const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t, 1];

export const tint = (c, k) => [Math.min(1, c[0] * k), Math.min(1, c[1] * k), Math.min(1, c[2] * k), 1];

/** Smooth noise in [-1, 1] from a seed and a point. */
export const wave = (q, x, y, z) =>
    (Math.sin(x * 1.31 + q * 7.3 + Math.sin(z * 0.87 + q)) * Math.sin(z * 1.17 - q * 3.1 + Math.sin(y * 1.9)) +
        Math.sin(y * 2.3 + x * 0.7 + q * 1.7) * 0.5) /
    1.5;

/** Parametric surface P(u, v) on an nu × nv grid, with normals from the neighbouring points, turned towards
 * out(u, v, p); colours from col(u, v, p). With `wrap` the grid closes along u. */
export function surf(k, nu, nv, P, col, out, wrap = false) {
    const cols = wrap ? nu : nu + 1,
        pts = [];
    for (let j = 0; j <= nv; j++) for (let i = 0; i < cols; i++) pts.push(P(i / nu, j / nv));
    const at = (i, j) =>
            pts[
                Math.max(0, Math.min(nv, j)) * cols + (wrap ? ((i % cols) + cols) % cols : Math.max(0, Math.min(nu, i)))
            ],
        ids = [];
    for (let j = 0; j <= nv; j++)
        for (let i = 0; i < cols; i++) {
            const p = at(i, j),
                du = sub(at(i + 1, j), at(i - 1, j)),
                dv = sub(at(i, j + 1), at(i, j - 1)),
                o = out(i / nu, j / nv, p);
            let n = cross(du, dv);
            if (Math.hypot(...n) < 1e-9) n = o;
            if (n[0] * o[0] + n[1] * o[1] + n[2] * o[2] < 0) n = n.map(v => -v);
            ids.push(k.vertex(p, unit(n), i / nu, j / nv, col(i / nu, j / nv, p)));
        }
    const id = (i, j) => ids[j * cols + (wrap ? i % cols : i)];
    for (let j = 0; j < nv; j++)
        for (let i = 0; i < nu; i++) {
            const a = id(i, j),
                b = id(i + 1, j),
                c = id(i, j + 1),
                d = id(i + 1, j + 1);
            k.i.push(a, b, d, a, d, c);
        }
}

/** Rock: an ellipsoid with radii rx, ry, rz at c, roughened by noise of amplitude `rough`. */
export function lump(k, c, [rx, ry, rz], q, rough, col, level, turn = 0) {
    const nu = level ? 7 : 16,
        nv = level ? 5 : 11,
        cs = Math.cos(turn),
        sn = Math.sin(turn);
    surf(
        k,
        nu,
        nv,
        (u, v) => {
            // Two octaves of noise and sharp creases, so the rock has facets and edges.
            const a = u * Math.PI * 2,
                t = v * Math.PI,
                n = [Math.cos(a) * Math.sin(t), Math.cos(t), Math.sin(a) * Math.sin(t)];
            const f =
                1 +
                rough *
                    (wave(q, n[0] * 2.2, n[1] * 2.2, n[2] * 2.2) +
                        0.45 * wave(q + 5, n[0] * 5.1, n[1] * 5.1, n[2] * 5.1) -
                        0.5 * Math.abs(Math.sin(n[0] * 3.7 + n[2] * 2.9 + q)) ** 3);
            const x = n[0] * rx * f,
                z = n[2] * rz * f;
            return [c[0] + x * cs - z * sn, c[1] + n[1] * ry * f, c[2] + x * sn + z * cs];
        },
        col,
        (u, v, p) => sub(p, c),
        true
    );
}
