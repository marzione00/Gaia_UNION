/** The ships that carry goods, and the tug that moves them. */
import { assemble, GREEN, hash, Kit, RED, WHITE } from '../kit.js';
import { capsuleTank, pipe, shade, tank } from '../parts.js';
import { AMBER, bridge, canopy, engines, HOT, hull, styleDetail } from './parts.js';

/** Freighter: bridge, spine and rows of containers, engine block. */
export function cargo(d, st) {
    const k = new Kit(st),
        raised = d.choose('ponte', ['basso', 'alto']) === 'alto',
        rows = d.count('file', 3, 6),
        grid = d.cycle('container per fila', [2, 4, 6]),
        nEng = d.count('ugelli', 2, 4),
        liv = d.choose('livrea', ['fascia', 'prua', 'dorso']),
        stack = d.flag('container alti', 0.4);
    const cw = 0.75,
        ch = stack ? 1.05 : 0.75,
        cz = 0.95,
        pitch = 2.1,
        Lc = rows * pitch,
        z0 = Lc / 2;
    bridge(k, d, z0 + 1.6, 1.3, 0.9, liv, raised);
    k.steel();
    k.truss([0, 0, z0 + 0.2], [0, 0, -z0 - 0.4], 0.35, 1.1, 0.05);
    const COL = [
        [0.75, 0.38, 0.16, 1],
        [0.16, 0.45, 0.52, 1],
        [0.62, 0.62, 0.58, 1],
        st.accent,
        [0.45, 0.24, 0.16, 1],
        [0.26, 0.32, 0.4, 1],
        [0.6, 0.52, 0.2, 1]
    ];
    const cells =
        grid === 2
            ? [
                  [-1, 0],
                  [1, 0]
              ]
            : grid === 4
              ? [
                    [-1, 1],
                    [1, 1],
                    [-1, -1],
                    [1, -1]
                ]
              : [
                    [-1, 1],
                    [1, 1],
                    [-1, -1],
                    [1, -1],
                    [0, 1.95],
                    [0, -1.95]
                ];
    for (let s = 0; s < rows; s++)
        for (const [x, y] of cells) {
            if (hash(s, x + 3, y + rows) < 0.08) continue;
            const z = z0 - pitch / 2 - s * pitch,
                c = COL[Math.floor(hash(s, x, y + grid) * COL.length)],
                px = x * (cw + 0.1),
                py = y * (ch + 0.1) * (grid === 2 ? 0 : 1);
            k.paint(c, 0.35, 0.55);
            k.box([px, py, z], [cw, ch, cz], 0.95);
            k.dark();
            for (const dz of [-cz - 0.02, cz + 0.02]) k.box([px, py, z + dz], [cw * 0.96, ch * 0.96, 0.02]);
            k.trim();
            k.box([px + Math.sign(x || 1) * (cw + 0.01), py, z], [0.01, 0.12, cz * 0.9]);
        }
    k.hull();
    k.box([0, 0, -z0 - 1.2], [1.6, 1.3, 0.95], 0.55);
    k.accent(0.4);
    k.box([0, 1.32, -z0 - 1.2], [1.35, 0.03, 0.55]);
    engines(k, nEng, -z0 - 2.15, 0.8, 0.45, 0, HOT);
    for (const sx of [1, -1]) {
        k.steel();
        k.box([sx * 2.0, 0, -z0 - 1.0], [0.45, 0.05, 1.2], 0.45);
        k.light([sx * 2.45, 0, -z0 - 1.0], sx > 0 ? RED : GREEN, 0.1, 0.8);
    }
    styleDetail(k, d, -z0 - 1.2, 1.6, 1.3);
    return assemble([[k]]);
}

/** Tanker: bridge, spine with spherical or cylindrical tanks, engine block. */
export function cisterna(d, st) {
    const k = new Kit(st),
        raised = d.choose('ponte', ['basso', 'alto']) === 'alto',
        shape = d.cycle('serbatoi', ['sfere', 'cilindri', 'coppie']),
        n = d.count('serbatoi', 2, 5),
        nEng = d.count('ugelli', 2, 3),
        liv = d.choose('livrea', ['fascia', 'prua', 'dorso']),
        r = d.range(1.0, 1.35);
    const pitch = shape === 'cilindri' ? r * 2.6 : r * 2.2,
        Lt = n * pitch,
        z0 = Lt / 2;
    bridge(k, d, z0 + 1.6, 1.2, 0.85, liv, raised);
    k.push([0, 0, 0], [Math.PI / 2, 0, 0]);
    k.steel();
    k.cyl(0.35, 0.35, -z0 - 0.6, z0 + 0.2, 12, { bands: n * 2 });
    k.pop();
    for (let s = 0; s < n; s++) {
        const z = z0 - pitch / 2 - s * pitch,
            tint = s % 2 ? null : shade(st.trim, 0.9);
        if (shape === 'sfere') tank(k, [0, 0, z], r, tint);
        else if (shape === 'coppie') {
            for (const sx of [1, -1]) tank(k, [sx * r * 0.95, 0, z], r * 0.8, tint);
        } else {
            k.push([0, 0, z], [Math.PI / 2, 0, 0]);
            capsuleTank(k, r * 0.85, -pitch * 0.5 + r * 0.85, pitch * 0.5 - r * 0.85, tint);
            k.pop();
        }
        if (st.pipes || st.civil)
            pipe(
                k,
                [
                    [0, r * 0.9, z + pitch * 0.3],
                    [0, r * 1.1, z],
                    [0, r * 0.9, z - pitch * 0.3]
                ],
                0.06
            );
    }
    k.hull();
    k.box([0, 0, -z0 - 1.0], [1.3, 1.1, 0.8], 0.5);
    k.accent(0.4);
    k.box([0, 1.12, -z0 - 1.0], [1.1, 0.03, 0.4]);
    engines(k, nEng, -z0 - 1.8, 0.7, 0.45, 0, HOT);
    for (const sx of [1, -1]) k.light([sx * 1.35, 0, -z0 - 1.0], sx > 0 ? RED : GREEN, 0.1, 0.8);
    styleDetail(k, d, z0 + 0.2, 1.2, 0.85);
    return assemble([[k]]);
}

/** Mining tug: stubby wide hull, claws at the bow, an ore bin behind the cockpit, large engines, floodlights. */
export function rimorchiatore(d, st) {
    const k = new Kit(st),
        L = d.range(4, 5),
        W = d.range(1.2, 1.5),
        H = W * d.range(0.65, 0.8),
        claws = d.count('pinze', 2, 3),
        bin = d.cycle('cassone', ['aperto', 'chiuso', 'nessuno']),
        nEng = d.count('ugelli', 2, 4),
        liv = d.choose('livrea', ['fascia', 'prua', 'scacchi']);
    const sec = hull(
        k,
        d,
        L,
        [
            [0, W * 0.7, H * 0.6],
            [0.15, W * 0.95, H * 0.9],
            [0.5, W, H],
            [0.85, W * 0.95, H * 0.95],
            [1, W * 0.8, H * 0.8]
        ],
        liv
    );
    canopy(k, L * 0.45, L * 0.2, W * 0.45, H * 0.7, H * 0.3);
    k.paint(st.trim, 0.5, 0.5);
    k.box([0, -H * 0.3, L / 2 + 0.1], [W * 0.8, H * 0.35, 0.12], 0.3);
    const at =
        claws === 2
            ? [
                  [-1, 0],
                  [1, 0]
              ]
            : [
                  [-1, 0.4],
                  [1, 0.4],
                  [0, -0.8]
              ];
    for (const [x, y] of at) {
        const base = [x * W * 0.6, y * H * 0.7, L / 2],
            elbow = [x * W * 0.95, y * H, L / 2 + 1.1],
            tip = [x * W * 0.45, y * H * 0.5, L / 2 + 2.0];
        k.steel();
        k.beam(base, elbow, 0.1);
        k.trim();
        k.beam(elbow, tip, 0.08);
        k.dark();
        k.sphere(elbow, 0.16, 8, 6);
        k.trim();
        k.beam(tip, [tip[0] - x * 0.3, tip[1] + 0.25, tip[2] - 0.3], 0.05);
        k.beam(tip, [tip[0] - x * 0.3, tip[1] - 0.25, tip[2] - 0.3], 0.05);
    }
    if (bin !== 'nessuno') {
        k.paint(shade(st.trim, 0.8), 0.5, 0.6);
        k.box([0, H + 0.55, -L * 0.15], [W * 0.85, 0.55, L * 0.28], 0.5);
        if (bin === 'aperto') {
            k.paint([0.25, 0.22, 0.2, 1], 0.05, 0.95);
            k.box([0, H + 1.0, -L * 0.15], [W * 0.75, 0.15, L * 0.24]);
        }
    }
    engines(k, nEng, -L / 2, W * 0.55, W * 0.3, 0, HOT);
    for (const sx of [1, -1]) {
        k.light([sx * W * 0.9, H * 0.6, L / 2], WHITE, 0.18, 0);
        k.light([sx * W * 1.02, 0, 0], sx > 0 ? RED : GREEN, 0.09, 0.8);
    }
    k.light([0, H + 1.2, 0], AMBER, 0.1, 2);
    styleDetail(k, d, -L * 0.35, W, H, sec);
    return assemble([[k]]);
}

/** Crane ship: hull with one or two crane booms, a hook, a counterweight and outriggers. */
export function gru(d, st) {
    const k = new Kit(st),
        L = d.range(6, 7.5),
        W = d.range(1.0, 1.25),
        H = W * 0.7,
        cabin = d.choose('cabina', ['torre', 'bassa']),
        booms = d.cycle('bracci', [1, 2]),
        reach = d.range(4, 5.5),
        outriggers = d.flag('stabilizzatori', 0.6),
        nEng = d.count('ugelli', 2, 4),
        liv = d.choose('livrea', ['fascia', 'scacchi', 'prua']);
    const sec = hull(
        k,
        d,
        L,
        [
            [0, W * 0.5, H * 0.5],
            [0.1, W * 0.9, H * 0.9],
            [0.3, W, H],
            [0.75, W, H],
            [1, W * 0.9, H * 0.85]
        ],
        liv
    );
    if (cabin === 'torre') {
        k.hull();
        k.box([0, H + 0.7, L * 0.32], [W * 0.45, 0.7, 0.5], 0.35, 2);
        k.pane([0, H + 1.05, L * 0.32 + 0.51], [0, 0, 1], [1, 0, 0], W * 0.7, 0.25);
        k.light([0, H + 1.5, L * 0.32], WHITE, 0.07, 1.2);
    } else canopy(k, L * 0.46, L * 0.32, W * 0.5, H * 0.6, H * 0.28);
    const at = booms === 1 ? [0] : [L * 0.12, -L * 0.2];
    at.forEach((z, b) => {
        k.push([0, H, z], [0, b ? Math.PI * 0.8 : -0.4, 0]);
        k.trim();
        k.cyl(0.45, 0.5, 0, 0.45, 12);
        k.dark();
        k.box([0, 0.7, -0.3], [0.4, 0.3, 0.4], 0.3);
        k.push([0, 0.9, 0], [0.55, 0, 0]);
        k.paint(st.trim, 0.6, 0.45);
        k.truss([0, 0, 0], [0, reach, 0], 0.16, 0.6, 0.03);
        k.pop();
        const tip = [0, 0.9 + Math.cos(0.55) * reach, Math.sin(0.55) * reach];
        k.steel();
        k.beam(tip, [tip[0], tip[1] - 1.6, tip[2]], 0.015);
        k.trim();
        k.box([tip[0], tip[1] - 1.7, tip[2]], [0.14, 0.1, 0.14]);
        k.light([tip[0], tip[1] + 0.15, tip[2]], RED, 0.07, 1 + b * 0.5);
        k.dark();
        k.box([0, 0.8, -0.9], [0.35, 0.3, 0.35], 0.3);
        k.pop();
    });
    if (outriggers)
        for (const sx of [1, -1]) {
            k.steel();
            k.beam([sx * W * 0.9, -H * 0.4, 0], [sx * W * 2.0, -H * 0.9, 0], 0.07);
            k.dark();
            k.box([sx * W * 2.0, -H * 0.95, 0], [0.25, 0.08, 0.4]);
            k.light([sx * W * 2.0, -H * 0.85, 0.4], AMBER, 0.06, 1.6);
        }
    engines(k, nEng, -L / 2, W * 0.5, W * 0.3);
    for (const sx of [1, -1]) k.light([sx * W * 1.02, 0, L * 0.3], sx > 0 ? RED : GREEN, 0.08, 0.8);
    styleDetail(k, d, -L * 0.38, W, H, sec);
    return assemble([[k]]);
}
