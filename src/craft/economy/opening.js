/** The first day: stations, gate and fleet of a system. */
import { CREW, FLEET, growsOf, GROWTH, kitOf, RECIPES, RESOURCES, ROMAN } from './recipes.js';

export const openingMethods = {
    /** Every station with its recipe, its stores and its crew. */
    openStations(stations, R) {
        this.stations = stations.map((entry, i) => {
            const rec = RECIPES[entry.works || entry.type] || {},
                crew = !rec.make?.equipaggi;
            const cap = { ...rec.cap, ...(crew ? { equipaggi: CREW.cap } : {}) },
                want = { ...rec.want, ...(crew ? { equipaggi: CREW.want } : {}) },
                use = { ...rec.use, ...(crew ? { equipaggi: CREW.use } : {}) };
            const stock = Object.fromEntries(Object.keys(cap).map(r => [r, Math.round(cap[r] * (0.15 + 0.6 * R()))]));
            return {
                i,
                entry,
                process: rec.process || '',
                make: { ...rec.make },
                use,
                inputs: !!rec.inputs,
                soft: !!rec.soft,
                cap,
                want,
                keep: { ...want, ...rec.keep },
                stock,
                reserved: {},
                incoming: {},
                producing: 0,
                missing: []
            };
        });
    },

    /** The gate imports what the system lacks and exports what it has in excess. */
    openGate(R) {
        // The gate balances the chains of its system. When the stations make less than one and a half times
        // what they use, it imports the shortfall with a fifth more, and at least a quarter of the use as a
        // reserve; when they make more, it exports the surplus.
        const gate = this.stations.find(s => s.entry.type === 'porta');
        if (gate) {
            const made = {},
                used = {};
            // Expansion kits count as a small steady use, so the gate also brings parts and modules.
            for (const s of this.stations)
                if (s !== gate && growsOf(s))
                    for (const [r, v] of Object.entries(kitOf(s))) used[r] = (used[r] || 0) + v / (GROWTH.time * 3);
            for (const s of this.stations)
                if (s !== gate) {
                    for (const [r, v] of Object.entries(s.make)) made[r] = (made[r] || 0) + v;
                    for (const [r, v] of Object.entries(s.use)) if (r !== 'equipaggi') used[r] = (used[r] || 0) + v;
                }
            for (const r of new Set([...Object.keys(made), ...Object.keys(used)])) {
                const u = used[r] || 0,
                    m = made[r] || 0;
                if (r === 'equipaggi' || (!u && m < 0.01)) continue;
                if (u > 0 && m < u * 1.5) {
                    const v = Math.max((u - m) * 1.2, u * 0.25);
                    gate.make[r] = +v.toFixed(3);
                    gate.cap[r] = Math.max(60, Math.round(v * 300));
                    gate.keep[r] = 10;
                    gate.stock[r] = Math.round(gate.cap[r] * (0.3 + 0.4 * R()));
                } else {
                    gate.use[r] = +(m - u).toFixed(3);
                    gate.cap[r] = Math.max(60, Math.round((m - u) * 300));
                    gate.want[r] = gate.keep[r] = Math.round(gate.cap[r] * 0.7);
                    gate.stock[r] = 0;
                }
            }
            // Any cargo without a buyer can still be unloaded at the gate and leave the system.
            for (const r of Object.keys(RESOURCES)) gate.cap[r] ??= 60;
        }

        return gate;
    },

    /** The ships, enough to carry every good that some station needs. */
    openFleet(ships, R, time) {
        // Each catalogue ship sails with up to two sister ships of the same model, as chance has it; beyond the
        // six stations of the catalogue every five stations add one or two more sisters to each model.
        this.ships = [];
        const more = Math.max(0, (this.stations.length - 6) / 5);
        for (const entry of ships) {
            // The ship classes of the grammar (1.44.0) sail alone or with one sister.
            const copies = entry.fleet
                ? 1 + (R() < 0.35 && !(entry.defence && entry.drawn >= 0.11) ? 1 : 0)
                : 1 +
                  Math.floor(R() * (['cargo', 'cisterna', 'navetta', 'passeggeri'].includes(entry.type) ? 3 : 2)) +
                  (more ? Math.round(more * (0.5 + 0.5 * R())) : 0);
            for (let c = 0; c < copies; c++) {
                const start = { station: Math.floor(R() * this.stations.length) };
                this.ships.push({
                    id: this.ships.length,
                    entry,
                    name: entry.name + ROMAN[c],
                    cls: entry.fleet || FLEET[entry.type],
                    phase: 'dock',
                    at: start,
                    task: 'sosta',
                    t0: time,
                    t1: time + 1 + R() * 12,
                    cargo: null,
                    job: null
                });
            }
        }
        // A good the stations need that no ship of the system carries goes to the ship with the largest hold.
        const carried = new Set(this.ships.flatMap(sh => sh.cls.carries)),
            biggest = this.ships.reduce((m, sh) => (!m || sh.cls.capacity > m.cls.capacity ? sh : m), null);
        const needed = [
            ...new Set(this.stations.flatMap(st => Object.keys(st.want).filter(r => r !== 'equipaggi')))
        ].filter(r => !carried.has(r));
        if (biggest && needed.length) biggest.cls = { ...biggest.cls, carries: [...biggest.cls.carries, ...needed] };
    }
};
