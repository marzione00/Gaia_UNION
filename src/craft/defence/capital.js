/** The large ships of the defence, from the cruiser to the supercarrier. */
import { assemble, Kit, RED } from '../kit.js';
import {
    around,
    band,
    bay,
    blade,
    bridge,
    engineBank,
    GUN,
    launcher,
    nav,
    plate,
    pod,
    pointDefence,
    portholes,
    prong,
    runway,
    shieldEmitter,
    spike,
    turret
} from './parts.js';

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

export function incrociatore(d, st) {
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

export function incrociatorePesante(d, st) {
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

export function corazzata(d, st) {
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

export function portaerei(d, st) {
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

export function superportaerei(d, st) {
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
