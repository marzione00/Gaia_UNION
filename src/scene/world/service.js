/** The service traffic of a system (1.57.0, src/craft/servizio.js): shuttles, barges, tugs, miners, tankers, escorts. */
import {
    planService,
    SERVICE_ABOUT,
    SERVICE_KINDS,
    SERVICE_NAMES,
    SERVICE_SIZE,
    serviceMesh,
    servicePose
} from '../../craft/servizio.js';
import { shipPose } from '../../craft/traffic.js';
import { project } from '../../renderer/math.js';
import { ringOmega } from '../comete.js';
import { SERVICE_LIGHT } from './constants.js';
import { minorBodies, xyToObj } from './meshes.js';

export const serviceMethods = {
    drawService(frame) {
        const plan = this.planService(frame),
            context = this.serviceContext(frame);
        this.drawServiceCraft(frame, plan, context);
    },

    /** The plan follows the stations, their levels and the graphics quality. */
    planService({ s, system, life, site }) {
        const R = this.R,
            C = this.craft;
        minorBodies(system);
        const kinds = C.list.map((item, k) => ({
                type: item.entry.type === 'porta' ? 'porta' : item.entry.works || item.entry.type,
                level: life.stations[k]?.level || 1
            })),
            key = R.sceneQuality + ':' + kinds.map(x => x.level).join('');
        if (C.serviceKey !== key) {
            C.service = planService({
                stations: kinds,
                points: C.list.map((_, k) => site({ station: k }).position),
                belt: system.miningBelt ? { inner: system.miningBelt.inner, outer: system.miningBelt.outer } : null,
                quality: R.sceneQuality,
                time: s.time
            });
            C.serviceKey = key;
        }
        if (!this.serviceReady) {
            for (const k of SERVICE_KINDS) R.makeMesh('service-' + k, serviceMesh(k));
            this.serviceReady = true;
        }
        return C.service;
    },

    /** What the service craft need to know of the system: stations, docked ships, convoys, belt. */
    serviceContext({ s, system, life, site, avoid }) {
        const C = this.craft;
        const docked = [],
            visitors = [];
        for (const ship of life.ships)
            if (ship.phase !== 'travel') {
                const p = shipPose(ship, s.time, site, avoid);
                docked.push({
                    id: ship.id,
                    at: ship.at?.station ?? -1,
                    position: p.position,
                    forward: p.forward,
                    name: ship.name,
                    t0: ship.t0,
                    t1: ship.t1
                });
            }
        for (const ship of life.visitors) {
            const p = shipPose(ship, s.time, site, avoid);
            visitors.push({
                id: ship.id,
                position: p.position,
                forward: p.forward,
                name: ship.name,
                docked: ship.phase !== 'travel'
            });
        }
        const ctx = {
            station: k => site({ station: k }),
            stationAt: (k, t) => this.craftSite(system, { station: k }, t),
            names: C.list.map(item => item.entry.name),
            docked,
            visitors,
            belt: system.miningBelt
                ? {
                      omega: r => ringOmega(system.miningBelt, r),
                      au: r => system.map.toAU(r),
                      mass: system.star.mass,
                      icy: system.miningBelt.kind === 'ghiacciata'
                  }
                : null
        };
        C.serviceCtx = { names: ctx.names, docked, visitors, belt: ctx.belt };
        return ctx;
    },

    drawServiceCraft({ s, lightColor, glow, pixelAt, stats }, plan, ctx) {
        const R = this.R,
            C = this.craft;
        const sets = Object.fromEntries(SERVICE_KINDS.map(k => [k, []]));
        let count = 0;
        for (const v of plan) {
            const p = servicePose(v, s.time, ctx);
            if (!p.visible) continue;
            const xy = project(p.position, this.vp, R.w, R.h);
            if (xy[2] <= 0) continue;
            const pixel = pixelAt(xy[2]),
                apparent = p.size / pixel;
            sets[v.kind].push(...p.position, p.size, ...p.forward, 0);
            count++;
            if (p.tow) {
                sets.container.push(...p.tow.position, SERVICE_SIZE.container, ...p.tow.forward, 0);
                count++;
            }
            // A running light keeps the far craft visible; engines while moving, mining beams towards the rock,
            // refuelling hoses and the inspection light of the maintenance pods.
            if (apparent < 6)
                glow(p.position, pixel * 2.6, SERVICE_LIGHT[v.kind], 0.95 * Math.min(1, (6 - apparent) / 3));
            if (p.moving)
                glow(
                    p.position.map((x, i) => x - p.forward[i] * p.size * 1.1),
                    Math.max(p.size * 0.45, pixel * 1.1),
                    v.kind === 'scorta' ? [1, 0.62, 0.28] : [0.55, 0.8, 1],
                    0.65
                );
            for (const [ends, tint] of [
                [p.beam, [1, 0.7, 0.35]],
                [p.link, [0.6, 1, 0.7]],
                [p.scan, [0.8, 0.92, 1]]
            ])
                if (ends)
                    for (let q = 0; q < 3; q++) {
                        const u = (s.time * 1.4 + q / 3) % 1,
                            c = ends[0].map((x, i) => x + (ends[1][i] - x) * u);
                        glow(c, Math.max(p.size * 0.22, pixel * 1.1), tint, 0.7 * Math.sin(u * Math.PI));
                    }
            if (s.scene === 'system') {
                const back = p.moving ? project(servicePose(v, s.time - 1.5, ctx).position, this.vp, R.w, R.h) : null;
                this.projections.push({
                    type: 'craft',
                    index: 20000 + v.id,
                    follow: { kind: 'service', id: v.id, plan: C.serviceKey },
                    entry: {
                        name: `${SERVICE_NAMES[v.kind]} ${v.id + 1}`,
                        kind: 'servizio',
                        style: v.kind === 'scorta' ? 'difesa' : 'civile',
                        typeName: SERVICE_NAMES[v.kind],
                        about: SERVICE_ABOUT[v.kind]
                    },
                    lines: p.lines,
                    tail: back && back[2] > 0 ? [back[0], back[1]] : null,
                    ...xyToObj(xy),
                    r: Math.max(8, apparent * 1.4),
                    apparent,
                    position: p.position,
                    worldRadius: p.size
                });
            }
        }
        for (const k of SERVICE_KINDS)
            if (sets[k].length) this.drawInstances('instances-service-' + k, 'service-' + k, sets[k], lightColor);
        stats.service = count;
        stats.minor = count;
    }
};
