/** Defence fleet (1.47.0): eleven ship classes, from the fighter to the super-carrier, and five defensive
 * stations, built in the defence style (src/craft/styles.js). Ships point the bow towards +z with y up, as in
 * src/craft/ships.js; their hulls are faceted and armoured, with laser turrets, point defence, launchers of
 * interceptor drones, radar masts, shield emitters, hangars and flight decks. The fleet guards the stations
 * and the gate of its system against the natural threats and the swarm of the later releases. Every model is
 * built from its seed, and its structural choices are written down as the recipe. */
import { Kit, TAU, hash, section, assemble, WHITE, RED, GREEN, AMBER } from './kit.js';
import { mast, smallDish, hangar, radiator, solarWing, polyhedron, windowRing } from './parts.js';
import { canopy, wingPair } from './ships.js';

const GUN = [1, 0.38, 0.26, 1],
    SHIELD = [0.45, 0.8, 1, 1],
    ENGINE = [0.55, 0.78, 1, 1];
const around = (n, f, offset = 0) => {
    for (let s = 0; s < n; s++) f(offset + (s / n) * TAU, s);
};
const shade = (c, k) => [c[0] * k, c[1] * k, c[2] * k, c[3] ?? 1];

/** Armoured hull through faceted sections from the bow (+z): dark keel, a band in the trim colour across
 * the back behind the bow and a darker armour belt every third section. `prof` lists [t, width, height,
 * centre]. */
function armour(k, L, prof, n = 8) {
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
function turret(k, p, r, n = 2, flip = false) {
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
function pointDefence(k, p, r, flip = false) {
    k.push(p, [0, 0, flip ? Math.PI : 0]);
    k.dark();
    k.sphere([0, 0, 0], r, 10, 6, 0, Math.PI / 2);
    k.steel();
    k.beam([0, r * 0.6, 0], [0, r * 1.1, r * 1.9], r * 0.14);
    k.pop();
}
/** Launcher of interceptor drones: a box with a grid of tube mouths facing +z. */
function launcher(k, p, w, h, len, rows, cols) {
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
function bridge(k, p, w, h, d, dish = true) {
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
function shieldEmitter(k, p, r) {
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
function bay(k, z, w, h, y = 0, facing = 1, x = 0) {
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
function plate(k, stations, tone = 'hull', x = 0, c = 0.3) {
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
const band = (k, z, len, w, y, x = 0) =>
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
function engineBank(k, z, w, h, cols, rows, y = 0, x = 0) {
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
function spike(k, a, b, color = WHITE, blink = 1.3) {
    k.steel();
    k.beam(a, b, 0.025);
    k.light(b, color, 0.05, blink);
}
/** Lit windows along the side x of a plate, at height y between z0 and z1, on both sides. */
function portholes(k, x, y, z0, z1, n) {
    for (let i = 0; i < n; i++) {
        if (hash(i, x, y) < 0.2) continue;
        const z = z0 + ((z1 - z0) * (i + 0.5)) / n;
        for (const sx of [1, -1]) k.pane([sx * (x + 0.015), y, z], [sx, 0, 0], [0, 0, 1], 0.12, 0.05);
    }
}
/** Running lights: red to port (+x), green to starboard (−x). */
function nav(k, X, y, z) {
    k.light([X, y, z], RED, 0.07, 0.9);
    k.light([-X, y, z], GREEN, 0.07, 0.9);
}
/** Flight deck lights of a carrier pod at x: a chase of amber lights along both edges. */
function runway(k, x, z0, z1, w, y, n = 6) {
    for (let i = 0; i < n; i++)
        for (const sx of [1, -1])
            k.light([x + sx * w, y, z1 - ((z1 - z0) * i) / n], i ? AMBER : WHITE, 0.05, -(i * 0.09));
}

/** Pointed prong at x, y from z0 (tip) back to z1, half width w and half height h. */
const prong = (k, x, y, z0, z1, w, h, tone = 'hull') =>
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
function blade(k, y, x0, z0, z1, x1, zt, t = 0.04) {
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
function pod(k, x, y, z0, z1, w, h) {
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

// Ships. Dark, angular and asymmetric hulls: faceted armour plates, prongs of different length, blades and
// spikes, sponsons and pods on one side, command spires set off the axis, panels and joints in the fleet
// colour and banks of engines glowing amber.
function caccia(d, st) {
    const k = new Kit(st),
        L = d.range(3.8, 4.3),
        W = d.range(0.45, 0.55),
        H = W * 0.5,
        wing = d.cycle('ali', ['a freccia', 'a lama', 'a delta']),
        side = d.choose('punta lunga', ['sinistra', 'destra']);
    const sx = side === 'sinistra' ? 1 : -1;
    plate(
        k,
        [
            [L * 0.3, W * 0.3, H * 0.5, 0],
            [L * 0.05, W * 0.7, H, 0],
            [-L * 0.4, W * 0.75, H, 0],
            [-L * 0.5, W * 0.6, H * 0.8, 0]
        ],
        'hull',
        0,
        0.45
    );
    prong(k, sx * W * 0.3, 0, L * 0.62, L * 0.1, W * 0.2, H * 0.45, 'steel');
    prong(k, -sx * W * 0.3, -H * 0.1, L * 0.42, L * 0.1, W * 0.16, H * 0.35, 'steel');
    canopy(k, L * 0.12, -L * 0.12, W * 0.3, H * 0.9, H * 0.3);
    const plan =
        wing === 'a freccia'
            ? [
                  [W * 0.7, -L * 0.05],
                  [W * 2.4, -L * 0.32],
                  [W * 2.2, -L * 0.42],
                  [W * 0.7, -L * 0.34]
              ]
            : wing === 'a lama'
              ? [
                    [W * 0.7, L * 0.05],
                    [W * 2.6, -L * 0.22],
                    [W * 2.6, -L * 0.28],
                    [W * 0.7, -L * 0.3]
                ]
              : [
                    [W * 0.7, L * 0.08],
                    [W * 2.2, -L * 0.4],
                    [W * 0.7, -L * 0.42]
                ];
    wingPair(k, plan, -H * 0.2, 0.03);
    blade(k, H * 0.9, sx * W * 0.1, -L * 0.1, -L * 0.45, sx * W * 0.15, -L * 0.5);
    engineBank(k, -L * 0.5, W * 0.45, H * 0.55, 2, 1);
    return assemble([[k]]);
}
function intercettore(d, st) {
    const k = new Kit(st),
        L = d.range(4.8, 5.4),
        W = d.range(0.36, 0.42),
        H = W * 0.7,
        fins = d.count('lame', 2, 3),
        probe = d.choose('sonda', ['destra', 'sinistra']);
    prong(k, 0, 0, L * 0.5, -L * 0.2, W * 0.5, H * 0.6);
    plate(
        k,
        [
            [-L * 0.15, W * 0.7, H * 0.8, 0],
            [-L * 0.25, W * 1.05, H * 1.1, 0],
            [-L * 0.5, W * 1.05, H * 1.1, 0]
        ],
        'steel',
        0,
        0.45
    );
    engineBank(k, -L * 0.5, W * 0.9, H * 0.9, 2, 2);
    canopy(k, L * 0.15, -L * 0.05, W * 0.28, H * 0.5, H * 0.26);
    const sx = probe === 'destra' ? -1 : 1;
    for (let i = 0; i < fins; i++) {
        const s2 = i % 2 ? -1 : 1,
            y = i === 2 ? H * 1.1 : 0;
        blade(k, y, s2 * W, -L * 0.15, -L * 0.45, s2 * W * (i === 2 ? 1.2 : 2.6), -L * 0.02 - i * L * 0.04);
    }
    spike(k, [sx * W * 0.3, H * 0.2, L * 0.1], [sx * W * 0.3, H * 0.2, L * 0.72], RED, 1.6);
    nav(k, W * 1.1, 0, -L * 0.45);
    return assemble([[k]]);
}
function pattugliatore(d, st) {
    const k = new Kit(st),
        L = d.range(5.8, 6.4),
        W = d.range(0.75, 0.85),
        H = W * 0.5,
        guns = d.count('canne', 1, 2),
        side = d.choose('sponsone', ['sinistra', 'destra']);
    const sx = side === 'sinistra' ? 1 : -1;
    prong(k, 0, -H * 0.1, L * 0.5, L * 0.1, W * 0.5, H * 0.7);
    plate(
        k,
        [
            [L * 0.2, W * 0.8, H, 0],
            [-L * 0.3, W, H * 1.1, 0],
            [-L * 0.5, W * 0.9, H, 0]
        ],
        'hull',
        0,
        0.45
    );
    plate(
        k,
        [
            [L * 0.05, W * 0.35, H * 0.3, H * 1.2],
            [-L * 0.35, W * 0.45, H * 0.4, H * 1.3]
        ],
        'steel',
        -sx * W * 0.2,
        0.5
    );
    k.steel();
    k.box([sx * W * 1.1, 0, -L * 0.05], [W * 0.2, H * 0.15, L * 0.1]);
    pod(k, sx * W * 1.4, 0, L * 0.2, -L * 0.45, W * 0.3, H * 0.5);
    turret(k, [sx * W * 1.4, H * 0.5, L * 0.02], 0.26, guns);
    spike(k, [-sx * W * 0.9, H * 0.2, L * 0.1], [-sx * W * 1.1, H * 0.2, L * 0.55]);
    bridge(k, [-sx * W * 0.2, H * 1.7, -L * 0.2], 0.2, 0.3, 0.22, false);
    blade(k, -H * 0.9, 0, -L * 0.05, -L * 0.4, 0, -L * 0.45);
    engineBank(k, -L * 0.5, W * 0.7, H * 0.75, 2, 2);
    k.light([0, -H * 0.2, L * 0.5], WHITE, 0.1, 0);
    nav(k, W * 1.75, 0, -L * 0.3);
    return assemble([[k]]);
}
function corvetta(d, st) {
    const k = new Kit(st),
        L = d.range(7.2, 7.9),
        W = d.range(0.9, 1),
        H = W * 0.5,
        rows = d.count('file di lanciatori', 1, 2),
        side = d.choose('punta lunga', ['sinistra', 'destra']);
    const sx = side === 'sinistra' ? 1 : -1;
    plate(
        k,
        [
            [L * 0.3, W * 0.55, H * 0.6, 0],
            [L * 0.05, W, H, 0],
            [-L * 0.4, W * 1.05, H * 1.05, 0],
            [-L * 0.5, W * 0.95, H * 0.95, 0]
        ],
        'hull',
        0,
        0.45
    );
    prong(k, sx * W * 0.45, 0, L * 0.62, L * 0.1, W * 0.3, H * 0.55);
    prong(k, -sx * W * 0.45, -H * 0.1, L * 0.46, L * 0.1, W * 0.26, H * 0.5);
    plate(
        k,
        [
            [L * 0.1, W * 0.3, H * 0.3, H * 1.1],
            [-L * 0.4, W * 0.5, H * 0.45, H * 1.2]
        ],
        'steel',
        0,
        0.5
    );
    for (const z of [0.0, -0.25]) band(k, L * z, L * 0.03, W * 1.06, H * 0.7);
    turret(k, [0, H * 1.45, L * 0.02], 0.32, 2);
    bridge(k, [-sx * W * 0.3, H * 1.6, -L * 0.28], W * 0.2, 0.5, 0.32);
    launcher(k, [sx * W * 0.55, H * 1.0, -L * 0.15], W * 0.2, 0.1 * rows, 0.3, rows, 2);
    blade(k, H * 0.5, sx * W * 1.0, -L * 0.1, -L * 0.45, sx * W * 2.0, -L * 0.4);
    blade(k, H * 0.5, -sx * W * 1.0, -L * 0.25, -L * 0.45, -sx * W * 1.5, -L * 0.45);
    engineBank(k, -L * 0.5, W * 0.85, H * 0.85, 3, 2);
    nav(k, W * 1.08, 0, -L * 0.4);
    return assemble([[k]]);
}
function fregata(d, st) {
    const k = new Kit(st),
        L = d.range(9.2, 9.8),
        W = d.range(1.05, 1.15),
        H = W * 0.5,
        aft = d.choose('torretta di poppa', ['dorsale', 'ventrale']),
        side = d.choose("lato dell'hangar", ['sinistra', 'destra']);
    const sx = side === 'sinistra' ? 1 : -1;
    plate(
        k,
        [
            [L * 0.3, W * 0.5, H * 0.55, 0],
            [L * 0.05, W * 0.95, H, 0],
            [-L * 0.4, W, H * 1.05, 0],
            [-L * 0.5, W * 0.9, H * 0.95, 0]
        ],
        'hull',
        0,
        0.45
    );
    prong(k, 0, -H * 0.5, L * 0.58, L * 0.15, W * 0.25, H * 0.4, 'steel');
    plate(
        k,
        [
            [L * 0.15, W * 0.35, H * 0.3, H * 1.05],
            [-L * 0.42, W * 0.5, H * 0.45, H * 1.2]
        ],
        'steel',
        -sx * W * 0.15,
        0.5
    );
    k.steel();
    k.box([sx * W * 1.2, 0, -L * 0.05], [W * 0.3, H * 0.2, L * 0.12]);
    plate(
        k,
        [
            [L * 0.25, W * 0.3, H * 0.5, 0],
            [L * 0.1, W * 0.45, H * 0.75, 0],
            [-L * 0.4, W * 0.45, H * 0.75, 0]
        ],
        'hull',
        sx * W * 1.75,
        0.45
    );
    bay(k, L * 0.245, W * 0.32, H * 0.45, 0, 1, sx * W * 1.75);
    pod(k, sx * W * 1.75, -H * 0.2, -L * 0.3, -L * 0.48, W * 0.3, H * 0.4);
    k.steel();
    k.box([-sx * W * 1.1, 0, -L * 0.25], [W * 0.2, H * 0.15, L * 0.06]);
    launcher(k, [-sx * W * 1.35, 0, -L * 0.2], W * 0.18, H * 0.3, 0.4, 2, 1);
    turret(k, [0, H * 1.0, L * 0.15], 0.36, 2);
    turret(
        k,
        aft === 'dorsale' ? [-sx * W * 0.15, H * 1.62, -L * 0.3] : [0, -H * 0.95, -L * 0.15],
        0.32,
        2,
        aft !== 'dorsale'
    );
    bridge(k, [-sx * W * 0.15, H * 1.62, -L * 0.08], W * 0.22, 0.55, 0.35);
    for (const z of [0.05, -0.3]) band(k, L * z, L * 0.03, W * 1.02, H * 0.72);
    blade(k, 0, -sx * W, -L * 0.35, -L * 0.5, -sx * W * 2, -L * 0.48);
    engineBank(k, -L * 0.5, W * 0.8, H * 0.85, 3, 2);
    spike(k, [sx * W * 0.3, 0, L * 0.3], [sx * W * 0.35, 0, L * 0.62]);
    nav(k, W * 2.2, 0, -L * 0.3);
    return assemble([[k]]);
}
function cacciatorpediniere(d, st) {
    const k = new Kit(st),
        L = d.range(12, 12.8),
        W = d.range(0.9, 1),
        H = W * 0.55,
        n = d.count('torrette', 3, 3),
        side = d.choose('punta lunga', ['sinistra', 'destra']);
    const sx = side === 'sinistra' ? 1 : -1;
    plate(
        k,
        [
            [L * 0.3, W * 0.5, H * 0.6, 0],
            [L * 0.1, W * 0.8, H * 0.9, 0],
            [-L * 0.4, W, H, 0],
            [-L * 0.5, W * 0.95, H * 0.95, 0]
        ],
        'hull',
        0,
        0.45
    );
    prong(k, 0, 0, L * 0.62, L * 0.2, W * 0.3, H * 0.5, 'steel');
    prong(k, sx * W * 0.6, -H * 0.2, L * 0.5, L * 0.05, W * 0.22, H * 0.4);
    prong(k, -sx * W * 0.6, -H * 0.2, L * 0.4, L * 0.05, W * 0.2, H * 0.35);
    plate(
        k,
        [
            [L * 0.2, W * 0.3, H * 0.3, H * 0.95],
            [-L * 0.42, W * 0.45, H * 0.4, H * 1.05]
        ],
        'steel',
        0,
        0.5
    );
    for (let i = 0; i < n; i++) turret(k, [0, H * 1.35, L * (0.12 - i * 0.14)], 0.32, i === 1 ? 3 : 2);
    bridge(k, [-sx * W * 0.3, H * 1.45, -L * 0.32], W * 0.22, 0.65, 0.36);
    k.steel();
    k.box([sx * W * 1.05, 0, -L * 0.05], [W * 0.2, H * 0.12, L * 0.05]);
    plate(
        k,
        [
            [L * 0.12, W * 0.22, H * 0.3, 0],
            [-L * 0.22, W * 0.3, H * 0.4, 0]
        ],
        'dark',
        sx * W * 1.4,
        0.45
    );
    launcher(k, [sx * W * 1.4, 0, L * 0.12], W * 0.16, H * 0.2, 0.05, 1, 3);
    for (let i = 0; i < 3; i++)
        blade(
            k,
            H * 0.2,
            -sx * W,
            -L * (0.05 + i * 0.13),
            -L * (0.12 + i * 0.13),
            -sx * W * 1.6,
            -L * (0.1 + i * 0.13)
        );
    for (const z of [0.15, -0.1, -0.35]) band(k, L * z, L * 0.025, W * 1.02, H * 0.7);
    blade(k, H * 1.1, 0, -L * 0.3, -L * 0.48, 0, -L * 0.5);
    engineBank(k, -L * 0.5, W * 0.85, H * 0.8, 4, 2);
    nav(k, W * 1.75, 0, -L * 0.1);
    return assemble([[k]]);
}
/** Wide angular capital hull: keel, a long armoured back, flanks of dark plates and joints in the fleet
 * colour. Returns the height of the back. */
function capital(k, L, W, H, segs) {
    plate(
        k,
        [
            [L * 0.32, W * 0.45, H * 0.5, -H * 0.1],
            [L * 0.15, W * 0.9, H * 0.9, 0],
            [-L * 0.4, W, H, 0],
            [-L * 0.5, W * 0.95, H * 0.95, 0]
        ],
        'hull',
        0,
        0.45
    );
    plate(
        k,
        [
            [L * 0.2, W * 0.55, H * 0.35, H * 0.9],
            [-L * 0.44, W * 0.7, H * 0.45, H * 1.0]
        ],
        'steel',
        0,
        0.5
    );
    for (const sx of [1, -1])
        plate(
            k,
            [
                [L * 0.18, W * 0.08, H * 0.5, -H * 0.1],
                [-L * 0.42, W * 0.12, H * 0.7, -H * 0.1]
            ],
            'dark',
            sx * W * 1.02,
            0.3
        );
    for (let i = 0; i < segs; i++)
        band(k, L * (0.12 - (i * 0.5) / Math.max(1, segs - 1)), L * 0.02, W * 1.03, H * 0.55);
    portholes(k, W * 1.0, H * 0.25, L * 0.1, -L * 0.38, 10);
    return H * 1.45;
}
function incrociatore(d, st) {
    const k = new Kit(st),
        L = d.range(13, 13.8),
        W = d.range(1.25, 1.35),
        H = W * 0.5,
        side = d.choose('torre', ['destra', 'sinistra']),
        shield = d.choose('scudo', ['prua', 'poppa']);
    const top = capital(k, L, W, H, 4),
        sx = side === 'destra' ? -1 : 1;
    prong(k, sx * W * 0.4, 0, L * 0.6, L * 0.2, W * 0.35, H * 0.55);
    prong(k, -sx * W * 0.4, -H * 0.2, L * 0.45, L * 0.2, W * 0.3, H * 0.45, 'steel');
    for (const [z, flip] of [
        [0.22, false],
        [0.08, false],
        [0.15, true],
        [-0.1, true]
    ])
        turret(k, [0, flip ? -H * 0.95 : top, L * z], 0.38, 2, flip);
    plate(
        k,
        [
            [-L * 0.1, W * 0.25, H * 0.5, top + H * 0.3],
            [-L * 0.32, W * 0.32, H * 0.7, top + H * 0.4]
        ],
        'hull',
        sx * W * 0.35,
        0.5
    );
    bridge(k, [sx * W * 0.35, top + H * 1.1, -L * 0.24], W * 0.2, 0.8, 0.38);
    plate(
        k,
        [
            [-L * 0.25, W * 0.15, H * 0.2, top + H * 0.1],
            [-L * 0.38, W * 0.2, H * 0.3, top + H * 0.15]
        ],
        'steel',
        -sx * W * 0.4,
        0.5
    );
    shieldEmitter(
        k,
        shield === 'prua' ? [-sx * W * 0.3, H * 0.55, L * 0.32] : [-sx * W * 0.4, top + H * 0.4, -L * 0.32],
        0.36
    );
    blade(k, 0, sx * W, -L * 0.05, -L * 0.4, sx * W * 2.2, -L * 0.32);
    blade(k, 0, -sx * W, -L * 0.25, -L * 0.45, -sx * W * 1.6, -L * 0.45);
    engineBank(k, -L * 0.5, W * 0.85, H * 0.85, 4, 3);
    nav(k, W * 1.08, 0, -L * 0.45);
    return assemble([[k]]);
}
function incrociatorePesante(d, st) {
    const k = new Kit(st),
        L = d.range(14.6, 15.6),
        W = d.range(1.45, 1.55),
        H = W * 0.5,
        gun = d.flag('arma spinale', 0.6),
        nEng = d.count('colonne di ugelli', 4, 5);
    const top = capital(k, L, W, H, 5),
        side = d.choose('punta lunga', ['sinistra', 'destra']),
        sx = side === 'sinistra' ? 1 : -1;
    prong(k, sx * W * 0.55, 0, L * 0.66, L * 0.18, W * 0.32, H * 0.6);
    prong(k, -sx * W * 0.55, 0, L * 0.5, L * 0.18, W * 0.3, H * 0.55);
    if (gun) {
        plate(
            k,
            [
                [L * 0.38, W * 0.15, H * 0.2, 0],
                [L * 0.18, W * 0.22, H * 0.3, 0]
            ],
            'dark',
            0,
            0.4
        );
        k.glow(GUN, 2.5);
        k.box([0, 0, L * 0.38], [W * 0.1, H * 0.1, 0.02]);
        k.light([0, 0, L * 0.39], GUN, 0.12, 0.5);
    }
    for (const [z, flip] of [
        [0.08, false],
        [-0.08, false],
        [0.18, true],
        [0, true],
        [-0.18, true]
    ])
        turret(k, [0, flip ? -H * 0.95 : top, L * z], 0.42, flip ? 2 : 3, flip);
    launcher(k, [sx * W * 0.6, top - H * 0.2, -L * 0.28], 0.22, 0.14, 0.45, 2, 3);
    plate(
        k,
        [
            [-L * 0.14, W * 0.3, H * 0.5, top + H * 0.3],
            [-L * 0.36, W * 0.36, H * 0.75, top + H * 0.4]
        ],
        'hull',
        -sx * W * 0.35,
        0.5
    );
    bridge(k, [-sx * W * 0.35, top + H * 1.15, -L * 0.28], W * 0.22, 0.9, 0.4);
    for (let i = 0; i < 4; i++)
        for (const s2 of [1, -1])
            if (s2 === sx || i % 2 === 0)
                blade(
                    k,
                    H * 0.1,
                    s2 * W * 1.08,
                    L * (0.05 - i * 0.12),
                    L * (-0.03 - i * 0.12),
                    s2 * W * (1.5 + (i % 2) * 0.3),
                    L * (-0.01 - i * 0.12)
                );
    engineBank(k, -L * 0.5, W * 0.88, H * 0.85, nEng, 3);
    nav(k, W * 0.9, 0, L * 0.4);
    return assemble([[k]]);
}
function corazzata(d, st) {
    const k = new Kit(st),
        L = d.range(17, 18.2),
        W = d.range(1.75, 1.9),
        H = W * 0.5,
        spinal = d.flag('cannone spinale', 0.5),
        side = d.choose('torre', ['destra', 'sinistra']);
    const top = capital(k, L, W, H, 6),
        sx = side === 'destra' ? -1 : 1;
    plate(
        k,
        [
            [L * 0.1, W * 0.45, H * 0.3, top + H * 0.1],
            [-L * 0.42, W * 0.55, H * 0.4, top + H * 0.2]
        ],
        'steel',
        0,
        0.5
    );
    prong(k, sx * W * 0.5, -H * 0.1, L * 0.62, L * 0.22, W * 0.38, H * 0.6);
    prong(k, -sx * W * 0.5, -H * 0.1, L * 0.48, L * 0.22, W * 0.34, H * 0.5, 'steel');
    plate(
        k,
        [
            [L * 0.3, W * 0.06, H * 0.05, -H * 0.8],
            [L * 0.15, W * 0.07, H * 0.4, -H * 1.1],
            [-L * 0.35, W * 0.08, H * 0.5, -H * 1.15]
        ],
        'steel',
        0,
        0.3
    );
    for (const [z, flip, y] of [
        [0.24, false, top],
        [0.12, false, top],
        [-0.04, false, top + H * 0.65],
        [0.22, true, 0],
        [0.06, true, 0],
        [-0.12, true, 0]
    ])
        turret(k, [0, flip ? -H * 0.95 : y, L * z], 0.5, 3, flip);
    if (spinal) {
        k.glow(GUN, 2.5);
        k.box([0, 0, L * 0.33], [W * 0.12, H * 0.12, 0.02]);
        k.light([0, 0, L * 0.34], GUN, 0.14, 0.5);
    }
    plate(
        k,
        [
            [-L * 0.12, W * 0.3, H * 0.7, top + H * 0.9],
            [-L * 0.32, W * 0.38, H * 1.0, top + H * 1.1]
        ],
        'hull',
        sx * W * 0.35,
        0.5
    );
    bridge(k, [sx * W * 0.35, top + H * 2.05, -L * 0.25], W * 0.24, 1.1, 0.45);
    spike(k, [sx * W * 0.35, top + H * 3.3, -L * 0.27], [sx * W * 0.35, top + H * 4.3, -L * 0.3], RED, 0.8);
    shieldEmitter(k, [-sx * W * 0.5, top + H * 0.65, -L * 0.3], 0.4);
    shieldEmitter(k, [sx * W * 0.55, top, L * 0.28], 0.34);
    for (let i = 0; i < 5; i++)
        for (const s2 of [1, -1])
            blade(
                k,
                H * 0.1,
                s2 * W * 1.1,
                L * (0.12 - i * 0.12),
                L * (0.05 - i * 0.12),
                s2 * W * (1.45 + (s2 === sx ? 0.35 : 0)),
                L * (0.07 - i * 0.12)
            );
    engineBank(k, -L * 0.5, W * 0.9, H * 0.9, 6, 3);
    nav(k, W * 1.12, 0, -L * 0.45);
    return assemble([[k]]);
}
function portaerei(d, st) {
    const k = new Kit(st),
        L = d.range(18.4, 19.4),
        W = d.range(1.2, 1.3),
        H = W * 0.55,
        side = d.choose("lato dell'hangar maggiore", ['sinistra', 'destra']),
        links = d.count('ponti di collegamento', 2, 3);
    const sx = side === 'sinistra' ? 1 : -1;
    plate(
        k,
        [
            [L * 0.38, W * 0.45, H * 0.5, 0],
            [L * 0.2, W * 0.85, H * 0.9, 0],
            [-L * 0.4, W * 0.9, H * 0.95, 0],
            [-L * 0.5, W * 0.85, H * 0.9, 0]
        ],
        'hull',
        0,
        0.45
    );
    prong(k, 0, 0, L * 0.55, L * 0.3, W * 0.3, H * 0.45, 'steel');
    // The main hangar hull on one side, a shorter one with the command spire on the other.
    plate(
        k,
        [
            [L * 0.48, W * 0.7, H * 0.8, 0],
            [L * 0.4, W * 0.8, H, 0],
            [-L * 0.38, W * 0.8, H, 0],
            [-L * 0.46, W * 0.7, H * 0.85, 0]
        ],
        'hull',
        sx * W * 2,
        0.4
    );
    bay(k, L * 0.475, W * 0.55, H * 0.6, 0, 1, sx * W * 2);
    runway(k, sx * W * 2, -L * 0.3, L * 0.42, W * 0.62, H * 1.05, 7);
    pod(k, sx * W * 2, -H * 0.3, -L * 0.3, -L * 0.5, W * 0.45, H * 0.5);
    plate(
        k,
        [
            [L * 0.25, W * 0.5, H * 0.6, 0],
            [L * 0.15, W * 0.6, H * 0.8, 0],
            [-L * 0.3, W * 0.6, H * 0.8, 0]
        ],
        'steel',
        -sx * W * 1.8,
        0.45
    );
    bay(k, L * 0.245, W * 0.4, H * 0.45, 0, 1, -sx * W * 1.8);
    plate(
        k,
        [
            [-L * 0.05, W * 0.3, H * 0.8, H * 1.4],
            [-L * 0.28, W * 0.38, H, H * 1.6]
        ],
        'hull',
        -sx * W * 1.8,
        0.5
    );
    bridge(k, [-sx * W * 1.8, H * 2.55, -L * 0.2], W * 0.25, 1, 0.45);
    for (let i = 0; i < links; i++) {
        const z = L * (0.25 - (i * 0.55) / Math.max(1, links - 1));
        k.steel();
        k.box([0, 0, z], [W * 2.3, H * 0.25, L * 0.03], 0.5);
    }
    for (let i = 0; i < 3; i++) band(k, L * (0.1 - i * 0.2), L * 0.025, W * 0.92, H * 0.95);
    for (const z of [0.3, -0.2]) pointDefence(k, [sx * W * 2.85, H * 0.4, L * z], 0.18);
    engineBank(k, -L * 0.5, W * 0.75, H * 0.75, 3, 2);
    nav(k, W * 2.8, 0, L * 0.3);
    return assemble([[k]]);
}
function superportaerei(d, st) {
    const k = new Kit(st),
        ring = new Kit(st),
        L = d.range(23.5, 26),
        W = d.range(1.6, 1.75),
        D = d.range(3.2, 3.5),
        H = W * 0.5,
        towers = d.count('guglie di comando', 1, 2),
        spokes = d.choose("raggi dell'anello", [4, 6]);
    const long = d.choose('scafo più lungo', ['sinistra', 'destra']) === 'sinistra' ? 1 : -1;
    for (const sx of [1, -1]) {
        const x = sx * D,
            f = sx === long ? 1 : 0.86;
        plate(
            k,
            [
                [L * 0.5 * f, W * 0.4, H * 0.5, 0],
                [L * 0.4 * f, W * 0.9, H * 0.9, 0],
                [-L * 0.4, W, H, 0],
                [-L * 0.5, W * 0.9, H * 0.95, 0]
            ],
            'hull',
            x,
            0.45
        );
        plate(
            k,
            [
                [L * 0.3 * f, W * 0.55, H * 0.3, H * 0.95],
                [-L * 0.44, W * 0.7, H * 0.4, H * 1.05]
            ],
            'steel',
            x,
            0.5
        );
        bay(k, L * 0.495 * f, W * 0.35, H * 0.4, 0, 1, x);
        runway(k, x, -L * 0.38, L * 0.3 * f, W * 0.6, H * 1.5, 6);
        for (let i = 0; i < 4; i++) band(k, L * (0.3 - i * 0.2), L * 0.02, W * 1.02, H * 0.55, x);
        engineBank(k, -L * 0.5, W * 0.8, H * 0.8, 3, 3, 0, x);
        for (let i = 0; i < 4; i++)
            blade(
                k,
                0,
                x + sx * W,
                L * (0.25 - i * 0.17),
                L * (0.18 - i * 0.17),
                x + sx * W * 1.5,
                L * (0.2 - i * 0.17)
            );
    }
    plate(
        k,
        [
            [L * 0.32, D * 0.55, H * 0.45, 0],
            [-L * 0.44, D * 0.62, H * 0.5, 0]
        ],
        'dark',
        0,
        0.4
    );
    for (let t = 0; t < towers; t++) {
        const z = L * (0.12 - t * 0.26),
            x = (t ? -1 : 1) * long * W * 0.5;
        plate(
            k,
            [
                [z + L * 0.08, W * 0.45, H * 0.8, H * 1.2],
                [z - L * 0.08, W * 0.6, H * 1.1, H * 1.4]
            ],
            'hull',
            x,
            0.5
        );
        bridge(k, [x, H * 2.5, z], W * 0.35, 1.2, 0.55);
    }
    for (const sx of [1, -1]) shieldEmitter(k, [sx * D, -H * 0.9, L * 0.3], 0.48);
    spike(k, [long * D, H * 0.6, L * 0.5], [long * D, H * 0.6, L * 0.62], RED);
    // Crew ring around the spine, turning for gravity.
    const Rr = D * 0.55,
        zr = -L * 0.32;
    ring.push([0, 0, zr], [Math.PI / 2, 0, 0]);
    ring.dark();
    ring.torus(Rr, 0.22, st.seg(40), 8);
    around(spokes, a => {
        ring.steel();
        ring.beam([Math.cos(a) * 0.4, 0, Math.sin(a) * 0.4], [Math.cos(a) * Rr, 0, Math.sin(a) * Rr], 0.06);
    });
    around(Math.round(Rr * 7), a =>
        ring.pane(
            [Math.cos(a) * (Rr + 0.22), 0, Math.sin(a) * (Rr + 0.22)],
            [Math.cos(a), 0, Math.sin(a)],
            [-Math.sin(a), 0, Math.cos(a)],
            0.14,
            0.07
        )
    );
    ring.pop();
    nav(k, D + W * 1.5, 0, L * 0.2);
    return assemble([[k], [ring, [0, 0, 0.2]]]);
}

// Stations
function baseflotta(d, st) {
    const k = new Kit(st),
        arms = d.count('bracci di attracco', 2, 4),
        R = d.range(1.5, 1.8),
        docked = d.count('navi ormeggiate', 1, 3);
    k.hull();
    k.cyl(R, R, -1, 1, 8, { bands: 3 });
    k.cyl(R, R * 0.55, 1, 1.7, 8);
    k.cyl(R * 0.55, R, -1.7, -1, 8);
    windowRing(k, R, 0.3, 16, 0.16, 0.08, 8);
    k.push([0, 1.7, 0], [0, 0, Math.PI / 2]);
    hangar(k, 0.8, 1.8, 3, 6);
    k.pop();
    k.push([0, -1.7, 0], [Math.PI, 0, 0]);
    mast(k, 1.2, 2, 1.1);
    k.pop();
    let ships = 0;
    around(
        arms,
        (a, s) => {
            const u = [Math.cos(a), 0, Math.sin(a)],
                at = r => u.map(v => v * r);
            k.steel();
            k.truss(at(R), at(6.2), 0.32, 1.2, 0.045);
            for (const r of [3.2, 5]) {
                const c = at(r);
                k.push(c, [0, Math.PI / 2 - a, 0]);
                k.trim();
                for (const x of [-1, 1])
                    for (const y of [-1, 1]) k.beam([x * 0.9, y * 0.6, -0.5], [x * 0.9, y * 0.6, 0.5], 0.035);
                for (const z of [-0.5, 0.5]) {
                    k.beam([-0.9, 0.6, z], [0.9, 0.6, z], 0.03);
                    k.beam([-0.9, -0.6, z], [0.9, -0.6, z], 0.03);
                }
                k.light([0.9, 0.6, 0.5], GREEN, 0.07, -(s * 0.2 + r * 0.05));
                k.light([-0.9, 0.6, 0.5], RED, 0.07, -(s * 0.2 + r * 0.05));
                if (ships < docked && hash(s, r, arms) > 0.35) {
                    ships++;
                    k.push([0, 0, 0], [0, Math.PI / 2, 0]);
                    armour(
                        k,
                        1.6,
                        [
                            [0, 0.1, 0.1],
                            [0.3, 0.32, 0.24],
                            [1, 0.28, 0.2]
                        ],
                        6
                    );
                    k.pop();
                }
                k.pop();
            }
            k.light(at(6.3), WHITE, 0.1, 1.2);
        },
        d.range(0, 1)
    );
    for (const a of [0, Math.PI]) pointDefence(k, [Math.cos(a) * R * 0.7, 1.7, Math.sin(a) * R * 0.7], 0.25);
    return assemble([[k]]);
}
function fortezza(d, st) {
    const k = new Kit(st),
        core = d.choose('nucleo', ['cubottaedro', 'ottaedro troncato']),
        n = d.count('torrette per piano', 3, 4),
        shield = d.flag('emettitore di scudo', 0.7);
    k.hull();
    polyhedron(k, core, [0, 0, 0], 2.3, null, 0.12);
    k.dark();
    k.cyl(2.35, 2.35, -0.35, 0.35, 8, { bands: 1 });
    k.accent(0.5);
    k.cyl(2.4, 2.4, -0.06, 0.06, 8, { caps: false });
    for (const y of [1, -1]) {
        k.steel();
        k.cyl(1.25, 1.25, y * 1.45, y * 1.75, 8);
        around(
            n,
            a => turret(k, [Math.cos(a) * 0.85, y * 1.75, Math.sin(a) * 0.85], 0.34, 2, y < 0),
            y > 0 ? 0 : Math.PI / n
        );
    }
    around(8, a => pointDefence(k, [Math.cos(a) * 2.38, 0, Math.sin(a) * 2.38], 0.16), Math.PI / 8);
    if (shield) shieldEmitter(k, [0, 1.75, 0], 0.55);
    else {
        k.push([0, 1.75, 0]);
        mast(k, 1.4, 2, 1.1);
        k.pop();
    }
    around(4, a => k.light([Math.cos(a) * 2.42, 0, Math.sin(a) * 2.42], RED, 0.1, 1 + a * 0.1));
    return assemble([[k]]);
}
function piattaforma(d, st) {
    const k = new Kit(st),
        n = d.count('torrette', 3, 4),
        power = d.choose('energia', ['pannelli', 'radiatori']),
        R = d.range(1.8, 2.1);
    k.hull();
    k.cyl(R, R, -0.22, 0.22, 6, { bands: 1 });
    k.dark();
    k.cyl(R, 0.55, -0.22, -1.1, 6);
    k.accent(0.4);
    k.cyl(R * 1.02, R * 1.02, -0.04, 0.04, 6, { caps: false });
    around(n, a => turret(k, [Math.cos(a) * R * 0.62, 0.22, Math.sin(a) * R * 0.62], 0.36, 2), Math.PI / 6);
    k.push([0, 0.22, 0]);
    mast(k, 1.3, 2, 1.2);
    k.pop();
    for (const sx of [1, -1]) {
        k.push([sx * R * 1.05, -0.5, 0], [0, 0, 0]);
        if (power === 'pannelli') {
            k.push([0, 0, 0], [0, 0, sx > 0 ? 0 : Math.PI]);
            solarWing(k, 2, 0.9, [6, 3]);
            k.pop();
        } else {
            k.push([sx * 0.8, 0, 0], [0, Math.PI / 2, 0]);
            radiator(k, 1.5, 0.8, 5, 0.5);
            k.pop();
        }
        k.pop();
    }
    around(6, a => k.light([Math.cos(a) * R, 0.26, Math.sin(a) * R], a < 1 ? WHITE : RED, 0.07, -(a * 0.15)));
    return assemble([[k]]);
}
function sorveglianza(d, st) {
    const k = new Kit(st),
        ring = new Kit(st),
        panels = d.count('schiere di antenne', 2, 4),
        dishes = d.count('parabole', 1, 2);
    k.steel();
    k.cyl(0.3, 0.3, -3, 3, 10, { bands: 4 });
    k.hull();
    k.capsule(0.85, -0.6, 0.6, 14, 2);
    windowRing(k, 0.85, 0, 10, 0.14, 0.07);
    around(
        panels,
        a => {
            k.steel();
            k.beam([Math.cos(a) * 0.8, 0, Math.sin(a) * 0.8], [Math.cos(a) * 2.2, 0, Math.sin(a) * 2.2], 0.06);
            k.push([Math.cos(a) * 2.3, 0, Math.sin(a) * 2.3], [0, Math.PI / 2 - a, 0]);
            k.paint(k.style.panel, 0.4, 0.4);
            k.box([0, 0, 0], [1.4, 1, 0.07], 0.5);
            for (let i = 0; i < 5; i++)
                for (let j = 0; j < 4; j++)
                    k.pane(
                        [-1.12 + i * 0.56, -0.72 + j * 0.48, 0.075],
                        [0, 0, 1],
                        [1, 0, 0],
                        0.36,
                        0.3,
                        k.style.accent,
                        0.7
                    );
            k.pop();
        },
        d.range(0, 1)
    );
    for (let i = 0; i < dishes; i++) {
        const y = i ? -3 : 3;
        k.push([0, y, 0], [i ? Math.PI - 0.4 : 0.4, 0, 0]);
        k.steel();
        k.cyl(0.12, 0.08, 0, 0.5, 8);
        k.push([0, 0.5, 0]);
        k.paint([0.82, 0.82, 0.8, 1], 0.3, 0.5);
        k.dish(1.3, 0.35, 32, 8);
        k.pop();
        k.pop();
    }
    k.light([0, 3.1, 0], WHITE, 0.12, 1);
    k.light([0, -3.1, 0], RED, 0.12, 0.7);
    ring.steel();
    ring.torus(2.9, 0.07, st.seg(48), 6);
    around(4, a => {
        ring.dark();
        ring.box([Math.cos(a) * 2.9, 0.12, Math.sin(a) * 2.9], [0.12, 0.18, 0.12]);
        ring.light([Math.cos(a) * 2.9, 0.34, Math.sin(a) * 2.9], AMBER, 0.06, -(a * 0.2));
    });
    around(
        4,
        a => {
            ring.steel();
            ring.beam([Math.cos(a) * 0.32, 0, Math.sin(a) * 0.32], [Math.cos(a) * 2.9, 0, Math.sin(a) * 2.9], 0.035);
        },
        Math.PI / 4
    );
    return assemble([[k], [ring, [0, 0.3, 0]]]);
}
function scudo(d, st) {
    const k = new Kit(st),
        n = d.count('anelli emettitori', 2, 3),
        R = d.range(2.4, 2.8),
        fins4 = d.flag('radiatori', 0.6);
    k.hull();
    k.capsule(0.9, -2, 2, 16, 3);
    k.glow(SHIELD, 2.5);
    for (const y of [-0.9, 0.9]) k.cyl(0.95, 0.95, y - 0.12, y + 0.12, 16, { caps: false });
    k.steel();
    k.cyl(0.25, 0.25, -3, 3, 8);
    k.light([0, 3.1, 0], SHIELD, 0.2, 0.6);
    k.light([0, -3.1, 0], SHIELD, 0.2, 0.6);
    if (fins4)
        around(
            4,
            a => {
                k.push([Math.cos(a) * 1.4, 0, Math.sin(a) * 1.4], [0, -a, 0]);
                k.push([0, 0, 0], [0, Math.PI / 2, 0]);
                radiator(k, 1, 2.6, 5, 0.4);
                k.pop();
                k.pop();
            },
            Math.PI / 4
        );
    const rings = [];
    for (let i = 0; i < n; i++) {
        const r = new Kit(st),
            y = n === 2 ? (i ? -1.3 : 1.3) : (i - 1) * 1.6;
        r.push([0, y, 0]);
        r.steel();
        r.torus(R - i * 0.15, 0.16, st.seg(40), 8);
        around(
            6,
            a => {
                r.steel();
                r.beam(
                    [Math.cos(a) * 0.3, 0, Math.sin(a) * 0.3],
                    [Math.cos(a) * (R - i * 0.15), 0, Math.sin(a) * (R - i * 0.15)],
                    0.05
                );
                r.glow(SHIELD, 3);
                r.sphere([Math.cos(a) * (R - i * 0.15), 0, Math.sin(a) * (R - i * 0.15)], 0.2, 10, 6);
            },
            i * 0.4
        );
        around(
            3,
            a =>
                r.light(
                    [Math.cos(a) * (R - i * 0.15), 0, Math.sin(a) * (R - i * 0.15)],
                    SHIELD,
                    0.14,
                    -(i * 0.3 + a * 0.1)
                ),
            i * 0.4
        );
        r.pop();
        rings.push([r, [0, i % 2 ? -0.35 : 0.35, 0]]);
    }
    return assemble([[k], ...rings]);
}

/** The eleven classes of the defence fleet, from the smallest: builder, noun and gender, length, drawn
 * radius in system units, speed, docking time and the size of the formation it flies in. */
export const DEFENCE_SHIPS = {
    caccia: {
        name: 'Venator',
        gender: 'm',
        build: caccia,
        size: 'circa 18 m',
        drawn: 0.025,
        speed: 4.5,
        dock: 12,
        wing: 3,
        about: 'Caccia da intercettazione: vola in formazione di tre e ferma droni e frammenti prima che arrivino alle stazioni.'
    },
    intercettore: {
        name: 'Interceptor',
        gender: 'm',
        build: intercettore,
        size: 'circa 24 m',
        drawn: 0.03,
        speed: 5,
        dock: 10,
        wing: 2,
        about: 'Il più veloce della flotta: vola in coppia e raggiunge per primo ogni allarme.'
    },
    pattugliatore: {
        name: 'Excubitor',
        gender: 'm',
        build: pattugliatore,
        size: 'circa 40 m',
        drawn: 0.045,
        speed: 3.2,
        dock: 14,
        about: 'Piccola nave di ronda fra le stazioni, con una torretta laser e un faro.'
    },
    corvetta: {
        name: 'Liburna',
        gender: 'f',
        build: corvetta,
        size: 'circa 70 m',
        drawn: 0.055,
        speed: 2.8,
        dock: 16,
        about: 'Nave di scorta leggera con una torretta, lanciatori di droni intercettori e difese ravvicinate.'
    },
    fregata: {
        name: 'Celox',
        gender: 'f',
        build: fregata,
        size: 'circa 110 m',
        drawn: 0.07,
        speed: 2.5,
        dock: 18,
        about: 'Scorta i convogli alla porta; uno scafo hangar sul fianco ospita i droni di ricognizione.'
    },
    cacciatorpediniere: {
        name: 'Actuaria',
        gender: 'f',
        build: cacciatorpediniere,
        size: 'circa 150 m',
        drawn: 0.085,
        speed: 2.4,
        dock: 18,
        about: 'Nave lunga e veloce con tre punte di prua, tre torrette in fila e una batteria di lanciatori su un fianco.'
    },
    incrociatore: {
        name: 'Triremis',
        gender: 'f',
        build: incrociatore,
        size: 'circa 210 m',
        drawn: 0.11,
        speed: 2,
        dock: 22,
        about: 'Nave di linea con quattro torrette, un ponte di comando e un emettitore di scudo.'
    },
    incrociatorePesante: {
        name: 'Quinqueremis',
        gender: 'f',
        build: incrociatorePesante,
        size: 'circa 280 m',
        drawn: 0.13,
        speed: 1.8,
        dock: 24,
        about: 'Due punte di prua di lunghezza diversa, cinque torrette, lame sui fianchi e una batteria di lanciatori.'
    },
    corazzata: {
        name: 'Cataphracta',
        gender: 'f',
        build: corazzata,
        size: 'circa 380 m',
        drawn: 0.16,
        speed: 1.4,
        dock: 28,
        about: 'La nave più protetta della flotta: sei torrette, piastre di corazza e due emettitori di scudo.'
    },
    portaerei: {
        name: 'Nidus',
        gender: 'm',
        build: portaerei,
        size: 'circa 420 m',
        drawn: 0.18,
        speed: 1.4,
        dock: 28,
        about: "Uno scafo hangar con pista e bocca illuminata su un lato, uno scafo minore con la guglia di comando sull'altro."
    },
    superportaerei: {
        name: 'Nidus maximus',
        gender: 'm',
        build: superportaerei,
        size: 'circa 720 m',
        drawn: 0.26,
        speed: 1.1,
        dock: 32,
        about: 'Ammiraglia della frontiera: due scafi con due ponti di volo, torri di comando sulla trave centrale e un anello abitato che ruota.'
    }
};
export const DEFENCE_SHIP_KEYS = Object.keys(DEFENCE_SHIPS);
/** The five defensive stations: builder, name, drawn radius in system units, recipe and description. */
export const DEFENCE_STATIONS = {
    baseflotta: {
        name: 'Statio classis',
        build: baseflotta,
        size: 'circa 600 m',
        drawn: 0.22,
        works: 'difesa-base',
        about: "Ospita, rifornisce e ripara la flotta di difesa del sistema; le navi tornano qui fra una pattuglia e l'altra."
    },
    sorveglianza: {
        name: 'Specula vigilum',
        build: sorveglianza,
        size: 'circa 400 m',
        drawn: 0.16,
        works: 'difesa-sorveglianza',
        about: 'Schiere di antenne, parabole e un anello radar rotante osservano i confini del sistema.'
    },
    piattaforma: {
        name: 'Propugnaculum',
        build: piattaforma,
        size: 'circa 250 m',
        drawn: 0.12,
        works: 'difesa-piattaforma',
        about: 'Piattaforma esagonale con torrette laser contro frammenti e droni.'
    },
    fortezza: {
        name: 'Arx orbitalis',
        build: fortezza,
        size: 'circa 500 m',
        drawn: 0.2,
        works: 'difesa-fortezza',
        about: 'Nucleo corazzato con due piani di torrette e difese ravvicinate tutto attorno: protegge la porta del sistema.'
    },
    scudo: {
        name: 'Generator scuti',
        build: scudo,
        size: 'circa 450 m',
        drawn: 0.18,
        works: 'difesa-scudo',
        about: 'Anelli emettitori rotanti attorno a un reattore: stende uno scudo davanti alla porta.'
    }
};
export const DEFENCE_STATION_KEYS = Object.keys(DEFENCE_STATIONS);
