/** The ship on the ground, the signals of the modules and the beacons of the places. */
import { signalInstances, sparkInstances } from '../../moduli/segnali.js';
import { transform } from '../../renderer/math.js';
import { flightMatrix } from '../../worlds/flight.js';
import { currentShip, landerBlocks, landerLegs, landerMatrix, landerMeshes, SHIP_NAME } from '../../worlds/lander.js';
import { random } from '../data.js';
import { RARE_TINT } from './constants.js';
import { packItems, xyToObj } from './meshes.js';

export const explorerMethods = {
    drawLander(s, light, lightColor) {
        const R = this.R,
            S0 = this.surface,
            P = s.landerPose,
            pad = S0.pad,
            far = p => Math.hypot(p[0] - this.eye[0], p[2] - this.eye[2]);
        if (pad && R.meshes.has('lander-pad') && far([pad.x, 0, pad.z]) < 1100)
            R.drawMesh('lander-pad', this.vp, transform(pad.x, pad.y, pad.z), {
                eye: this.eye,
                light,
                lightColor,
                material: 10
            });
        this.shipBlocks = null;
        this.landerPoseOf = P;
        if (!P || P.planet !== S0.index || !R.meshes.has('lander-hull-0')) return;
        // In the flight of the ship (1.96.0) the hull turns with the heading, the pitch and the bank of the pose.
        const L = landerMeshes(),
            d = far([P.x, 0, P.z]),
            m = P.flight ? flightMatrix(P) : landerMatrix(P.x, P.y, P.z, P.h),
            draw = { eye: this.eye, light, lightColor, material: 10 };
        if (d > 1500) return;
        R.drawMesh('lander-hull-' + (d < 320 ? 0 : 1), this.vp, m, draw);
        const key = currentShip().key + ':' + P.drop.map(v => v.toFixed(2)).join(',');
        if (key !== this.legKey) {
            R.deleteMesh?.('lander-legs');
            R.makeMesh('lander-legs', landerLegs(P.drop));
            this.legKey = key;
        }
        if (P.legs > 0.02)
            R.drawMesh('lander-legs', this.vp, landerMatrix(P.x, P.y + (1 - P.legs) * 4.6, P.z, P.h), draw);
        // In flight the hatch is shut and the ramp lies inside the hull (1.96.0).
        if (d < 700 && !P.flight && (P.open > 0.01 || P.legs > 0.5))
            R.drawMesh('lander-ramp', this.vp, landerMatrix(P.x, P.y, P.z, P.h, L.hinge, P.ramp * P.open), draw);
        if (P.thrust > 0) {
            R.drawMesh('lander-flame', this.vp, m, { eye: this.eye, light, lightColor, material: 10 });
            R.drawMesh('lander-plume', this.vp, m, {
                eye: this.eye,
                material: 17,
                blend: true,
                opacity: Math.min(0.95, 0.5 + 0.2 * P.thrust)
            });
        }
        // The two engines in flight (1.96.0): the exhaust stretches with the throttle and the afterburner.
        if (P.flight && P.exhaust > 0 && R.meshes.has('lander-exhaust'))
            for (const q of L.nozzles) {
                const M = flightMatrix(P, q);
                for (const k of [8, 9, 10]) M[k] *= P.exhaust;
                R.drawMesh('lander-exhaust', this.vp, M, {
                    eye: this.eye,
                    material: 17,
                    blend: true,
                    opacity: Math.min(0.95, 0.45 + 0.06 * P.exhaust)
                });
            }
        // The way down from space (1.98.0): the air heated in front of the nose, a glow over the front of the hull,
        // orange outside and pale inside, as bright as plasmaOf says (src/worlds/flight.js).
        if (P.flight && P.plasma > 0.02)
            for (const [sc, tint, op] of [
                [[6.5, 4.2, 15], [1, 0.5, 0.22, 1], 0.42],
                [[3.6, 2.4, 8], [1, 0.86, 0.62, 1], 0.6]
            ]) {
                const q = [L.nose[0], L.nose[1], L.nose[2] - sc[2] * 0.55],
                    M = flightMatrix(P, q);
                for (let c = 0; c < 3; c++) for (const k of [0, 1, 2]) M[c * 4 + k] *= sc[c];
                R.drawMesh('lowSphere', this.vp, M, {
                    eye: this.eye,
                    material: 17,
                    blend: true,
                    tint,
                    opacity: op * P.plasma
                });
            }
        if (P.dust > 0.01 && P.dustAt) {
            const k = P.dustAt.map(v => v.toFixed(1)).join(',');
            if (k !== this.dustKey && R.makeInstances) {
                R.deleteInstances?.('lander-dust');
                const r = random(Math.round(P.dustAt[0] * 7 + P.dustAt[2] * 13)),
                    c = S0.genome.palette.rock,
                    items = [];
                for (let j = 0; j < 44; j++) {
                    const a = r() * Math.PI * 2,
                        q = 5 + r() * 13,
                        x = P.dustAt[0] + Math.cos(a) * q,
                        z = P.dustAt[2] + Math.sin(a) * q;
                    items.push({
                        x,
                        y: S0.heightAt(x, z) + 0.3,
                        z,
                        s: 2.2 + r() * 2.4,
                        r: c[0] * 0.7 + 0.25,
                        g: c[1] * 0.7 + 0.23,
                        b: c[2] * 0.7 + 0.2,
                        h: r() * 6.283
                    });
                }
                R.makeInstances('lander-dust', 'lowSphere', packItems(items));
                this.dustKey = k;
            }
            R.drawMesh('lowSphere', this.vp, transform(), {
                eye: this.eye,
                light,
                material: 19,
                instances: 'lander-dust',
                instanceMode: 2,
                motion: [0.22, 7, 3, 0],
                opacity: Math.min(0.6, 0.6 * P.dust)
            });
        }
        // The legs stop the explorer while the ship stands on the ground.
        if (P.height < 0.05) this.shipBlocks = landerBlocks(P);
        this.projections.push({
            type: 'ship',
            index: 0,
            ...xyToObj(this.proj([P.x, P.y + L.height * 0.8, P.z])),
            r: 24,
            name: SHIP_NAME
        });
    },

    /** The columns of light of the modules of the zone, rebuilt when the signals change (s.moduleSignals and its
     * key s.moduleSignalKey, set by src/app.js). In the exploration each column of a place still to read has a
     * mark for its label, halfway up. */
    drawSignals(s) {
        const R = this.R,
            sig = s.moduleSignals;
        if (!sig?.length || !R.makeInstances || !R.meshes.has('module-column')) return;
        if (this.signalKey !== s.moduleSignalKey) {
            this.signalKey = s.moduleSignalKey;
            const fresh = signalInstances(sig, false, s.signalNear),
                done = signalInstances(sig, true, s.signalNear),
                sparks = sparkInstances(sig, 10, s.signalNear);
            R.makeInstances('module-columns-new', 'module-column', fresh.data);
            R.makeInstances('module-columns-read', 'module-column', done.data);
            R.makeInstances('module-sparks', 'lowSphere', sparks.data);
            this.signalCounts = [fresh.count, done.count, sparks.count];
        }
        const [nf, nd, ns] = this.signalCounts || [0, 0, 0],
            id = transform();
        // A translucent column of even light (material 16), easy to see against the sky and the ground at any distance.
        if (nd)
            R.drawMesh('module-column', this.vp, id, {
                eye: this.eye,
                material: 16,
                tint: [0.66, 0.95, 0.9, 1],
                opacity: 0.3,
                instances: 'module-columns-read',
                instanceMode: 5,
                count: nd
            });
        if (nf)
            R.drawMesh('module-column', this.vp, id, {
                eye: this.eye,
                material: 16,
                tint: [1, 0.8, 0.36, 1],
                opacity: 0.5,
                instances: 'module-columns-new',
                instanceMode: 5,
                count: nf
            });
        if (ns)
            R.drawMesh('lowSphere', this.vp, id, {
                eye: this.eye,
                material: 16,
                tint: [1, 0.88, 0.55, 1],
                opacity: 0.85,
                instances: 'module-sparks',
                instanceMode: 2,
                motion: [0.2, 40, 0.9, 0],
                count: ns
            });
        if (s.explore)
            sig.forEach((g, k) => {
                if (!g.done && g.type !== 'base')
                    this.projections.push({
                        type: 'module',
                        index: k,
                        ...xyToObj(this.proj([g.x, g.y + 22, g.z])),
                        r: 22,
                        position: [g.x, g.y, g.z]
                    });
            });
    },

    /** The columns of the places of the region in flight (1.97.0): in the colour of the sites and of the rare places
     * when they are in the diary, pale and fainter while still to find; three draw calls, rebuilt when the key of
     * the list changes. */
    drawBeacons(B) {
        const R = this.R;
        if (!R.makeInstances || !R.meshes.has('module-column')) return;
        if (this.beaconKey !== B.key) {
            this.beaconKey = B.key;
            for (const k of ['site', 'rare', 'hidden'])
                R.makeInstances('flight-beacons-' + k, 'module-column', B[k].data);
        }
        const id = transform(),
            draw = (k, tint, opacity) => {
                if (B[k].count)
                    R.drawMesh('module-column', this.vp, id, {
                        eye: this.eye,
                        material: 16,
                        tint,
                        opacity,
                        instances: 'flight-beacons-' + k,
                        instanceMode: 5,
                        count: B[k].count
                    });
            };
        draw('hidden', [0.86, 0.88, 0.9, 1], 0.18);
        draw('site', [0.55, 0.86, 1, 1], 0.45);
        draw('rare', RARE_TINT, 0.45);
    }
};
