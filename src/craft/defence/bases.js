/** The stations of the defence: fleet base, fortress, platform, watch, shield. */
import { AMBER, assemble, GREEN, hash, Kit, RED, WHITE } from '../kit.js';
import { hangar, mast, polyhedron, radiator, solarWing, windowRing } from '../parts.js';
import { armour, around, pointDefence, SHIELD, shieldEmitter, turret } from './parts.js';

// Stations
export function baseflotta(d, st) {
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

export function fortezza(d, st) {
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

export function piattaforma(d, st) {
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

export function sorveglianza(d, st) {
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

export function scudo(d, st) {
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
