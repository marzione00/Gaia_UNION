/** The meshes the renderer builds by itself; a mesh is `{ v, i }`, twelve numbers a vertex. */
import { norm, TAU } from './math.js';

export function mesh(verts, ind) {
    return { v: new Float32Array(verts), i: new Uint32Array(ind) };
}

const emit = (v, x, y, z, nx, ny, nz, u, vv, c) => v.push(x, y, z, nx, ny, nz, u, vv, ...c);

export function sphereMesh(U = 32, V = 20) {
    const v = [],
        ix = [];
    for (let j = 0; j <= V; j++) {
        const theta = (j * Math.PI) / V;
        for (let i = 0; i <= U; i++) {
            const phi = (i * TAU) / U,
                p = [Math.cos(phi) * Math.sin(theta), Math.cos(theta), Math.sin(phi) * Math.sin(theta)];
            emit(v, ...p, ...p, 1 - i / U, j / V, [1, 1, 1, 1]);
        }
    }
    for (let j = 0; j < V; j++)
        for (let i = 0; i < U; i++) {
            const a = j * (U + 1) + i,
                b = a + U + 1;
            ix.push(a, b, a + 1, b, b + 1, a + 1);
        }
    return mesh(v, ix);
}

export function prismHexWorld(cols = 35, rows = 25, seed = 37) {
    const v = [],
        ix = [],
        topHeight = new Map();
    const rand = (x, y) => {
        const t = Math.sin((x + seed) * 12.9898 + (y - seed) * 78.233) * 43758.5453;
        return t - Math.floor(t);
    };
    const height = (x, y) => {
        const p =
            Math.sin(x * 0.32) * Math.cos(y * 0.23) +
            0.55 * Math.sin(x * 0.9 + y * 0.34) +
            0.37 * Math.cos(y * 0.55 - x * 0.3);
        return -0.1 + Math.max(-0.45, p * 0.42);
    };
    const dx = 1.12,
        dz = 0.97,
        R = 0.62;
    for (let z = 0; z < rows; z++)
        for (let x = 0; x < cols; x++) {
            const cx = (x - cols / 2 + (z % 2) * 0.5) * dx,
                cz = (z - rows / 2) * dz,
                h = height(x, z),
                wet = h < -0.03,
                peak = h > 0.42;
            const veg = rand(x, z),
                water = [0.065, 0.29, 0.4, 1],
                shallow = [0.14, 0.39, 0.48, 1],
                land = [0.19 + 0.12 * veg, 0.41 + 0.21 * veg, 0.32 + 0.07 * veg, 1],
                sand = [0.62, 0.53, 0.38, 1],
                rock = [0.49, 0.48, 0.46, 1],
                c = wet ? (h < -0.35 ? water : shallow) : peak ? rock : h < 0.08 ? sand : land;
            const corners = [];
            for (let a = 0; a < 6; a++) {
                const t = ((a * 60 + 30) * Math.PI) / 180;
                corners.push([cx + R * Math.cos(t), h, cz + R * Math.sin(t)]);
            }
            const center = v.length / 12;
            emit(v, cx, h, cz, 0, 1, 0, 0, 0, c);
            for (let a = 0; a < 6; a++) emit(v, ...corners[a], 0, 1, 0, 0, 0, c);
            for (let a = 0; a < 6; a++) ix.push(center, center + 1 + a, center + 1 + ((a + 1) % 6));
            // Walls are genuine vertical faces; edges give the world real thickness.
            for (let a = 0; a < 6; a++) {
                const p = corners[a],
                    q = corners[(a + 1) % 6];
                const nor = norm([p[2] - q[2], 0, q[0] - p[0]]);
                const cc = [c[0] * 0.45, c[1] * 0.5, c[2] * 0.52, 1];
                const start = v.length / 12;
                emit(v, p[0], h, p[2], ...nor, 0, 0, cc);
                emit(v, q[0], h, q[2], ...nor, 0, 0, cc);
                emit(v, p[0], h - 0.46, p[2], ...nor, 0, 0, cc);
                emit(v, q[0], h - 0.46, q[2], ...nor, 0, 0, cc);
                ix.push(start, start + 2, start + 1, start + 1, start + 2, start + 3);
            }
            topHeight.set(`${x},${z}`, { x: cx, y: h, z: cz, wet, veg });
        }
    return { geometry: mesh(v, ix), height: topHeight };
}

export function coneMesh(n = 7) {
    const v = [],
        ix = [];
    const c = [0.21, 0.46, 0.34, 1];
    for (let i = 0; i < n; i++) {
        const a = (i * TAU) / n,
            b = ((i + 1) * TAU) / n;
        const p = [Math.cos(a), 0, Math.sin(a)],
            q = [Math.cos(b), 0, Math.sin(b)],
            normal = norm([p[0] + q[0], 0.8, p[2] + q[2]]),
            o = v.length / 12;
        emit(v, ...p, ...normal, 0, 0, c);
        emit(v, ...q, ...normal, 0, 0, c);
        emit(v, 0, 1.8, 0, ...normal, 0, 0, [0.32, 0.66, 0.44, 1]);
        ix.push(o, o + 1, o + 2);
    }
    return mesh(v, ix);
}

export function daisyDiskMesh(petals = 7) {
    const v = [],
        ix = [],
        center = [0, 0.06, 0],
        r = 0.48;
    for (let i = 0; i < petals; i++) {
        const a = (TAU * i) / petals;
        const off = v.length / 12,
            q = [Math.cos(a + 0.2) * r, 0.06, Math.sin(a + 0.2) * r],
            t = [Math.cos(a - 0.2) * r, 0.06, Math.sin(a - 0.2) * r];
        const c = [1, 1, 1, 1];
        emit(v, ...center, 0, 1, 0, 0, 0, c);
        emit(v, ...q, 0, 1, 0, 0, 0, c);
        emit(v, ...t, 0, 1, 0, 0, 0, c);
        ix.push(off, off + 1, off + 2);
    }
    return mesh(v, ix);
}
