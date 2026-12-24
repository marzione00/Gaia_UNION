/** The threats to a system: flares, swarms of rock, rogue asteroids and the defence that meets them, with the free
 * drones settled in it. The incursions of the frontier are in raid.js. */

import { THREAT, Threats } from '../../craft/threats.js';
import { shipPose } from '../../craft/traffic.js';
import { project, TAU, transform } from '../../renderer/math.js';
import { freeMesh } from './constants.js';
import { minorLanes, normal, xyToObj } from './meshes.js';

const HOT = [1, 0.72, 0.45],
    BEAM = [1, 0.38, 0.24],
    SHIELD = [0.45, 0.8, 1];

/** A number between -0.5 and 0.5, always the same for the same pair. */
export const scatter = (a, b) => {
    const v = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453;
    return v - Math.floor(v) - 0.5;
};

export const threatsMethods = {
    /** Natural threats (1.48.0): fragments of a swarm and rogue asteroids on their way, the beams of the ships and
     * stations that destroy them, the flash of what gets through, and the front of a flare with the shield around a
     * shield generator. */
    drawThreats(frame) {
        const { s, life, site, lightColor, stats } = frame,
            now = s.time;
        this.drones = [];
        this.freeDrones = [];
        for (const ev of life.threats.active) {
            if (now < ev.t0 || now > ev.tEnd) continue;
            if (ev.kind === 'brillamento') {
                this.drawFlare(ev, frame);
                continue;
            }
            const target = site({ station: ev.target }).position;
            if (ev.kind === 'incursione') this.drawRaid(ev, target, frame);
            else this.drawSwarm(ev, target, frame);
        }
        stats.threats = life.threats.active.length;
        if (life.helpers && this.craft.list.length > 1) this.placeFreeDrones(frame);
        if (this.freeDrones.length) {
            if (!this.freeReady) {
                this.R.makeMesh('free-drone', freeMesh());
                this.freeReady = true;
            }
            this.drawInstances('instances-free', 'free-drone', this.freeDrones, lightColor);
        }
        if (this.drones.length) this.drawInstances('instances-drones', 'swarm-drone', this.drones, lightColor);
    },

    drawFlare(ev, { s, system, site, glow, pixelOf }) {
        const C = this.craft,
            now = s.time;
        const age = now - ev.t0,
            fade = 1 - age / (ev.tEnd - ev.t0),
            r = age * THREAT.flare.speed;
        glow([0, 0, 0], system.starRadius * (3 + 2 * Math.sin(age * 3) ** 2), [1, 0.85, 0.55], 0.55 * fade);
        if (r < 90)
            for (let q = 0; q < 96; q++) {
                const a = (q / 96) * TAU,
                    p = [Math.cos(a) * r, Math.sin(a * 5 + age) * 0.15, Math.sin(a) * r];
                glow(p, pixelOf(p) * 3, [1, 0.8, 0.5], 0.75 * Math.max(0, 1 - r / 90));
            }
        if (ev.shields)
            for (const item of C.list)
                if (item.entry.works === 'difesa-scudo') {
                    const c = site({ station: C.list.indexOf(item) }).position;
                    for (let q = 0; q < 40; q++) {
                        const a = (q / 40) * TAU,
                            p = [
                                c[0] + Math.cos(a) * THREAT.flare.cover,
                                c[1],
                                c[2] + Math.sin(a) * THREAT.flare.cover
                            ];
                        glow(p, pixelOf(p) * 1.8, SHIELD, (0.25 + 0.1 * Math.sin(now * 4 + q)) * fade);
                    }
                }
    },

    /** A swarm of fragments or a rogue asteroid, from its appearance to the impact. */
    drawSwarm(ev, target, frame) {
        this.drawFragments(ev, target, frame);
        this.drawBeams(ev, target, frame);
        this.drawImpact(ev, target, frame);
        this.markThreat(ev, target, frame);
    },

    drawFragments(ev, target, { s, glow, pixelOf }) {
        const R = this.R,
            now = s.time,
            rock = ev.kind === 'asteroide';
        for (let j = 0; j < ev.n; j++) {
            const kill = ev.kills.find(k => k.j === j);
            if (kill && now >= kill.t) {
                const c = Threats.fragment(ev, j, kill.t, target),
                    age = now - kill.t;
                if (age < 0.7) glow(c, pixelOf(c) * (rock ? 7 : 4), [1, 0.88, 0.65], 0.95 * (1 - age / 0.7));
                if (rock && age < 4)
                    for (let q = 0; q < 10; q++) {
                        const p = [
                            c[0] + scatter(q, 1) * age * 1.3,
                            c[1] + scatter(q, 2) * age * 0.6,
                            c[2] + scatter(q, 3) * age * 1.3
                        ];
                        glow(p, pixelOf(p) * 1.6, HOT, 0.8 * (1 - age / 4));
                    }
                continue;
            }
            if (now >= ev.tImpact) continue;
            const p = Threats.fragment(ev, j, now, target);
            if (rock) {
                R.drawMesh('lowSphere', this.vp, transform(...p, 0.13, now * 0.7), {
                    eye: this.eye,
                    light: normal(p.map(v => -v)),
                    material: 12,
                    texture: this.textures?.moon
                });
                glow(p, pixelOf(p) * 2.5, HOT, 0.35);
            } else glow(p, Math.max(0.02, pixelOf(p) * 2.2), HOT, 0.9);
            for (const back of [0.35, 0.7]) {
                const q = Threats.fragment(ev, j, now - back, target);
                glow(q, pixelOf(q) * (rock ? 2.2 : 1.6), HOT, (rock ? 0.45 : 0.35) * (1 - back));
            }
        }
    },

    /** The beams of the ships and stations that destroy a fragment, in the last nine tenths of a second. */
    drawBeams(ev, target, { s, life, site, avoid, glow, pixelOf }) {
        const now = s.time;
        for (const k of ev.kills)
            if (now > k.t - 0.9 && now < k.t) {
                const ship = k.by.ship !== undefined ? life.ships[k.by.ship] : null,
                    from = ship ? shipPose(ship, now, site, avoid).position : site({ station: k.by.station }).position,
                    to = Threats.fragment(ev, k.j, now, target),
                    on = 0.55 + 0.45 * Math.sin(now * 40 + k.j);
                for (let q = 0; q < 8; q++) {
                    const p = from.map((v, i) => v + ((to[i] - v) * (q + 0.5)) / 8);
                    glow(p, pixelOf(p) * 1.3, BEAM, 0.8 * on);
                }
            }
    },

    drawImpact(ev, target, { s, glow, pixelOf }) {
        const now = s.time;
        if (ev.hits > 0 && now >= ev.tImpact && now < ev.tImpact + 3) {
            const age = now - ev.tImpact;
            glow(target, pixelOf(target) * (6 + 5 * age), [1, 0.6, 0.3], 0.85 * (1 - age / 3));
            for (let q = 0; q < 8; q++) {
                const p = [
                    target[0] + scatter(q, ev.id) * age,
                    target[1] + scatter(q, ev.id + 1) * age * 0.5,
                    target[2] + scatter(q, ev.id + 2) * age
                ];
                glow(p, pixelOf(p) * 1.5, HOT, 0.7 * (1 - age / 3));
            }
        }
    },

    markThreat(ev, target, { s }) {
        const R = this.R,
            C = this.craft,
            now = s.time,
            rock = ev.kind === 'asteroide';
        // A threat on its way can be pointed at: where it goes, when it strikes, what the defence is doing.
        if (s.scene === 'system' && now < ev.tImpact) {
            const p = Threats.fragment(ev, 0, now, target),
                xy = project(p, this.vp, R.w, R.h);
            if (xy[2] > 0) {
                const left = Math.max(0, Math.ceil(ev.tImpact - now)),
                    done = ev.kills.filter(k => k.t <= now).length,
                    name = C.list[ev.target].entry.name;
                const second = rock
                    ? done
                        ? 'Distrutto dalla difesa'
                        : ev.defenders.length
                          ? `${ev.defenders.length} ${ev.defenders.length > 1 ? 'navi' : 'nave'} in volo per fermarlo`
                          : 'Nessuna nave in volo'
                    : `${ev.n} frammenti, ${done} distrutti`;
                this.projections.push({
                    type: 'craft',
                    index: 5000 + ev.id,
                    entry: {
                        name: ev.name,
                        kind: 'minaccia',
                        style: 'minaccia',
                        typeName: 'Minaccia naturale',
                        about: rock
                            ? 'Roccia vagante: per distruggerla serve una nave dalla fregata in su, o una fortezza vicina.'
                            : 'Nube di frammenti di roccia e ghiaccio: la flotta la aspetta lungo la rotta.'
                    },
                    lines: [`Verso ${name}`, left > 0 ? `Impatto fra ${left} s · ${second}` : second],
                    ...xyToObj(xy),
                    r: 14,
                    apparent: 1,
                    position: p,
                    worldRadius: 0.1
                });
            }
        }
    },

    /** Free drones (1.50.0) settled in the system fly between the stations, up to sixteen in sight. */
    placeFreeDrones({ s, life, site }) {
        const C = this.craft,
            now = s.time,
            lanes = (C.lanes ??= minorLanes(C.list.map((_, k) => site({ station: k }).position)));
        for (let i = 0; i < Math.min(16, life.helpers); i++) {
            const [a, b] = lanes[i % lanes.length],
                pa = site({ station: a }).position,
                pb = site({ station: b }).position,
                run = now * 0.03 + i * 0.37,
                back = Math.floor(run) % 2,
                u = run % 1,
                w = back ? 1 - u : u,
                p = pa.map((v, q) => v + (pb[q] - v) * w + (q === 1 ? 0.25 + Math.sin(w * Math.PI) * 0.4 : 0)),
                f = normal(pb.map((v, q) => (v - pa[q]) * (back ? -1 : 1)));
            this.freeDrones.push(p[0], p[1], p[2], 0.05, f[0], f[1], f[2], 0);
        }
    }
};
