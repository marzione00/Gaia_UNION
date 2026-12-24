/** Radio telescope and optical telescope. */
import { assemble, GREEN, Kit, RED, TAU, WHITE } from '../kit.js';
import { coil, mast, ornament, smallDish, solarWing, tank } from '../parts.js';
import { around, dockPort, hub, SILVER, wings } from './parts.js';

/** Radio telescope: one large dish, an array of dishes on a truss, a crown of dishes, or twin dishes. */
export function radiotelescopio(d, st) {
    const k = new Kit(st),
        turn = new Kit(st),
        layout = d.cycle('schema', ['singola', 'schiera', 'corona', 'gemelle']),
        kits = [[k]];
    hub(k, d, 1.6, 1.0);
    const white = [0.88, 0.9, 0.92, 1];
    if (layout === 'singola') {
        const R = d.range(4.2, 5.6),
            tilt = d.range(0.4, 0.8);
        k.steel();
        k.cyl(0.45, 0.55, 1.0, 2.4, 16);
        turn.push([0, 3.4, 0]);
        turn.steel();
        turn.box([0, -0.6, 0], [1.9, 0.25, 0.5], 0.3);
        turn.box([1.8, 0.4, 0], [0.18, 1.0, 0.35]);
        turn.box([-1.8, 0.4, 0], [0.18, 1.0, 0.35]);
        turn.push([0, 1.1, 0], [-tilt, 0, 0]);
        turn.paint(white, 0.25, 0.35);
        turn.dish(R, R * 0.29, 48, 12);
        turn.steel();
        turn.cyl(0.5, 0.5, -0.4, 0.15, 16);
        around(d.count('sostegni', 3, 4), a =>
            turn.beam([Math.cos(a) * R * 0.88, R * 0.23, Math.sin(a) * R * 0.88], [0, R * 0.8, 0], 0.07)
        );
        turn.dark();
        turn.box([0, R * 0.84, 0], [0.45, 0.35, 0.45], 0.3);
        turn.accent(1.5);
        turn.box([0, R * 0.77, 0], [0.25, 0.04, 0.25]);
        turn.light([0, R * 0.93, 0], RED, 0.1, 1);
        turn.pop();
        turn.pop();
        kits.push([turn, [0, 0.05, 0]]);
    } else if (layout === 'schiera') {
        const n = d.count('antenne', 3, 7),
            L = d.range(7, 9.5),
            R = d.range(1.0, 1.4),
            tilt = d.range(0.15, 0.4),
            rowsZ = d.choose('file', ['una', 'due']) === 'due' ? [-1.6, 1.6] : [0],
            alt = d.flag('inclinazioni alterne', 0.5);
        for (const z of rowsZ) {
            k.steel();
            k.truss([-L, 1.3, z], [L, 1.3, z], 0.35, 1.0, 0.05);
        }
        if (rowsZ.length > 1)
            for (const x of [-L, 0, L]) {
                k.steel();
                k.beam([x, 1.3, -1.6], [x, 1.3, 1.6], 0.07);
            }
        for (const z of rowsZ)
            for (let s = 0; s < n; s++) {
                const x = -L + 0.8 + (s * (2 * L - 1.6)) / (n - 1);
                if (Math.abs(x) < 2) continue;
                k.push([x, 2.2, z], [alt && s % 2 ? -tilt : tilt, 0, 0]);
                smallDish(k, R, R * 0.3);
                k.pop();
                k.steel();
                k.beam([x, 1.6, z], [x, 1.8, z], 0.06);
            }
        for (const s of [-1, 1]) k.light([s * (L + 0.2), 1.3, 0], s > 0 ? GREEN : RED, 0.12, 0.8);
        k.push([0, 1.0, 0]);
        mast(k, 2.4, 2, 1);
        k.pop();
    } else if (layout === 'corona') {
        const n = d.count('antenne', 4, 8),
            R = d.range(4.6, 5.6),
            dr = d.range(1.0, 1.4);
        turn.steel();
        turn.torus(R, 0.22, st.seg(64), 8);
        around(4, a => {
            turn.push([0, 0, 0], [0, a, 0]);
            turn.beam([1.6, 0, 0], [R, 0, 0], 0.08);
            turn.pop();
        });
        around(n, a => {
            turn.push([Math.cos(a) * R, 0, Math.sin(a) * R], [0, -a, 0]);
            turn.push([0, 0.6, 0], [0, 0, -0.6]);
            smallDish(turn, dr, dr * 0.3);
            turn.pop();
            turn.light([0, -0.3, 0], WHITE, 0.07, 1.1 + a);
            turn.pop();
        });
        kits.push([turn, [0, 0.07, 0]]);
        k.push([0, 1.0, 0]);
        mast(k, 2.2, 2, 1);
        k.pop();
    } else {
        const R = d.range(2.8, 3.6),
            L = d.range(5, 6.5),
            tilt = d.range(0.3, 0.7),
            boom = d.choose('braccio', ['traliccio', 'tubo']),
            opposed = d.flag('puntamenti opposti', 0.5);
        if (boom === 'traliccio') {
            k.steel();
            k.truss([-L, 0, 0], [L, 0, 0], 0.3, 0.9, 0.05);
        } else {
            k.hull();
            k.push([0, 0, 0], [0, 0, -Math.PI / 2]);
            k.cyl(0.35, 0.35, -L, L, 12, { bands: 8 });
            k.pop();
        }
        for (const s of [-1, 1]) {
            k.push([s * L, 0, 0]);
            k.hull();
            k.cyl(0.6, 0.6, -0.6, 0.6, 16, { bands: 2 });
            k.push([0, 1.2, 0], [opposed && s > 0 ? tilt : -tilt, 0, 0]);
            k.paint(white, 0.25, 0.35);
            k.dish(R, R * 0.3, 40, 10);
            k.steel();
            around(3, a => k.beam([Math.cos(a) * R * 0.85, R * 0.25, Math.sin(a) * R * 0.85], [0, R * 0.75, 0], 0.05));
            k.dark();
            k.box([0, R * 0.78, 0], [0.3, 0.25, 0.3]);
            k.pop();
            k.pop();
            k.light([s * L, -0.8, 0], s > 0 ? GREEN : RED, 0.1, 0.8);
        }
    }
    const panels = layout === 'schiera' ? 0 : d.count('pannelli', 0, layout === 'gemelle' ? 1 : 2);
    for (let p = 0; p < panels; p++) {
        k.push([0, (layout === 'corona' ? -2 : 0) - p * 0.6, 0], [0, (p * Math.PI) / 2, 0]);
        wings(k, 'solari', d.range(4, 5.5), 2.2, 1.7);
        k.pop();
    }
    k.push([0, -1.0, 0], [Math.PI, 0, 0]);
    if (st.facets) {
        k.trim();
        k.cyl(0.3, 0.3, 0, 1, 8);
        k.push([0, 1.9, 0]);
        ornament(k, 1.6, d);
        k.pop();
    } else if (st.coils) {
        k.steel();
        k.cyl(0.5, 0.5, 0, 2.2, 16);
        coil(k, 0.7, 0.3, 2, 4, 0.06);
        k.light([0, 2.4, 0], WHITE, 0.1, 1);
    } else if (st.pipes) {
        around(3, a => tank(k, [Math.cos(a) * 0.9, 1.4, Math.sin(a) * 0.9], 0.65));
    } else {
        k.hull();
        k.capsule(0.7, 0.4, 1.8, 18);
        k.glass(0.5);
        k.cyl(0.72, 0.72, 0.9, 1.3, 18, { caps: false });
    }
    k.pop();
    k.push([1.6, 0, 0]);
    dockPort(k, 3);
    k.pop();
    return assemble(kits);
}

/** Optical telescope: a single tube with sunshade, an interferometer of small tubes, a segmented mirror
 * over a sunshield, or a tube with a distant occulter. */
export function telescopio(d, st) {
    const k = new Kit(st),
        layout = d.cycle('schema', ['tubo', 'interferometro', 'specchio', 'occultatore']),
        gold = st.trim;
    const tubeAt = (r, L, tiltX) => {
        k.hull();
        k.cyl(r, r, 0, L, st.seg(24), { bands: Math.round(L / 0.8), caps: false });
        k.paint([0.06, 0.06, 0.07, 1], 0.5, 0.7);
        k.cyl(r * 0.96, r * 0.96, 0, L, st.seg(24), { caps: false, outward: false });
        k.paint(gold, 0.9, 0.35);
        k.cyl(r * 1.04, r * 1.04, 0, L * 0.18, st.seg(24));
        k.paint([0.08, 0.1, 0.14, 1], 0.9, 0.1, 0.05);
        k.cyl(r * 0.9, r * 0.9, L * 0.1, L * 0.12, st.seg(24));
        k.accent(0.4);
        k.cyl(r * 1.02, r * 1.02, L * 0.78, L * 0.8, st.seg(24), { caps: false });
    };
    if (layout === 'tubo') {
        const r = d.range(1.1, 1.7),
            L = d.range(6, 8.5),
            shade0 = d.flag('paraluce', 0.7),
            lid = d.flag('coperchio', 0.6),
            four = d.choose('pannelli', ['due', 'quattro']) === 'quattro';
        k.push([0, -L * 0.45, 0]);
        tubeAt(r, L);
        if (shade0) {
            k.hull();
            k.cyl(r * 1.06, r * 1.06, L, L + r * 1.4, st.seg(24), { caps: false, start: 0 });
        }
        if (lid) {
            k.push([r, L + (shade0 ? r * 1.4 : 0), 0], [0, 0, -1.1]);
            k.hull();
            k.cyl(r * 1.05, r * 1.05, 0, 0.08, st.seg(24));
            k.pop();
        }
        k.dark();
        k.box([0, -0.6, 0], [r * 1.1, 0.6, r * 1.1], 0.4, 4);
        for (const a of four ? [0, Math.PI / 2, Math.PI, Math.PI * 1.5] : [0, Math.PI]) {
            k.push([0, -0.6, 0], [0, a, 0]);
            k.steel();
            k.beam([r * 1.1, 0, 0], [r + 1.2, 0, 0], 0.06);
            k.push([r + 1.2 + (four ? 1.6 : 2.2), 0, 0]);
            solarWing(k, four ? 3.2 : 4.4, 2.0, [four ? 4 : 6, 3]);
            k.pop();
            k.pop();
        }
        k.push([0, -1.2, 0]);
        k.steel();
        k.cyl(0.08, 0.05, -1.4, 0, 8);
        k.pop();
        k.light([0, -2.7, 0], WHITE, 0.1, 1);
        k.pop();
    } else if (layout === 'interferometro') {
        const n = d.count('telescopi', 3, 5),
            L = d.range(7.5, 10),
            r = d.range(0.5, 0.75),
            cross = d.choose('disposizione', ['linea', 'croce']) === 'croce',
            panels = d.flag('pannelli', 0.6);
        hub(k, d, 1.3, 0.8);
        for (const a of cross ? [0, Math.PI / 2] : [0]) {
            k.push([0, 0, 0], [0, a, 0]);
            k.steel();
            k.truss([-L, 0, 0], [L, 0, 0], 0.3, 1.0, 0.05);
            for (let s = 0; s < n; s++) {
                const x = -L + (s * (2 * L)) / (n - 1),
                    y = Math.abs(x) < 1.5 ? (a ? -1 : 1) : 0.4;
                if (Math.abs(x) < 1.5 && a) continue;
                k.push([x, y, 0]);
                tubeAt(r, r * 4);
                k.pop();
                k.push([x, y - 0.6, 0]);
                k.dark();
                k.box([0, 0, 0], [r * 1.1, 0.3, r * 1.1], 0.3);
                k.pop();
            }
            for (const s of [-1, 1]) {
                k.light([s * (L + 0.3), 0, 0], s > 0 ? GREEN : RED, 0.1, 0.8);
                if (panels) {
                    k.push([s * L * 0.5, -0.4, 0]);
                    k.steel();
                    k.beam([0, 0, 0], [0, -1.3, 0], 0.05);
                    k.push([0, -1.4, 0]);
                    solarWing(k, 3, 1.8, [4, 3]);
                    k.pop();
                    k.pop();
                }
            }
            k.pop();
        }
    } else if (layout === 'specchio') {
        const rings = d.count('corone di specchi', 1, 2),
            shield = d.choose('schermo', ['rombo', 'disco', 'esagono']),
            layers = d.count('strati', 3, 5),
            cell = rings === 1 ? 1.05 : 0.75;
        const tiles = [[0, 0]];
        for (let q = -rings; q <= rings; q++)
            for (let p = -rings; p <= rings; p++) {
                const s = -q - p;
                if ((q || p) && Math.max(Math.abs(q), Math.abs(p), Math.abs(s)) <= rings) tiles.push([q, p]);
            }
        k.push([0, 1.8, 0], [-0.35, 0, 0]);
        for (const [q, p] of tiles) {
            if (!q && !p) continue;
            const x = cell * 1.5 * q,
                z = cell * Math.sqrt(3) * (p + q / 2),
                y = 0.06 * (x * x + z * z);
            k.paint(gold, 0.95, 0.15, 0.05);
            k.push([x, y, z]);
            k.cyl(cell * 0.97, cell * 0.97, -0.05, 0.05, 6);
            k.pop();
        }
        k.dark();
        k.cyl(0.5, 0.5, -0.4, 0.1, 12);
        const span = cell * (rings * 2 + 1) * 1.1;
        around(
            3,
            a => {
                k.steel();
                k.beam([Math.cos(a) * span * 0.45, 0.2, Math.sin(a) * span * 0.45], [0, span * 0.8, 0], 0.05);
            },
            Math.PI / 2
        );
        k.dark();
        k.cyl(0.35, 0.35, span * 0.78, span * 0.84, 12);
        k.light([0, span * 0.86, 0], RED, 0.08, 1);
        k.pop();
        k.steel();
        k.cyl(0.3, 0.3, -1.2, 1.4, 10);
        for (let l = 0; l < layers; l++) {
            const s = 4.8 - l * 0.35,
                y = -1.2 - l * 0.28,
                film = l % 2 ? SILVER : [0.85, 0.7, 0.75, 1];
            k.paint(film, 0.8, 0.3);
            if (shield === 'disco') k.cyl(s * 0.8, s * 0.8, y - 0.015, y + 0.015, st.seg(32));
            else
                k.extrude(
                    shield === 'rombo'
                        ? [
                              [s, 0],
                              [0, s * 0.55],
                              [-s, 0],
                              [0, -s * 0.55]
                          ]
                        : Array.from({ length: 6 }, (_, i) => [
                              Math.cos((i / 6) * TAU) * s * 0.8,
                              Math.sin((i / 6) * TAU) * s * 0.62
                          ]),
                    y - 0.015,
                    y + 0.015
                );
        }
        k.dark();
        k.box([0, -3.0, 0], [1.1, 0.5, 1.1], 0.4, 4);
        k.push([0, -3.0, 1.1], [0, Math.PI / 2, 0]);
        dockPort(k, 2);
        k.pop();
        for (const s of [1, -1]) k.light([s * 4.9, -1.2, 0], s > 0 ? GREEN : RED, 0.1, 0.8);
    } else {
        const r = d.range(0.8, 1.1),
            dist = d.range(7.5, 9.5),
            petals = d.choose('petali', [8, 10, 12, 16]),
            Rs = d.range(3.2, 4.2),
            twin = d.flag('due telescopi', 0.5),
            boom = d.choose('braccio', ['traliccio', 'tiranti']);
        k.push([0, -4, 0]);
        for (const x of twin ? [-r * 1.15, r * 1.15] : [0]) {
            k.push([x, 0, 0]);
            tubeAt(r * (twin ? 0.8 : 1), 3.4);
            k.pop();
        }
        k.dark();
        k.box([0, -0.5, 0], [r * (twin ? 2.2 : 1.1), 0.5, r * 1.1], 0.4, 4);
        for (const s of [1, -1]) {
            k.push([s * (r * (twin ? 2.2 : 1.1) + 1.6), -0.5, 0]);
            solarWing(k, 3, 1.8, [4, 3]);
            k.pop();
        }
        k.pop();
        if (boom === 'traliccio') {
            k.steel();
            k.truss([0, -0.2, 0], [0, dist - 4.4, 0], 0.25, 1.0, 0.04);
        } else {
            k.steel();
            k.cyl(0.12, 0.12, -0.6, dist - 4.3, 8);
            around(3, a =>
                k.beam(
                    [Math.cos(a) * r * 1.3, -0.6, Math.sin(a) * r * 1.3],
                    [Math.cos(a) * Rs * 0.55, dist - 4.25, Math.sin(a) * Rs * 0.55],
                    0.02
                )
            );
        }
        k.push([0, dist - 4.2, 0]);
        k.paint([0.1, 0.1, 0.12, 1], 0.6, 0.5);
        k.cyl(Rs * 0.6, Rs * 0.6, -0.04, 0.04, 32);
        around(petals, a => {
            const c = Math.cos(a),
                s = Math.sin(a),
                t = [-s, c],
                w = (Rs * Math.PI) / petals;
            k.extrude(
                [
                    [c * Rs * 0.58 + t[0] * w, s * Rs * 0.58 + t[1] * w],
                    [c * Rs, s * Rs],
                    [c * Rs * 0.58 - t[0] * w, s * Rs * 0.58 - t[1] * w]
                ],
                -0.03,
                0.03
            );
        });
        k.accent(0.6);
        k.torus(Rs * 0.6, 0.06, 48, 4);
        k.light([Rs, 0, 0], GREEN, 0.1, 0.8);
        k.light([-Rs, 0, 0], RED, 0.1, 0.8);
        k.light([0, 0.2, 0], WHITE, 0.12, 1.2);
        k.pop();
    }
    return assemble([[k]]);
}
