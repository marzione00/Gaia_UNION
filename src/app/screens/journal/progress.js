/** What has been done on each planet, for the light of the map and for the notebook. */
import { unitStatus } from '../../../navigation/atlas-model.js';
import { areaLight } from '../../../navigation/taccuino.js';
import { AREAS } from '../../../scene/systems.js';
import { catalogue, moduleShelf } from '../../core/context.js';
import { store } from '../../core/state.js';
import { landed } from '../orbit/physics.js';

/** What has been done on each planet (1.94.0), for the light of the map and for the notebook: the share of its
 * modules read, the modules read, whether it was explored and whether its unit is complete. Made again when the
 * diary changes. */
let planetsCache = [null, null];

export function planetsState() {
    const key = store.data.updatedAt + '|' + store.data.read.length + '|' + Object.keys(store.data.explore).length;
    if (planetsCache[0] === key) return planetsCache[1];
    const out = catalogue.modules.map(m => ({
        modules: null,
        read: 0,
        explored: landed(m.planetIndex),
        course: unitStatus(m, store.data).code === 'complete',
        discipline: m.sector
    }));
    for (const [unit, P] of Object.entries(moduleShelf?.index?.pianeti || {})) {
        const o = out[P.indice];
        if (!o) continue;
        o.read = P.moduli.filter(m => m.sezioni?.length && moduleShelf.readCount(unit, m) >= m.sezioni.length).length;
        o.modules = P.moduli.length ? o.read / P.moduli.length : null;
        o.total = P.moduli.length;
    }
    // The planets indexed as the map does: data.modules is in the order of the planets.
    const byPlanet = [];
    catalogue.modules.forEach((m, k) => {
        byPlanet[m.planetIndex] = out[k];
    });
    planetsCache = [key, byPlanet];
    return byPlanet;
}

/** The light of the thirty areas of the map. */
export const mapLight = () => areaLight(AREAS, planetsState());
