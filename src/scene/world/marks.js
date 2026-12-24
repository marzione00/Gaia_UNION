/** The marks of the exploration: over the places, the settlements, the sites and the living things of the open zone. */
import { transform } from '../../renderer/math.js';
import { FIND_MARK, FIND_TINT, PLACE_TINTS, RARE_TINT, SITE_MARK, SITE_TINTS, TOWN_FAR } from './constants.js';
import { xyToObj } from './meshes.js';

export const marksMethods = {
    drawMarks(s, view) {
        this.drawPlaceMarks(s, view);
        this.drawSettlementMarks(s, view);
        // Sites of the zone (1.73.0): a marker over each one within SITE_MARK and over the selected one, a ring round
        // the selected one; farther sites show their buildings up to TOWN_FAR and, on wide screens, their names, so
        // the markers add at most a few draw calls.
        this.drawFarMarks(s, 'site', view.S0.sites, x => ({ height: 14, tint: SITE_TINTS[x.state], ring: 20 }));
        // Rare places (1.74.0): the same marks, in the colour of the natural places.
        this.drawFarMarks(s, 'rare', view.S0.rares, x => ({
            height: 16,
            tint: RARE_TINT,
            ring: Math.min(60, x.r * 0.8)
        }));
        this.drawFindMarks(s, view);
        this.drawSpeciesMark(s);
    },

    drawPlaceMarks(s, { S0, light, lightColor }) {
        const R = this.R;
        S0.places.forEach((p, k) => {
            const q = p.position,
                on = s.exploreTarget?.type === 'place' && s.exploreTarget.index === k;
            R.drawMesh('planet-beacon', this.vp, transform(q[0], q[1], q[2], 1), {
                eye: this.eye,
                light,
                lightColor,
                material: 10,
                pbr: [0.2, 0.5, 0, 4]
            });
            R.drawMesh('lowSphere', this.vp, transform(q[0], q[1] + 5.3, q[2], on ? 0.55 : 0.42), {
                eye: this.eye,
                material: 16,
                tint: PLACE_TINTS[p.kind]
            });
            if (on)
                R.drawMesh('ring', this.vp, transform(q[0], q[1] + 0.3, q[2], 3.2), {
                    eye: this.eye,
                    tint: PLACE_TINTS[p.kind],
                    emission: 0.7,
                    opacity: 0.75
                });
            this.projections.push({
                type: 'place',
                index: k,
                ...xyToObj(this.proj([q[0], q[1] + 6.6, q[2]])),
                r: 26,
                position: q
            });
        });
    },

    drawSettlementMarks(s, { S0 }) {
        const R = this.R;
        // Settlements (1.64.0): a marker over the square of the colony and over the fire of the village.
        (S0.settlements || []).forEach((t0, k) => {
            const q = t0.position,
                on = s.exploreTarget?.type === 'settlement' && s.exploreTarget.index === k,
                top =
                    Math.max(
                        ...t0.buildings.filter(b => Math.hypot(b.x - q[0], b.z - q[2]) < 12).map(b => b.y + b.height),
                        q[1]
                    ) + 3;
            R.drawMesh('lowSphere', this.vp, transform(q[0], top + 2.3, q[2], on ? 0.7 : 0.55), {
                eye: this.eye,
                material: 16,
                tint: PLACE_TINTS[t0.kind]
            });
            if (on)
                R.drawMesh('ring', this.vp, transform(q[0], q[1] + 0.3, q[2], t0.kind === 'colonia' ? 14 : 10), {
                    eye: this.eye,
                    tint: PLACE_TINTS[t0.kind],
                    emission: 0.7,
                    opacity: 0.75
                });
            this.projections.push({
                type: 'settlement',
                index: k,
                ...xyToObj(this.proj([q[0], top + 3.6, q[2]])),
                r: 28,
                position: q
            });
        });
    },

    drawFarMarks(s, type, list, look) {
        const R = this.R;
        (list || []).forEach((x, k) => {
            const d = Math.hypot(x.x - this.eye[0], x.z - this.eye[2]);
            if (d > TOWN_FAR) return;
            const on = s.exploreTarget?.type === type && s.exploreTarget.index === k,
                { height, tint, ring } = look(x),
                top = x.y + height;
            if (on || d < SITE_MARK)
                R.drawMesh('lowSphere', this.vp, transform(x.x, top, x.z, on ? 0.8 : 0.6), {
                    eye: this.eye,
                    material: 16,
                    tint
                });
            if (on)
                R.drawMesh('ring', this.vp, transform(x.x, x.y + 0.3, x.z, ring), {
                    eye: this.eye,
                    tint,
                    emission: 0.7,
                    opacity: 0.75
                });
            this.projections.push({
                type,
                index: k,
                ...xyToObj(this.proj([x.x, top + 1.4, x.z])),
                r: 28,
                position: [x.x, x.y, x.z]
            });
        });
    },

    drawFindMarks(s, { S0 }) {
        const R = this.R;
        // Minor places (1.78.0): a marker and a ring only on the one chosen, and a name within FIND_MARK, so
        // the many small places add no draw calls and few labels.
        (S0.finds || []).forEach((x, k) => {
            const d = Math.hypot(x.x - this.eye[0], x.z - this.eye[2]),
                on = s.exploreTarget?.type === 'find' && s.exploreTarget.index === k;
            if (!on && d > FIND_MARK) return;
            const top = x.y + (x.kind === 'faro' ? x.height + 5 : 9);
            if (on) {
                R.drawMesh('lowSphere', this.vp, transform(x.x, top, x.z, 0.6), {
                    eye: this.eye,
                    material: 16,
                    tint: FIND_TINT
                });
                R.drawMesh('ring', this.vp, transform(x.x, x.y + 0.3, x.z, x.r + 3), {
                    eye: this.eye,
                    tint: FIND_TINT,
                    emission: 0.7,
                    opacity: 0.75
                });
            }
            this.projections.push({
                type: 'find',
                index: k,
                ...xyToObj(this.proj([x.x, top + 1.4, x.z])),
                r: 24,
                position: [x.x, x.y, x.z]
            });
        });
    },

    /** A ring around the followed group of animals. */
    drawSpeciesMark(s) {
        const R = this.R;
        const t = s.exploreTarget,
            c = t?.type === 'species' ? this.liveCentre(t.index) : null;
        if (c)
            R.drawMesh('ring', this.vp, transform(c[0], c[1] + 0.3, c[2], 7), {
                eye: this.eye,
                tint: [0.6, 0.95, 0.7, 1],
                emission: 0.7,
                opacity: 0.6
            });
    }
};
