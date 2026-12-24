/** The followed object: its frame for the camera and the numbers of «Che cosa succede». */
import { RESOURCES } from '../../craft/economy.js';
import { CRAFT_BY_ID } from '../../craft/registry.js';
import { SERVICE_NAMES, servicePose } from '../../craft/servizio.js';
import { SHIP_SIZE, shipPose } from '../../craft/traffic.js';
import { planetPhysics } from '../../worlds/planet-physics.js';
import { planetGenomes } from '../../worlds/surface.js';
import { cometState, meteorShowers, ringOmega, showerState, visViva, years } from '../comete.js';
import { bodyAtTime, systemArchitecture } from '../systems.js';
import { CHAIN_IDS, displayRadius, TASKS } from './constants.js';
import { minorBodies } from './meshes.js';

/** Layout of the follow mode (1.58.0) on a screen of w × h pixels: the panel «Che cosa succede» and the point
 * of the screen where the followed object sits, between the title and the panel on phones, between the list
 * of units and the panel on wide screens. */
export function followFrame(w, h) {
    // Short phones hide the title of the page while following, so the object has the band under the menu.
    if (w < 850) {
        const top = h < 700 ? 100 : 175,
            ph = Math.round(Math.max(200, Math.min(320, h - 100 - top - (h < 700 ? 110 : 180))));
        return { panel: { x: 18, y: h - 100 - ph, w: w - 36, h: ph }, top, center: [w / 2, (top + h - 100 - ph) / 2] };
    }
    const ph = Math.min(560, h - 360);
    return {
        panel: { x: w - 337, y: 245, w: 304, h: ph },
        top: 235,
        center: [(300 + w - 337) / 2, (235 + h - 115) / 2]
    };
}

let physics = null;

/** Identity of a followed object, for the camera transition. */
export function followKey(f) {
    return f.kind + ':' + (f.k ?? f.id ?? f.slot ?? '') + (f.visitor ? 'v' : '');
}

export const followMethods = {
    /** The object followed by the camera in the open system (1.58.0), resolved at `s.time`: its position and
     * radius for the camera, and the subject of the panel «Che cosa succede» (src/craft/succede.js). Null
     * when the object has left the scene: a ship gone beyond the gate, a plan of the service traffic made
     * again for a new quality. */
    followSubject(s) {
        const f = s.follow,
            id = s.system,
            system = this.systems[id];
        if (!f || !system) return null;
        minorBodies(system);
        const arch = systemArchitecture(id),
            star = arch.star;
        if (f.kind === 'star')
            return {
                kind: 'star',
                position: [0, 0, 0],
                radius: system.starRadius,
                subject: {
                    kind: 'star',
                    name: `Stella di «${system.name}»`,
                    spt: star.spt,
                    teff: star.teff,
                    L: star.luminosity,
                    R: star.radius,
                    M: star.mass
                }
            };
        if (f.kind === 'comet') {
            const c = system.comets?.[f.k];
            if (!c) return null;
            const st = cometState(c, s.time, system.map, star),
                act = st.activity,
                M = star.mass;
            return {
                kind: 'comet',
                position: st.position,
                radius: Math.max(0.12, 0.05 + 0.22 * Math.sqrt(act)),
                subject: {
                    kind: 'comet',
                    name: c.name,
                    r: st.r,
                    q: c.q,
                    Q: c.Q,
                    a: c.a,
                    e: c.e,
                    years: years(c.a, M),
                    v: st.v,
                    vq: visViva(c.q, c.a, M),
                    vQ: visViva(c.Q, c.a, M),
                    activity: act,
                    flux: st.flux,
                    ract: st.ract,
                    ion: act > 0 ? 0.4 + 7 * act ** 0.7 : 0,
                    dust: act > 0 ? 0.3 + 5 * act ** 0.7 : 0,
                    retro: c.inclination > Math.PI / 2,
                    L: star.luminosity,
                    M
                }
            };
        }
        if (f.kind === 'belt') {
            const b = system.belts?.[f.k];
            if (!b) return null;
            const mid = (b.inner + b.outer) / 2,
                a = f.angle + ringOmega(b, mid) * s.time;
            return {
                kind: 'belt',
                position: [Math.cos(a) * mid, 0, Math.sin(a) * mid],
                radius: (b.outer - b.inner) / 2,
                subject: {
                    kind: 'belt',
                    name: b.name,
                    icy: b.kind === 'ghiacciata',
                    aIn: b.aIn,
                    aOut: b.aOut,
                    M: star.mass,
                    count: b.count,
                    inner: b.inner,
                    outer: b.outer,
                    laps: b.rings.map(r => (2 * Math.PI) / r.omega)
                }
            };
        }
        if (f.kind === 'planet') {
            const body = system.bodies.find(b => b.slot === f.slot);
            if (!body) return null;
            const unit = Number.isInteger(body.index) ? body.index : null,
                card = unit === null ? null : (physics ??= planetPhysics())[unit];
            const genome = unit === null ? null : planetGenomes()[unit]?.atmosphere,
                atm =
                    card && genome
                        ? {
                              pressure: card.pressure,
                              tau: card.tau,
                              teq: card.teq,
                              ts: card.ts,
                              greenhouse: card.greenhouse,
                              albedo: card.albedo,
                              exosphere: card.exosphere,
                              sky: genome.sky,
                              haze: genome.haze,
                              clouds: genome.clouds
                          }
                        : null;
            // Meteor showers (1.60.0): the streams of the comets this planet crosses, computed once per system.
            system.showers ??= meteorShowers(system, system.comets || [], system.map);
            const showers = (system.showers.get(body.slot) || []).map(sh => ({
                    ...sh,
                    ...showerState(body, sh, s.time)
                })),
                air = atm ? !atm.exosphere : !!body.profile.atmosphere;
            return {
                kind: 'planet',
                position: bodyAtTime(body, s.time).position,
                radius: displayRadius(body),
                subject: {
                    kind: 'planet',
                    name: body.profile.name,
                    a: body.a,
                    M: star.mass,
                    L: star.luminosity,
                    teff: star.teff,
                    atm,
                    air,
                    showers,
                    unit: unit === null ? null : { index: unit }
                }
            };
        }
        const C = this.craft;
        if (C.system !== id || !C.life) return null;
        const life = C.life,
            site = place => this.craftSite(system, place, s.time),
            avoid = system.starRadius * 2.2 + 1;
        const moving = k => {
            const a = this.craftSite(system, { station: k }, s.time).position,
                b = this.craftSite(system, { station: k }, s.time - 1).position;
            return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
        };
        const res = (r, amount) => ({ name: RESOURCES[r].name, unit: RESOURCES[r].unit, amount });
        if (f.kind === 'station') {
            const item = C.list[f.k],
                state = life.stations[f.k];
            if (!item || !state) return null;
            const e = item.entry,
                make = Object.entries(state.make)
                    .filter(([r]) => r !== 'equipaggi')
                    .map(([r, rate]) => ({ ...res(r), rate, stock: state.stock[r] || 0, cap: state.cap[r] || 0 }));
            const use = Object.entries(state.use)
                .filter(([r, rate]) => rate > 0 && r !== 'equipaggi')
                .map(([r, rate]) => ({ ...res(r), rate, stock: state.stock[r] || 0 }));
            const gate =
                e.type === 'porta'
                    ? { imports: Object.keys(state.imports || {}).length, exports: Object.keys(state.use).length }
                    : null;
            return {
                kind: 'station',
                position: site({ station: f.k }).position,
                radius: site({ station: f.k }).radius,
                subject: {
                    kind: 'station',
                    name: e.name,
                    typeName: e.typeName || e.name,
                    style: e.style,
                    process: state.process,
                    level: state.level,
                    make,
                    use: gate ? [] : use,
                    producing: state.producing,
                    missing: (state.missing || []).map(r => RESOURCES[r].name),
                    gate,
                    frameSpeed: moving(f.k),
                    chain: CHAIN_IDS.has(e.id),
                    catalog: CRAFT_BY_ID.has(e.id) ? e.id : null
                }
            };
        }
        if (f.kind === 'ship') {
            const ship = (f.visitor ? life.visitors : life.ships).find(x => x.id === f.id);
            if (!ship) return null;
            const pose = shipPose(ship, s.time, site, avoid),
                size = SHIP_SIZE[ship.entry.type] || ship.entry.drawn || 0.07,
                name = place =>
                    place?.beyond !== undefined && ship.visitor ? ship.origin : this.craftName(system, place);
            const base = {
                kind: 'ship',
                name: ship.name,
                typeName: ship.entry.typeName || ship.entry.name,
                style: ship.entry.style,
                visitor: !!ship.visitor,
                cargo: ship.cargo ? res(ship.cargo.res, ship.cargo.amount) : null,
                capacity: ship.cls?.capacity || 0,
                left: ship.t1 - s.time,
                catalog: CRAFT_BY_ID.has(ship.entry.id) ? ship.entry.id : null
            };
            if (ship.phase === 'travel') {
                // The length of the path, sampled along the arc of the trip as it stands now.
                const arc = (a, b, n) => {
                    let L = 0,
                        q = null;
                    for (let i = 0; i <= n; i++) {
                        const p = shipPose(ship, a + ((b - a) * i) / n, site, avoid).position;
                        if (q) L += Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);
                        q = p;
                    }
                    return L;
                };
                const now = Math.min(ship.t1, Math.max(ship.t0, s.time));
                return {
                    kind: 'ship',
                    position: pose.position,
                    radius: size,
                    subject: {
                        ...base,
                        travel: true,
                        from: name(ship.from),
                        to: name(ship.to),
                        L: arc(ship.t0, ship.t1, 32),
                        rem: arc(now, ship.t1, 24),
                        T: ship.t1 - ship.t0
                    }
                };
            }
            return {
                kind: 'ship',
                position: pose.position,
                radius: size,
                subject: {
                    ...base,
                    travel: false,
                    where: name(ship.at),
                    task: TASKS[ship.task] || 'Sosta',
                    frameSpeed: ship.at?.station !== undefined ? moving(ship.at.station) : 0
                }
            };
        }
        if (f.kind === 'service') {
            const v = C.serviceKey === f.plan ? C.service?.[f.id] : null;
            if (!v) return null;
            const ctx = {
                ...C.serviceCtx,
                station: k => site({ station: k }),
                stationAt: (k, t) => this.craftSite(system, { station: k }, t)
            };
            const p = servicePose(v, s.time, ctx);
            if (!p.visible) return null;
            const q = servicePose(v, s.time - 1, ctx),
                speed = Math.hypot(...p.position.map((x, i) => x - q.position[i]));
            return {
                kind: 'service',
                position: p.position,
                radius: p.size,
                subject: {
                    kind: 'service',
                    serviceKind: v.kind,
                    role: v.role,
                    name: `${SERVICE_NAMES[v.kind]} ${v.id + 1}`,
                    typeName: 'Traffico di servizio',
                    facts: p.facts,
                    speed
                }
            };
        }
        return null;
    }
};
