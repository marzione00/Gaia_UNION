/** The search of the whole site: opening, recent entries and where a result leads. */
import { atlas, education, library, moduleShelf, renderer, siteSearch } from '../core/context.js';
import { canvas } from '../core/dom.js';
import { state, store } from '../core/state.js';
import { moduleById } from '../core/units.js';
import { goToModule } from '../exploration/go-to-module.js';
import { finishEdit } from '../input/editing.js';
import { resumeLast, resumeSub } from './resume.js';
import { apriFrontiera, enterPlanet, openChapter, openThematic, openUnit, route, updateHash } from './routes.js';
import { searchEntries } from './search-index.js';
import { openTour } from './tour.js';

export function openSearch(query = null) {
    state.menu = false;
    state.settings = false;
    siteSearch?.show(query);
}

export function closeSearch() {
    siteSearch?.hide();
    canvas.focus?.({ preventScroll: true });
}

/** With the field empty: the last activity and the modules and units opened last. */
export function resumeEntry() {
    const L = store.data.ultimo;
    return L ? { kind: 'pagina', key: 'riprendi', title: L.t, sub: resumeSub(L), go: { to: 'resume' } } : null;
}

export function recentEntries() {
    const byKey = new Map(searchEntries().map(e => [e.key, e]));
    return [
        ...store.data.moduli.recenti.slice(0, 4).map(k => byKey.get('modulo:' + k)),
        ...(store.data.atlas?.recent || []).slice(0, 3).map(id => byKey.get('unita:' + id))
    ].filter(Boolean);
}

/** Where a result of the search leads. */
export function searchGo(g) {
    if (g.to === 'resume') resumeLast();
    else if (g.to === 'route') route(g.scene);
    else if (g.to === 'library') {
        route('moduli');
        library?.show(g.tab);
    } else if (g.to === 'paths') {
        state.pathsKind = g.kind;
        if (Number.isInteger(g.index)) {
            education.pathIndex = g.index;
            education.pathPage = 0;
        }
        if (g.kind === 'tematici' && g.id) openThematic(g.id);
        else route('paths');
    } else if (g.to === 'lab') {
        state.lab = g.id;
        state.labCompare = null;
        route('lab');
    } else if (g.to === 'frontiera') apriFrontiera(g.dove);
    else if (g.to === 'unit') openUnit(g.id);
    else if (g.to === 'planet') {
        const m = moduleById(g.id);
        if (m) enterPlanet(m.planetIndex);
    } else if (g.to === 'system') route('system', { system: g.index });
    else if (g.to === 'chapter') openChapter(g.unit, g.section);
    else if (g.to === 'module') moduleShelf?.openModule(g.key, { from: 'ricerca' });
    else if (g.to === 'module-place') {
        const e = library?.byKey.get(g.key);
        if (e) goToModule(e);
    } else if (g.to === 'place') {
        state.pendingPlace = { planet: g.planet, type: g.type, index: g.index, name: g.name };
        route('surface', { selected: g.planet, explore: true });
        state.exploreCard = renderer.w >= 850;
        state.exploreGoal = null;
        updateHash();
    } else if (g.to === 'access') atlas.open('access');
    else if (g.to === 'settings') state.settings = true;
    else if (g.to === 'tour') openTour();
    else if (g.to === 'notebook') {
        finishEdit();
        state.journalTab = 'taccuino';
        route('journal');
        state.scroll = 0;
    }
}
