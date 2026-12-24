/** The 3D scenes beside the pages of text: the network of the research, Daisyworld and the blue planet. */
import { project, transform } from '../../renderer/math.js';
import { EDGES, RESEARCH, TINTS } from './constants.js';
import { xyToObj } from './meshes.js';

export const pagesMethods = {
    drawResearch(s) {
        const R = this.R;
        R.drawMesh('research-links', this.vp, transform(), {
            eye: this.eye,
            tint: TINTS[1],
            opacity: 0.55,
            emission: 0.3
        });
        EDGES.forEach(([a, b], k) => {
            if (a === s.node || b === s.node)
                R.drawMesh('research-edge-' + k, this.vp, transform(), {
                    eye: this.eye,
                    tint: TINTS[4],
                    emission: 0.6,
                    opacity: 0.85
                });
        });
        RESEARCH.forEach((n, i) => {
            const selected = i === s.node;
            R.drawMesh('sphere', this.vp, transform(...n.pos, n.discipline === 4 ? 0.52 : 0.3, s.time * 0.04), {
                eye: this.eye,
                tint: TINTS[n.discipline],
                emission: selected ? 0.4 : 0.08,
                rim: 0.25
            });
            if (selected)
                R.drawMesh('ring', this.vp, transform(...n.pos, 0.85, 0, Math.PI / 2), {
                    eye: this.eye,
                    tint: TINTS[n.discipline],
                    emission: 0.5,
                    opacity: 0.8
                });
            this.projections.push({ type: 'node', index: i, ...xyToObj(project(n.pos, this.vp, R.w, R.h)), r: 18 });
        });
    },

    drawDaisyworld(s) {
        const R = this.R;
        const d = s.sim.final,
            c = [-6, 0, 0],
            r = 4.9;
        R.drawMesh('fineSphere', this.vp, transform(...c, r, s.time * 0.025), {
            eye: this.eye,
            tint: [0.31, 0.4, 0.29, 1],
            rim: 0.3
        });
        const nb = Math.round(d.black * 180),
            nw = Math.round(d.white * 180);
        for (let i = 0; i < nb + nw && i < 180; i++) {
            const p = this.patches[i];
            R.drawMesh('lowSphere', this.vp, transform(c[0] + p[0] * r, p[1] * r, p[2] * r, 0.19), {
                eye: this.eye,
                tint: i < nb ? [0.07, 0.1, 0.12, 1] : [0.92, 0.94, 0.83, 1],
                emission: 0.03
            });
        }
        R.drawMesh('ring', this.vp, transform(...c, r * 1.08), {
            eye: this.eye,
            tint: TINTS[3],
            opacity: 0.5,
            emission: 0.3
        });
    },

    drawEarth(s) {
        this.R.drawMesh('sphere', this.vp, transform(10, 0, -13, 7, s.time * 0.023), {
            texture: this.textures.earth,
            eye: this.eye,
            rim: 0.4,
            opacity: 0.48
        });
    }
};
