/** A system of the galaxy: star, planets, belts, comets and meteors. */
import { project, transform } from '../../renderer/math.js';
import { sphereMesh } from '../../renderer/meshes.js';
import { DISCIPLINE } from '../../ui/toolkit.js';
import { APPRECIABLE_DENSITY } from '../../worlds/physics.js';
import { systemStarLight } from '../../worlds/surface.js';
import { cometState, meteorShowers, showerState, streamOf } from '../comete.js';
import { createCosmos, enrichCosmicStars } from '../cosmos.js';
import { beltRing, dustBand, unitColumn, unitTail } from '../minor-bodies.js';
import { bodyAtTime, buildSystems, SYSTEM_SCALE } from '../systems.js';
import { dec1, dec2, displayRadius } from './constants.js';
import { basisMatrix, minorBodies, normal, orbitMesh, xyToObj } from './meshes.js';

export const systemMethods = {
    bindStars(stars, modules) {
        this.systems = buildSystems(stars, modules);
        this.cosmos = createCosmos(this.systems);
        this.R.cosmos = this.cosmos;
        enrichCosmicStars(stars, this.cosmos, this.systems);
        for (const system of this.systems) {
            for (const body of system.bodies) this.R.makeMesh('orbit-' + body.id, orbitMesh(body));
            // Belts and comets (1.60.0, src/scene/comete.js): an icy belt in every system, a rocky one where a gap
            // between the planets leaves room near the snow line, one or two comets with their meteoroid streams;
            // the meshes of the belts are built when the system is drawn.
            minorBodies(system);
            if (this.R.makeInstances)
                system.comets.forEach((c, k) => {
                    const p = streamOf(c, system.map),
                        d = new Float32Array((p.length / 3) * 8);
                    for (let j = 0; j < p.length / 3; j++)
                        d.set([p[j * 3], p[j * 3 + 1], p[j * 3 + 2], 0.022, 0.82, 0.74, 0.6, 0.24], j * 8);
                    this.R.makeInstances(`stream-${system.id}-${k}`, 'lowSphere', d);
                });
        }
        this.R.makeMesh('comet-ion', unitTail(0.025));
        this.R.makeMesh('comet-dust', unitTail(0.085, 0.3));
        // Columns of light over the places of the teaching modules in the zone (1.91.0).
        this.R.makeMesh('module-column', unitColumn(0.014));
        return this.systems;
    },

    systemPosition(id) {
        return this.systems[id]?.position || [0, 0, 0];
    },

    /** The star, its corona and its glow. */
    drawStar(p) {
        const { R, origin, starRadius, s, starColor, id } = p;
        R.drawMesh('fineSphere', this.vp, transform(...origin, starRadius, s.time * 0.025), {
            eye: this.eye,
            material: 9,
            tint: [...starColor, 1],
            seed: id,
            radius: starRadius,
            center: origin
        });
        R.drawMesh('sphere', this.vp, transform(...origin, starRadius * 1.19), {
            eye: this.eye,
            material: 11,
            tint: [...starColor, 1],
            opacity: 0.75,
            radius: starRadius,
            center: origin
        });
        // Soft glow in the colour of the star, brightest towards the centre of the disc.
        if (s.scene !== 'galaxy')
            R.drawMesh('sphere', this.vp, transform(...origin, starRadius * 2.8), {
                eye: this.eye,
                material: 17,
                tint: [...starColor, 1],
                opacity: 0.9,
                radius: starRadius,
                center: origin
            });
    },

    /** The belts: their rocks are built when the system is first seen. */
    drawBelts(p) {
        const { system, id, R, origin, scale, s } = p;
        // Belts (1.60.0): every ring turns with the angular speed of an orbit at its radius, inner rings faster.
        // Their meshes are built when a system is first drawn; the belts of the three systems drawn last stay.
        if (system.belts && !this.beltBuilt?.includes(id)) {
            const rock = (this.beltRock ??= sphereMesh(6, 4));
            this.beltBuilt ??= [];
            system.belts.forEach((b, k) => {
                b.rings.forEach((_, j) =>
                    R.makeMesh(`belt-${id}-${k}-${j}`, beltRing(b, j, rock, Math.round(b.count / b.rings.length)))
                );
                R.makeMesh(`belt-dust-${id}-${k}`, dustBand(b));
            });
            this.beltBuilt.push(id);
            if (this.beltBuilt.length > 3) {
                const old = this.beltBuilt.shift();
                this.systems[old].belts.forEach((b, k) => {
                    b.rings.forEach((_, j) => R.deleteMesh?.(`belt-${old}-${k}-${j}`));
                    R.deleteMesh?.(`belt-dust-${old}-${k}`);
                });
            }
        }
        (system.belts || []).forEach((b, k) => {
            const icy = b.kind === 'ghiacciata';
            b.rings.forEach((ring, j) =>
                R.drawMesh(`belt-${id}-${k}-${j}`, this.vp, transform(...origin, scale, -ring.omega * s.time), {
                    eye: this.eye,
                    center: origin,
                    material: 15,
                    texture: this.textures.moon,
                    tint: icy ? [0.85, 0.93, 1, 1] : [1, 0.9, 0.78, 1]
                })
            );
            R.drawMesh(`belt-dust-${id}-${k}`, this.vp, transform(...origin, scale), {
                eye: this.eye,
                material: 14,
                tint: icy ? [0.62, 0.78, 1, 1] : [0.95, 0.76, 0.52, 1],
                opacity: icy ? 0.8 : 0.95
            });
        });
    },

    /** The coma and the two tails, of ions and of dust. */
    drawCometTails(p, act, head, coma, st) {
        const { R, scale } = p;
        if (act > 0) {
            R.drawMesh('sphere', this.vp, transform(...head, coma * 2.6), {
                eye: this.eye,
                material: 17,
                tint: [0.72, 0.88, 1, 1],
                opacity: 0.45 + 0.45 * act,
                radius: coma,
                center: head
            });
            const ion = (0.4 + 7 * act ** 0.7) * scale,
                dust = (0.3 + 5 * act ** 0.7) * scale,
                trail = normal(st.out.map((v, i) => v * 0.85 - st.ahead[i] * 0.5));
            R.drawMesh(
                'comet-ion',
                this.vp,
                basisMatrix(
                    head,
                    st.out,
                    st.ahead.map(v => -v),
                    ion
                ),
                { eye: this.eye, material: 14, tint: [0.25, 0.62, 1, 1], opacity: 0.75 * Math.min(1, act * 3) }
            );
            R.drawMesh(
                'comet-dust',
                this.vp,
                basisMatrix(
                    head,
                    trail,
                    st.ahead.map(v => -v),
                    dust
                ),
                { eye: this.eye, material: 14, tint: [0.85, 0.72, 0.45, 1], opacity: 0.6 * Math.min(1, act * 3) }
            );
        }
    },

    /** The comets, their streams and their names. */
    drawComets(p) {
        const { system, s, map, scale, R, id, origin } = p;
        // Comets on their ellipses: nucleus, coma and tails grow near the star; the ion tail points away from it,
        // the dust tail bends back along the orbit. The meteoroid stream marks the whole orbit.
        (system.comets || []).forEach((c, k) => {
            const st = cometState(c, s.time, system.map, system.star),
                head = map(st.position),
                act = st.activity,
                coma = (0.05 + 0.22 * Math.sqrt(act)) * scale;
            R.drawMesh('lowSphere', this.vp, transform(...head, 0.045 * scale), {
                eye: this.eye,
                material: 12,
                texture: this.textures.moon,
                light: st.out.map(v => -v)
            });
            if (R.instanceSets?.has(`stream-${id}-${k}`))
                R.drawMesh('lowSphere', this.vp, transform(...origin, scale), {
                    eye: this.eye,
                    material: 17,
                    instances: `stream-${id}-${k}`,
                    instanceMode: 6,
                    blend: true
                });
            this.drawCometTails(p, act, head, coma, st);
            if (s.scene === 'system' && !this.travelling) {
                const xy = project(head, this.vp, R.w, R.h),
                    apparent = (coma * R.h) / (2 * Math.tan(this.fov / 2) * xy[2]);
                this.projections.push({
                    type: 'comet',
                    index: k,
                    follow: { kind: 'comet', k },
                    name: c.name,
                    lines: [
                        `A ${dec2(st.r)} UA dalla stella, ${dec1(st.v)} km/s`,
                        act > 0 ? `Coda attiva al ${Math.round(act * 100)} %` : 'Nucleo spento, lontano dalla stella'
                    ],
                    ...xyToObj(xy),
                    r: Math.max(11, apparent * 1.3),
                    position: head,
                    worldRadius: coma
                });
            }
        });
    },

    /** The planets and their orbits. */
    drawBodies(p) {
        const { system, s, map, scale, R, origin } = p;
        for (const body of system.bodies) {
            const p = bodyAtTime(body, s.time),
                center = map(p.position),
                radius = displayRadius(p) * scale;
            // Orbits of the units in the colour of the discipline; the others stay faint.
            if (s.scene !== 'orbit')
                R.drawMesh('orbit-' + body.id, this.vp, transform(...origin, scale), {
                    eye: this.eye,
                    material: 16,
                    tint: body.explorable ? DISCIPLINE[body.sector] : [0.5, 0.56, 0.64, 1],
                    opacity: body.explorable ? (body.index === s.selected ? 0.95 : 0.68) : 0.14
                });
            this.drawPlanet(
                p,
                s.time,
                center,
                radius,
                normal(p.position.map(v => -v)),
                s.scene === 'orbit' && body.index === s.selected,
                body.index === s.selected ? s.worldTint : null
            );
            const xy = project(center, this.vp, R.w, R.h),
                apparent = (radius * R.h) / (2 * Math.tan(this.fov / 2) * xy[2]);
            if (s.scene === 'system' && !this.travelling)
                this.projections.push({
                    type: body.explorable ? 'planet' : 'ambient',
                    index: body.explorable ? body.index : body.slot,
                    body,
                    ...xyToObj(xy),
                    r: Math.max(11, apparent * 1.12),
                    position: center,
                    worldRadius: radius
                });
        }
    },

    drawSystem(s) {
        const R = this.R,
            id = this.travelling ? this.travelSystem : s.system,
            system = this.systems[id];
        if (!system) return;
        const scale = this.cameraSpace === 'galaxy' ? SYSTEM_SCALE : 1,
            origin = this.cameraSpace === 'galaxy' ? system.position : [0, 0, 0];
        const map = p => p.map((v, i) => origin[i] + v * scale),
            starColor = systemStarLight(id),
            starRadius = system.starRadius * scale;
        // The system being drawn: where it is, how large, and the light of its star.
        const p = { R, s, id, system, scale, origin, map, starColor, starRadius };
        this.drawStar(p);
        this.drawBelts(p);
        this.drawComets(p);
        this.drawBodies(p);
        if (!this.travelling && this.cameraSpace === 'system') {
            this.drawStations(s, id, system);
            this.drawPorts(s, system);
        }
        // The cruiser (1.100.0) and what it must keep clear of, and can aim at: the star, the planets, the stations.
        if (s.cruise && !this.travelling && this.cameraSpace === 'system') {
            this.cruiseTargets = this.cruiseList(s, system);
            this.drawCruiser(s.cruise, s, system);
        }
    },

    /** Shooting stars in the sky of the surface at `s.time` (1.60.0): none without an atmosphere. Each meteor
     * is a function of its slot of time, so the sky is the same for the same time. */
    meteors(s) {
        const g = this.surface.genome;
        if (!g || g.atmosphere.density < APPRECIABLE_DENSITY) return [];
        const system = this.systems?.find(x => x.bodies.some(b => b.index === s.selected));
        let shower = null;
        if (system) {
            minorBodies(system);
            system.showers ??= meteorShowers(system, system.comets, system.map);
            const body = system.bodies.find(b => b.index === s.selected),
                list = system.showers.get(body.slot) || [];
            for (const sh of list) {
                const st = showerState(body, sh, s.time);
                if (st.active && (!shower || st.strength > shower.strength)) shower = { ...sh, ...st };
            }
        }
        // The meteors fall in the part of the sky in front of the camera, low enough to be in view.
        const out = [],
            life = 0.9,
            eye = this.eye,
            t = this.target || [0, 0, 0],
            look = Math.atan2(t[2] - eye[2], t[0] - eye[0]),
            pitch = Math.atan2(t[1] - eye[1], Math.hypot(t[0] - eye[0], t[2] - eye[2])),
            fov = this.fov || 0.8,
            hash = (n, k) => {
                const x = Math.sin(n * 127.1 + k * 311.7) * 43758.5453;
                return x - Math.floor(x);
            };
        const one = (n, dt, radiant, salt = 0) => {
            const t0 = n * dt + hash(n + salt, 1) * dt * 0.6,
                u = (s.time - t0) / life;
            if (u < 0 || u > 1) return;
            const az = look + (hash(n + salt, 2) - 0.5) * fov * 1.6,
                el = Math.max(0.04, pitch + fov * (0.12 + 0.3 * hash(n + salt, 3))),
                dir = [Math.cos(el) * Math.cos(az), Math.sin(el), Math.cos(el) * Math.sin(az)];
            const move = radiant
                ? normal(dir.map((v, i) => v - radiant[i]))
                : normal([
                      Math.cos(az + (hash(n + salt, 5) < 0.5 ? 1.4 : -1.4)),
                      -0.35,
                      Math.sin(az + (hash(n + salt, 5) < 0.5 ? 1.4 : -1.4))
                  ]);
            const start = dir.map((v, i) => eye[i] + v * 55),
                head = start.map((v, i) => v + move[i] * 14 * u);
            out.push({
                head,
                back: move.map(v => -v),
                length: 4 + 5 * hash(n + salt, 4),
                opacity: Math.sin(u * Math.PI)
            });
        };
        const now = s.time;
        for (let n = Math.floor(now / 7) - 1; n <= Math.floor(now / 7); n++) one(n, 7, null);
        if (shower) {
            const er = Math.max(0.1, pitch + fov * 0.5),
                r = [
                    Math.cos(look + Math.sin(shower.mean * 7) * 0.4) * Math.cos(er),
                    Math.sin(er),
                    Math.sin(look + Math.sin(shower.mean * 7) * 0.4) * Math.cos(er)
                ],
                dt = 0.8 / Math.max(0.25, shower.strength);
            for (let n = Math.floor(now / dt) - 2; n <= Math.floor(now / dt); n++) one(n, dt, normal(r), 100000);
        }
        return out;
    }
};
