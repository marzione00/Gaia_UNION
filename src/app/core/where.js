/** Yes-or-no questions about where the reader is, answered from the state alone. */
import { frontiera, scenaFrontiera } from './context.js';
import { state, WORLD_SCENES } from './state.js';

/** Whether the menu or the settings cover the view: pointers and keys then belong to them. */
export const covered = () => !!(state.menu || state.settings);

/** The pages of text that scroll with the wheel and with the arrows. */
export const scrolls = () => ['theory', 'pdf', 'quiz', 'sources', 'journal'].includes(state.scene);

/** The views where two fingers move the camera closer or away. */
export const pinchable = () =>
    ['galaxy', 'system', 'orbit'].includes(state.scene) ||
    mappaFrontiera() ||
    (state.scene === 'surface' && !state.explore);

/** The open wild region of the planet (1.96.0, src/worlds/globe.js), or null at the base. */
export const wildRegion = () => (state.region && state.region !== 'base' ? state.region : null);

export const physicsOpen = () => state.scene === 'orbit' && state.physicsFor === state.selected;

export const expeditionsOpen = () => state.scene === 'orbit' && state.expeditionsFor === state.selected;

/** The cruiser docked at a port while its shuttle is on the planet of this orbit, or null. */
export const mothershipHere = () => {
    const M = state.mothership;
    return M && M.system === state.system && M.index === state.selected ? M : null;
};

/** The history of the pages (1.104.2): each page remembers the view it was opened from, a page or a view of the map,
 * and the back of the page (the button in the top bar, Esc, Backspace, ←) leads there. A view of the map reached
 * without going back starts a new history. For a walk or a flight the explorer, the ship and the region are kept,
 * so that they go on where they were; for the cruiser, its own memory (S.cruiseAway) is used. */
export const pageBack = () => !WORLD_SCENES.includes(state.scene) && !!state.back?.length;

/** Pages that draw their own button ← in the row of levels; the others show the way back in the top bar. */
const OWN_BACK = ['craft', 'ship', 'gaia', 'outpost'];

export const backBar = () => pageBack() && !OWN_BACK.includes(state.scene);

/** Whether the reader is in the orbit of a planet of the system where the cruiser waits. */
export const awayOrbit = () =>
    !!state.cruiseAway && state.scene === 'orbit' && state.system === state.cruiseAway.system;

/** The orbit entered from the cruiser (ORBIT) or reached by the ship of the shuttle: there one level up is the cruiser. */
export const orbitFromCruiser = () =>
    state.scene === 'orbit' && (!!mothershipHere() || (awayOrbit() && state.cruiseAway.orbit === state.selected));

/** Whether the cruiser lies alongside a station: the tube reaching out, holding or drawing back. */
export const moored = () => ['aggancio', 'attraccato', 'sgancio'].includes(state.cruise?.dock?.phase);

/** Whether the 'frontiera' scene shows the cluster or the map of a galaxy, the page over it being closed. */
export const mappaFrontiera = () => state.scene === 'frontiera' && !!frontiera?.mappa3D && !!scenaFrontiera?.posa;
