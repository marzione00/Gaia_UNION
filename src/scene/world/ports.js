/** The ports over the poles, the shuttles and the cruiser of the explorer. */
import { aironeExhaust, aironeModel, dockTubeModel } from '../../craft/airone.js';
import { systemCraft, systemDefence, systemDefenceShips, systemExtras, systemShipExtras } from '../../craft/catalog.js';
import { placeStations, stationYaw } from '../../craft/placement.js';
import { portBody as portHull, portRing } from '../../craft/porto.js';
import { SERVICE_KINDS, SERVICE_SIZE, serviceMesh } from '../../craft/servizio.js';
import { landerMeshes, LENGTH } from '../../worlds/lander.js';
import { systemStarLight } from '../../worlds/surface.js';
import { bayPoint, BEAM, cruiseMatrix, CRUISER, tubeEnds } from '../cruise.js';
import {
    approachPoint,
    berthSite,
    PORT,
    portDirection,
    portLights,
    portMatrix,
    portPoint,
    portPose,
    portsOf,
    portTraffic,
    SHUTTLE,
    shuttleFlight
} from '../porto.js';
import { bodyAtTime } from '../systems.js';
import { displayRadius, IDENTITY } from './constants.js';

export const portsMethods = {
    /** The bodies of the open system for the cruiser: the star, every planet and every station, with their place in
     * the scene, their radius and their name. */
    cruiseList(s, system) {
        const out = [{ kind: 'stella', name: system.name, position: [0, 0, 0], radius: system.starRadius * 1.6 }];
        for (const port of this.portsFor(system)) {
            const P = this.portPoseOf(system, port, s.time);
            out.push({
                kind: 'porto',
                name: port.name,
                position: P.position,
                radius: PORT.body,
                port: port.slot,
                index: port.index
            });
        }
        for (const body of system.bodies) {
            const p = bodyAtTime(body, s.time);
            out.push({
                kind: 'pianeta',
                name: body.profile?.name || 'Pianeta ' + (body.slot + 1),
                position: p.position,
                radius: displayRadius(p),
                index: body.explorable ? body.index : null,
                slot: body.slot
            });
        }
        const C = this.craft;
        if (C?.system === system.id && C.list)
            C.list.forEach((item, k) => {
                const site = this.craftSite(system, { station: k }, s.time);
                out.push({
                    kind: 'stazione',
                    name: item.placement.entry.name,
                    position: site.position,
                    radius: Math.max(0.05, site.radius),
                    station: k
                });
            });
        return out;
    },

    /** The polar ports of a system (1.102.0, src/scene/porto.js), one over each planet with units; the height of each
     * comes from the stations placed round its planet, as in drawStations. */
    portsFor(system) {
        if (this.portCache?.id !== system.id) {
            const id = system.id,
                entries = [
                    ...systemCraft(id),
                    ...systemExtras(id),
                    ...systemShipExtras(id),
                    ...systemDefence(id),
                    ...systemDefenceShips(id)
                ];
            this.portCache = {
                id,
                list: portsOf(system, placeStations(system, entries, displayRadius), displayRadius)
            };
        }
        return this.portCache.list;
    },

    portPoseOf(system, port, time) {
        const body = system.bodies.find(b => b.slot === port.slot);
        return portPose(port, bodyAtTime(body, time).position, time);
    },

    /** The berth of the cruiser at the port over the planet of slot `slot`, as the site of a dock, and the point in
     * front of it where the cruiser comes first. */
    portSite(s, system, slot) {
        const port = system && this.portsFor(system).find(p => p.slot === slot);
        return port ? berthSite(this.portPoseOf(system, port, s.time)) : null;
    },

    portApproach(s, system, slot) {
        const port = system && this.portsFor(system).find(p => p.slot === slot);
        return port ? approachPoint(this.portPoseOf(system, port, s.time)) : null;
    },

    siteOfDock(s, system, D) {
        return D.port != null ? this.portSite(s, system, D.port) : this.dockSite(s, system, D.station);
    },

    /** The ports of the open system: body and turning ring, the lights blinking, the ships moored and those that come
     * and go. Far away a port is a point of light; the ships are drawn when it is large enough on screen. */
    drawPorts(s, system) {
        const R = this.R,
            ports = this.portsFor(system);
        if (!ports.length) return;
        if (!this.portReady) {
            [0, 1].forEach(l => {
                R.makeMesh('port-body-' + l, portHull(l));
                R.makeMesh('port-ring-' + l, portRing(l));
            });
            this.portReady = true;
        }
        if (!this.serviceReady) {
            for (const k of SERVICE_KINDS) R.makeMesh('service-' + k, serviceMesh(k));
            this.serviceReady = true;
        }
        const px = (2 * Math.tan(this.fov / 2)) / R.h,
            lightColor = systemStarLight(system.id).map(v => v * 0.8),
            ships = Object.fromEntries(SERVICE_KINDS.map(k => [k, []])),
            glows = [];
        for (const port of ports) {
            const P = this.portPoseOf(system, port, s.time),
                pixel = Math.hypot(...this.eye.map((v, i) => v - P.position[i])) * px,
                apparent = P.size / pixel;
            if (apparent < 1.5) {
                glows.push(...P.position, pixel * 2.4, 1, 0.85, 0.62, 0.85);
                continue;
            }
            const level = apparent < 70 ? 1 : 0,
                draw = { eye: this.eye, light: [0, 0, 0], lightColor, material: 10 };
            R.drawMesh('port-body-' + level, this.vp, portMatrix(P), draw);
            R.drawMesh('port-ring-' + level, this.vp, portMatrix(P, P.ring), draw);
            for (const L of portLights(port, s.time, P.ring)) {
                const q = portPoint(P, L.position);
                glows.push(...q, Math.max(L.size * P.size, pixel * (L.on > 0.5 ? 2 : 1.3)), ...L.color, L.on);
            }
            if (apparent < 25) continue;
            for (const v of portTraffic(port, s.time)) {
                const q = portPoint(P, v.position),
                    f = portDirection(P, v.forward),
                    size = SERVICE_SIZE[v.kind] * 1.15;
                ships[v.kind].push(...q, size, ...f, 0);
                if (v.moving)
                    glows.push(
                        ...q.map((x, i) => x - f[i] * size * 1.1),
                        Math.max(size * 0.45, pixel * 1.2),
                        0.55,
                        0.8,
                        1,
                        0.75
                    );
            }
        }
        for (const k of SERVICE_KINDS) {
            const data = ships[k];
            if (!data.length) continue;
            const key = 'port-ships-' + k,
                f = new Float32Array(data);
            if (R.instanceSets?.has(key)) R.updateInstances(key, f);
            else R.makeInstances(key, 'service-' + k, f);
            R.drawMesh('service-' + k, this.vp, IDENTITY, {
                eye: this.eye,
                light: [0, 0, 0],
                lightColor,
                material: 10,
                instances: key,
                instanceMode: 5
            });
        }
        if (glows.length) {
            const key = 'port-glows',
                f = new Float32Array(glows);
            if (R.instanceSets?.has(key)) R.updateInstances(key, f);
            else R.makeInstances(key, 'lowSphere', f);
            R.drawMesh('lowSphere', this.vp, IDENTITY, {
                eye: this.eye,
                material: 17,
                instances: key,
                instanceMode: 6,
                blend: true
            });
        }
    },

    /** The shuttle between the bay of the cruiser and the planet (1.102.0): its place and heading now, and the way it
     * moves (down to the planet, or up to the bay). */
    shuttlePose(s, system) {
        const sh = s.cruise?.shuttle,
            body = sh && system.bodies.find(b => b.slot === sh.slot);
        if (!body) return null;
        const p = bodyAtTime(body, s.time).position,
            f = shuttleFlight(bayPoint(s.cruise.C), p, displayRadius(body), Math.min(1, Math.max(0, sh.u)));
        return { ...f, moving: sh.mode === 'risalita' ? f.forward.map(v => -v) : f.forward };
    },

    /** The camera of the shuttle: behind it and a little above, blended with the view of the dock at the bay. */
    shuttleView(s, system, dock) {
        const sh = s.cruise.shuttle,
            Q = this.shuttlePose(s, system);
        if (!Q) return null;
        const m = Q.moving,
            eye = Q.position.map((v, i) => v - m[i] * 0.2 + (i === 1 ? 0.06 : 0)),
            target = Q.position.map((v, i) => v + m[i] * 0.5),
            k = Math.min(1, sh.u / (sh.mode === 'risalita' ? 0.2 : 0.15)),
            u = k * k * (3 - 2 * k);
        return {
            eye: dock.eye.map((v, i) => v + (eye[i] - v) * u),
            target: dock.target.map((v, i) => v + (target[i] - v) * u),
            up: [0, 1, 0],
            fov: 0.9
        };
    },

    drawShuttle(s, system) {
        const Q = this.shuttlePose(s, system);
        if (!Q) return;
        const R = this.R,
            key = s.cruise.shuttle.key,
            id = 'hangar-' + key,
            L = landerMeshes(key);
        if (!R.meshes.has(id)) R.makeMesh(id, L.hulls[0]);
        // The bow points where the shuttle goes: down to the planet, or up to the bay.
        const f = Q.moving,
            x0 = [f[2], 0, -f[0]],
            lx = Math.hypot(...x0) || 1,
            x = x0.map(v => v / lx),
            y = [f[1] * x[2] - f[2] * x[1], f[2] * x[0] - f[0] * x[2], f[0] * x[1] - f[1] * x[0]],
            k = SHUTTLE.size / LENGTH,
            o = Q.position.map((v, i) => v - y[i] * L.height * 0.5 * k);
        R.drawMesh(
            id,
            this.vp,
            new Float32Array([...x.map(v => v * k), 0, ...y.map(v => v * k), 0, ...f.map(v => v * k), 0, ...o, 1]),
            { eye: this.eye, light: [0, 0, 0], lightColor: systemStarLight(system.id).map(v => v * 0.8), material: 10 }
        );
        const tail = Q.position.map((v, i) => v - Q.moving[i] * SHUTTLE.size * 0.6),
            glow = new Float32Array([...tail, SHUTTLE.size * 0.22, 1, 0.72, 0.4, 0.85]);
        if (this.R.instanceSets?.has('shuttle-glow')) R.updateInstances('shuttle-glow', glow);
        else R.makeInstances('shuttle-glow', 'lowSphere', glow);
        R.drawMesh('lowSphere', this.vp, IDENTITY, {
            eye: this.eye,
            material: 17,
            instances: 'shuttle-glow',
            instanceMode: 6,
            blend: true
        });
    },

    /** A station of the open system for a dock (1.101.0): its place, its radius as the cruiser sees it and its
     * heading, the same that turns its model. */
    dockSite(s, system, k) {
        const C = this.craft;
        if (!system || C?.system !== system.id || !C.list?.[k]) return null;
        const site = this.craftSite(system, { station: k }, s.time);
        return {
            position: site.position,
            radius: Math.max(0.05, site.radius),
            yaw: stationYaw(C.list[k].placement, s.time, site.position)
        };
    },

    /** The Airone at its pose, near and far levels of detail, with an exhaust from each nozzle stretched by speed;
     * at a station, the docking tube from the station to its flank. */
    drawCruiser(cr, s, system) {
        const R = this.R;
        if (!this.cruiserReady) {
            [0, 1].forEach(l => R.makeMesh('cruiser-' + l, aironeModel(l).mesh));
            R.makeMesh('cruiser-exhaust', aironeExhaust(0));
            this.cruiserReady = aironeModel(0).nozzles;
        }
        const C = cr.C,
            M = cruiseMatrix(C),
            far = Math.hypot(...this.eye.map((v, i) => v - C.p[i])) > CRUISER * 14;
        R.drawMesh('cruiser-' + (far ? 1 : 0), this.vp, M, { eye: this.eye, light: [0, 0, 0], material: 10 });
        const len = C.drive === 'crociera' ? 60 : 2 + 8 * C.throttle * (C.speed > 0.01 ? 1 : 0.3) + (C.boost ? 8 : 0);
        const D = cr.dock,
            moored = D && ['aggancio', 'attraccato', 'sgancio'].includes(D.phase);
        if (cr.shuttle) this.drawShuttle(s, system);
        if (D && D.tube > 0) {
            const site = this.siteOfDock(s, system, D);
            if (site) {
                if (!this.tubeReady) {
                    R.makeMesh('dock-tube', dockTubeModel());
                    this.tubeReady = true;
                }
                const [a, b] = tubeEnds(D, site, BEAM / 2),
                    z = b.map((v, i) => v - a[i]),
                    r = CRUISER * 0.045,
                    x0 = [z[2], 0, -z[0]],
                    lx = Math.hypot(...x0) || 1,
                    x = x0.map(v => (v / lx) * r),
                    zl = Math.hypot(...z) || 1,
                    y = [z[1] * x[2] - z[2] * x[1], z[2] * x[0] - z[0] * x[2], z[0] * x[1] - z[1] * x[0]].map(
                        v => v / zl
                    );
                R.drawMesh('dock-tube', this.vp, new Float32Array([...x, 0, ...y, 0, ...z, 0, ...a, 1]), {
                    eye: this.eye,
                    light: [0, 0, 0],
                    material: 10
                });
            }
        }
        if (!moored)
            for (const q of this.cruiserReady) {
                const E = new Float32Array(M);
                for (let i = 0; i < 3; i++) E[12 + i] = M[12 + i] + M[i] * q[0] + M[4 + i] * q[1] + M[8 + i] * q[2];
                const s = q[0] === 0 ? 1.25 : 0.85;
                for (const k of [0, 1, 2]) E[k] *= s;
                for (const k of [4, 5, 6]) E[k] *= s;
                for (const k of [8, 9, 10]) E[k] *= len;
                R.drawMesh('cruiser-exhaust', this.vp, E, {
                    eye: this.eye,
                    material: 17,
                    blend: true,
                    opacity: C.drive === 'crociera' ? 0.95 : 0.7
                });
            }
    }
};
