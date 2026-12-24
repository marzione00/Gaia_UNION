/** The small ships of the defence, from the fighter to the destroyer. */
import { assemble, Kit, RED, WHITE } from '../kit.js';
import { canopy, wingPair } from '../ships.js';
import { band, bay, blade, bridge, engineBank, launcher, nav, plate, pod, prong, spike, turret } from './parts.js';

// Ships. Dark, angular and asymmetric hulls: faceted armour plates, prongs of different length, blades and
// spikes, sponsons and pods on one side, command spires set off the axis, panels and joints in the fleet
// colour and banks of engines glowing amber.
export function caccia(d, st) {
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

export function intercettore(d, st) {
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

export function pattugliatore(d, st) {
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

export function corvetta(d, st) {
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

export function fregata(d, st) {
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

export function cacciatorpediniere(d, st) {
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
