/** The ships that explore and measure, and the probe. */
import { assemble, GREEN, Kit, RED, TAU, WHITE } from '../kit.js';
import { mast, polyhedron, smallDish, solarWing } from '../parts.js';
import { AMBER, around, canopy, engines, HOT, hull, nozzle, sideWindows, styleDetail, wingPair } from './parts.js';

/** Science ship: medium hull, radial sensor booms with pods, a dish, an optional instrument ring. */
export function scientifica(d, st) {
    const k = new Kit(st),
        ring = new Kit(st),
        kits = [[k]],
        L = d.range(6, 7.5),
        W = d.range(0.8, 1.0),
        H = W * 0.75,
        booms = d.count('bracci', 2, 4),
        dish = d.cycle('antenna', ['grande', 'piccola', 'doppia']),
        withRing = d.flag('anello strumenti', 0.5),
        nEng = d.count('ugelli', 1, 3),
        liv = d.choose('livrea', ['fascia', 'dorso']);
    const sec = hull(
        k,
        d,
        L,
        [
            [0, 0.1, 0.08],
            [0.1, W * 0.6, H * 0.55],
            [0.3, W * 0.9, H * 0.9],
            [0.6, W, H],
            [0.85, W * 1.1, H * 1.05],
            [1, W * 0.9, H * 0.9]
        ],
        liv
    );
    canopy(k, L * 0.38, L * 0.12, W * 0.5, H * 0.6, H * 0.28);
    around(
        booms,
        (a, s) => {
            const dir = [Math.cos(a), Math.sin(a)],
                len = d.range(2.2, 3.2),
                end = [dir[0] * (W + len), dir[1] * (H + len * 0.6), -L * 0.05];
            k.steel();
            k.beam([dir[0] * W * 0.8, dir[1] * H * 0.8, -L * 0.05], end, 0.05);
            k.push(end, [Math.PI / 2, 0, 0]);
            k.hull();
            k.capsule(0.22, -0.5, 0.5, 10);
            k.trim();
            k.cyl(0.24, 0.24, -0.15, 0.15, 10, { caps: false });
            k.pop();
            k.light([end[0], end[1] + 0.3, end[2]], s % 2 ? RED : GREEN, 0.07, 0.9 + s * 0.2);
        },
        Math.PI / 4
    );
    const dishes =
            dish === 'doppia'
                ? [
                      [-0.6, L * 0.2],
                      [0.6, L * 0.2]
                  ]
                : [[0, L * 0.15]],
        R = dish === 'grande' ? 1.4 : 0.8;
    for (const [x, z] of dishes) {
        k.push([x, H, z], [-0.6, 0, 0]);
        smallDish(k, R, R * 0.3);
        k.pop();
    }
    if (withRing) {
        ring.push([0, 0, -L * 0.25], [Math.PI / 2, 0, 0]);
        ring.hull();
        ring.torus(W + 1.2, 0.22, 40, 8);
        ring.accent(0.5);
        ring.torus(W + 1.2, 0.24, 40, 3);
        around(3, a => {
            ring.push([0, 0, 0], [0, a, 0]);
            ring.steel();
            ring.push([0, 0, 0], [0, 0, -Math.PI / 2]);
            ring.cyl(0.06, 0.06, W * 0.9, W + 1, 6, { caps: false });
            ring.pop();
            ring.pop();
        });
        ring.pop();
        kits.push([ring, [0, 0, 0.25]]);
    }
    engines(k, nEng, -L / 2, W * 0.45, W * 0.3);
    k.push([0, H, -L * 0.3]);
    mast(k, 1.1, 2, 1.2);
    k.pop();
    styleDetail(k, d, -L * 0.38, W, H, sec);
    return assemble(kits);
}

/** Exploration ship: slender hull, instrument wings with pods, a sensor dish, an optional slow ring. */
export function esploratrice(d, st) {
    const k = new Kit(st),
        ring = new Kit(st),
        kits = [[k]],
        L = d.range(8.5, 10.5),
        W = d.range(0.75, 0.95),
        H = W * 0.72,
        bow = d.choose('prua', ['ago', 'tozza']),
        pods = d.count('moduli', 0, 2),
        wing = d.cycle('ali', ['freccia', 'dritta', 'nessuna']),
        withRing = d.flag('anello', 0.6),
        nEng = d.count('ugelli', 2, 4),
        liv = d.choose('livrea', ['fascia', 'dorso', 'prua']);
    const sec = hull(
        k,
        d,
        L,
        bow === 'ago'
            ? [
                  [0, 0.1, 0.08],
                  [0.06, W * 0.5, H * 0.45],
                  [0.18, W * 0.85, H * 0.85],
                  [0.45, W * 0.9, H * 0.9],
                  [0.72, W * 0.85, H * 0.85],
                  [0.88, W * 1.2, H * 1.2],
                  [1, W * 1.05, H * 1.05]
              ]
            : [
                  [0, W * 0.55, H * 0.5],
                  [0.05, W * 0.9, H * 0.85],
                  [0.2, W * 1.05, H * 1.0],
                  [0.45, W * 0.8, H * 0.8],
                  [0.72, W * 0.85, H * 0.85],
                  [0.88, W * 1.2, H * 1.2],
                  [1, W * 1.05, H * 1.05]
              ],
        liv
    );
    for (let p = 0; p < pods; p++) {
        const z = -L * (0.02 + p * 0.16);
        for (const sx of [1, -1]) {
            k.push([sx * (W + 0.35), -H * 0.2, z], [Math.PI / 2, 0, 0]);
            k.hull();
            k.capsule(0.32, -0.6, 0.6, 12, 2);
            k.trim();
            k.cyl(0.34, 0.34, -0.1, 0.1, 12, { caps: false });
            k.pop();
            k.steel();
            k.beam([sx * W * 0.8, -H * 0.2, z], [sx * (W + 0.1), -H * 0.2, z], 0.08);
        }
    }
    canopy(k, L * 0.43, L * 0.28, W * 0.5, H * 0.55, H * 0.26);
    sideWindows(k, sec, H * 0.15, L * 0.25, -L * 0.1, 9, 0.14, 0.07);
    k.push([0, -H * 0.9, L * 0.3], [Math.PI * 0.72, 0, 0]);
    k.steel();
    k.cyl(0.1, 0.1, 0, 0.45, 8);
    k.push([0, 0.5, 0]);
    k.paint([0.9, 0.9, 0.92, 1], 0.3, 0.35);
    k.dish(0.85, 0.28, 24, 5);
    k.pop();
    k.pop();
    if (wing !== 'nessuna') {
        const plan =
            wing === 'freccia'
                ? [
                      [W * 0.9, -L * 0.1],
                      [W * 4.2, -L * 0.22],
                      [W * 4.4, -L * 0.28],
                      [W * 0.95, -L * 0.3]
                  ]
                : [
                      [W * 0.9, -L * 0.12],
                      [W * 4.3, -L * 0.12],
                      [W * 4.3, -L * 0.22],
                      [W * 0.9, -L * 0.22]
                  ];
        wingPair(k, plan, 0, 0.05);
        for (const sx of [1, -1]) {
            const far = sx * W * 4.45,
                z = -L * (wing === 'freccia' ? 0.25 : 0.17);
            k.push([far, 0, z], [Math.PI / 2, 0, 0]);
            k.hull();
            k.cyl(0.26, 0.26, -1.1, 1.1, 14, { bands: 3 });
            k.paint(st.trim, 0.9, 0.35);
            k.cyl(0.28, 0.28, -0.35, 0.35, 14, { caps: false });
            k.accent(1.4);
            k.cyl(0.2, 0.2, 1.1, 1.14, 14);
            k.pop();
        }
    }
    if (withRing) {
        ring.push([0, 0, -L * 0.22], [Math.PI / 2, 0, 0]);
        ring.hull();
        ring.torus(W + 1.1, 0.26, 48, 10);
        ring.accent(0.5);
        ring.torus(W + 1.1, 0.28, 48, 3);
        around(3, a => {
            ring.push([0, 0, 0], [0, a, 0]);
            ring.steel();
            ring.push([0, 0, 0], [0, 0, -Math.PI / 2]);
            ring.cyl(0.06, 0.06, W * 0.8, W + 0.9, 6, { caps: false });
            ring.pop();
            ring.pop();
        });
        ring.pop();
        kits.push([ring, [0, 0, 0.25]]);
    }
    engines(k, nEng, -L / 2, W * 0.5, W * 0.32);
    k.push([0, H, 0]);
    mast(k, 1.2, 1, 1.2);
    k.pop();
    styleDetail(k, d, L * 0.1, W, H, sec);
    return assemble(kits);
}

/** Buoy layer: hull with a cradle of navigation buoys and a crane arm at the stern. */
export function posaboe(d, st) {
    const k = new Kit(st),
        L = d.range(5.5, 7),
        W = d.range(0.9, 1.1),
        H = W * 0.7,
        buoys = d.count('boe', 4, 8),
        rows = d.count('file di boe', 1, 2),
        kind = d.cycle('boa', ['ottaedro', 'cilindro', 'icosaedro']),
        nEng = d.count('ugelli', 1, 2),
        liv = d.choose('livrea', ['fascia', 'prua', 'scacchi']);
    const sec = hull(
        k,
        d,
        L,
        [
            [0, W * 0.4, H * 0.4],
            [0.12, W * 0.85, H * 0.85],
            [0.35, W, H],
            [0.7, W, H],
            [1, W * 0.85, H * 0.85]
        ],
        liv
    );
    canopy(k, L * 0.45, L * 0.3, W * 0.5, H * 0.6, H * 0.28);
    const per = Math.ceil(buoys / rows);
    for (let r = 0; r < rows; r++)
        for (let b = 0; b < per && r * per + b < buoys; b++) {
            const x = rows === 2 ? (r ? -0.55 : 0.55) : 0,
                z = L * 0.2 - b * 0.9,
                p = [x, H + 0.55, z];
            k.steel();
            k.beam([x, H, z], [x, H + 0.3, z], 0.04);
            if (kind === 'cilindro') {
                k.paint(st.accent, 0.4, 0.5, 0.3);
                k.push(p);
                k.cyl(0.28, 0.28, -0.3, 0.3, 10);
                k.pop();
            } else {
                k.paint(st.accent, 0.4, 0.5, 0.3);
                polyhedron(k, kind, p, 0.36);
            }
            k.light([x, H + 1.0, z], AMBER, 0.05, 1 + b * 0.17);
        }
    k.steel();
    k.box([0, H + 0.1, L * 0.2 - per * 0.45 + 0.45], [rows === 2 ? 1.0 : 0.5, 0.05, per * 0.45 + 0.2], 0.4);
    k.push([0, H, -L * 0.3]);
    k.trim();
    k.cyl(0.18, 0.22, 0, 0.6, 10);
    k.push([0, 0.6, 0], [-0.5, 0, 0]);
    k.beam([0, 0, 0], [0, 2.4, 0], 0.07);
    k.beam([0, 2.4, 0], [0, 1.6, 0.2], 0.02);
    k.pop();
    k.pop();
    engines(k, nEng, -L / 2, W * 0.45, W * 0.32);
    for (const sx of [1, -1]) k.light([sx * W * 1.02, 0, 0], sx > 0 ? RED : GREEN, 0.08, 0.8);
    styleDetail(k, d, -L * 0.1, W, H, sec);
    return assemble([[k]]);
}

/** Probe ship: uncrewed bus with a dish, power booms, a magnetometer boom and small thrusters. */
export function sonda(d, st) {
    const k = new Kit(st),
        bus = d.cycle('corpo', ['prisma', 'cubo', 'poliedro']),
        power = d.choose('energia', ['pannelli', 'generatori']),
        nPow = d.count('bracci di energia', 1, 3),
        dishR = { grande: 1.7, media: 1.25, piccola: 0.85 }[d.choose('antenna', ['grande', 'media', 'piccola'])],
        magnet = d.flag('magnetometro', 0.6);
    if (bus === 'prisma') {
        k.push([0, 0, 0], [Math.PI / 2, 0, 0]);
        k.hull();
        k.cyl(0.8, 0.8, -0.7, 0.7, st.facets ? 6 : 8, { bands: 2 });
        k.pop();
    } else if (bus === 'cubo') {
        k.hull();
        k.box([0, 0, 0], [0.75, 0.75, 0.75], 0.5, 3);
    } else {
        k.hull();
        polyhedron(k, st.facets ? 'icosaedro troncato' : 'dodecaedro', [0, 0, 0], 1.0, null, 0.05);
    }
    k.paint(st.trim, 0.9, 0.35);
    k.box([0, -0.78, 0], [0.6, 0.04, 0.6]);
    k.push([0, 0.8, 0.1], [-0.2, 0, 0]);
    smallDish(k, dishR, dishR * 0.32);
    k.pop();
    around(
        nPow,
        a => {
            const dir = [Math.cos(a), 0, Math.sin(a)];
            if (power === 'pannelli') {
                k.steel();
                k.beam([dir[0] * 0.8, 0, dir[2] * 0.8], [dir[0] * 1.6, 0, dir[2] * 1.6], 0.04);
                k.push([dir[0] * 3.0, 0, dir[2] * 3.0], [0, -a, 0]);
                solarWing(k, 2.8, 1.2, [4, 2]);
                k.pop();
            } else {
                k.steel();
                k.beam([dir[0] * 0.8, -0.3, dir[2] * 0.8], [dir[0] * 2.6, -0.5, dir[2] * 2.6], 0.04);
                k.push([dir[0] * 2.8, -0.5, dir[2] * 2.8]);
                k.dark();
                k.cyl(0.18, 0.18, -0.4, 0.4, 10);
                for (let f = 0; f < 6; f++) {
                    k.push([0, 0, 0], [0, (f * TAU) / 6, 0]);
                    k.box([0.24, 0, 0], [0.08, 0.38, 0.015]);
                    k.pop();
                }
                k.glow(HOT, 0.8);
                k.cyl(0.12, 0.12, 0.4, 0.44, 10);
                k.pop();
            }
        },
        Math.PI / 2
    );
    if (magnet) {
        k.steel();
        k.beam([0, 0, -0.8], [0, 0, -4.2], 0.025);
        k.dark();
        k.box([0, 0, -4.3], [0.08, 0.08, 0.12]);
        k.light([0, 0, -4.45], WHITE, 0.05, 1.5);
    }
    for (const [x, y] of [
        [0.6, 0.6],
        [-0.6, 0.6],
        [0.6, -0.6],
        [-0.6, -0.6]
    ]) {
        k.steel();
        k.push([x, y, -0.8], [-Math.PI / 2, 0, 0]);
        k.cyl(0.05, 0.08, 0, 0.15, 6);
        k.pop();
    }
    nozzle(k, [0, 0, -0.8], 0.22, 0.4);
    k.light([0.85, 0, 0], RED, 0.06, 0.9);
    k.light([-0.85, 0, 0], GREEN, 0.06, 0.9);
    styleDetail(k, d, 0.3, 0.8, 0.8);
    return assemble([[k]]);
}
