/** The ships that carry people. */
import { assemble, GREEN, Kit, RED, WHITE } from '../kit.js';
import { windowRing } from '../parts.js';
import {
    AMBER,
    around,
    band,
    canopy,
    ENGINE,
    engines,
    fins,
    HOT,
    hull,
    nozzle,
    sideWindows,
    styleDetail,
    wingPair,
    WINGS
} from './parts.js';

/** Shuttle: short hull, canopy, wings, one or two engines in the tail or in nacelles, fins. */
export function navetta(d, st) {
    const k = new Kit(st),
        L = d.range(4.4, 6),
        W = d.range(0.75, 1),
        H = W * d.range(0.6, 0.75),
        wing = d.cycle('ali', ['freccia', 'delta', 'dritta', 'gabbiano']),
        eng = d.choose('motori', ['coda', 'gondole']),
        nEng = d.count('ugelli', 1, 2),
        nFin = d.count('derive', 1, 3),
        liv = d.choose('livrea', ['fascia', 'dorso', 'prua']);
    const sec = hull(
        k,
        d,
        L,
        [
            [0, 0.12, 0.1],
            [0.08, W * 0.5, H * 0.55],
            [0.25, W * 0.85, H * 0.9],
            [0.5, W, H],
            [0.75, W * 0.95, H * 0.95],
            [0.92, W * 0.8, H * 0.8],
            [1, W * 0.62, H * 0.6]
        ],
        liv
    );
    canopy(k, L * 0.42, L * 0.1, W * 0.55, H * 0.55, H * 0.32);
    wingPair(k, WINGS[wing](W, L), -H * 0.35, 0.05, null);
    if (eng === 'coda') engines(k, nEng, -L / 2, W * 0.45, W * (nEng === 1 ? 0.45 : 0.32));
    else
        for (const sx of [1, -1]) {
            k.push([sx * W * 1.7, -H * 0.35, -L * 0.12], [Math.PI / 2, 0, 0]);
            k.dark();
            k.capsule(W * 0.28, -L * 0.25, L * 0.2, 12);
            k.pop();
            nozzle(k, [sx * W * 1.7, -H * 0.35, -L * 0.37], W * 0.25);
        }
    fins(k, nFin, -L * 0.38, H * 1.1, L * 0.3, H * 0.7, W);
    styleDetail(k, d, -L * 0.1, W, H, sec);
    k.light([0, H + 0.05, -L * 0.05], WHITE, 0.07, 1.1);
    k.light([0, -H, L * 0.2], WHITE, 0.06, 1.6);
    return assemble([[k]]);
}

/** Courier: long narrow hull with a needle bow, a large main engine and boosters, canards. */
export function corriere(d, st) {
    const k = new Kit(st),
        L = d.range(6.5, 8.5),
        W = d.range(0.55, 0.75),
        H = W * d.range(0.75, 0.95),
        boosters = d.cycle('propulsori', [0, 2, 3, 4]),
        canards = d.flag('alette di prua', 0.5),
        fin = d.choose('derive', ['dorsale', 'ventrale', 'doppia']),
        liv = d.choose('livrea', ['fascia', 'dorso', 'scacchi']);
    const sec = hull(
        k,
        d,
        L,
        [
            [0, 0.05, 0.05],
            [0.12, W * 0.35, H * 0.35],
            [0.3, W * 0.75, H * 0.75],
            [0.55, W, H],
            [0.8, W * 1.05, H * 1.05],
            [1, W * 0.9, H * 0.9]
        ],
        liv
    );
    canopy(k, L * 0.25, L * 0.05, W * 0.5, H * 0.55, H * 0.3);
    nozzle(k, [0, 0, -L / 2], W * 0.8, W * 1.6, st.coils ? ENGINE : HOT);
    around(
        boosters,
        a => {
            const p = [Math.cos(a) * W * 1.25, Math.sin(a) * W * 1.25, -L * 0.32];
            k.push(p, [Math.PI / 2, 0, 0]);
            k.dark();
            k.capsule(W * 0.22, -L * 0.12, L * 0.12, 10);
            k.pop();
            nozzle(k, [p[0], p[1], -L * 0.44], W * 0.2);
            k.steel();
            k.beam([p[0] * 0.5, p[1] * 0.5, -L * 0.32], p, 0.04);
        },
        Math.PI / 2
    );
    if (canards)
        wingPair(
            k,
            [
                [W * 0.7, L * 0.22],
                [W * 1.6, L * 0.14],
                [W * 1.6, L * 0.1],
                [W * 0.7, L * 0.1]
            ],
            0,
            0.03
        );
    wingPair(
        k,
        [
            [W * 0.9, -L * 0.18],
            [W * 1.9, -L * 0.4],
            [W * 1.9, -L * 0.45],
            [W * 0.9, -L * 0.42]
        ],
        0,
        0.03
    );
    if (fin !== 'ventrale') fins(k, 1, -L * 0.3, H * 1.4, L * 0.3, H * 0.8, W);
    if (fin !== 'dorsale') {
        k.push([0, -H * 0.8, -L * 0.3], [0, 0, Math.PI]);
        fins(k, 1, 0, H * 1.0, L * 0.25, 0, W);
        k.pop();
    }
    styleDetail(k, d, L * 0.05, W, H, sec);
    k.light([0, H + 0.05, 0], WHITE, 0.06, 1.4);
    return assemble([[k]]);
}

/** Passenger liner: long smooth hull with rows of windows, an observation dome, an optional spin ring. */
export function passeggeri(d, st) {
    const k = new Kit(st),
        ring = new Kit(st),
        kits = [[k]],
        L = d.range(9, 11.5),
        W = d.range(1.1, 1.4),
        H = W * d.range(0.8, 0.95),
        nFin = d.count('derive', 0, 2),
        decks = d.count('ponti', 3, 5),
        dome = d.cycle('cupola', ['prua', 'dorso', 'nessuna']),
        withRing = d.flag('anello', 0.4),
        nEng = d.count('ugelli', 2, 4),
        liv = d.choose('livrea', ['fascia', 'dorso']);
    const sec = hull(
        k,
        d,
        L,
        [
            [0, W * 0.2, H * 0.2],
            [0.08, W * 0.7, H * 0.7],
            [0.22, W * 0.95, H * 0.95],
            [0.5, W, H],
            [0.78, W * 0.98, H * 0.98],
            [0.93, W * 0.85, H * 0.85],
            [1, W * 0.7, H * 0.7]
        ],
        liv
    );
    for (let r = 0; r < decks; r++)
        sideWindows(
            k,
            sec,
            H * (-0.5 + (0.9 * (r + 0.5)) / decks),
            L * 0.36,
            -L * 0.36,
            Math.round(L * 2.2),
            0.2,
            0.09
        );
    if (dome === 'prua') {
        k.glass(0.6);
        k.sphere([0, H * 0.3, L * 0.3], W * 0.6, 18, 8, 0, Math.PI / 2);
    } else if (dome === 'dorso') {
        k.glass(0.6);
        k.push([0, H * 0.85, 0], [Math.PI / 2, 0, 0]);
        k.capsule(W * 0.4, -L * 0.15, L * 0.15, 14);
        k.pop();
    }
    canopy(k, L * 0.48, L * 0.38, W * 0.45, H * 0.6, H * 0.25);
    if (withRing) {
        ring.push([0, 0, -L * 0.2], [Math.PI / 2, 0, 0]);
        ring.hull();
        ring.torus(W + 1.6, 0.35, 56, 10);
        windowRing(ring, W + 1.95, 0, 40, 0.2, 0.1);
        around(4, a => {
            ring.push([0, 0, 0], [0, a, 0]);
            ring.steel();
            ring.push([0, 0, 0], [0, 0, -Math.PI / 2]);
            ring.cyl(0.09, 0.09, W * 0.9, W + 1.3, 6, { caps: false });
            ring.pop();
            ring.pop();
        });
        ring.pop();
        kits.push([ring, [0, 0, 0.2]]);
    }
    engines(k, nEng, -L / 2, W * 0.5, W * 0.3);
    if (nFin) fins(k, nFin, -L * 0.4, H * 0.9, L * 0.2, H * 0.6, W);
    for (const sx of [1, -1]) k.light([sx * W * 1.02, 0, L * 0.2], sx > 0 ? RED : GREEN, 0.09, 0.8);
    k.light([0, H + 0.05, -L * 0.3], WHITE, 0.08, 1.2);
    styleDetail(k, d, -L * 0.4, W, H, sec);
    return assemble(kits);
}

/** Rescue ship: hull with high-visibility bands, floodlights, a docking collar, a care module, beacons. */
export function soccorso(d, st) {
    const k = new Kit(st),
        L = d.range(5.5, 7),
        W = d.range(0.95, 1.15),
        H = W * 0.78,
        lamps = d.count('fari', 2, 4),
        collar = d.cycle('attracco', ['prua', 'fianco', 'ventre']),
        module = d.choose('modulo', ['cilindro', 'blocco']),
        nEng = d.count('ugelli', 2, 3);
    const sec = hull(
        k,
        d,
        L,
        [
            [0, W * 0.35, H * 0.35],
            [0.1, W * 0.8, H * 0.8],
            [0.3, W, H],
            [0.7, W, H],
            [1, W * 0.8, H * 0.8]
        ],
        'fascia'
    );
    canopy(k, L * 0.44, L * 0.26, W * 0.5, H * 0.6, H * 0.28);
    for (const z of [L * 0.15, -L * 0.15]) {
        k.paint([0.9, 0.9, 0.88, 1], 0.3, 0.5);
        band(k, sec, z, 0.36, () => [0.9, 0.9, 0.88, 1]);
        k.accent(0.6);
        band(k, sec, z, 0.12, () => k.style.accent);
    }
    if (module === 'cilindro') {
        k.push([0, H + 0.55, -L * 0.1], [Math.PI / 2, 0, 0]);
        k.paint([0.9, 0.9, 0.88, 1], 0.3, 0.5);
        k.capsule(0.5, -L * 0.18, L * 0.18, 14);
        k.pop();
    } else {
        k.paint([0.9, 0.9, 0.88, 1], 0.3, 0.5);
        k.box([0, H + 0.5, -L * 0.1], [W * 0.7, 0.45, L * 0.2], 0.4);
    }
    k.pane([W * 0.71, H + 0.5, -L * 0.1], [1, 0, 0], [0, 0, 1], L * 0.3, 0.12);
    k.pane([-W * 0.71, H + 0.5, -L * 0.1], [-1, 0, 0], [0, 0, 1], L * 0.3, 0.12);
    const cAt =
        collar === 'prua'
            ? [
                  [0, 0, L / 2 + 0.1],
                  [0, 0, 0]
              ]
            : collar === 'fianco'
              ? [
                    [W + 0.05, 0, 0],
                    [0, 0, -Math.PI / 2]
                ]
              : [
                    [0, -H - 0.05, 0],
                    [Math.PI, 0, 0]
                ];
    k.push(cAt[0], collar === 'prua' ? [Math.PI / 2, 0, 0] : cAt[1]);
    k.steel();
    k.cyl(0.45, 0.45, 0, 0.4, 16);
    k.trim();
    k.cyl(0.55, 0.55, 0.4, 0.5, 16);
    k.glow(st.window, 1.6);
    k.cyl(0.35, 0.35, 0.5, 0.52, 16);
    k.pop();
    around(
        lamps,
        a => {
            const p = [Math.cos(a) * W * 0.9, Math.sin(a) * H * 0.9, L * 0.38];
            k.dark();
            k.box(p, [0.12, 0.12, 0.12]);
            k.light([p[0], p[1], p[2] + 0.15], WHITE, 0.2, 0);
        },
        Math.PI / 4
    );
    k.light([0.3, H + 1.0, -L * 0.1], AMBER, 0.1, 2.2);
    k.light([-0.3, H + 1.0, -L * 0.1], st.accent, 0.1, -1.1);
    engines(k, nEng, -L / 2, W * 0.45, W * 0.3);
    for (const sx of [1, -1]) k.light([sx * W * 1.02, 0, -L * 0.3], sx > 0 ? RED : GREEN, 0.08, 0.8);
    styleDetail(k, d, -L * 0.32, W, H, sec);
    return assemble([[k]]);
}
