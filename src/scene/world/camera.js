/** The camera of each view and its movement from one to the other. */
import { galaxyCamera } from '../../navigation/atlas-model.js';
import { lookAt, mul, perspective } from '../../renderer/math.js';
import { landerMeshes, LEG, LENGTH, RAMP } from '../../worlds/lander.js';
import { bendPoint, bendState, bendStrength } from '../bend.js';
import { chaseCruise, dockShare, dockView } from '../cruise.js';
import { viewKey } from '../navigation.js';
import { SYSTEM_SCALE, systemArchitecture, systemForPlanet, systemPlanet } from '../systems.js';
import { displayRadius, FLIGHT_REACH, FOLLOW_ZOOM, HORIZON } from './constants.js';
import { followFrame, followKey } from './follow.js';
import { cross, normal } from './meshes.js';

/** The planet from its orbit. */
function orbitCamera(s, w) {
    // The camera sits about 65° away from the star direction, so the day/night line is visible.
    const body = systemPlanet(s.selected, s.time),
        phone = w < 850,
        angle = s.yaw * 0.45 + Math.atan2(-body.position[0], -body.position[2]) + 1.15,
        pitch = 0.14 + (s.pitch - 0.45) * 0.35,
        scale = displayRadius(body) / 5.3,
        distance = (s.distance || 22) * (phone ? 1.38 : 1);
    const heroEye = [
        Math.sin(angle) * distance * Math.cos(pitch),
        Math.sin(pitch) * distance,
        Math.cos(angle) * distance * Math.cos(pitch)
    ];
    // Wide screens: planet left of the card. Phones: planet in the upper half, card below.
    const framing = phone ? [0, -4.6, 0] : [Math.cos(angle) * 2, 0, -Math.sin(angle) * 2];
    let eye = heroEye.map((v, i) => body.position[i] + (v + framing[i]) * scale),
        target = body.position.map((v, i) => v + framing[i] * scale);
    // The dive towards the surface (1.95.0): the camera falls towards the planet, faster and faster, until the limb
    // fills the view; the app then opens the surface behind a veil of the colour of the sky.
    if (s.diveU > 0) {
        const u = s.diveU * s.diveU,
            out = normal(eye.map((v, i) => v - body.position[i])),
            end = body.position.map((v, i) => v + out[i] * displayRadius(body) * 1.18);
        eye = eye.map((v, i) => v + (end[i] - v) * u);
        target = target.map((v, i) => v + (body.position[i] - v) * Math.min(1, u * 1.4));
    }
    return { eye, target, space: 'system' };
}

/** The model of the three-dimensional catalogue. */
function craftCamera(s, w, h) {
    // The 3D catalogue (1.51.0): one model at the centre with radius 3; on phones it sits above the card.
    const d = (s.distance || 11) * Math.max(1, 1 / (w / h)),
        p = 0.12 + (s.pitch - 0.45) * 0.8;
    return {
        eye: [Math.sin(s.yaw) * d * Math.cos(p), Math.sin(p) * d, Math.cos(s.yaw) * d * Math.cos(p)],
        target: w < 850 ? [0, -1.8, 0] : [0, -0.3, 0],
        fov: 0.62
    };
}

/** The camera stays out of the hull of the ship on the ground. */
function besideTheShip({ eye, P, target, near }) {
    const L = landerMeshes(),
        dx = eye[0] - P.x,
        dz = eye[2] - P.z,
        c = Math.cos(P.h),
        sn = Math.sin(P.h),
        lx = c * dx - sn * dz,
        lz = sn * dx + c * dz;
    if (Math.abs(lx) < L.half + 1 && Math.abs(lz) < LENGTH / 2 + 1.5 && eye[1] < P.y + LEG + L.height) {
        if (target[1] < P.y + LEG) {
            // With the explorer at the foot of the open ramp and the camera under the hull, behind the ramp,
            // the camera moves to the side of the explorer, 7 units across the ship.
            const end = L.hinge[2] - RAMP * Math.cos(P.ramp * P.open),
                tx = target[0] - P.x,
                tz = target[2] - P.z,
                ux = c * tx - sn * tz,
                uz = sn * tx + c * tz;
            if (P.open > 0.5 && Math.abs(ux) < 3 && uz > end - 3 && uz < L.hinge[2] && Math.abs(lx) < 3 && lz > uz) {
                const qx = lx < 0 ? -7 : 7,
                    qz = uz + 1.5;
                eye[0] = P.x + c * qx + sn * qz;
                eye[2] = P.z - sn * qx + c * qz;
            }
            eye[1] = Math.max(near(eye[0], eye[2]) + 0.8, Math.min(eye[1], P.y + LEG - 0.5));
        } else eye[1] = P.y + LEG + L.height + 2;
    }
}

/** The near plane in the measures of the galaxy: minute while the camera dives into a system, farther away as it leaves.
 * With a fixed one the depth of distant stars rounds to the end of the scale, and part of them is lost (3.13.1). */
export const nearOfGalaxy = (eye, target) =>
    Math.max(0.00004, 0.0004 * Math.hypot(...eye.map((v, i) => v - target[i])));

export const cameraMethods = {
    galacticCamera(camera) {
        if (camera.space !== 'system')
            return { eye: camera.eye, target: camera.target, fov: camera.fov, lens: camera.lens || [0, 0] };
        const origin = this.systemPosition(camera.system);
        return {
            eye: camera.eye.map((v, i) => origin[i] + v * SYSTEM_SCALE),
            target: camera.target.map((v, i) => origin[i] + v * SYSTEM_SCALE),
            fov: camera.fov,
            lens: camera.lens || [0, 0]
        };
    },

    /** The system from above, or the object that is being followed. */
    systemCamera(s, system, w, h) {
        const distance =
                s.distance * Math.max(1, systemArchitecture(system).outerRadius / 13) * Math.max(1, 1.05 / (w / h)),
            pitch = s.pitch,
            fov = 0.78,
            space = 'system';
        // The cruiser (1.100.0, src/scene/cruise.js): the camera rides behind it.
        if (s.cruise) {
            const D = s.cruise.dock,
                sys = this.systems[system],
                site = D ? this.siteOfDock(s, sys, D) : null;
            let v =
                site && dockShare(D) > 0
                    ? dockView(s.cruise.C, D, site, s.time, dockShare(D))
                    : chaseCruise(s.cruise.C);
            if (s.cruise.shuttle && sys) v = this.shuttleView(s, sys, v) || v;
            this.cruiseUp = v.up;
            this.followed = null;
            return { eye: v.eye, target: v.target, fov: v.fov, space };
        }
        // A followed object (1.58.0): the camera turns around it at a distance measured in its radii, with
        // the object left of the panel on wide screens and above it on phones.
        const F = (this.followed = s.follow ? this.followSubject(s) : null);
        if (F) {
            const d = Math.max(0.1, (s.followZoom || FOLLOW_ZOOM[F.kind]) * F.radius),
                dir = [Math.sin(s.yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(s.yaw) * Math.cos(pitch)];
            const right = normal(
                    cross(
                        dir.map(v => -v),
                        [0, 1, 0]
                    )
                ),
                up = cross(
                    right,
                    dir.map(v => -v)
                ),
                k = Math.tan(fov / 2) * d,
                [cx, cy] = followFrame(w, h).center,
                nx = (2 * cx) / w - 1,
                ny = 1 - (2 * cy) / h;
            const shift = right.map((v, i) => (-v * nx * k * w) / h - up[i] * ny * k);
            const target = F.position.map((v, i) => v + shift[i]);
            return { eye: target.map((v, i) => v + dir[i] * d), target, fov, space };
        }
        const eye = [
            Math.sin(s.yaw) * distance * Math.cos(pitch),
            distance * Math.sin(pitch),
            Math.cos(s.yaw) * distance * Math.cos(pitch)
        ];
        return { eye, target: w < 850 ? [0, 0, 0] : [2.4, 0, 0], fov, space };
    },

    /** Behind the explorer or the rover, at the height of the ground or of the flight. */
    chaseCamera({ s, w, eye, b, target }) {
        const A = s.avatar,
            S0 = this.surface,
            rover = A.mode === 'rover',
            f = s.exploreFocus,
            floor = (x, z) => Math.max(S0.heightAt(x, z), S0.seaY ?? -99),
            cd = (rover ? 12 : 7.5) * (s.chaseZoom || 1) * (1 + Math.min(0.6, Math.max(0, A.y - floor(A.x, A.z)) / 40)),
            ca = A.cam - Math.PI / 2 + (s.chaseOrbit || 0);
        const up = Math.max(0, A.y - floor(A.x, A.z)),
            cp = Math.max(0.04, Math.min(1.1, (rover ? 0.3 : 0.26) + (s.pitch - 0.45) * 0.6)),
            lift = rover ? 1.6 : 1.1,
            ty2 = floor(f[0], f[1]) + (up <= 2 ? up * 0.5 : up - 1) + lift;
        let t2 = [f[0], ty2, f[1]];
        const e2 = [
            f[0] + Math.sin(ca) * cd * Math.cos(cp),
            ty2 + Math.sin(cp) * cd,
            f[1] + Math.cos(ca) * cd * Math.cos(cp)
        ];
        // On phones with the card open the explorer shows in the upper half of the screen.
        if (w < 850 && s.exploreCard) {
            const qx = f[0] + Math.sin(ca) * 3,
                qz = f[1] + Math.cos(ca) * 3;
            t2 = [qx, floor(qx, qz) + lift * 0.5, qz];
        }
        return {
            eye: eye.map((v, i) => v + (e2[i] - v) * b),
            target: target.map((v, i) => v + (t2[i] - v) * b)
        };
    },

    /** Nothing stands between the camera and the explorer: walls bring it closer, roofs raise it. */
    overObstacles({ roof, target, eye, s }) {
        const solid = this.surface.clear?.solid,
            near = (x, z) =>
                Math.max(
                    this.surface.heightAt(x, z),
                    this.surface.seaY ?? -99,
                    roof && solid?.(x, z) ? roof(x, z) : -99
                );
        let keep = 1;
        for (let k = 1; k <= 24; k++) {
            const t = k / 24,
                q = target.map((v, i) => v + (eye[i] - v) * t);
            if (q[1] < near(q[0], q[2]) + 0.3) {
                keep = Math.max(0.2, (k - 1) / 24);
                break;
            }
        }
        if (keep < 1) eye = target.map((v, i) => v + (eye[i] - v) * keep);
        eye[1] = Math.max(eye[1], near(eye[0], eye[2]) + 1.2);
        // Under the hull of the ship (1.75.0) the camera stays below the keel; beside a hull it would
        // enter, it rises over it.
        const P = s.landerPose;
        if (P && P.planet === this.surface.index && P.height < 0.05) {
            besideTheShip({ eye, P, target, near });
        }

        return eye;
    },

    /** The camera never enters the ground, the buildings or the hills in front of it. */
    aboveGround({ chase, eye, target, s, b }) {
        const roof = this.surface.clear?.roofAt,
            ground = (x, z) => Math.max(this.surface.heightAt(x, z), this.surface.seaY ?? -99, roof ? roof(x, z) : -99);
        if (!chase) eye[1] = Math.max(eye[1], ground(eye[0], eye[2]) + 5);
        // The relief of the planet (1.62.0) may rise between the camera and the target or the stations: the
        // camera goes up until the lines of sight pass at least 1.5 units over the ground.
        // The chase camera of the explorer (1.68.0) comes closer instead, to the last point of the line of
        // sight that is free, from the explorer outwards; then it stays 1.2 units over the ground.
        // Roofs count only inside the footprints of the buildings here.
        if (chase) {
            eye = this.overObstacles({ roof, target, eye, s });
        } else {
            let lift = 0;
            for (const end of [target, ...(b > 0 ? [] : this.surface.stations.map(st => st.position))])
                for (let k = 1; k < 20; k++) {
                    const t = k / 20,
                        x = eye[0] + (end[0] - eye[0]) * t,
                        z = eye[2] + (end[2] - eye[2]) * t,
                        y = eye[1] + (end[1] - eye[1]) * t;
                    lift = Math.max(lift, (ground(x, z) + 1.5 - y) / (1 - t));
                }
            eye[1] += lift;
        }

        return eye;
    },

    /** The ground, seen from the usual height, from behind the explorer or from the lander. */
    surfaceCamera(s, w) {
        // Prototype worlds may ask for their own framing (for example a low camera for the sky).
        // Generated surfaces use a lower camera with the horizon in view; the old surfaces keep theirs.
        // In exploration (blend b from 0 to 1) the camera follows a focus point on the ground, closer and higher.
        const gen = this.surface?.heightAt,
            b = gen && s.exploreFocus ? (s.exploreBlend ?? 1) : 0,
            wc = b > 0 ? null : s.worldCamera,
            angle = 0.6 + s.yaw * 0.5,
            base = wc ? wc.pitch : gen ? 0.2 + 0.22 * b : 0.58,
            pitch = Math.max(gen || wc ? 0.06 : 0.24, Math.min(0.96, base + (s.pitch - 0.45) * 0.6)),
            distance = wc ? wc.distance : gen ? 64 + ((w < 850 ? 42 : 36) - 64) * b : 52;
        const fc = s.worldFocus,
            x0 = w < 850 ? (fc ? fc[0] : gen ? -4 : -3) : gen ? 2 : 3,
            z0 = w < 850 ? (fc ? fc[1] : gen ? 8 : -1) : gen ? 2 : -2,
            tx = b ? x0 + (s.exploreFocus[0] - x0) * b : x0,
            tz = b ? z0 + (s.exploreFocus[1] - z0) * b : z0,
            ty = wc ? wc.targetY : gen ? Math.max(this.surface.seaY ?? -99, this.surface.heightAt(tx, tz)) + 3 : 1.8;
        let eye = [
            tx + Math.sin(angle) * distance * Math.cos(pitch),
            Math.sin(pitch) * distance + 2 + (gen ? ty - 3 : 0),
            tz + Math.cos(angle) * distance * Math.cos(pitch)
        ];
        let target = [tx, ty, tz],
            fov = gen ? 0.72 : 0.6;
        // On phones the exploration panel covers the lower half: the camera looks at a point 9 units nearer, so
        // the focus shows in the upper half of the screen (1.65.0).
        if (gen && b > 0 && w < 850 && !s.avatar) {
            const o = 9 * b,
                qx = tx + Math.sin(angle) * o,
                qz = tz + Math.cos(angle) * o;
            target = [qx, Math.max(this.surface.seaY ?? -99, this.surface.heightAt(qx, qz)) + 3, qz];
        }
        // The explorer (1.68.0): a chase camera behind it, 7.5 units away on foot and 12 in the rover, which
        // rises by half of a jump; dragging turns it round the explorer. It blends with the station view.
        const chase = gen && b > 0 && !!s.avatar;
        if (chase) ({ eye, target } = this.chaseCamera({ s, w, eye, b, target }));
        // Since 1.64.0 the roofs of the settlements count as ground for the camera.
        if (gen) eye = this.aboveGround({ chase, eye, target, s, b });
        // The flights of the ship (1.75.0) have their own camera, chosen by the app (s.landerView).
        if (gen && s.landerView) {
            const V = s.landerView;
            eye = [...V.eye];
            target = [...V.target];
            fov = V.fov || 0.72;
            eye[1] = Math.max(eye[1], Math.max(this.surface.heightAt(eye[0], eye[2]), this.surface.seaY ?? -99) + 2);
        }

        return { eye, target, fov };
    },

    /** The camera a scene asks for: where it is, where it looks, how wide, and in which space it is measured. */
    desiredCamera(scene, s) {
        const w = this.R.w,
            h = this.R.h,
            system = s.system ?? systemForPlanet(s.selected);
        const views = {
            galaxy: () => ({ ...galaxyCamera(s, w, h), space: 'galaxy' }),
            system: () => this.systemCamera(s, system, w, h),
            orbit: () => orbitCamera(s, w),
            surface: () => this.surfaceCamera(s, w),
            craft: () => craftCamera(s, w, h),
            research: () => ({ eye: [Math.sin(s.yaw * 0.12) * 3, 1, 37] }),
            lab: () => ({ eye: s.lab === 'daisyworld' ? [0, 4, 30] : [0, 5, 32] })
        };
        const {
            eye,
            target = [0, 0, 0],
            fov = 0.84,
            space = 'other',
            lens = [0, 0]
        } = views[scene]?.() ?? { eye: [0, 5, 32] };
        return { eye, target, fov, space, system, lens };
    },

    camera(scene, s) {
        const desired = this.desiredCamera(scene, s),
            key =
                viewKey(scene, s) +
                (scene === 'system' && s.follow && this.followed ? '|' + followKey(s.follow) : '') +
                (scene === 'surface' && s.landerView ? '|nave:' + s.landerView.key : '') +
                (scene === 'system' && s.cruise ? '|incrociatore' : ''),
            previous = this.cameraSpace;
        if (this.cameraScene !== key) {
            this.cameraFrom = this.vp
                ? {
                      eye: [...this.eye],
                      target: [...this.target],
                      fov: this.fov,
                      lens: this.lens,
                      space: this.cameraSpace,
                      system: this.cameraSystem
                  }
                : null;
            this.cameraProgress = 0;
            this.cameraScene = key;
            this.bridge =
                !!this.cameraFrom &&
                ((previous === 'galaxy' && desired.space === 'system') ||
                    (previous === 'system' && desired.space === 'galaxy'));
            this.travelSystem = desired.space === 'system' ? desired.system : this.cameraSystem;
        }
        this.cameraProgress = Math.min(
            1,
            this.cameraProgress + Math.min(80, Math.max(0, s.lastFrameMs || 16)) / (this.bridge ? 1750 : 950)
        );
        if (s.paused || !this.cameraFrom) this.cameraProgress = 1;
        const t = this.cameraProgress * this.cameraProgress * (3 - 2 * this.cameraProgress);
        let from = this.cameraFrom,
            to = desired;
        this.travelling = this.bridge && this.cameraProgress < 1;
        if (this.travelling) {
            from = this.galacticCamera(from);
            to = this.galacticCamera(desired);
        }
        // Different unrelated teaching scenes use the destination frame directly.
        if (!this.travelling && from && from.space !== desired.space) from = null;
        if (from && t < 1) {
            const a = from.eye.map((v, i) => v - from.target[i]),
                b = to.eye.map((v, i) => v - to.target[i]),
                da = Math.hypot(...a),
                db = Math.hypot(...b);
            let direction = a.map((v, i) => (v / da) * (1 - t) + (b[i] / db) * t);
            direction = normal(Math.hypot(...direction) < 0.001 ? b : direction);
            const distance = Math.exp(Math.log(Math.max(0.00001, da)) * (1 - t) + Math.log(Math.max(0.00001, db)) * t);
            const targetT = this.travelling
                ? desired.space === 'system'
                    ? 1 - Math.pow(1 - t, 3)
                    : Math.pow(t, 3)
                : t;
            this.target = from.target.map((v, i) => v * (1 - targetT) + to.target[i] * targetT);
            this.eye = this.target.map((v, i) => v + direction[i] * distance);
            this.fov = from.fov * (1 - t) + to.fov * t;
            this.lens = from.lens.map((v, i) => v + (to.lens[i] - v) * t);
        } else {
            this.eye = [...to.eye];
            this.target = [...to.target];
            this.fov = to.fov;
            this.lens = to.lens;
        }
        this.cameraSpace = this.travelling ? 'galaxy' : desired.space;
        this.cameraSystem = this.travelling ? this.travelSystem : desired.system;
        // Landing surfaces reach the haze of the horizon at HORIZON units (1.62.0). In the flight of the ship (1.96.0)
        // the ground reaches FLIGHT_REACH units and bends with the roundness of the planet as the eye rises
        // (src/scene/bend.js); the up of the view may lean with the ship (s.landerView.up).
        const ground = scene === 'surface' && !!this.surface?.field,
            flying = ground && !!s.flight;
        const over = flying
            ? this.eye[1] - Math.max(this.surface.heightAt(this.eye[0], this.eye[2]), this.surface.seaY ?? -99)
            : 0;
        this.bend = flying ? bendState(this.eye, bendStrength(over)) : null;
        this.R.bend = this.bend;
        this.eyeR = bendPoint(this.bend, this.eye);
        this.targetR = bendPoint(this.bend, this.target);
        const upv =
                flying && s.landerView?.up
                    ? s.landerView.up
                    : scene === 'system' && s.cruise && this.cruiseUp
                      ? this.cruiseUp
                      : [0, 1, 0],
            upR = this.bend
                ? normal(
                      bendPoint(
                          this.bend,
                          this.eye.map((v, i) => v + upv[i])
                      ).map((v, i) => v - this.eyeR[i])
                  )
                : upv;
        this.vp = mul(
            perspective(
                this.fov,
                this.R.w / this.R.h,
                this.cameraSpace === 'galaxy'
                    ? nearOfGalaxy(this.eye, this.target)
                    : flying
                      ? Math.max(0.05, Math.min(2, over * 0.004))
                      : ground
                        ? 0.05
                        : 0.012,
                flying ? FLIGHT_REACH * 2.4 : ground ? HORIZON * 2.2 : this.cameraSpace === 'galaxy' ? 900 : 400,
                this.lens
            ),
            lookAt(this.eyeR, this.targetR, upR)
        );
        const cosmic = this.galacticCamera({
            eye: this.eye,
            target: this.target,
            fov: this.fov,
            lens: this.lens,
            space: this.cameraSpace,
            system: this.cameraSystem
        });
        this.galaxyEye = cosmic.eye;
        this.galaxyTarget = cosmic.target;
        this.galaxyVP = mul(
            perspective(this.fov, this.R.w / this.R.h, nearOfGalaxy(cosmic.eye, cosmic.target), 900, this.lens),
            lookAt(cosmic.eye, cosmic.target)
        );
    }
};
