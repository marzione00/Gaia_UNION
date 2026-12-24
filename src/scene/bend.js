/** The roundness of the planet seen from the ship (1.96.0). The ground of a region is drawn on the plane tangent to
 * the sphere at the middle of the region (src/worlds/globe.js): the point (x, z) of the plane, at height y, lies on the
 * sphere of radius RADIUS + y along the direction (x, RADIUS, z). Near the ground the plane is drawn as it is; higher,
 * the drawing blends it with the sphere, with a weight `k` that grows with the height of the eye over the ground, so
 * the horizon falls and bends as the ship climbs, and the plane stays unchanged for the explorer on foot. The drawing
 * is moved so that the foot of the eye is at the origin and turned so that the vertical there is upright: the sky,
 * drawn upright, meets the horizon. The same function is in the vertex shader (src/scene/shaders.js, bend). */
import { RADIUS } from '../worlds/globe.js';

/** Heights of the eye over the ground (scene units) where the roundness starts to show and where it is whole. */
export const BEND_LOW = 40,
    BEND_HIGH = 1100;
const smooth = (a, b, x) => {
    const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
    return t * t * (3 - 2 * t);
};
/** Weight of the sphere for an eye `height` units over the ground. */
export const bendStrength = height => smooth(BEND_LOW, BEND_HIGH, height);
const unit = v => {
    const l = Math.hypot(v[0], v[1], v[2]) || 1;
    return [v[0] / l, v[1] / l, v[2] / l];
};

/** The bend for an eye at `eye` (plane of the region) with weight k: radius, weight, bent foot of the eye `c`, and the
 * turn `q` (column major, for the shader) that sets the vertical at the foot upright; null when k is zero. */
export function bendState(eye, k, R = RADIUS) {
    if (!(k > 1e-4)) return null;
    const n = unit([eye[0], R, eye[2]]),
        s = [R * n[0], R * n[1] - R, R * n[2]],
        c = [eye[0] + (s[0] - eye[0]) * k, s[1] * k, eye[2] + (s[2] - eye[2]) * k];
    const u = unit([n[0] * k, 1 - k + n[1] * k, n[2] * k]),
        cosA = Math.max(-1, Math.min(1, u[1])),
        ax = unit([-u[2], 0, u[0]]),
        sinA = Math.sqrt(Math.max(0, 1 - cosA * cosA));
    // Turn about ax (perpendicular to u and to the vertical) by the angle between them, so that u goes to (0, 1, 0).
    const [x, y, z] = ax,
        t = 1 - cosA,
        M = [
            [t * x * x + cosA, t * x * y - sinA * z, t * x * z + sinA * y],
            [t * x * y + sinA * z, t * y * y + cosA, t * y * z - sinA * x],
            [t * x * z - sinA * y, t * y * z + sinA * x, t * z * z + cosA]
        ];
    const q = new Float32Array([M[0][0], M[1][0], M[2][0], M[0][1], M[1][1], M[2][1], M[0][2], M[1][2], M[2][2]]);
    return { r: R, k, c: new Float32Array(c), q, M };
}
/** A point of the plane as drawn with bend B (null: unchanged). */
export function bendPoint(B, p) {
    if (!B) return p;
    const R = B.r,
        n = unit([p[0], R, p[2]]),
        s = [(R + p[1]) * n[0], (R + p[1]) * n[1] - R, (R + p[1]) * n[2]],
        k = B.k;
    const m = [p[0] + (s[0] - p[0]) * k - B.c[0], p[1] + (s[1] - p[1]) * k - B.c[1], p[2] + (s[2] - p[2]) * k - B.c[2]],
        M = B.M;
    return [
        M[0][0] * m[0] + M[0][1] * m[1] + M[0][2] * m[2],
        M[1][0] * m[0] + M[1][1] * m[1] + M[1][2] * m[2],
        M[2][0] * m[0] + M[2][1] * m[1] + M[2][2] * m[2]
    ];
}
/** A direction of the plane at the eye as drawn with bend B: the turn alone. */
export function bendDirection(B, d) {
    if (!B) return d;
    const M = B.M;
    return [
        M[0][0] * d[0] + M[0][1] * d[1] + M[0][2] * d[2],
        M[1][0] * d[0] + M[1][1] * d[1] + M[1][2] * d[2],
        M[2][0] * d[0] + M[2][1] * d[1] + M[2][2] * d[2]
    ];
}
