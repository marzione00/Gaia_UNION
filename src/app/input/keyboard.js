/** The keyboard. A key goes through the handlers below in order: the first that wants it returns true and the others do
 * not see it. What covers the view comes first (tour, search, pages), then the vehicles, last the view itself. */
import { keyPlace } from '../../navigation/tasti.js';
import { parentOf } from '../../scene/levels.js';
import { atlas, renderer, world } from '../core/context.js';
import { input } from '../core/input.js';
import { say } from '../core/messages.js';
import { state } from '../core/state.js';
import { activeEducation } from '../core/units.js';
import { covered, pageBack, scrolls } from '../core/where.js';
import { pressButtonKey, toggleKeyGuide } from '../navigation/keys.js';
import { backToParent, changeZoom } from '../navigation/levels.js';
import { enterPlanet, enterSystem, route, stopFollow } from '../navigation/routes.js';
import { startEdit } from './editing.js';
import { bookKeys, consoleKeys, fieldKeys, frontierKeys, libraryKeys, searchKeys, tourKeys } from './page-keys.js';
import { cruiserBackKeys, cruiserKeys, explorerKeys, flightKeys, plain } from './vehicle-keys.js';

const free = () => !covered() && !state.editing;

/** The guide of the keys (1.104.0): H or ? opens and closes it, Esc closes it before going back. */
function guideKeys(e) {
    if (free() && plain(e) && !e.repeat && ['h', 'H', '?'].includes(e.key)) {
        e.preventDefault();
        toggleKeyGuide();
        return true;
    }
    if (e.key === 'Escape' && state.keyGuide && !covered()) {
        e.preventDefault();
        state.keyGuide = false;
        return true;
    }
    return false;
}

/** Backspace climbs one level, like Esc and the button ← (1.80.0). */
function backspaceKey(e) {
    if (e.key !== 'Backspace' || !free() || !(parentOf(state) || pageBack())) return false;
    e.preventDefault();
    if (state.zoneMap) state.zoneMap = null;
    else if (state.chart) state.chart = null;
    else backToParent();
    return true;
}

/** Esc closes what is open, from the smallest thing to the page. */
function escapeKey(e) {
    if (e.key !== 'Escape') return false;
    for (const panel of ['zoneMap', 'chart', 'hangar'])
        if (state[panel]) {
            state[panel] = null;
            return true;
        }
    if (state.scene === 'system' && state.follow && free()) {
        stopFollow();
        return true;
    }
    if (free()) backToParent();
    state.menu = false;
    state.settings = false;
    state.quizSolution = false;
    return true;
}

/** Ctrl+K before the search of the site is ready: the search of the units. */
function catalogueKey(e) {
    if (!(e.ctrlKey || e.metaKey) || e.key.toLowerCase() !== 'k') return false;
    e.preventDefault();
    route('catalogue');
    startEdit('search');
    return true;
}

/** In the system, in orbit and at the station of the surface (1.104.0) a key of the table src/navigation/tasti.js runs
 * its button: C the cruiser, Invio down a level, V pilot, N the hangar, E explore, M the map of the zone. */
function buttonKeys(e) {
    // The map of the zone opened from the station closes with M too (1.104.0).
    if (state.scene === 'surface' && state.zoneMap && !state.explore && e.key.toLowerCase() === 'm' && !e.repeat) {
        state.zoneMap = null;
        return true;
    }
    if (!['sistema', 'orbita', 'superficie'].includes(keyPlace(state)) || !free() || !plain(e) || e.repeat)
        return false;
    if (!pressButtonKey(e)) return false;
    e.preventDefault();
    return true;
}

const scrollBy = pixels => (state.scroll = Math.min(state.maxScroll, Math.max(0, state.scroll + pixels)));

/** Up and down: the text of a page, the height of the camera elsewhere. */
function verticalKey(e, way) {
    e.preventDefault();
    if (scrolls()) scrollBy(way * 65);
    else state.pitch = Math.min(1.2, Math.max(0.1, state.pitch - way * 0.07));
}

function pageKey(e, way) {
    e.preventDefault();
    if (['mission', 'pilot'].includes(state.scene)) activeEducation().page += way;
    else scrollBy(way * renderer.h * 0.7);
}

function enterKey() {
    if (state.scene === 'galaxy') enterSystem();
    else if (state.scene === 'system' && world.cameraProgress === 1 && state.observedBody === null) enterPlanet();
}

function pauseKey(e) {
    e.preventDefault();
    state.paused = !state.paused;
    say(state.paused ? 'Moto in pausa: Spazio lo riprende.' : 'Moto ripreso.');
}

/** The keys of every view: camera, scroll, zoom, pause. */
const VIEW_KEYS = {
    ArrowLeft: () => (state.yaw -= 0.1),
    ArrowRight: () => (state.yaw += 0.1),
    ArrowUp: e => verticalKey(e, -1),
    ArrowDown: e => verticalKey(e, 1),
    PageUp: e => pageKey(e, -1),
    PageDown: e => pageKey(e, 1),
    '+': () => changeZoom(0.9),
    '-': () => changeZoom(1 / 0.9),
    Enter: enterKey,
    ' ': pauseKey
};

const HANDLERS = [
    tourKeys,
    searchKeys,
    bookKeys,
    libraryKeys,
    frontierKeys,
    e => !!atlas?.key(e),
    consoleKeys,
    fieldKeys,
    guideKeys,
    cruiserBackKeys,
    backspaceKey,
    escapeKey,
    catalogueKey,
    flightKeys,
    cruiserKeys,
    explorerKeys,
    buttonKeys,
    e => !!VIEW_KEYS[e.key]?.(e)
];

export function keyDown(e) {
    HANDLERS.some(handle => handle(e));
}

export function keyUp(e) {
    input.held.delete(e.key.toLowerCase());
    if (e.key === 'Shift') input.held.delete('shift');
}
