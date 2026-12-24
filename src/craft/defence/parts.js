/** Pieces of the warships: armour, turrets, bridges, engines. */
import { AMBER, GREEN, hash, RED, section, TAU, WHITE } from '../kit.js';
import { mast, smallDish } from '../parts.js';

export const GUN = [1, 0.38, 0.26, 1],
    SHIELD = [0.45, 0.8, 1, 1],
    ENGINE = [0.55, 0.78, 1, 1];

export const around = (n, f, offset = 0) => {
    for (let s = 0; s < n; s++) f(offset + (s / n) * TAU, s);
};

const shade = (c, k) => [c[0] * k, c[1] * k, c[2] * k, c[3] ?? 1];

/** Armoured hull through faceted sections from the bow (+z): dark keel, a band in the trim colour across
 * the back behind the bow and a darker armour belt every third section. `prof` lists [t, width, height,
 * centre]. */
export function armour(k, L, prof, n = 8) {
    const st = k.style,
        top = Math.round(n / 2),
        sec = prof.map(([t, w, h, cy = 0]) => section(L / 2 - t * L, Math.max(0.05, w), Math.max(0.05, h), cy, n, 1.9));
    const paint = (m, s, q) => {
        if (q === 0 || q === n - 1) return st.dark;
        if (s === 1 && q > 1 && q < n - 2) return st.trim;
        if (s % 3 === 2) return shade(st.hull, 0.7);
        return shade(st.hull, 0.88 + 0.18 * hash(s, q, L));
    };
    k.hull();
    k.loft(sec, { paint });
    return sec;
}

/** Laser turret of radius r at p with n barrels along +z; `flip` mounts it under the hull. */
export function turret(k, p, r, n = 2, flip = false) {
    k.push(p, [0, 0, flip ? Math.PI : 0]);
    k.steel();
    k.cyl(r * 1.1, r, 0, r * 0.3, 12);
    k.hull();
    k.box([0, r * 0.55, r * 0.05], [r * 0.72, r * 0.27, r * 0.8], r * 0.5);
    k.dark();
    k.box([0, r * 0.55, r * 0.86], [r * 0.58, r * 0.2, r * 0.06]);
    for (let i = 0; i < n; i++) {
        const x = (i - (n - 1) / 2) * r * 0.42;
        k.steel();
        k.beam([x, r * 0.55, r * 0.9], [x, r * 0.55, r * 3], r * 0.08);
        k.glow(GUN, 2);
        k.box([x, r * 0.55, r * 3], [r * 0.1, r * 0.1, r * 0.04]);
    }
    k.pop();
}

/** Point defence: a small dome with one barrel. */
export function pointDefence(k, p, r, flip = false) {
    k.push(p, [0, 0, flip ? Math.PI : 0]);
    k.dark();
    k.sphere([0, 0, 0], r, 10, 6, 0, Math.PI / 2);
    k.steel();
    k.beam([0, r * 0.6, 0], [0, r * 1.1, r * 1.9], r * 0.14);
    k.pop();
}

/** Launcher of interceptor drones: a box with a grid of tube mouths facing +z. */
export function launcher(k, p, w, h, len, rows, cols) {
    k.push(p);
    k.dark();
    k.box([0, 0, 0], [w, h, len], 0.5);
    for (let i = 0; i < rows; i++)
        for (let j = 0; j < cols; j++) {
            k.glow(GUN, 1);
            k.box(
                [((j - (cols - 1) / 2) * w * 1.6) / cols, ((i - (rows - 1) / 2) * h * 1.6) / rows, len + 0.01],
                [(w * 0.55) / cols, (h * 0.55) / rows, 0.02]
            );
        }
    k.pop();
}

/** Command tower at p, w wide, h high, d deep, with lit windows towards the bow and a radar mast. */
export function bridge(k, p, w, h, d, dish = true) {
    k.push(p);
    k.hull();
    k.box([0, h / 2, 0], [w, h / 2, d], 0.45);
    k.dark();
    k.box([0, h + 0.06, -d * 0.2], [w * 0.8, 0.06, d * 0.7]);
    for (let row = 0; row < 2; row++)
        for (let i = 0; i < Math.max(2, Math.round(w * 6)); i++)
            k.pane(
                [-w * 0.8 + (i * w * 1.6) / Math.max(1, Math.round(w * 6) - 1), h * (0.62 + row * 0.2), d + 0.012],
                [0, 0, 1],
                [1, 0, 0],
                0.1,
                0.05
            );
    k.push([0, h + 0.1, -d * 0.4]);
    mast(k, h * 0.9, 1, 1.3);
    k.pop();
    if (dish) {
        k.push([w * 0.55, h + 0.1, -d * 0.1], [0.4, 0, 0]);
        smallDish(k, Math.min(0.45, w * 0.5), 0.12);
        k.pop();
    }
    k.pop();
}

/** Shield emitter at p: a ring around a glowing core. */
export function shieldEmitter(k, p, r) {
    k.push(p);
    k.steel();
    k.cyl(r * 0.45, r * 0.3, 0, r * 0.5, 10);
    k.accent(0.6);
    k.push([0, r * 0.55, 0]);
    k.torus(r, r * 0.1, 28, 6);
    k.pop();
    k.glow(SHIELD, 3);
    k.sphere([0, r * 0.55, 0], r * 0.32, 12, 8);
    k.light([0, r * 0.55, 0], SHIELD, r * 0.55, 0);
    k.pop();
}

/** Hangar mouth on the face z of a hull, w wide and h high at height y, lit inside. */
export function bay(k, z, w, h, y = 0, facing = 1, x = 0) {
    k.push([x, 0, 0]);
    k.dark();
    k.box([0, y, z], [w, h, 0.1]);
    k.glow(k.style.window, 1.4);
    k.box([0, y, z + facing * 0.11], [w * 0.86, h * 0.8, 0.01]);
    k.accent(0.5);
    for (const sx of [1, -1]) k.box([sx * w * 1.04, y, z + facing * 0.05], [0.04, h * 1.05, 0.07]);
    k.pop();
}

/** Hexagonal section of an armour plate: half width w, half height h, centre height y, chamfer c. */
const plateSec = (z, w, h, y, c) => ({
    z,
    pts: [
        [w * (1 - c), y - h],
        [w, y],
        [w * (1 - c), y + h],
        [-w * (1 - c), y + h],
        [-w, y],
        [-w * (1 - c), y - h]
    ]
});

/** Armour plate through stations [z, w, h, y] from the bow to the stern, centred at x: a lit top, two
 * shaded bevels on each side and a dark underside. `tone` is hull, dark, steel or trim (the fleet colour). */
export function plate(k, stations, tone = 'hull', x = 0, c = 0.3) {
    // Long plates are cut into panels about 0.8 units long, each with its own shade, and every fourth seam
    // is a darker joint, so the armour reads as plating.
    const st = k.style,
        base = st[tone],
        cut = [];
    stations.forEach((a, i) => {
        cut.push(a);
        const b = stations[i + 1];
        if (!b) return;
        const n = k.low ? 1 : Math.max(1, Math.round((a[0] - b[0]) / 0.8));
        for (let j = 1; j < n; j++) cut.push(a.map((v, m) => v + ((b[m] - v) * j) / n));
    });
    const panel = s => (tone === 'trim' ? 1 : s % 4 === 3 ? 0.74 : 0.88 + 0.2 * hash(s, x, stations.length));
    const paint = (m, s, q) =>
        shade(base, panel(s) * (q === 2 ? 1.04 : q === 1 || q === 3 ? 0.84 : q === 5 ? 0.45 : 0.66));
    k.push([x, 0, 0]);
    k.paint(base, tone === 'trim' ? 0.4 : 0.55, 0.5);
    k.loft(
        cut.map(([z, w, h, y]) => plateSec(z, w, h, y, c)),
        { paint }
    );
    k.pop();
}

/** Dark recessed strip along both sides of a hull at height y, from z0 to z1, set in by `inset`. */
function recess(k, W, H, y, z0, z1) {
    for (const sx of [1, -1])
        plate(
            k,
            [
                [z0, 0.06, H, y],
                [z1, 0.06, H, y]
            ],
            'dark',
            sx * W,
            0.2
        );
}

/** Field of greebles on a deck: a low box covered with small blocks. */
function greebles(k, c, h, n = 2) {
    k.steel();
    k.box(c, h, 0.4, n);
}

/** Band in the fleet colour wrapped across the top of a plate at z: a thin raised plate. */
export const band = (k, z, len, w, y, x = 0) =>
    plate(
        k,
        [
            [z + len / 2, w, 0.035, y],
            [z - len / 2, w, 0.035, y]
        ],
        'trim',
        x,
        0.2
    );

/** Engine bank at the stern z: a dark housing with cols × rows rectangular nozzles glowing blue-white, and
 * one flame for each column. */
export function engineBank(k, z, w, h, cols, rows, y = 0, x = 0) {
    const cw = (2 * w) / cols,
        rh = (2 * h) / rows;
    k.push([x, y, z]);
    k.dark();
    k.box([0, 0, 0.25], [w * 1.04, h * 1.06, 0.3], 0.5);
    for (let i = 0; i < cols; i++)
        for (let j = 0; j < rows; j++) {
            const cx = -w + cw * (i + 0.5),
                cy = -h + rh * (j + 0.5);
            k.steel();
            k.box([cx, cy, -0.08], [cw * 0.44, rh * 0.4, 0.1]);
            k.glow(glowOf(k), 3.2);
            k.box([cx, cy, -0.19], [cw * 0.34, rh * 0.3, 0.01]);
        }
    for (let i = 0; i < cols; i++) k.flame([-w + cw * (i + 0.5), 0, -0.5], glowOf(k), Math.min(cw * 1.1, h * 1.4));
    k.pop();
}

/** Thin fin at p, length len and height h, swept back, canted by `cant` around the bow axis. */
function vane(k, p, len, h, cant = 0, sweep = 0.35) {
    k.push(p, [0, 0, cant]);
    k.hull();
    k.push([0, 0, 0], [0, 0, Math.PI / 2]);
    k.extrude(
        [
            [0, len * 0.5],
            [h, len * (0.5 - sweep)],
            [h, -len * (0.5 - sweep * 0.3)],
            [0, -len * 0.5]
        ],
        -0.035,
        0.035
    );
    k.pop();
    k.trim();
    k.box([0, h * 0.93, -len * (0.15 + sweep * 0.2)], [0.045, h * 0.07, len * 0.2]);
    k.pop();
}

/** Antenna from a to b with a light at the tip. */
export function spike(k, a, b, color = WHITE, blink = 1.3) {
    k.steel();
    k.beam(a, b, 0.025);
    k.light(b, color, 0.05, blink);
}

/** Lit windows along the side x of a plate, at height y between z0 and z1, on both sides. */
export function portholes(k, x, y, z0, z1, n) {
    for (let i = 0; i < n; i++) {
        if (hash(i, x, y) < 0.2) continue;
        const z = z0 + ((z1 - z0) * (i + 0.5)) / n;
        for (const sx of [1, -1]) k.pane([sx * (x + 0.015), y, z], [sx, 0, 0], [0, 0, 1], 0.12, 0.05);
    }
}

/** Running lights: red to port (+x), green to starboard (−x). */
export function nav(k, X, y, z) {
    k.light([X, y, z], RED, 0.07, 0.9);
    k.light([-X, y, z], GREEN, 0.07, 0.9);
}

/** Flight deck lights of a carrier pod at x: a chase of amber lights along both edges. */
export function runway(k, x, z0, z1, w, y, n = 6) {
    for (let i = 0; i < n; i++)
        for (const sx of [1, -1])
            k.light([x + sx * w, y, z1 - ((z1 - z0) * i) / n], i ? AMBER : WHITE, 0.05, -(i * 0.09));
}

/** Pointed prong at x, y from z0 (tip) back to z1, half width w and half height h. */
export const prong = (k, x, y, z0, z1, w, h, tone = 'hull') =>
    plate(
        k,
        [
            [z0, 0.02, 0.02, y],
            [z0 - (z0 - z1) * 0.45, w, h, y],
            [z1, w * 0.85, h * 0.85, y]
        ],
        tone,
        x,
        0.5
    );

/** Flat blade in the plane y: a thin triangle from its root (x0, z0 to z1) out to the tip (x1, zt). */
export function blade(k, y, x0, z0, z1, x1, zt, t = 0.04) {
    k.dark();
    k.extrude(
        [
            [x0, z0],
            [x1, zt],
            [x0, z1]
        ],
        y - t,
        y + t
    );
    k.trim();
    k.extrude(
        [
            [x1, zt],
            [x1 - (x1 - x0) * 0.18, zt + (z0 - zt) * 0.18],
            [x1 - (x1 - x0) * 0.18, zt - (zt - z1) * 0.18]
        ],
        y - t - 0.01,
        y + t + 0.01
    );
}

/** Engine glow of the style: amber in the defence fleet. */
const glowOf = k => k.style.engine || ENGINE;

/** Engine pod at the stern z of a sponson: an angular block with one glowing nozzle and a flame. */
export function pod(k, x, y, z0, z1, w, h) {
    plate(
        k,
        [
            [z0, w * 0.4, h * 0.4, y],
            [z0 - (z0 - z1) * 0.3, w, h, y],
            [z1, w, h, y]
        ],
        'steel',
        x,
        0.45
    );
    k.glow(glowOf(k), 3.2);
    k.box([x, y, z1 - 0.02], [w * 0.7, h * 0.6, 0.02]);
    k.flame([x, y, z1 - w], glowOf(k), w * 1.8);
}
