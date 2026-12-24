/** One model at the centre of the view: the 3D catalogue and the hangar. */
import { LOW_DETAIL } from '../../craft/catalog.js';
import { CraftFactory } from '../../craft/factory.js';
import { CRAFT, CRAFT_BY_ID } from '../../craft/registry.js';
import { mul, TAU, transform } from '../../renderer/math.js';
import { meshSize, worldLook, worldMesh } from '../../worlds/catalogo.js';
import { gaitHeading } from '../../worlds/ecosystem.js';
import { landerMeshes, LEG, LENGTH } from '../../worlds/lander.js';
import { IDENTITY, LEGS, LIFE } from './constants.js';
import { cross, normal, spin } from './meshes.js';

export const viewerMethods = {
    /** The model shown by the 3D catalogue (1.51.0), `s.craftModel`: built by the same factory as the systems,
     * first simplified and then whole, turning slowly unless `s.craftTurn` is false, with its moving parts,
     * its shield and its lights. `viewerInfo` tells the page what is shown and how many triangles it has. */
    drawViewer(s) {
        // The models of the living worlds (1.69.0) have their own viewer; `worldModels` is set by the page.
        const world = this.worldModels?.get(s.craftModel);
        if (world) {
            if (this.viewer?.entry) {
                this.releaseViewer();
                this.viewer.entry = null;
            }
            this.drawWorldModel(s, world);
            return;
        }
        if (this.worldViewer?.id) this.releaseWorldModel();
        const R = this.R,
            F = (this.factory ??= new CraftFactory()),
            entry = CRAFT_BY_ID.get(s.craftModel) || CRAFT[0],
            V = (this.viewer ??= { entry: null, prefix: 'viewer', levels: [null, null], instances: new Set() });
        if (V.entry !== entry) {
            this.releaseViewer();
            V.entry = entry;
            V.prefix = 'viewer-' + entry.id;
        }
        for (const level of [1, 0])
            if (!V.levels[level]) {
                F.want(entry, level ? LOW_DETAIL : 1);
            }
        F.pump();
        for (const level of [1, 0])
            if (!V.levels[level]) {
                const m = F.take(entry, level ? LOW_DETAIL : 1);
                if (m) this.uploadCraft(V, level, m);
            }
        const m = V.levels[0] || V.levels[1];
        this.viewerInfo = {
            id: entry.id,
            loading: !V.levels[0],
            full: V.levels[0]?.triangles ?? null,
            low: V.levels[1]?.triangles ?? null
        };
        if (!m) return;
        const k = 3 / m.radius,
            base = transform(0, 0, 0, k, s.craftTurn === false ? 0 : s.time * 0.12),
            mats = m.parts.map(p => (p.spin ? mul(base, spin(p.spin, s.time)) : base));
        const light = normal([-0.45, 0.62, 0.64]),
            lightColor = [0.95, 0.92, 0.86],
            draw = { eye: this.eye, light, lightColor, material: 10 };
        if (m.ids.body) R.drawMesh(m.ids.body, this.vp, base, draw);
        for (const p of m.ids.spinning) R.drawMesh(p.id, this.vp, mats[p.part], draw);
        if (m.ids.field)
            R.drawMesh(m.ids.field, this.vp, base, {
                eye: this.eye,
                light,
                material: 10,
                opacity: 0.8,
                lightColor: [0.1, 0.1, 0.1]
            });
        // Running lights and engine flames, as in the systems, in one instanced call.
        const glows = [];
        for (const l of m.lights) {
            const M = mats[l.part],
                p = [0, 1, 2].map(i => M[i] * l.p[0] + M[4 + i] * l.p[1] + M[8 + i] * l.p[2] + M[12 + i]),
                on = !l.blink
                    ? 1
                    : l.blink < 0
                      ? (((s.time * 1.1 + l.blink) % 1) + 1) % 1 < 0.3
                          ? 1
                          : 0.12
                      : Math.sin(s.time * TAU * l.blink) > -0.2
                        ? 1
                        : 0.15;
            glows.push(
                p[0],
                p[1],
                p[2],
                l.size * k * (l.flame ? 0.8 : 2.4),
                ...l.color.slice(0, 3),
                (l.flame ? 0.85 : 0.95) * on
            );
        }
        if (glows.length) {
            const key = 'instances-viewer',
                data = new Float32Array(glows);
            if (V.instances.has(key)) R.updateInstances(key, data);
            else {
                R.makeInstances(key, 'lowSphere', data);
                V.instances.add(key);
            }
            R.drawMesh('lowSphere', this.vp, IDENTITY, {
                eye: this.eye,
                material: 17,
                instances: key,
                instanceMode: 6,
                blend: true
            });
        }
    },

    /** A model of the living worlds in the 3D catalogue (1.69.0), built by the same functions as on the surfaces
     * (src/worlds/catalogo.js): the light level first, the detailed one on the next frame. Species, buildings and
     * inhabitants are drawn as one instance, so their white parts take the colour they have on the planet;
     * animals and people walk in place with the shader modes of the surfaces. Rovers have their own colours. */
    drawWorldModel(s, e) {
        const R = this.R,
            V = (this.worldViewer ??= { id: null, levels: [null, null] });
        if (V.id !== e.id) {
            this.releaseWorldModel();
            V.id = e.id;
            V.look = worldLook(e);
        }
        const level = !V.levels[1] ? 1 : !V.levels[0] ? 0 : -1;
        if (level >= 0) {
            const m = worldMesh(e, level),
                id = 'viewer-world-' + level,
                size = meshSize(m);
            R.makeMesh(id, m);
            V.levels[level] = {
                id,
                triangles: m.i.length / 3,
                bottom: size.bottom,
                top: size.top,
                radius: Math.max(size.radius, (size.top - size.bottom) / 2, 0.05)
            };
            if (V.look.tint && R.makeInstances) R.makeInstances(id + '-i', id, new Float32Array(8));
        }
        const m = V.levels[0] || V.levels[1],
            L = V.look;
        this.viewerInfo = {
            id: e.id,
            loading: !V.levels[0],
            full: V.levels[0]?.triangles ?? null,
            low: V.levels[1]?.triangles ?? null
        };
        const k = 2.5 / Math.hypot(m.radius, (m.top - m.bottom) / 2),
            y0 = (-k * (m.top + m.bottom)) / 2,
            turn = s.craftTurn === false ? 0 : s.time * 0.12;
        const light = normal([-0.45, 0.62, 0.64]),
            draw = { eye: this.eye, light, lightColor: [0.95, 0.92, 0.86], material: 10 };
        if (!L.tint) {
            R.drawMesh(m.id, this.vp, transform(0, y0, 0, k, turn), draw);
            return;
        }
        const life = L.form ? LIFE[L.form] : null,
            legs = L.form && LEGS[L.form] ? LEGS[L.form](L.plan) : L.legs || 0,
            mode = life ? life[0] : L.biped ? 8 : 1;
        const motion = life
                ? legs
                    ? [...life[1].slice(0, 3), legs]
                    : life[1]
                : L.biped
                  ? [0, 1, 0, legs]
                  : [0, 0, 0, 0],
            pbr = life ? life[2] : L.biped ? [0, 0.75, 0, 0] : [0.05, 0.8, 0, 4];
        // Animals and people walk in place; the flyers beat their wings.
        const heading = mode === 8 ? gaitHeading(turn, L.form === 'volatore' ? 2 : 1) : turn;
        V.data ??= new Float32Array(8);
        V.data.set([0, y0, 0, k, ...L.tint, heading]);
        R.updateInstances(m.id + '-i', V.data);
        R.drawMesh(m.id, this.vp, IDENTITY, { ...draw, instances: m.id + '-i', instanceMode: mode, motion, pbr });
    },

    releaseWorldModel() {
        const R = this.R,
            V = this.worldViewer;
        if (!V) return;
        for (const m of V.levels)
            if (m) {
                R.deleteInstances?.(m.id + '-i');
                R.deleteMesh?.(m.id);
            }
        V.levels = [null, null];
        V.id = null;
    },

    /** Release the meshes of the model shown by the 3D catalogue. */
    releaseViewer() {
        const R = this.R,
            V = this.viewer;
        if (!V) return;
        for (const key of V.instances) R.deleteInstances(key);
        V.instances.clear();
        for (const m of V.levels)
            if (m) {
                if (m.ids.body) R.deleteMesh(m.ids.body);
                m.ids.spinning.forEach(p => R.deleteMesh(p.id));
                if (m.ids.field) R.deleteMesh(m.ids.field);
            }
        V.levels = [null, null];
    },

    /** The hangar (1.99.0, src/craft/hangar.js): the ship `key` in front of the planet, turning slowly about its
     * vertical, to the left of the panel on wide screens and above it on phones, about half as long as the view is high. */
    drawHangar(key) {
        const R = this.R,
            id = 'hangar-' + key,
            L = landerMeshes(key);
        if (!R.meshes.has(id)) R.makeMesh(id, L.hulls[0]);
        const e = this.eye,
            t = this.target,
            f = normal(t.map((v, i) => v - e[i])),
            r = normal(cross(f, [0, 1, 0])),
            u = cross(r, f),
            phone = R.w < 850,
            d = Math.hypot(...t.map((v, i) => v - e[i])) * 0.4,
            half = d * Math.tan(this.fov / 2),
            aspect = R.w / R.h;
        const nx = phone ? 0 : -0.32,
            ny = phone ? 0.3 : -0.02,
            k = ((phone ? 0.8 : 1.05) * half) / LENGTH,
            a = (performance.now() / 1000) * 0.35,
            tilt = 0.28,
            y0 = LEG + L.height / 2;
        const p = e.map((v, i) => v + f[i] * d + r[i] * nx * half * aspect + u[i] * ny * half),
            c = Math.cos(tilt),
            sn = Math.sin(tilt);
        R.drawMesh(id, this.vp, transform(p[0], p[1] - k * c * y0, p[2] - k * sn * y0, k, a, tilt), {
            eye: this.eye,
            light: normal([0.45, 0.8, 0.4]),
            lightColor: [1, 1, 1],
            material: 10
        });
    }
};
