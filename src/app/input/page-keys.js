/** The keys of the pages that cover the view: first visit, search, book, modules, frontier, console and text fields. */
import { fogli, frontiera, moduleShelf, scenaFrontiera, siteSearch } from '../core/context.js';
import { editor } from '../core/dom.js';
import { state } from '../core/state.js';
import { covered, mappaFrontiera } from '../core/where.js';
import { leaveFrontiera } from '../navigation/frontier.js';
import { toggleKeyGuide } from '../navigation/keys.js';
import { backToParent, changeZoom } from '../navigation/levels.js';
import { leaveLibrary } from '../navigation/library.js';
import { closeSearch, openSearch } from '../navigation/search.js';
import { endTour, tourStep } from '../navigation/tour.js';
import { termCommand } from '../screens/console/commands.js';
import { finishEdit } from './editing.js';
import { plain } from './vehicle-keys.js';

/** The first visit (1.93.0): Esc closes it, the arrows and Enter move between its steps. */
export function tourKeys(e) {
    if (!state.tour) return false;
    const act = key => {
        if (key === 'Escape') return endTour;
        if (!state.tour.profile) return null;
        if (key === 'ArrowRight' || key === 'Enter') return () => tourStep(1);
        return key === 'ArrowLeft' ? () => tourStep(-1) : null;
    };
    const action = act(e.key);
    if (action) {
        e.preventDefault();
        action();
    }
    return true;
}

/** The search of the whole site (1.92.0) keeps the keys while it is open; / and Ctrl+K open it from anywhere. */
export function searchKeys(e) {
    if (siteSearch?.visible && !covered()) {
        if (e.key === 'Escape') {
            e.preventDefault();
            closeSearch();
        }
        return true;
    }
    if (!siteSearch) return false;
    const typing = ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target?.tagName) || e.target?.isContentEditable,
        shortcut = (e.ctrlKey || e.metaKey) && !e.altKey && e.key.toLowerCase() === 'k',
        slash = e.key === '/' && !typing && plain(e);
    if (!shortcut && !slash) return false;
    e.preventDefault();
    openSearch();
    return true;
}

/** In the book the browser scrolls and selects text; only Escape goes back to the planet. */
export function bookKeys(e) {
    if (state.scene !== 'libro' || covered()) return false;
    if (e.key === 'Escape') backToParent();
    return true;
}

/** Over the modules of a planet (1.82.0) the explorer stays still and Escape goes back one step; in the library of the
 * modules (1.91.0) the keys belong to the page and Escape closes it. */
export function libraryKeys(e) {
    if (covered()) return false;
    if (moduleShelf?.open) {
        if (e.key === 'Escape') {
            e.preventDefault();
            moduleShelf.back();
        }
        return true;
    }
    if (state.scene !== 'moduli') return false;
    if (e.key === 'Escape') leaveLibrary();
    return true;
}

/** How far each arrow turns the camera of the cluster, in pixels of a drag. */
const FRONTIER_TURNS = { ArrowLeft: [-14, 0], ArrowRight: [14, 0], ArrowUp: [0, 24], ArrowDown: [0, -24] };

/** The cluster and the maps of the frontier (3.4.0): the arrows turn the view, Esc climbs one level. In the panel the
 * arrows scroll the text. */
function clusterKeys(e) {
    const inPanel = !!e.target?.closest?.('.fr-pannello'),
        stop = action => {
            e.preventDefault();
            action();
        };
    if (['h', 'H', '?'].includes(e.key)) stop(toggleKeyGuide);
    else if (['Escape', 'Backspace'].includes(e.key)) stop(state.keyGuide ? toggleKeyGuide : () => frontiera.sali());
    else if (['+', '=', '-'].includes(e.key)) stop(() => changeZoom(e.key === '-' ? 1 / 0.86 : 0.86));
    else if (!inPanel && FRONTIER_TURNS[e.key]) stop(() => scenaFrontiera.gira(...FRONTIER_TURNS[e.key]));
    else if (!inPanel && e.key === 'Home') stop(() => scenaFrontiera.riporta());
}

export function frontierKeys(e) {
    if (covered()) return false;
    if (mappaFrontiera()) {
        if (!plain(e) || e.key === 'Tab') return false;
        clusterKeys(e);
        return true;
    }
    if (state.scene !== 'frontiera') return false;
    if (e.key === 'Escape') {
        if (frontiera?.aperta) frontiera.sali();
        else leaveFrontiera();
    }
    return true;
}

/** The keys that scroll the sheet of a question, when it is open. */
const SHEET_KEYS = { ArrowUp: -1, ArrowDown: 1, PageUp: 'su', PageDown: 'giu', Home: 'inizio', End: 'fine' };

/** The console of the simulations (2.1.0): Enter runs the line, the arrows scroll the register, Esc leaves. Home and End
 * (2.5.0) reach the two ends of the register while the line of the command is empty. */
export function consoleKeys(e) {
    if (state.editing !== 'terminale' || e.target !== editor || !plain(e)) return false;
    const { key } = e,
        ends = ['Home', 'End'].includes(key),
        lines = state.termGrid?.maxScroll || 0,
        page = Math.max(8, (state.termGrid?.height || 9) - 2);
    if (key === 'Enter') {
        e.preventDefault();
        const line = state.termInput;
        state.termInput = '';
        editor.value = '';
        if (line.trim()) termCommand(line);
    } else if (key === 'Escape') {
        e.preventDefault();
        finishEdit(false);
        backToParent();
    } else if (key in SHEET_KEYS && (!ends || !state.termInput)) {
        e.preventDefault();
        if (fogli?.aperto('quesito')) fogli.scorri('quesito', SHEET_KEYS[key]);
        else if (key === 'Home') state.termScroll = lines;
        else if (key === 'End') state.termScroll = 0;
        else {
            const step = ['PageUp', 'PageDown'].includes(key) ? page : 1;
            state.termScroll = ['ArrowUp', 'PageUp'].includes(key)
                ? Math.min(lines, state.termScroll + step)
                : Math.max(0, state.termScroll - step);
        }
    }
    return true;
}

/** While the reader types, the keys belong to the field; Tab, and Enter or the space bar on a button, to the browser. */
export function fieldKeys(e) {
    if (e.target === editor) {
        if (e.key === 'Escape' || (state.editing === 'page' && e.key === 'Enter')) {
            e.preventDefault();
            finishEdit();
        }
        return true;
    }
    const tag = e.target?.tagName;
    return e.key === 'Tab' || tag === 'INPUT' || (tag === 'BUTTON' && ['Enter', ' '].includes(e.key));
}
