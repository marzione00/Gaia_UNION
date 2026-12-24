/** Small meshes and matrices the World builds by itself: orbits, boxes, streets, rain and snow, jets. */
import { Kit } from '../../craft/kit.js';
import { polyhedron } from '../../craft/parts.js';
import { mesh } from '../../renderer/meshes.js';
import { mul, TAU } from '../../renderer/math.js';
import { beacon } from '../../worlds/geometry.js';
import { distanceMap, systemBelts, systemComets } from '../comete.js';
import { bodyAtTime } from '../systems.js';

/** Instance data of a list of items (x, y, z, size, r, g, b, heading), eight numbers each. */
export const packItems = l => {
    const a = new Float32Array(Math.max(1, l.length) * 8);
    l.forEach((o, i) => a.set([o.x, o.y, o.z, o.s, o.r, o.g, o.b, o.h], i * 8));
    return a;
};

export const walkHeading = (h, slope) =>
    (((h % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI)) +
    7 * (Math.round(Math.max(-0.5, Math.min(0.5, slope)) * 100) + 50);

/** Ribbons of the streets and paths of the settlements, as one mesh following their points. */
export function streetMesh(settlements, palette) {
    const v = [],
        i = [];
    for (const t of settlements) {
        const c = t.kind === 'colonia' ? palette.road : palette.path;
        for (const st of t.streets) {
            const P = st.points,
                h = st.width / 2,
                base = v.length / 12;
            P.forEach((p, k) => {
                const a = P[Math.max(0, k - 1)],
                    b = P[Math.min(P.length - 1, k + 1)],
                    dx = b[0] - a[0],
                    dz = b[2] - a[2],
                    l = Math.hypot(dx, dz) || 1,
                    nx = (-dz / l) * h,
                    nz = (dx / l) * h;
                v.push(
                    p[0] + nx,
                    p[1],
                    p[2] + nz,
                    0,
                    1,
                    0,
                    0,
                    k,
                    ...c,
                    p[0] - nx,
                    p[1],
                    p[2] - nz,
                    0,
                    1,
                    0,
                    1,
                    k,
                    ...c
                );
            });
            for (let k = 0; k + 1 < P.length; k++) {
                const a = base + k * 2;
                i.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
            }
        }
    }
    return { v: new Float32Array(v.length ? v : 12), i: new Uint32Array(i.length ? i : [0, 0, 0]), stride: 12 };
}

export const MESHES = { 'planet-beacon': beacon };

/** Drone of the Sciame della Frontiera (1.49.0): a dark truncated octahedron with raised faces, a glowing
 * core and four spines, about one unit across, pointing towards +z. */
export function droneMesh(
    core = [0.45, 0.95, 1, 1],
    faces = [
        [0.1, 0.12, 0.16, 1],
        [0.16, 0.2, 0.26, 1],
        [0.07, 0.09, 0.12, 1]
    ]
) {
    const st = {
            hull: faces[0],
            dark: [0.04, 0.05, 0.07, 1],
            steel: [0.28, 0.32, 0.4, 1],
            trim: core,
            accent: core,
            glass: [0.05, 0.1, 0.14, 1],
            window: core,
            panel: [0.04, 0.06, 0.1, 1],
            seg: n => n
        },
        k = new Kit(st);
    k.hull();
    polyhedron(k, 'ottaedro troncato', [0, 0, 0], 0.62, faces, 0.06);
    k.glow(core, 3.2);
    k.sphere([0, 0, 0.58], 0.14, 10, 8);
    for (const [x, y] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
    ]) {
        k.steel();
        k.beam([x * 0.4, y * 0.4, -0.1], [x * 0.95, y * 0.95, -0.55], 0.035);
        k.glow(core, 2.6);
        k.sphere([x * 0.95, y * 0.95, -0.55], 0.06, 8, 6);
    }
    return k.mesh();
}

/** Drawn size of a station of level 2 or 3 (1.46.0): an eighth larger for each level. */
export const grown = state => 1 + 0.125 * ((state?.level || 1) - 1);

/** Pairs of stations for the minor traffic: each station with its nearest neighbour, once per pair, with
 * two lights on short lanes and three on long ones. */
export function minorLanes(points) {
    const pairs = new Map();
    points.forEach((p, a) => {
        let best = -1,
            dist = Infinity;
        points.forEach((q, b) => {
            if (b === a) return;
            const d = Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);
            if (d < dist) {
                dist = d;
                best = b;
            }
        });
        if (best >= 0) {
            const key = Math.min(a, best) + ':' + Math.max(a, best);
            if (!pairs.has(key)) pairs.set(key, [Math.min(a, best), Math.max(a, best), dist > 6 ? 3 : 2]);
        }
    });
    return [...pairs.values()];
}

/** Atmosphere of a planet for the shaders (1.59.0): outer radius of the shell, inverse scale height in radii,
 * optical scale and strength of the twilight, from the pressure at the ground `p` in bar and the haze of the
 * card. Between 0.01 and 100 bar the shell grows from 1.8 % to 6.8 % of the radius; no shell without air. */
export function shellOf(p, haze = 0.5) {
    if (!(p > 0)) return null;
    const s = Math.min(1, Math.max(0, (Math.log10(p) + 2) / 4)),
        thick = 0.018 + 0.05 * s;
    return [1 + thick, 4 / thick, (3 + 12 * s) * (0.7 + 0.6 * haze), 0.25 + 0.75 * s];
}

/** Rotation of a moving part after `time`: angular speeds `w` around x, y and z (column-major, Ry · Rx · Rz). */
export function spin(w, time) {
    const [rx, ry, rz] = w.map(v => v * time),
        [a, b, c, d, e, f] = [Math.cos(rx), Math.sin(rx), Math.cos(ry), Math.sin(ry), Math.cos(rz), Math.sin(rz)];
    return mul(
        [c, 0, -d, 0, 0, 1, 0, 0, d, 0, c, 0, 0, 0, 0, 1],
        mul([1, 0, 0, 0, 0, a, b, 0, 0, -b, a, 0, 0, 0, 0, 1], [e, f, 0, 0, -f, e, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1])
    );
}

export const normal = v => {
        const n = Math.hypot(...v) || 1;
        return v.map(x => x / n);
    },
    cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

export function annulus(inner = 1, outer = 1.006, planetary = false) {
    const v = [],
        ix = [];
    for (let i = 0; i <= 128; i++) {
        const a = (i * TAU) / 128;
        for (let k = 0; k < 2; k++)
            v.push(
                Math.cos(a) * (k ? outer : inner),
                0,
                Math.sin(a) * (k ? outer : inner),
                0,
                1,
                0,
                planetary ? k : i / 128,
                planetary ? 0.5 : k,
                1,
                1,
                1,
                1
            );
        if (i < 128) {
            const n = 2 * i;
            ix.push(n, n + 1, n + 2, n + 1, n + 3, n + 2);
        }
    }
    return mesh(v, ix);
}

export function orbitMesh(body) {
    const v = [],
        ix = [];
    for (let j = 0; j <= 192; j++) {
        const p = bodyAtTime(body, ((j / 192) * TAU - body.phase) / body.speed).position;
        for (const k of [0, 1]) v.push(...p.map(x => x * (1 + k * 0.0035)), 0, 1, 0, j / 192, k, 1, 1, 1, 1);
        if (j < 192) {
            const n = j * 2;
            ix.push(n, n + 1, n + 2, n + 1, n + 3, n + 2);
        }
    }
    return mesh(v, ix);
}

/** Streak of a raindrop of the weather (1.79.0): a thin box along y, 0.6 units long. */
export const weatherStreak = () => box(0.016, 0.3, 0.016);

/** Flake of snow, dust or ash (1.79.0): an octahedron of radius 0.04 with smooth normals. */
export function weatherFlake(r = 0.04) {
    const P = [
            [r, 0, 0],
            [-r, 0, 0],
            [0, r, 0],
            [0, -r, 0],
            [0, 0, r],
            [0, 0, -r]
        ],
        v = [];
    for (const p of P) v.push(...p, ...p.map(x => x / r), 0.5, 0.5, 1, 1, 1, 1);
    return mesh(v, [0, 2, 4, 4, 2, 1, 1, 2, 5, 5, 2, 0, 4, 3, 0, 1, 3, 4, 5, 3, 1, 0, 3, 5]);
}

export function box(sx = 1, sy = 1, sz = 1) {
    const v = [],
        ix = [];
    const ps = [
            [-sx, -sy, -sz],
            [sx, -sy, -sz],
            [sx, sy, -sz],
            [-sx, sy, -sz],
            [-sx, -sy, sz],
            [sx, -sy, sz],
            [sx, sy, sz],
            [-sx, sy, sz]
        ],
        faces = [
            [0, 3, 2, 1, 0, 0, -1],
            [4, 5, 6, 7, 0, 0, 1],
            [0, 4, 7, 3, -1, 0, 0],
            [1, 2, 6, 5, 1, 0, 0],
            [3, 7, 6, 2, 0, 1, 0],
            [0, 1, 5, 4, 0, -1, 0]
        ];
    for (const f of faces) {
        const n = v.length / 12;
        for (let k = 0; k < 4; k++) v.push(...ps[f[k]], ...f.slice(4), 0, 0, 1, 1, 1, 1);
        ix.push(n, n + 1, n + 2, n, n + 2, n + 3);
    }
    return mesh(v, ix);
}

export function tube(a, b, r = 0.025) {
    const d = normal(b.map((v, i) => v - a[i])),
        u = normal(cross(d, Math.abs(d[1]) < 0.95 ? [0, 1, 0] : [1, 0, 0])),
        v0 = cross(d, u),
        v = [],
        ix = [];
    for (let end = 0; end < 2; end++)
        for (let j = 0; j < 6; j++) {
            const t = (j * TAU) / 6,
                n = u.map((v, i) => v * Math.cos(t) + v0[i] * Math.sin(t)),
                c = end ? b : a;
            v.push(...c.map((x, i) => x + r * n[i]), ...n, 0, 0, 1, 1, 1, 1);
        }
    for (let j = 0; j < 6; j++) {
        const k = (j + 1) % 6;
        ix.push(j, k, j + 6, k, k + 6, j + 6);
    }
    return mesh(v, ix);
}

export function merge(parts) {
    const v = [],
        ix = [];
    for (const m of parts) {
        const o = v.length / 12;
        for (const x of m.v) v.push(x);
        for (const i of m.i) ix.push(o + i);
    }
    return mesh(v, ix);
}

export function xyToObj(p) {
    return { x: p[0], y: p[1], depth: p[2] };
}

/** One mesh of the kit (16 floats a vertex) from meshes placed at the points o (x, y, z). */
export function mergeAt(parts) {
    let nv = 0,
        ni = 0;
    for (const [m] of parts) {
        nv += m.v.length;
        ni += m.i.length;
    }
    const v = new Float32Array(nv),
        i = new Uint32Array(ni);
    let ov = 0,
        oi = 0;
    for (const [m, o] of parts) {
        v.set(m.v, ov);
        for (let k = ov; k < ov + m.v.length; k += 16) {
            v[k] += o.x;
            v[k + 1] += o.y;
            v[k + 2] += o.z;
        }
        const base = ov / 16;
        for (let k = 0; k < m.i.length; k++) i[oi + k] = m.i[k] + base;
        ov += m.v.length;
        oi += m.i.length;
    }
    return { v, i, stride: 16 };
}

/** Belts, comets and the map of distances of a system (1.60.0), computed once and kept on the system. */
export function minorBodies(system) {
    // `belt` keeps its meaning for the stations (src/craft/placement.js): the outer belt of the systems whose id
    // leaves remainder 1 on division by 3, as before 1.60.0; the miners work the rocky belt where there is one.
    if (!system.map) {
        system.map = distanceMap(system);
        system.belts = systemBelts(system, system.map);
        system.comets = systemComets(system);
        const icy = system.belts.find(b => b.kind === 'ghiacciata');
        system.belt = system.id % 3 === 1 ? icy : null;
        system.miningBelt = system.belts.find(b => b.kind === 'rocciosa') || system.belt;
    }
    return system;
}

/** Model matrix with +z along `axis`, +x towards `side` (made perpendicular) and uniform scale (1.60.0). */
export function basisMatrix(position, axis, side, scale) {
    const z = normal(axis),
        d = side[0] * z[0] + side[1] * z[1] + side[2] * z[2];
    let x = side.map((v, i) => v - d * z[i]);
    if (Math.hypot(...x) < 1e-6) x = Math.abs(z[1]) < 0.9 ? normal(cross([0, 1, 0], z)) : [1, 0, 0];
    x = normal(x);
    const y = cross(z, x);
    return new Float32Array([
        ...x.map(v => v * scale),
        0,
        ...y.map(v => v * scale),
        0,
        ...z.map(v => v * scale),
        0,
        ...position,
        1
    ]);
}

/** The flames of the jetpack (1.76.0) for the explorer mesh `m`: two nozzles side by side under the back of the
 * pack, a hot core that shines and a wider soft glow, pointing down from the height of the nozzles (at[1]). */
export function jetMeshes(m) {
    let x0 = Infinity;
    for (let k = 0; k < m.v.length; k += 16) x0 = Math.min(x0, m.v[k]);
    let y0 = Infinity;
    for (let k = 0; k < m.v.length; k += 16) if (m.v[k] < x0 + 0.04) y0 = Math.min(y0, m.v[k + 1]);
    const at = [x0 + 0.035, y0],
        flame = new Kit({ hull: [1, 1, 1, 1], dark: [0.12, 0.12, 0.13, 1] }),
        plume = new Kit({ hull: [1, 1, 1, 1], dark: [0.12, 0.12, 0.13, 1] });
    for (const z of [-0.045, 0.045]) {
        flame.push([at[0], 0, z]);
        flame.dark();
        flame.cyl(0.03, 0.024, -0.03, 0.02, 10);
        flame.glow([1, 0.86, 0.55, 1], 3.6);
        flame.cyl(0.026, 0.005, -0.34, -0.03, 10, { caps: false });
        flame.pop();
        plume.push([at[0], 0, z]);
        plume.glow([1, 0.6, 0.25, 1], 2.6);
        plume.cyl(0.075, 0.015, -0.75, -0.03, 12, { caps: false });
        plume.pop();
    }
    return { flame: flame.mesh(), plume: plume.mesh(), at };
}
