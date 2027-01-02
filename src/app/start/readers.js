/** The HTML pages over the canvas: book, modules of the planets, library of the modules and search of the site. */
import { caricaArtes, posto } from '../../artes.js';
import { BookReader } from '../../book/reader.js';
import { ModuleLibrary } from '../../moduli/biblioteca-vista.js';
import { setReview, touchRecent } from '../../moduli/biblioteca.js';
import { ModuleView, splitKey } from '../../moduli/vista.js';
import { SiteSearch } from '../../navigation/ricerca-vista.js';
import { registraNomi } from '../../quiz/padronanza.js';
import { areaOf } from '../../scene/systems.js';
import { Fogli } from '../../ui/fogli.js';
import { connect, library, moduleShelf } from '../core/context.js';
import { signatures } from '../core/input.js';
import { barHeight } from '../core/layout.js';
import { say } from '../core/messages.js';
import { hasRead, hasSolved, markRead, markSolved } from '../core/progress.js';
import { json, text } from '../core/resources.js';
import { state, store } from '../core/state.js';
import { exploreReady, moduleById, selected } from '../core/units.js';
import { selectEntry } from '../exploration/explorer.js';
import { goToModule } from '../exploration/go-to-module.js';
import { exploreEntries } from '../exploration/record.js';
import { backToParent } from '../navigation/levels.js';
import { leaveLibrary } from '../navigation/library.js';
import { openChapter, openCourse, openPendingModule, route, updateHash } from '../navigation/routes.js';
import { loadSearch, searchEntries } from '../navigation/search-index.js';
import { closeSearch, recentEntries, resumeEntry, searchGo } from '../navigation/search.js';
import { expeditionLine } from '../screens/orbit/expeditions.js';

const saySolved = value => say(value ? 'Esercizio segnato come risolto.' : 'Esercizio di nuovo da risolvere.');

/** The chapters of the book written so far (content/libro/index.json). */
function createBook(chapters) {
    return new BookReader({
        index: chapters,
        fetchText: path => text(path, 'Capitolo mancante: '),
        onClose: () => backToParent(),
        onUnit: (unit, anchor) => openChapter(unit, anchor),
        onMission: unit => {
            if (moduleById(unit)?.curriculum) openCourse(unit);
        },
        onRead: (unit, id) => markRead('libro:' + unit + '#' + id),
        isRead: (unit, id) => hasRead('libro:' + unit + '#' + id),
        onSolved: (unit, id, value) => {
            if (markSolved(unit, id, value)) saySolved(value);
        },
        isSolved: hasSolved,
        after: unit => {
            caricaArtes(json);
            return posto('luogo', unit);
        },
        expeditionNote: unit => expeditionLine(unit),
        unitInfo: unit => {
            const m = moduleById(unit);
            return m ? { title: m.title, area: areaOf(m.planetIndex).name } : null;
        },
        top: barHeight
    });
}

/** The modules of the planets (1.82.0): the index is small, the text of a module comes when it is opened. */
function createModuleShelf(index) {
    const reviewed = (key, id) => store.data.moduli.rivedere.some(x => x.k === key + '#' + id);
    // The diary keeps the exercises of a module under its unit, with the module in front of the exercise.
    const solution = (key, id) => {
        const p = splitKey(key);
        return [p.unit, p.id + '-' + id];
    };
    return new ModuleView({
        index: registraNomi(index),
        fetchText: path => text(path, 'Modulo mancante: '),
        onClose: () => {
            signatures.buttons = '';
            updateHash();
        },
        canGo: unit => state.scene === 'surface' && state.explore && exploreReady() && selected().id === unit,
        onGo: (unit, m) => {
            const k = exploreEntries().findIndex(e => e.type === m.luogo.type && e.index === m.luogo.index);
            if (k < 0) return;
            selectEntry(k);
            state.exploreCard = true;
        },
        onChapter: (unit, anchor) => {
            moduleShelf.close();
            openChapter(unit, anchor);
        },
        onRead: (key, id) => markRead('modulo:' + key + '#' + id),
        isRead: (key, id) => hasRead('modulo:' + key + '#' + id),
        onSolved: (key, id, value) => {
            if (markSolved(...solution(key, id), value)) saySolved(value);
        },
        isSolved: (key, id) => hasSolved(...solution(key, id)),
        // The library of the modules (1.91.0): exercises to review, modules opened last, the way back to it.
        onReview: (key, id, title, value) => {
            if (!setReview(store.data.moduli, key + '#' + id, title, value)) return;
            store.save();
            say(
                value
                    ? 'Esercizio aggiunto agli esercizi da rivedere della biblioteca dei moduli.'
                    : 'Esercizio tolto dagli esercizi da rivedere.'
            );
        },
        isReview: reviewed,
        onOpen: key => {
            touchRecent(store.data.moduli, key);
            store.save();
            updateHash();
        },
        onLibrary: () => {
            if (state.scene === 'moduli') library?.show();
            else route('moduli');
        },
        top: barHeight
    });
}

/** The library of the modules (1.91.0): every module of every planet, the thematic paths and the progress. */
function createLibrary() {
    return new ModuleLibrary({
        index: moduleShelf.index,
        fetchJson: path => json(path),
        openModule: (key, section) => moduleShelf.openModule(key, { from: 'biblioteca', section }),
        goTo: e => goToModule(e),
        readCount: e => moduleShelf.readCount(e.unit, { id: e.id, sezioni: e.sections }),
        log: () => store.data.moduli,
        onReview: (key, id, title, value) => {
            if (setReview(store.data.moduli, key + '#' + id, title, value)) store.save();
        },
        onClose: () => leaveLibrary(),
        onUnitPaths: () => {
            state.pathsKind = 'unita';
            route('paths');
        },
        top: barHeight
    });
}

/** The search of the whole site (1.92.0): pages, units, chapters, modules, paths, laboratories, areas, places and
 * species, with «Riprendi» while the field is empty. */
function createSearch() {
    return new SiteSearch({
        entries: () => searchEntries(),
        load: () => loadSearch(),
        onGo: g => searchGo(g),
        onClose: () => closeSearch(),
        resume: () => resumeEntry(),
        recent: () => recentEntries(),
        top: barHeight
    });
}

export async function createReaders(chapters) {
    connect({ fogli: new Fogli(), book: createBook(chapters) });
    connect({ moduleShelf: createModuleShelf(await json('content/moduli/index.json').catch(() => null)) });
    openPendingModule();
    if (moduleShelf.index) connect({ library: createLibrary() });
    connect({ siteSearch: createSearch() });
}
