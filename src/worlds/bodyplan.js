/** Body plans of the species (1.63.0): every species of a planet gets its own shape, built from a small set
 * of numbers (its plan) drawn from the identity card of the planet and from the seed of the species. A plan
 * fixes the form (tree, grazer, hexapod...), its proportions, the number of parts (blades, fronds, branches,
 * legs, segments) and two colours besides the colour of the species. The same plan gives a detailed mesh,
 * drawn near the camera, and a light one, drawn further away. Plants and animals of the same form therefore
 * differ from planet to planet in shape as well as in colour. These are illustrative shapes: the proportions
 * follow the gravity of the card (taller and slimmer under low gravity), the rest is variety. */
import { sphereMesh } from '../renderer.js';
import { tubePath } from '../education/geometry.js';
import { shaped } from './geometry.js';
import { Shape, curve, profile, noise, V3, WHITE } from './organic.js';
const { add, mul, cross, unit } = V3,
    TAU = Math.PI * 2;

/** Detail of the two levels: segments of the spheres and sides of the tubes, and the share of repeated parts. */
export const LEVELS = Object.freeze([
    { sphere: [9, 6], small: [6, 4], tiny: [5, 3], wide: [18, 8], mid: [12, 6], tube: 6, share: 1 },
    { sphere: [6, 4], small: [4, 2], tiny: [4, 2], wide: [10, 4], mid: [7, 3], tube: 3, share: 0.5 }
]);
const spheres = new Map(),
    sphere = (u, v) =>
        spheres.get(u * 100 + v) || (spheres.set(u * 100 + v, sphereMesh(u, v)), spheres.get(u * 100 + v));
const round = x => Math.round(x * 1000) / 1000;
/** Meshes of 12 floats per vertex joined in one, with typed arrays. */
export function merge(parts) {
    let nv = 0,
        ni = 0;
    for (const p of parts) {
        nv += p.v.length;
        ni += p.i.length;
    }
    const v = new Float32Array(nv),
        i = new Uint32Array(ni);
    let ov = 0,
        oi = 0;
    for (const p of parts) {
        v.set(p.v, ov);
        const base = ov / 12;
        for (let k = 0; k < p.i.length; k++) i[oi + k] = p.i[k] + base;
        ov += p.v.length;
        oi += p.i.length;
    }
    return { v, i, stride: 12 };
}
const tube = (points, r, sides, color) => shaped(tubePath(points, r, sides), { color });
const blob = (L, scale, move, color, turn = 0, tilt = 0, small = false) =>
    shaped(sphere(...(typeof small === 'string' ? L[small] : small ? L.small : L.sphere)), {
        scale,
        move,
        turn,
        tilt,
        color
    });
/** Leaf of length `length` from point `at`, raised by `-tilt` (lowered when `tilt` is positive), turned by `turn`. */
const leaf = (L, length, width, tilt, turn, at) =>
    shaped(shaped(sphere(...L.small), { scale: [width, 0.035, length / 2], move: [0, 0, length / 2] }), {
        tilt,
        turn,
        move: at,
        color: WHITE
    });
const count = (n, L) => Math.max(1, Math.round(n * L.share));
const shade = (c, k) => [...c.slice(0, 3).map(x => Math.max(0, Math.min(1, x * k))), 1];

/** The plan of a species of form `form`: `r` is its random source, `card` the identity card of the planet. */
export function bodyPlan(form, r, card) {
    const g = card.gravity,
        tall = Math.pow(1 / g, 0.25),
        u = () => round(r()),
        pick = list => list[Math.floor(r() * list.length)];
    const dark = shade(card.palette.rock, 0.45 + r() * 0.3),
        accent = [...[0, 1, 2].map(() => round(0.35 + r() * 0.6)), 1];
    const base = { form, dark: dark.map(round), accent };
    switch (form) {
        case 'ciuffo':
            return {
                ...base,
                blades: 6 + Math.floor(r() * 9),
                height: round((0.5 + r() * 0.7) * tall),
                curl: u(),
                spread: round(0.12 + r() * 0.25)
            };
        case 'felce':
            return {
                ...base,
                fronds: 5 + Math.floor(r() * 5),
                length: round(0.6 + r() * 0.6),
                width: round(0.12 + r() * 0.14),
                rise: round(0.25 + r() * 0.5),
                heart: u()
            };
        case 'canneto':
            return { ...base, stems: 5 + Math.floor(r() * 7), height: round((1.2 + r() * 1.3) * tall), plume: u() };
        case 'albero':
            return {
                ...base,
                crown: pick(['ombrello', 'cono', 'sfere', 'salice', 'palma']),
                height: round((1.8 + r() * 2.2) * tall),
                trunk: round(0.09 + r() * 0.1),
                bend: round((r() - 0.5) * 0.5),
                layers: 1 + Math.floor(r() * 3),
                width: round(0.9 + r() * 0.8)
            };
        case 'arbusto':
            return {
                ...base,
                clumps: 3 + Math.floor(r() * 4),
                height: round((0.5 + r() * 0.6) * tall),
                width: round(0.4 + r() * 0.4),
                berries: r() < 0.5
            };
        case 'colonna':
            return {
                ...base,
                ribs: 5 + Math.floor(r() * 8),
                height: round((1.2 + r() * 1.4) * tall),
                girth: round(0.22 + r() * 0.16),
                arms: Math.floor(r() * 4),
                flower: r() < 0.6
            };
        case 'cuscino':
            return {
                ...base,
                shoots: 4 + Math.floor(r() * 6),
                width: round(0.45 + r() * 0.35),
                height: round((0.22 + r() * 0.18) * tall)
            };
        case 'calice':
            return {
                ...base,
                tubes: 3 + Math.floor(r() * 4),
                height: round((0.6 + r() * 0.7) * tall),
                plume: round(0.12 + r() * 0.1)
            };
        case 'crosta':
            return { ...base, lobes: 3 + Math.floor(r() * 5), bumps: 3 + Math.floor(r() * 6) };
        case 'fungo':
            return {
                ...base,
                caps: 1 + Math.floor(r() * 4),
                height: round((0.4 + r() * 0.9) * tall),
                cap: round(0.25 + r() * 0.3),
                shape: pick(['piatto', 'cupola', 'cono'])
            };
        case 'pascolatore':
            return {
                ...base,
                length: round(0.55 + r() * 0.25),
                height: round((0.6 + r() * 0.4) * tall),
                neck: round(0.1 + r() * 0.45),
                legs: round((0.3 + r() * 0.3) * tall),
                thick: round(0.04 + 0.03 * g + r() * 0.02),
                horns: Math.floor(r() * 3),
                crest: r() < 0.35,
                tail: round(0.1 + r() * 0.3)
            };
        case 'cacciatore':
            return {
                ...base,
                length: round(0.7 + r() * 0.3),
                height: round((0.45 + r() * 0.2) * tall),
                legs: round((0.25 + r() * 0.2) * tall),
                thick: round(0.04 + 0.025 * g),
                tail: round(0.4 + r() * 0.4),
                jaw: round(0.12 + r() * 0.1)
            };
        case 'bipede':
            return {
                ...base,
                height: round((0.9 + r() * 0.5) * tall),
                head: round(0.14 + r() * 0.1),
                arms: round(0.1 + r() * 0.2),
                tail: round(0.4 + r() * 0.5),
                thick: round(0.06 + 0.03 * g),
                crest: r() < 0.5
            };
        case 'saltatore':
            return {
                ...base,
                height: round((0.6 + r() * 0.4) * tall),
                ears: round(0.1 + r() * 0.25),
                tail: round(0.25 + r() * 0.3),
                legs: round((0.35 + r() * 0.2) * tall)
            };
        case 'esapode':
            return {
                ...base,
                segments: 2 + Math.floor(r() * 2),
                size: round(0.8 + r() * 0.5),
                legs: round((0.35 + r() * 0.25) * tall),
                antennae: round(0.15 + r() * 0.25),
                shell: r() < 0.5
            };
        case 'ottopode':
            return {
                ...base,
                body: round(0.2 + r() * 0.12),
                legs: round((0.45 + r() * 0.3) * tall),
                spread: round(0.5 + r() * 0.3),
                eyes: 2 + 2 * Math.floor(r() * 3)
            };
        case 'serpentino':
            return {
                ...base,
                segments: 7 + Math.floor(r() * 8),
                width: round(0.1 + r() * 0.08),
                wave: round(0.08 + r() * 0.14),
                legs: r() < 0.5
            };
        case 'volatore':
            return {
                ...base,
                span: round((0.55 + r() * 0.45) * Math.pow(g, 0.25)),
                body: round(0.35 + r() * 0.15),
                tail: round(0.1 + r() * 0.25),
                crest: r() < 0.4
            };
        case 'medusa':
            return {
                ...base,
                dome: round(0.45 + r() * 0.25),
                sail: round(0.2 + r() * 0.3),
                tentacles: 4 + Math.floor(r() * 5),
                drop: round(0.6 + r() * 0.7)
            };
    }
    throw new Error('Forma senza piano corporeo: ' + form);
}

/** Mesh of plan `p` at level `level` (0 detailed, 1 light): vertices of 12 floats, white where the colour of
 * the species goes. Animals face +x; the wings of flyers lie along z, where the shader flaps them. Since
 * 1.67.0 bodies are swept along a spine with a profile of radii, limbs are tapered tubes through their joints,
 * trees branch and carry irregular masses of foliage, and leaves, blades and fronds are thin folded strips. */
export function bodyMesh(p, level = 0) {
    const S = new Shape(level),
        D = p.dark,
        A = p.accent,
        low = level > 0,
        ring = (n, k, off = 0) => (k * TAU) / n + off;
    const lerp = V3.lerp,
        below =
            (k, c0 = WHITE, c1 = D) =>
            i =>
                i < k ? c0 : c1;
    // A body: control points of the spine, half heights and half widths at each of them.
    const body = (ctrl, ry, rz, sides, color = WHITE, per = 3) => {
        const pts = curve(ctrl, S.n(per, 2)),
            K = ctrl.length - 1,
            fy = profile(ry.map((v, i) => [i / K, v])),
            fz = profile(rz.map((v, i) => [i / K, v]));
        S.tube(pts, t => [fy(t), fz(t)], sides, color, { capStart: true, capEnd: true });
    };
    // A limb through its joints, from radius r0 to r1, with the lower `dark` share in colour D.
    const limb = (joints, r0, r1, dark = 0.5, sides = 7) => {
        const pts = curve(joints, S.n(2, 1));
        S.tube(
            pts,
            t => r0 + (r1 - r0) * t,
            sides,
            i => (i >= (pts.length - 1) * (1 - dark) ? D : WHITE)
        );
    };
    const eye = (c, r = 0.022, color = [0.04, 0.04, 0.05, 1]) => {
        if (!low) S.ellipsoid(c, [r, r, r], 6, 4, color);
    };
    const leaf = (base, dir, side, length, width, color = WHITE, droop = 0.3, rows = 5) => {
        const pts = [];
        for (let i = 0; i <= S.n(rows, 3); i++) {
            const t = i / S.n(rows, 3);
            pts.push(add(add(base, mul(dir, t * length)), [0, -droop * length * t * t, 0]));
        }
        S.ribbon(pts, t => width * Math.sin(Math.PI * Math.min(1, 0.08 + t * 0.92)) ** 0.7, side, color, {
            fold: 0.25
        });
    };
    // Foliage: an irregular mass, flattened, with lobes that break the outline of the ellipsoid.
    const foliage = (c, ax, seed, color = WHITE, u = 11, w = 7) =>
        S.ellipsoid(
            c,
            ax,
            u,
            w,
            color,
            d =>
                1 +
                0.16 * Math.sin(d[0] * 5.1 + seed) * Math.sin(d[2] * 4.3 - seed) +
                0.1 * Math.sin(d[1] * 7 + seed * 2) +
                0.08 * (noise(Math.round(d[0] * 3), Math.round(d[2] * 3) + seed) - 0.5)
        );
    switch (p.form) {
        case 'ciuffo': {
            const n = low ? Math.min(5, p.blades) : p.blades;
            for (let k = 0; k < n; k++) {
                const a = ring(n, k, 0.3),
                    d = p.spread * (0.4 + (0.6 * ((k * 7) % 5)) / 5),
                    h = p.height * (0.7 + (0.3 * ((k * 3) % 4)) / 4),
                    o = [Math.cos(a), 0, Math.sin(a)],
                    side = [-o[2], 0, o[0]],
                    lean = 0.35 + 0.5 * p.curl;
                const pts = curve(
                    [
                        mul(o, d * 0.2),
                        add(mul(o, d * 0.5), [0, h * 0.5, 0]),
                        add(mul(o, d * (1 + lean)), [0, h * 0.92, 0]),
                        add(mul(o, d * (1.3 + lean * 1.6)), [0, h * (0.95 - 0.25 * p.curl), 0])
                    ],
                    S.n(2, 1)
                );
                S.ribbon(
                    pts,
                    t => 0.035 * (1 - t * 0.85),
                    side,
                    i => (i ? WHITE : D),
                    { fold: 0.3 }
                );
            }
            break;
        }
        case 'felce': {
            const n = S.n(p.fronds, 4);
            for (let k = 0; k < n; k++) {
                const a = ring(n, k),
                    o = [Math.cos(a), 0, Math.sin(a)],
                    side = [-o[2], 0, o[0]],
                    L = p.length * (0.85 + 0.15 * (k % 2)),
                    rise = p.rise + 0.15 * (k % 2);
                const pts = curve(
                    [
                        [0, 0.06, 0],
                        add(mul(o, L * 0.35), [0, 0.06 + rise * L * 0.55, 0]),
                        add(mul(o, L * 0.75), [0, 0.06 + rise * L * 0.5, 0]),
                        add(mul(o, L), [0, 0.06 + rise * L * 0.15, 0])
                    ],
                    S.n(3, 2)
                );
                // Pinnae: the frond widens and narrows with a saw tooth along its edge.
                S.ribbon(
                    pts,
                    t =>
                        p.width *
                        Math.sin(Math.PI * Math.min(1, 0.05 + t)) ** 0.8 *
                        (low ? 1 : 0.8 + 0.4 * (Math.round(t * 24) % 2)),
                    side,
                    WHITE,
                    { fold: 0.35 }
                );
            }
            if (p.heart > 0.4 && !low) {
                const pts = [];
                for (let i = 0; i <= 12; i++) {
                    const t = i / 12,
                        a = t * TAU * 1.2,
                        r = 0.09 * (1 - t * 0.8);
                    pts.push([Math.cos(a) * r * 0.3, 0.1 + 0.12 * t + Math.sin(a) * r, Math.sin(a) * r * 0.2]);
                }
                S.tube(pts, t => 0.025 * (1 - t * 0.6), 5, A);
            }
            break;
        }
        case 'canneto': {
            const n = Math.min(low ? 4 : 8, p.stems);
            for (let k = 0; k < n; k++) {
                const a = ring(n, k, 1.1),
                    d = 0.08 + 0.1 * (k % 3),
                    o = [Math.cos(a), 0, Math.sin(a)],
                    h = p.height * (0.75 + (0.25 * ((k * 5) % 4)) / 4),
                    tip = add(mul(o, d * 1.6 + 0.08), [0, h, 0]);
                const stem = curve([mul(o, d), add(mul(o, d * 1.25), [0, h * 0.55, 0]), tip], S.n(3, 1));
                S.tube(
                    stem,
                    t => 0.024 * (1 - t * 0.5),
                    4,
                    i => (i ? WHITE : D),
                    { capEnd: false }
                );
                for (const q of low ? [] : [0.3 + 0.2 * (k % 2)]) {
                    const at = stem[Math.round(q * (stem.length - 1))],
                        dir = unit(add(o, [Math.sin(a + q * 9) * 0.6, 0.8, Math.cos(a + q * 9) * 0.6]));
                    leaf(at, dir, unit(cross(dir, [0, 1, 0])), h * 0.45, 0.03, WHITE, 0.5, 4);
                }
                if (p.plume > 0.3 && (!low || k % 2 === 0))
                    S.ellipsoid(
                        add(tip, [0, 0.1 + 0.05 * p.plume, 0]),
                        [0.04 + 0.03 * p.plume, 0.12 + 0.1 * p.plume, 0.04 + 0.03 * p.plume],
                        5,
                        3,
                        k % 2 ? A : WHITE,
                        dd => 1 + 0.15 * Math.sin(dd[1] * 9 + k)
                    );
            }
            break;
        }
        case 'albero': {
            const H = p.height,
                top = [p.bend * H * 0.3, H, 0],
                W = p.width * 1.2;
            const trunk = curve(
                [[0, 0, 0], [p.bend * H * 0.1, H * 0.4, 0], [p.bend * H * 0.25, H * 0.75, 0.02], top],
                S.n(3, 2)
            );
            S.tube(trunk, t => p.trunk * (1 + 0.7 * Math.max(0, 1 - t * 6) ** 2) * (1 - 0.45 * t), 7, D, {
                capEnd: false
            });
            if (!low)
                for (let k = 0; k < 4; k++) {
                    const a = k * 1.7 + 0.4,
                        o = [Math.cos(a), 0, Math.sin(a)];
                    S.tube(
                        curve(
                            [
                                add(mul(o, p.trunk * 0.5), [0, H * 0.06, 0]),
                                add(mul(o, p.trunk * 1.6), [0, 0.02, 0]),
                                add(mul(o, p.trunk * 2.6), [0, -0.04, 0])
                            ],
                            1
                        ),
                        t => p.trunk * 0.45 * (1 - t * 0.8),
                        4,
                        D
                    );
                }
            // Branches from the upper trunk towards the crown; `ends` keeps where they arrive.
            const branch = (from, to, r, lift = 0.15) => {
                S.tube(
                    curve([from, add(lerp(from, to, 0.5), [0, lift, 0]), to], S.n(2, 1)),
                    t => r * (1 - 0.6 * t),
                    low ? 3 : 5,
                    D,
                    { capEnd: !low }
                );
                return to;
            };
            const at = t => trunk[Math.round(t * (trunk.length - 1))];
            if (p.crown === 'ombrello') {
                const n = S.n(5, 2);
                for (let k = 0; k < n; k++) {
                    const a = ring(n, k, 0.5),
                        o = [Math.cos(a), 0, Math.sin(a)];
                    branch(at(0.72), add(top, add(mul(o, W * 0.5), [0, 0.08, 0])), p.trunk * 0.55, 0.2);
                }
                for (let k = 0; k < p.layers; k++) {
                    const m = low ? 1 : p.layers > 1 ? 3 : 4;
                    for (let q = 0; q < m; q++) {
                        const a = (q * TAU) / m + k,
                            d = m > 1 ? W * (1 - k * 0.28) * 0.42 : 0;
                        foliage(
                            [top[0] + Math.cos(a) * d, H + 0.14 + k * 0.26 + 0.05 * (q % 2), top[2] + Math.sin(a) * d],
                            [
                                W * (1 - k * 0.28) * (m > 1 ? 0.62 : 1),
                                0.27 - 0.04 * k,
                                W * (1 - k * 0.28) * (m > 1 ? 0.56 : 0.92)
                            ],
                            k * 3.1 + q * 1.7 + H,
                            WHITE,
                            9,
                            6
                        );
                    }
                }
            } else if (p.crown === 'cono') {
                const n = p.layers + 2,
                    step = (H * 0.66) / n;
                for (let k = 0; k < n; k++) {
                    const w = W * 0.62 * (1 - k / (n + 0.5)),
                        y0 = H * 0.34 + k * step,
                        y1 = y0 + step * 1.35,
                        cx = top[0] * (0.4 + (0.6 * k) / n),
                        M = S.n(14, 7);
                    const ringAt = (r, y, jag = 0) =>
                        Array.from({ length: M }, (_, j) => {
                            const a = (j / M) * TAU,
                                rr = r * (1 + jag * (j % 2 ? -1 : 1));
                            return [cx + Math.cos(a) * rr, y, Math.sin(a) * rr];
                        });
                    S.surface(
                        [
                            ringAt(0.02, y1),
                            ringAt(w * 0.55, y0 + step * 0.55),
                            ringAt(w, y0 - step * 0.15, 0.12),
                            ringAt(w * 0.35, y0 + step * 0.2)
                        ],
                        WHITE,
                        { capEnd: true }
                    );
                }
            } else if (p.crown === 'sfere') {
                const n = 3 + p.layers;
                for (let k = 0; k < n; k++) {
                    const a = k * 2.2,
                        o = [Math.cos(a), 0, Math.sin(a)],
                        end = add(top, add(mul(o, 0.4 * W), [0, 0.12 * (k % 2), 0]));
                    if (!low || k < 2) branch(at(0.7 + 0.05 * (k % 3)), end, p.trunk * 0.5);
                    foliage(add(end, [0, 0.12, 0]), [0.36 * W, 0.28 * W, 0.36 * W], k * 1.9);
                }
            } else if (p.crown === 'salice') {
                foliage([top[0], H + 0.05, top[2]], [0.72 * W, 0.48, 0.72 * W], H);
                const n = S.n(14, 6);
                for (let k = 0; k < n; k++) {
                    const a = ring(n, k, 0.2),
                        o = [Math.cos(a), 0, Math.sin(a)],
                        s = add(top, add(mul(o, (0.4 + (0.25 * (k % 3)) / 2) * W), [0, -0.15, 0])),
                        drop = H * (0.3 + 0.35 * noise(k, H));
                    S.ribbon(
                        curve(
                            [
                                s,
                                add(s, add(mul(o, 0.15), [0, -drop * 0.5, 0])),
                                add(s, add(mul(o, 0.2), [0, -drop, 0]))
                            ],
                            S.n(2, 1)
                        ),
                        t => 0.08 * (1 - t * 0.6),
                        [-o[2], 0, o[0]],
                        WHITE,
                        { fold: 0.2 }
                    );
                }
            } else {
                // Palm: rings along the trunk and arched fronds with leaflets.
                const n = S.n(7, 5);
                for (let k = 0; k < n; k++) {
                    const a = ring(n, k),
                        o = [Math.cos(a), 0, Math.sin(a)],
                        side = [-o[2], 0, o[0]],
                        L = 1.15 * W,
                        up = 0.35 + 0.15 * (k % 2);
                    const pts = curve(
                        [
                            top,
                            add(top, add(mul(o, L * 0.35), [0, L * up * 0.6, 0])),
                            add(top, add(mul(o, L * 0.75), [0, L * up * 0.35, 0])),
                            add(top, add(mul(o, L), [0, -L * 0.2, 0]))
                        ],
                        S.n(3, 2)
                    );
                    S.ribbon(
                        pts,
                        t =>
                            0.2 *
                            Math.sin(Math.PI * Math.min(1, 0.05 + t)) ** 0.5 *
                            (low ? 1 : 0.75 + 0.5 * (Math.round(t * 20) % 2)),
                        side,
                        WHITE,
                        { fold: 0.45 }
                    );
                }
                if (!low) S.ellipsoid(add(top, [0, -0.05, 0]), [0.13, 0.1, 0.13], 8, 5, A);
            }
            break;
        }
        case 'arbusto': {
            const n = S.n(p.clumps, 3);
            for (let k = 0; k < n; k++) {
                const a = k * 2.4,
                    d = p.width * (0.2 + (0.25 * (k % 3)) / 2),
                    h = p.height * (0.6 + (0.4 * ((k * 5) % 3)) / 2),
                    c = [Math.cos(a) * d, h, Math.sin(a) * d];
                if (!low)
                    S.tube(
                        curve(
                            [
                                [0, 0, 0],
                                [c[0] * 0.3, h * 0.35, c[2] * 0.3],
                                [c[0] * 0.8, h * 0.8, c[2] * 0.8]
                            ],
                            1
                        ),
                        t => 0.03 * (1 - t * 0.5),
                        4,
                        D
                    );
                foliage(
                    c,
                    [0.24 * p.width + 0.06, 0.2 * p.height + 0.06, 0.24 * p.width + 0.06],
                    k * 2.7,
                    WHITE,
                    low ? 9 : 11,
                    low ? 6 : 7
                );
                if (p.berries && !low && k % 2 === 0)
                    S.ellipsoid(add(c, [Math.cos(a) * 0.14, 0.1, Math.sin(a) * 0.14]), [0.04, 0.04, 0.04], 5, 3, A);
            }
            break;
        }
        case 'colonna': {
            const M = low ? 12 : 40,
                R = S.n(10, 4),
                prof = t => (t < 0.72 ? 1 : Math.sqrt(Math.max(0, 1 - ((t - 0.72) / 0.28) ** 2)) * 0.94 + 0.06);
            const rows = [];
            for (let i = 0; i <= R; i++) {
                const t = i / R,
                    y = p.height * t;
                rows.push(
                    Array.from({ length: M }, (_, j) => {
                        const a = (j / M) * TAU,
                            r =
                                p.girth *
                                prof(t) *
                                (1 - 0.14 * ((1 - Math.cos(a * p.ribs)) / 2) ** 3) *
                                (1 + 0.08 * (1 - t));
                        return [Math.cos(a) * r, y, Math.sin(a) * r];
                    })
                );
            }
            S.surface(rows, WHITE, { capEnd: true });
            for (let k = 0; k < p.arms; k++) {
                const a = k * 2.3 + 0.4,
                    y = p.height * (0.35 + 0.15 * k),
                    o = [Math.cos(a), 0, Math.sin(a)];
                S.tube(
                    curve(
                        [
                            add(mul(o, p.girth * 0.6), [0, y, 0]),
                            add(mul(o, p.girth * 1.7), [0, y + 0.05, 0]),
                            add(mul(o, p.girth * 1.9), [0, y + 0.35, 0]),
                            add(mul(o, p.girth * 1.9), [0, y + 0.7, 0])
                        ],
                        2
                    ),
                    p.girth * 0.45,
                    8,
                    WHITE
                );
            }
            if (p.flower)
                for (let k = 0; k < S.n(6, 4); k++) {
                    const a = ring(S.n(6, 4), k),
                        o = [Math.cos(a), 0, Math.sin(a)];
                    leaf([0, p.height + 0.01, 0], unit(add(o, [0, 0.8, 0])), [-o[2], 0, o[0]], 0.14, 0.05, A, 0.1, 3);
                }
            break;
        }
        case 'cuscino': {
            const M = low ? 8 : 22,
                R = S.n(7, 3),
                rows = [];
            for (let i = 0; i <= R; i++) {
                const t = i / R,
                    th = (t * Math.PI) / 2;
                rows.push(
                    Array.from({ length: M }, (_, j) => {
                        const a = (j / M) * TAU,
                            b = 1 + 0.1 * Math.sin(a * 5 + t * 6) * Math.sin(t * 3);
                        return [
                            Math.cos(a) * p.width * Math.cos(th) * b,
                            0.02 + p.height * Math.sin(th) * b,
                            Math.sin(a) * p.width * Math.cos(th) * b
                        ];
                    })
                );
            }
            S.surface(rows, WHITE, { capEnd: true });
            if (!low)
                for (let k = 0; k < p.shoots; k++) {
                    const a = k * 2.4,
                        d = p.width * (0.3 + (0.55 * (k % 3)) / 2),
                        y = 0.02 + p.height * Math.cos(Math.asin(Math.min(1, d / p.width)));
                    for (let q = 0; q < 4; q++) {
                        const b = (q * TAU) / 4 + a,
                            o = [Math.cos(b), 0, Math.sin(b)];
                        leaf(
                            [Math.cos(a) * d, y, Math.sin(a) * d],
                            unit(add(o, [0, 0.6, 0])),
                            [-o[2], 0, o[0]],
                            0.09,
                            0.035,
                            WHITE,
                            0.2,
                            2
                        );
                    }
                }
            break;
        }
        case 'calice': {
            const n = S.n(p.tubes, 2);
            for (let k = 0; k < n; k++) {
                const a = k * 2.3,
                    d = k ? 0.18 + 0.08 * (k % 2) : 0,
                    x = Math.cos(a) * d,
                    z = Math.sin(a) * d,
                    h = p.height * (1 - 0.15 * k),
                    M = S.n(11, 6),
                    R = S.n(4, 2),
                    rows = [];
                // A vase open at the top: the wall goes up outside and comes back down inside.
                const outer = t => 0.055 + 0.04 * Math.sin(t * Math.PI * 0.9) + 0.1 * t ** 4;
                for (let i = 0; i <= R; i++) {
                    const t = i / R;
                    rows.push(
                        Array.from({ length: M }, (_, j) => {
                            const b = (j / M) * TAU;
                            return [x + Math.cos(b) * outer(t), h * t, z + Math.sin(b) * outer(t)];
                        })
                    );
                }
                rows.push(rows[R].map(q => [x + (q[0] - x) * 0.7, h * 0.92, z + (q[2] - z) * 0.7]));
                S.surface(rows, i => (i >= R ? WHITE : [0.86, 0.84, 0.78, 1]));
                if (!low)
                    S.ellipsoid(
                        [x, h * 0.95, z],
                        [p.plume * 0.7, p.plume * 0.5, p.plume * 0.7],
                        7,
                        4,
                        WHITE,
                        dd => 1 + 0.2 * Math.sin(dd[0] * 7 + k) * Math.sin(dd[2] * 6)
                    );
            }
            break;
        }
        case 'crosta': {
            const n = S.n(p.lobes, 2);
            for (let k = 0; k < n; k++) {
                const a = k * 2.1,
                    d = k ? 0.3 : 0,
                    c = [Math.cos(a) * d, 0.015, Math.sin(a) * d],
                    M = S.n(12, 7),
                    rows = [];
                for (const [f, y] of [
                    [0.05, 0.045],
                    [0.6, 0.04],
                    [1, 0.01]
                ])
                    rows.push(
                        Array.from({ length: M }, (_, j) => {
                            const b = (j / M) * TAU,
                                r = (0.32 + 0.08 * Math.sin(b * 3 + k * 1.7) + 0.04 * Math.sin(b * 7 + k)) * f;
                            return [c[0] + Math.cos(b) * r * 1.15, c[1] + y, c[2] + Math.sin(b) * r];
                        })
                    );
                S.surface(rows, WHITE, { capStart: true });
            }
            if (!low)
                for (let k = 0; k < Math.min(4, p.bumps); k++) {
                    const a = k * 1.9,
                        d = 0.2 + 0.1 * (k % 3);
                    S.ellipsoid([Math.cos(a) * d, 0.06, Math.sin(a) * d], [0.06, 0.04, 0.06], 6, 3, k % 3 ? D : A);
                }
            break;
        }
        case 'fungo': {
            const n = S.n(p.caps, 1);
            for (let k = 0; k < n; k++) {
                const a = k * 2.5,
                    d = k ? 0.25 + 0.1 * k : 0,
                    x = Math.cos(a) * d,
                    z = Math.sin(a) * d,
                    h = p.height * (1 - 0.2 * k),
                    c = p.cap * (1 - 0.15 * k),
                    pale = [0.9, 0.86, 0.78, 1];
                S.tube(
                    curve(
                        [
                            [x, 0, z],
                            [x + 0.02, h * 0.55, z],
                            [x, h, z]
                        ],
                        S.n(2, 1)
                    ),
                    t => c * (0.3 - 0.1 * t) * (1 + 0.5 * Math.max(0, 1 - t * 5)),
                    7,
                    pale,
                    { capEnd: false }
                );
                const depth = p.shape === 'piatto' ? 0.25 : p.shape === 'cupola' ? 0.6 : 0.95,
                    M = S.n(14, 7),
                    R = S.n(4, 2),
                    rows = [];
                // The cap: top surface out to a rolled rim, then the gills underneath back to the stem.
                for (let i = 0; i <= R; i++) {
                    const t = i / R,
                        r = c * Math.sin((t * Math.PI) / 2) ** (p.shape === 'cono' ? 1.4 : 0.8),
                        y = h + c * depth * Math.cos((t * Math.PI) / 2) * (p.shape === 'cono' ? 1 : 0.9);
                    rows.push(
                        Array.from({ length: M }, (_, j) => {
                            const b = (j / M) * TAU,
                                rr = r * (1 + 0.04 * Math.sin(b * 5 + k));
                            return [x + Math.cos(b) * rr, y, z + Math.sin(b) * rr];
                        })
                    );
                }
                rows.push(rows[R].map(q => [x + (q[0] - x) * 0.96, h - c * 0.06, z + (q[2] - z) * 0.96]));
                rows.push(rows[R].map(q => [x + (q[0] - x) * 0.25, h + 0.01, z + (q[2] - z) * 0.25]));
                S.surface(rows, i => (i > R ? shade(D, 1.4) : WHITE));
            }
            break;
        }
        case 'pascolatore': {
            const L = p.length,
                h = p.height,
                y = p.legs + h * 0.38,
                hx = L + p.neck * 0.5,
                hy = y + p.neck * 0.9,
                Z = h * 0.3;
            body(
                [
                    [-L * 1.02, y + h * 0.02, 0],
                    [-L * 0.72, y + h * 0.05, 0],
                    [0, y, 0],
                    [L * 0.58, y + h * 0.03, 0],
                    [L * 0.9, y + h * 0.12, 0],
                    [L + p.neck * 0.22, y + p.neck * 0.5 + h * 0.1, 0],
                    [hx - 0.02, hy + 0.02, 0],
                    [hx + 0.17, hy - 0.05, 0]
                ],
                [h * 0.14, h * 0.34, h * 0.38, h * 0.35, h * 0.24, 0.12, 0.12, 0.05],
                [h * 0.12, Z * 0.92, Z, Z * 0.9, Z * 0.6, 0.1, 0.1, 0.045],
                9,
                WHITE,
                3
            );
            for (const [fx, front] of [
                [0.62, true],
                [-0.62, false]
            ])
                for (const s of [1, -1]) {
                    const x = fx * L,
                        z = s * Z * 0.55,
                        top = [x, y - h * 0.05, z];
                    limb(
                        front
                            ? [top, [x + 0.02, p.legs * 0.72, z], [x + 0.01, p.legs * 0.32, z], [x + 0.04, 0.05, z]]
                            : [
                                  [x, y, z],
                                  [x + 0.07, p.legs * 0.72, z],
                                  [x - 0.07, p.legs * 0.38, z],
                                  [x - 0.01, 0.05, z]
                              ],
                        p.thick * (front ? 1.7 : 2.1),
                        p.thick * 0.75,
                        0.45
                    );
                    if (!low)
                        S.ellipsoid(
                            [x + (front ? 0.055 : 0.01), 0.03, z],
                            [p.thick * 1.25, 0.035, p.thick * 1.1],
                            6,
                            3,
                            [0.12, 0.1, 0.09, 1]
                        );
                }
            S.tube(
                curve(
                    [
                        [-L * 1.02, y + h * 0.02, 0],
                        [-L * 1.1, y - h * 0.1, 0],
                        [-L * 1.12, y - h * 0.2 - p.tail, 0]
                    ],
                    2
                ),
                t => 0.035 * (1 - t * 0.5),
                4,
                i => (i > 3 ? D : WHITE)
            );
            for (let k = 0; k < p.horns; k++) {
                const z = k ? -1 : 1;
                S.tube(
                    curve(
                        [
                            [hx - 0.02, hy + 0.08, z * 0.05],
                            [hx - 0.08, hy + 0.2, z * 0.1],
                            [hx - 0.2, hy + 0.26, z * 0.16]
                        ],
                        2
                    ),
                    t => 0.028 * (1 - t * 0.85),
                    5,
                    A
                );
            }
            if (!low)
                for (const z of [1, -1])
                    leaf(
                        [hx - 0.06, hy + 0.08, z * 0.07],
                        unit([-0.4, 0.5, z * 0.8]),
                        [1, 0, 0],
                        0.11,
                        0.035,
                        WHITE,
                        0.05,
                        3
                    );
            if (p.crest && !low)
                S.ribbon(
                    curve(
                        [
                            [L * 0.2, y + h * 0.36, 0],
                            [L * 0.8, y + h * 0.3, 0],
                            [L + p.neck * 0.2, y + p.neck * 0.55 + h * 0.2, 0],
                            [hx - 0.06, hy + 0.1, 0]
                        ],
                        2
                    ),
                    0.05,
                    [0, 1, 0],
                    A
                );
            for (const z of [1, -1]) eye([hx + 0.07, hy + 0.03, z * 0.085]);
            break;
        }
        case 'cacciatore': {
            const L = p.length,
                h = p.height,
                y = p.legs + h * 0.34,
                Z = h * 0.24,
                hx = L + 0.25,
                hy = y + 0.07;
            body(
                [
                    [-L, y + 0.03, 0],
                    [-L * 0.7, y + 0.05, 0],
                    [-L * 0.1, y + 0.02, 0],
                    [L * 0.5, y + 0.01, 0],
                    [L * 0.82, y + 0.07, 0],
                    [L + 0.1, y + 0.1, 0],
                    [hx + 0.02, hy + 0.02, 0],
                    [hx + 0.2 + p.jaw * 0.6, hy - 0.02, 0]
                ],
                [0.07, h * 0.26, h * 0.22, h * 0.33, h * 0.27, 0.1, 0.11, 0.045],
                [0.06, Z * 0.9, Z * 0.75, Z, Z * 0.85, 0.09, 0.1, 0.04],
                9,
                WHITE,
                3
            );
            if (!low)
                S.tube(
                    curve(
                        [
                            [hx + 0.02, hy - 0.07, 0],
                            [hx + 0.15 + p.jaw * 0.5, hy - 0.1, 0]
                        ],
                        1
                    ),
                    t => [0.03 * (1 - t * 0.4), 0.045 * (1 - t * 0.4)],
                    5,
                    D
                );
            for (const [fx, front] of [
                [0.55, true],
                [-0.62, false]
            ])
                for (const s of [1, -1]) {
                    const x = fx * L,
                        z = s * Z * 0.6;
                    limb(
                        front
                            ? [
                                  [x, y, z],
                                  [x - 0.05, p.legs * 0.62, z * 1.1],
                                  [x + 0.02, p.legs * 0.2, z * 1.1],
                                  [x + 0.09, 0.03, z * 1.1]
                              ]
                            : [
                                  [x, y + 0.02, z],
                                  [x + 0.09, p.legs * 0.62, z * 1.1],
                                  [x - 0.1, p.legs * 0.3, z * 1.1],
                                  [x - 0.02, 0.03, z * 1.1]
                              ],
                        p.thick * 1.8,
                        p.thick * 0.7,
                        0.35
                    );
                    if (!low) S.ellipsoid([x + (front ? 0.11 : 0.01), 0.025, z * 1.1], [0.05, 0.025, 0.035], 6, 3, D);
                }
            S.tube(
                curve(
                    [
                        [-L, y + 0.03, 0],
                        [-L - p.tail * 0.4, y + 0.12, 0],
                        [-L - p.tail * 0.8, y + 0.06, 0],
                        [-L - p.tail, y - 0.06, 0]
                    ],
                    2
                ),
                t => 0.05 * (1 - t * 0.55),
                5,
                i => (i > 6 ? D : WHITE)
            );
            if (!low)
                for (const z of [1, -1])
                    leaf(
                        [hx - 0.03, hy + 0.07, z * 0.06],
                        unit([-0.2, 0.9, z * 0.3]),
                        [1, 0, 0],
                        0.09,
                        0.03,
                        WHITE,
                        0,
                        2
                    );
            for (const z of [1, -1]) eye([hx + 0.09, hy + 0.04, z * 0.07], 0.02, A);
            break;
        }
        case 'bipede': {
            const hip = p.height * 0.55,
                H0 = [0.36, hip + p.height * 0.42, 0],
                ph = p.head;
            body(
                [
                    [-0.3 - p.tail, hip - 0.1, 0],
                    [-0.3 - p.tail * 0.5, hip + 0.02, 0],
                    [-0.14, hip + 0.12, 0],
                    [0.06, hip + 0.14, 0],
                    [0.2, hip + 0.2, 0],
                    [0.3, hip + 0.34, 0],
                    [H0[0] - 0.02, H0[1] - 0.02, 0],
                    [H0[0] + ph * 1.3, H0[1] - ph * 0.2, 0]
                ],
                [0.02, 0.08, 0.21, 0.22, 0.19, 0.08, ph * 0.7, ph * 0.3],
                [0.02, 0.07, 0.17, 0.18, 0.15, 0.07, ph * 0.6, ph * 0.28],
                9,
                WHITE,
                3
            );
            if (!low)
                S.tube(
                    curve(
                        [
                            [H0[0] + 0.02, H0[1] - ph * 0.45, 0],
                            [H0[0] + ph * 1.1, H0[1] - ph * 0.55, 0]
                        ],
                        1
                    ),
                    t => [ph * 0.14, ph * 0.22],
                    5,
                    D
                );
            for (const z of [0.12, -0.12]) {
                limb(
                    [
                        [0, hip + 0.08, z],
                        [0.12, hip * 0.6, z * 1.15],
                        [-0.08, hip * 0.22, z * 1.15],
                        [0.06, 0.055, z * 1.15]
                    ],
                    p.thick * 2,
                    p.thick * 0.7,
                    0.4
                );
                if (!low) S.ellipsoid([0.12, 0.025, z * 1.15], [0.09, 0.025, 0.04], 6, 3, D);
                limb(
                    [
                        [0.22, hip + 0.18, z * 0.75],
                        [0.28, hip + 0.08 - p.arms * 0.3, z * 0.95],
                        [0.36, hip + 0.08 - p.arms, z * 0.85]
                    ],
                    0.03,
                    0.018,
                    0.3,
                    5
                );
            }
            if (p.crest)
                S.ribbon(
                    curve(
                        [
                            [H0[0] - ph * 0.9, H0[1] + ph * 0.4, 0],
                            [H0[0] - ph * 0.2, H0[1] + ph * 0.95, 0],
                            [H0[0] + ph * 0.5, H0[1] + ph * 0.55, 0]
                        ],
                        2
                    ),
                    ph * 0.35,
                    [0, 1, 0],
                    A
                );
            for (const z of [1, -1]) eye([H0[0] + ph * 0.45, H0[1] + ph * 0.15, z * ph * 0.5], 0.02, A);
            break;
        }
        case 'saltatore': {
            const y = p.legs + 0.2,
                h = p.height;
            body(
                [
                    [-0.18 - p.tail, 0.04, 0],
                    [-0.18 - p.tail * 0.4, y * 0.45, 0],
                    [-0.1, y - 0.04, 0],
                    [0, y + 0.06, 0],
                    [0.07, y + h * 0.22, 0],
                    [0.11, y + h * 0.32, 0],
                    [0.16, y + h * 0.36, 0],
                    [0.27, y + h * 0.33, 0]
                ],
                [0.025, 0.06, 0.19, 0.18, 0.13, 0.07, 0.09, 0.035],
                [0.025, 0.05, 0.17, 0.16, 0.12, 0.065, 0.08, 0.03],
                9,
                WHITE,
                3
            );
            for (const z of [0.12, -0.12]) {
                limb(
                    [
                        [-0.04, y - 0.05, z],
                        [0.12, p.legs * 0.5, z * 1.05],
                        [-0.13, p.legs * 0.12, z * 1.05],
                        [0.12, 0.015, z * 1.05]
                    ],
                    0.07,
                    0.025,
                    0.35
                );
                limb(
                    [
                        [0.09, y + 0.1, z * 0.6],
                        [0.15, y - 0.04, z * 0.7],
                        [0.15, y - 0.15, z * 0.65]
                    ],
                    0.03,
                    0.018,
                    0.3,
                    5
                );
            }
            for (const z of [1, -1])
                leaf(
                    [0.12, y + h * 0.38 + 0.04, z * 0.045],
                    unit([-0.35, 1, z * 0.25]),
                    [1, 0, 0],
                    p.ears * 1.8 + 0.06,
                    0.04,
                    WHITE,
                    -0.05,
                    4
                );
            for (const z of [1, -1]) eye([0.21, y + h * 0.37, z * 0.06]);
            break;
        }
        case 'esapode': {
            const s = p.size,
                yb = p.legs * 0.9,
                segs = p.segments + 1,
                front = (segs / 2 - 0.5) * 0.26 * s;
            // Abdomen, thorax and head along one spine, narrowed at the joints.
            const ctrl = [],
                ry = [],
                rz = [];
            for (let k = 0; k < segs; k++) {
                const x = (k - segs / 2 + 0.5) * 0.26 * s,
                    last = k === segs - 1;
                ctrl.push([x - 0.1 * s, yb, 0], [x, yb + 0.01, 0]);
                ry.push(0.05 * s, last ? 0.1 * s : 0.14 * s);
                rz.push(0.06 * s, last ? 0.11 * s : 0.17 * s);
            }
            ctrl.push([front + 0.2 * s, yb - 0.02, 0]);
            ry.push(0.04 * s);
            rz.push(0.05 * s);
            body(ctrl, ry, rz, 8, i => (i > ctrl.length * 2 ? D : WHITE), 2);
            for (let k = 0; k < 3; k++)
                for (const side of [1, -1]) {
                    const x = (k - 1) * 0.16 * s;
                    limb(
                        [
                            [x, yb, 0.08 * side * s],
                            [x + 0.04, p.legs * 1.15, 0.3 * side * s],
                            [x + 0.1, p.legs * 0.45, 0.42 * side * s],
                            [x + 0.14, 0, 0.5 * side * s]
                        ],
                        0.025,
                        0.01,
                        0.7,
                        4
                    );
                }
            for (const side of [1, -1])
                S.tube(
                    curve(
                        [
                            [front + 0.1 * s, yb + 0.03, 0.03 * side],
                            [front + 0.1 + p.antennae * 0.6, yb + p.antennae * 0.8, 0.1 * side],
                            [front + 0.14 + p.antennae, yb + p.antennae * 0.9, 0.16 * side]
                        ],
                        2
                    ),
                    0.01,
                    3,
                    D
                );
            if (p.shell)
                for (const side of [1, -1])
                    S.ellipsoid([-0.08 * s, yb + 0.08 * s, 0.06 * side * s], [0.3 * s, 0.07 * s, 0.1 * s], 10, 5, A);
            break;
        }
        case 'ottopode': {
            const y = p.legs * 0.7,
                b = p.body;
            S.ellipsoid(
                [-b * 0.9, y + 0.02, 0],
                [b * 1.3, b * 0.95, b * 1.15],
                12,
                8,
                WHITE,
                d => 1 + 0.05 * Math.sin(d[0] * 9)
            );
            S.ellipsoid([b * 0.55, y, 0], [b * 0.7, b * 0.55, b * 0.65], 10, 6, WHITE);
            const n = S.n(8, 6);
            for (let k = 0; k < n; k++) {
                const a = ring(n, k, 0.2),
                    x = Math.cos(a),
                    z = Math.sin(a);
                limb(
                    [
                        [b * 0.5 + x * b * 0.5, y, z * b * 0.5],
                        [b * 0.4 + x * p.spread * 0.7, y + p.legs * 0.5, z * p.spread * 0.7],
                        [b * 0.4 + x * p.spread * 1.25, p.legs * 0.35, z * p.spread * 1.25],
                        [b * 0.4 + x * p.spread * 1.6, 0, z * p.spread * 1.6]
                    ],
                    0.03,
                    0.01,
                    0.55,
                    4
                );
            }
            for (let k = 0; k < (low ? 0 : p.eyes); k++)
                S.ellipsoid(
                    [b * 1.15, y + 0.05 + 0.03 * (k >> 1), (k % 2 ? 1 : -1) * (0.04 + 0.03 * (k >> 1))],
                    [0.022, 0.022, 0.022],
                    6,
                    4,
                    A
                );
            break;
        }
        case 'serpentino': {
            const n = p.segments,
                len = n * p.width * 1.6,
                pts = [],
                N = S.n(n * 2, 8);
            for (let i = 0; i <= N; i++) {
                const t = i / N;
                pts.push([(t - 0.5) * len, p.width, Math.sin(t * Math.PI * 2) * p.wave * n * 0.25]);
            }
            const fr = profile([
                [0, 0.15],
                [0.25, 0.8],
                [0.6, 1],
                [0.86, 0.7],
                [0.93, 1.15],
                [1, 0.5]
            ]);
            S.tube(
                pts,
                t => [p.width * fr(t) * 0.85, p.width * fr(t) * 1.05],
                8,
                i => (i >= N - 1 ? D : WHITE),
                { capStart: true }
            );
            if (p.legs && !low)
                for (const t of [0.38, 0.72]) {
                    const i = Math.round(t * N),
                        c = pts[i];
                    for (const s of [1, -1])
                        limb(
                            [
                                [c[0], c[1], c[2] + s * p.width * 0.6],
                                [c[0] + 0.03, c[1] + 0.02, c[2] + s * p.width * 1.6],
                                [c[0] + 0.08, 0, c[2] + s * p.width * 2.1]
                            ],
                            p.width * 0.3,
                            p.width * 0.15,
                            0.5,
                            4
                        );
                }
            const head = pts[N - 1];
            for (const s of [1, -1])
                eye(
                    [head[0] + p.width * 0.2, head[1] + p.width * 0.5, head[2] + s * p.width * 0.55],
                    p.width * 0.18,
                    A
                );
            break;
        }
        case 'volatore': {
            const B = p.body;
            body(
                [
                    [-B - p.tail * 0.3, 0.01, 0],
                    [-B * 0.5, 0, 0],
                    [B * 0.35, 0.02, 0],
                    [B * 0.75, 0.05, 0],
                    [B + 0.04, 0.07, 0],
                    [B + 0.14, 0.06, 0]
                ],
                [0.03, 0.1, 0.11, 0.065, 0.065, 0.03],
                [0.035, 0.11, 0.12, 0.06, 0.06, 0.03],
                8,
                WHITE,
                2
            );
            if (!low)
                S.tube(
                    curve(
                        [
                            [B + 0.12, 0.06, 0],
                            [B + 0.26, 0.035, 0]
                        ],
                        1
                    ),
                    t => 0.03 * (1 - t * 0.9),
                    4,
                    A,
                    { capEnd: false }
                );
            // Wings: a surface from the body to the tip, with a feathered trailing edge, lying along z.
            for (const side of [1, -1]) {
                const R = S.n(6, 3),
                    rows = [];
                for (let i = 0; i <= R; i++) {
                    const t = i / R,
                        z = side * (0.07 + t * (p.span * 1.05)),
                        lead = [B * 0.35 - t * B * 0.55, 0.03 + 0.05 * Math.sin(t * Math.PI), z],
                        trail = [
                            -B * 0.35 - t * B * (0.2 + 0.15 * Math.sin(t * Math.PI)) - (low ? 0 : 0.05 * (i % 2)),
                            0.02 + 0.03 * Math.sin(t * Math.PI),
                            z
                        ];
                    const w = 1 - t * t * 0.75;
                    rows.push([
                        lead,
                        lerp(lead, trail, 0.5 * w + 0.25).map((v, q) => (q === 1 ? v + 0.015 : v)),
                        lerp(lead, trail, w)
                    ]);
                }
                S.surface(rows, i => (i >= R - 1 ? D : WHITE), { closed: false });
            }
            S.ribbon(
                curve(
                    [
                        [-B, 0.01, 0],
                        [-B - p.tail * 0.5, 0.015, 0],
                        [-B - p.tail - 0.05, 0.02, 0]
                    ],
                    2
                ),
                t => 0.05 + 0.1 * t,
                [0, 0, 1],
                WHITE,
                { fold: -0.1 }
            );
            if (p.crest)
                S.ribbon(
                    curve(
                        [
                            [B - 0.04, 0.11, 0],
                            [B + 0.03, 0.17, 0],
                            [B + 0.1, 0.1, 0]
                        ],
                        2
                    ),
                    0.03,
                    [0, 1, 0],
                    A
                );
            for (const z of [1, -1]) eye([B + 0.1, 0.09, z * 0.05], 0.015);
            break;
        }
        case 'medusa': {
            const M = S.n(20, 10),
                R = S.n(7, 4),
                rows = [];
            for (let i = 0; i <= R; i++) {
                const t = i / R,
                    th = (t * Math.PI) / 2;
                rows.push(
                    Array.from({ length: M }, (_, j) => {
                        const a = (j / M) * TAU,
                            frill = t > 0.85 ? 1 + 0.06 * Math.sin(a * 9) : 1;
                        return [
                            Math.cos(a) * p.dome * Math.sin(th) * frill,
                            0.1 + p.dome * 0.45 * Math.cos(th) - (t > 0.85 ? 0.04 * (j % 2) : 0),
                            Math.sin(a) * p.dome * 0.75 * Math.sin(th) * frill
                        ];
                    })
                );
            }
            rows.push(rows[R].map(q => [q[0] * 0.8, 0.06, q[2] * 0.8]));
            S.surface(rows, i => (i > R ? shade(A, 0.8) : WHITE));
            const sail = curve(
                [
                    [-p.dome * 0.6, 0.14, 0],
                    [-p.dome * 0.2, 0.14 + p.sail * 1.4, 0],
                    [p.dome * 0.4, 0.14 + p.sail * 0.9, 0],
                    [p.dome * 0.6, 0.14, 0]
                ],
                S.n(3, 2)
            );
            S.surface([sail.map(q => [q[0] * 0.9, 0.14, 0]), sail], i => (i ? WHITE : WHITE), { closed: false });
            const n = S.n(p.tentacles, 3);
            for (let k = 0; k < n; k++) {
                const a = ring(n, k),
                    x = Math.cos(a) * p.dome * 0.5,
                    z = Math.sin(a) * p.dome * 0.37;
                S.tube(
                    curve(
                        [
                            [x, 0.05, z],
                            [x * 1.2, -p.drop * 0.35, z * 1.2 + 0.05 * Math.sin(k)],
                            [x * 0.95, -p.drop * 0.7, z * 0.9],
                            [x * 0.8, -p.drop, z * 0.85]
                        ],
                        2
                    ),
                    t => 0.03 * (1 - t * 0.7),
                    4,
                    shade(A, 1)
                );
            }
            break;
        }
        default:
            throw new Error('Forma senza piano corporeo: ' + p.form);
    }
    return S.mesh();
}
/** A short text key of a plan: two species share it only if their shapes are the same. */
export const planKey = p => JSON.stringify(p);
