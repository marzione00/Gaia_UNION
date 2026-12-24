/** Life of a star system: the stations produce and consume goods, the ships carry them where they are
 * missing. Every run of the site starts from a different seed, so stocks, cargoes and routes change from one
 * visit to the next. Rates are per second of scene time; positions and distances come from the caller
 * (src/craft/placement.js and src/scene/world.js), so this module holds only the rules. */
import { compose } from '../compose.js';
import { openingMethods } from './economy/opening.js';
import { growthMethods } from './economy/growth.js';
import { tradeMethods } from './economy/trade.js';
import { seededRandom } from '../scene/layout.js';
import { growsOf, LAUNCH, YARDS } from './economy/recipes.js';
import { THREAT, Threats } from './threats.js';

/** Economy and traffic of one system. `stations` and `ships` are catalogue entries (src/craft/catalog.js);
 * `bodies` the slots of the planets ships may visit; `distance(a, b)` the current distance between two
 * places, where a place is { station: i } or { body: slot }. */
export class Economy {
    constructor({
        stations,
        ships,
        bodies = [],
        seed = 1,
        time = 0,
        distance,
        position = null,
        threats = true,
        neighbours = ['un sistema vicino']
    }) {
        this.rng = seededRandom(seed >>> 0);
        this.time = time;
        this.distance = distance;
        this.position = position;
        this.bodies = bodies;
        const R = this.rng;
        this.openStations(stations, R);
        const gate = this.openGate(R);
        this.openFleet(ships, R, time);
        // Growth, launches, convoys and news (1.46.0). The gate no longer imports continuously: its imports
        // arrive with the convoys, in the amount the import rates give for the time since the last one.
        this.news = [];
        this.visitors = [];
        this.nextVisitor = 10000;
        this.neighbours = neighbours;
        this.fleetCap = this.ships.length + Math.max(2, Math.round(this.stations.length / 4));
        for (const ship of this.ships) ship.born = time;
        for (const s of this.stations)
            Object.assign(s, {
                level: 1,
                growth: 0,
                kit: null,
                grows: growsOf(s),
                yard: YARDS.includes(s.entry.works || s.entry.type),
                base: {
                    make: { ...s.make },
                    use: { ...s.use },
                    cap: { ...s.cap },
                    want: { ...s.want },
                    keep: { ...s.keep }
                },
                state: 'run',
                since: time,
                told: -Infinity
            });
        this.gate = gate || null;
        if (gate) {
            gate.imports = Object.fromEntries(Object.entries(gate.make).filter(([r]) => r !== 'equipaggi'));
            for (const r of Object.keys(gate.imports)) delete gate.make[r];
            this.convoy = { next: time + 15 + R() * 30, last: time, exported: {} };
        }
        // Natural threats (1.48.0) need the positions of the stations, which the scene and the tests give.
        this.threats = position && threats ? new Threats(this, seed, time) : null;
    }
    /** A line for the news of the system; the last 24 are kept. */
    tell(text) {
        this.news.push({ time: this.time, text });
        if (this.news.length > 24) this.news.shift();
    }
    /** Advances the system to `time`, in steps of at most one second. */
    update(time) {
        let dt = time - this.time;
        if (!(dt > 0)) return this;
        // After a long absence the system jumps ahead: at most two minutes are simulated.
        if (dt > 120) {
            this.time = time - 120;
            dt = 120;
        }
        while (dt > 0) {
            const h = Math.min(1, dt);
            this.time += h;
            dt -= h;
            this.step(h);
        }
        return this;
    }
    step(h) {
        for (const s of this.stations) {
            // A station uses its inputs first; with strict inputs it produces only with all of them, with soft
            // inputs it works at half rate when one is missing; it always needs room in the store.
            const missing =
                s.inputs || s.soft
                    ? Object.keys(s.use).filter(r => r !== 'equipaggi' && (s.stock[r] || 0) < s.use[r] * h)
                    : [];
            for (const [r, v] of Object.entries(s.use)) {
                const take = Math.min(s.stock[r] || 0, v * h);
                s.stock[r] = (s.stock[r] || 0) - take;
                if (s === this.gate) this.convoy.exported[r] = (this.convoy.exported[r] || 0) + take;
            }
            const room = Object.keys(s.make).some(r => (s.stock[r] || 0) < s.cap[r]);
            s.producing =
                Object.keys(s.make).length && room && !(s.inputs && missing.length) ? (missing.length ? 0.5 : 1) : 0;
            s.missing = missing;
            // A damaged station works more slowly, and a flare halves the work of the stations it reaches.
            s.flare = !!this.threats?.flared(s);
            if (s.damage) s.producing *= 1 - THREAT.slow * s.damage;
            // Drones of the Sciame on board (1.49.0): the station stops and its stores turn into substrate.
            if (s.converted) {
                s.producing = 0;
                const k = Math.min(0.08, THREAT.raid.drain * s.converted.drones) * h;
                for (const r of Object.keys(s.stock)) s.stock[r] = Math.max(s.reserved[r] || 0, s.stock[r] * (1 - k));
            }
            if (s.flare) s.producing *= 0.5;
            if (s.repair) this.threats.mend(s);
            if (s.producing)
                for (const [r, v] of Object.entries(s.make))
                    s.stock[r] = Math.min(s.cap[r], (s.stock[r] || 0) + v * h * s.producing);
            if (this.helpers) this.helped(s, h);
            this.grow(s, h);
            this.watch(s);
        }
        if (this.ships.length < this.fleetCap)
            for (const yard of this.stations)
                if (
                    yard.yard &&
                    this.time >= (yard.nextLaunch || 0) &&
                    (yard.stock.parti || 0) - (yard.reserved.parti || 0) >= LAUNCH.cost
                ) {
                    this.launch(yard);
                    break;
                }
        if (this.gate && this.time >= this.convoy.next) this.sendConvoy();
        for (const ship of this.ships)
            if (this.time >= ship.t1) ship.phase === 'travel' ? this.arrive(ship) : this.finish(ship);
        for (const v of [...this.visitors]) if (this.time >= v.t1) this.moveVisitor(v);
        this.threats?.step();
    }
}

compose(Economy, openingMethods, growthMethods, tradeMethods);
