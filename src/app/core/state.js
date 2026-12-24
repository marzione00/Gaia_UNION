/** The state of the page and the diary of the reader. `state` holds what the open view shows and is written by every area; `store` keeps the saved progress. */
import { NavigationMemory } from '../../scene/navigation.js';
import { HoverTarget, MIN_STARS, systemForPlanet } from '../../scene/systems.js';
import { openStore } from '../../store.js';
import { startGraphics } from '../../ui/adaptive.js';

export const VERSION = '3.6.0-probabilita';

/** The address the page was opened with. */
export const initialHash = globalThis.location?.hash ?? '';

const prefers = query => !!globalThis.matchMedia?.(query).matches;

export const store = openStore();

export const state = {
    scene: 'galaxy',
    selected: 7,
    system: systemForPlanet(7),
    hoveredTarget: null,
    observedBody: null,
    sector: -1,
    node: 0,
    station: 0,
    quality: MIN_STARS,
    graphics: startGraphics(
        store.data.preferences.graphics,
        store.data.preferences.graphicsSet,
        prefers('(pointer: coarse)'),
        Math.min(globalThis.innerWidth || 1280, globalThis.innerHeight || 800)
    ),
    yaw: 0,
    pitch: 0.45,
    distance: 60,
    time: 0,
    paused: !store.data.preferences.motion || prefers('(prefers-reduced-motion: reduce)'),
    scroll: 0,
    maxScroll: 0,
    reader: 'math-c08',
    section: 0,
    light: false,
    pdfPage: 245,
    pdfZoom: 1,
    lab: 'daisyworld',
    lum: 1,
    death: 0.3,
    sim: null,
    sweep: null,
    labValues: {
        p: 80,
        x: 13,
        base: 'quadratic',
        a: 1,
        b: 1,
        h: 0,
        k: 0,
        index: 2,
        mode: 'root',
        m1: 1,
        q1: 0,
        m2: -1,
        q2: 5,
        initial: 100,
        loss: 0.1,
        t: 10,
        zeroA: -2,
        zeroB: 1,
        pole: 3
    },
    labCompare: null,
    quizIndex: 0,
    quizFilter: null,
    quizMode: 'training',
    examSubmitted: false,
    exam: {},
    quizSolution: false,
    catalogPage: 0,
    query: '',
    editing: null,
    journalTab: 'studio',
    menu: false,
    settings: false,
    popup: null,
    loaded: false,
    contextLost: false,
    lastFrameMs: 0,
    toast: '',
    toastUntil: 0,
    focusId: null,
    explore: false,
    exploreEntry: 0,
    exploreTrait: 0,
    exploreFocus: null,
    exploreGoal: null,
    exploreTarget: null,
    exploreBlend: 0,
    // The console of the simulations (2.1.0): the typed line, how far the buffer is scrolled back, and the pending reading of a bank.
    terminal: null,
    termInput: '',
    termScroll: 0,
    termBusy: false,
    termGrid: null,
    termQueue: null,
    termAvanzati: null,
    termSvela: null,
    termRighe: 0,
    termScelta: null,
    termMappa: false,
    termAcceso: 0,
    termVisto: 0,
    termStampa: false,
    termReferto: null,
    termRuota: 0,
    termFigura: null,
    termCapo: false
};

/** State of the graphics that adapt to the device (1.77.0). */
export const adaptive = {};

export const navigation = new NavigationMemory(),
    hover = new HoverTarget();

/** The views of the map: leaving the system for one of them ends the command of the cruiser; any other view is a page,
 * from which the cruiser is taken back (1.104.1). */
export const WORLD_SCENES = ['galaxy', 'region', 'system', 'orbit', 'surface'];
