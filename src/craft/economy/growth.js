/** How a system grows: exchanges between the stations, new levels, balance, launches. */
import { GROWTH, kitOf, LAUNCH, RESOURCES, ROMAN, scaled } from './recipes.js';

export const growthMethods = {
    /** What a station asks for beyond its recipe: the kit to grow and the parts for its repairs (1.48.0). */
    ask(s) {
        const extra = {};
        for (const o of [s.kit, s.repair])
            if (o) for (const [r, v] of Object.entries(o)) extra[r] = (extra[r] || 0) + v;
        for (const r of new Set([...Object.keys(extra), ...Object.keys(s.asked || {})])) {
            if (extra[r]) {
                s.want[r] = (s.base.want[r] || 0) + extra[r];
                s.keep[r] = s.want[r];
                s.cap[r] = Math.max(s.cap[r] || 0, s.want[r] + 10);
                s.stock[r] ??= 0;
            } else if (s.base.want[r] === undefined) {
                delete s.want[r];
                delete s.keep[r];
            } else {
                s.want[r] = s.base.want[r];
                s.keep[r] = s.base.keep[r];
            }
        }
        s.asked = extra;
    },

    /** Free drones (1.50.0), freed by a key from the Sciame and settled in the system: they mend damaged
     * stations without waiting for parts and dig beside the mines, a fiftieth more ore each, up to half. */
    helped(s, h) {
        const n = this.helpers;
        if (s.damage) {
            s.damage = Math.max(0, s.damage - Math.min(0.01, 0.0004 * n) * h);
            if (!s.damage) {
                s.repair = null;
                this.ask(s);
                this.tell(`I droni liberati riparano ${s.entry.name}`);
            } else if (s.repair && Math.round(5 + s.damage * 25) < s.repair.parti) {
                s.repair.parti = Math.round(5 + s.damage * 25);
                this.ask(s);
            }
        }
        if (s.producing && (s.make.minerale || s.make.silicati))
            for (const r of ['minerale', 'silicati'])
                if (s.make[r])
                    s.stock[r] = Math.min(s.cap[r], s.stock[r] + s.make[r] * h * s.producing * Math.min(0.5, 0.02 * n));
    },

    surplus(s, r) {
        return (s.stock[r] || 0) - (s.reserved[r] || 0) - (s.keep[r] || 0);
    },

    deficit(s, r) {
        return s.want[r] ? s.want[r] - (s.stock[r] || 0) - (s.incoming[r] || 0) : 0;
    },

    /** Growth of a station: progress at full rate, then a kit, then the next level. */
    grow(s, h) {
        if (!s.grows || s.level >= GROWTH.max) return;
        if (!s.kit) {
            if (s.producing === 1) s.growth += h;
            if (s.growth < GROWTH.time * s.level) return;
            s.kit = kitOf(s);
            this.ask(s);
            return;
        }
        if (!Object.entries(s.kit).every(([r, v]) => (s.stock[r] || 0) >= v)) return;
        for (const [r, v] of Object.entries(s.kit)) s.stock[r] -= v;
        s.level++;
        s.growth = 0;
        s.kit = null;
        const f = 1 + GROWTH.rate * (s.level - 1),
            g = 1 + GROWTH.store * (s.level - 1);
        s.make = scaled(s.base.make, f);
        s.use = scaled(s.base.use, f);
        s.cap = { ...s.cap, ...scaled(s.base.cap, g) };
        this.ask(s);
        this.tell(`${s.entry.name} sale al livello ${s.level}`);
        this.rebalance();
    },

    /** After a station grows the gate balances the chains again with the same rule as at the start, keeping
     * its stores: imports and exports follow the new rates. */
    rebalance() {
        const gate = this.gate;
        if (!gate) return;
        const made = {},
            used = {},
            imports = {},
            exports = {};
        for (const s of this.stations)
            if (s !== gate) {
                if (s.grows && s.level < GROWTH.max)
                    for (const [r, v] of Object.entries(kitOf(s))) used[r] = (used[r] || 0) + v / (GROWTH.time * 3);
                for (const [r, v] of Object.entries(s.make)) made[r] = (made[r] || 0) + v;
                for (const [r, v] of Object.entries(s.use)) if (r !== 'equipaggi') used[r] = (used[r] || 0) + v;
            }
        for (const r of new Set([...Object.keys(made), ...Object.keys(used)])) {
            const u = used[r] || 0,
                m = made[r] || 0;
            if (r === 'equipaggi' || (!u && m < 0.01)) continue;
            if (u > 0 && m < u * 1.5) imports[r] = +Math.max((u - m) * 1.2, u * 0.25).toFixed(3);
            else exports[r] = +(m - u).toFixed(3);
        }
        for (const r of Object.keys(gate.use))
            if (!(r in exports)) {
                delete gate.use[r];
                delete gate.want[r];
                delete gate.keep[r];
            }
        for (const [r, v] of Object.entries(imports)) {
            gate.cap[r] = Math.max(gate.cap[r] || 0, 60, Math.round(v * 300));
            gate.keep[r] = 10;
        }
        for (const [r, v] of Object.entries(exports)) {
            gate.use[r] = v;
            gate.cap[r] = Math.max(gate.cap[r] || 0, 60, Math.round(v * 300));
            gate.want[r] = gate.keep[r] = Math.round(gate.cap[r] * 0.7);
        }
        gate.imports = imports;
    },

    /** News when a processing station stops for a missing input after working a while, and when it restarts. */
    watch(s) {
        if (!s.inputs) return;
        const now = s.missing.length ? 'stop' : 'run';
        if (now === s.state) return;
        if (now === 'stop' && this.time - s.since >= 30 && this.time - s.told >= 180) {
            this.tell(`${s.entry.name}: produzione ferma, senza ${RESOURCES[s.missing[0]].name}`);
            s.told = this.time;
            s.reported = true;
        } else if (now === 'run' && s.reported) {
            this.tell(`${s.entry.name}: produzione ripresa`);
            s.reported = false;
        }
        s.state = now;
        s.since = this.time;
    },

    /** A shipyard launches a model of the system's fleet: the one whose goods the stations miss most. */
    launch(yard) {
        const models = [...new Map(this.ships.map(sh => [sh.entry, sh])).values()];
        const need = sh =>
            sh.cls.carries.reduce(
                (n, r) => n + this.stations.reduce((m, st) => m + Math.max(0, this.deficit(st, r)), 0),
                0
            );
        const pick = models.reduce((m, sh) => (need(sh) > need(m) ? sh : m)),
            n = this.ships.filter(sh => sh.entry === pick.entry).length;
        const ship = {
            id: this.ships.length,
            entry: pick.entry,
            name: pick.entry.name + (ROMAN[n] ?? ' ' + (n + 1)),
            cls: pick.cls,
            phase: 'dock',
            at: { station: yard.i },
            task: 'varo',
            t0: this.time,
            t1: this.time + 8,
            cargo: null,
            job: null,
            born: this.time,
            yard: yard.i
        };
        this.ships.push(ship);
        yard.stock.parti -= LAUNCH.cost;
        yard.nextLaunch = this.time + LAUNCH.every;
        this.tell(`${yard.entry.name} vara ${ship.name}`);
    }
};
