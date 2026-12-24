/** The trips of the ships and the visits of the convoys. */
import { THREAT } from '../threats.js';
import { CONVOY, RESOURCES } from './recipes.js';

export const tradeMethods = {
    /** A convoy sets out from a neighbouring system towards the gate. */
    sendConvoy() {
        const R = this.rng,
            fleet = [...new Map(this.ships.map(sh => [sh.entry, sh])).values()],
            model = fleet.reduce((m, sh) => (sh.cls.capacity > m.cls.capacity ? sh : m), fleet[0]);
        const origin = this.neighbours[Math.floor(R() * this.neighbours.length)],
            id = this.nextVisitor++,
            beyond = { beyond: id % 3 };
        this.visitors.push({
            id,
            visitor: true,
            entry: model.entry,
            cls: model.cls,
            name: 'Convoglio da ' + origin,
            origin,
            phase: 'travel',
            task: 'arrivo',
            from: beyond,
            to: { station: this.gate.i },
            at: beyond,
            beyond,
            t0: this.time,
            t1: this.time + CONVOY.approach,
            cargo: null,
            job: null
        });
        this.convoy.next = this.time + CONVOY.every[0] + R() * (CONVOY.every[1] - CONVOY.every[0]);
    },

    /** Next step of a convoy: unloading at the gate, then back where it came from, then gone. */
    moveVisitor(v) {
        const gate = this.gate;
        if (v.phase === 'travel' && v.task === 'arrivo') {
            const span = this.time - this.convoy.last,
                load = Object.entries(gate.imports)
                    .map(([r, rate]) => [r, rate * span])
                    .sort((a, b) => b[1] - a[1]);
            for (const [r, a] of load) gate.stock[r] = Math.min(gate.cap[r], (gate.stock[r] || 0) + a);
            this.convoy.last = this.time;
            if (load.length) {
                const [r, a] = load[0],
                    more = load.length - 1;
                v.cargo = { res: r, amount: Math.round(a) };
                this.tell(
                    `Convoglio da ${v.origin} alla porta: ${Math.round(a)} ${RESOURCES[r].unit} di ${RESOURCES[r].name}${more ? ` e altre ${more} merci` : ''}`
                );
            }
            Object.assign(v, {
                phase: 'dock',
                task: 'scarica',
                at: { station: gate.i },
                t0: this.time,
                t1: this.time + CONVOY.dock
            });
        } else if (v.phase === 'dock') {
            const out = Object.entries(this.convoy.exported).sort((a, b) => b[1] - a[1])[0];
            this.convoy.exported = {};
            Object.assign(v, {
                phase: 'travel',
                task: 'partenza',
                from: { station: gate.i },
                to: v.beyond,
                t0: this.time,
                t1: this.time + CONVOY.approach,
                cargo: out && out[1] >= 1 ? { res: out[0], amount: Math.round(out[1]) } : null
            });
        } else this.visitors.splice(this.visitors.indexOf(v), 1);
    },

    arrive(ship) {
        const job = ship.job,
            here = ship.to,
            s = here.station !== undefined ? this.stations[here.station] : null,
            D = ship.cls.dock * (0.8 + 0.4 * this.rng());
        Object.assign(ship, { phase: 'dock', at: here, t0: this.time, t1: this.time + D });
        // A defence ship at the point where a threat will pass waits there until it has gone by (1.48.0).
        if (here.point) {
            const ev = this.threats?.find(here.threat);
            ship.task = 'intercetta';
            ship.t1 = Math.max(ship.t1, (ev ? ev.tPass + THREAT.window[1] : this.time) + 1);
            return;
        }
        if (job && s && job.from === here.station && !ship.cargo) {
            s.stock[job.res] = Math.max(0, (s.stock[job.res] || 0) - job.amount);
            s.reserved[job.res] = Math.max(0, (s.reserved[job.res] || 0) - job.amount);
            ship.cargo = { res: job.res, amount: job.amount };
            ship.task = 'carica';
        } else if (ship.cargo && s && job?.to === here.station) ship.task = 'scarica';
        else if (here.body !== undefined) ship.task = 'osserva';
        else ship.task = 'sosta';
    },

    finish(ship) {
        const s = ship.at.station !== undefined ? this.stations[ship.at.station] : null;
        if (ship.task === 'scarica' && s && ship.cargo) {
            const { res, amount } = ship.cargo;
            s.stock[res] = Math.min(s.cap[res] ?? Infinity, (s.stock[res] || 0) + amount);
            s.incoming[res] = Math.max(0, (s.incoming[res] || 0) - amount);
            ship.cargo = null;
            ship.job = null;
        }
        // A survey brings back data from the planet it observed.
        if (ship.task === 'osserva')
            ship.cargo = { res: 'dati', amount: Math.round(8 + this.rng() * (ship.cls.capacity - 8)) };
        this.plan(ship);
    },

    /** Chooses the next leg of a ship and starts it. */
    plan(ship) {
        const R = this.rng,
            here = ship.at;
        if (ship.alert) {
            const ev = this.threats?.find(ship.alert);
            if (ev && this.time < ev.tPass && !here.point) {
                ship.task = 'intercetta';
                this.toLeg(ship, { point: ev.at, threat: ev.id });
                return;
            }
            ship.alert = null;
            ship.task = 'sosta';
        }
        let to = null,
            job = ship.job;
        if (ship.cargo) {
            if (!job) job = ship.job = this.sinkFor(ship.cargo.res, ship.cargo.amount, here);
            if (job) to = { station: job.to };
            else {
                ship.cargo = null;
            }
        }
        if (!to && !ship.cargo) {
            const best = this.bestJob(ship);
            if (best) {
                ship.job = best;
                const src = this.stations[best.from],
                    dst = this.stations[best.to];
                src.reserved[best.res] = (src.reserved[best.res] || 0) + best.amount;
                dst.incoming[best.res] = (dst.incoming[best.res] || 0) + best.amount;
                if (here.station === best.from) {
                    this.toLeg(ship, here);
                    this.arrive(ship);
                    return;
                }
                to = { station: best.from };
            }
        }
        if (!to) to = this.idle(ship);
        if (!to) {
            Object.assign(ship, { phase: 'dock', task: 'sosta', t0: this.time, t1: this.time + 6 + R() * 10 });
            return;
        }
        this.toLeg(ship, to);
    },

    toLeg(ship, to) {
        const d = this.distance(ship.at, to),
            T = d < 1e-6 ? 0 : 2 + d / ship.cls.speed;
        Object.assign(ship, { phase: T ? 'travel' : 'dock', from: ship.at, to, t0: this.time, t1: this.time + T });
    },

    /** The station that needs `res` most, for a cargo already on board. */
    sinkFor(res, amount, here) {
        let best = null,
            score = 0;
        for (const s of this.stations) {
            const need = this.deficit(s, res);
            if (need <= 0) continue;
            const v = Math.min(need, amount) / (1 + this.distance(here, { station: s.i }));
            if (v > score) {
                score = v;
                best = s;
            }
        }
        if (!best) best = this.stations.find(s => s.entry.type === 'porta' && (s.cap[res] ?? 0) > 0);
        if (!best) return null;
        best.incoming[res] = (best.incoming[res] || 0) + amount;
        return { res, amount, from: null, to: best.i };
    },

    /** Best transport job for an empty ship: amount over distance, with a little chance to vary the routes.
     * A ship sails with at least 30 % of its hold, or with half of what the station asks for when that is
     * less, so slow inputs (glass, polymers, electronics) also find a carrier. */
    bestJob(ship) {
        const cls = ship.cls,
            min = Math.max(4, cls.capacity * 0.3);
        let best = null,
            score = 0;
        for (const res of cls.carries)
            for (const a of this.stations) {
                const have = this.surplus(a, res);
                if (have < 3) continue;
                for (const b of this.stations) {
                    if (b === a) continue;
                    const need = this.deficit(b, res),
                        floor = Math.max(3, Math.min(min, (b.want[res] || 0) * 0.5));
                    if (need < floor || have < floor) continue;
                    // A station about to stop for lack of an input (less than 90 s of it left) comes first, one that
                    // would slow down to half rate comes next.
                    const low = (b.stock[res] || 0) < (b.use[res] || 0) * 90,
                        urgent = low && b.inputs ? 3 : low && b.soft ? 2 : 1;
                    const amount = Math.round(Math.min(cls.capacity, have, need)),
                        v =
                            ((urgent * amount) /
                                (1 +
                                    this.distance(ship.at, { station: a.i }) +
                                    this.distance({ station: a.i }, { station: b.i }))) *
                            (0.7 + 0.6 * this.rng());
                    if (v > score) {
                        score = v;
                        best = { res, amount, from: a.i, to: b.i };
                    }
                }
            }
        return best;
    },

    /** Where a ship goes when there is nothing to carry. */
    idle(ship) {
        const R = this.rng,
            n = this.stations.length,
            here = ship.at.station,
            find = type => this.stations.find(s => s.entry.type === type)?.i;
        const other = () => {
            let k = Math.floor(R() * n);
            if (k === here) k = (k + 1) % n;
            return { station: k };
        };
        switch (ship.cls.idle) {
            case 'transfer':
                return R() < 0.7 ? other() : null;
            case 'survey':
                return here !== undefined && this.bodies.length && R() < 0.75
                    ? { body: this.bodies[Math.floor(R() * this.bodies.length)] }
                    : { station: find('porto') ?? 0 };
            case 'buoys': {
                const gate = find('porta');
                return here === gate ? { station: find('porto') ?? 0 } : { station: gate ?? 0 };
            }
            case 'patrol':
                return { station: ((here ?? -1) + 1) % n };
            // The defence fleet (1.47.0) patrols between its base, the defensive stations, the gate and the port,
            // and now and then sweeps past any station of the system; it rests at the base between patrols.
            case 'guard': {
                const posts = (this.posts ??= this.stations
                        .filter(s => s.entry.defence || s.entry.type === 'porta' || s.entry.type === 'porto')
                        .map(s => s.i)),
                    base = this.stations.find(s => s.entry.works === 'difesa-base')?.i ?? posts[0] ?? 0;
                const post = () => (R() < 0.3 ? other() : { station: posts[Math.floor(R() * posts.length)] });
                return here === base ? (R() < 0.8 ? post() : null) : R() < 0.5 ? { station: base } : post();
            }
            case 'shipyard': {
                const yard = find('cantiere') ?? find('porto') ?? 0,
                    port = find('porto') ?? 0;
                return here === yard ? (R() < 0.4 ? { station: port } : null) : { station: yard };
            }
            default:
                return R() < 0.3 ? other() : null;
        }
    }
};
