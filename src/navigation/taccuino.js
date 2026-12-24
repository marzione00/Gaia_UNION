/** The notebook of the explorer and the light of the map (1.94.0). The notebook, a tab of the diary, shows the
 * milestones of learning as stamps, the passport of the planets and the plates of the species registered; the
 * light of each area of the map grows with the modules read, the planets explored and the units completed in it.
 * Pure functions over numbers that src/app.js gathers from the diary; tests/navigazione/taccuino.test.mjs checks them. */

/** The milestones: what counts (`stat`), how much (`goal`) and the mark printed on the stamp. */
export const MILESTONES = Object.freeze([
    {
        id: 'prima-lettura',
        title: 'Prima lettura',
        text: 'Un modulo letto per intero',
        stat: 'modules',
        goal: 1,
        mark: '1'
    },
    {
        id: 'dieci-moduli',
        title: 'Dieci moduli',
        text: 'Dieci moduli letti per intero',
        stat: 'modules',
        goal: 10,
        mark: '10'
    },
    {
        id: 'cento-moduli',
        title: 'Cento moduli',
        text: 'Cento moduli letti per intero',
        stat: 'modules',
        goal: 100,
        mark: '100'
    },
    {
        id: 'pianeta',
        title: 'Un pianeta intero',
        text: 'Tutti i moduli di un pianeta',
        stat: 'planets',
        goal: 1,
        mark: '18'
    },
    {
        id: 'percorso',
        title: 'Una rotta compiuta',
        text: 'Tutte le tappe di un percorso',
        stat: 'paths',
        goal: 1,
        mark: '→'
    },
    {
        id: 'discipline',
        title: 'Tre discipline',
        text: 'Moduli letti in tre discipline',
        stat: 'disciplines',
        goal: 3,
        mark: '3'
    },
    {
        id: 'libro',
        title: 'Venti sezioni',
        text: 'Venti sezioni dei capitoli del libro',
        stat: 'book',
        goal: 20,
        mark: '20'
    },
    {
        id: 'esercizi',
        title: 'Dieci esercizi',
        text: 'Esercizi segnati come risolti',
        stat: 'solved',
        goal: 10,
        mark: '✓'
    },
    {
        id: 'atterraggio',
        title: 'Primo atterraggio',
        text: 'Una discesa su un pianeta',
        stat: 'landings',
        goal: 1,
        mark: '1'
    },
    { id: 'naturalista', title: 'Naturalista', text: 'Dieci specie nel diario', stat: 'species', goal: 10, mark: '10' },
    { id: 'biomi', title: 'Cinque biomi', text: 'Cinque biomi attraversati', stat: 'biomes', goal: 5, mark: '5' },
    {
        id: 'cammino',
        title: 'Dieci chilometri',
        text: 'Dieci chilometri a piedi',
        stat: 'walked',
        goal: 10000,
        mark: 'km'
    },
    // The docks of the cruiser at the stations of the systems (1.101.0).
    {
        id: 'attracco',
        title: 'Primo attracco',
        text: 'Una stazione o un porto, con il Viator',
        stat: 'docks',
        goal: 1,
        mark: '1'
    },
    {
        id: 'stazioni',
        title: 'Dieci attracchi',
        text: 'Dieci stazioni o porti diversi',
        stat: 'docks',
        goal: 10,
        mark: '10'
    }
]);
/** The milestones with the value reached, the share of the goal and whether the goal is reached. */
export function milestones(stats = {}) {
    return MILESTONES.map(m => {
        const value = Math.max(0, Number(stats[m.stat]) || 0);
        return { ...m, value, share: Math.min(1, value / m.goal), done: value >= m.goal };
    });
}
/** The light of one planet, from 0 to 1: the share of its modules read (counted twice, when the planet has
 * modules), whether it was explored on foot and whether its unit is complete. */
export function planetLight({ modules = null, explored = false, course = false } = {}) {
    const parts = [explored ? 1 : 0, course ? 1 : 0];
    if (Number.isFinite(modules)) parts.push(modules, modules);
    return parts.reduce((a, b) => a + b, 0) / parts.length;
}
/** The light of each area of the map: the mean light of its planets (`areas[k].units`, indices of `planets`). */
export function areaLight(areas, planets) {
    return areas.map(a => {
        const v = (a.units || []).map(i => (planets[i] ? planetLight(planets[i]) : 0));
        return v.length ? v.reduce((x, y) => x + y, 0) / v.length : 0;
    });
}
/** The stamps of the passport: one per planet with something done, with its light, in the order of the planets. */
export function passport(planets) {
    return planets
        .map((p, i) => ({ index: i, light: p ? planetLight(p) : 0, read: p?.read || 0, explored: !!p?.explored }))
        .filter(s => s.light > 0 || s.read > 0);
}
