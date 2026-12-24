/** Signals of the teaching modules in the zone of a landing site (1.91.0). Each place of the zone where a module
 * stands (src/moduli/moduli.js, anchorModules) shows a column of light that can be seen from far away: golden
 * while some module there is still to be read, pale and lower once all its modules are read. The compass, the
 * map of the zone and the labels of the exploration use the same list. Pure functions: src/app.js gathers the
 * modules of the planet and the sections read, src/scene/world.js draws the columns. */

/** Height of the columns, in units of the zone, for places with modules to read and for places all read. */
export const SIGNAL_HEIGHT = Object.freeze({ nuovo: 260, letto: 90 });
/** Distance (units) within which the explorer is told that a module stands here, by kind of place. */
export const SIGNAL_REACH = Object.freeze({ site: 40, rare: 60, find: 16, settlement: 34, base: 26 });

/** The middle of the stations of surface `s`, as the base of the quick travel (src/worlds/travel.js). */
export function baseOfZone(s) {
    const st = s?.stations || [];
    if (!st.length) return [14, 0, 28];
    const x = st.reduce((a, q) => a + q.position[0], 0) / st.length,
        z = st.reduce((a, q) => a + q.position[2], 0) / st.length;
    const y =
        typeof s.heightAt === 'function' ? s.heightAt(x, z) : st.reduce((a, q) => a + q.position[1], 0) / st.length;
    return [x, y, z];
}
/** The point of the place (type, index) of surface `s`, or null when the zone has no such place. */
export function placePoint(s, type, index) {
    if (type === 'base') return baseOfZone(s);
    if (type === 'settlement') {
        const t = s.settlements?.[index];
        return t ? [...t.position] : null;
    }
    const list = type === 'site' ? s.sites : type === 'rare' ? s.rares : type === 'find' ? s.finds : null,
        o = list?.[index];
    return o ? [o.x, o.y, o.z] : null;
}
/** The signals of planet entry `P` (a planet of content/moduli/index.json) on surface `s`: one per place, with the
 * modules that stand there, the point, whether all of them are read (`isRead(module)` true) and the id of the
 * place for the diary. Places missing from the zone are left out. */
export function moduleSignals(s, P, isRead = () => false) {
    if (!s || !P?.moduli?.length) return [];
    const byPlace = new Map();
    for (const m of P.moduli) {
        const L = m.luogo;
        if (!L) continue;
        const k = L.type + ':' + L.index;
        if (!byPlace.has(k))
            byPlace.set(k, {
                type: L.type,
                index: L.index,
                name: L.type === 'base' ? 'Base delle stazioni' : L.name,
                modules: []
            });
        byPlace.get(k).modules.push(m);
    }
    const out = [];
    for (const g of byPlace.values()) {
        const at = placePoint(s, g.type, g.index);
        if (!at) continue;
        const list =
            g.type === 'site'
                ? s.sites
                : g.type === 'rare'
                  ? s.rares
                  : g.type === 'find'
                    ? s.finds
                    : g.type === 'settlement'
                      ? s.settlements
                      : null;
        const read = g.modules.filter(m => isRead(m)).length;
        out.push({
            type: g.type,
            index: g.index,
            id: g.type === 'base' ? 'base' : list?.[g.index]?.id || g.type + g.index,
            name: g.name,
            x: at[0],
            y: at[1],
            z: at[2],
            modules: g.modules,
            read,
            done: read === g.modules.length
        });
    }
    return out;
}
/** Instance data of the columns of light (eight floats each, as src/scene/world.js packs them): position, height
 * and the direction of the column, straight up. `done` chooses the read places (true) or the others (false); the
 * base has no column, and neither has the place `skip` (an id), where the explorer stands. */
export function signalInstances(signals, done, skip = null) {
    // The base keeps its modules in the panel of the stations: a column there would stand in front of the view.
    const list = signals.filter(g => g.done === done && g.type !== 'base' && g.id !== skip),
        a = new Float32Array(Math.max(1, list.length) * 8);
    list.forEach((g, i) => a.set([g.x, g.y, g.z, done ? SIGNAL_HEIGHT.letto : SIGNAL_HEIGHT.nuovo, 0, 1, 0, 0], i * 8));
    return { data: a, count: list.length };
}
/** Sparks rising along the columns of the places still to read: `n` small spheres each, with phases spread along
 * the column (mode 2 of the shader of the instances), none at the place `skip`. */
export function sparkInstances(signals, n = 10, skip = null) {
    const list = signals.filter(g => !g.done && g.type !== 'base' && g.id !== skip),
        a = new Float32Array(Math.max(1, list.length * n) * 8);
    list.forEach((g, i) => {
        for (let j = 0; j < n; j++) {
            const k = (i * n + j) * 8,
                phase = (j * 2 * Math.PI) / n + i * 0.7;
            a.set([g.x, g.y + 0.5, g.z, 0.9, 1, 0.85, 0.45, phase], k);
        }
    });
    return { data: a, count: list.length * n };
}
/** The signal nearest to point (x, z) within its reach, or null. */
export function signalHere(signals, x, z) {
    let best = null,
        d0 = Infinity;
    for (const g of signals) {
        const d = Math.hypot(g.x - x, g.z - z);
        if (d <= (SIGNAL_REACH[g.type] || 20) && d < d0) {
            d0 = d;
            best = g;
        }
    }
    return best;
}
/** Words for the arrival on a surface: how many modules the zone holds, how many are still to read, and where
 * to look for them. */
export function arrivalText(signals) {
    const total = signals.reduce((a, g) => a + g.modules.length, 0),
        left = signals.reduce((a, g) => a + g.modules.length - g.read, 0);
    if (!total) return '';
    if (!left) return `Hai letto tutti i ${total} moduli di questa zona: le colonne chiare ne segnano ancora i luoghi.`;
    return `In questa zona ci sono ${total} moduli${left < total ? `, ${left} ancora da leggere` : ''}: esplorando, colonne di luce dorata ne segnano i luoghi, e la bussola e la mappa li indicano.`;
}
