/** What stands outside the buildings: pipes, pylons, fields, and the rover. */
import { Kit } from '../../craft/kit.js';
import { add, block, lamp, pipe, rrect, shade } from './parts.js';

/** Works along the streets of a colony, as one mesh: pipelines beside the spokes on their supports (sealed and
 * adapted colonies) and lamps along every street, which light the colony at night. */
export function worksMesh(colony) {
    const c = colony.params.colors,
        typ = colony.typology,
        k = new Kit({ ...c, panel: c.dark, detail: 1 });
    for (const st of colony.streets) {
        const P = st.points,
            side = st.width / 2 + 0.45;
        const at = (u, off) => {
            const n = P.length - 1,
                q = Math.min(n - 1, Math.floor(u)),
                f = u - q,
                a = P[q],
                b = P[q + 1],
                dx = b[0] - a[0],
                dz = b[2] - a[2],
                l = Math.hypot(dx, dz) || 1;
            return [a[0] + dx * f - (dz / l) * off, a[1] + (b[1] - a[1]) * f - 0.08, a[2] + dz * f + (dx / l) * off];
        };
        const length = P.length - 1;
        if (st.kind === 'raggio' && typ !== 'simbiotico' && length > 8) {
            const from = 3,
                to = length - 3,
                step = 3;
            let prev = null;
            for (let u = from; u <= to + 1e-6; u += step) {
                const p = at(u, side),
                    q = add(p, [0, 0.5, 0]);
                k.paint(c.steel, 0.6, 0.45);
                k.box(add(p, [0, 0.22, 0]), [0.06, 0.22, 0.06]);
                k.box(add(p, [0, 0.44, 0]), [0.08, 0.03, 0.18]);
                if (prev) {
                    pipe(k, add(prev, [0, 0.03, 0.08]), add(q, [0, 0.03, 0.08]), 0.1, c.steel);
                    pipe(
                        k,
                        add(prev, [0, 0.03, -0.08]),
                        add(q, [0, 0.03, -0.08]),
                        0.07,
                        typ === 'sigillato' ? c.trim : c.accent
                    );
                }
                prev = q;
            }
        }
        // Lamps every 9 units, on alternate sides; in symbiotic settlements low glowing markers.
        for (let u = 4, n = 0; u < length - 2; u += 9, n++) {
            const p = at(u, (n % 2 ? 1 : -1) * (st.width / 2 + 0.3));
            if (typ === 'simbiotico') {
                k.paint(c.trim, 0.05, 0.6);
                k.cyl(0.07, 0.05, p[1], p[1] + 0.55, 6, { caps: true });
                k.paint(c.accent, 0, 0.4, 2.2);
                k.sphere(add(p, [0, 0.6, 0]), 0.09, 8, 5);
            } else {
                k.paint(c.steel, 0.6, 0.4);
                k.push([p[0], 0, p[2]]);
                k.cyl(0.05, 0.04, p[1], p[1] + 2.3, 6, { caps: true });
                k.pop();
                k.box(add(p, [0, 2.3, 0]), [0.22, 0.04, 0.07]);
                k.paint(c.window, 0, 0.4, 2.4);
                k.box(add(p, [0, 2.26, 0]), [0.16, 0.015, 0.05]);
            }
        }
    }
    return k.mesh();
}

/** The rover of the explorer (1.68.0): six wheels on rocker arms, a chassis with lights, and a pressurised cab
 * with a window band in the sealed outposts, an open frame with two seats and a roll bar elsewhere. It faces
 * +x and is about 4 m long; the origin is on the ground under its centre. */
export function roverMesh(c, typology, level = 0) {
    const k = new Kit({ ...c, panel: c.dark, detail: level ? 0.35 : 1 }),
        low = level > 0,
        seg = n => (low ? Math.max(6, Math.round(n * 0.5)) : n),
        R = 0.38;
    for (const x of [-1.1, 0, 1.1])
        for (const z of [-0.98, 0.98]) {
            k.push([x, R, z], [Math.PI / 2, 0, 0]);
            k.paint([0.09, 0.09, 0.1, 1], 0.1, 0.9);
            k.cyl(R, R, -0.15, 0.15, seg(18), { caps: true, bands: low ? 0 : 3 });
            k.paint(c.steel, 0.7, 0.35);
            k.cyl(R * 0.55, R * 0.55, z > 0 ? 0.15 : -0.17, z > 0 ? 0.17 : -0.15, seg(12), { caps: true });
            k.pop();
            k.paint(c.steel, 0.6, 0.4);
            k.beam([x, R, z * 0.82], [x * 0.55, 0.62, z * 0.62], 0.05);
        }
    k.paint(c.steel, 0.6, 0.4);
    for (const z of [-0.62, 0.62]) k.beam([-0.7, 0.62, z], [0.7, 0.62, z], 0.06);
    block(k, [0, 0, 0], 2.7, 1.35, 0.32, 0.58, c.hull, 0.2, 0);
    k.paint(c.dark, 0.4, 0.5);
    k.box([1.36, 0.72, 0], [0.04, 0.07, 0.6]);
    k.paint([1, 0.95, 0.8, 1], 0, 0.3, 2.5);
    for (const z of [-0.45, 0.45]) k.box([1.39, 0.74, z], [0.02, 0.045, 0.12]);
    k.paint([1, 0.25, 0.2, 1], 0, 0.3, 2);
    for (const z of [-0.55, 0.55]) k.box([-1.36, 0.74, z], [0.02, 0.04, 0.07]);
    if (typology === 'sigillato') {
        // A pressurised cab with rounded corners, a window band and a hatch at the back.
        k.paint(c.hull, 0.15, 0.55);
        k.push([0.1, 0, 0]);
        k.extrude(rrect(2, 1.25, 0.45, low ? 2 : 5), 0.9, 1.7);
        k.extrude(rrect(1.8, 1.1, 0.4, low ? 2 : 5), 1.7, 1.85);
        k.paint(shade(c.glass, 0.8), 0.85, 0.1, 0.1);
        k.extrude(rrect(2.04, 1.29, 0.47, low ? 2 : 5), 1.25, 1.55);
        k.pop();
        k.paint(c.accent, 0.2, 0.45);
        k.box([0.1, 0.93, 0], [1.02, 0.03, 0.64]);
        // A docking hatch at the back, which joins the cab to the habitats: frame, door with a handle, status light;
        // below it a step on the chassis.
        k.paint(c.steel, 0.7, 0.35);
        k.box([-0.91, 1.32, 0], [0.03, 0.34, 0.38]);
        k.paint(shade(c.hull, 0.86), 0.15, 0.55);
        k.box([-0.94, 1.32, 0], [0.02, 0.29, 0.32]);
        k.paint(c.dark, 0.5, 0.5);
        k.box([-0.97, 1.3, 0], [0.02, 0.025, 0.15]);
        k.paint(c.accent, 0.2, 0.4, 1.2);
        k.box([-0.95, 1.6, 0.3], [0.02, 0.03, 0.03]);
        k.paint(c.steel, 0.6, 0.4);
        k.box([-1.42, 0.55, 0], [0.08, 0.02, 0.32]);
        k.paint(c.steel, 0.7, 0.35);
        k.cyl(0.03, 0.02, 1.85, 2.6, 6, { caps: true });
        lamp(k, [-0.5, 2.62, 0.3], [1, 0.3, 0.25, 1], 0.05);
    } else {
        // An open frame: two seats, a roll bar, a console, a cargo rack with a solar panel behind.
        k.paint(c.dark, 0.3, 0.6);
        for (const z of [-0.33, 0.33]) {
            k.box([0.35, 1.05, z], [0.22, 0.12, 0.2]);
            k.box([0.15, 1.35, z], [0.05, 0.3, 0.2]);
        }
        k.paint(c.steel, 0.6, 0.4);
        for (const z of [-0.6, 0.6]) {
            k.beam([-0.05, 0.9, z], [-0.05, 1.85, z * 0.9], 0.04);
            k.beam([-0.05, 1.85, z * 0.9], [0.9, 1.55, z * 0.8], 0.035);
            k.beam([0.9, 1.55, z * 0.8], [1.15, 0.9, z * 0.85], 0.035);
        }
        k.beam([-0.05, 1.85, -0.54], [-0.05, 1.85, 0.54], 0.04);
        k.paint(c.dark, 0.4, 0.5);
        k.box([0.85, 1.05, 0], [0.1, 0.15, 0.45]);
        k.paint(c.window, 0.6, 0.3, 0.9);
        k.box([0.93, 1.12, 0], [0.02, 0.06, 0.25]);
        k.paint(c.hull, 0.15, 0.55);
        k.box([-0.85, 1, 0], [0.4, 0.14, 0.6], low ? 0 : 0.5);
        k.push([-0.85, 1.3, 0], [0, 0, 0.35]);
        k.paint([0.05, 0.08, 0.17, 1], 0.85, 0.12, 0.02);
        k.box([0, 0, 0], [0.45, 0.02, 0.62]);
        k.pop();
        k.paint(c.steel, 0.7, 0.35);
        k.cyl(0.02, 0.015, 0.9, 2.2, 6, { caps: true });
        k.push([-1.2, 0, 0.55]);
        k.cyl(0.02, 0.015, 0.9, 2.1, 6, { caps: true });
        k.pop();
        lamp(k, [-1.2, 2.12, 0.55], c.accent, 0.05);
    }
    return k.mesh();
}
