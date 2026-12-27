/** Numbers, colours and matrices of the renderer. */

// GAIA · WebGL 2 renderer. No CSS background images, SVG or Canvas2D drawing.
export const TAU = Math.PI * 2;

export const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

export const mix = (a, b, t) => a + (b - a) * t;

export const smooth = (a, b, x) => {
    const t = clamp((x - a) / (b - a), 0, 1);
    return t * t * (3 - 2 * t);
};

export function color(hex, a = 1) {
    let v = hex.replace('#', '');
    if (v.length === 3)
        v = v
            .split('')
            .map(x => x + x)
            .join('');
    return [parseInt(v.slice(0, 2), 16) / 255, parseInt(v.slice(2, 4), 16) / 255, parseInt(v.slice(4, 6), 16) / 255, a];
}

export const mul = (a, b) => {
    const o = new Float32Array(16);
    for (let c = 0; c < 4; c++)
        for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) o[c * 4 + r] += a[k * 4 + r] * b[c * 4 + k];
    return o;
};

/** `lens` moves the picture inside the window without turning the camera: [x, y] in halves of the window. */
export function perspective(fov, ar, near, far, lens = [0, 0]) {
    const f = 1 / Math.tan(fov / 2),
        o = new Float32Array(16);
    o[0] = f / ar;
    o[5] = f;
    o[8] = -lens[0];
    o[9] = -lens[1];
    o[10] = (far + near) / (near - far);
    o[11] = -1;
    o[14] = (2 * far * near) / (near - far);
    return o;
}

export const norm = v => {
    const l = Math.hypot(...v) || 1;
    return v.map(x => x / l);
};

export const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

const dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);

export function lookAt(eye, center, up = [0, 1, 0]) {
    const z = norm(eye.map((x, i) => x - center[i])),
        x = norm(cross(up, z)),
        y = cross(z, x);
    return new Float32Array([
        x[0],
        y[0],
        z[0],
        0,
        x[1],
        y[1],
        z[1],
        0,
        x[2],
        y[2],
        z[2],
        0,
        -dot(x, eye),
        -dot(y, eye),
        -dot(z, eye),
        1
    ]);
}

export function transform(x = 0, y = 0, z = 0, s = 1, ry = 0, rx = 0) {
    const a = Math.cos(ry),
        b = Math.sin(ry),
        c = Math.cos(rx),
        d = Math.sin(rx);
    return new Float32Array([
        s * a,
        s * b * d,
        -s * b * c,
        0,
        0,
        s * c,
        s * d,
        0,
        s * b,
        -s * a * d,
        s * a * c,
        0,
        x,
        y,
        z,
        1
    ]);
}

export function project(point, vp, w, h) {
    const x = point[0],
        y = point[1],
        z = point[2];
    const q = [
        vp[0] * x + vp[4] * y + vp[8] * z + vp[12],
        vp[1] * x + vp[5] * y + vp[9] * z + vp[13],
        vp[2] * x + vp[6] * y + vp[10] * z + vp[14],
        vp[3] * x + vp[7] * y + vp[11] * z + vp[15]
    ];
    return [((q[0] / q[3] + 1) * w) / 2, ((1 - q[1] / q[3]) * h) / 2, q[3]];
}
