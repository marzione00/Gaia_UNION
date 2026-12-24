/** Greenhouse, laboratory, store and polyhedral station. */
import { add, assemble, GREEN, hash, Kit, RED, scale, TAU, WHITE } from '../kit.js';
import {
    capsuleTank,
    coil,
    hangar,
    hazardBand,
    mast,
    polyFrame,
    polyhedron,
    radiator,
    shade,
    solarWing,
    solid,
    SOLID_NAMES,
    tank,
    torusKnot,
    tube
} from '../parts.js';
import { AMBER_LIGHT, around, dockPort, FLARE, FOIL, FROST, hub, SILVER, wings } from './parts.js';

/** Orbital greenhouse: rotating farm drums on a spine, a cluster of glass domes, or a glass torus. */
export function serra(d, st) {
    const k = new Kit(st),
        spin = new Kit(st),
        layout = d.cycle('schema', ['tamburi', 'cupole', 'toro']),
        kits = [[k]],
        green = st.smooth ? shade(st.glass, 0.62) : [0.09, 0.24, 0.13, 1];
    const glass = (g = 0.35) => k.paint(green, 0.1, 0.15, g);
    if (layout === 'tamburi') {
        const n = d.count('tamburi', 1, 3),
            R = d.range(2, 2.8),
            H = d.range(1.6, 2.6),
            strips = d.choose('vetrate', [4, 6, 8]),
            mirrors = d.flag('specchi', 0.6),
            gap = H * 2 + 1.6,
            len = (n * gap) / 2 + 2;
        k.push([0, 0, 0], [Math.PI / 2, 0, 0]);
        k.steel();
        k.cyl(0.45, 0.45, -len, len, 12, { bands: Math.round(len) });
        k.dark();
        k.cyl(0.9, 0.5, len, len + 1.1, 16);
        k.glow(FLARE, 1.6);
        k.cyl(0.4, 0.4, len + 1.1, len + 1.2, 16);
        k.steel();
        k.cyl(0.6, 0.6, -len - 0.9, -len, 16);
        k.light([0, -len - 1.05, 0], WHITE, 0.16, 1);
        k.pop();
        for (let i = 0; i < n; i++) {
            const z = (i - (n - 1) / 2) * gap;
            spin.push([0, 0, z], [Math.PI / 2, 0, 0]);
            for (let s = 0; s < strips * 2; s++) {
                const a0 = (s / (strips * 2)) * TAU,
                    a1 = ((s + 1) / (strips * 2)) * TAU,
                    isGlass = s % 2 === 1;
                if (isGlass) spin.paint(green, 0.1, 0.15, 0.4);
                else spin.hull();
                for (let j = 0; j < 4; j++) {
                    const b0 = a0 + ((a1 - a0) * j) / 4,
                        b1 = a0 + ((a1 - a0) * (j + 1)) / 4;
                    spin.quad(
                        [Math.cos(b0) * R, -H, Math.sin(b0) * R],
                        [Math.cos(b0) * R, H, Math.sin(b0) * R],
                        [Math.cos(b1) * R, H, Math.sin(b1) * R],
                        [Math.cos(b1) * R, -H, Math.sin(b1) * R]
                    );
                }
                spin.dark();
                spin.push([0, 0, 0], [0, -(isGlass ? (a0 + a1) / 2 : a0), 0]);
                spin.box([R + 0.03, 0, 0], [0.05, H + 0.02, 0.07]);
                spin.pop();
            }
            for (let y = -H + H / 2; y < H; y += H / 2) {
                spin.push([0, y, 0]);
                spin.steel();
                spin.torus(R + 0.02, 0.04, 48, 4);
                spin.pop();
            }
            spin.hull();
            spin.cyl(R, 0.9, H, H + 0.7, 36);
            spin.cyl(0.9, R, -H - 0.7, -H, 36);
            spin.accent(0.45);
            spin.cyl(R * 1.01, R * 1.01, H - 0.15, H, 36, { caps: false });
            spin.cyl(R * 1.01, R * 1.01, -H, -H + 0.15, 36, { caps: false });
            if (mirrors)
                for (let s = 0; s < strips; s++) {
                    const a = ((s * 2 + 1.5) / (strips * 2)) * TAU,
                        up = i % 2 ? -1 : 1;
                    spin.push([Math.cos(a) * (R + 0.1), up * H, Math.sin(a) * (R + 0.1)], [0, -a, 0]);
                    spin.push([0, 0, 0], [0, 0, up * -0.55]);
                    spin.paint([0.62, 0.74, 0.9, 1], 0.9, 0.12, 0.12);
                    spin.box([0, up * H * 0.9, 0], [0.03, H * 0.9, (R * TAU) / strips / 4]);
                    spin.steel();
                    spin.box([0, up * H * 0.9, 0], [0.06, H * 0.92, 0.05]);
                    spin.pop();
                    spin.pop();
                }
            spin.pop();
        }
        kits.push([spin, [0, 0, 0.1]]);
        for (const side of [1, -1]) {
            k.steel();
            k.beam([side * 0.45, 0, len - 0.6], [side * 3.2, 0, len - 0.6], 0.07);
            k.push([side * (3.2 + 2.6), 0, len - 0.6]);
            solarWing(k, 5.2, 2.2, [7, 3]);
            k.pop();
        }
    } else if (layout === 'cupole') {
        const n = d.count('cupole', 3, 7),
            base = d.choose('telaio', n > 6 ? ['cubo', 'icosaedro'] : ['ottaedro', 'cubo', 'icosaedro']),
            V = solid(base).V,
            Rd = d.range(1.15, 1.6),
            D = Rd + d.range(2.2, 2.8);
        hub(k, d, 1.3, 1.0);
        const dirs = V.slice()
            .sort((a, b) => hash(a[0] * 3 + a[1] * 7 + a[2] * 11) - hash(b[0] * 3 + b[1] * 7 + b[2] * 11))
            .slice(0, n);
        for (const v of dirs) {
            const c = scale(v, D);
            k.steel();
            k.beam(scale(v, 1.2), scale(v, D - Rd * 0.9), 0.1);
            glass(0.5);
            k.sphere(c, Rd, st.seg(20), 14);
            k.steel();
            for (let m = 0; m < 4; m++) {
                k.push(c, [Math.PI / 2, (m * Math.PI) / 4, 0]);
                k.torus(Rd * 1.01, 0.035, 32, 4);
                k.pop();
            }
            k.hull();
            k.push(c);
            for (const y of [-0.5, 0, 0.5]) {
                const rr = Math.sqrt(1 - y * y) * Rd * 1.01;
                k.cyl(rr, rr, y * Rd - 0.05, y * Rd + 0.05, st.seg(20), { caps: false });
            }
            k.pop();
            k.light(add(c, scale(v, Rd + 0.1)), WHITE, 0.08, 1 + v[0]);
        }
        k.push([0, -1.0, 0], [Math.PI, 0, 0]);
        mast(k, 2.2, 2, 1);
        k.pop();
    } else {
        const R = d.range(4.6, 5.8),
            r = d.range(1.0, 1.3),
            spokes = d.choose('raggi', [3, 4, 6]),
            mirrors = d.flag('specchi', 0.6),
            inner = d.flag('anello interno', 0.5),
            panels = d.flag('pannelli', 0.5),
            sides = 14,
            seg = st.seg(64);
        spin.hull();
        spin.torus(R, r, seg, sides, TAU, 0, Math.PI, TAU);
        spin.paint(green, 0.1, 0.15, 0.4);
        spin.torus(R, r, seg, sides, TAU, 0, 0, Math.PI);
        for (let s = 0; s < seg; s += 2) {
            spin.push([0, 0, 0], [0, (-s / seg) * TAU, 0]);
            spin.steel();
            spin.torus(R, r * 1.02, 2, 8, 0.02, 0, 0, Math.PI);
            spin.pop();
        }
        around(spokes, a => {
            spin.push([0, 0, 0], [0, a, 0]);
            spin.steel();
            spin.push([0, 0, 0], [0, 0, -Math.PI / 2]);
            spin.cyl(0.25, 0.25, 1.4, R - r * 0.9, 10, { caps: false });
            spin.pop();
            spin.pop();
        });
        if (inner) {
            spin.paint(green, 0.1, 0.15, 0.4);
            spin.torus(R * 0.55, r * 0.45, seg, 10);
            around(spokes, a => {
                spin.push([0, 0, 0], [0, a + Math.PI / spokes, 0]);
                spin.steel();
                spin.push([0, 0, 0], [0, 0, -Math.PI / 2]);
                spin.cyl(0.15, 0.15, 1.4, R * 0.55 - r * 0.4, 8, { caps: false });
                spin.pop();
                spin.pop();
            });
        }
        kits.push([spin, [0, 0.1, 0]]);
        hub(k, d, 1.4, 1.3);
        k.push([0, 1.3, 0]);
        mast(k, 2.6, 2, 1);
        k.pop();
        if (mirrors)
            for (const side of [1, -1]) {
                k.push([0, -2.6 * side, 0]);
                k.paint([0.62, 0.74, 0.9, 1], 0.9, 0.12, 0.15);
                k.cyl(R * 0.7, R * 0.7, -0.03, 0.03, st.seg(40));
                k.pop();
                k.steel();
                k.beam([0, -1.3 * side, 0], [0, -2.6 * side, 0], 0.1);
            }
        if (panels) {
            k.push([0, mirrors ? -3.4 : -1.6, 0]);
            k.steel();
            k.beam([0, mirrors ? 0.8 : 0, 0], [0, 0, 0], 0.1);
            wings(k, 'solari', 4, 2, 0.3);
            k.pop();
        }
    }
    return assemble(kits);
}

/** Field laboratory: two of four instruments (accelerator ring, coil stack, long antennas, plasma sphere in
 * a cage) around a hub. */
export function laboratorio(d, st) {
    const k = new Kit(st),
        spin = new Kit(st),
        kits = [[k]],
        list = ['acceleratore', 'bobine', 'antenne', 'plasma'],
        main = d.cycle('apparato', list),
        second = d.choose(
            'secondo apparato',
            list.filter(x => x !== main)
        );
    hub(k, d, 1.3, 1.0);
    const build = (what, y, big) => {
        if (y) {
            k.steel();
            k.cyl(0.25, 0.25, Math.min(0, y), Math.max(0, y), 10);
        }
        if (what === 'acceleratore') {
            const R = big ? d.range(5, 6.4) : d.range(3, 3.8),
                mags = d.count('magneti', 12, 24);
            k.push([0, y, 0]);
            k.steel();
            k.torus(R, 0.3, st.seg(64), 8);
            around(mags, (a, s) => {
                k.push([0, 0, 0], [0, -a, 0]);
                k.paint(s % 2 ? st.accent : st.trim, 0.4, 0.4, s % 2 ? 0.6 : 0);
                k.box([R, 0, 0], [0.45, 0.45, 0.3], 0.3);
                k.pop();
            });
            around(
                3,
                a => {
                    k.push([0, 0, 0], [0, a, 0]);
                    k.steel();
                    k.beam([1.3, 0, 0], [R - 0.4, 0, 0], 0.07);
                    k.pop();
                },
                0.3
            );
            k.push([R, 0, 0], [Math.PI / 2, 0, 0]);
            k.hull();
            k.cyl(1.0, 1.0, -0.9, 0.9, st.seg(20), { bands: 3 });
            k.accent(0.8);
            for (const yy of [-0.6, 0, 0.6]) k.cyl(1.04, 1.04, yy - 0.05, yy + 0.05, st.seg(20), { caps: false });
            k.pop();
            k.light([-R, 0.5, 0], WHITE, 0.1, 1);
            k.pop();
        } else if (what === 'bobine') {
            const n = d.count('bobine', 3, 7),
                Rc = big ? d.range(2.2, 2.8) : d.range(1.4, 1.8),
                L = big ? 7 : 4.4;
            k.push([0, y, 0]);
            k.steel();
            k.cyl(0.35, 0.35, -L / 2, L / 2, 12, { bands: 4 });
            for (let i = 0; i < n; i++) {
                const yy = -L / 2 + (L * (i + 0.5)) / n;
                k.push([0, yy, 0]);
                k.trim();
                k.torus(Rc, 0.28, st.seg(40), 8);
                k.accent(i % 2 ? 0.4 : 1.4);
                k.torus(Rc, 0.31, st.seg(40), 3);
                k.steel();
                around(4, a =>
                    k.beam(
                        [Math.cos(a) * 0.35, 0, Math.sin(a) * 0.35],
                        [Math.cos(a) * (Rc - 0.25), 0, Math.sin(a) * (Rc - 0.25)],
                        0.05
                    )
                );
                k.pop();
            }
            k.light([0, L / 2 + 0.3, 0], WHITE, 0.1, 1.2);
            k.pop();
        } else if (what === 'antenne') {
            const n = d.count('antenne', 2, 4),
                len = big ? d.range(7, 9) : d.range(4, 5.5);
            k.push([0, y, 0]);
            around(
                n,
                (a, s) => {
                    const tip = [Math.cos(a) * len, 0, Math.sin(a) * len];
                    k.steel();
                    k.beam([Math.cos(a) * 1.2, 0, Math.sin(a) * 1.2], tip, 0.06);
                    for (let b = 1; b <= 5; b++) {
                        const p = scale(tip, b / 6 + 0.1),
                            t = [-Math.sin(a), 0, Math.cos(a)],
                            w = 0.9 - b * 0.1;
                        k.beam(add(p, scale(t, -w)), add(p, scale(t, w)), 0.035);
                    }
                    k.light(tip, s % 2 ? RED : GREEN, 0.09, 0.9 + s * 0.2);
                },
                0.2
            );
            k.pop();
        } else {
            const r = big ? d.range(1.5, 2) : d.range(1, 1.3),
                cage = d.choose('gabbia', ['icosaedro', 'dodecaedro', 'cubottaedro', 'ottaedro']);
            k.push([0, y, 0]);
            k.paint(st.accent, 0, 0.4, 2.6);
            k.sphere([0, 0, 0], r, 24, 16);
            k.steel();
            polyFrame(k, cage, [0, 0, 0], r * 1.6, 0.07);
            k.lights.push({ p: [0, y, 0], color: st.accent, size: r * 2.4, blink: 0, flame: 1 });
            k.pop();
        }
    };
    build(main, main === 'antenne' ? 0 : main === 'acceleratore' ? 0 : 3.4, true);
    build(second, -3.4, false);
    if (main !== 'acceleratore' && second !== 'acceleratore') {
        k.push([0, -1.0, 0]);
        wings(k, st.coils ? 'radiatori' : 'solari', 4, 1.8, 1.3);
        k.pop();
    }
    k.push([1.3, 0.4, 0]);
    dockPort(k, 3);
    k.pop();
    return assemble(kits);
}

/** Cryogenic depot: tanks in a cluster, a bundle, a stack or a ring, sunshields towards the star, radiators. */
export function deposito(d, st) {
    const k = new Kit(st),
        layout = d.cycle('serbatoi', ['grappolo', 'fascio', 'pila', 'anello']),
        shields = d.count('schermi', 1, 3),
        film = d.choose('pellicola', ['oro', 'argento']),
        form = d.choose('schermo', ['disco', 'esagono', 'quadrato']);
    let top = 0,
        spread = 4.2;
    if (layout === 'grappolo') {
        const n = d.count('sfere', 4, 8),
            base = n <= 4 ? 'tetraedro' : n <= 6 ? 'ottaedro' : 'cubo',
            V = solid(base).V.slice(0, n),
            r = d.range(1.3, 1.7),
            D = r + 1.6;
        k.steel();
        polyFrame(k, base, [0, 0, 0], D * 0.55, 0.08, false);
        for (const v of V) {
            const c = scale(v, D);
            k.steel();
            k.beam([0, 0, 0], c, 0.1);
            tank(k, c, r, FROST, 0.2);
            k.light(add(c, scale(v, r + 0.1)), WHITE, 0.07, 1 + v[1]);
        }
        top = D + r;
        spread = D + r;
    } else if (layout === 'fascio') {
        const n = d.count('cilindri', 3, 7),
            L = d.range(5.5, 7.5),
            r = d.range(0.7, 0.95),
            ring = (r * 1.25) / Math.sin(Math.PI / n);
        k.steel();
        k.cyl(0.4, 0.4, -L / 2 - 0.5, L / 2 + 0.5, 12, { bands: 4 });
        around(
            n,
            a => {
                k.push([Math.cos(a) * ring, 0, Math.sin(a) * ring]);
                capsuleTank(k, r, -L / 2 + r, L / 2 - r, FROST);
                k.pop();
            },
            0.2
        );
        for (const y of [-L / 3, L / 3]) {
            k.push([0, y, 0]);
            k.steel();
            k.torus(ring, 0.1, 32, 6);
            k.pop();
        }
        top = L / 2 + 0.5;
        spread = ring + r + 1;
    } else if (layout === 'pila') {
        const n = d.count('sfere', 3, 5),
            sizes = Array.from({ length: n }, () => d.range(1.1, 1.6));
        let y = -sizes.reduce((s, r) => s + r, 0) - (n - 1) * 0.25;
        k.steel();
        k.cyl(0.3, 0.3, y, -y, 10);
        for (const r of sizes) {
            y += r;
            tank(k, [0, y, 0], r, FROST, 0.2);
            for (const a of [0, Math.PI / 2]) {
                k.push([0, y, 0], [Math.PI / 2, a, 0]);
                k.steel();
                k.torus(r * 1.01, 0.05, 32, 4);
                k.pop();
            }
            y += r + 0.5;
        }
        top = y;
        spread = 3.4;
    } else {
        const n = d.count('serbatoi', 6, 10),
            Rr = d.range(3.2, 4.2),
            r = Math.min(0.8, Rr * Math.sin(Math.PI / n) * 0.8),
            len = 2 * Rr * Math.sin(Math.PI / n) - 0.3;
        hub(k, d, 1.2, 0.9);
        around(
            n,
            a => {
                k.push([Math.cos(a) * Rr, 0, Math.sin(a) * Rr], [0, -a, 0]);
                k.push([0, 0, 0], [Math.PI / 2, 0, 0]);
                capsuleTank(k, r, -len / 2 + r, len / 2 - r, FROST);
                k.pop();
                k.pop();
                k.steel();
                k.beam(
                    [Math.cos(a) * 1.2, 0, Math.sin(a) * 1.2],
                    [Math.cos(a) * (Rr - r), 0, Math.sin(a) * (Rr - r)],
                    0.07
                );
            },
            Math.PI / n
        );
        top = 1.6;
        spread = Rr + r + 0.4;
    }
    const color = film === 'oro' ? FOIL : SILVER,
        sides = form === 'disco' ? st.seg(36) : form === 'esagono' ? 6 : 4;
    for (let s = 0; s < shields; s++) {
        const R = (spread * (1.05 + s * 0.1)) / (sides === 4 ? 1.2 : 1),
            y = top + 0.9 + s * 0.35;
        k.paint(s % 2 ? SILVER : color, 0.8, 0.3);
        k.cyl(R, R, y - 0.02, y + 0.02, sides, { start: sides === 4 ? Math.PI / 4 : 0 });
    }
    k.steel();
    k.cyl(0.25, 0.25, top, top + 0.9 + shields * 0.35, 8);
    const bottom = layout === 'anello' ? -1.6 : -top - 0.4;
    k.push([0, bottom, 0]);
    k.hull();
    k.box([0, 0, 0], [1.0, 0.5, 1.0], 0.4, 4);
    k.windows([-0.7, 0.1, 1.01], 5, 0.3);
    k.push([1.0, 0, 0]);
    dockPort(k, 3);
    k.pop();
    k.push([0, -0.5, 0], [Math.PI, 0, 0]);
    mast(k, 1.5, 2, 1);
    k.pop();
    k.push([0, 0, 0], [0, Math.PI / 4, 0]);
    for (const side of [1, -1]) {
        k.steel();
        k.beam([0, 0, side * 1.0], [0, 0, side * 1.6], 0.06);
        k.push([0, 0, side * 2.8], [0, Math.PI / 2, 0]);
        radiator(k, 2.4, 1.6, 4, 0);
        k.pop();
    }
    k.pop();
    k.pop();
    if (st.pipes) hazardBand(k, 0.45, top * 0.2, top * 0.3, 16);
    if (st.coils) coil(k, 0.7, -0.3, 0.3, 2, 0.05);
    return assemble([[k]]);
}

/** Polyhedral station: a solid core with lit faces, an optional frame of another solid, a torus knot around
 * it, satellite solids at the vertices of a tetrahedron, octahedron or cube. */
export function poliedrica(d, st) {
    const k = new Kit(st),
        spin = new Kit(st),
        kits = [[k]],
        core = d.cycle('solido', SOLID_NAMES),
        r = d.range(2.2, 2.9);
    const cage = d.choose('gabbia', ['nessuna', 'cubo', 'ottaedro', 'icosaedro', 'dodecaedro', 'cubottaedro']),
        knot = d.choose('nodo', ['nessuno', '2,3', '2,5', '3,4', '3,5', '2,7', '3,2']),
        sats = d.choose('satelliti', [0, 4, 6, 8]);
    const tints = [st.hull, shade(st.hull, 0.78), shade(st.hull, 0.9)];
    polyhedron(k, core, [0, 0, 0], r, tints, 0.1);
    const { V, faces } = solid(core);
    faces.forEach((f, i) => {
        if (i % 3) return;
        const c = scale(
                f.reduce((s, j) => add(s, V[j]), [0, 0, 0]),
                1 / f.length
            ),
            cl = Math.hypot(...c),
            n = scale(c, 1 / cl),
            t0 = V[f[0]],
            t = [t0[0] - c[0], t0[1] - c[1], t0[2] - c[2]],
            tl = Math.hypot(...t);
        k.pane(
            scale(n, r * cl + 0.115),
            n,
            t.map(v => v / tl),
            r * tl * 0.5,
            r * tl * 0.16
        );
    });
    if (cage !== 'nessuna') {
        k.trim();
        polyFrame(k, cage, [0, 0, 0], r * 1.55, 0.07);
    }
    if (knot !== 'nessuno') {
        const [p, q] = knot.split(',').map(Number),
            pts = torusKnot(p, q, r * d.range(2.15, 2.35), r * 0.42, 200);
        spin.paint(shade(st.accent, 0.75), 0.5, 0.4, 0.12);
        tube(spin, pts, 0.2, 8, true);
        pts.forEach((pt, i) => {
            if (i % 40 === 0) spin.light(pt, WHITE, 0.08, 1 + i / 100);
        });
        kits.push([spin, [0, 0.08, 0]]);
    }
    if (sats) {
        const e = Math.atan(1 / Math.SQRT2),
            W =
                sats === 6
                    ? Array.from({ length: 6 }, (_, i) => {
                          const a = (i * Math.PI) / 3,
                              z = i % 2 ? -1 : 1;
                          return [Math.cos(a) * Math.cos(e), z * Math.sin(e), Math.sin(a) * Math.cos(e)];
                      })
                    : solid(sats === 4 ? 'tetraedro' : 'cubo').V;
        const small = d.choose('satellite', ['tetraedro', 'cubo', 'ottaedro', 'icosaedro']),
            D = r * 3.1;
        for (const v of W) {
            const c = scale(v, D);
            k.steel();
            k.beam(scale(v, r * 0.85), scale(v, D - 0.5), 0.07);
            k.hull();
            polyhedron(k, small, c, 0.65, [st.hull, shade(st.hull, 0.8)]);
            k.light(scale(v, D + 0.75), v[1] >= 0 ? WHITE : AMBER_LIGHT, 0.08, 1.2 + v[0]);
        }
    }
    const docks = d.count('attracchi', 1, 2);
    for (let s = 0; s < docks; s++) {
        k.push([0, 0, 0], [0, 0, s ? Math.PI / 2 : -Math.PI / 2]);
        k.steel();
        k.beam([r * 0.8, 0, 0], [r * 1.9, 0, 0], 0.12);
        k.push([r * 1.9 + 0.9, 0, 0]);
        hangar(k, 0.6, 1.4, 3, 6);
        k.pop();
        k.pop();
    }
    if (docks === 1) {
        k.push([0, r * 0.95, 0]);
        mast(k, 1.6, 2, 1);
        k.pop();
    }
    if (st.coils) coil(k, r * 1.05, -r * 0.2, r * 0.2, 2, 0.06);
    if (st.pipes) hazardBand(k, r * 0.7, -r * 1.02, -r * 0.9, 16);
    return assemble(kits);
}
