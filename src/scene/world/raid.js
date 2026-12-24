/** The raids of the frontier: pirates, defenders and their fire. */
import { THREAT, Threats } from '../../craft/threats.js';
import { shipPose } from '../../craft/traffic.js';
import { project, TAU, transform } from '../../renderer/math.js';
import { FREE_CORE } from './constants.js';
import { droneMesh, normal, xyToObj } from './meshes.js';
import { scatter } from './threats.js';

export const raidMethods = {
    /** An incursion of the Sciame (1.49.0): drones growing like crystals at their rock, flying to the target
     * with their spines forward, the beams of the defence and the flashes of the drones it destroys, the
     * drones on board the converted station and their return to dust. Drones go to `this.drones` for one
     * instanced call. */
    drawRaid(ev, target, { s, life, site, avoid, glow, pixelOf }) {
        const R = this.R,
            C = this.craft,
            now = s.time,
            name = C.list[ev.target].entry.name,
            CYAN = [0.45, 0.95, 1],
            DUST = [0.6, 0.7, 0.8],
            size = 0.06;
        if (!this.droneReady) {
            R.makeMesh('swarm-drone', droneMesh());
            this.droneReady = true;
        }
        this.drones ??= [];
        // The incursion can be pointed at while the drones grow, fly or sit on board.
        if (s.scene === 'system' && now < ev.tImpact + THREAT.raid.attach && (now < ev.tImpact || ev.hits > 0)) {
            const p = now < ev.tImpact ? Threats.fragment(ev, 0, now, target) : target,
                xy = project(p, this.vp, R.w, R.h),
                done = ev.kills.filter(k => k.t <= now).length;
            const line =
                now < ev.tLaunch
                    ? `Crescono ${ev.n} droni · partenza fra ${Math.ceil(ev.tLaunch - now)} s`
                    : now < ev.tImpact
                      ? `Impatto fra ${Math.ceil(ev.tImpact - now)} s · ${ev.n} droni, ${done} distrutti`
                      : `Conversione: ${ev.hits} ${ev.hits > 1 ? 'droni' : 'drone'} a bordo`;
            if (xy[2] > 0)
                this.projections.push({
                    type: 'craft',
                    index: 5000 + ev.id,
                    entry: {
                        name: ev.name,
                        kind: 'minaccia',
                        style: 'minaccia',
                        typeName: 'Sciame della Frontiera',
                        about: 'Sonde che si replicano con la materia degli asteroidi e la trasformano in substrato di calcolo.'
                    },
                    lines: [`Verso ${name}`, line],
                    ...xyToObj(xy),
                    r: 14,
                    apparent: 1,
                    position: p,
                    worldRadius: 0.1
                });
        }
        const put = (p, f, sc) => this.drones.push(p[0], p[1], p[2], sc, f[0], f[1], f[2], 0),
            dir = normal(ev.at.map((v, i) => v - ev.from[i]));
        if (now < ev.tLaunch) {
            // Growth at the rock: the drones swell from nothing, with a cold glow.
            const g = Math.max(0.05, (now - ev.t0) / (ev.tLaunch - ev.t0));
            R.drawMesh('lowSphere', this.vp, transform(...ev.from, 0.28, now * 0.2), {
                eye: this.eye,
                light: normal(ev.from.map(v => -v)),
                material: 12,
                texture: this.textures?.moon
            });
            glow(ev.from, pixelOf(ev.from) * (4 + 3 * Math.sin(now * 3) ** 2), CYAN, 0.45);
            for (let j = 0; j < ev.n; j++) {
                const p = Threats.fragment(ev, j, now, target);
                put(p, dir, size * g);
            }
            return;
        }
        const hits = [],
            port = site({
                station: Math.max(
                    0,
                    C.list.findIndex(item => item.entry.type === 'porto')
                )
            }).position;
        for (let j = 0; j < ev.n; j++) {
            const kill = ev.kills.find(k => k.j === j),
                free = ev.frees?.find(f => f.j === j);
            // Reached by the key: a green flash, then the drone turns pale and flies to the port.
            if (free && now >= free.t) {
                const c = Threats.fragment(ev, j, free.t, target),
                    age = now - free.t;
                if (age < 0.8) glow(c, pixelOf(c) * 4, FREE_CORE, 0.9 * (1 - age / 0.8));
                if (age < 20) {
                    const u = age / 20,
                        p = c.map((v, i) => v + (port[i] - v) * u);
                    (this.freeDrones ??= []).push(
                        p[0],
                        p[1],
                        p[2],
                        size,
                        ...normal(port.map((v, i) => v - c[i] + 1e-6)),
                        0
                    );
                }
                continue;
            }
            if (kill && now >= kill.t) {
                const c = Threats.fragment(ev, j, kill.t, target),
                    age = now - kill.t;
                if (age < 0.7) glow(c, pixelOf(c) * 4.5, [0.8, 1, 1], 0.95 * (1 - age / 0.7));
                if (age < 3)
                    for (let q = 0; q < 6; q++) {
                        const p = [
                            c[0] + scatter(q, j) * age,
                            c[1] + scatter(q, j + 1) * age * 0.5,
                            c[2] + scatter(q, j + 2) * age
                        ];
                        glow(p, pixelOf(p) * 1.3, DUST, 0.6 * (1 - age / 3));
                    }
                continue;
            }
            if (now < ev.tImpact) {
                const p = Threats.fragment(ev, j, now, target),
                    q = Threats.fragment(ev, j, now - 0.4, target);
                put(p, normal(p.map((v, i) => v - q[i])), size);
                glow(q, pixelOf(q) * 1.5, CYAN, 0.35);
            } else hits.push(j);
        }
        // On board: the drones circle the station until they return to dust.
        const end = ev.tImpact + THREAT.raid.attach;
        hits.forEach((j, n) => {
            const a = now * 0.8 + (n * TAU) / hits.length,
                r = 0.32 + 0.05 * Math.sin(now * 2 + n),
                p = [target[0] + Math.cos(a) * r, target[1] + Math.sin(now + n) * 0.08, target[2] + Math.sin(a) * r];
            if (now < end) put(p, [-Math.sin(a), 0, Math.cos(a)], size * 0.8);
            else if (now < end + 4) {
                const age = now - end;
                for (let q = 0; q < 4; q++) {
                    const d = [
                        p[0] + scatter(q, n) * age * 0.6,
                        p[1] + scatter(q, n + 3) * age * 0.3,
                        p[2] + scatter(q, n + 5) * age * 0.6
                    ];
                    glow(d, pixelOf(d) * 1.4, DUST, 0.55 * (1 - age / 4));
                }
            }
        });
        if (hits.length && now >= ev.tImpact && now < end)
            glow(target, pixelOf(target) * (3 + Math.sin(now * 5)), CYAN, 0.3);
        for (const k of ev.kills)
            if (now > k.t - 0.9 && now < k.t) {
                const ship = k.by.ship !== undefined ? life.ships[k.by.ship] : null,
                    from = ship ? shipPose(ship, now, site, avoid).position : site({ station: k.by.station }).position,
                    to = Threats.fragment(ev, k.j, now, target),
                    on = 0.55 + 0.45 * Math.sin(now * 40 + k.j);
                for (let q = 0; q < 8; q++) {
                    const p = from.map((v, i) => v + ((to[i] - v) * (q + 0.5)) / 8);
                    glow(p, pixelOf(p) * 1.3, [1, 0.38, 0.24], 0.8 * on);
                }
            }
    }
};
