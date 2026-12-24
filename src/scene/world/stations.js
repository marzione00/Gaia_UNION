/** The stations and the ships of a system: placement, traffic, defence and the names of their hosts. */
import {
    LOW_DETAIL,
    systemCraft,
    systemDefence,
    systemDefenceShips,
    systemExtras,
    systemShipExtras
} from '../../craft/catalog.js';
import { chooseLevels, LOW_SHARE } from '../../craft/detail.js';
import { Economy } from '../../craft/economy.js';
import { RESOURCES } from '../../craft/economy/recipes.js';
import { shipReport, stationReport } from '../../craft/economy/reports.js';
import { CraftFactory } from '../../craft/factory.js';
import { placeStations, stationPosition, stationYaw } from '../../craft/placement.js';
import { SHIP_SIZE, shipMatrix, shipPose } from '../../craft/traffic.js';
import { mul, project, TAU, transform } from '../../renderer/math.js';
import { systemStarLight } from '../../worlds/surface.js';
import { bodyAtTime } from '../systems.js';
import { CRAFT_TINTS, displayRadius, IDENTITY, SESSION, WINGMEN } from './constants.js';
import { grown, normal, spin, xyToObj } from './meshes.js';

/** The matrices of the parts of a model, the turning ones at the time `time`. */
const turning = (m, base, time) => m.parts.map(p => (p.spin ? mul(base, spin(p.spin, time)) : base));

export const stationsMethods = {
    /** Stations and ships of the open system (src/craft/). Only that system is built, and the meshes of the
     * previous system are released. Models come from the factory (src/craft/factory.js, a module worker in
     * the browser): first the low level of detail of every station and ship, then the full model of what
     * comes near the camera (src/craft/detail.js). Ships of one class share their mesh and are drawn in one
     * instanced call. The economy of the system (src/craft/economy.js) runs while the system is open and
     * keeps its state for the rest of the visit; its seed changes with every run of the site. Far stations
     * and ships are points of light in the colour of their style, near ones are drawn whole, with running
     * lights, engine flames and the goods moving while a ship docks. */
    /** Stations, ships, threats and service traffic of the open system, in one frame. */
    drawStations(s, id, system) {
        const R = this.R,
            C = this.craft;
        this.factory ??= new CraftFactory();
        if (C.system !== id) this.openCraft(s, id, system);
        this.prepareModels();
        C.siteTime = s.time;
        C.hosts = new Map();
        const life = C.life.update(s.time);
        if (this.frontier && life.threats) this.fightIncursions(life, id, s.time);
        const frame = this.craftFrame(s, id, system, life),
            seen = this.craftInSight(frame),
            shadowKey = R.shadowKey;
        R.shadowKey = null;
        this.chooseModels(frame, seen);
        this.drawStationModels(frame, seen);
        const formations = this.drawShipModels(frame, seen);
        if (life.threats) this.drawThreats(frame);
        // Service traffic (1.57.0, src/craft/servizio.js): shuttles, barges, tugs with their containers, miners,
        // tankers and escorts drawn as 3D models, one instanced call per kind.
        if (C.list.length > 1) this.drawService(frame);
        // One instanced call for each class and level: the ships of a class differ only by place and heading.
        for (const [mesh, list] of formations) this.drawInstances('instances-' + mesh, mesh, list, frame.lightColor);
        this.drawGlows(frame.glows);
        frame.stats.glows = frame.glows.length / 8;
        R.shadowKey = shadowKey;
        this.craftStats = frame.stats;
    },

    /** Another system opens: its stations and ships take the place of the previous ones, and its economy goes on from
     * where it was. */
    openCraft(s, id, system) {
        const C = this.craft;
        this.releaseCraft();
        this.factory.clear();
        // The six stations and four ships of the catalogue, the stations of the grammar (1.43.0), its ships
        // (1.44.0) and the defence of the system (1.47.0).
        const entries = [
            ...systemCraft(id),
            ...systemExtras(id),
            ...systemShipExtras(id),
            ...systemDefence(id),
            ...systemDefenceShips(id)
        ];
        C.system = id;
        C.list = placeStations(system, entries, displayRadius).map((placement, k) => ({
            entry: placement.entry,
            placement,
            prefix: 'craft-' + k,
            levels: [null, null]
        }));
        C.models = entries
            .filter(e => e.kind === 'nave')
            .map((entry, j) => ({ entry, prefix: 'ship-' + j, levels: [null, null] }));
        C.sites = { time: null, hosts: new Map() };
        const site = place => this.craftSite(system, place, C.siteTime ?? s.time);
        this.lives ??= new Map();
        if (!this.lives.has(id))
            this.lives.set(
                id,
                new Economy({
                    stations: C.list.map(item => item.placement.entry),
                    ships: C.models.map(m => m.entry),
                    bodies: system.bodies.map(b => b.slot),
                    seed: SESSION ^ Math.imul(id + 1, 0x27d4eb2f),
                    time: s.time,
                    neighbours: this.neighbourNames(id),
                    position: place => site(place).position,
                    distance: (a, b) => {
                        const p = site(a).position,
                            q = site(b).position;
                        return Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);
                    }
                })
            );
        C.life = this.lives.get(id);
        C.lanes = null;
        C.serviceKey = null;
    },

    /** Asks the factory for the light models first, then for the detailed ones, and uploads those that are ready. */
    prepareModels() {
        const F = this.factory,
            items = [...this.craft.list, ...this.craft.models];
        for (const item of items) if (!item.levels[1]) F.want(item.entry, LOW_DETAIL);
        F.pump();
        for (const item of items)
            for (const level of [1, 0])
                if (!item.levels[level]) {
                    const m = F.take(item.entry, level ? LOW_DETAIL : 1);
                    if (m) this.uploadCraft(item, level, m);
                }
    },

    /** The Sciame della Frontiera (1.49.0): an incursion on this system is fought here, and its outcome goes back to the
     * front; the Cronaca della frontiera enters the news of the system. */
    fightIncursions(life, id, time) {
        const FR = this.frontier;
        for (const r of FR.raids)
            if (!r.settled && !r.live && r.system === id) {
                FR.goLive(r, time);
                life.threats.spawn('incursione', { n: r.n, raid: r, freed: FR.freedBy(r.arm, r.n) });
            }
        life.threats.onRaid = ev => {
            if (ev.raid) FR.settle(ev.raid, ev.outcome, ev.killed, ev.freed);
        };
        life.helpers = FR.freed.get(id) || 0;
        life.frontSeen ??= FR.serial;
        for (const e of FR.log) if (e.n > life.frontSeen) life.tell('Fronte: ' + e.text);
        life.frontSeen = FR.serial;
    },

    /** What the parts of a frame share: where things are, the glows collected along the way and the counters. */
    craftFrame(s, id, system, life) {
        const C = this.craft,
            F = this.factory,
            glows = [],
            spread = 2 * Math.tan(this.fov / 2);
        return {
            s,
            system,
            life,
            /** The position of a station, a body or a point of the system at the time of the frame. */
            site: place => this.craftSite(system, place, s.time),
            /** The radius around the star that the ships keep clear of. */
            avoid: system.starRadius * 2.2 + 1,
            lightColor: systemStarLight(id).map(v => v * 0.8),
            /** Size of one pixel at the distance `depth`, and at the point `p`. */
            pixelAt: depth => (depth * spread) / this.R.h,
            pixelOf: p => (Math.hypot(p[0] - this.eye[0], p[1] - this.eye[1], p[2] - this.eye[2]) * spread) / this.R.h,
            /** Glows are collected and drawn at the end in one instanced call, after every hull. */
            glows,
            glow: (p, r, tint, opacity) => glows.push(p[0], p[1], p[2], r, tint[0], tint[1], tint[2], opacity),
            stats: {
                stations: C.list.length,
                ships: life.ships.length,
                visitors: life.visitors.length,
                full: 0,
                low: 0,
                light: 0,
                triangles: 0,
                pending: F.pending(),
                worker: F.stats.worker
            }
        };
    },

    /** Where every station and ship is in this frame, with its size on the screen. */
    craftInSight({ s, life, site, avoid, pixelAt, glow }) {
        const R = this.R,
            C = this.craft,
            seen = [];
        C.list.forEach((item, k) => {
            const pos = site({ station: k }).position,
                xy = project(pos, this.vp, R.w, R.h);
            if (xy[2] <= 0) return;
            const pixel = pixelAt(xy[2]),
                size = item.placement.size * grown(life.stations[k]);
            seen.push({ item, k, pos, xy, pixel, size, apparent: size / pixel, min: 1.2 });
        });
        // Convoys from the neighbouring systems (1.46.0) appear and vanish beyond the gate with a flash.
        [...life.ships, ...life.visitors].forEach(ship => {
            const slot = C.models.findIndex(item => item.entry === ship.entry),
                item = C.models[slot],
                u = (s.time - ship.t0) / Math.max(1e-6, ship.t1 - ship.t0);
            const fade =
                    !ship.visitor || ship.phase !== 'travel'
                        ? 1
                        : Math.max(0.02, Math.min(1, (ship.task === 'arrivo' ? u : 1 - u) * 5)),
                size = (SHIP_SIZE[ship.entry.type] || ship.entry.drawn || 0.07) * fade;
            const pose = shipPose(ship, s.time, site, avoid),
                xy = project(pose.position, this.vp, R.w, R.h);
            if (xy[2] <= 0) return;
            const pixel = pixelAt(xy[2]);
            if (fade < 1) glow(pose.position, pixel * (3 + 9 * (1 - fade)), [0.75, 0.9, 1], 0.9 * (1 - fade));
            seen.push({ item, ship, slot, pose, xy, pixel, size, apparent: size / pixel, min: 1 });
        });
        return seen;
    },

    /** One level of detail each: full, light, or a glow without a model. */
    chooseModels({ stats }, seen) {
        const levels = chooseLevels(
            seen.map(o => {
                const low = o.item?.levels[1]?.triangles ?? 0;
                return { apparent: o.apparent, min: o.min, low, full: o.item?.levels[0]?.triangles ?? low / LOW_SHARE };
            }),
            this.R.sceneQuality
        );
        seen.forEach((o, n) => {
            const want = levels[n];
            if (want === 0 && o.item && !o.item.levels[0]) this.factory.want(o.item.entry, 1);
            o.model =
                want === 2 || !o.item
                    ? null
                    : want === 0
                      ? o.item.levels[0] || o.item.levels[1]
                      : o.item.levels[1] || o.item.levels[0];
            if (!o.model) stats.light++;
            else {
                stats[o.model === o.item.levels[0] ? 'full' : 'low']++;
                stats.triangles += o.model.triangles;
            }
        });
    },

    /** The lights of a hull: steady, blinking, or flames as long as the thrust. */
    drawLights({ s, glow }, m, mats, size, flame) {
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
                        : 0.15,
                f = l.flame ? flame : 1;
            if (f > 0.04)
                glow(p, ((l.size * size) / m.radius) * (l.flame ? f : 2.4), l.color, (l.flame ? 0.85 : 0.95) * on);
        }
    },

    drawStationModels(frame, seen) {
        const R = this.R,
            { s, life, lightColor, glow } = frame;
        for (const o of seen) {
            if (o.ship) continue;
            const { item, k, pos, xy, pixel, apparent, size } = o,
                pl = item.placement,
                state = life.stations[k],
                tint = CRAFT_TINTS[pl.entry.style];
            if (s.scene === 'system')
                this.projections.push({
                    type: 'craft',
                    index: k,
                    follow: { kind: 'station', k },
                    entry: pl.entry,
                    lines: stationReport(state),
                    active: state.producing,
                    ...xyToObj(xy),
                    r: Math.max(12, apparent * 1.3),
                    apparent,
                    position: pos,
                    worldRadius: size
                });
            if (apparent < 9 && s.scene !== 'system')
                glow(pos, pixel * 4.5, tint, 0.95 * Math.min(1, (9 - apparent) / 4));
            const m = o.model;
            if (!m) continue;
            const light = normal(pos.map(v => -v)),
                base = transform(...pos, size / m.radius, stationYaw(pl, s.time, pos)),
                mats = turning(m, base, s.time),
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
            // Flares and drills burn while the station produces.
            if (apparent >= 22 && R.sceneQuality !== 'low')
                this.drawLights(frame, m, mats, size, 0.35 + 0.65 * state.producing);
        }
    },

    /** The ships: engines, goods moving to and from the stations, trails. The hulls are left to one instanced call for
     * each model; the result holds the places for each mesh. */
    drawShipModels(frame, seen) {
        const R = this.R,
            groups = new Map(),
            { s, system, site, avoid, lightColor, glow } = frame;
        for (const o of seen) {
            if (!o.ship) continue;
            const { ship, pose, xy, pixel, apparent, size } = o,
                tint = CRAFT_TINTS[ship.entry.style];
            if (s.scene === 'system') {
                const back =
                    pose.thrust > 0.05
                        ? project(shipPose(ship, s.time - 1.5, site, avoid).position, this.vp, R.w, R.h)
                        : null;
                this.projections.push({
                    type: 'craft',
                    index: 100 + ship.id,
                    follow: { kind: 'ship', id: ship.id, visitor: !!ship.visitor },
                    entry: {
                        ...ship.entry,
                        name: ship.name,
                        ...(ship.visitor
                            ? {
                                  about:
                                      'Convoglio di linea fra ' +
                                      ship.origin +
                                      ' e questo sistema: consegna alla porta del sistema le merci importate e riparte con quelle esportate.'
                              }
                            : {})
                    },
                    lines: shipReport(ship, s.time, place => this.craftName(system, place)),
                    tail: back && back[2] > 0 ? [back[0], back[1]] : null,
                    ...xyToObj(xy),
                    r: Math.max(10, apparent * 1.4),
                    apparent,
                    position: pose.position,
                    worldRadius: size
                });
            }
            // Goods moving between a docked ship and its station.
            if (pose.docked && (ship.task === 'carica' || ship.task === 'scarica') && ship.cargo) {
                const a = ship.task === 'carica' ? pose.docked : pose.position,
                    b = ship.task === 'carica' ? pose.position : pose.docked,
                    c = RESOURCES[ship.cargo.res].color;
                for (let q = 0; q < 4; q++) {
                    const u = (s.time * 0.7 + q / 4) % 1,
                        p = a.map((v, i) => v + (b[i] - v) * u);
                    glow(p, Math.max(size * 0.18, pixel * 1.6), c, 0.8 * Math.sin(u * Math.PI));
                }
            }
            if (apparent < 6) {
                glow(pose.position, pixel * (2.4 + 1.6 * pose.thrust), tint, 0.55 + 0.4 * pose.thrust);
                if (pose.thrust > 0.05)
                    for (let q = 1; q <= 3; q++) {
                        const back = shipPose(ship, s.time - q * 0.45, site, avoid);
                        if (back.docked) break;
                        glow(back.position, pixel * (2.2 - q * 0.45), tint, (0.5 - q * 0.12) * pose.thrust);
                    }
            }
            const m = o.model;
            if (!m) continue;
            const scale = size / m.radius;
            if (m.ids.body) {
                const key = m.ids.body;
                let g = groups.get(key);
                if (!g) groups.set(key, (g = []));
                // Fighters and interceptors (1.47.0) fly in formation: the wingmen follow behind on either side.
                for (const [x, z] of WINGMEN.slice(0, ship.entry.wing || 1)) {
                    const f = pose.forward,
                        r =
                            Math.hypot(f[0], f[2]) > 1e-6
                                ? [f[2] / Math.hypot(f[0], f[2]), 0, -f[0] / Math.hypot(f[0], f[2])]
                                : [1, 0, 0];
                    g.push(
                        ...pose.position.map((v, i) => v + r[i] * x * size * 2.4 - f[i] * z * size * 2.4),
                        scale,
                        ...f,
                        0
                    );
                }
            }
            if (m.ids.spinning.length || (apparent >= 18 && R.sceneQuality !== 'low')) {
                const mats = turning(m, shipMatrix(pose.position, pose.forward, scale), s.time);
                for (const p of m.ids.spinning)
                    R.drawMesh(p.id, this.vp, mats[p.part], {
                        eye: this.eye,
                        light: normal(pose.position.map(v => -v)),
                        lightColor,
                        material: 10
                    });
                if (apparent >= 18 && R.sceneQuality !== 'low') this.drawLights(frame, m, mats, size, pose.thrust);
            }
        }
        return groups;
    },

    /** Draws a mesh once for each group of eight numbers of `list`; the buffer is made the first time and updated then. */
    drawInstances(key, mesh, list, lightColor) {
        this.sendInstances(key, mesh, list);
        this.R.drawMesh(mesh, this.vp, IDENTITY, {
            eye: this.eye,
            light: [0, 0, 0],
            lightColor,
            material: 10,
            instances: key,
            instanceMode: 5
        });
    },

    sendInstances(key, mesh, list) {
        const { instances } = this.craft,
            data = new Float32Array(list);
        if (instances.has(key)) this.R.updateInstances(key, data);
        else {
            this.R.makeInstances(key, mesh, data);
            instances.add(key);
        }
    },

    drawGlows(glows) {
        if (!glows.length) return;
        this.sendInstances('instances-glows', 'lowSphere', glows);
        this.R.drawMesh('lowSphere', this.vp, IDENTITY, {
            eye: this.eye,
            material: 17,
            instances: 'instances-glows',
            instanceMode: 6,
            blend: true
        });
    },

    /** Upload one level of a model; the mesh names carry the slot of the station or ship and the level. */
    uploadCraft(item, level, m) {
        const R = this.R,
            tag = item.prefix + '-' + level,
            ids = { body: null, spinning: [], field: null };
        if (m.body) {
            ids.body = tag + '-body';
            R.makeMesh(ids.body, m.body);
        }
        m.spinning.forEach((p, n) => {
            const id = tag + '-turn-' + n;
            R.makeMesh(id, p.mesh);
            ids.spinning.push({ id, part: p.part });
        });
        if (m.field) {
            ids.field = tag + '-field';
            R.makeMesh(ids.field, m.field);
        }
        item.levels[level] = {
            ids,
            parts: m.parts,
            lights: m.lights,
            radius: m.radius,
            triangles: m.triangles,
            recipe: m.recipe
        };
    },

    /** Release the meshes and instance sets of the open system. */
    releaseCraft() {
        const R = this.R,
            C = this.craft;
        for (const key of C.instances || []) R.deleteInstances(key);
        C.instances = new Set();
        for (const item of [...(C.list || []), ...(C.models || [])])
            for (const m of item.levels)
                if (m) {
                    if (m.ids.body) R.deleteMesh(m.ids.body);
                    m.ids.spinning.forEach(p => R.deleteMesh(p.id));
                    if (m.ids.field) R.deleteMesh(m.ids.field);
                }
    },

    /** Position and size of a station or a planet of the open system at `time`. */
    craftSite(system, place, time) {
        const C = this.craft;
        // A point in space: where a defence ship waits for a threat (1.48.0).
        if (place.point) return { position: place.point, radius: 0 };
        if (place.station !== undefined) {
            const pl = C.list[place.station].placement;
            return {
                position: stationPosition(pl, time, slot => this.craftHost(system, slot, time)),
                radius: pl.size * grown(C.life?.stations[place.station])
            };
        }
        // Beyond the gate: the convoys of the neighbouring systems come and go from three points past it.
        if (place.beyond !== undefined) {
            const gate = C.list.findIndex(item => item.entry.type === 'porta'),
                g = gate < 0 ? [40, 0, 0] : this.craftSite(system, { station: gate }, time).position,
                a = Math.atan2(g[2], g[0]) + (place.beyond - 1) * 0.35;
            return {
                position: [g[0] + Math.cos(a) * 20, g[1] + (place.beyond - 1) * 2, g[2] + Math.sin(a) * 20],
                radius: 0
            };
        }
        const body = system.bodies.find(b => b.slot === place.body);
        return { position: this.craftHost(system, place.body, time), radius: displayRadius(body) };
    },

    /** Names of the three systems nearest to `id` in the galaxy, where its convoys come from. */
    neighbourNames(id) {
        const all = this.systems || [],
            me = all[id];
        if (!me) return ['un sistema vicino'];
        const d = o =>
            (o.position[0] - me.position[0]) ** 2 +
            (o.position[1] - me.position[1]) ** 2 +
            (o.position[2] - me.position[2]) ** 2;
        return all
            .filter(o => o !== me)
            .sort((a, b) => d(a) - d(b))
            .slice(0, 3)
            .map(o => o.name);
    },

    craftHost(system, slot, time) {
        const C = this.craft,
            key = slot + ':' + time;
        if (C.hosts?.has(key)) return C.hosts.get(key);
        const p = bodyAtTime(
            system.bodies.find(b => b.slot === slot),
            time
        ).position;
        if (C.hosts && C.hosts.size < 400) C.hosts.set(key, p);
        return p;
    },

    /** Name of a place for the ship reports. */
    craftName(system, place) {
        if (place.point) return 'punto di intercettazione';
        if (place.station !== undefined) return this.craft.list[place.station].placement.entry.name;
        if (place.beyond !== undefined) return 'fuori dal sistema';
        const body = system.bodies.find(b => b.slot === place.body);
        return 'corpo ' + (body.slot + 1) + ' (' + body.profile.name.toLowerCase() + ')';
    }
};
