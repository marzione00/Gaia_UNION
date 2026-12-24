/** Body plans of the species (1.63.0): every species of a planet gets its own shape, built from a small set
 * of numbers (its plan) drawn from the identity card of the planet and from the seed of the species. A plan
 * fixes the form (tree, grazer, hexapod...), its proportions, the number of parts (blades, fronds, branches,
 * legs, segments) and two colours besides the colour of the species. The same plan gives a detailed mesh,
 * drawn near the camera, and a light one, drawn further away. Plants and animals of the same form therefore
 * differ from planet to planet in shape as well as in colour. These are illustrative shapes: the proportions
 * follow the gravity of the card (taller and slimmer under low gravity), the rest is variety. */
import { biped, flyer, grazer, hexapod, hunter, jelly, jumper, octopod, serpent } from './bodyplan/animals.js';
import { add, mul, TAU } from './bodyplan/parts.js';
import { column, crust, cup, cushion, fern, fungus, reeds, shrub, tree, tuft } from './bodyplan/plants.js';
import { curve, noise, profile, Shape, V3, WHITE } from './organic.js';

/** The function that builds each kind. */
const FORMS = {
    ciuffo: tuft,
    felce: fern,
    canneto: reeds,
    albero: tree,
    arbusto: shrub,
    colonna: column,
    cuscino: cushion,
    calice: cup,
    crosta: crust,
    fungo: fungus,
    pascolatore: grazer,
    cacciatore: hunter,
    bipede: biped,
    saltatore: jumper,
    esapode: hexapod,
    ottopode: octopod,
    serpentino: serpent,
    volatore: flyer,
    medusa: jelly
};

/** Mesh of plan `p` at level `level` (0 detailed, 1 light): vertices of 12 floats, white where the colour of
 * the species goes. Animals face +x; the wings of flyers lie along z, where the shader flaps them. Since
 * 1.67.0 bodies are swept along a spine with a profile of radii, limbs are tapered tubes through their joints,
 * trees branch and carry irregular masses of foliage, and leaves, blades and fronds are thin folded strips. */
export function bodyMesh(p, level = 0) {
    const S = new Shape(level),
        D = p.dark,
        A = p.accent,
        low = level > 0,
        ring = (n, k, off = 0) => (k * TAU) / n + off;
    const lerp = V3.lerp,
        below =
            (k, c0 = WHITE, c1 = D) =>
            i =>
                i < k ? c0 : c1;
    // A body: control points of the spine, half heights and half widths at each of them.
    const body = (ctrl, ry, rz, sides, color = WHITE, per = 3) => {
        const pts = curve(ctrl, S.n(per, 2)),
            K = ctrl.length - 1,
            fy = profile(ry.map((v, i) => [i / K, v])),
            fz = profile(rz.map((v, i) => [i / K, v]));
        S.tube(pts, t => [fy(t), fz(t)], sides, color, { capStart: true, capEnd: true });
    };
    // A limb through its joints, from radius r0 to r1, with the lower `dark` share in colour D.
    const limb = (joints, r0, r1, dark = 0.5, sides = 7) => {
        const pts = curve(joints, S.n(2, 1));
        S.tube(
            pts,
            t => r0 + (r1 - r0) * t,
            sides,
            i => (i >= (pts.length - 1) * (1 - dark) ? D : WHITE)
        );
    };
    const eye = (c, r = 0.022, color = [0.04, 0.04, 0.05, 1]) => {
        if (!low) S.ellipsoid(c, [r, r, r], 6, 4, color);
    };
    const leaf = (base, dir, side, length, width, color = WHITE, droop = 0.3, rows = 5) => {
        const pts = [];
        for (let i = 0; i <= S.n(rows, 3); i++) {
            const t = i / S.n(rows, 3);
            pts.push(add(add(base, mul(dir, t * length)), [0, -droop * length * t * t, 0]));
        }
        S.ribbon(pts, t => width * Math.sin(Math.PI * Math.min(1, 0.08 + t * 0.92)) ** 0.7, side, color, {
            fold: 0.25
        });
    };
    // Foliage: an irregular mass, flattened, with lobes that break the outline of the ellipsoid.
    const foliage = (c, ax, seed, color = WHITE, u = 11, w = 7) =>
        S.ellipsoid(
            c,
            ax,
            u,
            w,
            color,
            d =>
                1 +
                0.16 * Math.sin(d[0] * 5.1 + seed) * Math.sin(d[2] * 4.3 - seed) +
                0.1 * Math.sin(d[1] * 7 + seed * 2) +
                0.08 * (noise(Math.round(d[0] * 3), Math.round(d[2] * 3) + seed) - 0.5)
        );
    const build = FORMS[p.form];
    if (!build) throw new Error('Forma senza piano corporeo: ' + p.form);
    build({ low, p, ring, S, D, A, leaf, lerp, foliage, body, limb, eye });
    return S.mesh();
}
