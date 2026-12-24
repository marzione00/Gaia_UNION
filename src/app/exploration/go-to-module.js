/** From a module of the library to its place on the planet. */
import { distanceText } from '../../worlds/compass.js';
import { moduleShelf, renderer } from '../core/context.js';
import { say } from '../core/messages.js';
import { state } from '../core/state.js';
import { route, updateHash } from '../navigation/routes.js';
import { startExplore } from './explorer.js';
import { baseOf, exploreEntries } from './record.js';

/** «Segui i segnali» (1.91.0): the exploration starts facing the nearest place of the zone with a module still to
 * read, chosen in the card; its column of light stands ahead and the compass shows its distance. */
export function followSignals() {
    const list = exploreEntries(),
        from = state.avatar?.planet === state.selected ? [state.avatar.x, state.avatar.z] : baseOf();
    const near = (state.moduleSignals || [])
        .filter(o => !o.done && o.type !== 'base')
        .map(o => ({ o, d: Math.hypot(o.x - from[0], o.z - from[1]) }))
        .sort((a, b) => a.d - b.d);
    // The nearest place far enough for its column to stand out of the stations, or the nearest of all.
    const g = (near.find(x => x.d > 100) || near[0])?.o;
    const k = g ? list.findIndex(e => e.type === g.type && e.index === g.index) : -1;
    if (k >= 0) state.exploreEntry = k;
    startExplore();
    const A = state.avatar;
    if (g && A?.planet === state.selected) {
        A.h = Math.atan2(-(g.z - A.z), g.x - A.x);
        A.cam = A.h;
        state.chaseYaw = state.yaw;
    }
    if (g)
        state.pendingSay = `Segui la colonna dorata: ${g.name}, a ${distanceText(Math.hypot(g.x - from[0], g.z - from[1]))}, dove ${g.modules.length === 1 ? 'si legge il modulo' : 'si leggono i moduli'} ${g.modules.map(m => '«' + m.titolo + '»').join(' e ')}.`;
}

/** «Vai al luogo» from the library of the modules (1.91.0): the planet of the module, the exploration, and a quick
 * travel to its place as soon as the zone is ready; a module of the base opens the stations. */
export function goToModule(e) {
    const P = moduleShelf?.planet(e.unit);
    if (!P) return;
    if (!e.place || e.place.type === 'base') {
        route('surface', { selected: P.indice });
        say(`Il modulo «${e.title}» si legge alla base delle stazioni: aprilo da MODULI.`);
        return;
    }
    state.pendingPlace = { planet: P.indice, type: e.place.type, index: e.place.index, title: e.title };
    route('surface', { selected: P.indice, explore: true });
    state.exploreCard = renderer.w >= 850;
    state.exploreGoal = null;
    updateHash();
}
