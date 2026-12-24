/** Library of station modules for the type grammar (src/craft/grammar.js). Every module is drawn along +y
 * from its socket (y = 0) up to y = L, within about R of the axis, so any family can offer a socket and any
 * role can fill it. The modules are grouped by the role that uses them: habitation, shipyard, foundry,
 * chemistry, energy, research, observation, agriculture, storage and communications. Each draws a neck
 * from the socket to its base, so it stands clear of curved hulls. */
import { TAU, WHITE, RED, GREEN, AMBER } from './kit.js';
import {
    solarWing,
    radiator,
    mast,
    smallDish,
    tank,
    capsuleTank,
    hazardBand,
    coil,
    pipe,
    windowRing,
    polyhedron,
    hangar
} from './parts.js';

const around = (n, f, offset = 0) => {
    for (let s = 0; s < n; s++) f(offset + (s / n) * TAU, s);
};
export const HOT = [1, 0.42, 0.16, 1],
    FLARE = [1, 0.58, 0.2, 1],
    LEAF = [0.25, 0.6, 0.28, 1],
    ALGAE = [0.3, 0.95, 0.55, 1],
    ICE = [0.82, 0.9, 0.98, 1],
    ORE = [0.24, 0.2, 0.17, 1],
    MIRROR = [0.86, 0.88, 0.92, 1];
const BOXES = [
    [0.62, 0.3, 0.18, 1],
    [0.2, 0.36, 0.5, 1],
    [0.55, 0.52, 0.2, 1],
    [0.3, 0.45, 0.3, 1],
    [0.5, 0.5, 0.52, 1]
];

/** Neck from the socket to the base of a module at height h, with a collar on the hull. */
export function strut(k, h, r) {
    const st = k.style;
    k.dark();
    k.cyl(r * 0.62, r * 0.62, -0.05, 0.12, st.seg(14));
    if (h <= 0.12) return;
    if (st.smooth) {
        k.hull();
        k.cyl(r * 0.5, r * 0.36, 0.1, h, st.seg(14), { caps: false });
    } else if (st.facets) {
        k.steel();
        k.cyl(r * 0.42, r * 0.42, 0.1, h, 6, { caps: false });
        k.trim();
        k.cyl(r * 0.48, r * 0.48, h * 0.5 - 0.06, h * 0.5 + 0.06, 6, { caps: false });
    } else if (h > 1.3) {
        k.steel();
        k.truss([0, 0.1, 0], [0, h, 0], Math.min(0.3, r * 0.38), 0.75, 0.035);
    } else {
        k.steel();
        k.cyl(r * 0.3, r * 0.3, 0.1, h, 10, { caps: false });
    }
}
/** Top of a cylindrical module: dome in biology, cone in mathematics, flat cap with a rim elsewhere. */
function cap(k, r, y, seg) {
    const st = k.style;
    if (st.smooth) k.sphere([0, y, 0], r, seg, Math.max(4, Math.round(seg / 4)), 0, Math.PI / 2);
    else if (st.facets) k.cyl(r, r * 0.35, y, y + r * 0.55, seg);
    else {
        k.cyl(r, r * 0.82, y, y + r * 0.22, seg);
        k.dark();
        k.cyl(r * 0.45, r * 0.45, y + r * 0.22, y + r * 0.3, seg);
    }
}
const tip = (k, y, color = WHITE, blink = 1) => k.light([0, y, 0], color, 0.1, blink);
const side = (k, r, y, blink = 1.1) => {
    k.light([r, y, 0], GREEN, 0.08, blink);
    k.light([-r, y, 0], RED, 0.08, blink);
};

// Habitation
function abitativo(k, d, L, R) {
    const seg = k.style.seg(20),
        r = R * 0.78,
        y0 = L * 0.16,
        y1 = L * 0.8;
    strut(k, y0, r);
    k.hull();
    k.cyl(r, r, y0, y1, seg, { bands: Math.max(1, Math.round((y1 - y0) / 0.7)) });
    for (const f of [0.3, 0.55, 0.8]) windowRing(k, r, y0 + (y1 - y0) * f, Math.round(r * 9), 0.13, 0.08, seg);
    k.accent(0.4);
    k.cyl(r * 1.04, r * 1.04, y0 + 0.05, y0 + 0.2, seg, { caps: false });
    k.hull();
    cap(k, r, y1, seg);
    side(k, r * 1.05, y1);
}
function cupola(k, d, L, R) {
    const seg = k.style.seg(24),
        r = R * 0.95,
        y0 = L * 0.12,
        h = Math.min(L * 0.28, 0.9),
        top = y0 + h,
        rr = Math.min(r, L - top);
    strut(k, y0, r * 0.5);
    k.dark();
    k.cyl(r, r, y0, top, seg, { bands: 1 });
    windowRing(k, r, y0 + h * 0.5, Math.round(r * 10), 0.14, 0.09, seg);
    k.glass(0.7);
    if (k.style.facets) k.cyl(rr, rr * 0.3, top, top + rr * 0.75, seg);
    else k.sphere([0, top, 0], rr, seg, 8, 0, Math.PI / 2);
    k.trim();
    k.cyl(r * 1.02, r * 1.02, top - 0.06, top + 0.06, seg, { caps: false });
    tip(k, top + rr + 0.1, WHITE, 0.7);
}
function baccelli(k, d, L, R) {
    const seg = k.style.seg(16),
        x = R * 0.55,
        rr = R * 0.4;
    strut(k, L * 0.92, R * 0.45);
    around(
        3,
        (a, s) => {
            const y = L * (0.34 + 0.24 * s),
                c = [Math.cos(a) * x, y, Math.sin(a) * x];
            k.steel();
            k.beam([0, y, 0], c, 0.05);
            k.hull();
            k.sphere(c, rr, seg, Math.max(6, Math.round(seg / 2)));
            k.push(c);
            windowRing(k, rr, 0, Math.round(rr * 13), 0.12, 0.07);
            k.pop();
        },
        a0(d)
    );
    tip(k, L * 0.95);
}
function anelloAbitato(k, d, L, R) {
    const y = L * 0.62,
        Rr = R * 0.88,
        seg = k.style.seg(36),
        sides = k.style.facets ? 6 : 10;
    strut(k, L * 0.95, R * 0.4);
    k.push([0, y, 0]);
    k.hull();
    k.torus(Rr, R * 0.17, seg, sides);
    around(3, a => {
        k.steel();
        k.beam([0, 0, 0], [Math.cos(a) * Rr, 0, Math.sin(a) * Rr], 0.05);
    });
    around(Math.round(Rr * 7), a =>
        k.pane(
            [Math.cos(a) * (Rr + R * 0.17), 0, Math.sin(a) * (Rr + R * 0.17)],
            [Math.cos(a), 0, Math.sin(a)],
            [-Math.sin(a), 0, Math.cos(a)],
            0.14,
            0.08
        )
    );
    k.pop();
    tip(k, L * 0.98, RED, 1.3);
}
function blocco(k, d, L, R) {
    const n = 3;
    let y = L * 0.12;
    strut(k, y, R * 0.5);
    for (let s = 0; s < n; s++) {
        const w = R * (0.9 - s * 0.2),
            z = R * (0.6 - s * 0.12),
            h = (L * 0.82 - L * 0.12) / n;
        k.hull();
        k.box([0, y + h / 2, 0], [w, h / 2 - 0.03, z], 0.45, s === 0 ? 3 : 0);
        for (const sz of [1, -1])
            k.windows([-w + 0.2, y + h * 0.55, sz * (z + 0.02)], Math.max(2, Math.round((w * 2) / 0.3)), 0.3);
        k.accent(0.3);
        k.box([0, y + h - 0.02, 0], [w + 0.04, 0.04, z + 0.04]);
        y += h;
    }
    tip(k, y + 0.1);
}
function parco(k, d, L, R) {
    const seg = k.style.seg(24),
        r = R * 0.9,
        y0 = L * 0.14,
        rr = Math.min(r, L - y0 - 0.2);
    strut(k, y0, r * 0.5);
    k.hull();
    k.cyl(r, r, y0 - 0.1, y0 + 0.25, seg);
    k.paint(LEAF, 0.05, 0.7, 0.5);
    k.sphere([0, y0 + 0.25, 0], rr * 0.92, seg, 6, 0, Math.PI / 2);
    k.steel();
    for (let m = 0; m < 6; m++) {
        k.push([0, y0 + 0.25, 0], [0, (m / 6) * Math.PI, 0]);
        k.torus(rr * 0.95, 0.035, seg, 4, Math.PI, 0);
        k.pop();
    }
    k.light([0, y0 + 0.25 + rr, 0], WHITE, 0.1, 0.6);
}

// Shipyard
function scalo(k, d, L, R) {
    const w = R * 0.85,
        z = R * 0.55,
        y0 = L * 0.1,
        n = Math.max(2, Math.round((L - y0) / 0.9));
    strut(k, y0, R * 0.6);
    k.steel();
    for (const sx of [1, -1]) for (const sz of [1, -1]) k.beam([sx * w, y0, sz * z], [sx * w, L, sz * z], 0.06);
    for (let i = 0; i <= n; i++) {
        const y = y0 + ((L - y0) * i) / n;
        for (const sz of [1, -1]) k.beam([-w, y, sz * z], [w, y, sz * z], 0.04);
        for (const sx of [1, -1]) k.beam([sx * w, y, -z], [sx * w, y, z], 0.04);
    }
    k.dark();
    k.beam([0, y0 + 0.25, 0], [0, L - 0.3, 0], 0.07);
    for (let i = 1; i < n; i++) {
        k.push([0, y0 + ((L - y0) * i) / n, 0]);
        k.trim();
        k.torus(w * 0.62, 0.045, 16, 4, Math.PI * 1.3, Math.PI * 0.35);
        k.pop();
    }
    around(
        3,
        (a, s) =>
            k.light(
                [Math.cos(a) * w * 0.6, y0 + (L - y0) * (0.3 + 0.2 * s), Math.sin(a) * z * 0.6],
                AMBER,
                0.08,
                2.6 + s * 0.7
            ),
        a0(d)
    );
    k.light([w, L, z], GREEN, 0.08, 0.9);
    k.light([-w, L, -z], RED, 0.08, 0.9);
}
function gru(k, d, L, R) {
    const h = L * 0.82,
        arm = R * 1.6;
    strut(k, 0.3, R * 0.5);
    k.steel();
    k.truss([0, 0.3, 0], [0, h, 0], 0.22, 0.6, 0.035);
    k.truss([-arm * 0.35, h + 0.25, 0], [arm, h + 0.25, 0], 0.18, 0.55, 0.03);
    k.dark();
    k.box([-arm * 0.35 - 0.25, h + 0.25, 0], [0.3, 0.3, 0.3]);
    k.steel();
    k.beam([arm * 0.85, h + 0.1, 0], [arm * 0.85, h - L * 0.35, 0], 0.015);
    k.trim();
    k.box([arm * 0.85, h - L * 0.35 - 0.12, 0], [0.12, 0.12, 0.12]);
    k.light([arm, h + 0.45, 0], RED, 0.09, 1);
    k.light([0, h + 0.6, 0], WHITE, 0.09, 0.6);
}
function bacino(k, d, L, R) {
    const w = R * 0.75,
        y0 = L * 0.1;
    strut(k, y0, R * 0.6);
    k.steel();
    for (const sx of [1, -1]) {
        k.box([sx * w, (y0 + L) / 2, 0], [0.12, (L - y0) / 2, 0.16], 0.5);
        for (let b = 1; b <= 4; b++) k.light([sx * w, y0 + ((L - y0) * b) / 4.5, 0.2], GREEN, 0.06, -b * 0.2);
    }
    k.box([0, y0 + 0.1, 0], [w, 0.1, 0.2]);
    k.hull();
    k.push([0, y0 + 0.2, 0]);
    k.capsule(w * 0.5, 0.4, L * 0.7 - y0, k.style.seg(14), 2);
    k.pop();
    k.glow(k.style.window, 1.6);
    k.cyl(w * 0.3, w * 0.3, y0 + 0.3, y0 + 0.38, 12);
    k.light([0, L, 0], WHITE, 0.1, 0.8);
}
function hangarModulo(k, d, L, R) {
    const Lh = Math.max(1.2, L - 2.4),
        r = R * 0.7;
    strut(k, 0.25, r);
    k.push([0, 0.75 + Lh / 2, 0], [0, 0, Math.PI / 2]);
    hangar(k, r, Lh, 3, k.style.facets ? 6 : k.style.smooth ? 12 : 8);
    k.pop();
}
function rampa(k, d, L, R) {
    const w = R * 0.5,
        y0 = L * 0.08;
    strut(k, y0, R * 0.5);
    k.steel();
    for (const sx of [1, -1]) {
        k.beam([sx * w, y0, 0], [sx * w, L, 0], 0.07);
        for (let b = 1; b <= 5; b++) k.light([sx * w, y0 + ((L - y0) * b) / 5, 0], AMBER, 0.05, -b * 0.15);
    }
    for (let i = 0; i <= 4; i++) k.beam([-w, y0 + ((L - y0) * i) / 4, 0], [w, y0 + ((L - y0) * i) / 4, 0], 0.04);
    k.hull();
    k.push([0, L * 0.55, 0.25]);
    k.cyl(w * 0.55, w * 0.2, 0, L * 0.3, k.style.seg(10));
    k.cyl(w * 0.55, w * 0.55, -L * 0.2, 0, k.style.seg(10), { caps: false });
    k.pop();
    k.flame([0, L * 0.55 - L * 0.25, 0.25], [0.6, 0.8, 1, 1], 0.4);
}

function officina(k, d, L, R) {
    const w = R * 0.8,
        z = R * 0.55,
        y0 = L * 0.12,
        y1 = L * 0.62;
    strut(k, y0, R * 0.5);
    k.hull();
    k.box([0, (y0 + y1) / 2, 0], [w, (y1 - y0) / 2, z], 0.45, 3);
    k.paint([0.5, 0.46, 0.38, 1], 0.2, 0.6, 0.5);
    k.box([0, (y0 + y1) / 2, z + 0.01], [w * 0.7, (y1 - y0) * 0.4, 0.02]);
    k.glow(k.style.window, 2);
    k.box([0, y0 + 0.1, z + 0.02], [w * 0.66, 0.04, 0.02]);
    for (const sx of [1, -1]) {
        const P = [
            [sx * w * 0.7, y1, 0],
            [sx * w * 0.9, y1 + L * 0.2, z * 0.4],
            [sx * w * 0.4, L * 0.95, z * 0.6]
        ];
        k.steel();
        k.beam(P[0], P[1], 0.06);
        k.beam(P[1], P[2], 0.05);
        k.dark();
        k.sphere(P[1], 0.1, 8, 6);
        k.light(P[2], AMBER, 0.07, 2.4 + sx * 0.4);
    }
    k.light([w, y1, z], GREEN, 0.07, 0.9);
    k.light([-w, y1, z], RED, 0.07, 0.9);
}

// Foundry
function forno(k, d, L, R) {
    const seg = k.style.seg(18),
        r = R * 0.85,
        y0 = L * 0.1,
        y1 = L * 0.55;
    strut(k, y0, r);
    k.dark();
    k.cyl(r, r * 0.92, y0, y1, seg, { bands: 2 });
    for (const f of [0.3, 0.62]) {
        k.glow(HOT, 1.6);
        k.cyl(r * 1.01, r * 0.99, y0 + (y1 - y0) * f, y0 + (y1 - y0) * f + 0.12, seg, { caps: false });
    }
    k.steel();
    k.cyl(r * 0.92, r * 0.3, y1, y1 + r * 0.5, seg);
    k.dark();
    k.cyl(r * 0.22, r * 0.18, y1 + r * 0.5, L * 0.96, 10);
    k.glow(FLARE, 2);
    k.cyl(r * 0.2, r * 0.2, L * 0.96, L * 0.98, 10);
    k.flame([0, L, 0], FLARE, 0.5);
}
function tramoggia(k, d, L, R) {
    const r = R * 0.9,
        y0 = L * 0.35;
    strut(k, 0.2, R * 0.4);
    k.steel();
    around(
        4,
        a =>
            k.beam(
                [Math.cos(a) * r * 0.5, 0.15, Math.sin(a) * r * 0.5],
                [Math.cos(a) * r * 0.8, y0 + 0.2, Math.sin(a) * r * 0.8],
                0.05
            ),
        TAU / 8
    );
    k.trim();
    k.cyl(r * 0.25, r, y0, L * 0.85, k.style.seg(14), { caps: false });
    k.cyl(r * 0.25, r, y0, L * 0.85, k.style.seg(14), { caps: false, outward: false });
    k.paint(ORE, 0.1, 0.9);
    k.sphere([0, L * 0.78, 0], r * 0.92, k.style.seg(14), 4, 0, Math.PI * 0.28);
    hazardBand(k, r * 1.01, L * 0.8, L * 0.86, k.style.seg(14));
    k.light([r, L * 0.86, 0], AMBER, 0.08, 1.5);
}
function frantoio(k, d, L, R) {
    const w = R * 0.85,
        y0 = L * 0.15,
        h = L * 0.45;
    strut(k, y0, R * 0.5);
    k.dark();
    k.box([0, y0 + h / 2, 0], [w, h / 2, R * 0.5], 0.5, 4);
    for (const sz of [1, -1]) {
        k.push([0, y0 + h + 0.25, sz * R * 0.25], [0, 0, Math.PI / 2]);
        k.steel();
        k.cyl(0.28, 0.28, -w * 0.9, w * 0.9, 12, { bands: 3 });
        k.pop();
    }
    k.trim();
    k.push([w * 0.6, y0 + h, 0], [0, 0, -0.6]);
    k.box([0, L * 0.22, 0], [0.14, L * 0.24, 0.25]);
    k.pop();
    k.glow(HOT, 1.2);
    k.box([0, y0 + 0.2, R * 0.51], [w * 0.7, 0.06, 0.02]);
    k.light([-w, y0 + h, 0], AMBER, 0.08, 1.2);
}
function camino(k, d, L, R) {
    const r = R * 0.45,
        seg = k.style.seg(14);
    strut(k, 0.25, r * 1.3);
    k.dark();
    k.cyl(r, r * 0.6, 0.25, L * 0.94, seg, { bands: 4 });
    hazardBand(k, r * 0.68, L * 0.78, L * 0.86, seg);
    k.glow(FLARE, 2.2);
    k.cyl(r * 0.58, r * 0.58, L * 0.94, L * 0.96, seg);
    k.flame([0, L + 0.2, 0], FLARE, 0.7);
    k.light([r * 0.7, L * 0.6, 0], RED, 0.08, 0.8);
}
function radiatoriCaldi(k, d, L, R) {
    strut(k, L * 0.15, R * 0.4);
    k.steel();
    k.cyl(0.14, 0.14, L * 0.15, L, 8);
    for (const sx of [1, -1]) {
        k.push([sx * R * 0.55, L * 0.58, 0]);
        radiator(k, R * 0.9, L * 0.75, 6, 1.4);
        k.pop();
    }
    tip(k, L + 0.1, RED, 1);
}
function colata(k, d, L, R) {
    const w = R * 0.5,
        y0 = L * 0.12;
    strut(k, y0, R * 0.5);
    k.dark();
    k.box([0, (y0 + L) / 2, 0], [w, (L - y0) / 2, w * 0.7], 0.6);
    for (let s = 0; s < 4; s++) {
        const y = y0 + ((L - y0) * (s + 0.6)) / 4.4;
        k.glow(HOT, 1.8);
        k.box([0, y, w * 0.71], [w * 0.7, 0.05, 0.02]);
        k.box([0, y, -w * 0.71], [w * 0.7, 0.05, 0.02]);
    }
    k.steel();
    k.box([0, L + 0.05, 0], [w * 1.1, 0.06, w * 0.8]);
    k.light([w, L + 0.1, 0], AMBER, 0.08, 1.4);
}

// Chemistry
function colonna(k, d, L, R) {
    const r = R * 0.38,
        seg = k.style.seg(14);
    strut(k, 0.25, r * 1.4);
    k.hull();
    k.cyl(r, r, 0.25, L * 0.9, seg, { bands: Math.max(2, Math.round(L / 0.8)) });
    cap(k, r, L * 0.9, seg);
    for (let y = 0.7; y < L * 0.85; y += 0.65) {
        k.push([0, y, 0]);
        k.trim();
        k.torus(r * 1.04, 0.035, seg, 4);
        k.pop();
    }
    pipe(
        k,
        [
            [r * 1.6, 0.3, 0],
            [r * 1.6, L * 0.7, 0],
            [r * 1.05, L * 0.78, 0]
        ],
        0.06
    );
    k.light([0, L * 0.9 + r * 0.4, 0], RED, 0.08, 0.9);
}
function sfere(k, d, L, R) {
    const r = R * 0.48;
    strut(k, L * 0.9, R * 0.3);
    tank(k, [R * 0.45, L * 0.32, 0], r);
    tank(k, [-R * 0.45, L * 0.32, 0], r);
    tank(k, [0, L * 0.74, 0], r * 0.9);
    k.steel();
    k.beam([R * 0.45, L * 0.32, 0], [-R * 0.45, L * 0.32, 0], 0.05);
    k.light([0, L * 0.74 + r * 0.95, 0], AMBER, 0.08, 1.1);
}
function torcia(k, d, L, R) {
    strut(k, 0.2, R * 0.4);
    k.steel();
    k.truss([0, 0.2, 0], [0, L * 0.9, 0], 0.16, 0.55, 0.03);
    k.dark();
    k.cyl(0.12, 0.1, L * 0.5, L * 0.92, 8);
    hazardBand(k, 0.14, L * 0.85, L * 0.9, 10);
    k.glow(FLARE, 2.4);
    k.sphere([0, L * 0.94, 0], 0.12, 8, 6);
    k.flame([0, L + 0.25, 0], FLARE, 0.9);
}
function reattoreChimico(k, d, L, R) {
    const r = R * 0.6,
        y0 = L * 0.2;
    strut(k, y0, r);
    capsuleTank(k, r, y0 + r, L - r);
    hazardBand(k, r * 1.02, y0 + r + 0.2, y0 + r + 0.45, k.style.seg(18));
    hazardBand(k, r * 1.02, L - r - 0.45, L - r - 0.2, k.style.seg(18));
    around(
        3,
        a =>
            pipe(
                k,
                [
                    [Math.cos(a) * r * 1.25, y0, Math.sin(a) * r * 1.25],
                    [Math.cos(a) * r * 1.25, L - r, Math.sin(a) * r * 1.25],
                    [Math.cos(a) * r * 0.6, L - r * 0.3, Math.sin(a) * r * 0.6]
                ],
                0.06
            ),
        a0(d)
    );
    k.light([0, L + 0.05, 0], AMBER, 0.08, 1.2);
}
function fascio(k, d, L, R) {
    strut(k, 0.2, R * 0.5);
    const n = 5;
    for (let p = 0; p < n; p++) {
        const x = (p - (n - 1) / 2) * R * 0.28,
            bend = (p % 2 ? 1 : -1) * R * 0.4;
        pipe(
            k,
            [
                [x, 0.15, 0],
                [x, L * (0.55 + 0.07 * p), 0],
                [x, L * (0.62 + 0.07 * p), bend],
                [x, L * 0.95, bend]
            ],
            0.07,
            p % 2 ? null : k.style.steel
        );
    }
    k.steel();
    k.box([0, L * 0.4, 0], [R * 0.75, 0.06, 0.12]);
    k.light([0, L * 0.97, R * 0.4], AMBER, 0.07, 1.3);
}
function scambiatore(k, d, L, R) {
    const w = R * 0.8,
        y0 = L * 0.15;
    strut(k, y0, R * 0.5);
    k.steel();
    for (const sx of [1, -1]) k.beam([sx * w, y0, 0], [sx * w, L * 0.95, 0], 0.06);
    for (let s = 0; s < 3; s++) {
        const y = y0 + ((L * 0.95 - y0) * (s + 0.5)) / 3;
        k.push([0, y, 0], [0, 0, Math.PI / 2]);
        k.hull();
        k.cyl(R * 0.28, R * 0.28, -w, w, k.style.seg(14), { bands: 3 });
        k.pop();
    }
    pipe(
        k,
        [
            [w * 0.9, y0 + 0.3, R * 0.3],
            [w * 0.9, L * 0.9, R * 0.3]
        ],
        0.06
    );
    k.light([0, L, 0], RED, 0.07, 1);
}

// Energy
function pannelli(k, d, L, R) {
    strut(k, 0.2, R * 0.35);
    k.steel();
    k.cyl(0.1, 0.1, 0.2, L, 8);
    for (const f of [0.42, 0.8]) {
        k.push([0, L * f, 0]);
        for (const sx of [1, -1]) {
            k.steel();
            k.beam([0, 0, 0], [sx * 0.5, 0, 0], 0.04);
            k.push([sx * (0.5 + R * 0.9), 0, 0]);
            solarWing(k, R * 1.8, L * 0.3, [Math.round(R * 2.2), 2]);
            k.pop();
        }
        k.pop();
    }
    tip(k, L + 0.1, RED, 1);
}
function toroFusione(k, d, L, R) {
    const y = L * 0.55,
        Rr = R * 0.72,
        seg = k.style.seg(32);
    strut(k, y - 0.3, R * 0.5);
    k.dark();
    k.cyl(R * 0.32, R * 0.32, y - 0.5, y + 0.5, k.style.seg(14));
    k.push([0, y, 0]);
    k.hull();
    k.torus(Rr, R * 0.22, seg, k.style.facets ? 6 : 10);
    around(8, a => {
        k.push([Math.cos(a) * Rr, 0, Math.sin(a) * Rr], [0, -a, Math.PI / 2]);
        coil(k, R * 0.27, -0.1, 0.1, 1, 0.05);
        k.pop();
    });
    k.glow(k.style.accent, 1.6);
    k.torus(Rr, R * 0.08, seg, 6);
    k.pop();
    around(
        3,
        a => {
            k.steel();
            k.beam([0, y, 0], [Math.cos(a) * Rr, y, Math.sin(a) * Rr], 0.05);
        },
        a0(d)
    );
    tip(k, y + 0.7, WHITE, 0.5);
}
function radiatori(k, d, L, R) {
    strut(k, 0.2, R * 0.35);
    k.steel();
    k.cyl(0.12, 0.12, 0.2, L, 8);
    for (const sx of [1, -1]) {
        k.push([sx * R * 0.55, L * 0.55, 0]);
        radiator(k, R * 0.9, L * 0.82, 7, 0);
        k.pop();
    }
    tip(k, L + 0.1);
}
function trallicioElettrico(k, d, L, R) {
    strut(k, 0.2, R * 0.4);
    k.steel();
    k.truss([0, 0.2, 0], [0, L * 0.8, 0], 0.2, 0.6, 0.03);
    for (let s = 0; s < 5; s++) {
        k.push([0, L * (0.82 + s * 0.03), 0]);
        k.paint([0.75, 0.72, 0.62, 1], 0.1, 0.4);
        k.cyl(R * (0.35 - s * 0.03), R * (0.35 - s * 0.03), -0.03, 0.03, 10);
        k.pop();
    }
    k.glow(k.style.accent, 2.2);
    k.sphere([0, L * 0.98, 0], R * 0.18, 10, 8);
    k.light([0, L, 0], WHITE, 0.12, 0);
}
function accumulatori(k, d, L, R) {
    const w = R * 0.7,
        y0 = L * 0.12;
    strut(k, y0, R * 0.5);
    k.steel();
    for (const sx of [1, -1])
        for (const sz of [1, -1]) k.beam([sx * w, y0, sz * w * 0.6], [sx * w, L * 0.95, sz * w * 0.6], 0.05);
    for (let s = 0; s < 4; s++) {
        const y = y0 + ((L * 0.95 - y0) * (s + 0.5)) / 4;
        k.dark();
        k.box([0, y, 0], [w * 0.85, (L - y0) / 10, w * 0.5]);
        k.glow(k.style.accent, 1.4);
        k.box([0, y, w * 0.51], [w * 0.7, 0.03, 0.01]);
    }
    k.light([w, L * 0.95, 0], GREEN, 0.07, 0.7);
}
function specchio(k, d, L, R) {
    strut(k, L * 0.35, R * 0.4);
    k.push([0, L * 0.4, 0]);
    k.paint(MIRROR, 0.95, 0.1);
    k.dish(R, R * 0.35, k.style.seg(28), 6);
    k.steel();
    around(3, a => k.beam([Math.cos(a) * R * 0.9, R * 0.32, Math.sin(a) * R * 0.9], [0, R * 1.1, 0], 0.03));
    k.glow(FLARE, 2.4);
    k.sphere([0, R * 1.1, 0], 0.14, 8, 6);
    k.pop();
    k.light([0, L * 0.4 + R * 1.15, 0], FLARE, 0.12, 0);
}

// Research
function laboratorio(k, d, L, R) {
    const w = R * 0.75,
        z = R * 0.5,
        y0 = L * 0.14,
        y1 = L * 0.7;
    strut(k, y0, R * 0.5);
    k.hull();
    k.box([0, (y0 + y1) / 2, 0], [w, (y1 - y0) / 2, z], 0.4, 4);
    for (const sz of [1, -1])
        for (const f of [0.35, 0.7])
            k.windows([-w + 0.2, y0 + (y1 - y0) * f, sz * (z + 0.02)], Math.round((w * 2) / 0.3), 0.3);
    k.steel();
    k.cyl(R * 0.14, R * 0.14, y1, L * 0.85, 8);
    k.push([0, L * 0.85, 0]);
    smallDish(k, R * 0.35, 0.1);
    k.pop();
    k.trim();
    k.cyl(R * 0.2, R * 0.2, y1, y1 + 0.4, 10);
    k.push([w * 0.6, y1, 0]);
    k.cyl(R * 0.16, R * 0.16, 0, 0.5, 10);
    k.pop();
    side(k, w, y1);
}
function bobine(k, d, L, R) {
    const r = R * 0.3;
    strut(k, 0.2, r * 1.4);
    k.dark();
    k.cyl(r, r, 0.2, L * 0.92, k.style.seg(12));
    coil(k, R * 0.62, L * 0.2, L * 0.85, Math.max(3, Math.round(L / 0.55)), 0.07);
    k.glow(k.style.accent, 2);
    k.sphere([0, L * 0.95, 0], r * 0.9, 12, 8);
    tip(k, L + 0.15, WHITE, 0.5);
}
function acceleratore(k, d, L, R) {
    const y = L * 0.7,
        Rr = R * 0.95,
        seg = k.style.seg(36);
    strut(k, y, R * 0.4);
    k.push([0, y, 0]);
    k.steel();
    k.torus(Rr, 0.14, seg, 6);
    around(8, a => {
        k.push([Math.cos(a) * Rr, 0, Math.sin(a) * Rr], [0, -a, 0]);
        k.dark();
        k.box([0, 0, 0], [0.2, 0.22, 0.26]);
        k.accent(1.2);
        k.box([0, 0.23, 0], [0.16, 0.02, 0.2]);
        k.pop();
    });
    around(
        4,
        a => {
            k.steel();
            k.beam([0, 0, 0], [Math.cos(a) * Rr, 0, Math.sin(a) * Rr], 0.04);
        },
        TAU / 16
    );
    k.pop();
    k.light([Rr, y + 0.3, 0], k.style.accent, 0.09, 0.8);
    k.light([-Rr, y + 0.3, 0], k.style.accent, 0.09, 0.8);
}
function braccio(k, d, L, R) {
    strut(k, 0.2, R * 0.35);
    k.steel();
    k.cyl(0.07, 0.05, 0.2, L * 0.95, 8);
    for (let s = 1; s <= 3; s++) k.box([0, (L * s) / 4, 0], [R * 0.3, 0.02, 0.02]);
    k.dark();
    k.box([0, L * 0.95, 0], [R * 0.22, R * 0.16, R * 0.22], 0, 2);
    k.push([0, L * 0.95 + R * 0.16, 0]);
    smallDish(k, R * 0.3, 0.08);
    k.pop();
    k.light([R * 0.3, L * 0.5, 0], RED, 0.07, 1.4);
    k.light([0, L + 0.1, 0], WHITE, 0.08, 0.9);
}
function cameraVuoto(k, d, L, R) {
    const r = R * 0.62,
        c = L * 0.55;
    strut(k, c - r * 0.9, r * 0.6);
    k.hull();
    k.sphere([0, c, 0], r, k.style.seg(18), Math.max(6, Math.round(k.style.seg(18) / 2)));
    for (const n of [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 0, 1],
        [0, 0, -1],
        [0, 1, 0]
    ]) {
        k.push([n[0] * r * 0.9, c + n[1] * r * 0.9, n[2] * r * 0.9], [0, Math.atan2(-n[2], n[0]), -Math.acos(n[1])]);
        k.steel();
        k.cyl(r * 0.2, r * 0.2, 0, r * 0.4, 10);
        k.glow(k.style.window, 1.6);
        k.cyl(r * 0.14, r * 0.14, r * 0.4, r * 0.42, 10);
        k.pop();
    }
    k.accent(0.6);
    k.cyl(r * 1.01, r * 1.01, c - 0.06, c + 0.06, k.style.seg(18), { caps: false });
    k.light([0, c + r * 1.35, 0], WHITE, 0.08, 0.7);
}
function campionatore(k, d, L, R) {
    strut(k, 0.2, R * 0.4);
    const P = [
        [0, 0.2, 0],
        [R * 0.55, L * 0.4, 0],
        [-R * 0.2, L * 0.72, 0],
        [R * 0.3, L * 0.95, 0]
    ];
    for (let s = 0; s + 1 < P.length; s++) {
        k.steel();
        k.beam(P[s], P[s + 1], 0.07 - s * 0.012);
        k.dark();
        k.sphere(P[s + 1], 0.13, 8, 6);
    }
    k.trim();
    for (const sz of [1, -1]) k.beam(P[3], [P[3][0] + 0.25, P[3][1] + 0.2, sz * 0.15], 0.025);
    k.light(P[2], AMBER, 0.07, 1.5);
}

// Observation
function parabola(k, d, L, R) {
    strut(k, L * 0.45, R * 0.35);
    k.push([0, L * 0.5, 0], [d.range(-0.25, 0.25), 0, d.range(-0.25, 0.25)]);
    smallDish(k, R * 0.95, R * 0.32);
    k.pop();
    k.light([0, L * 0.5 + R * 0.95, 0], RED, 0.08, 0.8);
}
function telescopioModulo(k, d, L, R) {
    const r = R * 0.45,
        seg = k.style.seg(16),
        y0 = L * 0.18;
    strut(k, y0, r);
    k.hull();
    k.cyl(r, r, y0, L * 0.85, seg, { bands: 3 });
    k.dark();
    k.cyl(r * 0.85, r * 0.85, L * 0.85, L * 0.7, seg, { caps: false, outward: false });
    k.trim();
    k.cyl(r * 1.25, r * 1.05, L * 0.85, L, seg, { caps: false });
    k.cyl(r * 1.23, r * 1.03, L * 0.85, L, seg, { caps: false, outward: false });
    k.paint(k.style.panel, 0.2, 0.3);
    k.box([0, L * 0.45, r + 0.25], [r * 0.8, L * 0.2, 0.02]);
    k.light([r, y0 + 0.3, 0], GREEN, 0.07, 1);
}
function schiera(k, d, L, R) {
    const w = R * 0.8,
        y0 = L * 0.4;
    strut(k, y0, R * 0.4);
    k.steel();
    k.box([0, y0, 0], [w, 0.06, w * 0.6]);
    for (let i = 0; i < 2; i++)
        for (let j = 0; j < 2; j++) {
            k.push([(i - 0.5) * w, y0 + 0.5, (j - 0.5) * w * 0.7]);
            smallDish(k, R * 0.36, 0.1);
            k.pop();
        }
    k.light([w, y0 + 0.1, 0], RED, 0.07, 1.1);
}
function schermoSolare(k, d, L, R) {
    const y0 = L * 0.3;
    strut(k, y0, R * 0.4);
    for (let s = 0; s < 4; s++) {
        k.paint(s % 2 ? MIRROR : [0.75, 0.55, 0.3, 1], 0.7, 0.3);
        k.cyl(R * (1 - s * 0.06), R * (1 - s * 0.06), y0 + s * 0.14, y0 + s * 0.14 + 0.025, 6);
    }
    k.steel();
    k.cyl(R * 0.12, R * 0.12, y0 + 0.5, L * 0.9, 8);
    k.hull();
    k.cyl(R * 0.3, R * 0.3, L * 0.6, L * 0.92, k.style.seg(12));
    k.dark();
    k.cyl(R * 0.26, R * 0.26, L * 0.92, L * 0.8, 12, { caps: false, outward: false });
    k.light([R, y0, 0], WHITE, 0.07, 0.9);
}
function interferometro(k, d, L, R) {
    strut(k, 0.2, R * 0.35);
    k.steel();
    k.cyl(0.08, 0.08, 0.2, L * 0.9, 8);
    k.beam([-R * 1.2, L * 0.9, 0], [R * 1.2, L * 0.9, 0], 0.05);
    for (const x of [-R * 1.2, 0, R * 1.2]) {
        k.paint(MIRROR, 0.95, 0.1);
        k.cyl(R * 0.2, R * 0.2, L * 0.9, L * 0.9 + 0.05, 12);
        k.light([x, L * 0.9 + 0.1, 0], WHITE, 0.06, x ? 1.3 : 0);
        k.push([x, L * 0.9, 0]);
        k.paint(MIRROR, 0.95, 0.1);
        k.cyl(R * 0.22, R * 0.22, 0.05, 0.09, 12);
        k.pop();
    }
}
function cupolaOttica(k, d, L, R) {
    const seg = k.style.seg(20),
        r = R * 0.75,
        y0 = L * 0.2,
        y1 = L * 0.5;
    strut(k, y0, r);
    k.hull();
    k.cyl(r, r, y0, y1, seg, { bands: 1 });
    k.paint(MIRROR, 0.7, 0.25);
    k.sphere([0, y1, 0], r, seg, 8, 0, Math.PI / 2);
    k.dark();
    k.box([0, y1 + r * 0.55, r * 0.45], [r * 0.14, r * 0.5, r * 0.5]);
    k.light([0, y1 + r + 0.1, 0], RED, 0.08, 0.6);
}

// Agriculture
function serraModulo(k, d, L, R) {
    const r = R * 0.7,
        seg = k.style.seg(18),
        y0 = L * 0.15,
        y1 = L * 0.88;
    strut(k, y0, r);
    k.paint(LEAF, 0.05, 0.5, 0.55);
    k.cyl(r, r, y0, y1, seg, { caps: false });
    k.steel();
    for (let y = y0; y <= y1 + 0.01; y += (y1 - y0) / 4) {
        k.push([0, y, 0]);
        k.torus(r * 1.02, 0.05, seg, 4);
        k.pop();
    }
    around(6, a =>
        k.beam(
            [Math.cos(a) * r * 1.02, y0, Math.sin(a) * r * 1.02],
            [Math.cos(a) * r * 1.02, y1, Math.sin(a) * r * 1.02],
            0.03
        )
    );
    k.hull();
    cap(k, r, y1, seg);
    k.cyl(r, r, y0 - 0.05, y0 + 0.08, seg);
    k.light([0, y1 + r * 0.5, 0], WHITE, 0.08, 0.6);
}
function biocupola(k, d, L, R) {
    const seg = k.style.seg(22),
        r = Math.min(R * 0.95, L * 0.75),
        y0 = L * 0.12;
    strut(k, y0, r * 0.5);
    k.hull();
    k.cyl(r, r, y0 - 0.05, y0 + 0.15, seg);
    k.paint(LEAF, 0.05, 0.5, 0.6);
    k.sphere([0, y0 + 0.15, 0], r * 0.97, seg, 7, 0, Math.PI / 2);
    k.steel();
    for (let m = 0; m < 4; m++) {
        k.push([0, y0 + 0.15, 0], [0, (m / 4) * Math.PI, 0]);
        k.push([0, 0, 0], [Math.PI / 2, 0, 0]);
        k.torus(r, 0.04, seg, 4, Math.PI, Math.PI);
        k.pop();
        k.pop();
    }
    k.light([0, y0 + 0.15 + r + 0.05, 0], WHITE, 0.08, 0.6);
}
function vasche(k, d, L, R) {
    strut(k, L * 0.12, R * 0.5);
    k.steel();
    k.cyl(R * 0.8, R * 0.8, L * 0.12, L * 0.18, k.style.seg(14));
    around(
        6,
        (a, s) => {
            const h = L * (0.7 + 0.05 * (s % 3));
            k.push([Math.cos(a) * R * 0.55, 0, Math.sin(a) * R * 0.55]);
            k.paint(ALGAE, 0.05, 0.3, 1.1);
            k.cyl(R * 0.17, R * 0.17, L * 0.18, h, 10);
            k.steel();
            k.cyl(R * 0.19, R * 0.19, h, h + 0.08, 10);
            k.pop();
        },
        a0(d)
    );
    k.light([0, L * 0.2, R * 0.8], GREEN, 0.07, 0.8);
}
function petali(k, d, L, R) {
    strut(k, L * 0.3, R * 0.4);
    k.hull();
    k.cyl(R * 0.35, R * 0.2, L * 0.3, L * 0.42, k.style.seg(12));
    around(6, a => {
        k.push([0, L * 0.4, 0], [0, -a, 0]);
        k.push([R * 0.25, 0, 0], [0, 0, 0.85]);
        k.paint(MIRROR, 0.95, 0.12);
        k.extrude(
            [
                [0, -0.25],
                [L * 0.6, -R * 0.32],
                [L * 0.62, R * 0.32],
                [0, 0.25]
            ],
            -0.02,
            0.02
        );
        k.pop();
        k.pop();
    });
    k.paint(LEAF, 0.05, 0.5, 0.7);
    k.sphere([0, L * 0.45, 0], R * 0.3, 12, 8);
    k.light([0, L * 0.45 + R * 0.35, 0], WHITE, 0.08, 0.6);
}
function anelloVerde(k, d, L, R) {
    const y = L * 0.6,
        Rr = R * 0.8,
        seg = k.style.seg(32);
    strut(k, L * 0.95, R * 0.35);
    k.push([0, y, 0]);
    k.paint(LEAF, 0.05, 0.5, 0.6);
    k.torus(Rr, R * 0.22, seg, 10);
    k.steel();
    around(8, a => {
        k.push([Math.cos(a) * Rr, 0, Math.sin(a) * Rr], [0, -a, Math.PI / 2]);
        k.torus(R * 0.23, 0.03, 10, 4);
        k.pop();
    });
    around(3, a => k.beam([0, 0, 0], [Math.cos(a) * Rr, 0, Math.sin(a) * Rr], 0.04), a0(d));
    k.pop();
    tip(k, L, WHITE, 0.7);
}
function alveare(k, d, L, R) {
    strut(k, L * 0.15, R * 0.45);
    const r = R * 0.32,
        h = (L * 0.82) / 3;
    for (let s = 0; s < 3; s++)
        around(
            s === 1 ? 3 : 1,
            (a, q) => {
                const x = s === 1 ? Math.cos(a) * r * 1.7 : 0,
                    z = s === 1 ? Math.sin(a) * r * 1.7 : 0,
                    y = L * 0.15 + s * h;
                k.push([x, y, z]);
                k.paint(LEAF, 0.05, 0.5, 0.55);
                k.cyl(r, r, 0, h * 0.92, 6);
                k.steel();
                k.cyl(r * 1.04, r * 1.04, h * 0.92, h, 6);
                k.pop();
            },
            TAU / 6
        );
    k.light([0, L * 0.97, 0], WHITE, 0.08, 0.6);
}

// Storage
function serbatoi(k, d, L, R) {
    const n = 3,
        r = R * 0.42;
    strut(k, L * 0.85, R * 0.3);
    around(
        n,
        (a, s) => {
            const c = [Math.cos(a) * R * 0.55, L * (0.35 + 0.15 * (s % 2)), Math.sin(a) * R * 0.55];
            tank(k, c, r);
            k.steel();
            k.beam([0, c[1], 0], c, 0.05);
        },
        a0(d)
    );
    tank(k, [0, L * 0.85, 0], r * 0.7);
    k.light([0, L * 0.85 + r * 0.75, 0], AMBER, 0.08, 1);
}
function container(k, d, L, R) {
    const y0 = L * 0.14,
        w = R * 0.3;
    strut(k, y0, R * 0.5);
    k.steel();
    k.box([0, y0, 0], [R * 0.7, 0.05, R * 0.5]);
    let n = 0;
    for (let i = 0; i < 2; i++)
        for (let j = 0; j < 2; j++)
            for (let s = 0; s < 3; s++) {
                k.paint(BOXES[(i * 5 + j * 3 + s) % BOXES.length], 0.4, 0.6);
                k.box(
                    [(i - 0.5) * w * 2.1, y0 + 0.05 + w * 0.62 * (s * 2 + 1), (j - 0.5) * w * 1.4],
                    [w, w * 0.6, w * 0.66],
                    0,
                    0
                );
                n++;
            }
    k.light([R * 0.7, y0 + w * 4, 0], AMBER, 0.07, 1.2);
}
function silo(k, d, L, R) {
    const r = R * 0.62,
        seg = k.style.seg(16),
        y0 = L * 0.14,
        y1 = L * 0.78;
    strut(k, y0, r);
    k.paint([0.78, 0.76, 0.72, 1], 0.35, 0.5);
    k.cyl(r, r, y0, y1, seg, { bands: 4 });
    k.steel();
    k.cyl(r, r * 0.2, y1, L * 0.98, seg);
    k.trim();
    k.cyl(r * 1.02, r * 1.02, y0 + 0.05, y0 + 0.2, seg, { caps: false });
    k.light([0, L, 0], RED, 0.08, 0.9);
}
function rastrelliera(k, d, L, R) {
    const w = R * 0.7,
        y0 = L * 0.12,
        n = 3;
    strut(k, y0, R * 0.5);
    k.steel();
    for (const sx of [1, -1])
        for (const sz of [1, -1]) k.beam([sx * w, y0, sz * w * 0.5], [sx * w, L, sz * w * 0.5], 0.045);
    for (let s = 0; s < n; s++) {
        const y = y0 + ((L - y0) * (s + 0.5)) / n;
        k.steel();
        k.box([0, y - ((L - y0) / n) * 0.45, 0], [w, 0.03, w * 0.5]);
        k.paint(BOXES[(s * 2 + 1) % BOXES.length], 0.4, 0.6);
        k.box([-w * 0.45, y - 0.02, 0], [w * 0.42, ((L - y0) / n) * 0.35, w * 0.42]);
        k.paint(BOXES[(s * 3 + 2) % BOXES.length], 0.4, 0.6);
        k.box([w * 0.45, y - 0.05, 0], [w * 0.4, ((L - y0) / n) * 0.3, w * 0.4]);
    }
    k.light([w, L, 0], AMBER, 0.07, 1.1);
}
function capsule(k, d, L, R) {
    strut(k, L * 0.12, R * 0.45);
    k.steel();
    k.box([0, L * 0.14, 0], [R * 0.75, 0.05, R * 0.3]);
    for (const x of [-1, 0, 1]) {
        k.push([x * R * 0.5, 0, 0]);
        capsuleTank(k, R * 0.24, L * 0.14 + R * 0.24, L * 0.9 - R * 0.24);
        k.pop();
    }
    k.light([0, L * 0.95, 0], AMBER, 0.07, 1);
}
function criogenico(k, d, L, R) {
    const r = R * 0.55,
        c = L * 0.55;
    strut(k, c - r, r * 0.6);
    k.paint(ICE, 0.2, 0.35);
    k.sphere([0, c, 0], r, k.style.seg(18), Math.max(6, Math.round(k.style.seg(18) / 2)));
    around(
        4,
        a => {
            k.push([Math.cos(a) * r * 1.4, c, Math.sin(a) * r * 1.4], [0, -a, 0]);
            radiator(k, 0.06, r * 1.4, 2, 0);
            k.pop();
            k.steel();
            k.beam([Math.cos(a) * r, c, Math.sin(a) * r], [Math.cos(a) * r * 1.4, c, Math.sin(a) * r * 1.4], 0.04);
        },
        TAU / 8
    );
    k.accent(0.8);
    k.cyl(r * 1.01, r * 1.01, c - 0.05, c + 0.05, k.style.seg(18), { caps: false });
    k.light([0, c + r + 0.1, 0], [0.6, 0.85, 1, 1], 0.09, 0.5);
}

// Communications
function antenna(k, d, L, R) {
    strut(k, 0.2, R * 0.35);
    k.push([0, 0.2, 0]);
    mast(k, L * 0.95, 3, 1);
    k.pop();
}
function pannelloFase(k, d, L, R) {
    const y = L * 0.55;
    strut(k, y, R * 0.4);
    k.dark();
    k.cyl(R * 0.95, R * 0.95, y, y + 0.08, 6);
    k.paint(k.style.panel, 0.3, 0.3);
    k.cyl(R * 0.88, R * 0.88, y + 0.08, y + 0.1, 6);
    if (!k.low)
        for (let i = -2; i <= 2; i++)
            for (let j = -2; j <= 2; j++)
                if (Math.abs(i) + Math.abs(j) < 4) {
                    k.glow(k.style.accent, 1.2);
                    k.box([i * R * 0.26, y + 0.11, j * R * 0.26], [0.04, 0.01, 0.04]);
                }
    k.light([R * 0.9, y + 0.12, 0], RED, 0.07, 1.2);
}
function ripetitore(k, d, L, R) {
    strut(k, L * 0.5, R * 0.35);
    k.dark();
    k.box([0, L * 0.52, 0], [R * 0.2, 0.12, R * 0.2]);
    k.push([0, L * 0.6, 0], [0, d.range(0, TAU), 0.5]);
    smallDish(k, R * 0.7, 0.2);
    k.pop();
    k.light([0, L * 0.5, R * 0.25], GREEN, 0.07, 0.9);
}
function guglia(k, d, L, R) {
    const seg = k.style.seg(10);
    strut(k, 0.25, R * 0.5);
    k.hull();
    k.cyl(R * 0.3, 0.04, 0.25, L, seg);
    for (let s = 1; s <= 6; s++)
        k.light(
            [0, 0.25 + ((L - 0.25) * s) / 6.5, R * 0.3 * (1 - s / 6.5) + 0.03],
            s % 2 ? WHITE : RED,
            0.07,
            -s * 0.15
        );
}
function terminaleLaser(k, d, L, R) {
    const y = L * 0.5;
    strut(k, y, R * 0.4);
    k.dark();
    k.cyl(R * 0.35, R * 0.35, y, y + 0.35, k.style.seg(12));
    k.push([0, y + 0.55, 0], [0, 0, 0.6]);
    k.steel();
    k.box([0, 0, 0], [R * 0.25, R * 0.22, R * 0.25]);
    k.hull();
    k.cyl(R * 0.1, R * 0.1, R * 0.2, R * 0.9, 10);
    k.glow(k.style.accent, 3);
    k.cyl(R * 0.08, R * 0.08, R * 0.9, R * 0.92, 10);
    k.pop();
    k.light([0, y + 0.4, R * 0.36], GREEN, 0.07, 1);
}
function ventaglioAntenne(k, d, L, R) {
    strut(k, 0.25, R * 0.4);
    k.dark();
    k.box([0, 0.35, 0], [R * 0.3, 0.1, 0.15]);
    for (let s = -2; s <= 2; s++) {
        const a = s * 0.32,
            h = L * (0.95 - Math.abs(s) * 0.08);
        k.steel();
        k.beam([0, 0.4, 0], [Math.sin(a) * h, 0.4 + Math.cos(a) * h, 0], 0.03);
        k.light([Math.sin(a) * h, 0.4 + Math.cos(a) * h, 0], s ? WHITE : RED, 0.06, 1 + Math.abs(s) * 0.2);
    }
}
/** Seeded angular offset of a module, so neighbouring modules do not line up. */
function a0(d) {
    return d.range(0, TAU);
}

/** All modules by key, with the role they belong to; the keys are Italian and appear in the recipes. */
export const MODULES = {
    'modulo abitato': { role: 'abitazione', build: abitativo },
    'cupola abitata': { role: 'abitazione', build: cupola },
    baccelli: { role: 'abitazione', build: baccelli },
    'anello abitato': { role: 'abitazione', build: anelloAbitato },
    terrazze: { role: 'abitazione', build: blocco },
    parco: { role: 'abitazione', build: parco },
    scalo: { role: 'cantiere', build: scalo },
    gru: { role: 'cantiere', build: gru },
    bacino: { role: 'cantiere', build: bacino },
    hangar: { role: 'cantiere', build: hangarModulo },
    'rampa di varo': { role: 'cantiere', build: rampa },
    officina: { role: 'cantiere', build: officina },
    forno: { role: 'fonderia', build: forno },
    tramoggia: { role: 'fonderia', build: tramoggia },
    frantoio: { role: 'fonderia', build: frantoio },
    camino: { role: 'fonderia', build: camino },
    'radiatori caldi': { role: 'fonderia', build: radiatoriCaldi },
    colata: { role: 'fonderia', build: colata },
    colonna: { role: 'chimica', build: colonna },
    sfere: { role: 'chimica', build: sfere },
    torcia: { role: 'chimica', build: torcia },
    reattore: { role: 'chimica', build: reattoreChimico },
    'fascio di tubi': { role: 'chimica', build: fascio },
    scambiatore: { role: 'chimica', build: scambiatore },
    pannelli: { role: 'energia', build: pannelli },
    'toro di fusione': { role: 'energia', build: toroFusione },
    radiatori: { role: 'energia', build: radiatori },
    'traliccio elettrico': { role: 'energia', build: trallicioElettrico },
    accumulatori: { role: 'energia', build: accumulatori },
    specchio: { role: 'energia', build: specchio },
    laboratorio: { role: 'ricerca', build: laboratorio },
    bobine: { role: 'ricerca', build: bobine },
    acceleratore: { role: 'ricerca', build: acceleratore },
    'braccio sensore': { role: 'ricerca', build: braccio },
    'camera a vuoto': { role: 'ricerca', build: cameraVuoto },
    campionatore: { role: 'ricerca', build: campionatore },
    parabola: { role: 'osservazione', build: parabola },
    telescopio: { role: 'osservazione', build: telescopioModulo },
    schiera: { role: 'osservazione', build: schiera },
    'schermo solare': { role: 'osservazione', build: schermoSolare },
    interferometro: { role: 'osservazione', build: interferometro },
    'cupola ottica': { role: 'osservazione', build: cupolaOttica },
    serra: { role: 'agricoltura', build: serraModulo },
    biocupola: { role: 'agricoltura', build: biocupola },
    'vasche di alghe': { role: 'agricoltura', build: vasche },
    petali: { role: 'agricoltura', build: petali },
    'anello verde': { role: 'agricoltura', build: anelloVerde },
    alveare: { role: 'agricoltura', build: alveare },
    serbatoi: { role: 'deposito', build: serbatoi },
    container: { role: 'deposito', build: container },
    silo: { role: 'deposito', build: silo },
    rastrelliera: { role: 'deposito', build: rastrelliera },
    capsule: { role: 'deposito', build: capsule },
    criogenico: { role: 'deposito', build: criogenico },
    antenna: { role: 'comunicazioni', build: antenna },
    'pannello a fase': { role: 'comunicazioni', build: pannelloFase },
    ripetitore: { role: 'comunicazioni', build: ripetitore },
    guglia: { role: 'comunicazioni', build: guglia },
    'terminale laser': { role: 'comunicazioni', build: terminaleLaser },
    'ventaglio di antenne': { role: 'comunicazioni', build: ventaglioAntenne }
};
/** Draw module `key` on socket { p, n, L, R, twist } of kit k: the frame turns +y onto the socket normal. */
export function mount(k, d, key, s) {
    const [x, y, z] = s.n;
    k.push(s.p, [0, Math.atan2(-z, x), -Math.acos(Math.max(-1, Math.min(1, y)))]);
    k.push([0, 0, 0], [0, s.twist || 0, 0]);
    MODULES[key].build(k, d, s.L, s.R);
    k.pop();
    k.pop();
}
export { polyhedron };
