/** The 3D objects drawn beside the text of the mathematics pages. */
import { rectangleModel } from '../../models/math.js';
import { transform } from '../../renderer/math.js';
import { box } from '../../scene/world/meshes.js';
import { renderer, world } from '../core/context.js';
import { state } from '../core/state.js';

export function drawMathObjects() {
    if (state.scene !== 'lab' || state.lab !== 'rectangle') return;
    const m = rectangleModel(state.labValues.p, state.labValues.x),
        a = m.x / 6,
        b = m.y / 6,
        key = `${m.x}-${m.y}`;
    if (world.basinKey !== key) {
        renderer.makeMesh('basin', box(a, 0.1, b));
        renderer.makeMesh('basin-edge-x', box(a + 0.15, 0.22, 0.08));
        renderer.makeMesh('basin-edge-z', box(0.08, 0.22, b));
        world.basinKey = key;
    }
    const base = [-7, -1, -1];
    renderer.drawMesh('basin', world.vp, transform(...base, 0.7), {
        eye: world.eye,
        tint: [0.12, 0.48, 0.59, 1],
        emission: 0.12,
        opacity: 0.8
    });
    for (const dz of [-b, b])
        renderer.drawMesh('basin-edge-x', world.vp, transform(base[0], base[1] + 0.11, base[2] + dz * 0.7, 0.7), {
            eye: world.eye,
            tint: [0.45, 0.67, 0.64, 1]
        });
    for (const dx of [-a, a])
        renderer.drawMesh('basin-edge-z', world.vp, transform(base[0] + dx * 0.7, base[1] + 0.11, base[2], 0.7), {
            eye: world.eye,
            tint: [0.45, 0.67, 0.64, 1]
        });
}
