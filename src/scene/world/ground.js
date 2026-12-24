/** What the explorer finds on the ground: obstacles, the nearest thing, the followed animals. */
import { HUNT, SPEED, VIGILANCE } from '../../worlds/ecosystem.js';
import { EDGE } from '../../worlds/explorer.js';
import { STATION_CLEAR } from './constants.js';

export const groundMethods = {
    /** Subject of «Che cosa succede» on the ground (src/craft/succede.js): the group of animals of species
     * `f.k` nearest to the focus of the camera, or the sun of the landing site when `f.k` is null. */
    groundSubject(f) {
        const S0 = this.surface,
            sun = this.sunNow,
            deg = x => (x * 180) / Math.PI;
        if (!S0 || !sun) return null;
        if (f.k === null || f.k === undefined)
            return {
                ground: true,
                kind: 'sole',
                name: 'Stella di tipo ' + S0.genome.star.type,
                label: S0.genome.star.name,
                hour: sun.hour,
                hours: sun.hours,
                height: deg(sun.height),
                lat: deg(this.day.lat)
            };
        const G = this.eco?.groupOf(f.k, this.target ? [this.target[0], this.target[2]] : [0, 0]);
        if (!G) return null;
        const sp = G.species,
            n = G.members.length,
            base = { ground: true, name: sp.name, label: sp.label, n, state: G.state, speed: G.speed };
        const dist = H => Math.hypot(H.x - G.x, H.z - G.z);
        if (G.kind === 'mandria') {
            const P = this.eco.groups
                .filter(H => (H.kind === 'branco' || H.kind === 'rapace') && H.species.diet.includes(sp.id))
                .sort((a, b) => dist(a) - dist(b))[0];
            return {
                ...base,
                kind: 'mandria',
                vigilance: VIGILANCE,
                threat: P && dist(P) < 80 ? { name: P.species.name, distance: dist(P) } : null
            };
        }
        if (G.kind === 'branco' || G.kind === 'rapace') {
            const H =
                G.prey ||
                this.eco.groups
                    .filter(H => H.kind === 'mandria' && sp.diet.includes(H.species.id))
                    .sort((a, b) => dist(a) - dist(b))[0];
            return {
                ...base,
                kind: 'branco',
                prey: H && dist(H) < 80 ? { name: H.species.name, distance: dist(H) } : null,
                hunts: G.hunts,
                catches: G.catches,
                nocturnal: G.nocturnal,
                sprint: SPEED.sprint,
                flee: SPEED.flee,
                sprintTime: HUNT.sprintTime,
                sprintFrom: HUNT.sprintFrom
            };
        }
        if (G.kind === 'stormo') {
            const flying = G.state === 'volo',
                u = G.vel.map(v => {
                    const l = Math.hypot(...v) || 1;
                    return [v[0] / l, v[1] / l];
                }),
                m = u.reduce((a, v) => [a[0] + v[0] / n, a[1] + v[1] / n], [0, 0]);
            return {
                ...base,
                kind: 'stormo',
                speed: flying ? G.vel.reduce((a, v) => a + Math.hypot(...v), 0) / n : 0,
                order: flying ? Math.hypot(...m) : 0,
                height: Math.max(
                    0,
                    G.members.reduce((a, i) => a + G.items[i].y - S0.heightAt(G.items[i].x, G.items[i].z), 0) / n
                )
            };
        }
        // The wind in components towards the east and the north of the landing site (src/worlds/ecosystem.js, sunAt).
        const az = this.day.az,
            sign = this.day.lat < 0 ? -1 : 1,
            east = [-Math.sin(az), Math.cos(az)],
            north = [-Math.cos(az) * sign, -Math.sin(az) * sign],
            w = G.wind || this.eco.wind;
        return { ...base, kind: 'deriva', wind: [w[0] * east[0] + w[1] * east[1], w[0] * north[0] + w[1] * north[1]] };
    },

    /** Centre of the group of species `k` nearest to the focus of the camera: animals move since 1.65.0. */
    liveCentre(k, near = this.target ? [this.target[0], this.target[2]] : [0, 0]) {
        const G = this.eco?.groupOf(k, near);
        if (!G) return this.population?.[k]?.centre || null;
        return [G.x, this.surface.heightAt(G.x, G.z), G.z];
    },

    /** Ground of the explorer (1.68.0, src/worlds/explorer.js): the relief, the sea, the buildings (the streets
     * are free) and the stations of the landing site, and the gravity of the planet. */
    explorerEnv() {
        const S0 = this.surface;
        if (!S0?.heightAt) return null;
        if (this.envOf?.key !== S0.key)
            this.envOf = {
                key: S0.key,
                env: {
                    ground: (x, z) => S0.heightAt(x, z),
                    sea: S0.seaY,
                    gravity: S0.genome.gravity,
                    edge: S0.edge ?? EDGE,
                    blocked: (x, z) =>
                        !!S0.clear?.solid(x, z) ||
                        S0.stations.some(st => Math.hypot(st.position[0] - x, st.position[2] - z) < STATION_CLEAR) ||
                        (this.siteBlocks || []).some(
                            ([bx, bz, br]) =>
                                Math.abs(bx - x) < br && Math.abs(bz - z) < br && Math.hypot(bx - x, bz - z) < br
                        ) ||
                        (this.shipBlocks || []).some(([bx, bz, br]) => Math.hypot(bx - x, bz - z) < br)
                }
            };
        return this.envOf.env;
    },

    nearest(point, radius = 7) {
        let best = null,
            d0 = radius;
        (this.population || []).forEach((p, k) => {
            for (const o of p.instances.concat(p.zone || [])) {
                const d = Math.hypot(o.x - point[0], o.z - point[2]);
                if (d < d0) {
                    d0 = d;
                    best = { type: 'species', index: k };
                }
            }
        });
        (this.surface?.places || []).forEach((p, k) => {
            const d = Math.hypot(p.position[0] - point[0], p.position[2] - point[2]);
            if (d < d0 + 2) {
                d0 = d - 2;
                best = { type: 'place', index: k };
            }
        });
        // A site of the zone (1.73.0) is selected within 25 units of its centre.
        (this.surface?.sites || []).forEach((x, k) => {
            const d = Math.hypot(x.x - point[0], x.z - point[2]) - 18;
            if (d < d0) {
                d0 = d;
                best = { type: 'site', index: k };
            }
        });
        // A rare place (1.74.0) within its radius.
        (this.surface?.rares || []).forEach((x, k) => {
            const d = Math.hypot(x.x - point[0], x.z - point[2]) - Math.min(30, x.r * 0.6);
            if (d < d0) {
                d0 = d;
                best = { type: 'rare', index: k };
            }
        });
        // A minor place (1.78.0) within a few units of its ground.
        (this.surface?.finds || []).forEach((x, k) => {
            const d = Math.hypot(x.x - point[0], x.z - point[2]) - x.r - 3;
            if (d < d0) {
                d0 = d;
                best = { type: 'find', index: k };
            }
        });
        // The ship (1.75.0), within its length.
        const P = this.landerPoseOf;
        if (P && P.planet === this.surface?.index) {
            const d = Math.hypot(P.x - point[0], P.z - point[2]) - 14;
            if (d < d0) {
                d0 = d;
                best = { type: 'ship', index: 0 };
            }
        }
        // A building or a street of a settlement selects the settlement (1.64.0).
        (this.surface?.settlements || []).forEach((t, k) => {
            for (const b of t.buildings) {
                const d = Math.hypot(b.x - point[0], b.z - point[2]) - b.radius;
                if (d < d0) {
                    d0 = d;
                    best = { type: 'settlement', index: k };
                }
            }
        });
        return best;
    }
};
