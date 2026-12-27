/** Every change of view goes through route(): it closes the view that is left, opens the new one and writes the address. */
import { craftList } from '../../craft/registry.js';
import { docKey, docOf, DOCUMENTS } from '../../documents.js';
import { indirizzo as indirizzoFrontiera } from '../../frontiera/ammasso.js';
import { moduleKey } from '../../moduli/vista.js';
import { clamp } from '../../renderer/math.js';
import { systemForPlanet } from '../../scene/systems.js';
import { atlas, book, catalogue, education, lessons, library, moduleShelf, siteSearch, ui } from '../core/context.js';
import { editor } from '../core/dom.js';
import { input, signatures } from '../core/input.js';
import { say } from '../core/messages.js';
import { craftEntry, modelById } from '../core/models.js';
import { hover, navigation, state, store, WORLD_SCENES } from '../core/state.js';
import { moduleById, selected, selectIndex } from '../core/units.js';
import { saveExplorer } from '../exploration/record.js';
import { computeLab } from '../screens/labs/model.js';
import { atEntrance } from './entrance.js';

export function openCourse(id, stage = null) {
    const m = moduleById(id);
    if (!m) return;
    selectIndex(m.planetIndex);
    education.select(id);
    if (stage !== null) education.setStage(stage);
    route('mission');
}

export function route(scene, extra = {}) {
    const targetModule = Number.isInteger(extra.selected)
        ? catalogue.modules[extra.selected] || selected()
        : selected();
    if (scene === 'quiz' && targetModule.id !== 'math-c08') {
        openCourse(targetModule.id, 4);
        return;
    }
    if (scene === 'briefing' && education) education.page = 0;
    if (scene === 'pilot') extra = { ...extra, selected: 7, system: systemForPlanet(7), reader: 'math-c08' };
    if (scene === 'theory' && !extra.reader) {
        openTheory(targetModule.id);
        return;
    }
    if (scene === 'moduli' && state.scene !== 'moduli') state.libraryFrom = state.scene;
    // The history of the pages (1.104.2): a page remembers the view it is opened from; a view of the map reached
    // without going back starts a new one.
    state.back ||= [];
    if (!state.backing) {
        if (WORLD_SCENES.includes(scene)) state.back = [];
        else if (scene !== state.scene) {
            state.back.push(backEntry());
            if (state.back.length > 20) state.back.shift();
        }
    }
    // A new view closes the search of the site (1.92.0).
    siteSearch?.hide();
    const moved = navigation.move(state, scene, extra);
    leaveView(moved, extra);
    if (scene === 'orbit') state.reader = selected().id;
    Object.assign(state, {
        scroll: 0,
        menu: false,
        settings: false,
        editing: null,
        hoveredTarget: null,
        observedBody: null
    });
    hover.clear();
    input.touched = null;
    if (ui) ui.focus = null;
    editor.blur();
    if (scene === 'lab') computeLab();
    updateHash('push');
    atlas?.onRoute(state.scene);
    signatures.buttons = '';
}

/** What a change of view closes (also for the back of the browser, 1.80.0): exploration belongs to one surface, the
 * physical card and the followed object to one view, and the ship comes down again each time the surface is
 * reached from space (1.75.0). */
export function leaveView(moved, extra = {}) {
    if (moved.from !== moved.to && !extra.explore) {
        saveExplorer();
        Object.assign(state, {
            explore: false,
            exploreEntry: 0,
            exploreTrait: 0,
            exploreFocus: null,
            exploreGoal: null,
            exploreBlend: 0,
            avatar: null,
            scanTarget: null,
            scanInfo: null
        });
        input.held.clear();
        input.stick = null;
    }
    if (moved.from !== moved.to) moduleShelf?.close();
    // The cruiser left for a page (1.104.1) waits where it was, docked or in flight: see cruiseTick.
    const was = /^system:(\d+)$/.exec(moved.from);
    if (moved.from !== moved.to && state.cruise && was && !WORLD_SCENES.includes(state.scene))
        state.cruiseAway = { cruise: state.cruise, system: Number(was[1]) };
    if (moved.from !== moved.to)
        Object.assign(state, {
            physicsFor: null,
            physicsPage: 0,
            follow: null,
            followZoom: null,
            zoneMap: null,
            chart: null,
            hangar: null,
            cruise: null,
            landerView: null,
            pull: 0,
            pullAt: null,
            groundFollow: null
        });
    if (moved.from !== moved.to && /^(orbit|system|galaxy)/.test(moved.to))
        Object.assign(state, { lander: null, flight: null, steer: null, region: 'base' });
}

export function enterSystem(id = state.system) {
    route('system', { system: id });
}

/** Follows an object of the open system with the camera and opens «Che cosa succede» (1.58.0). */
export function startFollow(f) {
    state.follow = f;
    state.followZoom = null;
    state.followPage = 'numeri';
    state.followTab = null;
    state.observedBody = null;
    hover.clear();
    input.touched = null;
    state.hoveredTarget = null;
}

export function stopFollow() {
    state.follow = null;
    state.followZoom = null;
    hover.clear();
}

export function enterPlanet(index = state.selected) {
    route('orbit', { selected: index });
}

export function updateHash(mode = 'replace') {
    const q = new URLSearchParams();
    q.set('unit', selected().id);
    if (state.scene === 'system') q.set('system', String(state.system));
    if (state.scene === 'theory') {
        q.set('reader', state.reader);
        q.set('section', String(state.section));
    }
    if (state.scene === 'lab') q.set('model', state.lab);
    if (state.scene === 'craft') q.set('model', craftEntry().id);
    if (state.scene === 'surface' && state.explore) q.set('mode', 'esplora');
    if (state.scene === 'libro' && state.bookSection) q.set('sezione', state.bookSection);
    if (state.scene === 'pdf') {
        if (state.pdfDoc === 'fis') q.set('doc', 'fis');
        q.set('page', String(state.pdfPage));
    }
    // The simulation in progress travels in the address (2.1.0), so the same prova can be shared or reopened.
    if (state.scene === 'terminale' && state.terminal?.run && !state.terminal.run.modelli) {
        q.set('ambito', state.terminal.run.scope);
        q.set('seme', String(state.terminal.run.seed));
        q.set('quesiti', String(state.terminal.run.questions.length));
        if (state.terminal.run.avanzati) q.set('avanzati', '1');
    }
    if (moduleShelf?.open && moduleShelf.moduleId) q.set('modulo', moduleKey(moduleShelf.unit, moduleShelf.moduleId));
    const hash = state.scene === 'frontiera' ? indirizzoFrontiera(state.frontiera || {}) : `#/${state.scene}?${q}`;
    if (location.hash !== hash)
        history[mode === 'push' ? 'pushState' : 'replaceState'](mode === 'push' ? null : history.state, '', hash);
}

/** The module named by the address (1.106.0), opened once the shelf of the modules exists. */
let pendingModule = null;

export function openModuleOfHash(key) {
    if (!key) return;
    if (!moduleShelf) {
        pendingModule = key;
        return;
    }
    if (moduleShelf.open && moduleKey(moduleShelf.unit, moduleShelf.moduleId) === key) return;
    moduleShelf.openModule(key, { from: 'ricerca' });
}

export function openPendingModule() {
    const key = pendingModule;
    pendingModule = null;
    openModuleOfHash(key);
}

export function openTheory(id = 'math-c08', section = 0) {
    const m = moduleById(id);
    if (m) state.selected = m.planetIndex;
    if (lessons[id]) {
        route('theory', { reader: id, section: clamp(section, 0, lessons[id].sections.length - 1) });
    } else if (m?.curriculum && education) {
        openCourse(m.id, 1);
    } else if (m?.source) {
        openPDF(m.source.pdfPages[0], docOf(m.source));
    } else route('briefing');
}

export function openPDF(page, doc = 'mat') {
    const key = docKey(doc);
    route('pdf', { pdfDoc: key, pdfPage: clamp(page, 1, DOCUMENTS[key].pages), pdfZoom: 1 });
}

/** Opens the book chapter of a unit, or flies to its planet when the chapter is not written yet. */
// Without its chapter a unit of the curriculum opens its course, where the theory is (1.109.0).
export function openChapter(id, section = null) {
    const m = moduleById(id);
    if (!m) return;
    if (book?.has(id)) route('libro', { selected: m.planetIndex, bookSection: section });
    else if (m.curriculum) {
        openCourse(m.id);
        say('Capitolo in preparazione: ecco l’unità «' + m.title + '».');
    } else {
        route('orbit', { selected: m.planetIndex });
        say('Capitolo in preparazione: ecco il pianeta di «' + m.title + '».');
    }
}

export function goHome() {
    state.menu = false;
    state.settings = false;
    if (state.scene !== 'galaxy') route('galaxy');
    atlas?.open('welcome');
}

/** A unit opened as from the list of the topics: its chapter, its guided path or its card. */
// 1.106.0: a unit opens its guided mission first in every discipline; the chapter of the book has its own buttons.
export function openUnit(id) {
    const m = moduleById(id);
    if (!m) return;
    if (m.curriculum) openCourse(m.id);
    else if (book?.has(m.id)) openChapter(m.id);
    else {
        selectIndex(m.planetIndex);
        route('briefing');
    }
}

/** A thematic path in the library of the modules, or the tab of the paths when `id` is null. */
export function openThematic(id) {
    state.pathsKind = 'tematici';
    route('moduli');
    library?.show('percorsi', id);
}

function backEntry() {
    const e = { scene: state.scene, system: state.system, selected: state.selected };
    if (state.scene === 'surface')
        Object.assign(e, {
            explore: !!state.explore && !!state.avatar,
            avatar: state.avatar,
            lander: state.lander,
            flight: state.flight,
            region: state.region,
            focus: state.exploreFocus,
            yaw: state.yaw,
            chaseYaw: state.chaseYaw
        });
    if (state.scene === 'galaxy' && atEntrance()) e.entrance = true;
    if (state.scene === 'system' && state.cruise) e.cruise = true;
    if (!WORLD_SCENES.includes(state.scene))
        e.extra = {
            reader: state.reader,
            section: state.section,
            pdfDoc: state.pdfDoc,
            pdfPage: state.pdfPage,
            journalTab: state.journalTab,
            craftModel: state.craftModel,
            bookSection: state.bookSection,
            selected: state.selected,
            unit: education?.id
        };
    return e;
}

/** Opens the catalogue on a model, from the system, from a station or ship of the scene or, for the models of
 * the living worlds, from the exploration of a planet. */
export function openCraft(id = null) {
    const e = modelById(id) || craftList({ system: state.system })[0];
    Object.assign(state, {
        craftModel: e.id,
        craftPage: null,
        craftScope: 'sistema',
        craftListOpen: false,
        craftDrill: null,
        craftFamily: null,
        craftGroup: 'tutti'
    });
    route('craft', { craftModel: e.id, ...(e.family === 'mondi' ? { selected: e.planet } : {}) });
}

export function pickCraft(e) {
    if (!e) return;
    state.craftModel = e.id;
    state.craftPage = null;
    if (state.craftDrill?.id !== e.id) state.craftDrill = null;
    updateHash();
}

export function apriFrontiera(dove = {}) {
    state.daGalassia = state.scene === 'galaxy';
    state.versoGaia = false;
    state.frontiera = dove;
    if (state.scene === 'frontiera') updateHash('push');
    else route('frontiera');
}

/** The frontier from its doors in the site: the last galaxy visited opens again, the cluster the first time. */
export function entraFrontiera() {
    const g = store.data.preferences.galassia;
    apriFrontiera(g ? { galassia: g } : {});
}
