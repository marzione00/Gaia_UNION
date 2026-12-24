import './compat.js';
import { avanza, concludi, annulla } from './avvio.js';
import {
    aggiorna as aggiornaPadronanza,
    unitaDaRipassare,
    elenco as elencoConcetti,
    deboli as concettiDeboli,
    conta as contaPadronanza,
    moduloPer,
    registraNomi,
    nomeConcetto
} from './quiz/padronanza.js';
import { AtlasUI } from './navigation/atlas-ui.js';
import { CourseUI } from './education/course-ui.js';
import { loadCurriculum } from './education/curriculum-loader.js';
import { fetchJsonWithRetry } from './education/resource-loader.js';
import { MissionUI } from './education/mission-ui.js';
import {
    MIN_STARS,
    UNIT_COUNT,
    AREAS,
    systemForPlanet,
    indicesForSystem,
    areaOf,
    unitPlace,
    highlightSystemStars,
    HoverTarget,
    bodyAtTime
} from './scene/systems.js';
import { NavigationMemory } from './scene/navigation.js';
import { parentOf, zoomStep, pullShown, pinchFactor } from './scene/levels.js';
import { sceneMetadata, planetProfile, PlanetTextures } from './scene/assets.js';
import { resolveRoute } from './routing.js';
import { CRAFT, CRAFT_BY_ID, GROUPS, craftList, craftStep, craftCard, craftText } from './craft/registry.js';
import { worldModels, worldCard, WORLD_GROUPS, WORLD_KINDS } from './worlds/catalogo.js';
import { CHAIN_STATIONS, chainable, chainStation, chainExercises } from './craft/esercizi-catene.js';
import { GPU, color, clamp, project, transform, mesh } from './renderer.js';
import {
    World,
    RESEARCH,
    EDGES,
    box,
    FOLLOW_ZOOM,
    FOLLOW_LIMITS,
    followFrame,
    followKey,
    SITE_TINTS,
    RARE_TINT,
    FIND_TINT,
    displayRadius
} from './scene/world.js';
import { whatHappens } from './craft/succede.js';
import {
    newExplorer,
    stepExplorer,
    toggleRover,
    travelTo,
    freeSpot,
    jumpOf,
    packOf,
    forward as aheadOf,
    METRE,
    G0,
    JUMP,
    EDGE,
    PACK
} from './worlds/explorer.js';
import { knownPlaces, placeAt, travelTimes, minutesText, PLACE_WORDS } from './worlds/travel.js';
import { UI, C, T, ImageCache, caseLabel, DISCIPLINE, fmtNum } from './ui/toolkit.js';
import { FrameMeter, diagnosticLines, mountDiagnostics } from './ui/diagnostics.js';
import { adaptStep, startGraphics, NAMES as GRAPHICS_NAMES } from './ui/adaptive.js';
import { DOCUMENTS, docOf, docKey, printedLabel } from './documents.js';
import {
    newTerminal,
    execute as runCommand,
    tick as tickTerminal,
    snapshot as termSnapshot,
    resume as termResume,
    say as scriviTerm,
    trascorso as termTrascorso
} from './quiz/terminale.js';
import { paint as paintConsole, paintMappa, paintFigura, keys as consoleKeys } from './quiz/vista.js';
import { scheda as schedaQuesito, chiave as chiaveScheda } from './quiz/scheda.js';
import { Fogli } from './ui/fogli.js';
import {
    quota as quotaUnita,
    fatto as fattoUnita,
    sezioni as sezioniArgomenti,
    elenco as elencoArgomenti
} from './navigation/argomenti.js';
import { conti as contiStudio, quadro as quadroStudio } from './navigation/studio.js';
import {
    contenuto as contenutoReferto,
    impagina as impaginaReferto,
    pdf as pdfReferto,
    nomeFile as nomeReferto,
    misura as misuraReferto
} from './quiz/referto.js';
import {
    DISCIPLINE as SCELTA_DISCIPLINE,
    unitaDi,
    nuovaScelta,
    riallinea,
    alterna,
    tutteNessuna,
    ambitoDi,
    quesitiDi
} from './quiz/scelta.js';
import { scopeLabel, chiaveAmbito } from './quiz/simulazione.js';
import { risorsa, cambiaLingua, inglese, parola } from './lingua.js';
import { store as bankStore, scopesFromRegister, knownScope, reserveFor } from './quiz/banche.js';
import { pilotWorld, worldParameters } from './worlds/pilots.js';
import { planetGenomes, planetSpecies, planetEndemics, planetSurface } from './worlds/surface.js';
import { placeList } from './worlds/places.js';
import { BIOME, biomesOf } from './worlds/biomes.js';
import { SITE_KINDS, STATES, siteList } from './worlds/sites.js';
import { RARE_KINDS, rareList } from './worlds/wonders.js';
import { FIND_KINDS, FIND_SCAN } from './worlds/finds.js';
import { WEATHER_KINDS, strengthWord } from './worlds/weather.js';
import {
    axesOf,
    bearingOf,
    pointOf,
    compassMarks,
    detect,
    distanceText,
    SCAN_RANGE,
    SCAN_COOLDOWN,
    COMPASS_FIELD
} from './worlds/compass.js';
import {
    LANDER,
    SHIP_NAME,
    LANDER_METRES,
    BOARD,
    DESCENT,
    setShip,
    currentShip,
    prepareZone,
    landingSpot,
    landerPose,
    landerState,
    landerStory,
    cruiseAt,
    cruiseSeconds,
    descentSpeed,
    landingDrop
} from './worlds/lander.js';
import { lifelessReason } from './worlds/species.js';
import { planetPhysics, physicsRows, physicsText, speciesCount, it as italian } from './worlds/planet-physics.js';
import { cleanPassages, exploration, linkOpen } from './navigation/passages.js';
import {
    INSTRUMENTS,
    BASE_ROWS,
    SURFACE_ROWS,
    instrumentForRow,
    cleanInstrumentSections,
    obtainedBy,
    onBoard,
    sectionsLeft,
    explorerMode
} from './navigation/instruments.js';
import {
    SIGNATURES,
    VERDICTS,
    OUTCOMES,
    REFERENCE_WORLDS,
    SOURCES as GAIA_SOURCES,
    diagnosis
} from './worlds/biosignatures.js';
import {
    cleanExpeditionLists,
    expeditionProgress,
    expeditionTotals,
    setSolved,
    solvedKey
} from './navigation/expeditions.js';
import { PATH_STEPS, LAB_STAGE, cleanChapterSections, outpostReport } from './navigation/outposts.js';
import { ARM_NAMES, regionReport } from './navigation/regions.js';
import { SYNTHESIS_WORLDS, modelText } from './worlds/synthesis.js';
import { BookReader } from './book/reader.js';
import { LABORATORI as LAB_FRONTIERA } from './frontiera/laboratori/indice.js';
import { creaAmmasso, indirizzo as indirizzoFrontiera } from './frontiera/ammasso.js';
import { ModuleView, moduleKey, splitKey } from './moduli/vista.js';
import { ModuleLibrary } from './moduli/biblioteca-vista.js';
import { touchRecent, setReview, pathProgress } from './moduli/biblioteca.js';
import { SiteSearch } from './navigation/ricerca-vista.js';
import { PROFILES, TOURS, tourTarget } from './navigation/visita.js';
import { milestones, areaLight, passport, planetLight } from './navigation/taccuino.js';
import { KEYS, buttonKey, keyPlace, keyGuideLines, keyName } from './navigation/tasti.js';
import { unitStatus } from './navigation/atlas-model.js';
import { Sounds, ambientFor } from './audio/suoni.js';
import { voiceSystem, voiceOrbit, voiceHint, voiceModule } from './navigation/voce.js';
import {
    pageEntries,
    unitEntries,
    areaEntries,
    chapterEntries,
    moduleEntries,
    pathEntries,
    labEntries,
    frontierEntries,
    worldEntries
} from './navigation/ricerca.js';
import { moduleSignals, signalHere, arrivalText, baseOfZone } from './moduli/segnali.js';
import { fittedRows } from './education/course-ui.js';
import { descriptor as modelDescriptor } from './models/curriculum.js';
import { openStore, grade } from './store.js';
import {
    newFlight,
    stepFlight,
    chaseView,
    heightOver,
    dipOf,
    flightModel,
    airDensity,
    entryPath,
    plasmaOf,
    FLY,
    CEILING,
    SPACE,
    RHO_EARTH
} from './worlds/flight.js';
import { bendStrength } from './scene/bend.js';
import {
    globe,
    regionOf as globeRegion,
    regionsOf as globeRegions,
    offPlane,
    onPlane,
    changePlane,
    RADIUS as GLOBE_RADIUS
} from './worlds/globe.js';
import { SHIPS, shipOf } from './craft/hangar.js';
import {
    newCruise,
    stepCruise,
    autopilot,
    nearest,
    CRUISE,
    canDock,
    startDock,
    stepDock,
    undock
} from './scene/cruise.js';
import { portTraffic, portName, SHUTTLE } from './scene/porto.js';
import { stationReport } from './craft/economy.js';
import {
    planetChart,
    chartPixels,
    regionsSeen,
    markRegion,
    regionPlaces,
    regionName,
    regionCount,
    toChart,
    fromChart,
    ownerIndex,
    groundMetres,
    arrival as travelArrival,
    scanReach,
    CHART_W,
    CHART_H,
    ARRIVE_OVER
} from './worlds/regioni.js';
import { AUTHOR, LICENCE, CREDIT, LICENCE_ROW } from './licenza.js';
import { simulate, sweep, DEFAULTS } from './models/daisyworld.js';
import {
    rectangleModel,
    transformFunction,
    radicalValue,
    intersectLines,
    exponentialReserve,
    halfLife,
    rationalValue,
    rationalSignAnalysis
} from './models/math.js';
const VERSION = '3.6.0-probabilita';
const canvas = document.querySelector('#gaia'),
    error = document.querySelector('#error'),
    editor = document.querySelector('#editor'),
    semantic = document.querySelector('#semantic');
const files = globalThis.__GAIA_FILES__ || {};
const initialHash = location.hash;
const asset = p => files[p]?.url || risorsa(p);
async function json(path) {
    if (files[path]?.json) return structuredClone(files[path].json);
    return fetchJsonWithRetry(asset(path));
}
function image(path) {
    return new Promise((yes, no) => {
        const i = new Image();
        i.onload = () => yes(i);
        i.onerror = () => no(Error('Texture mancante: ' + path));
        i.src = asset(path);
    });
}
const store = openStore();
// The ship of the hangar chosen before (1.99.0).
setShip(store.data.preferences.ship);
const S = {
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
        matchMedia('(pointer: coarse)').matches,
        Math.min(globalThis.innerWidth || 1280, globalThis.innerHeight || 800)
    ),
    yaw: 0,
    pitch: 0.45,
    distance: 60,
    time: 0,
    paused: !store.data.preferences.motion || matchMedia('(prefers-reduced-motion: reduce)').matches,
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
let education, pilotEducation, atlas;
/** State of the graphics that adapt to the device (1.77.0). */
const adaptive = {};
function activeEducation() {
    return S.scene === 'pilot' ? pilotEducation : education;
}
function openCourse(id, stage = null) {
    const m = moduleById(id);
    if (!m) return;
    selectIndex(m.planetIndex);
    education.select(id);
    if (stage !== null) education.setStage(stage);
    route('mission');
}
function openExternal(url) {
    if (!education.bundle.sources.some(s => s.url === url)) throw Error('Fonte non registrata');
    window.open(url, '_blank', 'noopener,noreferrer');
}
let R,
    U,
    W,
    cache,
    data,
    lessons,
    questions,
    readerIndex,
    textureManifest,
    worlds = { worlds: [] },
    raf,
    prevTime = 0,
    pointer = null,
    activeSlider = null,
    semanticSignature = '',
    textSignature = '',
    frameCount = 0,
    worker = null,
    meter = new FrameMeter(),
    diagnosticPanel = null,
    diagnosticTime = 0;
const navigation = new NavigationMemory(),
    hover = new HoverTarget();
/** Keys held down and the joystick of phones (1.68.0), for the explorer on the ground. */
const held = new Set();
let stick = null;
/** Two fingers on the views with a zoom (1.80.0): the fingers and their distance in pixels. */
let pinch = null;
const pinchable = () =>
    ['galaxy', 'system', 'orbit'].includes(S.scene) || mappaFrontiera() || (S.scene === 'surface' && !S.explore);
let hoverPointer = null,
    touchTarget = null,
    book = null,
    moduleShelf = null,
    library = null,
    siteSearch = null,
    fogli = null,
    passages = [],
    instrumentSections = {},
    expeditionLists = {},
    chapterSections = {};
/** Index of the models of the living worlds (content/worlds/modelli.json) and their entries, built on the first
 * visit to the catalogue (1.69.0). */
let worldIndex = null,
    worldCache = null,
    worldById = new Map(),
    itemsCache = ['', []];
const sectors = ['Matematica', 'Fisica', 'Chimica', 'Biologia'];
const sectorColors = DISCIPLINE;
/** Colour and label of the construction styles of stations and ships (src/craft/styles.js). */
const CRAFT_STYLE = {
    matematica: [DISCIPLINE[0], 'Matematica', '#f2b766'],
    fisica: [DISCIPLINE[1], 'Fisica', '#7fb2ff'],
    chimica: [DISCIPLINE[2], 'Chimica', '#b49cff'],
    biologia: [DISCIPLINE[3], 'Biologia', '#6fd3a0'],
    civile: [color('#ff9466'), 'Traffico civile', '#ff9466'],
    difesa: [color('#e8665a'), 'Flotta di difesa', '#e8665a'],
    minaccia: [color('#ffae5c'), 'Minaccia naturale', '#ffae5c'],
    // Models of the living worlds in the catalogue (1.69.0).
    plant: [color('#8fd88a'), 'Piante', '#8fd88a'],
    animal: [color('#e6b878'), 'Animali', '#e6b878'],
    fungus: [color('#c9a2e6'), 'Funghi', '#c9a2e6'],
    sigillato: [color('#cfd8e0'), 'Avamposti sigillati', '#cfd8e0'],
    simbiotico: [color('#7fd6b0'), 'Insediamenti simbiotici', '#7fd6b0'],
    adattato: [color('#e0a070'), 'Città adattate', '#e0a070'],
    villaggio: [color('#d9b46a'), 'Villaggi nativi', '#d9b46a']
};
const nav = [
    ['galaxy', 'MAPPA'],
    ['catalogue', 'ARGOMENTI'],
    ['terminale', 'SIMULAZIONI'],
    ['moduli', 'MODULI'],
    ['paths', 'PERCORSI'],
    ['lab', 'LABORATORI'],
    ['frontiera', 'FRONTIERA'],
    ['journal', 'DIARIO']
];
const navGroups = {
    galaxy: ['galaxy', 'system', 'orbit', 'surface', 'outpost', 'region', 'craft'],
    catalogue: ['catalogue', 'mission', 'briefing', 'theory', 'pdf', 'quiz', 'sources', 'research', 'pilot', 'libro'],
    terminale: ['terminale'],
    moduli: ['moduli'],
    paths: ['paths'],
    lab: ['lab'],
    frontiera: ['frontiera'],
    journal: ['journal', 'ship', 'gaia']
};
/** The line under each entry of the menu (1.92.0): since 2.8.0 what one does there, where it used to count units and
 * modules, which said nothing to a first visitor. */
const NAV_NOTES = {
    galaxy: 'esplora',
    catalogue: 'studia',
    terminale: 'mettiti alla prova',
    moduli: 'leggi',
    paths: 'passo passo',
    lab: 'sperimenta',
    frontiera: 'università',
    journal: 'progressi'
};
const navNote = id => parola(NAV_NOTES[id] || '');
/** The entry of the menu of the page on screen; the thematic paths of the library belong to PERCORSI (1.92.0). */
const navActive = id =>
    id === 'galaxy' && atlas?.sheet === 'welcome'
        ? false
        : id === 'paths'
          ? S.scene === 'paths' || (S.scene === 'moduli' && library?.tab === 'percorsi')
          : id === 'moduli'
            ? S.scene === 'moduli' && library?.tab !== 'percorsi'
            : (navGroups[id] || [id]).includes(S.scene);
const sceneNames = {
    ship: 'NAVE',
    gaia: 'NUCLEO DI GAIA',
    craft: 'CATALOGO DEI MODELLI',
    outpost: 'MAPPA',
    region: 'MAPPA',
    system: 'MAPPA',
    orbit: 'MAPPA',
    surface: 'MAPPA',
    mission: 'UNITÀ',
    briefing: 'UNITÀ',
    theory: 'TEORIA',
    pdf: 'DISPENSA',
    quiz: 'VERIFICA',
    terminale: 'TERMINALE',
    sources: 'FONTI',
    research: 'RICERCA',
    pilot: 'MISSIONE',
    frontiera: 'FRONTIERA'
};
const labNames = {
    daisyworld: 'Daisyworld',
    transform: 'Trasformazioni',
    rectangle: 'Area a perimetro fissato',
    radical: 'Dominio dei radicali',
    linear: 'Due vincoli lineari',
    reserve: 'Riserve e decadimento',
    rational: 'Zeri, segni e punti esclusi'
};
const labIds = Object.keys(labNames);
/** What to find out in each laboratory (1.107.0), shown under its name: before, every mathematics laboratory had the
 * same generic sentence. */
const labGoals = {
    daisyworld:
        'Modello ideale, senza valore di previsione per la Terra. Da scoprire: per quali luminosità la temperatura resta quasi costante, e come cambia quell’intervallo quando alzi la mortalità γ.',
    transform:
        'Da scoprire: con h e k porta il vertice della parabola in (2; −3), poi rendi a negativo e descrivi che cosa fa al grafico.',
    rectangle:
        'Da scoprire: con il perimetro fissato, quale lato dà l’area massima e quanto vale l’area di un rettangolo lungo e stretto.',
    radical:
        'Da scoprire: con indice pari, da quale x comincia il grafico al variare di h; con indice dispari, se il dominio ha ancora un inizio.',
    linear: 'Da scoprire: come rendere le due rette parallele, poi coincidenti, e quante soluzioni ha il sistema in ciascun caso.',
    reserve:
        'Da scoprire: quale perdita per intervallo dimezza la riserva in circa 10 intervalli, anche cambiando la quantità iniziale.',
    rational:
        'Da scoprire: dove la funzione cambia segno, e che cosa succede all’asintoto quando il punto escluso coincide con uno zero.'
};
/** The laboratory of the site for the labIds of the catalogue (1.107.0). */
const LAB_OF = {
    'radical-domain': 'radical',
    'linear-system': 'linear',
    'sign-chart': 'rational',
    'exponential-reserve': 'reserve',
    'function-transform': 'transform',
    'rectangle-area': 'rectangle'
};
const labsOfUnit = id => (moduleById(id)?.labIds || []).map(k => LAB_OF[k]).filter(Boolean);
const sourceLabs = {
    'function-transform': 'transform',
    'rectangle-area': 'rectangle',
    'radical-domain': 'radical',
    'linear-system': 'linear',
    'exponential-reserve': 'reserve',
    'rational-signs': 'rational'
};
function say(t, voice = false) {
    S.toast = t;
    S.toastVoice = voice;
    S.toastUntil = performance.now() + 6500;
    document.querySelector('#status').textContent = t;
}
function selected() {
    return data.modules[S.selected] || data.modules[7];
}
function moduleById(id) {
    return data.modules.find(m => m.id === id);
}
function selectIndex(i) {
    S.observedBody = null;
    S.selected = clamp(i, 0, UNIT_COUNT - 1);
    S.system = systemForPlanet(S.selected);
    S.scroll = 0;
    S.reader = selected().id;
}
function route(scene, extra = {}) {
    const targetModule = Number.isInteger(extra.selected) ? data.modules[extra.selected] || selected() : selected();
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
    if (scene === 'moduli' && S.scene !== 'moduli') S.libraryFrom = S.scene;
    // The history of the pages (1.104.2): a page remembers the view it is opened from; a view of the map reached
    // without going back starts a new one.
    S.back ||= [];
    if (!S.backing) {
        if (WORLD_SCENES.includes(scene)) S.back = [];
        else if (scene !== S.scene) {
            S.back.push(backEntry());
            if (S.back.length > 20) S.back.shift();
        }
    }
    // A new view closes the search of the site (1.92.0).
    siteSearch?.hide();
    const moved = navigation.move(S, scene, extra);
    leaveView(moved, extra);
    if (scene === 'orbit') S.reader = selected().id;
    Object.assign(S, {
        scroll: 0,
        menu: false,
        settings: false,
        editing: null,
        hoveredTarget: null,
        observedBody: null
    });
    hover.clear();
    touchTarget = null;
    if (U) U.focus = null;
    editor.blur();
    if (scene === 'lab') computeLab();
    updateHash('push');
    atlas?.onRoute(S.scene);
    semanticSignature = '';
}
/** What a change of view closes (also for the back of the browser, 1.80.0): exploration belongs to one surface, the
 * physical card and the followed object to one view, and the ship comes down again each time the surface is
 * reached from space (1.75.0). */
function leaveView(moved, extra = {}) {
    if (moved.from !== moved.to && !extra.explore) {
        saveExplorer();
        Object.assign(S, {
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
        held.clear();
        stick = null;
    }
    if (moved.from !== moved.to) moduleShelf?.close();
    // The cruiser left for a page (1.104.1) waits where it was, docked or in flight: see cruiseTick.
    const was = /^system:(\d+)$/.exec(moved.from);
    if (moved.from !== moved.to && S.cruise && was && !WORLD_SCENES.includes(S.scene))
        S.cruiseAway = { cruise: S.cruise, system: Number(was[1]) };
    if (moved.from !== moved.to)
        Object.assign(S, {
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
        Object.assign(S, { lander: null, flight: null, steer: null, region: 'base' });
}
function enterSystem(id = S.system) {
    route('system', { system: id });
}
/** Follows an object of the open system with the camera and opens «Che cosa succede» (1.58.0). */
function startFollow(f) {
    S.follow = f;
    S.followZoom = null;
    S.followPage = 'numeri';
    S.followTab = null;
    S.observedBody = null;
    hover.clear();
    touchTarget = null;
    S.hoveredTarget = null;
}
function stopFollow() {
    S.follow = null;
    S.followZoom = null;
    hover.clear();
}
function enterPlanet(index = S.selected) {
    route('orbit', { selected: index });
}
/** The view one level up (1.80.0, src/scene/levels.js) with its name, for the button ←, Esc, Backspace and the zoom
 * out: the galaxy, the system of the area, the planet, the stations of the surface, the ship or the card. */
function parentView() {
    // In flight (1.96.0) one level up is the orbit of the planet: the ship climbs there.
    if (S.scene === 'surface' && S.flight) return { kind: 'orbit', scene: 'orbit', name: selected().title };
    // A page leads back to the view it was opened from (1.104.2), the cruiser included (1.104.1); on board, one level
    // up is the undock, or the view of the system, as Esc does, where before the button led to the galaxy.
    if (pageBack()) {
        const e = S.back.at(-1);
        return { kind: 'back', scene: e.scene, name: backName(e) };
    }
    // The orbit reached from the cruiser, or by the ship of the shuttle (1.104.2), leads back to the cruiser.
    if (orbitFromCruiser()) return { kind: 'cruiser', scene: 'system', name: CRUISER_NAME };
    if (S.scene === 'system' && S.cruise)
        return { kind: 'cruise-exit', scene: 'system', name: moored() ? 'Undock' : AREAS[S.system].name };
    const p = parentOf(S);
    if (!p) return null;
    const name = {
        galaxy: 'Galassia',
        system: AREAS[S.system].name,
        orbit: selected().title,
        stations: 'Stazioni',
        ship: 'Nave',
        briefing: 'Scheda dell’unità'
    }[p.kind];
    return { ...p, name };
}
function backToParent() {
    if (S.scene === 'surface' && S.flight) {
        leaveFlight();
        return;
    }
    if (pageBack()) {
        goBack();
        return;
    }
    if (orbitFromCruiser()) {
        if (mothershipHere()) returnToCruiser();
        else returnToCruise();
        return;
    }
    if (S.scene === 'system' && S.cruise) {
        if (!S.cruise.shuttle) {
            if (moored()) leaveDock();
            else stopCruise();
        }
        return;
    }
    const p = parentOf(S);
    if (!p) return;
    if (p.kind === 'stations') stopExplore();
    else if (p.scene === 'system') route('system', { system: S.system });
    else route(p.scene);
}
/** Zoom of the camera; zooming out at the farthest distance pulls towards the view one level up and, past
 * PULL_FULL, goes there (1.80.0); the first pull of a visit explains how. */
function changeZoom(factor) {
    if (S.scene === 'system' && S.follow && W.followed) {
        S.followZoom = clamp((S.followZoom || FOLLOW_ZOOM[W.followed.kind]) * factor, ...FOLLOW_LIMITS);
        hover.clear();
        return;
    }
    // The cluster and the maps of the frontier (3.4.0) have a camera of their own; far enough, a galaxy gives way to the cluster.
    if (mappaFrontiera()) {
        if (scenaFrontiera.avvicina(factor)) frontiera.sali();
        hover.clear();
        return;
    }
    const z = zoomStep({ ...S, chiuso: S.scene === 'galaxy' && !!atlas?.sheet }, factor, performance.now());
    S.distance = z.distance;
    S.pull = z.pull;
    S.pullAt = z.pullAt;
    S.pullHold = z.hold;
    hover.clear();
    if (z.pull > 0 && !S.pullHinted) {
        S.pullHinted = true;
        say(
            S.scene === 'galaxy'
                ? 'Continua ad allontanarti per vedere l’ammasso, con le galassie della frontiera.'
                : `Continua ad allontanarti per tornare a «${parentView().name}»; oppure usa ← in alto, Esc o il tasto indietro.`
        );
    }
    // One gesture climbs one level: the pull starts again only after a pause.
    if (z.go) {
        if (S.scene === 'galaxy') apriFrontiera({});
        else backToParent();
        Object.assign(S, { pull: 0, pullAt: performance.now(), pullHold: true });
    }
}
function updateHash(mode = 'replace') {
    const q = new URLSearchParams();
    q.set('unit', selected().id);
    if (S.scene === 'system') q.set('system', String(S.system));
    if (S.scene === 'theory') {
        q.set('reader', S.reader);
        q.set('section', String(S.section));
    }
    if (S.scene === 'lab') q.set('model', S.lab);
    if (S.scene === 'craft') q.set('model', craftEntry().id);
    if (S.scene === 'surface' && S.explore) q.set('mode', 'esplora');
    if (S.scene === 'libro' && S.bookSection) q.set('sezione', S.bookSection);
    if (S.scene === 'pdf') {
        if (S.pdfDoc === 'fis') q.set('doc', 'fis');
        q.set('page', String(S.pdfPage));
    }
    // The simulation in progress travels in the address (2.1.0), so the same prova can be shared or reopened.
    if (S.scene === 'terminale' && S.terminal?.run && !S.terminal.run.modelli) {
        q.set('ambito', S.terminal.run.scope);
        q.set('seme', String(S.terminal.run.seed));
        q.set('quesiti', String(S.terminal.run.questions.length));
        if (S.terminal.run.avanzati) q.set('avanzati', '1');
    }
    if (moduleShelf?.open && moduleShelf.moduleId) q.set('modulo', moduleKey(moduleShelf.unit, moduleShelf.moduleId));
    const hash = S.scene === 'frontiera' ? indirizzoFrontiera(S.frontiera || {}) : `#/${S.scene}?${q}`;
    if (location.hash !== hash) history[mode === 'push' ? 'pushState' : 'replaceState'](null, '', hash);
}
/** L'indirizzo nomina la prova già aperta, nella console o nel diario (2.7.0): allora si riprende, con le sue risposte. */
function stessaProva(p) {
    const r = S.terminal ? (S.terminal.run && !S.terminal.run.ended ? S.terminal.run : null) : store?.data.simulazione;
    return (
        !!r &&
        !r.modelli &&
        p.seme != null &&
        String(r.scope).toLowerCase() === String(p.ambito).toLowerCase() &&
        Number(r.seed) === Number(p.seme) &&
        (p.quesiti == null || Number(p.quesiti) === (r.questions?.length ?? r.length)) &&
        !!r.avanzati === !!p.avanzati
    );
}
function parseHash() {
    const p = resolveRoute(location.hash, data.modules, Object.keys(lessons)),
        was = S.explore;
    if (WORLD_SCENES.includes(p.scene)) S.back = [];
    if (was && !p.explore && S.scene === 'surface' && p.scene === 'surface') saveExplorer();
    const moved = navigation.move(S, p.scene, p);
    if (W) leaveView(moved, p);
    hover.clear();
    S.hoveredTarget = null;
    S.section = clamp(S.section, 0, (lessons[S.reader]?.sections.length || 1) - 1);
    if (education && p.courseStage !== null) {
        education.select(selected().id);
        education.setStage(p.courseStage);
    }
    openModuleOfHash(p.modulo);
    if (p.scene === 'terminale' && p.ambito && !stessaProva(p)) {
        S.termAvanzati = !!p.avanzati;
        S.termQueue =
            `SEED ${p.seme ?? Math.floor(Date.now() / 1000) % 100000} ${p.ambito}` + (p.quesiti ? ' ' + p.quesiti : '');
    }
}
/** The module named by the address (1.106.0), opened once the shelf of the modules exists. */
let pendingModule = null;
function openModuleOfHash(key) {
    if (!key) return;
    if (!moduleShelf) {
        pendingModule = key;
        return;
    }
    if (moduleShelf.open && moduleKey(moduleShelf.unit, moduleShelf.moduleId) === key) return;
    moduleShelf.openModule(key, { from: 'ricerca' });
}
function openTheory(id = 'math-c08', section = 0) {
    const m = moduleById(id);
    if (m) S.selected = m.planetIndex;
    if (lessons[id]) {
        route('theory', { reader: id, section: clamp(section, 0, lessons[id].sections.length - 1) });
    } else if (m?.curriculum && education) {
        openCourse(m.id, 1);
    } else if (m?.source) {
        openPDF(m.source.pdfPages[0], docOf(m.source));
    } else route('briefing');
}
function openPDF(page, doc = 'mat') {
    const key = docKey(doc);
    route('pdf', { pdfDoc: key, pdfPage: clamp(page, 1, DOCUMENTS[key].pages), pdfZoom: 1 });
}
/** Page index of a handout: mathematics is loaded at start, physics on first use. */
const pdfIndexes = {},
    pdfLoading = {};
function pageIndex(key) {
    if (pdfIndexes[key]) return pdfIndexes[key];
    if (!pdfLoading[key])
        pdfLoading[key] = json(DOCUMENTS[key].index)
            .then(v => {
                pdfIndexes[key] = v;
            })
            .catch(() => {
                pdfLoading[key] = null;
                say('Le pagine della dispensa non si sono caricate. Riprova.');
            });
    return null;
}
function download(filename, value, type = 'application/json') {
    const blob = new Blob([typeof value === 'string' ? value : JSON.stringify(value, null, 2)], { type });
    const a = document.createElement('a'),
        u = URL.createObjectURL(blob);
    a.href = u;
    a.download = filename;
    a.click();
    setTimeout(() => URL.revokeObjectURL(u), 30000);
    say('File esportato: ' + filename);
}
async function copyText(text) {
    try {
        if (!navigator.clipboard?.writeText) throw new Error('Clipboard non disponibile');
        await navigator.clipboard.writeText(text);
        say('Testo copiato.');
    } catch {
        editor.value = text;
        editor.focus();
        editor.select();
        let copied = false;
        try {
            copied = document.execCommand('copy');
        } catch {
            /* export remains available */
        }
        editor.blur();
        if (copied) say('Testo copiato tramite editor locale.');
        else {
            download('GAIA_Testo.txt', text, 'text/plain;charset=utf-8');
            say('Copia non autorizzata dal browser: testo esportato in un file.');
        }
    }
}
function computeLab() {
    if (S.lab === 'daisyworld') {
        S.sim = simulate({ luminosity: S.lum, death: S.death });
        if (!S.sweep || S.sweepDeath !== S.death) {
            S.sweep = sweep({ death: S.death });
            S.sweepDeath = S.death;
        }
    }
}
function saveScenario() {
    const label = labNames[S.lab],
        snapshot =
            S.lab === 'daisyworld'
                ? { parameters: S.sim.parameters, final: S.sim.final }
                : structuredClone(S.labValues);
    S.labCompare = { lab: S.lab, data: snapshot };
    store.data.scenarios.push({ label, lab: S.lab, data: snapshot, time: new Date().toISOString() });
    store.data.scenarios = store.data.scenarios.slice(-30);
    store.save();
    say('Scenario A conservato. Modifica un parametro per confrontare B.');
}
function exportLab(csv = false) {
    if (S.lab === 'daisyworld') {
        if (csv) {
            const rows = ['t,temperature_C,black_fraction,white_fraction,ground_fraction,albedo,bare_temperature_C'];
            for (const p of S.sim.trace)
                rows.push([p.t, p.temperatureC, p.black, p.white, p.ground, p.albedo, p.bareC].join(','));
            download('GAIA_Daisyworld.csv', rows.join('\n'), 'text/csv');
        } else download('GAIA_Daisyworld.json', S.sim);
    } else download('GAIA_' + S.lab + '.json', { lab: S.lab, parameters: S.labValues, scenarioA: S.labCompare });
}
function title(kicker, heading, sub) {
    if (Array.isArray(kicker)) levelRow(kicker);
    else {
        let trail = String(kicker);
        while (trail.includes(' ▸ ') && R.textWidth(trail.toUpperCase(), 'mini', 1.4) > R.w - 72)
            trail = trail.slice(trail.indexOf(' ▸ ') + 3);
        U.tag(trail, 36, 110, C.lime);
    }
    U.wrap(caseLabel(heading), 34, 140, R.w - 68, C.pale, R.w < 700 ? 25 : 39, 2, R.w < 700 ? 'sub' : 'head');
    if (sub) U.wrap(sub, 35, 190, Math.min(R.w - 70, 680), C.muted, 24, 2);
}
/** The row of levels above the title of a view (1.80.0): the button ← with the name of the view one level up, which
 * fills while zooming out pulls towards it, and on large screens the trail of the levels, each a link to its view.
 * `trail` is a list of [label, action or null]. */
function levelRow(trail) {
    const mobile = R.w < 850,
        up = parentView(),
        y = 98;
    let x = 34;
    if (up) {
        const label = '← ' + up.name,
            bw = Math.min(mobile ? R.w - 68 : 280, R.textWidth(caseLabel(label), 'mini') + 30),
            f = pullShown(S, performance.now());
        U.button('level-up', label, x, y, bw, 30, backToParent, { small: true });
        U.buttons.at(-1).label =
            up.kind === 'cruise-exit' && up.name === 'Undock'
                ? 'Sgancia la nave e riparti (Esc)'
                : 'Torna ' + (/^[AaÀà]/.test(up.name) ? 'ad ' : 'a ') + up.name + ' (Esc)';
        if (f > 0) R.roundRect(x + 4, y + 25, (bw - 8) * f, 3, 1.5, C.cyan);
        x += bw + 14;
    }
    if (mobile) return;
    // The trail drops its first levels when it does not fit.
    const width = s => R.textWidth(s.toUpperCase(), 'micro', 0.7),
        sep = width(' ▸ ');
    let list = trail.slice();
    while (list.length > 1 && list.reduce((a, [s]) => a + width(s), 0) + sep * (list.length - 1) > R.w - 36 - x)
        list = list.slice(1);
    list.forEach(([s, go], i) => {
        const tw = width(s),
            id = 'level-' + i + '-' + s.toLowerCase().replace(/[^a-z]+/g, '-'),
            hot = go && U.hover === id;
        U.tag(s, x, y + 12, go ? (hot ? C.pale : C.lime) : C.muted);
        if (go) {
            if (hot) R.roundRect(x, y + 26, tw, 1.5, 0.75, C.pale);
            U.buttons.push({ id, label: 'Vai a ' + s.toLowerCase(), x: x - 4, y, w: tw + 8, h: 30, action: go });
        }
        x += tw;
        if (i < list.length - 1) {
            U.tag(' ▸ ', x, y + 12, C.muted);
            x += sep;
        }
    });
}
/** The trail of the levels of unit m (1.80.0): the galaxy, its discipline (the galaxy with that arm in view), its
 * area (the system), then `extra` levels as [label, action or null]. The level shown by the view has no action. */
function levelTrail(m, extra = [], system = true) {
    const a = areaOf(m.planetIndex);
    return [
        ['GALASSIA', () => route('galaxy')],
        [
            sectors[a.sector].toUpperCase(),
            () => {
                route('galaxy');
                S.sector = a.sector;
            }
        ],
        [a.name.toUpperCase(), system ? () => enterSystem(systemForPlanet(m.planetIndex)) : null],
        ...extra
    ];
}
function wrapClipText(s, x, y, w, style = 'body', c = C.muted, max = 3) {
    return U.wrap(s, x, y, w, c, style === 'body' ? 25 : 19, max, style);
}
/** A line cut to a width, with an ellipsis when something is left out (1.104.3); `track` is the letter spacing. */
function fitText(s, w, style = 'micro', track = 0) {
    const width = t => R.textWidth(t, style, track);
    let t = String(s);
    if (width(t) <= w) return t;
    while (t.length > 1 && width(t + '…') > w) t = t.slice(0, -1);
    return t.trimEnd() + '…';
}
function coverage(m) {
    if (m.curriculum) return m.source ? 'PERCORSO GUIDATO + FONTE PDF' : 'PERCORSO GUIDATO 3D';
    return m.status === 'planned'
        ? 'IN PREPARAZIONE'
        : m.lesson
          ? ['theory-complete', 'full-theory'].includes(m.coverage)
              ? 'TEORIA WEB'
              : 'LEZIONE WEB + FONTE'
          : 'DISPENSA COMPLETA';
}
/** Opens the book chapter of a unit, or flies to its planet when the chapter is not written yet. */
// Without its chapter a unit of the curriculum opens its course, where the theory is (1.109.0).
function openChapter(id, section = null) {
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
function buttonsModule(m, x, y, w) {
    // Units with a book chapter: the chapter comes first, unit and card share the second row.
    if (book?.has(m.id)) {
        U.button('read-chapter', 'LEGGI IL CAPITOLO', x, y, w, 42, () => openChapter(m.id), { active: true });
        U.button(
            'read-unit',
            'APRI L’UNITÀ',
            x,
            y + 51,
            (w - 8) / 2,
            42,
            () => (m.curriculum ? openCourse(m.id) : openTheory(m.id)),
            { disabled: m.status === 'planned' }
        );
        U.button('briefing', 'SCHEDA', x + (w + 8) / 2, y + 51, (w - 8) / 2, 42, () => route('briefing'));
        return;
    }
    U.button(
        'read-unit',
        m.curriculum ? 'APRI L’UNITÀ' : m.lesson ? 'LEGGI LA TEORIA' : 'CONSULTA LA FONTE',
        x,
        y,
        w,
        42,
        () => (m.curriculum ? openCourse(m.id) : openTheory(m.id)),
        { active: true, disabled: m.status === 'planned' }
    );
    U.button('briefing', 'SCHEDA DELL’UNITÀ', x, y + 51, w, 42, () => route('briefing'));
}
/** The other language of the site (3.0.0), from every page, with the open view kept in the address. */
const OTHER_LANGUAGE = inglese
    ? ['IT', 'Leggi il sito in italiano', 'VERSIONE ITALIANA']
    : ['EN', 'Read the site in English', 'ENGLISH VERSION'];
function languageButton(x, y, h) {
    U.button('lingua', OTHER_LANGUAGE[0], x, y, 38, h, () => cambiaLingua());
    U.buttons.at(-1).label = OTHER_LANGUAGE[1];
}
function goHome() {
    S.menu = false;
    S.settings = false;
    if (S.scene !== 'galaxy') route('galaxy');
    atlas?.open('welcome');
}
function common() {
    const w = R.w,
        h = R.h,
        mobile = w < 850;
    U.begin();
    // The keys (1.104.0): on wide screens used with a keyboard every button shows the key that runs it.
    U.keys = !mobile && !S.touch;
    const place = keyPlace(S);
    U.keyOf = id => buttonKey(place, id);
    R.rect(0, 0, w, mobile ? 98 : 82, color(T.bg, 0.97));
    R.line([0, mobile ? 97.5 : 81.5], [w, mobile ? 97.5 : 81.5], color(T.line, 0.9), 1);
    // The name of the site leads back to the entrance from every page (2.8.0).
    U.text('GAIA', 26, 12, mobile ? 'head' : 'number', U.hover === 'home' || U.focus === 'home' ? C.cyan : C.pale, {
        track: 4
    });
    U.buttons.push({
        id: 'home',
        label: 'GAIA: torna all’ingresso',
        x: 18,
        y: mobile ? 8 : 10,
        w: mobile ? Math.min(120, w - (w >= 350 ? 252 : 206)) : 176,
        h: mobile ? 50 : 68,
        action: goHome,
        disabled: false,
        key: ''
    });
    if (!mobile) U.tag('BEYOND KNOWLEDGE', 28, 63, C.lime);
    if (mobile) {
        U.button('menu', 'MENU', w - 90, 16, 66, 35, () => (S.menu = !S.menu));
        U.text(
            atlas?.sheet === 'welcome'
                ? 'INGRESSO'
                : nav.find(x => x[0] === S.scene)?.[1] || sceneNames[S.scene] || S.scene.toUpperCase(),
            28,
            69,
            'mini',
            C.lime,
            { track: 1.1 }
        );
        U.button('settings', '⚙', w - 136, 16, 38, 35, () => (S.settings = !S.settings));
        // The search of the whole site (1.92.0).
        U.button('site-search', '', w - 182, 16, 38, 35, () => openSearch(), { active: !!siteSearch?.visible });
        U.buttons.at(-1).label = 'Cerca in tutto il sito';
        lens(w - 163, 33.5, siteSearch?.visible ? color(T.ink) : C.pale);
        if (w >= 350) languageButton(w - 228, 16, 35);
    } else {
        // At the right, before the settings, the search of the whole site and «Riprendi» (1.92.0); under each entry of
        // the menu, on wide screens, a line with what the page holds.
        const sw = w >= 1100 ? 96 : 38,
            sx = w - 60 - 8 - 46 - sw;
        // Where the bar is short, the frontier leaves its place to the entries for the school (3.4.0): the entrance, the
        // map and the laboratories lead there too.
        const larga = 220 + nav.reduce((n, [, l]) => n + R.textWidth(caseLabel(l), 'mini') + 36, 0) <= sx;
        let x = 220;
        for (const [id, label] of nav) {
            if (id === 'frontiera' && !larga) continue;
            const ww = R.textWidth(caseLabel(label), 'mini') + 28,
                on = navActive(id);
            if (x + ww > sx - 8) break;
            U.button('nav-' + id, label, x, 23, ww, 36, () => (id === 'frontiera' ? entraFrontiera() : route(id)), {
                active: on
            });
            const note = navNote(id);
            if (w >= 1000 && note && R.textWidth(note, 'micro') <= ww + 6)
                U.text(note, x + ww / 2, 63, 'micro', on ? C.lime : C.dim, { align: 'center' });
            x += ww + 8;
        }
        // On a page the way back to the view it was opened from (1.104.2), the cruiser included (1.104.1), takes the
        // place of «Riprendi».
        if (backBar() && sx - 8 - (x + 8) >= 200) {
            const bw = Math.min(sx - 16 - x, 280);
            U.button('back-page', backLabel(), sx - 8 - bw, 23, bw, 36, goBack, { active: true });
            U.buttons.at(-1).label = backHint();
        } else if (atlas?.sheet !== 'welcome') resumeButton(x + 8, sx - 8);
        U.button('site-search', w >= 1100 ? 'CERCA' : '', sx, 23, sw, 36, () => openSearch(), {
            active: !!siteSearch?.visible
        });
        U.buttons.at(-1).label = 'Cerca in tutto il sito (tasto / oppure Ctrl+K)';
        lens(w >= 1100 ? sx + 17 : sx + sw / 2, 41, siteSearch?.visible ? color(T.ink) : C.pale);
        languageButton(w - 106, 23, 36);
        U.button('settings', '⚙', w - 60, 23, 38, 36, () => (S.settings = !S.settings));
    }
    R.rect(0, h - 36, w, 36, color(T.bg, 0.97));
    R.line([0, h - 35.5], [w, h - 35.5], color(T.line, 0.9), 1);
    // Author and licence (1.61.1, src/licenza.js) at the right of the bar, in place of the name where the two
    // do not fit; a click opens the page «FONTI», whose first entry explains the licence.
    const lead = 'GAIA · Atlante scientifico',
        both = R.textWidth(lead, 'micro') + R.textWidth(CREDIT.long, 'micro') + 100 <= w,
        credit = both ? CREDIT.long : CREDIT.short,
        cw = R.textWidth(credit, 'micro'),
        cx = both ? w - 26 - cw : 26;
    if (both) U.text(lead, 26, h - 26, 'micro', C.dim);
    U.text(credit, cx, h - 26, 'micro', U.hover === 'credits' ? C.pale : C.dim);
    // The guide of the keys (1.104.0), in the middle of the bar, where a keyboard is used.
    const gw = 132,
        gx = w / 2 - gw / 2,
        keysButton = U.keys && gx > (both ? 26 + R.textWidth(lead, 'micro') + 16 : 26) && gx + gw < cx - 16;
    if (keysButton) {
        U.button('key-guide', 'TASTI', gx, h - 33, gw, 30, toggleKeyGuide, { small: true, active: !!S.keyGuide });
        U.buttons.at(-1).label = 'Guida dei tasti di questa vista (tasto H)';
    }
    // Where the top bar has no room, the way back of the pages sits in the bottom bar, in the widest free stretch
    // between the texts of the bar and the button of the keys (1.104.3: on tablets it covered the credits).
    if (backBar() && !U.buttons.some(b => b.id === 'back-page')) {
        const from = 26 + (both ? R.textWidth(lead, 'micro') : cw) + 16,
            to = both ? cx - 16 : w - 12;
        const gaps = (
                keysButton
                    ? [
                          [from, gx - 8],
                          [gx + gw + 8, to]
                      ]
                    : [[from, to]]
            ).sort((p, q) => q[1] - q[0] - (p[1] - p[0])),
            [g0, g1] = gaps[0],
            bw = Math.min(170, g1 - g0);
        if (bw >= 96) {
            U.button(
                'back-page',
                fitText('← ' + backName(S.back.at(-1)), bw - 20, 'mini'),
                g1 - bw,
                h - 33,
                bw,
                30,
                goBack,
                { small: true, active: true }
            );
            U.buttons.at(-1).label = backHint();
        }
    }
    if (U.focus === 'credits')
        R.roundRect(cx - 8, h - 33, cw + 16, 30, 8, color('#000000', 0), color('#ffffff', 0.85), 0);
    U.buttons.push({
        id: 'credits',
        label: `Autore e licenza: ${AUTHOR}, ${LICENCE.short}`,
        x: cx - 8,
        y: h - 36,
        w: cw + 16,
        h: 36,
        action: () => route('sources')
    });
}
/** A magnifying glass centred at (cx, cy), for the button of the search (1.92.0). */
function lens(cx, cy, c = C.pale) {
    R.roundRect(cx - 7, cy - 7, 11, 11, 5.5, color('#000000', 0), c);
    R.line([cx + 2.5, cy + 2.5], [cx + 7, cy + 7], c, 2);
}
/** Text screens sit on a near-opaque veil; the 3D graph of a unit, when visible, keeps a window. */
function scrim() {
    if (
        !['mission', 'pilot', 'paths', 'catalogue', 'briefing', 'theory', 'pdf', 'journal', 'sources'].includes(S.scene)
    )
        return;
    const hole = S.scene === 'mission' ? education.scene.rect : S.scene === 'pilot' ? pilotEducation.scene?.rect : null,
        c = color(T.scrim, 0.9),
        w = R.w,
        h = R.h;
    if (!hole) {
        R.rect(0, 0, w, h, c);
        return;
    }
    R.rect(0, 0, w, hole.y, c);
    R.rect(0, hole.y + hole.h, w, h - hole.y - hole.h, c);
    R.rect(0, hole.y, hole.x, hole.h, c);
    R.rect(hole.x + hole.w, hole.y, w - hole.x - hole.w, hole.h, c);
}
function galaxyUI() {
    atlas.draw(U);
}
/** State of the prototype world of the selected planet: laboratory parameters of its unit, or the
 * session copy changed from the planet panel, which never writes into the laboratory record. */
const worldSession = { params: {}, x: {} };
function worldTick() {
    signalTick();
    exploreTick();
    landerTick();
    cruiseTick();
    const unit = selected()?.id,
        pw = ['surface', 'orbit'].includes(S.scene) ? pilotWorld(unit) : null;
    S.worldCamera = S.scene === 'surface' && pw?.camera ? pw.camera : null;
    // On phones the camera looks at the phenomenon instead of the station complex.
    S.worldFocus = S.scene === 'surface' && pw?.focus ? pw.focus : null;
    if (!pw) {
        S.worldState = null;
        S.worldTint = null;
        return;
    }
    worldSession.params[unit] ||= worldParameters(unit, store.data.courses?.[unit]);
    if (worldSession.x[unit] === undefined) worldSession.x[unit] = pw.x?.value ?? null;
    S.worldState = pw.state(worldSession.params[unit], worldSession.x[unit], S.time, S.paused);
    S.worldTint = pw.orbitTint ? pw.orbitTint(S.worldState) : null;
}
const worldEntry = id => worlds.worlds.find(w => w.unit === id) || null;
// Exploration of a generated surface: species and places of the planet, registered in the diary.
const PLACE_KINDS = {
    vetta: 'Luogo · punto più alto',
    forma: 'Luogo · forma del paesaggio',
    costa: 'Luogo · costa',
    evento: 'Luogo · fenomeno raro',
    colonia: 'Luogo · colonia umana',
    villaggio: 'Luogo · villaggio nativo'
};
const exploreReady = () => W?.surface?.index === S.selected && Array.isArray(W.surface.species);
/** Colours of the signals of the teaching modules (1.91.0): golden while some module of the place is still to
 * read, pale once all are read. */
const MODULE_TINT = color('#ffd27a'),
    MODULE_DONE = color('#a8ece0');
const moduleDone = (unit, m) => (m.sezioni?.length || 0) > 0 && moduleShelf.readCount(unit, m) >= m.sezioni.length;
/** Signals of the teaching modules in the zone (1.91.0, src/moduli/segnali.js), computed again when the zone or the
 * sections read change; the first arrival on each planet of a session says how many modules the zone holds. */
function signalTick() {
    // The modules stand at the places of the zone of the base: a wild region of the planet (1.96.0) has none.
    const unit = selected()?.id,
        P = S.scene === 'surface' && exploreReady() && !W.surface.region ? moduleShelf?.planet(unit) : null;
    if (!P) {
        S.moduleSignals = null;
        S.signalBase = null;
        return;
    }
    const base = W.surface.key + ':' + store.data.read.length;
    if (S.signalBase !== base) {
        S.signalBase = base;
        S.moduleSignals = moduleSignals(W.surface, P, m => moduleDone(unit, m));
    }
    // The column of the place where the explorer stands is hidden, so that the place itself can be seen.
    const A = S.avatar,
        near = S.explore && A?.planet === S.selected && !A.aboard ? signalHere(S.moduleSignals, A.x, A.z) : null;
    S.signalNear = near && near.type !== 'base' ? near.id : null;
    S.moduleSignalKey = base + ':' + S.moduleSignals.map(g => (g.done ? 1 : 0)).join('') + ':' + (S.signalNear || '');
    if (S.moduleSignals.length && !(S.signalSaid ||= new Set()).has(S.selected)) {
        S.signalSaid.add(S.selected);
        say(arrivalText(S.moduleSignals));
    }
}
/** The places of the teaching modules still to read, seen from the exploration (1.91.0): over each column in front
 * of the camera a golden mark, kept below the bar at the top when the column rises behind it, and on wide screens
 * a label with the name and the distance for the five nearest. */
function signalBeacons(mobile) {
    const sig = S.moduleSignals || [],
        A = S.avatar;
    if (!sig.length || !A || A.aboard) return;
    const w = R.w,
        h = R.h,
        top = mobile ? 104 : 88;
    const items = W.projections
        .filter(
            p => p.type === 'module' && p.depth > 0 && Number.isFinite(p.x) && p.x > 10 && p.x < w - 10 && sig[p.index]
        )
        .map(p => ({ p, g: sig[p.index], d: Math.hypot(sig[p.index].x - A.x, sig[p.index].z - A.z) }))
        .filter(o => o.d > 40)
        .sort((a, b) => a.d - b.d);
    // A mark that would cover the button ← of the row of levels is left out: the compass shows the place too.
    const up = U.buttons.find(b => b.id === 'level-up'),
        hidden = (x, y) => up && x > up.x - 10 && x < up.x + up.w + 10 && y < up.y + up.h + 4;
    for (const { p } of items) {
        const y = Math.max(top, Math.min(p.y - 26, h - 150));
        if (hidden(p.x, y)) continue;
        R.rect(p.x - 2, y, 4, 17, MODULE_TINT);
        R.poly(
            [
                [p.x - 8, y + 16],
                [p.x + 8, y + 16],
                [p.x, y + 26]
            ],
            MODULE_TINT
        );
    }
    if (mobile) return;
    for (const { p, g, d } of items.slice(0, 5)) {
        const label = `${g.modules.length > 1 ? g.modules.length + ' MODULI' : 'MODULO'} · ${g.name} · ${distanceText(d)}`,
            tw = R.textWidth(label, 'mini') + 24,
            x = p.x - tw / 2,
            y = Math.max(top + 26, Math.min(p.y - 13, h - 150) + 8);
        if (x < 20 || x + tw > w - 370 || (y < 250 && x < 760) || y > h - 120) continue;
        R.roundRect(x, y, tw, 26, 13, color(T.bg, 0.88), MODULE_TINT);
        U.text(label, x + 12, y + 6, 'mini', MODULE_TINT);
    }
}
/** «Segui i segnali» (1.91.0): the exploration starts facing the nearest place of the zone with a module still to
 * read, chosen in the card; its column of light stands ahead and the compass shows its distance. */
function followSignals() {
    const list = exploreEntries(),
        from = S.avatar?.planet === S.selected ? [S.avatar.x, S.avatar.z] : baseOf();
    const near = (S.moduleSignals || [])
        .filter(o => !o.done && o.type !== 'base')
        .map(o => ({ o, d: Math.hypot(o.x - from[0], o.z - from[1]) }))
        .sort((a, b) => a.d - b.d);
    // The nearest place far enough for its column to stand out of the stations, or the nearest of all.
    const g = (near.find(x => x.d > 100) || near[0])?.o;
    const k = g ? list.findIndex(e => e.type === g.type && e.index === g.index) : -1;
    if (k >= 0) S.exploreEntry = k;
    startExplore();
    const A = S.avatar;
    if (g && A?.planet === S.selected) {
        A.h = Math.atan2(-(g.z - A.z), g.x - A.x);
        A.cam = A.h;
        S.chaseYaw = S.yaw;
    }
    if (g)
        S.pendingSay = `Segui la colonna dorata: ${g.name}, a ${distanceText(Math.hypot(g.x - from[0], g.z - from[1]))}, dove ${g.modules.length === 1 ? 'si legge il modulo' : 'si leggono i moduli'} ${g.modules.map(m => '«' + m.titolo + '»').join(' e ')}.`;
}
/** A second message in the same moment as the first one is added to it instead of replacing it. */
/** A notice of less weight (the graphics made lighter) waits for the message on screen to end instead of replacing it. */
function sayAfter(t, voice = false) {
    if (S.toast && performance.now() < S.toastUntil) S.toastNext = { t, voice };
    else say(t, voice);
}
function sayMore(t) {
    if (S.toast && performance.now() + 6500 - (S.toastUntil || 0) < 80) say(S.toast + ' ' + t);
    else say(t);
}
/** «Vai al luogo» from the library of the modules (1.91.0): the planet of the module, the exploration, and a quick
 * travel to its place as soon as the zone is ready; a module of the base opens the stations. */
function goToModule(e) {
    const P = moduleShelf?.planet(e.unit);
    if (!P) return;
    if (!e.place || e.place.type === 'base') {
        route('surface', { selected: P.indice });
        say(`Il modulo «${e.title}» si legge alla base delle stazioni: aprilo da MODULI.`);
        return;
    }
    S.pendingPlace = { planet: P.indice, type: e.place.type, index: e.place.index, title: e.title };
    route('surface', { selected: P.indice, explore: true });
    S.exploreCard = R.w >= 850;
    S.exploreGoal = null;
    updateHash();
}
/** The journeys between the levels, the voice of the ship and the sounds (1.95.0). */
const sounds = new Sounds();
const DIVE_MS = 1300,
    ARRIVE_MS = 900;
const motionReduced = () => S.paused || !!globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
/** The colour of the sky of planet i, for the veil of the dive and of the climb; dark where the air is too thin. */
function skyOf(i) {
    const g = planetGenomes()[i],
        a = g?.atmosphere;
    if (!a || planetPhysics()[i]?.exosphere) return [0.04, 0.05, 0.08];
    return a.sky.map(v => Math.min(1, v * 0.85 + 0.15));
}
/** From the orbit to the surface in one movement: the camera falls towards the planet; since 1.98.0 the last image
 * of the dive stays on screen and dissolves into the surface (crossfade), without the veil of the colour of the
 * sky of 1.95.0, which remains where the image cannot be kept. With `fly` the surface opens with the ship coming down
 * from space (flyNow). */
function descend(fly = false) {
    if (motionReduced() || S.dive) {
        if (fly) flyNow();
        else route('surface');
        return;
    }
    S.dive = { t0: performance.now(), planet: S.selected, fly };
    sounds.sweep(false, DIVE_MS / 1000 + 0.4);
}
/** The passage without a cut (1.98.0): the image of the last frame is kept by the renderer and drawn over the new scene,
 * fading in `ms` milliseconds; false when motion is reduced or the image cannot be kept. */
const DISSOLVE_MS = 1100,
    RISE_MS = 1700;
function crossfade(ms = DISSOLVE_MS) {
    if (motionReduced() || !R.snapshot?.()) return false;
    S.dissolve = { t0: performance.now(), ms };
    return true;
}
function cinemaTick(now) {
    if (S.orbitAsk) toOrbit(now);
    if (S.dive) {
        // S.cinemaHold (a number from 0 to 1) stops the journeys at one point, for the screenshots of the checks.
        const u = S.cinemaHold ?? (now - S.dive.t0) / DIVE_MS;
        S.diveU = clamp(u, 0, 1);
        if (S.scene !== 'orbit') {
            S.dive = null;
            S.diveU = 0;
        } else if (u >= 1) {
            const d = S.dive;
            S.dive = null;
            const kept = crossfade();
            S.diveU = 0;
            if (d.fly) flyNow();
            else route('surface');
            if (!kept) S.arrive = { t0: now, color: skyOf(d.planet) };
            sounds.play('arrive');
        }
    }
    // Up from the surface (1.98.0): the orbit opens with the camera near the planet, which pulls back to its place.
    if (S.rise) {
        const u = (now - S.rise.t0) / RISE_MS;
        if (S.scene !== 'orbit' || u >= 1) {
            S.rise = null;
            S.diveU = 0;
        } else S.diveU = Math.pow(1 - u, 1.6);
    }
    // The veil, and the image of the passage, wait for the zone while it is still being prepared, at most four seconds.
    if (S.arrive && S.scene === 'surface' && !exploreReady() && now - S.arrive.t0 < 4000) S.arrive.hold = now;
    if (S.dissolve && S.scene === 'surface' && !exploreReady() && now - S.dissolve.t0 < 4000) S.dissolve.hold = now;
    // The jump between the map and a system: a sweep of noise when it starts.
    const tr = !!W.travelling;
    if (tr && !S.wasTravelling) sounds.sweep(S.scene === 'system', 1.6);
    S.wasTravelling = tr;
}
function cinema() {
    const now = performance.now(),
        w = R.w,
        h = R.h;
    // Hyperspace between the map and a system: streaks of light from the centre, strongest halfway through.
    if (W.travelling && !motionReduced()) {
        const k = Math.pow(Math.sin(Math.PI * W.cameraProgress), 1.4),
            half = Math.hypot(w, h) / 2;
        if (k > 0.02)
            for (let i = 0; i < 96; i++) {
                const a = i * 2.39996,
                    r0 = (0.1 + (((i * 37) % 100) / 100) * 0.55) * half,
                    len = k * (30 + ((i * 53) % 100) * 2.2),
                    c = Math.cos(a),
                    s = Math.sin(a),
                    x = w / 2 + c * r0,
                    y = h / 2 + s * r0;
                R.line(
                    [x, y],
                    [x + c * len, y + s * len],
                    color(i % 3 ? '#cfe3ff' : '#9fe0bf', 0.16 * k + (0.14 * k * ((i * 13) % 5)) / 5),
                    1.1 + (i % 4) * 0.35
                );
            }
    }
    // The veil of the dive (1.95.0) stays light since 1.98.0, when the last image dissolves into the surface.
    if (S.dive) {
        const c = skyOf(S.dive.planet),
            u = S.diveU || 0;
        R.rect(0, 0, w, h, [c[0], c[1], c[2], Math.pow(u, 3) * (R.snapshot ? 0.35 : 1)]);
    }
    if (S.arrive) {
        const v = S.cinemaHold ?? 1 - (now - (S.arrive.hold || S.arrive.t0)) / ARRIVE_MS;
        if (v <= 0) S.arrive = null;
        else {
            const c = S.arrive.color;
            R.rect(0, 0, w, h, [c[0], c[1], c[2], v * v]);
        }
    }
    if (S.dissolve) {
        const v = 1 - (now - (S.dissolve.hold || S.dissolve.t0)) / S.dissolve.ms;
        if (v <= 0) S.dissolve = null;
        else R.drawSnapshot(v * v * (3 - 2 * v));
    }
}
/** The voice of the ship, when it is not silenced. */
function speak(text) {
    if (store.data.preferences.voice === false || !text) return;
    sayAfter(text, true);
    if (!(S.toast && S.toastVoice && S.toast === text)) return;
    sounds.play('voice');
}
const voiceState = { system: null, orbit: null, hintAt: 0, quietSince: 0, records: -1, modules: null, last: 0 };
/** When the voice speaks: arrivals in an area and in an orbit, a module read to the end, a hint while exploring. */
function voiceTick(now) {
    if (store.data.preferences.voice === false || S.tour || S.menu || now - voiceState.last < 1500) return;
    const P = planetsState(),
        say1 = t => {
            voiceState.last = now;
            speak(t);
        };
    if (S.scene === 'system' && W.cameraProgress === 1 && voiceState.system !== S.system) {
        voiceState.system = S.system;
        const units = AREAS[S.system]?.units || [],
            withM = units.filter(i => P[i]?.total),
            left = withM.filter(i => P[i].read < P[i].total).length;
        say1(voiceSystem({ area: AREAS[S.system].name, planets: units.length, withModules: withM.length, left }));
        return;
    }
    if (S.scene === 'orbit' && W.cameraProgress === 1 && !S.dive && voiceState.orbit !== S.selected) {
        voiceState.orbit = S.selected;
        const p = P[S.selected];
        say1(
            voiceOrbit({
                index: S.selected,
                title: selected().title,
                total: p?.total || 0,
                left: p?.total ? p.total - p.read : 0,
                explored: !!p?.explored
            })
        );
        return;
    }
    // A module read to the end: its key is read when every section is.
    const M = moduleShelf,
        key = M?.open && M.reader?.visible ? M.reader.unit : null,
        m = key ? M.entry(key) : null;
    if (m) {
        const unit = splitKey(key).unit,
            done = m.sezioni?.length && M.readCount(unit, m) >= m.sezioni.length;
        if (voiceState.modules?.key !== key) voiceState.modules = { key, done };
        else if (done && !voiceState.modules.done) {
            voiceState.modules.done = true;
            say1(moduleVoice(key, m));
            return;
        }
    }
    // Exploring: after two minutes without new entries in the diary, the nearest place or species to register.
    if (S.scene === 'surface' && S.explore && S.avatar && !S.avatar.aboard) {
        const rec = store.data.explore[String(S.selected)] || {},
            count =
                (rec.s?.length || 0) +
                (rec.l?.length || 0) +
                (rec.r?.length || 0) +
                (rec.n?.length || 0) +
                (rec.f?.length || 0);
        if (count !== voiceState.records || !voiceState.quietSince) {
            voiceState.records = count;
            voiceState.quietSince = now;
        }
        if (now - voiceState.quietSince > 120000 && now - voiceState.hintAt > 120000) {
            voiceState.hintAt = now;
            const A = S.avatar,
                done = new Set([
                    ...(rec.s || []),
                    ...(rec.l || []),
                    ...(rec.r || []),
                    ...(rec.n || []),
                    ...(rec.f || [])
                ]);
            let best = null,
                bd = 600 * METRE;
            for (const e of exploreEntries()) {
                if (!e.at || e.type === 'ship' || done.has(e.id)) continue;
                const d = Math.hypot(e.at[0] - A.x, e.at[2] - A.z);
                if (d < bd && d > 12 * METRE) {
                    bd = d;
                    best = e;
                }
            }
            if (best) {
                const b = bearing(A, best.at);
                say1(
                    voiceHint({
                        name: best.data.name,
                        metres: b.metres,
                        where: b.where,
                        species: best.type === 'species'
                    })
                );
            }
        }
    }
}
/** What follows a module read to the end: the next stage of a thematic path that holds it, or the next module of
 * the planet still to read. */
function moduleVoice(key, m) {
    const done = m.titolo,
        unit = splitKey(key).unit;
    for (const p of library?.paths || []) {
        const k = p.stages.findIndex(s => s.entry.key === key);
        if (k >= 0 && p.stages[k + 1]) return voiceModule({ done, path: p.title, next: p.stages[k + 1].entry.title });
    }
    const P = moduleShelf.index?.pianeti?.[unit],
        rest = (P?.moduli || []).filter(
            x => x.id !== m.id && !(x.sezioni?.length && moduleShelf.readCount(unit, x) >= x.sezioni.length)
        );
    return voiceModule({ done, left: rest.length, next: rest[0]?.titolo || null });
}
/** The background of the sounds follows the place, checked twice a second. */
let soundKey = '',
    soundAt = 0;
function soundTick(now) {
    if (!sounds.on || now - soundAt < 500) return;
    soundAt = now;
    const surface = S.scene === 'surface' && W.surface?.index === S.selected,
        p = surface ? planetPhysics()[S.selected] : null;
    const L = ambientFor({
        scene: S.scene,
        exosphere: !!p?.exosphere,
        density: planetGenomes()[S.selected]?.atmosphere?.density || 0,
        family: p?.family || '',
        species: surface ? W.surface.species?.length || 0 : 0,
        thrust: S.landerPose?.thrust || 0
    });
    const key = JSON.stringify(L);
    if (key !== soundKey) {
        soundKey = key;
        sounds.ambient(L);
    }
}
function toggleSound() {
    const on = !(store.data.preferences.sound === true);
    store.data.preferences.sound = on;
    store.save();
    if (on) {
        if (!sounds.enable()) {
            store.data.preferences.sound = false;
            say('Questo browser non offre la sintesi dei suoni.');
            return;
        }
        soundKey = '';
        sounds.play('arrive');
    } else sounds.disable();
}
/** «Riprendi» (1.92.0): the last activity, kept in the diary (store.data.ultimo) and opened again where it was
 * left, from the bar at the top, from the menu of the phones and from the search of the site. */
const LAST_NAMES = {
    modulo: 'Modulo',
    capitolo: 'Capitolo del libro',
    unita: 'Unità',
    laboratorio: 'Laboratorio',
    pianeta: 'Esplorazione del pianeta',
    frontiera: 'Lezione di frontiera'
};
const LAST_WORDS = {
    modulo: 'il modulo',
    capitolo: 'il capitolo',
    unita: 'l’unità',
    laboratorio: 'il laboratorio',
    pianeta: 'l’esplorazione di',
    frontiera: 'la lezione'
};
const resumeText = L => (L ? `Riprendi ${LAST_WORDS[L.k]} «${L.t}»` : 'Riprendi');
/** The share done of the last activity, when it can be measured: sections read of a module or of a chapter, stage
 * of a unit. */
function resumeProgress(L) {
    if (L?.k === 'modulo') {
        const m = moduleShelf?.entry(L.id);
        return m?.sezioni?.length ? moduleShelf.readCount(splitKey(L.id).unit, m) / m.sezioni.length : null;
    }
    if (L?.k === 'capitolo') {
        const s = (searchData.index?.capitoli?.[L.id] || []).filter(x => x[2] === 2);
        return s.length
            ? s.filter(x => store.data.read.includes('libro:' + L.id + '#' + x[0])).length / s.length
            : null;
    }
    if (L?.k === 'unita') {
        const r = store.data.courses?.[L.id],
            d = education?.byId?.get(L.id);
        return r && d?.steps?.length ? Math.min(1, ((r.stage || 0) + 1) / d.steps.length) : null;
    }
    return null;
}
const resumeSub = L => {
    const p = resumeProgress(L);
    return LAST_NAMES[L.k] + (p !== null ? ` · avanzamento ${Math.round(p * 100)}%` : '');
};
function resumeButton(x0, x1) {
    const L = store.data.ultimo,
        room = x1 - x0;
    if (!L || room < 170) return;
    const bw = Math.min(room, 330),
        bx = x1 - bw,
        p = resumeProgress(L);
    U.button('resume', '▸ RIPRENDI · ' + L.t, bx, 23, bw, 36, resumeLast);
    U.buttons.at(-1).label = resumeText(L);
    if (p !== null) {
        R.rect(bx + 12, 54, bw - 24, 2, color(T.line, 1));
        if (p > 0) R.rect(bx + 12, 54, (bw - 24) * p, 2, C.lime);
    }
}
function resumeLast() {
    const L = store.data.ultimo;
    if (!L) return;
    siteSearch?.hide();
    S.menu = false;
    if (L.k === 'modulo') moduleShelf?.openModule(L.id, { from: 'ricerca', section: L.s || null });
    else if (L.k === 'capitolo') openChapter(L.id, L.s || null);
    else if (L.k === 'unita') openCourse(L.id);
    else if (L.k === 'laboratorio' && labNames[L.id]) {
        S.lab = L.id;
        S.labCompare = null;
        route('lab');
    } else if (L.k === 'frontiera') apriFrontiera({ lezione: L.id, sezione: L.s || null });
    else if (L.k === 'pianeta') route('surface', { selected: Number(L.id), explore: true });
}
/** The activity on screen: a module, a chapter, a unit, a laboratory or the exploration of a planet, or null. */
function currentActivity() {
    const M = moduleShelf;
    if (M?.open && M.reader?.visible && M.reader.unit) {
        const m = M.entry(M.reader.unit);
        if (m) return { k: 'modulo', id: M.reader.unit, t: m.titolo, s: M.reader.current || null };
    }
    if (S.scene === 'libro' && book?.visible && book.unit) {
        const c = book.entry(book.unit);
        if (c) return { k: 'capitolo', id: c.unit, t: c.titolo, s: book.current || null };
    }
    if (S.scene === 'frontiera' && frontiera?.lettore.visible) {
        const l = frontiera.ammasso.lezione(frontiera.lettore.unit);
        if (l) return { k: 'frontiera', id: l.id, t: l.titolo, s: frontiera.lettore.current || null };
    }
    if (S.scene === 'mission' && education?.id) {
        const m = moduleById(education.id);
        if (m) return { k: 'unita', id: m.id, t: m.title };
    }
    if (S.scene === 'lab' && labNames[S.lab]) return { k: 'laboratorio', id: S.lab, t: labNames[S.lab] };
    if (S.scene === 'surface' && S.explore) return { k: 'pianeta', id: String(S.selected), t: selected().title };
    return null;
}
/** Keeps the last activity in the diary when it changes. */
function trackActivity() {
    const a = currentActivity();
    if (!a) return;
    const L = store.data.ultimo;
    if (L && L.k === a.k && L.id === a.id && (L.s || null) === (a.s || null)) return;
    store.data.ultimo = { k: a.k, id: a.id, t: a.t, ...(a.s ? { s: a.s } : {}), at: new Date().toISOString() };
    store.save();
}

/** The search of the whole site (1.92.0, src/navigation/ricerca.js and ricerca-vista.js). The entries are built
 * once from what the app holds, and again when the index of the sections, places and species, the subtitles of
 * the modules and the thematic paths have arrived with the first opening. */
let searchData = { index: null, subtitles: null },
    searchCache = null;
function searchEntries() {
    if (searchCache) return searchCache;
    const byPlanet = modulesByPlanet();
    // 1.106.0: units are found by the text of their course and lesson, and by the terms of their glossary.
    const strip = t =>
        String(t || '')
            .replace(/<[^>]+>/g, ' ')
            .replace(/\\[()[\]]/g, ' ');
    const unitContent = m => {
        const d = education?.bundle?.courses?.find(c => c.id === m.id),
            l = lessons?.[m.id];
        return {
            words: [
                ...(d
                    ? [
                          d.scope,
                          ...d.objectives,
                          ...d.glossary.map(g => g.definition),
                          ...d.steps.flatMap(st => [st.title, ...(st.text?.base || [])])
                      ]
                    : []),
                ...(l ? l.sections.flatMap(x => [x.title, x.lead, strip(x.html)]) : [])
            ].filter(Boolean),
            keys: [...(d ? d.glossary.map(g => g.term) : []), ...(l ? l.sections.map(x => x.title) : [])]
        };
    };
    searchCache = [
        ...pageEntries(),
        ...unitEntries(data.modules, m => areaOf(m.planetIndex).name, unitContent),
        ...chapterEntries(book?.index || [], searchData.index?.capitoli || {}),
        ...pathEntries(education?.bundle?.paths || [], library?.paths || []),
        ...labEntries(labNames),
        ...frontierEntries(LAB_FRONTIERA, searchData.ammasso),
        ...(library ? moduleEntries(library.list, searchData.subtitles || {}) : []),
        ...areaEntries(AREAS),
        ...worldEntries(searchData.index?.pianeti || [], i => byPlanet[i]?.title || '')
    ];
    return searchCache;
}
async function loadSearch() {
    const [index, subtitles, ammasso] = await Promise.all([
        json('content/ricerca/indice.json').catch(() => null),
        json('content/moduli/ricerca.json').catch(() => null),
        registroFrontiera().catch(() => null),
        library?.loadPaths()
    ]);
    searchData = { index, subtitles: subtitles?.sottotitoli || {}, ammasso };
    searchCache = null;
}
function openSearch(query = null) {
    S.menu = false;
    S.settings = false;
    siteSearch?.show(query);
}
function closeSearch() {
    siteSearch?.hide();
    canvas.focus?.({ preventScroll: true });
}
/** With the field empty: the last activity and the modules and units opened last. */
function resumeEntry() {
    const L = store.data.ultimo;
    return L ? { kind: 'pagina', key: 'riprendi', title: L.t, sub: resumeSub(L), go: { to: 'resume' } } : null;
}
function recentEntries() {
    const byKey = new Map(searchEntries().map(e => [e.key, e]));
    return [
        ...store.data.moduli.recenti.slice(0, 4).map(k => byKey.get('modulo:' + k)),
        ...(store.data.atlas?.recent || []).slice(0, 3).map(id => byKey.get('unita:' + id))
    ].filter(Boolean);
}
/** A unit opened as from the list of the topics: its chapter, its guided path or its card. */
// 1.106.0: a unit opens its guided mission first in every discipline; the chapter of the book has its own buttons.
function openUnit(id) {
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
function openThematic(id) {
    S.pathsKind = 'tematici';
    route('moduli');
    library?.show('percorsi', id);
}
/** Where a result of the search leads. */
function searchGo(g) {
    if (g.to === 'resume') resumeLast();
    else if (g.to === 'route') route(g.scene);
    else if (g.to === 'library') {
        route('moduli');
        library?.show(g.tab);
    } else if (g.to === 'paths') {
        S.pathsKind = g.kind;
        if (Number.isInteger(g.index)) {
            education.pathIndex = g.index;
            education.pathPage = 0;
        }
        if (g.kind === 'tematici' && g.id) openThematic(g.id);
        else route('paths');
    } else if (g.to === 'lab') {
        S.lab = g.id;
        S.labCompare = null;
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
        S.pendingPlace = { planet: g.planet, type: g.type, index: g.index, name: g.name };
        route('surface', { selected: g.planet, explore: true });
        S.exploreCard = R.w >= 850;
        S.exploreGoal = null;
        updateHash();
    } else if (g.to === 'access') atlas.open('access');
    else if (g.to === 'settings') S.settings = true;
    else if (g.to === 'tour') openTour();
    else if (g.to === 'notebook') {
        finishEdit();
        S.journalTab = 'taccuino';
        route('journal');
        S.scroll = 0;
    }
}

/** The first visit (1.93.0, src/navigation/visita.js): the choice of a profile, then three steps that frame the
 * controls of the bar at the top. It starts from the welcome of the map, from the settings, from the menu of the
 * phones or from the search; Esc closes it, the arrows move between the steps. */
function openTour(profile = null) {
    S.menu = false;
    S.settings = false;
    siteSearch?.hide();
    atlas?.close?.();
    S.tour = { profile, step: 0 };
    if (profile) {
        store.data.preferences.profile = profile;
        store.save();
    }
    semanticSignature = '';
}
function endTour() {
    S.tour = null;
    store.data.preferences.tourDone = true;
    store.save();
    semanticSignature = '';
}
function tourStep(d) {
    const T0 = S.tour,
        list = T0?.profile ? TOURS[T0.profile] : null;
    if (!list) return;
    const k = T0.step + d;
    if (k >= list.length) endTour();
    else if (k >= 0) {
        T0.step = k;
        semanticSignature = '';
    }
}
function tourText() {
    const T0 = S.tour;
    if (!T0) return '';
    if (!T0.profile) return 'Prima visita guidata, in tre passi. Scegli: ' + Object.values(PROFILES).join(', ') + '.';
    const s = TOURS[T0.profile][T0.step];
    return `Prima visita, ${PROFILES[T0.profile]}, passo ${T0.step + 1} di 3. ${s.title}. ${s.text}`;
}
function tourUI() {
    const T0 = S.tour;
    if (!T0) return;
    const w = R.w,
        h = R.h,
        mobile = w < 850,
        shade = color('#020c14', 0.66),
        bw = Math.min(460, w - 32);
    if (!T0.profile) {
        U.buttons = [];
        R.rect(0, 0, w, h, shade);
        const bh = 236,
            bx = (w - bw) / 2,
            by = Math.max(110, (h - bh) / 2);
        U.panel(bx, by, bw, bh, C.lime, 1);
        U.tag('Prima visita guidata', bx + 18, by + 18, C.lime);
        wrapClipText('Tre passi per conoscere GAIA. Chi sei?', bx + 18, by + 44, bw - 36, 'sub', C.pale, 2);
        const pw = (bw - 36 - 16) / 3;
        Object.entries(PROFILES).forEach(([k, name], i) =>
            U.button('tour-' + k, name.toUpperCase(), bx + 18 + i * (pw + 8), by + 112, pw, 44, () => openTour(k), {
                active: i === 0
            })
        );
        wrapClipText(
            'La scelta resta nel diario di questo dispositivo; la visita si riapre dalle impostazioni o dal menu.',
            bx + 18,
            by + 168,
            bw - 36,
            'micro',
            C.muted,
            2
        );
        U.button('tour-close', 'CHIUDI', bx + bw - 118, by + bh - 50, 100, 36, endTour, { small: true });
        return;
    }
    const list = TOURS[T0.profile],
        s = list[T0.step],
        last = T0.step === list.length - 1,
        b = U.buttons.find(x => x.id === tourTarget(s, mobile));
    U.buttons = [];
    if (b) {
        const p = 6,
            x0 = b.x - p,
            y0 = b.y - p,
            x1 = b.x + b.w + p,
            y1 = b.y + b.h + p;
        R.rect(0, 0, w, Math.max(0, y0), shade);
        R.rect(0, y1, w, Math.max(0, h - y1), shade);
        R.rect(0, y0, Math.max(0, x0), y1 - y0, shade);
        R.rect(x1, y0, Math.max(0, w - x1), y1 - y0, shade);
        const ring = R.roundPoints(x0, y0, x1 - x0, y1 - y0, 12);
        R.polyline([...ring, ring[0]], C.lime, 3, 6);
    } else R.rect(0, 0, w, h, shade);
    const style = mobile ? 'mini' : 'body',
        lh = mobile ? 22 : 25,
        rows = Math.min(8, R.multilineCount(s.text, bw - 36, style)),
        bh = 132 + rows * lh,
        bx = b ? clamp(b.x + b.w / 2 - bw / 2, 16, w - bw - 16) : (w - bw) / 2,
        by = b ? Math.min(b.y + b.h + 18, h - bh - 46) : (h - bh) / 2;
    U.panel(bx, by, bw, bh, C.lime, 1);
    U.tag(
        mobile
            ? `Passo ${T0.step + 1} di ${list.length} · ${PROFILES[T0.profile]}`
            : `Prima visita · ${PROFILES[T0.profile]} · passo ${T0.step + 1} di ${list.length}`,
        bx + 18,
        by + 16,
        C.lime
    );
    wrapClipText(s.title, bx + 18, by + 40, bw - 36, 'sub', C.amber, 1);
    U.wrap(s.text, bx + 18, by + 74, bw - 36, C.pale, lh, rows, style);
    const qw = (bw - 36 - 16) / 3,
        qy = by + bh - 50;
    U.button('tour-close', 'CHIUDI', bx + 18, qy, qw, 36, endTour, { small: true });
    U.button('tour-prev', 'INDIETRO', bx + 26 + qw, qy, qw, 36, () => tourStep(-1), {
        small: true,
        disabled: T0.step === 0
    });
    U.button('tour-next', last ? 'FINE' : 'AVANTI', bx + 34 + 2 * qw, qy, qw, 36, () => tourStep(1), {
        active: true,
        small: true
    });
}
/** What has been done on each planet (1.94.0), for the light of the map and for the notebook: the share of its
 * modules read, the modules read, whether it was explored and whether its unit is complete. Made again when the
 * diary changes. */
let planetsCache = [null, null];
function planetsState() {
    const key = store.data.updatedAt + '|' + store.data.read.length + '|' + Object.keys(store.data.explore).length;
    if (planetsCache[0] === key) return planetsCache[1];
    const out = data.modules.map(m => ({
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
    data.modules.forEach((m, k) => {
        byPlanet[m.planetIndex] = out[k];
    });
    planetsCache = [key, byPlanet];
    return byPlanet;
}
/** The light of the thirty areas of the map. */
const mapLight = () => areaLight(AREAS, planetsState());
/** The numbers of the milestones of the notebook. */
function notebookStats() {
    const P = planetsState().filter(Boolean),
        recs = Object.values(store.data.explore);
    const paths = (library?.paths || []).filter(
        p => pathProgress(p, e => library.state(e) === 'letto').next === null
    ).length;
    return {
        modules: P.reduce((a, p) => a + p.read, 0),
        planets: P.filter(p => p.total && p.read === p.total).length,
        paths,
        disciplines: new Set(P.filter(p => p.read).map(p => p.discipline)).size,
        book: store.data.read.filter(k => k.startsWith('libro:')).length,
        solved: store.data.solved.length,
        landings: recs.filter(r => r.v === 1 || r.t > 0 || r.s?.length).length,
        species: recs.reduce((a, r) => a + (r.s?.length || 0), 0),
        biomes: recs.reduce((a, r) => a + (r.b?.length || 0), 0),
        walked: recs.reduce((a, r) => a + (r.p?.w || 0), 0),
        docks: store.data.attracchi.length + store.data.porti.length
    };
}
/** A living thing drawn as on a plate of a naturalist (1.94.0): a plant, an animal or a fungus in its colour. */
function lifeGlyph(kind, cx, cy, c) {
    const L = (a, b, w = 1.8) => R.line(a, b, c, w);
    if (kind === 'plant') {
        L([cx, cy + 15], [cx, cy - 12], 2);
        for (const [y, s] of [
            [cy + 4, -1],
            [cy - 2, 1],
            [cy - 8, -1],
            [cy + 9, 1]
        ])
            R.poly(
                [
                    [cx, y],
                    [cx + s * 13, y - 7],
                    [cx + s * 5, y + 3]
                ],
                c
            );
        L([cx - 12, cy + 16], [cx + 12, cy + 16], 1.2);
    } else if (kind === 'fungus') {
        const p = [];
        for (let i = 0; i <= 12; i++) {
            const a = Math.PI + (Math.PI * i) / 12;
            p.push([cx + 14 * Math.cos(a), cy - 1 + 11 * Math.sin(a)]);
        }
        R.poly([[cx, cy - 1], ...p], c);
        R.rect(cx - 3, cy - 1, 6, 16, c);
        L([cx - 12, cy + 16], [cx + 12, cy + 16], 1.2);
    } else {
        R.roundRect(cx - 13, cy - 5, 24, 12, 6, c);
        R.roundRect(cx + 8, cy - 12, 10, 10, 5, c);
        for (const dx of [-9, -4, 3, 8]) L([cx + dx, cy + 5], [cx + dx + (dx < 0 ? -2 : 2), cy + 15], 1.8);
        L([cx - 13, cy], [cx - 19, cy - 6], 1.6);
    }
}
/** A stamp of the notebook: a double ring with its mark, coloured when the goal is reached, faint before. */
function stamp(cx, cy, r, mark, c, done, share = 0) {
    const ink = done ? c : color(T.line, 1),
        clear = color('#000000', 0);
    if (done) R.roundRect(cx - r, cy - r, 2 * r, 2 * r, r, color(T.bg, 0.9), c);
    R.roundRect(cx - r, cy - r, 2 * r, 2 * r, r, clear, ink);
    R.roundRect(cx - r + 4, cy - r + 4, 2 * r - 8, 2 * r - 8, r - 4, clear, ink);
    // Before the goal, a short arc on the outer ring shows how far the way has gone.
    if (!done && share > 0) {
        const p = [];
        for (let i = 0; i <= 24; i++) {
            const a = -Math.PI / 2 + (2 * Math.PI * share * i) / 24;
            p.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
        }
        R.polyline(p, c, 2.4);
    }
    U.text(mark, cx, cy - (r > 28 ? 11 : 8), r > 28 ? 'sub' : 'mini', done ? c : C.dim, { align: 'center' });
}
/** The tab TACCUINO of the diary (1.94.0): milestones, passport of the planets and plates of the species. */
function notebookUI(x, by, ww, hh) {
    const P = planetsState(),
        list = milestones(notebookStats()),
        genomes = planetGenomes(),
        species = planetSpecies(),
        endemics = planetEndemics();
    const blocks = [],
        head = t => blocks.push({ h: 40, draw: y => U.tag(t, x + 22, y + 14, C.lime) }),
        note = t => blocks.push({ h: 30, draw: y => wrapClipText(t, x + 22, y + 4, ww - 44, 'mini', C.muted, 1) });
    const grid = (items, cw, ch, draw) => {
        const cols = Math.max(1, Math.floor((ww - 44) / cw));
        for (let i = 0; i < items.length; i += cols) {
            const row = items.slice(i, i + cols);
            blocks.push({ h: ch, draw: y => row.forEach((it, j) => draw(it, x + 22 + j * cw, y)) });
        }
    };
    head(`Traguardi · ${list.filter(m => m.done).length} di ${list.length}`);
    grid(list, 124, 132, (m, cx, y) => {
        stamp(cx + 52, y + 40, 34, m.mark, MODULE_TINT, m.done, m.share);
        wrapClipText(m.title, cx, y + 82, 112, 'micro', m.done ? C.pale : C.muted, 1);
        wrapClipText(m.text, cx, y + 100, 112, 'micro', C.dim, 2);
    });
    const pass = passport(P);
    head(`Passaporto dei pianeti · ${pass.length} di ${P.filter(Boolean).length}`);
    if (!pass.length)
        note('Ogni pianeta di cui leggi un modulo, completi l’unità o esplori la superficie riceve qui il suo timbro.');
    else
        grid(pass, 70, 86, (s, cx, y) => {
            const m = data.modules.find(u => u.planetIndex === s.index);
            stamp(cx + 28, y + 30, 24, String(s.index + 1), sectorColors[m?.sector ?? 0], s.light >= 0.5, s.light);
            U.text(fit(m?.title || '', 60, 'micro'), cx + 28, y + 60, 'micro', C.muted, { align: 'center' });
        });
    // The register of the docks (1.101.0): the stations where the Airone has docked, with their system.
    // The polar ports (1.102.0) follow, with the unit of their planet.
    const docks = [
        ...store.data.attracchi
            .map(id => CRAFT_BY_ID.get(id))
            .filter(Boolean)
            .map(e => ({ name: e.name, sub: AREAS[e.system]?.name || '' })),
        ...store.data.porti.map(i => ({
            name: portName(i),
            sub: `Unità ${i + 1}, ${data.modules.find(u => u.planetIndex === i)?.title || ''}`
        }))
    ];
    head(`Registro degli attracchi · ${docks.length} ${docks.length === 1 ? 'attracco' : 'attracchi'}`);
    if (!docks.length) note('Le stazioni e i porti dove il Viator attracca, dalla vista di un sistema, entrano qui.');
    else
        grid(docks, 236, 62, (e, cx, y) => {
            R.roundRect(cx, y + 4, 224, 50, 10, color(T.raised, 0.7), color(T.line, 1));
            U.text(fit(e.name, 200, 'mini'), cx + 12, y + 11, 'mini', C.pale);
            U.text(fit(e.sub, 200, 'micro'), cx + 12, y + 32, 'micro', C.muted);
        });
    const plates = [];
    for (const [k, rec] of Object.entries(store.data.explore)) {
        const i = Number(k);
        for (const sp of [...(species[i] || []), ...(endemics[i] || [])])
            if (rec.s?.includes(sp.id)) plates.push({ sp, i });
    }
    head(`Tavole naturalistiche · ${plates.length} specie`);
    if (!plates.length)
        note('Le specie registrate con lo scanner durante l’esplorazione diventano qui tavole da naturalista.');
    else
        grid(plates, 236, 86, ({ sp, i }, cx, y) => {
            R.roundRect(cx, y + 4, 224, 74, 10, color(T.raised, 0.7), color(T.line, 1));
            lifeGlyph(sp.kind, cx + 34, y + 40, [...sp.color.map(v => Math.min(1, v * 1.35)), 1]);
            U.text(fit(sp.name, 150, 'mini'), cx + 66, y + 14, 'mini', C.pale);
            U.text(fit(sp.label, 150, 'micro'), cx + 66, y + 36, 'micro', C.muted);
            U.text(
                fit(
                    `pianeta ${i + 1} · ${genomes[i] ? data.modules.find(u => u.planetIndex === i)?.title || '' : ''}`,
                    150,
                    'micro'
                ),
                cx + 66,
                y + 54,
                'micro',
                C.dim
            );
        });
    // The results of the console of the simulations (2.1.0), most recent first, with the seed that repeats the prova.
    const prove = [...store.data.simulazioni].reverse();
    // 2.7.0: la padronanza dei concetti, misurata sugli ultimi esiti di ciascuno.
    const pn = contaPadronanza(store.data.padronanza),
        pd = concettiDeboli(store.data.padronanza);
    head(`Padronanza dei concetti · ${pn.debole} da riprendere · ${pn.avviato} avviati · ${pn.saldo} acquisiti`);
    if (!pd.length)
        note(
            pn.avviato + pn.saldo
                ? 'Nessun concetto debole: gli ultimi esiti reggono.'
                : 'Ogni prova consegnata misura qui i concetti delle sue unità.'
        );
    else
        grid(pd.slice(0, 12), 236, 62, (c, cx, y) => {
            R.roundRect(cx, y + 4, 224, 50, 10, color(T.raised, 0.7), color(T.line, 1));
            U.text(fit(nomeConcetto(c.concetto), 200, 'mini'), cx + 12, y + 11, 'mini', C.pale);
            U.text(
                fit(
                    `${moduleById(c.unita)?.title || c.unita} · ${Math.round(c.quota * c.esiti)}/${c.esiti}`,
                    200,
                    'micro'
                ),
                cx + 12,
                y + 32,
                'micro',
                C.amber
            );
            const m = moduloPer(moduleShelf?.index, c.unita, c.concetto);
            if (m)
                U.buttons.push({
                    id: 'studia-' + c.unita + '-' + c.concetto,
                    label: 'Studia ' + c.concetto,
                    x: cx,
                    y: y + 4,
                    w: 224,
                    h: 50,
                    action: () => moduleShelf.openModule(m.key, { from: 'ricerca' })
                });
        });
    head(`Simulazioni · ${prove.length ? prove.length + (prove.length === 1 ? ' prova' : ' prove') : 'nessuna prova'}`);
    if (!prove.length)
        note('Le simulazioni consegnate nella console (pagina SIMULAZIONI del catalogo) lasciano qui il loro esito.');
    else
        grid(prove, 236, 86, (p, cx, y) => {
            R.roundRect(cx, y + 4, 224, 74, 10, color(T.raised, 0.7), color(T.line, 1));
            U.text(fit(scopeLabel(p.scope, true), 150, 'mini'), cx + 14, y + 12, 'mini', C.pale);
            U.text(
                String(p.centesimi).replace('.', ',') + '/100',
                cx + 210,
                y + 10,
                'mini',
                p.centesimi >= 60 ? C.lime : C.amber,
                { align: 'right' }
            );
            U.text(
                fit(`${p.correct} corrette · ${p.wrong} errate · ${p.unanswered} omesse`, 200, 'micro'),
                cx + 14,
                y + 36,
                'micro',
                C.muted
            );
            U.text(fit(`${p.at || ''} · seme ${p.seed}`, 200, 'micro'), cx + 14, y + 54, 'micro', C.dim);
        });
    const total = blocks.reduce((a, b) => a + b.h, 0) + 16;
    S.maxScroll = Math.max(0, total - hh);
    S.scroll = clamp(S.scroll, 0, S.maxScroll);
    let y = by + 8 - S.scroll;
    for (const b of blocks) {
        if (y >= by + 2 && y + b.h <= by + hh - 2) b.draw(y);
        y += b.h;
    }
}
/** The page PERCORSI (1.92.0): one page with the paths of the units and the thematic paths of the modules. A
 * thematic path opens in the library of the modules; its next stage opens directly. */
/** `s` cut to `width` pixels in `style`, with an ellipsis when it is cut. */
function fit(s, width, style = 'micro') {
    if (R.textWidth(s, style) <= width) return s;
    let o = s;
    while (o.length > 1 && R.textWidth(o + '…', style) > width) o = o.slice(0, -1);
    return o.trimEnd() + '…';
}
const hoursText = min =>
    min < 60 ? `${min} minuti` : `circa ${String(Math.round(min / 6) / 10).replace('.', ',')} ore`;
function pathsUI() {
    const w = R.w,
        pad = w < 500 ? 14 : 24,
        ww = w - pad * 2,
        mobile = w < 850,
        kind = library ? S.pathsKind || 'unita' : 'unita',
        bw = (ww - 8) / 2,
        n = library?.paths?.length;
    [
        ['unita', mobile ? 'DELLE UNITÀ' : `PERCORSI DELLE UNITÀ · ${education.bundle.paths.length}`],
        ['tematici', mobile ? 'TEMATICI' : `PERCORSI TEMATICI DEI MODULI${n ? ' · ' + n : ''}`]
    ].forEach(([k, label], i) => {
        U.button(
            'paths-kind-' + k,
            label,
            pad + i * (bw + 8),
            104,
            bw,
            36,
            () => {
                S.pathsKind = k;
                S.pathsPage = 0;
                semanticSignature = '';
            },
            { active: kind === k, small: mobile, disabled: k === 'tematici' && !library }
        );
    });
    if (kind === 'unita') {
        education.drawPathsUI(U, S, 154);
        return;
    }
    thematicUI(pad, ww, 154);
}
function thematicUI(x, ww, top) {
    const w = R.w,
        h = R.h,
        compact = h < 600,
        paths = library.paths;
    if (!paths) {
        library.loadPaths().then(() => {
            semanticSignature = '';
        });
        U.text(
            library.pathError ? 'I percorsi tematici non sono disponibili.' : 'Caricamento dei percorsi tematici…',
            x,
            top + 10,
            'mini',
            C.muted
        );
        return;
    }
    if (!compact) {
        U.tag(
            w < 600 ? 'Itinerari fra pianeti diversi' : 'Itinerari fra pianeti diversi, nelle quattro discipline',
            x,
            top,
            C.lime
        );
        U.text('Percorsi tematici dei moduli', x, top + 24, w < 500 ? 'sub' : 'head', C.pale);
    }
    const y0 = compact ? top : top + 76,
        rows = Math.max(1, Math.floor((h - 106 - y0) / 74)),
        pages = Math.max(1, Math.ceil(paths.length / rows));
    S.pathsPage = clamp(S.pathsPage || 0, 0, pages - 1);
    // Beside each path, the button of its route on the map (1.94.0).
    const done = e => library.state(e) === 'letto',
        gw = w < 600 ? 104 : 150,
        cw = ww - gw - 8 - 52;
    paths.slice(S.pathsPage * rows, (S.pathsPage + 1) * rows).forEach((p, i) => {
        const y = y0 + i * 74,
            g = pathProgress(p, done),
            tags = p.disciplines.map(d => sectors[d]).join(' e ');
        U.button('thematic-' + p.id, '', x, y, cw, 66, () => openThematic(p.id));
        U.buttons.at(-1).label =
            `${p.title}: ${p.stages.length} tappe, ${g.done} lette. Apri il percorso nella biblioteca dei moduli`;
        if (w < 600) wrapClipText(p.title, x + 12, y + 5, cw - 20, 'micro', C.pale, 2);
        else U.text(fit(p.title, cw - 28, 'mini'), x + 14, y + 9, 'mini', C.pale);
        if (w < 600) U.text(`${p.stages.length} tappe · lette ${g.done}`, x + 12, y + 41, 'micro', C.muted);
        else
            U.text(
                fit(
                    `${tags} · ${p.stages.length} tappe · ${hoursText(p.minutes)} · lette ${g.done} di ${g.total}`,
                    cw - 28,
                    'micro'
                ),
                x + 14,
                y + 32,
                'micro',
                C.muted
            );
        const barY = y + (w < 600 ? 59 : 52);
        R.rect(x + 14, barY, cw - 28, 3, color(T.line, 1));
        if (g.share > 0) R.rect(x + 14, barY, (cw - 28) * g.share, 3, C.lime);
        dockButton(
            'thematic-route-' + p.id,
            'ROTTA',
            'mappa',
            x + cw + 8,
            y + 15,
            44,
            36,
            () => {
                route('galaxy');
                atlas?.showRoute('tema-' + p.id);
            },
            { tint: MODULE_TINT, hint: `Mostra sulla mappa la rotta del percorso «${p.title}»` }
        );
        if (g.next) {
            U.button(
                'thematic-next-' + p.id,
                g.done ? 'CONTINUA' : 'COMINCIA',
                x + ww - gw,
                y + 15,
                gw,
                36,
                () => moduleShelf?.openModule(g.next.entry.key, { from: 'ricerca' }),
                { active: g.done > 0, small: w < 600 }
            );
            U.buttons.at(-1).label =
                `${g.done ? 'Continua' : 'Comincia'} il percorso «${p.title}» con il modulo «${g.next.entry.title}»`;
        } else U.text('Completato ✓', x + ww - gw / 2, y + 25, 'mini', C.lime, { align: 'center' });
    });
    const bw = (ww - 12) / 3,
        by = h - 82;
    U.button('thematic-prev', '◂', x, by, bw, 40, () => S.pathsPage--, { disabled: S.pathsPage === 0 });
    U.buttons.at(-1).label = 'Pagina precedente';
    U.button('thematic-library', w < 600 ? 'Biblioteca' : 'Biblioteca dei moduli', x + bw + 6, by, bw, 40, () =>
        openThematic(null)
    );
    U.button('thematic-next', '▸', x + 2 * (bw + 6), by, bw, 40, () => S.pathsPage++, {
        disabled: S.pathsPage === pages - 1
    });
    U.buttons.at(-1).label = 'Pagina successiva';
}
function thematicText() {
    return [
        'Percorsi tematici dei moduli: itinerari nelle quattro discipline.',
        ...(library?.paths || []).map(p => `${p.title}: ${p.about} ${p.stages.length} tappe.`)
    ].join('\n\n');
}
function exploreEntries() {
    if (!exploreReady()) return [];
    // The endemic species of the biomes (1.72.0) follow those of the planet; each is sought where it is nearest.
    const s = W.surface,
        pop = W.population || [],
        all = [...s.species, ...(s.endemics || [])];
    return [
        ...all.map((sp, k) => ({
            type: 'species',
            index: k,
            id: sp.id,
            data: sp,
            at:
                W.spotOf?.(k) ||
                (sp.kind === 'animal' ? W.liveCentre(k) || pop[k]?.centre || null : pop[k]?.centre || null)
        })),
        ...s.places.map((p, k) => ({ type: 'place', index: k, id: p.id, data: p, at: p.position })),
        ...(s.settlements || []).map((p, k) => ({ type: 'settlement', index: k, id: p.id, data: p, at: p.position })),
        // Structures, wrecks and ruins of the zone (1.73.0), with their stories.
        ...(s.sites || []).map((x, k) => ({ type: 'site', index: k, id: x.id, data: x, at: [x.x, x.y, x.z] })),
        // Rare natural places of the zone (1.74.0).
        ...(s.rares || []).map((x, k) => ({ type: 'rare', index: k, id: x.id, data: x, at: [x.x, x.y, x.z] })),
        // Minor places (1.78.0): veins, caves, meteorites, beacons, abandoned drills, cairns and skeletons.
        ...(s.finds || []).map((x, k) => ({ type: 'find', index: k, id: x.id, data: x, at: [x.x, x.y, x.z] })),
        // The ship of the explorer (1.75.0), with the physics of its descent and take-off.
        ...(S.lander?.planet === S.selected
            ? [
                  {
                      type: 'ship',
                      index: 0,
                      id: 'nave',
                      data: { name: SHIP_NAME, story: shipStory(S.selected, s.genome.gravity) },
                      at: [S.lander.x, S.lander.pose.y, S.lander.z]
                  }
              ]
            : [])
    ];
}
const shipStories = new Map(),
    shipStory = (i, g) => shipStories.get(i) || shipStories.set(i, landerStory(i, g)).get(i);
/** The record of planet `index` as the open zone sees it: in a wild region of the planet (1.96.0) the sites, rare
 * places and minor places are those of the region (z), and the places and settlements of the base are not there. */
const exploreRecord = index => {
    const rec = store.data.explore[String(index)] || { s: [], l: [] },
        z = wildRegion();
    if (!z || index !== S.selected) return rec;
    const q = rec.z?.[z] || {};
    return { ...rec, l: [], r: q.r || [], n: q.n || [], f: q.f || [], k: q.k || [] };
};
/** The open wild region of the planet (1.96.0, src/worlds/globe.js), or null at the base. */
const wildRegion = () => (S.region && S.region !== 'base' ? S.region : null);
/** Where the sites, rare places and minor places of the open zone are written: the record of the planet for the zone
 * of the base, the record of the region (z) for a wild region. */
function zoneStore(index = S.selected) {
    const rec = (store.data.explore[String(index)] ||= { s: [], l: [] }),
        z = wildRegion();
    return z && index === S.selected ? ((rec.z ||= {})[z] ||= {}) : rec;
}
/** Sites of planet i (1.73.0): those of the open surface, or those of the planet, made once and kept. */
const siteCache = new Map();
const sitesOf = i =>
    W?.surface?.index === i && !W.surface.region && W.surface.sites
        ? W.surface.sites
        : siteCache.get(i) || siteCache.set(i, siteList(planetSurface(i))).get(i);
/** Rare places of planet i (1.74.0), placed clear of its sites; made once and kept, like the sites. */
const rareCache = new Map();
const raresOf = i =>
    W?.surface?.index === i && !W.surface.region && W.surface.rares
        ? W.surface.rares
        : rareCache.get(i) ||
          rareCache
              .set(
                  i,
                  (() => {
                      const s = planetSurface(i);
                      return rareList(s, siteList(s));
                  })()
              )
              .get(i);
/** Minor places of planet i (1.78.0): they come after the pad, so the whole zone is prepared once and kept. */
const findCache = new Map();
const findsOf = i =>
    W?.surface?.index === i && !W.surface.region && W.surface.finds
        ? W.surface.finds
        : findCache.get(i) || findCache.set(i, prepareZone(planetSurface(i)).finds).get(i);
/** Distance of a point from the explorer, for the cards of the sites (1.73.0). */
const distanceTo = at => {
    const A = S.avatar;
    if (!at || !A) return '';
    const d = Math.hypot(at[0] - A.x, at[2] - A.z) / METRE;
    return d < 30
        ? ' · qui'
        : ` · a ${d >= 1000 ? (d / 1000).toFixed(1).replace('.', ',') + ' km' : Math.round(d) + ' m'}`;
};
const isRegistered = (e, rec) =>
    (e.type === 'species'
        ? rec.s
        : e.type === 'site'
          ? rec.r || []
          : e.type === 'rare'
            ? rec.n || []
            : e.type === 'find'
              ? rec.f || []
              : rec.l
    ).includes(e.id);
/** Selects entry `i`. With `fly` the explorer reaches it by a quick travel (1.68.0): it stops a few units
 * before it, on free ground, and the camera flies there. */
function selectEntry(i, fly = true) {
    const list = exploreEntries();
    if (!list.length) return;
    S.exploreEntry = ((i % list.length) + list.length) % list.length;
    S.exploreTrait = 0;
    const e = list[S.exploreEntry];
    if (!fly || !e.at) return;
    const env = W.explorerEnv?.();
    if (S.avatar && env) {
        travelTo(S.avatar, e.at[0], e.at[2], env);
        S.exploreGoal = null;
        S.chaseYaw = S.yaw;
    } else S.exploreGoal = [e.at[0], e.at[2]];
}
/** A marker or a species picked on the screen: the explorer walks (or drives) there. */
function selectTarget(t) {
    const list = exploreEntries(),
        k = list.findIndex(e => e.type === t.type && e.index === t.index);
    if (k < 0) return;
    if (!S.avatar) {
        selectEntry(k);
        return;
    }
    selectEntry(k, false);
    const at = list[k].at;
    if (at) {
        S.exploreGoal = [at[0], at[2]];
        S.exploreStop =
            t.type === 'settlement'
                ? 6
                : t.type === 'site'
                  ? 22
                  : t.type === 'rare'
                    ? Math.min(40, list[k].data.r * 0.6)
                    : t.type === 'find'
                      ? list[k].data.r + 2
                      : t.type === 'ship'
                        ? 18
                        : 4;
    }
}
function startExplore() {
    S.explore = true;
    S.exploreGoal = null;
    S.exploreCard = R.w >= 850;
    updateHash();
}
function stopExplore() {
    saveExplorer();
    S.explore = false;
    S.groundFollow = null;
    held.clear();
    stick = null;
    // From a wild region of the planet (1.96.0) the ship takes the explorer back to the base and lands on its pad.
    if (wildRegion()) {
        Object.assign(S, {
            region: 'base',
            lander: null,
            landerPose: null,
            landerView: null,
            avatar: null,
            flight: null,
            exploreFocus: null
        });
        say('La nave riporta l’esploratore alla base.');
    }
    updateHash();
}
function register(e) {
    const key = String(S.selected),
        rec = (store.data.explore[key] ||= { s: [], l: [] }),
        zs = zoneStore(),
        list =
            e.type === 'species'
                ? rec.s
                : e.type === 'site'
                  ? (zs.r ||= [])
                  : e.type === 'rare'
                    ? (zs.n ||= [])
                    : e.type === 'find'
                      ? (zs.f ||= [])
                      : rec.l;
    if (list.includes(e.id)) return;
    list.push(e.id);
    rec.at = new Date().toISOString();
    store.save();
    sounds.play('register');
    say(
        (e.type === 'species'
            ? 'Specie registrata: '
            : e.type === 'site'
              ? 'Sito registrato: '
              : e.type === 'rare'
                ? 'Luogo raro registrato: '
                : e.type === 'find'
                  ? 'Luogo minore registrato: '
                  : 'Luogo registrato: ') + e.data.name
    );
}
function exploreTick() {
    if (S.scene !== 'surface') {
        S.exploreTarget = null;
        S.exploreBlend = 0;
        return;
    }
    // The camera blends between the station view and the exploration view in about a second (time constant 0.38 s).
    const k = S.paused ? 1 : Math.min(1, (S.lastFrameMs || 16) / 380),
        want = S.explore ? 1 : 0,
        b = S.exploreBlend || 0;
    S.exploreBlend = Math.abs(want - b) < 0.003 ? want : b + (want - b) * k;
    if (!S.explore) {
        S.exploreTarget = null;
        if (!S.exploreBlend) {
            S.exploreFocus = null;
            S.exploreGoal = null;
        }
        return;
    }
    const env = exploreReady() ? W.explorerEnv() : null;
    if (!env) return;
    // A new exploration (button or link) puts the explorer beside the stations, facing the current entry.
    if (!S.avatar || S.avatar.planet !== S.selected) startAvatar(env);
    // The place of a module chosen in the library (1.91.0): reached with a quick travel once the zone is ready.
    if (S.pendingPlace && S.pendingPlace.planet === S.selected && !S.avatar.aboard) {
        const P0 = S.pendingPlace,
            list = exploreEntries(),
            k = list.findIndex(e => e.type === P0.type && e.index === P0.index);
        S.pendingPlace = null;
        // A place or a species chosen in the search of the site (1.92.0) has no module title.
        if (k >= 0) {
            selectEntry(k);
            S.exploreCard = R.w >= 850;
            S.pendingSay = P0.title
                ? `Viaggio rapido verso ${list[k].data.name}, il luogo del modulo «${P0.title}».`
                : P0.type === 'species'
                  ? `Viaggio rapido verso ${list[k].data.name}: la scheda ne descrive la forma e il modo di vivere.`
                  : `Viaggio rapido verso ${list[k].data.name}.`;
        }
    }
    // On board the ship (1.75.0) the explorer travels with it; the camera of the flight follows the ship.
    if (S.avatar.aboard) {
        const P = S.landerPose;
        if (P) {
            S.exploreFocus = [P.x, P.z];
            Object.assign(S.avatar, { x: P.x, z: P.z });
        }
        S.exploreTarget = null;
        return;
    }
    const A = S.avatar,
        dt = Math.min(0.1, (S.lastFrameMs || 16) / 1000),
        key = c => held.has(c);
    const fwd = (key('w') || key('arrowup') ? 1 : 0) - (key('s') || key('arrowdown') ? 1 : 0),
        turn = (key('a') || key('arrowleft') ? 1 : 0) - (key('d') || key('arrowright') ? 1 : 0);
    const input = { forward: fwd, turn, run: key('shift'), jump: !!S.jumpAsk, boost: key(' ') || S.jumpHeld != null };
    S.jumpAsk = false;
    // The joystick points where to go on the screen, from the view at the moment it was touched.
    if (stick && stick.push > 0.12) {
        input.heading = stick.view + Math.atan2(-stick.v[0], -stick.v[1]);
        input.push = stick.push;
    }
    if (fwd || turn || input.heading !== undefined) S.exploreGoal = null;
    // While «Che cosa succede» follows a group of animals (1.65.0) the explorer walks up to 10 units from it.
    else if (S.groundFollow && Number.isInteger(S.groundFollow.k)) {
        const c = W.liveCentre(S.groundFollow.k);
        if (c) {
            S.exploreGoal = [c[0], c[2]];
            S.exploreStop = 10;
        }
    }
    if (S.exploreGoal) {
        input.goal = S.exploreGoal;
        input.stop = S.exploreStop;
    }
    const ev = stepExplorer(A, input, dt, env);
    // The biome under the explorer (1.71.0): the first visit of each goes into the diary.
    const here = W.surface?.field?.biomeAt?.(A.x, A.z);
    if (here && here.id !== S.biomeHere) {
        S.biomeHere = here.id;
        visitBiome(A.planet, here);
    }
    // A message about the modules prepared before the explorer stood in the zone (1.91.0) comes after the biome.
    if (S.pendingSay) {
        sayMore(S.pendingSay);
        S.pendingSay = null;
    }
    // A site of the zone within 60 m (1.73.0) is announced once a visit.
    const site = (W.surface?.sites || []).find(x => Math.hypot(x.x - A.x, x.z - A.z) < 38);
    if (site && !(S.sitesMet ||= new Set()).has(A.planet + ':' + (S.region || 'base') + ':' + site.id)) {
        S.sitesMet.add(A.planet + ':' + (S.region || 'base') + ':' + site.id);
        discover(site.id);
        say(`${site.name}, ${SITE_KINDS[site.kind].label}. Lo scanner ne registra la storia nel diario.`);
    }
    // So is a rare place (1.74.0), at the edge of its ground.
    const rare = (W.surface?.rares || []).find(x => Math.hypot(x.x - A.x, x.z - A.z) < Math.min(60, x.r * 0.9));
    if (rare && !(S.sitesMet ||= new Set()).has(A.planet + ':' + (S.region || 'base') + ':' + rare.id)) {
        S.sitesMet.add(A.planet + ':' + (S.region || 'base') + ':' + rare.id);
        discover(rare.id);
        say(
            `Luogo raro: ${rare.name}, ${RARE_KINDS[rare.kind].label}. Lo scanner ne registra la descrizione nel diario.`
        );
    }
    // And a minor place (1.78.0), a few metres from its ground.
    const find = (W.surface?.finds || []).find(x => Math.hypot(x.x - A.x, x.z - A.z) < x.r + 12);
    if (find && !(S.sitesMet ||= new Set()).has(A.planet + ':' + (S.region || 'base') + ':' + find.id)) {
        S.sitesMet.add(A.planet + ':' + (S.region || 'base') + ':' + find.id);
        discover(find.id);
        say(
            `Luogo minore: ${find.name}, ${FIND_KINDS[find.kind].label}. Lo scanner ne registra la descrizione nel diario.`
        );
    }
    // A place of the teaching modules (1.91.0): announced once a visit, with the titles, and chosen in the card so
    // that its button MODULO is at hand, unless the explorer is walking somewhere else.
    const sig = signalHere(S.moduleSignals || [], A.x, A.z);
    if (sig && !(S.signalsMet ||= new Set()).has(A.planet + ':' + sig.id)) {
        S.signalsMet.add(A.planet + ':' + sig.id);
        const titles = sig.modules.map(m => '«' + m.titolo + '»').join(' e '),
            one = sig.modules.length === 1;
        sayMore(
            sig.type === 'base'
                ? `Alla base ${one ? 'si legge il modulo' : 'si leggono i moduli'} ${titles}: ${one ? 'aprilo' : 'aprili'} da MODULI.`
                : `Qui ${one ? 'si legge il modulo' : 'si leggono i moduli'} ${titles}: apri MODULO nella scheda.`
        );
        if (sig.type !== 'base' && !S.exploreGoal) {
            const k = exploreEntries().findIndex(e => e.type === sig.type && e.index === sig.index);
            if (k >= 0) {
                S.exploreEntry = k;
                S.exploreTrait = 0;
            }
        }
    }
    // The weather (1.79.0): each episode is announced once, when it gathers strength, with a number of its physics,
    // and its kind goes into the diary of the planet (e).
    const M = W.weatherNow;
    if (M && M.kind !== 'sereno' && M.strength > 0.3 && S.weatherSaid !== A.planet + ':' + M.episode) {
        S.weatherSaid = A.planet + ':' + M.episode;
        weatherSeen(A.planet, M);
    }
    if (ev.includes('arrivato') && !S.groundFollow) S.exploreGoal = null;
    if (ev.includes('fermo') && S.exploreGoal && !S.groundFollow) {
        S.exploreGoal = null;
        say(
            ev.includes('confine')
                ? 'La meta è oltre il confine della zona di atterraggio.'
                : 'Il passaggio è chiuso: aggira l’ostacolo.'
        );
    }
    // The zone of the landing site is about 4 km × 4 km (1.70.0): at its edge the explorer stops.
    if (ev.includes('confine') && Date.now() - (S.edgeSaid || 0) > 6000) {
        S.edgeSaid = Date.now();
        say(
            wildRegion()
                ? 'Confine della regione: per andare oltre torna alla nave e vola.'
                : `Confine della regione della base, a ${distanceText(W.surface.edge ?? EDGE)} dalla base: torna indietro o usa BASE.`
        );
    }
    // The camera follows the explorer closely and glides after a quick travel; it turns back behind it while
    // it moves, unless the view is being dragged.
    const far = Math.hypot(S.exploreFocus[0] - A.x, S.exploreFocus[1] - A.z) > 6,
        kf = far ? k : Math.min(1, dt / 0.08);
    S.exploreFocus = [
        S.exploreFocus[0] + (A.x - S.exploreFocus[0]) * kf,
        S.exploreFocus[1] + (A.z - S.exploreFocus[1]) * kf
    ];
    if (Math.abs(A.speed) > 0.05 && !pointer?.moved) S.yaw += (S.chaseYaw - S.yaw) * Math.min(1, dt * 1.2);
    S.chaseOrbit = S.yaw - S.chaseYaw;
    if (S.scanInfo) S.scanInfo = { ...S.scanInfo, ...bearing(A, S.scanTarget) };
    if (Date.now() - (A.savedAt || 0) > 8000) saveExplorer();
    const e = exploreEntries()[S.exploreEntry];
    S.exploreTarget = e ? { type: e.type, index: e.index } : null;
}
/** A site, rare place or minor place (1.78.0) reached on foot (1.76.0) counts as discovered, as one detected by the impulse: the
 * compass shows it and the map of the zone offers a quick travel to it. */
function discover(id) {
    const rec = (store.data.explore[String(S.selected)] ||= { s: [], l: [] }),
        zs = zoneStore(),
        k = (zs.k ||= []);
    if (!k.includes(id)) {
        k.push(id);
        rec.at = new Date().toISOString();
        store.save();
    }
}
/** A new explorer on free ground next to the station view, facing the current entry, with the totals of the
 * diary of the planet. */
function startAvatar(env) {
    const f = S.exploreFocus || (R.w < 850 ? [-4, 8] : [2, 2]),
        spot = freeSpot(f[0], f[1], env) || f,
        e = exploreEntries()[S.exploreEntry];
    const h = e?.at ? Math.atan2(-(e.at[2] - spot[1]), e.at[0] - spot[0]) : 0,
        A = (S.avatar = newExplorer(spot[0], spot[1], h, env));
    A.planet = S.selected;
    A.base = { w: 0, d: 0, j: 0, n: 0, ...exploreRecord(S.selected).p };
    A.savedAt = Date.now();
    S.exploreFocus = [...f];
    S.chaseYaw = S.yaw;
    S.exploreGoal = null;
    S.scanTarget = null;
    S.scanInfo = null;
    S.biomeHere = null;
}
/** Totals of the explorer on the planet for the diary: metres walked and driven, best jump, jumps. */
function explorerTotals(A = S.avatar) {
    if (!A) return null;
    const b = A.base;
    // z (1.76.0): the highest climb with the jetpack, in centimetres.
    const p = {
            w: b.w + Math.round(A.walked),
            d: b.d + Math.round(A.driven),
            j: Math.max(b.j, Math.round(A.best * 100)),
            n: b.n + A.jumps
        },
        z = Math.max(b.z || 0, Math.round((A.packBest || 0) * 100));
    return z ? { ...p, z } : p;
}
/** Writes the totals of the explorer into the diary, when they changed. */
/** A kind of weather met on planet `planet` (1.79.0): kept in the diary and announced with a number of its physics. */
function weatherSeen(planet, M) {
    const rec = (store.data.explore[String(planet)] ||= { s: [], l: [] }),
        list = (rec.e ||= []);
    if (!list.includes(M.kind)) {
        list.push(M.kind);
        rec.at = new Date().toISOString();
        store.save();
    }
    const C = M.climate,
        ms = v => v.toFixed(v < 1 ? 2 : 1).replace('.', ',') + ' m/s',
        sight = Math.round(M.sight / 10) * 10;
    const text = {
        nuvoloso: 'il cielo si copre e la luce cala',
        pioggia: `comincia a piovere, le gocce cadono a ${ms(C.rain.v)}`,
        neve: `comincia a nevicare, i fiocchi cadono a ${ms(C.snow.v)}`,
        nebbia: `sale la nebbia, si vede fino a circa ${sight} m`,
        polvere: `tempesta di polvere, il vento soffia a ${ms(M.wind)}`,
        cenere: `cade cenere vulcanica, che scende a ${ms(C.ash.v)}`
    }[M.kind];
    say(`Meteo: ${text}. METEO ne spiega la fisica.`);
}
/** A biome reached for the first time on planet `planet` (1.71.0): kept in the diary and described. */
function visitBiome(planet, b) {
    const rec = (store.data.explore[String(planet)] ||= { s: [], l: [] }),
        list = (rec.b ||= []);
    if (list.includes(b.id)) return;
    list.push(b.id);
    rec.at = new Date().toISOString();
    store.save();
    // Its endemic species, if any (1.72.0), is named: the scanner finds it among the plants and animals there.
    const own = W.surface?.endemics?.find(sp => sp.biome === b.id);
    say(`Nuovo bioma: ${b.name}. ${b.about}${own ? ` Specie endemica: ${own.name}.` : ''}`);
}
function saveExplorer() {
    const A = S.avatar,
        p = explorerTotals(A);
    if (!p) return;
    A.savedAt = Date.now();
    if (p.w + p.d + p.n === 0) return;
    const rec = (store.data.explore[String(A.planet)] ||= { s: [], l: [] }),
        old = rec.p;
    if (old && old.w === p.w && old.d === p.d && old.j === p.j && old.n === p.n && (old.z || 0) === (p.z || 0)) return;
    rec.p = p;
    store.save();
}
/** Distance in metres and direction, relative to the heading of the explorer, of the point q. */
function bearing(A, q) {
    if (!q) return {};
    const dx = q[0] - A.x,
        dz = q[2] - A.z,
        d = Math.hypot(dx, dz),
        [fx, fz] = aheadOf(A.h),
        ahead = (dx * fx + dz * fz) / (d || 1),
        left = (dx * fz - dz * fx) / (d || 1);
    const side = left > 0.38 ? 'a sinistra' : left < -0.38 ? 'a destra' : '',
        front = ahead > 0.38 ? 'davanti' : ahead < -0.38 ? 'dietro' : '';
    return { metres: d / METRE, where: d < 2 ? 'qui' : [front, side].filter(Boolean).join(' ') || 'qui vicino' };
}
/** The scanner (1.68.0): the nearest species, place or settlement within 25 units of the explorer is
 * selected and written in the diary, with its distance and direction. */
function scan() {
    const A = S.avatar;
    if (!A) return;
    const near = W.nearest([A.x, A.y, A.z], 25);
    if (!near) {
        S.scanTarget = null;
        S.scanInfo = { name: null };
        say('Scanner: nulla entro circa 40 metri.');
        return;
    }
    const list = exploreEntries(),
        k = list.findIndex(e => e.type === near.type && e.index === near.index);
    if (k < 0) return;
    const e = list[k],
        pop = W.population?.[near.index],
        ones = pop ? pop.instances.concat(pop.zone || []) : [],
        closest =
            near.type === 'species' && ones.length
                ? ones.reduce(
                      (b, o) => (Math.hypot(o.x - A.x, o.z - A.z) < Math.hypot(b.x - A.x, b.z - A.z) ? o : b),
                      ones[0]
                  )
                : null;
    const at = closest && e.data.kind !== 'animal' ? [closest.x, closest.y, closest.z] : e.at;
    selectEntry(k, false);
    S.scanTarget = at;
    S.scanInfo = { name: e.data.name, type: e.type, ...bearing(A, at) };
    const fresh = !isRegistered(e, exploreRecord(S.selected));
    register(e);
    if (!fresh) say(`Scanner: ${e.data.name}, già nel diario.`);
}
/** The impulse of the scanner (1.74.0): the sites and rare places within SCAN_RANGE (about 1.3 km) and the minor
 * places within FIND_SCAN (500 m, 1.78.0) are detected, written in the diary of the planet (k) and shown by the
 * compass; a ring spreads from the explorer. One every SCAN_COOLDOWN milliseconds. */
function impulse() {
    const A = S.avatar,
        s = W.surface;
    if (!A || !s) return;
    const now = Date.now();
    if (now - (S.pulseAt || 0) < SCAN_COOLDOWN) {
        say('Impulso in ricarica.');
        return;
    }
    S.pulseAt = now;
    S.scanPulse = { x: A.x, y: A.y, z: A.z, t: now };
    const wide = detect(
            [
                ...(s.sites || []).map(o => ({ ...o, type: 'site' })),
                ...(s.rares || []).map(o => ({ ...o, type: 'rare' }))
            ],
            A.x,
            A.z
        ),
        small = detect(
            (s.finds || []).map(o => ({ ...o, type: 'find' })),
            A.x,
            A.z,
            FIND_SCAN
        ),
        found = [...wide, ...small];
    const rec = (store.data.explore[String(S.selected)] ||= { s: [], l: [] }),
        zs = zoneStore(),
        k = (zs.k ||= []),
        away = o => Math.hypot(o.x - A.x, o.z - A.z),
        fresh = found.filter(o => !k.includes(o.id)).sort((a, b) => away(a) - away(b));
    if (fresh.length) {
        k.push(...fresh.map(o => o.id));
        rec.at = new Date().toISOString();
        store.save();
    }
    if (!found.length) {
        say('Impulso: nessun sito e nessun luogo raro entro 1,3 km, nessun luogo minore entro 500 m.');
        return;
    }
    const n = wide.filter(o => o.type === 'site').length,
        m = wide.length - n,
        f = small.length,
        axes = axesOf(s),
        first = fresh[0];
    const words = [
        n || m
            ? [n ? (n === 1 ? '1 sito' : n + ' siti') : '', m ? (m === 1 ? '1 luogo raro' : m + ' luoghi rari') : '']
                  .filter(Boolean)
                  .join(' e ') + ' entro 1,3 km'
            : '',
        f ? (f === 1 ? '1 luogo minore' : f + ' luoghi minori') + ' entro 500 m' : ''
    ]
        .filter(Boolean)
        .join(', ');
    say(
        `Impulso: ${words}${fresh.length ? `; ${fresh.length === 1 ? 'uno nuovo' : fresh.length + ' nuovi'}` : ''}; la bussola li indica.${first ? ` Il più vicino dei nuovi: ${first.name}, a ${distanceText(away(first))} verso ${pointOf(bearingOf(axes, first.x - A.x, first.z - A.z))}.` : ''}`
    );
}
/** The compass of the explorer (1.74.0): a strip with the points of the compass within half of COMPASS_FIELD on
 * either side of the view, the base, the entry chosen and the sites, rare places and minor places detected or registered; above
 * it (below on phones) the heading and the distance and direction of the entry chosen. */
function compassHUD(mobile, card) {
    const A = S.avatar,
        e = W.eye,
        t = W.target,
        s = W.surface;
    if (!A || !e || !t || !s?.genome) return;
    const fx = t[0] - e[0],
        fz = t[2] - e[2],
        fl = Math.hypot(fx, fz);
    if (fl < 1e-6) return;
    const f = [fx / fl, fz / fl],
        axes =
            S.compassAxes?.key === s.key ? S.compassAxes.axes : (S.compassAxes = { key: s.key, axes: axesOf(s) }).axes;
    const rec = exploreRecord(S.selected),
        known = new Set([...(rec.k || []), ...(rec.r || []), ...(rec.n || []), ...(rec.f || [])]),
        b = baseOf(),
        chosen = exploreEntries()[S.exploreEntry];
    const points = [{ x: b[0], z: b[1], kind: 'base' }],
        L = S.lander;
    if (L?.planet === S.selected) points.push({ x: L.x, z: L.z, kind: 'ship', on: chosen?.type === 'ship' });
    (s.sites || []).forEach((o, k) => {
        const on = chosen?.type === 'site' && chosen.index === k;
        if (on || known.has(o.id)) points.push({ x: o.x, z: o.z, kind: 'site', state: o.state, on });
    });
    (s.rares || []).forEach((o, k) => {
        const on = chosen?.type === 'rare' && chosen.index === k;
        if (on || known.has(o.id)) points.push({ x: o.x, z: o.z, kind: 'rare', on });
    });
    // Minor places (1.78.0): the known ones within SCAN_RANGE, so the strip stays readable.
    (s.finds || []).forEach((o, k) => {
        const on = chosen?.type === 'find' && chosen.index === k;
        if (on || (known.has(o.id) && Math.hypot(o.x - A.x, o.z - A.z) < SCAN_RANGE))
            points.push({ x: o.x, z: o.z, kind: 'find', on });
    });
    if (chosen?.at && !['site', 'rare', 'find', 'ship'].includes(chosen.type))
        points.push({ x: chosen.at[0], z: chosen.at[2], kind: 'target', on: true });
    // The places of the teaching modules (1.91.0), always, as a small column above the strip.
    for (const g of S.moduleSignals || [])
        if (g.type !== 'base') points.push({ x: g.x, z: g.z, kind: 'module', done: g.done });
    let x0 = 480,
        x1 = Math.min(R.w - 372, 1000),
        y = R.h - 86;
    // Below the instruments of the dashboard (1.93.0); on short phones it stops before the column of the jump.
    if (mobile) {
        x0 = 18;
        x1 = !card && R.h < 700 ? R.w - 152 : R.w - 18;
        y = card ? 200 : R.h < 700 ? 318 : 356;
    } else if (x1 - x0 < 260) {
        x0 = 35;
        x1 = 35 + Math.min(420, R.w - 35 - 353 - 24);
        y = R.h - 126 - PLANCIA_H - 46;
    }
    const wd = x1 - x0,
        mid = x0 + wd / 2,
        hgt = 36,
        toX = side => mid + (side / (COMPASS_FIELD / 2)) * (wd / 2 - 12),
        heading = bearingOf(axes, f[0], f[1]);
    R.roundRect(x0, y, wd, hgt, 10, color(T.bg, 0.86), color(T.line, 1));
    for (let a = Math.ceil((heading - COMPASS_FIELD / 2) / 15) * 15; a <= heading + COMPASS_FIELD / 2; a += 15) {
        const x = toX(a - heading);
        if (a % 45) R.line([x, y + hgt - 7], [x, y + hgt - 3], C.dim, 1);
    }
    const marks = compassMarks(axes, f, A.x, A.z, points);
    for (const m of marks)
        if (m.name)
            U.text(
                m.name,
                toX(m.side),
                y + 4,
                m.cardinal ? 'mini' : 'micro',
                m.name === 'N' ? C.lime : m.cardinal ? C.pale : C.muted,
                { align: 'center' }
            );
    for (const m of marks) {
        if (m.name || (!m.inside && !m.on && m.kind !== 'base' && m.kind !== 'ship')) continue;
        const x = toX(m.side),
            cy = y + 26,
            c =
                m.kind === 'module'
                    ? m.done
                        ? MODULE_DONE
                        : MODULE_TINT
                    : m.kind === 'base'
                      ? C.cyan
                      : m.kind === 'ship'
                        ? C.amber
                        : m.kind === 'site'
                          ? SITE_TINTS[m.state]
                          : m.kind === 'rare'
                            ? RARE_TINT
                            : m.kind === 'find'
                              ? FIND_TINT
                              : C.pale,
            z = m.on ? 1.4 : 1;
        if (!m.inside) {
            U.text(m.side < 0 ? '◂' : '▸', x, cy - 8, 'micro', c, { align: 'center' });
            continue;
        }
        if (m.kind === 'base') R.roundRect(x - 4, cy - 4, 8, 8, 1, c);
        else if (m.kind === 'ship')
            R.poly(
                [
                    [x, cy - 6],
                    [x + 5, cy + 4],
                    [x - 5, cy + 4]
                ],
                C.amber
            );
        else if (m.kind === 'module') {
            R.rect(x - 1.5, cy - 14, 3, 11, c);
            R.roundRect(x - 3.5, cy - 18, 7, 7, 3.5, c);
        } else if (m.kind === 'rare')
            R.poly(
                [
                    [x, cy - 5 * z],
                    [x + 5 * z, cy],
                    [x, cy + 5 * z],
                    [x - 5 * z, cy]
                ],
                c
            );
        else if (m.kind === 'site') R.roundRect(x - 4 * z, cy - 4 * z, 8 * z, 8 * z, 4 * z, c);
        else if (m.kind === 'find')
            R.poly(
                [
                    [x - 4 * z, cy - 3 * z],
                    [x + 4 * z, cy - 3 * z],
                    [x, cy + 4 * z]
                ],
                c
            );
        else R.roundRect(x - 4.5, cy - 4.5, 9, 9, 4.5, color('#000000', 0), c, 0);
        if (m.on) R.roundRect(x - 7 * z, cy - 7 * z, 14 * z, 14 * z, 7 * z, color('#000000', 0), C.pale, 0);
    }
    R.poly(
        [
            [mid - 5, y],
            [mid + 5, y],
            [mid, y + 6]
        ],
        C.lime
    );
    // The heading and the entry chosen, with its distance and direction.
    const at = chosen?.at,
        d = at ? Math.hypot(at[0] - A.x, at[2] - A.z) : 0;
    const line =
        `${Math.round(heading) % 360}° ${pointOf(heading)}` +
        (at && d > 4
            ? ` · ${chosen.data.name} a ${distanceText(d)} verso ${pointOf(bearingOf(axes, at[0] - A.x, at[2] - A.z))}`
            : '');
    const tw = Math.min(wd, R.textWidth(line, 'micro') + 24),
        ly = mobile ? y + hgt + 4 : y - 26;
    if (mobile && !card && R.h < 700) return;
    R.roundRect(mid - tw / 2, ly, tw, 22, 11, color(T.bg, 0.86), color(T.line, 1));
    wrapClipText(line, mid - tw / 2 + 12, ly + 4, tw - 24, 'micro', C.pale, 1);
}
/** Boards or leaves the rover. */
function roverToggle() {
    const A = S.avatar,
        env = W.explorerEnv?.();
    if (!A || !env) return;
    const was = A.mode;
    if (toggleRover(A, env)) {
        S.exploreGoal = null;
        say(was === 'rover' ? 'A piedi.' : 'Alla guida del rover.');
    } else
        say(
            was === 'rover' ? 'Non c’è spazio per scendere qui.' : 'Il rover è lontano: avvicinati a meno di 9,5 metri.'
        );
}
/** «Che cosa succede» on the ground (1.65.0): a group of animals of species `k`, or the sun when `k` is null. */
function followGround(k) {
    S.groundFollow = { k };
    S.followPage = 'numeri';
    S.followTab = null;
}
function stopGround() {
    S.groundFollow = null;
}
function worldPanel(m, mobile) {
    const pw = pilotWorld(m.id),
        entry = worldEntry(m.id),
        st = S.worldState;
    if (!pw || !entry || !st) return;
    const w = R.w,
        tint = sectorColors[m.sector],
        controls = modelDescriptor(m.id).controls.map(c => ({
            ...c,
            id: 'world-param-' + c.key,
            get: () => worldSession.params[m.id][c.key],
            set: v => {
                worldSession.params[m.id] = { ...worldSession.params[m.id], [c.key]: v };
            }
        }));
    if (pw.x)
        controls.push({
            ...pw.x,
            key: 'x',
            id: 'world-x',
            get: () => worldSession.x[m.id],
            set: v => {
                worldSession.x[m.id] = v;
            }
        });
    // On phones the controls share one row and only the first line of numbers is shown.
    const px = mobile ? 18 : 35,
        pw2 = mobile ? w - 36 : Math.min(420, w - 430),
        py = mobile ? 196 : 250,
        lines = pw.lines(st),
        rowsAvail = mobile ? 2 : 6;
    const textRows = (mobile ? lines.slice(0, 1) : lines)
            .flatMap(t => fittedRows(R, [t], pw2 - 36, 'micro').filter(Boolean))
            .slice(0, rowsAvail),
        ph = 66 + textRows.length * 18 + (mobile ? 44 : controls.length * 40) + 8;
    U.panel(px, py, pw2, ph, tint, 0.9);
    U.tag('Fenomeno del pianeta · prototipo', px + 18, py + 16, tint);
    U.text(entry.phenomenon, px + 18, py + 36, 'sub', C.pale);
    textRows.forEach((t, i) => U.text(t, px + 18, py + 66 + i * 18, 'micro', i < 2 ? C.pale : C.muted));
    controls.forEach((c, i) => {
        const half = (pw2 - 36) / 2,
            cx = mobile ? px + 18 + i * (half + 0) : px + 18,
            cw = mobile ? half - 6 : pw2 - 36,
            y = py + 66 + textRows.length * 18 + 4 + (mobile ? 0 : i * 40),
            v = c.get(),
            step = c.step,
            unitLabel = c.unit && c.unit !== '1' ? ' ' + c.unit : '';
        if (!mobile) U.text(c.label, cx, y + 10, 'micro', C.muted);
        U.text(
            (mobile ? (pw.short?.[c.key] || c.label) + ' = ' : '') + fmtNum(v, 3) + (mobile ? '' : unitLabel),
            cx + cw - 94,
            y + 9,
            mobile ? 'micro' : 'mini',
            C.pale,
            { align: 'right' }
        );
        for (const [j, dir] of [
            [0, -1],
            [1, 1]
        ]) {
            U.button(
                c.id + '-' + (dir < 0 ? 'down' : 'up'),
                dir < 0 ? '−' : '+',
                cx + cw - 82 + j * 44,
                y,
                38,
                32,
                () => c.set(clamp(Number((v + dir * step).toPrecision(12)), c.min, c.max)),
                { disabled: dir < 0 ? v <= c.min : v >= c.max }
            );
            U.buttons.at(-1).label = (dir < 0 ? 'Diminuisci ' : 'Aumenta ') + c.label;
        }
    });
    for (const l of W.worldLabels || []) {
        const [x, y, depth] = l.screen;
        if (depth <= 0 || x < 40 || x > w - 40 || y < 240 || y > R.h - 100) continue;
        const t = `${fmtNum(l.T - 273.15, 3)} °C · blu ${Math.round(l.f * 100)}%`,
            tw = R.textWidth(t, 'micro') + 14;
        R.roundRect(x - tw / 2, y - 10, tw, 20, 6, color(T.bg, 0.88));
        U.text(t, x, y - 6, 'micro', C.pale, { align: 'center' });
    }
}
// Desktop surfaces can have pale skies: a soft corner shade keeps the title readable.
function titleShade(x1 = 760, y0 = 82, y1 = 262) {
    if (R.w >= 850) R.shadeRect(0, y0, x1, y1 - y0, color(T.bg, 0.64), (u, v) => (1 - v ** 3) * (1 - u ** 3), 10);
}
/** Dark band fading downwards behind the screen title on phones, where it overlaps the 3D scene. */
function titleFade(y0 = 90, y1 = 290) {
    if (R.w >= 850) return;
    const n = 40,
        at = i => Math.round(y0 + ((y1 - y0) * i) / n);
    /* bands that touch without overlapping (1.104.3): the overlaps drew lines across the view */ for (
        let i = 0;
        i < n;
        i++
    )
        R.rect(0, at(i), R.w, at(i + 1) - at(i), color(T.bg, 0.88 * (1 - (i / n) ** 2)));
}
/** Small diamond on each station of the open system while it is still small on screen, in the colour of
 * its construction style, with a slow pulse while it produces; ships are lights in the scene and get a ring
 * only when hovered. The hovered station or ship shows its name. */
function craftMarkers() {
    for (const p of W.projections) {
        if (
            p.type !== 'craft' ||
            p.depth <= 0 ||
            !Number.isFinite(p.x) ||
            p.apparent > 10 ||
            p.y < 235 ||
            p.y > R.h - 115
        )
            continue;
        const [tint] = CRAFT_STYLE[p.entry.style],
            hot = S.hoveredTarget?.type === 'craft' && S.hoveredTarget.index === p.index,
            r = hot ? 7 : 5;
        if (p.entry.kind === 'minaccia') {
            // A natural threat (1.48.0): a pulsing warning triangle.
            const k = 0.7 + 0.3 * Math.sin(S.time * 6),
                e = r + 3,
                tri = [
                    [p.x, p.y - e],
                    [p.x + e, p.y + e * 0.8],
                    [p.x - e, p.y + e * 0.8]
                ];
            R.poly([[p.x, p.y], ...tri, tri[0]], color(CRAFT_STYLE.minaccia[2], 0.35 + 0.4 * k));
            R.polyline([...tri, tri[0]], tint, 1.6);
        } else if (p.entry.kind === 'servizio') {
            // Service craft (1.57.0) are many: a faint wake while they move, a ring only on the hovered one.
            if (p.tail && Math.hypot(p.tail[0] - p.x, p.tail[1] - p.y) > 2)
                R.line(p.tail, [p.x, p.y], color(CRAFT_STYLE[p.entry.style][2], 0.3), 1.2);
            if (hot) R.roundRect(p.x - 8, p.y - 8, 16, 16, 8, color('#000000', 0), tint);
        } else if (p.entry.kind === 'nave') {
            // A moving ship leaves a short wake towards where it was a moment ago.
            if (p.tail && Math.hypot(p.tail[0] - p.x, p.tail[1] - p.y) > 2)
                R.line(p.tail, [p.x, p.y], color(CRAFT_STYLE[p.entry.style][2], 0.5), 2);
            R.roundRect(p.x - 2.5, p.y - 2.5, 5, 5, 2.5, tint);
            if (hot) R.roundRect(p.x - 9, p.y - 9, 18, 18, 9, color('#000000', 0), tint);
        } else {
            const q = [
                [p.x, p.y - r],
                [p.x + r, p.y],
                [p.x, p.y + r],
                [p.x - r, p.y]
            ];
            if (p.active && !S.paused) {
                const k = (S.time * 0.6 + p.index * 0.17) % 1,
                    e = r + 3 + k * 9,
                    ring = [
                        [p.x, p.y - e],
                        [p.x + e, p.y],
                        [p.x, p.y + e],
                        [p.x - e, p.y]
                    ];
                R.polyline([...ring, ring[0]], color(CRAFT_STYLE[p.entry.style][2], 0.55 * (1 - k)), 1.2);
            }
            R.poly([[p.x, p.y], ...q, q[0]], tint);
            R.polyline([...q, q[0]], color(T.bg, 0.9), 1.2);
        }
        if (hot && R.w >= 850) {
            const tw = R.textWidth(p.entry.name, 'micro') + 16;
            R.roundRect(p.x + 12, p.y - 10, tw, 20, 6, color(T.bg, 0.9));
            U.text(p.entry.name, p.x + 20, p.y - 7, 'micro', C.pale);
        }
    }
}
/** Number badge on each unit planet, matching the list; ring and name on the selected or hovered one. */
function planetBadges(system) {
    const hovered = /^system-planet-(\d+)$/.exec(U.hover || '')?.[1],
        tint = sectorColors[system.sector],
        placed = [];
    for (const p of W.projections) {
        if (p.type !== 'planet') continue;
        const order = system.planets.indexOf(p.index),
            on = p.index === S.selected,
            hot =
                String(p.index) === hovered ||
                (S.hoveredTarget?.type === 'planet' && S.hoveredTarget.index === p.index);
        if (order < 0 || !Number.isFinite(p.x) || p.depth <= 0) continue;
        // First free corner around the planet, so badges of neighbouring planets do not overlap.
        const r = Math.max(10, p.r * 0.9),
            corners = [
                [r * 0.72, -r * 0.72 - 22],
                [-r * 0.72 - 22, -r * 0.72 - 22],
                [r * 0.72, r * 0.72],
                [-r * 0.72 - 22, r * 0.72]
            ];
        const [bx, by] = corners
            .map(([dx, dy]) => [p.x + dx, p.y + dy])
            .find(([x, y]) => !placed.some(q => Math.abs(q[0] - x) < 26 && Math.abs(q[1] - y) < 26)) || [
            p.x + corners[0][0],
            p.y + corners[0][1]
        ];
        placed.push([bx, by]);
        if (on || hot)
            R.roundRect(
                p.x - r - 6,
                p.y - r - 6,
                2 * r + 12,
                2 * r + 12,
                r + 6,
                color('#000000', 0),
                on ? tint : color(T.line, 1)
            );
        R.roundRect(bx, by, 22, 22, 11, on ? tint : color(T.raised, 0.95), on ? null : tint);
        U.text(String(order + 1), bx + 11, by + 4, 'micro', on ? color(T.ink) : C.pale, { align: 'center' });
        // One green mark under the number for each expedition completed on the planet.
        expeditionsOf(p.index)
            .filter(x => x.done)
            .forEach((x, k) => R.roundRect(bx + 2 + k * 7, by + 25, 5, 5, 2.5, C.lime));
        if ((on || hot) && R.w >= 850) {
            const name = data.modules[p.index].title,
                tw = R.textWidth(name, 'micro') + 16;
            R.roundRect(bx + 28, by + 1, tw, 20, 6, color(T.bg, 0.9));
            U.text(name, bx + 36, by + 4, 'micro', on ? C.pale : C.muted);
        }
    }
}
/** «Che cosa succede» (1.58.0): the live numbers of the followed object and the concept of a unit worked out on
 * them (src/craft/succede.js), right of the object on wide screens and under it on phones. */
function followView(F) {
    const sub = { ...F.subject };
    if (sub.kind === 'planet' && sub.unit) {
        const index = sub.unit.index,
            m = data.modules[index],
            reveal = cardReveal(index);
        sub.unit = m ? { id: m.id, title: m.title, index } : null;
        // The rows measured by the instruments of the ship stay hidden until they are on board, as on the physical card.
        if (reveal) {
            sub.hidden = {};
            for (const label of ['Luce', 'Temperatura', 'Pressione', 'Effetto serra'])
                if (!reveal(label))
                    sub.hidden[label] = 'da misurare con ' + (instrumentForRow(label)?.the || 'uno strumento di bordo');
        }
    }
    return { sub, v: whatHappens(sub) };
}
/** The panel as text, for the accessible layer. */
function followText() {
    const { v } = followView(W.followed);
    return (
        `Che cosa succede: ${v.tag.toLowerCase()}, ${v.title}. ` +
        (v.pages || [v])
            .map(
                p =>
                    (p.label ? caseLabel(p.label) + '. ' : '') +
                    p.rows.map(([l, x]) => l + ': ' + x).join('; ') +
                    `. Il concetto, ${p.concept.title}: ${p.concept.text}`
            )
            .join(' ')
    );
}
function followPanel(F, areaTint, close = stopFollow, closeLabel = null) {
    const w = R.w,
        h = R.h,
        mobile = w < 850,
        { sub, v } = followView(F),
        hex = v.style && CRAFT_STYLE[v.style] ? CRAFT_STYLE[v.style][2] : sub.kind === 'star' ? '#ffae5c' : null,
        tint = hex ? color(hex) : areaTint;
    const { x, y, w: pw, h: ph } = followFrame(w, h).panel,
        short = mobile && h < 700,
        compact = mobile || ph < 520;
    U.panel(x, y, pw, ph, tint, 0.92);
    U.tag(v.tag, x + 18, y + 19, tint);
    U.button('follow-close', 'CHIUDI', x + pw - 16 - 78, y + 11, 78, 28, close, { small: true });
    U.buttons.at(-1).label =
        closeLabel ||
        (close === stopFollow
            ? 'Smetti di seguire e torna alla vista del sistema'
            : 'Chiudi il pannello e torna all’esplorazione');
    let yy = y + 46;
    // Phones and low windows show the numbers and the concept one at a time.
    const page = compact ? S.followPage || 'numeri' : 'tutto';
    if (compact) {
        U.button(
            'follow-page',
            page === 'numeri' ? 'CONCETTO' : 'NUMERI',
            x + pw - 16 - 100,
            y + 42,
            100,
            28,
            () => {
                S.followPage = page === 'numeri' ? 'concetto' : 'numeri';
            },
            { small: true }
        );
        U.buttons.at(-1).label = page === 'numeri' ? 'Mostra il concetto' : 'Mostra i numeri';
        wrapClipText(v.title, x + 18, yy, pw - 36 - 110, 'mini', C.pale, 1);
        yy += 28;
    } else {
        const n = R.multilineCount(v.title, pw - 36, 'sub', 2);
        wrapClipText(v.title, x + 18, yy, pw - 36, 'sub', C.pale, 2);
        yy += n * 25 + 2;
    }
    if (v.subtitle && !short && !(compact && v.pages)) {
        wrapClipText(v.subtitle, x + 18, yy, pw - 36, 'micro', hex ? color(hex) : C.lime, 1);
        yy += 20;
    }
    // Planets with an atmosphere (1.59.0) have three pages: orbit, atmosphere and sky.
    const tab = v.pages ? v.pages.find(p => p.key === S.followTab) || v.pages[0] : v;
    if (v.pages) {
        const n = v.pages.length,
            tw = (pw - 36 - (n - 1) * 6) / n;
        v.pages.forEach((p, k) => {
            U.button(
                'follow-tab-' + p.key,
                p.label,
                x + 18 + k * (tw + 6),
                yy,
                tw,
                26,
                () => {
                    S.followTab = p.key;
                },
                { small: true, active: p === tab }
            );
            U.buttons.at(-1).label = 'Mostra ' + caseLabel(p.label).toLowerCase();
        });
        yy += 34;
    }
    if (page !== 'concetto') {
        // Live numbers: label on the left, value on the right on up to two lines, as many as the panel holds.
        const vx = x + (mobile ? Math.round(Math.min(150, pw * 0.44)) : 140),
            vw = x + pw - 18 - vx;
        for (const [label, value] of tab.rows) {
            const n = Math.max(
                R.multilineCount(value, vw, 'micro', 2),
                R.multilineCount(label, vx - x - 24, 'micro', 2)
            );
            if (yy + n * 15 > y + ph - 60) break;
            U.wrap(label, x + 18, yy, vx - x - 24, C.muted, 15, 2, 'micro');
            U.wrap(value, vx, yy, vw, C.pale, 15, 2, 'micro');
            yy += n * 15 + 5;
        }
    }
    if (page !== 'numeri') {
        // The concept, with the formula worked out on the numbers above.
        if (page === 'tutto') {
            yy += 4;
            R.rect(x + 18, yy, pw - 36, 1, color(hex || '#9fd8c6', 0.35));
            yy += 10;
        }
        // Short phones keep the unit title for the button and give its line to the text.
        U.tag('IL CONCETTO', x + 18, yy, tint);
        yy += 18;
        if (!short) {
            const n = mobile ? 1 : R.multilineCount(tab.concept.title, pw - 36, 'micro', 2);
            U.wrap(tab.concept.title, x + 18, yy, pw - 36, C.pale, 15, n, 'micro');
            yy += n * 15 + 4;
        }
        const lh = short ? 14 : 15,
            room = Math.floor((y + ph - 60 - yy) / lh);
        if (room > 0) U.wrap(tab.concept.text, x + 18, yy, pw - 36, C.muted, lh, room, 'micro');
    }
    // The unit of the concept, then the exercises of a station, the catalogue or the planet of a unit.
    const bw = (pw - 38) / 2,
        unit = moduleById(tab.concept.unit),
        chapter = !!unit && !!book?.has(unit.id);
    U.button('follow-unit', 'APRI L’UNITÀ', x + 16, y + ph - 52, bw, 38, () => openCourse(unit.id), {
        active: true,
        small: mobile,
        disabled: !unit
    });
    U.buttons.at(-1).label = 'Apri l’unità «' + tab.concept.title + '»';
    const e = v.catalog ? CRAFT_BY_ID.get(v.catalog) : null;
    if (v.drill && e) {
        U.button(
            'follow-drill',
            'ESERCIZI',
            x + 22 + bw,
            y + ph - 52,
            bw,
            38,
            () => {
                openCraft(e.id);
                S.craftModel = e.id;
                openStationDrill(e);
            },
            { small: mobile }
        );
        U.buttons.at(-1).label = 'Esercizi sulla ricetta di ' + e.name;
    } else if (e) {
        U.button('follow-catalog', 'CATALOGO', x + 22 + bw, y + ph - 52, bw, 38, () => openCraft(e.id), {
            small: mobile
        });
        U.buttons.at(-1).label = 'Apri ' + e.name + ' nel catalogo 3D';
    } else if (sub.kind === 'planet' && sub.unit) {
        U.button('follow-planet', 'PIANETA 3D', x + 22 + bw, y + ph - 52, bw, 38, () => enterPlanet(sub.unit.index), {
            small: mobile
        });
        U.buttons.at(-1).label = 'Apri il pianeta dell’unità «' + sub.unit.title + '»';
    }
}
function systemPanel(system) {
    const mobile = R.w < 850;
    return mobile ? null : { x: 32, y: 300, w: 268, h: 64 + system.planets.length * 44 };
}
function systemUI() {
    const w = R.w,
        h = R.h,
        mobile = w < 850,
        system = W.systems[S.system],
        m = selected(),
        observed = S.observedBody === null ? null : system.bodies[S.observedBody],
        place = unitPlace(S.selected),
        tint = sectorColors[system.sector];
    // The cruiser (1.100.0) takes the whole view: its marks and its panel, nothing else.
    if (S.cruise) {
        cruiseUI(mobile, system, tint);
        return;
    }
    if (W.cameraProgress === 1) {
        planetBadges(system);
        craftMarkers();
    }
    if (!(mobile && h < 700 && S.follow)) titleFade();
    // Short phones drop the subtitle and the description, and the unit panel stays above the bottom buttons.
    const short = mobile && h < 700;
    if (!(short && S.follow))
        title(
            levelTrail(m, [], false),
            system.name,
            short || (mobile && S.follow)
                ? ''
                : mobile
                  ? system.planets.length + (w < 360 ? ' unità.' : ' unità · orbite alle distanze fisiche.')
                  : system.planets.length +
                    ' unità di ' +
                    system.discipline.toLowerCase() +
                    ', numerate in ordine di studio. Le orbite seguono la distanza fisica dalla stella; gli altri pianeti sono di contorno.'
        );
    // «Che cosa succede» (1.58.0) takes the place of the unit card while the camera follows an object.
    const F = S.follow ? W.followed : null;
    if (S.follow && !F) {
        stopFollow();
        say('L’oggetto seguito ha lasciato la scena.');
    }
    if (F) followPanel(F, tint);
    else {
        const px = mobile ? 18 : w - 337,
            pw = mobile ? w - 36 : 304,
            ph = mobile ? (short ? 176 : 222) : 365,
            py = mobile ? h - ph - 100 : 245;
        U.panel(px, py, pw, ph, tint, 0.8);
        U.tag(
            observed ? 'PIANETA DI CONTORNO' : 'UNITÀ ' + place.position + ' DI ' + place.count,
            px + 18,
            py + 19,
            tint
        );
        wrapClipText(observed ? observed.profile.name : m.title, px + 18, py + 50, pw - 36, 'sub', C.pale, 2);
        wrapClipText(
            observed ? 'NESSUNA UNITÀ' : planetProfile(S.selected).name + ' · ' + coverage(m),
            px + 18,
            py + 100,
            pw - 36,
            'micro',
            C.lime,
            1
        );
        if (!mobile)
            wrapClipText(
                observed ? 'Un pianeta del sistema senza unità di studio.' : m.description,
                px + 18,
                py + 130,
                pw - 36,
                'body',
                C.muted,
                5
            );
        else if (!short)
            wrapClipText(
                observed ? 'Pianeta senza unità di studio.' : m.description,
                px + 18,
                py + 124,
                pw - 36,
                'mini',
                C.muted,
                2
            );
        const bw = (pw - 38) / 2;
        U.button('orbit-unit', 'PIANETA 3D', px + 16, py + ph - 56, bw, 40, () => enterPlanet(), {
            disabled: !!observed || W.cameraProgress < 1
        });
        U.button('system-open-unit', 'APRI L’UNITÀ', px + 22 + bw, py + ph - 56, bw, 40, () => openCourse(m.id), {
            active: !observed,
            disabled: !!observed
        });
        // The planet of the unit can be followed too (1.58.0).
        const body = system.bodies.find(b => b.index === S.selected);
        if (body && !observed) {
            U.button(
                'system-follow-planet',
                'SEGUI',
                px + pw - 16 - 70,
                py + 12,
                70,
                28,
                () => startFollow({ kind: 'planet', slot: body.slot }),
                { small: true, disabled: W.cameraProgress < 1 }
            );
            U.buttons.at(-1).label = 'Segui il pianeta da vicino, con i numeri della sua orbita';
        }
    }
    const list = systemPanel(system);
    // The research outpost of the area: built with its first completed expedition (src/navigation/outposts.js).
    const built = outpostOf(S.system).built,
        outpost = (x, y, bw3, label) => {
            U.button('system-outpost', label, x, y, bw3, mobile ? 32 : 38, () => route('outpost'), {
                active: built,
                small: mobile
            });
            U.buttons.at(-1).label = built
                ? 'Entra nell’avamposto di ricerca dell’area'
                : 'Apri il cantiere dell’avamposto: si costruisce con la prima spedizione completata nell’area';
        };
    if (list) {
        U.panel(list.x, list.y, list.w, list.h, tint, 0.48);
        U.tag('UNITÀ DELL’AREA', list.x + 18, list.y + 19, tint);
        system.planets.forEach((index, i) => {
            const unit = data.modules[index];
            U.button(
                'system-planet-' + index,
                i + 1 + '. ' + unit.title,
                list.x + 17,
                list.y + 46 + i * 44,
                list.w - 34,
                36,
                () => {
                    selectIndex(index);
                    S.observedBody = null;
                },
                { active: S.selected === index, disabled: W.cameraProgress < 1 }
            );
        });
        outpost(list.x, list.y + list.h + 12, list.w, built ? 'AVAMPOSTO DI RICERCA' : 'CANTIERE DELL’AVAMPOSTO');
        // The 3D catalogue of the stations and ships of the area (1.51.0).
        U.button('system-craft', 'CATALOGO DEI MODELLI', list.x, list.y + list.h + 58, list.w, 38, () => openCraft());
        U.buttons.at(-1).label = 'Apri il catalogo 3D delle stazioni e delle navi del sistema';
    } else if (!S.follow) {
        outpost(w - 18 - 104, 239, 104, built ? 'AVAMPOSTO' : 'CANTIERE');
        const n = system.planets.length,
            bw2 = (w - 36 - 112 - (n - 1) * 4) / n;
        system.planets.forEach((index, i) =>
            U.button(
                'system-planet-' + index,
                String(i + 1),
                18 + i * (bw2 + 4),
                239,
                bw2,
                32,
                () => {
                    selectIndex(index);
                    touchTarget = { type: 'planet', index };
                },
                { active: S.selected === index, small: true, disabled: W.cameraProgress < 1 }
            )
        );
    }
    U.button(
        'back-galaxy',
        mobile && w < 360 ? 'MAPPA' : 'TORNA ALLA MAPPA',
        mobile ? 18 : 35,
        h - 88,
        mobile ? Math.min(180, w - 154 - 26) : 220,
        39,
        () => route('galaxy')
    );
    // The cruiser of the explorer (1.100.0): on wide screens beside the way back to the map, on phones on the unit panel.
    if (!mobile)
        U.button('cruise', `FLY ${CRUISER_NAME}`, 263, h - 88, 220, 39, startCruise, {
            disabled: W.cameraProgress < 1 || !!S.follow
        });
    else if (!S.follow)
        U.button(
            'cruise',
            'CRUISER',
            w - 18 - 16 - 70 - 8 - 112,
            h - (short ? 176 : 222) - 100 + 12,
            112,
            28,
            startCruise,
            { small: true, disabled: W.cameraProgress < 1 }
        );
    U.buttons.at(-1).label = `Pilota l’incrociatore ${CRUISER_NAME} nel sistema`;
    // The zoom keeps clear of FLY VIATOR on screens about 1000 pixels wide (1.104.3).
    const zx = Math.max(w / 2 - 66, 263 + 220 + 12);
    U.button('system-zoom-in', '+', mobile ? w - 154 : zx, h - 77, 34, 30, () => changeZoom(0.86));
    U.button('system-zoom-out', '−', mobile ? w - 112 : zx + 40, h - 77, 34, 30, () => changeZoom(1 / 0.86));
    if (!mobile)
        U.button(
            'system-reset',
            'CENTRA',
            zx + 80,
            h - 77,
            80,
            30,
            () => {
                stopFollow();
                S.yaw = 0;
                S.pitch = 0.48;
                S.distance = 34;
            },
            { small: true }
        );
    else {
        U.button('system-craft', 'NAVI', w - 70, h - 77, 52, 30, () => openCraft(), { small: true });
        U.buttons.at(-1).label = 'Apri il catalogo 3D delle stazioni e delle navi del sistema';
    }
    if (!F) newsTicker();
}
/** Room for the news of the system under the unit panel on desktop, up to 200 px high; none when the
 * window leaves less than 90 px. */
function tickerBox() {
    const w = R.w,
        h = Math.min(200, R.h - 115 - 622);
    return w >= 850 && h >= 90 ? { x: w - 337, y: 622, w: 304, h } : null;
}
/** «Cronaca del sistema»: the last events of the economy of the open system (src/craft/economy.js), newest
 * first, with how long ago they happened. */
function newsTicker() {
    const box = tickerBox(),
        life = W.craft?.system === S.system ? W.craft.life : null;
    if (!box || !life || W.cameraProgress < 1) return;
    U.panel(box.x, box.y, box.w, box.h, C.amber, 0.62);
    const head = life.helpers ? `CRONACA DEL SISTEMA · ${life.helpers} DRONI LIBERATI` : 'CRONACA DEL SISTEMA';
    U.tag(
        R.textWidth(head, 'micro', 0.7) > box.w - 36 ? `CRONACA · ${life.helpers} DRONI LIBERATI` : head,
        box.x + 18,
        box.y + 16,
        C.amber
    );
    if (!life.news.length) {
        U.wrap(
            'Ancora nessun evento: le stazioni avviano la produzione.',
            box.x + 18,
            box.y + 42,
            box.w - 36,
            C.muted,
            15,
            2,
            'micro'
        );
        return;
    }
    // Newest first, each item whole on up to three lines, as many as the box holds.
    let y = box.y + 42;
    for (const [k, item] of life.news.slice().reverse().entries()) {
        const lines = R.multilineCount(item.text, box.w - 80, 'micro', 3);
        if (y + lines * 15 > box.y + box.h - 8) break;
        const age = Math.max(0, life.time - item.time),
            when = age < 10 ? 'ora' : age < 60 ? Math.round(age) + ' s' : Math.round(age / 60) + ' min';
        U.text(when, box.x + 18, y, 'micro', k ? C.dim : C.amber);
        U.wrap(item.text, box.x + 62, y, box.w - 80, k ? C.muted : C.pale, 15, 3, 'micro');
        y += lines * 15 + 7;
    }
}
function sceneBlocked(x, y) {
    if (S.scene === 'galaxy' && atlas) return atlas.blocked(x, y);
    const w = R.w,
        h = R.h,
        mobile = w < 850;
    // In the follow mode (1.58.0) the panel takes the right column, or the bottom of a phone.
    if (S.scene === 'system' && S.follow && mobile) {
        const f = followFrame(w, h);
        return S.menu || S.settings || S.editing || y < f.top || y > f.panel.y;
    }
    if (S.menu || S.settings || S.editing || y < 235 || y > h - 115) return true;
    if (S.scene === 'system' && S.follow) {
        const f = followFrame(w, h);
        if (x >= f.panel.x && x <= f.panel.x + f.panel.w) return true;
    }
    if (mobile) return y < 278 || y > h - 306;
    if (['galaxy', 'system'].includes(S.scene)) {
        const list = S.scene === 'system' ? systemPanel(W.systems[S.system]) : null;
        const news = S.scene === 'system' ? tickerBox() : null;
        return (
            (x >= w - 337 && x <= w - 33 && y >= 245 && y <= 610) ||
            (!!news && x >= news.x && x <= news.x + news.w && y >= news.y && y <= news.y + news.h) ||
            (!!list && x >= list.x && x <= list.x + list.w && y >= list.y && y <= list.y + list.h)
        );
    }
    return false;
}
function sceneActions() {
    if (S.menu || S.settings || W.cameraProgress < 1) return [];
    if (S.scene === 'galaxy' && atlas) return atlas.actions();
    if (S.scene === 'system')
        return W.systems[S.system].planets.map((index, i) => ({
            id: 'scene-planet-' + index,
            label: 'Pianeta dell’unità ' + (i + 1) + ': ' + data.modules[index].title,
            action: () => enterPlanet(index)
        }));
    return [];
}
function drawHover() {
    // The cruiser (1.100.0) has its own marks in the view.
    if (S.scene === 'galaxy' || S.cruise) return;
    if (!['galaxy', 'system'].includes(S.scene)) {
        S.hoveredTarget = null;
        hover.clear();
        return;
    }
    const focus = /^scene-(system|planet)-(\d+)$/.exec(U.focus || '');
    let hit = null;
    if (focus && focus[1] === (S.scene === 'galaxy' ? 'system' : 'planet') && !S.menu && !S.settings) {
        const index = Number(focus[2]);
        hit = W.projections.find(p => p.type === focus[1] && p.index === index) || {
            type: focus[1],
            index,
            x: R.w * 0.5,
            y: R.h * 0.45,
            depth: 1,
            r: 14
        };
    } else if (touchTarget)
        hit = W.projections.find(p => p.type === touchTarget.type && p.index === touchTarget.index) || touchTarget;
    else if (hoverPointer) {
        const { x, y } = hoverPointer;
        hit = hover.update(
            W.pick(x, y, S),
            performance.now(),
            !!pointer || sceneBlocked(x, y) || !!U.hit(x, y) || W.cameraProgress < 1
        );
    } else hover.clear();
    if (W.cameraProgress < 1 || S.menu || S.settings) hit = null;
    // The followed object has its panel: no hover card on it (1.58.0).
    if (
        hit &&
        S.scene === 'system' &&
        S.follow &&
        (hit.type === 'star'
            ? S.follow.kind === 'star'
            : hit.type === 'belt'
              ? S.follow.kind === 'belt' && S.follow.k === hit.index
              : hit.type === 'ambient'
                ? S.follow.kind === 'planet' && S.follow.slot === hit.body?.slot
                : hit.follow && followKey(hit.follow) === followKey(S.follow))
    )
        hit = null;
    S.hoveredTarget = hit;
    if (hoverPointer)
        canvas.style.cursor = U.hit(hoverPointer.x, hoverPointer.y) ? 'pointer' : hit ? 'pointer' : 'grab';
    if (!hit) return;
    const p = W.projections.find(p => p.index === hit.index && p.type === hit.type) || hit;
    if (p.depth > 0 && p.x >= 0 && p.x < R.w && p.y >= 235 && p.y < R.h - 115) {
        R.hexagon(p.x, p.y, Math.max(13, p.r + 4), color('#061f28', 0.05), C.lime);
    }
    if (R.w < 850) return;
    const pw = 336,
        ph = 190;
    let x = (p.x || R.w * 0.5) + 22,
        y = (p.y || R.h * 0.45) - 60;
    if (x + pw > R.w - 25) x = (p.x || R.w * 0.5) - pw - 22;
    x = clamp(x, 20, R.w - pw - 20);
    y = clamp(y, 238, R.h - ph - 118);
    // Beside the panel «Che cosa succede», never over it (1.58.0).
    if (S.scene === 'system' && S.follow && x + pw > R.w - 345) x = Math.max(20, (p.x || R.w * 0.5) - pw - 22);
    U.panel(x, y, pw, ph, C.lime, 0.97);
    if (hit.type === 'system') {
        const system = W.systems[hit.index];
        U.tag(system.discipline + ' · ' + system.name, x + 16, y + 16, sectorColors[system.sector]);
        U.text(system.planets.length + ' unità in ordine di studio', x + 16, y + 45, 'mini', C.pale);
        wrapClipText(system.description, x + 16, y + 73, pw - 32, 'mini', C.muted, 4);
        U.text('CLIC PER SCEGLIERE L’AREA', x + 16, y + ph - 26, 'micro', C.lime);
    } else if (hit.type === 'craft') {
        const e = p.entry || hit.entry,
            lines = p.lines || hit.lines || [],
            [tint, label] = CRAFT_STYLE[e.style];
        U.tag(
            (e.kind === 'nave'
                ? 'NAVE'
                : e.kind === 'minaccia'
                  ? 'MINACCIA'
                  : e.kind === 'servizio'
                    ? 'SERVIZIO'
                    : 'STAZIONE') +
                ' · ' +
                label.toUpperCase(),
            x + 16,
            y + 16,
            tint
        );
        U.text(e.name, x + 16, y + 45, 'mini', C.pale);
        lines.forEach((t, k) => U.text(t, x + 16, y + 71 + k * 20, 'micro', k ? C.muted : C.amber));
        wrapClipText(
            e.about || e.typeName + ', lunga ' + e.size + '.',
            x + 16,
            y + 71 + lines.length * 20 + 6,
            pw - 32,
            'micro',
            C.muted,
            2
        );
        U.text(
            p.follow ? 'CLIC PER SEGUIRLO DA VICINO' : e.typeName.toUpperCase(),
            x + 16,
            y + ph - 26,
            'micro',
            p.follow ? C.lime : C.dim
        );
    } else if (hit.type === 'ambient') {
        const body = W.systems[S.system].bodies[hit.index];
        U.tag(
            'CORPO ' + String(body.slot + 1).padStart(2, '0') + ' / ' + body.profile.name.toUpperCase(),
            x + 16,
            y + 16,
            C.muted
        );
        U.text('Pianeta di contorno', x + 16, y + 45, 'mini', C.pale);
        wrapClipText(
            body.profile.name +
                ' con ' +
                body.moons +
                ' lune' +
                (body.rings ? ' e anelli' : '') +
                ', a ' +
                fmtNum(body.a, 2) +
                ' UA dalla stella. Non contiene unità di studio.',
            x + 16,
            y + 73,
            pw - 32,
            'mini',
            C.muted,
            4
        );
        U.text('CLIC PER SEGUIRLO DA VICINO', x + 16, y + ph - 26, 'micro', C.lime);
    } else if (hit.type === 'comet') {
        U.tag('COMETA', x + 16, y + 16, C.cyan);
        U.text(hit.name, x + 16, y + 45, 'mini', C.pale);
        hit.lines.forEach((t, k) => wrapClipText(t, x + 16, y + 73 + k * 20, pw - 32, 'micro', C.muted, 1));
        U.text('CLIC PER SEGUIRLA DA VICINO', x + 16, y + ph - 26, 'micro', C.lime);
    } else if (hit.type === 'belt') {
        const b = hit.belt;
        U.tag('CINTURA', x + 16, y + 16, C.amber);
        U.text(b.name, x + 16, y + 45, 'mini', C.pale);
        wrapClipText(
            `${b.count} rocce disegnate, ${b.kind === 'ghiacciata' ? 'ghiaccio e roccia oltre i pianeti' : 'roccia e metalli fra i pianeti'}; ogni anello gira con la sua velocità.`,
            x + 16,
            y + 73,
            pw - 32,
            'mini',
            C.muted,
            3
        );
        U.text('CLIC PER SEGUIRLA DA VICINO', x + 16, y + ph - 26, 'micro', C.lime);
    } else if (hit.type === 'star') {
        const sub = W.followSubject({ follow: { kind: 'star' }, system: S.system, time: S.time })?.subject;
        U.tag('STELLA DEL SISTEMA', x + 16, y + 16, C.amber);
        U.text(sub?.name || 'Stella', x + 16, y + 45, 'mini', C.pale);
        if (sub)
            wrapClipText(
                `Nana di tipo ${sub.spt}, ${Math.round(sub.teff)} K, ${fmtNum(sub.L, 3)} volte la luminosità del Sole.`,
                x + 16,
                y + 73,
                pw - 32,
                'mini',
                C.muted,
                3
            );
        U.text('CLIC PER SEGUIRLA DA VICINO', x + 16, y + ph - 26, 'micro', C.lime);
    } else {
        const m = data.modules[hit.index],
            place = unitPlace(hit.index);
        U.tag('UNITÀ ' + place.position + ' DI ' + place.count, x + 16, y + 16, sectorColors[m.sector]);
        U.text(m.title, x + 16, y + 45, 'mini', C.pale);
        wrapClipText(m.description, x + 16, y + 73, pw - 32, 'mini', C.muted, 4);
        U.text('CLIC PER AVVICINARTI AL PIANETA', x + 16, y + ph - 26, 'micro', C.lime);
    }
}
const physicsOpen = () => S.scene === 'orbit' && S.physicsFor === S.selected;
/** Physical card of the planet in orbit: star and orbit, then the four spheres. Two columns on desktop,
 * two pages on phones. */
/** Which card rows the ship can show now: all of them outside the explorer mode. The presence of life is
 * shown once the explorer has landed on the planet. */
function cardReveal(index = S.selected) {
    if (!explorerMode(store.data)) return null;
    const board = onBoard(store.data, instrumentSections),
        down = landed(index);
    return label =>
        BASE_ROWS.includes(label) || board.has(instrumentForRow(label)?.id) || (down && SURFACE_ROWS.includes(label));
}
/** Whether the explorer has landed on planet `index` (a registered species also counts, from older saves). */
const landed = index => {
    const r = store.data.explore[String(index)];
    return !!(r && (r.v === 1 || r.s?.length));
};
/** Records the landing on planet `index`. */
function markLanded(index) {
    const key = String(index);
    if (store.data.explore[key]?.v === 1) return;
    (store.data.explore[key] ||= { s: [], l: [] }).v = 1;
    store.save();
}
/** Logs in the diary which instruments have measured the planet in orbit. */
function logMeasurements(index) {
    if (!explorerMode(store.data)) return;
    const board = [...onBoard(store.data, instrumentSections)],
        key = String(index),
        rec = store.data.explore[key];
    if (!board.length || board.every(id => rec?.m?.includes(id))) return;
    const r = (store.data.explore[key] ||= { s: [], l: [] });
    r.m = INSTRUMENTS.map(i => i.id).filter(id => board.includes(id) || r.m?.includes(id));
    store.save();
}
function physicsPanel(m, mobile) {
    const w = R.w,
        h = R.h,
        tint = sectorColors[m.sector],
        reveal = cardReveal(),
        groups = physicsRows(planetPhysics()[S.selected], speciesCount(S.selected), reveal);
    logMeasurements(S.selected);
    const pw = mobile ? w - 36 : Math.min(720, w - 420),
        px = mobile ? 18 : w - pw - 36,
        py = mobile ? 108 : 247,
        colW = mobile ? pw - 36 : (pw - 60) / 2,
        line = 18;
    // Narrow phones put each label above its value.
    const stacked = colW < 300,
        labelW = stacked ? 0 : mobile ? 126 : 130,
        rowH = v => (stacked ? line : 0) + R.multilineCount(v, colW - labelW, 'micro') * line + 6;
    const groupH = ([, rows]) => 26 + rows.reduce((s, [, v]) => s + rowH(v), 0) + 8,
        height = col => col.reduce((y, g) => y + groupH(g), 0);
    // Desktop: two columns. Phones: as many groups per page as the screen holds.
    let pages = [groups.slice(0, 2), groups.slice(2)];
    if (mobile) {
        const room = h - py - 100 - 58 - 52,
            pack = limit => {
                const out = [[]];
                for (const g of groups) {
                    if (out.at(-1).length && height(out.at(-1)) + groupH(g) > limit) out.push([]);
                    out.at(-1).push(g);
                }
                return out;
            };
        // As few pages as the screen allows, then balanced so the last page is not nearly empty.
        const n = pack(room).length;
        pages = pack(room);
        for (let limit = height(groups) / n; limit < room; limit += 12) {
            const p = pack(limit);
            if (p.length === n) {
                pages = p;
                break;
            }
        }
    }
    const page = Math.min(S.physicsPage || 0, pages.length - 1),
        columns = mobile ? [pages[page]] : pages;
    const ph = 58 + Math.max(...columns.map(height)) + (mobile ? 52 : 6);
    U.panel(px, py, pw, ph, tint, 0.92);
    // On the narrowest phones the shorter heading leaves room for the ship button.
    U.tag(pw < 330 ? 'Dati fisici' : 'Dati fisici del pianeta', px + 18, py + 18, tint);
    if (reveal && !mobile)
        U.text(
            `Strumenti a bordo: ${onBoard(store.data, instrumentSections).size} di ${INSTRUMENTS.length}`,
            px + pw - 118,
            py + 19,
            'micro',
            C.muted,
            { align: 'right' }
        );
    U.button('physics-ship', 'NAVE', px + pw - 104, py + 8, 86, 32, () => route('ship'), { small: true });
    U.buttons.at(-1).label = 'Apri la nave: strumenti a bordo e da ottenere';
    columns.forEach((col, k) => {
        let x = px + 18 + k * (colW + 24),
            y = py + 48;
        for (const [heading, rows] of col) {
            U.text(heading, x, y, 'mini', C.amber);
            y += 26;
            for (const [label, value, hidden] of rows) {
                U.text(label, x, y, 'micro', C.muted);
                if (stacked) y += line;
                y += U.wrap(value, x + labelW, y, colW - labelW, hidden ? C.dim : C.pale, line, 6, 'micro') * line + 6;
            }
            y += 8;
        }
    });
    if (mobile) {
        const by = py + ph - 46;
        U.text(page + 1 + ' di ' + pages.length, px + pw / 2, by + 11, 'micro', C.muted, { align: 'center' });
        U.button(
            'physics-prev',
            'INDIETRO',
            px + 16,
            by,
            96,
            36,
            () => {
                S.physicsPage = page - 1;
            },
            { disabled: page === 0, small: true }
        );
        U.buttons.at(-1).label = 'Pagina precedente dei dati fisici';
        U.button(
            'physics-next',
            'AVANTI',
            px + pw - 112,
            by,
            96,
            36,
            () => {
                S.physicsPage = page + 1;
            },
            { disabled: page === pages.length - 1, small: true }
        );
        U.buttons.at(-1).label = 'Pagina successiva dei dati fisici';
    }
}
const expeditionsOpen = () => S.scene === 'orbit' && S.expeditionsFor === S.selected;
let expeditionCache = { key: '', map: new Map() };
/** Progress of the three expeditions of planet `index`, cached until the save changes. */
function expeditionsOf(index) {
    const key = store.data.updatedAt + '|' + store.data.solved.length;
    if (expeditionCache.key !== key) expeditionCache = { key, map: new Map() };
    const unit = data.modules[index]?.id;
    if (!expeditionCache.map.has(index))
        expeditionCache.map.set(index, unit ? expeditionProgress(unit, store.data, expeditionLists) : []);
    return expeditionCache.map.get(index);
}
/** One line on the expeditions of a unit, for the book and the diary. */
function expeditionLine(unit, withHead = true) {
    const m = moduleById(unit);
    if (!m) return '';
    const parts = expeditionsOf(m.planetIndex).map(x =>
        x.kind === 'attesa'
            ? `${x.place} in attesa del capitolo`
            : `${x.place} ${x.done ? 'completata' : x.solved + ' di ' + x.total}`
    );
    return (withHead ? 'Spedizioni del pianeta: ' : '') + parts.join('; ') + '.';
}
const EXPEDITION_HOW = {
    libro: x => x.levelName + ' del capitolo',
    percorso: () => 'domande del percorso guidato',
    attesa: () => 'in attesa del capitolo di matematica'
};
function expeditionStatus(x) {
    return x.kind === 'attesa' ? 'in attesa' : x.done ? 'completata' : `${x.solved} di ${x.total}`;
}
function expeditionsIntro(m) {
    return book?.has(m.id)
        ? `Gli esercizi del capitolo «${m.title}», in tre livelli. Un esercizio conta quando lo segni come risolto nel libro, dopo aver confrontato il tuo svolgimento con la soluzione.`
        : 'Questa unità di matematica è senza capitolo; la spedizione in orbita usa le domande del percorso guidato, corrette dal percorso stesso.';
}
/** The three expeditions of the planet in orbit, in place of the unit panel. */
function expeditionsPanel(m, mobile) {
    // Short screens leave the introduction to the screen reader text and pack the cards closer, so the panel
    // stays above the buttons.
    const w = R.w,
        short = R.h < 700,
        tint = sectorColors[m.sector],
        list = expeditionsOf(S.selected),
        intro = short ? '' : expeditionsIntro(m);
    const pw = mobile ? w - 36 : 420,
        px = mobile ? 18 : w - pw - 36,
        py = mobile ? 108 : 247,
        line = 18,
        introRows = intro ? R.multilineCount(intro, pw - 36, 'micro') : 0,
        ch = 92,
        gap = short ? 6 : 10;
    const ph = 56 + introRows * line + 8 + list.length * (ch + gap) + 4;
    U.panel(px, py, pw, ph, tint, 0.92);
    U.tag(pw < 330 ? 'Spedizioni' : 'Spedizioni del pianeta', px + 18, py + 18, tint);
    U.button(
        'expeditions-close',
        'CHIUDI',
        px + pw - 104,
        py + 8,
        86,
        32,
        () => {
            S.expeditionsFor = null;
        },
        { small: true }
    );
    U.buttons.at(-1).label = 'Chiudi le spedizioni e torna alla scheda dell’unità';
    if (intro) U.wrap(intro, px + 18, py + 48, pw - 36, C.muted, line, 8, 'micro');
    list.forEach((x, k) => {
        const y = py + 56 + introRows * line + 8 + k * (ch + gap),
            on = x.done,
            color2 = on ? C.lime : x.kind === 'attesa' ? C.dim : C.pale;
        R.roundRect(px + 12, y, pw - 24, ch, 10, color(T.raised, 0.55), on ? C.lime : color(T.line, 1));
        U.text(x.name, px + 26, y + 12, 'mini', color2);
        U.text(expeditionStatus(x), px + pw - 26, y + 13, 'micro', on ? C.lime : C.muted, { align: 'right' });
        U.text(capital(EXPEDITION_HOW[x.kind](x)), px + 26, y + 36, 'micro', C.muted);
        const bar = pw - 24 - 28 - (x.kind === 'attesa' ? 0 : 124),
            frac = x.total ? x.solved / x.total : 0;
        if (x.kind !== 'attesa') R.rect(px + 26, y + 66, bar, 8, color(T.line, 0.9));
        if (frac) R.rect(px + 26, y + 66, bar * frac, 8, on ? C.lime : tint);
        if (x.kind === 'libro') {
            U.button(
                'expedition-' + x.level,
                'ESERCIZI',
                px + pw - 132,
                y + 52,
                106,
                32,
                () => openChapter(m.id, x.next || expeditionLists[m.id][x.level][0]),
                { small: true }
            );
            U.buttons.at(-1).label = 'Apri nel libro gli ' + x.levelName + ' della ' + x.name.toLowerCase();
        }
        if (x.kind === 'percorso') {
            U.button('expedition-' + x.level, 'DOMANDE', px + pw - 132, y + 52, 106, 32, () => openCourse(m.id, 4), {
                small: true
            });
            U.buttons.at(-1).label = 'Apri le domande del percorso guidato';
        }
    });
}
function expeditionsText(m) {
    return (
        'Spedizioni del pianeta ' +
        m.title +
        '. ' +
        expeditionsIntro(m) +
        ' ' +
        expeditionsOf(S.selected)
            .map(x => `${x.name}, ${EXPEDITION_HOW[x.kind](x)}: ${expeditionStatus(x)}.`)
            .join(' ')
    );
}
function orbitUI() {
    const w = R.w,
        h = R.h,
        m = selected(),
        mobile = w < 850;
    // On phones the open card takes the place of the title.
    // On short phones the subtitle gives its room to the unit panel.
    if (!(mobile && (physicsOpen() || expeditionsOpen()))) {
        titleFade();
        title(
            levelTrail(m),
            m.title,
            mobile && h < 700
                ? ''
                : 'Unità ' +
                      unitPlace(S.selected).position +
                      ' di ' +
                      unitPlace(S.selected).count +
                      ' dell’area ' +
                      areaOf(S.selected).name +
                      '.'
        );
    }
    const toggle = () =>
        Object.assign(
            S,
            physicsOpen() ? { physicsFor: null } : { physicsFor: S.selected, physicsPage: 0, expeditionsFor: null }
        );
    if (S.hangar) hangarPanel(m, mobile);
    else if (physicsOpen()) physicsPanel(m, mobile);
    else if (expeditionsOpen()) expeditionsPanel(m, mobile);
    else orbitPanel(m, mobile);
    const bw = mobile ? (w - 60) / 3 : 0;
    U.button(
        'surface',
        mobile ? 'SUPERFICIE' : 'SCENDI IN SUPERFICIE',
        mobile ? 18 : 35,
        h - 88,
        mobile ? bw : 230,
        39,
        () => descend(),
        { small: mobile, disabled: !!S.dive }
    );
    // The flight over the whole planet (1.96.0): the ship comes in high over the base, with the pilot at the controls.
    U.button(
        'fly',
        mobile ? 'FLY' : 'FLY OVER PLANET',
        mobile ? w - 18 - 104 : 35,
        mobile ? h - 372 - 46 : h - 134,
        mobile ? 104 : 230,
        mobile ? 36 : 39,
        flyFromOrbit,
        { small: mobile, disabled: !!S.dive }
    );
    U.buttons.at(-1).label = 'Vola sul pianeta con la nave, dalla quota della base';
    // The hangar (1.99.0): the ships of the explorer, one to choose.
    U.button(
        'hangar',
        mobile ? 'HANGAR' : 'HANGAR · ' + SHIP_NAME,
        mobile ? w - 18 - 104 - 8 - 104 : 273,
        mobile ? h - 372 - 46 : h - 134,
        mobile ? 104 : 220,
        mobile ? 36 : 39,
        toggleHangar,
        { small: mobile, active: !!S.hangar, disabled: !!S.dive }
    );
    U.buttons.at(-1).label = 'Hangar: scegli la nave dell’esploratore';
    // The cruiser waiting at the port of this planet (1.102.0): the shuttle goes back up to it.
    const back = mothershipHere() ? returnToCruiser : awayOrbit() ? returnToCruise : null;
    if (back) {
        U.button(
            'mothership',
            mobile ? CRUISER_NAME : 'RETURN TO ' + CRUISER_NAME,
            mobile ? w - 18 - 3 * 104 - 16 : 511,
            mobile ? h - 372 - 46 : h - 134,
            mobile ? 104 : 220,
            mobile ? 36 : 39,
            back,
            { small: mobile, active: true, disabled: !!S.dive }
        );
        U.buttons.at(-1).label =
            back === returnToCruiser
                ? `La nave risale al ${CRUISER_NAME}, al ${S.mothership.name}`
                : `Torna al ${CRUISER_NAME}, dove l’hai lasciato`;
    }
    U.button(
        'back-system',
        mobile ? 'ALL’AREA' : 'TORNA ALL’AREA',
        mobile ? 30 + bw : 277,
        h - 88,
        mobile ? bw : 220,
        39,
        () => route('system', { system: S.system }),
        { small: mobile }
    );
    U.button(
        'physics',
        physicsOpen() ? (mobile ? 'CHIUDI' : 'CHIUDI LA SCHEDA') : 'DATI FISICI',
        mobile ? 42 + 2 * bw : 509,
        h - 88,
        mobile ? bw : 200,
        39,
        toggle,
        { small: mobile, active: physicsOpen() }
    );
}
/** The cruiser of the explorer in the systems (1.100.0, src/scene/cruise.js, src/craft/airone.js): the Airone
 * leaves near the planet of the unit and flies through the open system on its impulse and cruise drives, with an
 * autopilot towards a target chosen among the star, the planets and the stations; near a planet with units it can
 * stop in orbit. */
const CRUISER_NAME = 'Viator',
    CRUISE_PH = 222;
function startCruise() {
    const system = W.systems[S.system];
    if (!system || W.cameraProgress < 1) return;
    if (S.follow) stopFollow();
    // The cruiser left at a port with the shuttle on the planet (1.102.0) is found there, and the shuttle comes back.
    if (S.mothership?.system === S.system) {
        resumeAtPort();
        return;
    }
    if (S.cruiseAway?.system === S.system) {
        resumeAway();
        return;
    }
    const body = system.bodies.find(b => b.index === S.selected) || system.bodies[0],
        at = bodyAtTime(body, S.time),
        p = at.position,
        r = displayRadius(at);
    const out =
            Math.hypot(p[0], p[2]) > 1e-6
                ? [p[0] / Math.hypot(p[0], p[2]), 0, p[2] / Math.hypot(p[0], p[2])]
                : [1, 0, 0],
        d = r * CRUISE.drop + 0.5;
    const start = [p[0] + out[0] * d, p[1] + 0.18, p[2] + out[2] * d],
        h = Math.atan2(-out[0], -out[2]) + 0.55;
    S.cruise = {
        C: newCruise(start, h),
        target: body.explorable ? 'pianeta:' + body.slot : null,
        auto: false,
        marks: []
    };
    say(
        `Il ${CRUISER_NAME} è ai tuoi comandi vicino a ${body.profile?.name || 'questo pianeta'}. Le distanze della mappa del sistema sono ridotte, così il volo dura secondi; CRUISE serve per i tratti lunghi.`
    );
}
const targetKey = t =>
    t.kind === 'stella'
        ? 'stella'
        : t.kind === 'pianeta'
          ? 'pianeta:' + t.slot
          : t.kind === 'porto'
            ? 'porto:' + t.port
            : 'stazione:' + t.station;
const cruiseTarget = () => (W.cruiseTargets || []).find(t => targetKey(t) === S.cruise?.target) || null;
function cruiseTick() {
    // Back from the planet (1.102.0): once the view of the system has opened, the cruiser waits at the port.
    if (S.resumeCruise && S.scene === 'system' && W.cameraProgress === 1 && !S.cruise) resumeAtPort();
    // The cruiser left for a page (1.104.1), docked or in flight, waits where it was; it is forgotten when the reader
    // goes to another system, and taken back on the way back once the view of its system has opened.
    const A = S.cruiseAway;
    if (A && WORLD_SCENES.includes(S.scene) && S.system !== A.system) S.cruiseAway = null;
    if (A && S.resumeAway && S.scene === 'system' && S.system === A.system && W.cameraProgress === 1 && !S.cruise)
        resumeAway();
    const CR = S.cruise;
    if (!CR || S.scene !== 'system') {
        if (CR && S.scene !== 'system') S.cruise = null;
        return;
    }
    const C = CR.C,
        dt = Math.min(0.05, (S.lastFrameMs || 16) / 1000),
        key = c => held.has(c),
        steer = S.steer || (stick && stick.push > 0.08 ? stick.v : [0, 0]);
    if (CR.dock) {
        if (CR.shuttle) shuttleTick(CR, dt);
        if (S.cruise === CR) dockTick(CR, dt, key, steer);
        return;
    }
    let input = {
        turn: (key('a') || key('arrowleft') ? 1 : 0) - (key('d') || key('arrowright') ? 1 : 0) - steer[0],
        climb: (key('arrowup') ? 1 : 0) - (key('arrowdown') ? 1 : 0) - steer[1],
        throttle: C.throttle + ((key('w') ? 1 : 0) - (key('s') ? 1 : 0)) * dt * 0.6,
        boost: key('shift') || S.boostHeld != null,
        brake: key(' ') || S.brakeHeld != null
    };
    const T = cruiseTarget(),
        manual =
            Math.abs(input.turn) > 0.05 ||
            Math.abs(input.climb) > 0.05 ||
            input.boost ||
            input.brake ||
            key('w') ||
            key('s');
    if (CR.auto && (!T || manual)) {
        CR.auto = false;
        if (manual) say('Autopilot disinserito: la nave è tua.');
    }
    // Towards a port with a dock to follow, the autopilot flies to the point in front of its pier.
    const aim =
        T && CR.dockAfter && T.kind === 'porto'
            ? { ...T, position: W.portApproach(S, W.systems[S.system], T.port) || T.position, radius: 0.02 }
            : T;
    if (CR.auto && T) {
        const a = autopilot(C, aim, W.cruiseTargets || []);
        input = a;
        if (a.arrived) {
            CR.auto = false;
            if (CR.dockAfter && (T.kind === 'stazione' || T.kind === 'porto')) {
                CR.dockAfter = false;
                if (T.kind === 'stazione' || dockable() === T) {
                    beginDock(T);
                    return;
                }
            }
            say(
                `Il ${CRUISER_NAME} è fermo vicino a ${T.name}.${T.kind === 'pianeta' && T.index != null ? ' ORBIT ti porta intorno al pianeta.' : T.kind === 'stazione' ? ' DOCK lo porta di fianco alla stazione.' : T.kind === 'porto' ? ' DOCK lo porta al molo, davanti al porto.' : ''}`
            );
        }
    }
    if (!CR.auto) CR.dockAfter = false;
    if (CR.wantCruise !== undefined) {
        input.cruise = CR.wantCruise;
        CR.wantCruise = undefined;
    }
    const ev = stepCruise(C, input, dt, W.cruiseTargets || []);
    if (ev.includes('carica')) say(`Cruise in carica: ${CRUISE.charge} secondi.`);
    if (ev.includes('crociera'))
        say('Cruise: la nave corre e vira lenta; vicino a pianeti, stazioni e stella torna all’Impulse.');
    if (ev.includes('uscita')) say(`Fuori dal Cruise vicino a ${C.near?.name || 'un corpo del sistema'}.`);
    if (ev.includes('vicino') && !CR.auto)
        say(`Troppo vicino a ${C.near?.name || 'un corpo del sistema'} per il Cruise: allontanati un poco.`);
}
/** CROCIERA, C: the cruise drive on, or off. */
function toggleCruiseDrive() {
    const CR = S.cruise;
    if (CR) CR.wantCruise = CR.C.drive === 'impulso';
}
/** BERSAGLIO, T: the next target, from the nearest outwards. */
function nextTarget() {
    const CR = S.cruise,
        list = W.cruiseTargets || [];
    if (!CR || !list.length) return;
    const p = CR.C.p,
        sorted = [...list].sort(
            (a, b) =>
                Math.hypot(...a.position.map((v, i) => v - p[i])) - Math.hypot(...b.position.map((v, i) => v - p[i]))
        );
    const k = sorted.findIndex(t => targetKey(t) === CR.target);
    CR.target = targetKey(sorted[(k + 1) % sorted.length]);
    CR.auto = false;
}
/** AUTOPILOT, G: towards the target, and off again. */
function toggleAutopilot() {
    const CR = S.cruise;
    if (!CR) return;
    if (!cruiseTarget()) {
        say('Scegli prima un target con TARGET o toccandolo nella vista.');
        return;
    }
    CR.auto = !CR.auto;
    if (CR.auto) say(`Autopilot verso ${cruiseTarget().name}.`);
}
/** The planet with units the cruiser is stopped near, if any: within twice the drop distance, slow. */
function orbitNear() {
    const CR = S.cruise;
    if (!CR) return null;
    const n = nearest(
        (W.cruiseTargets || []).filter(t => t.kind === 'pianeta' && t.index != null),
        CR.C.p
    );
    return n && n.radii < CRUISE.drop * 2 && CR.C.speed < 0.4 ? n.body : null;
}
/** IN ORBITA, O: the cruiser stops round the planet and the view goes to its orbit, without a cut (1.98.0). */
function cruiseToOrbit() {
    if (S.cruise?.dock) return;
    const t = orbitNear();
    if (!t) return;
    crossfade();
    S.cruiseAway = { cruise: S.cruise, system: S.system, orbit: t.index };
    S.cruise = null;
    selectIndex(t.index);
    route('orbit', { selected: t.index });
}
function stopCruise() {
    S.cruise = null;
    S.steer = null;
}
function cruiseTap(x, y) {
    const m = S.cruise?.marks?.find(q => Math.abs(x - q.x) < q.r && Math.abs(y - q.y) < q.r);
    if (m) {
        S.cruise.target = m.key;
        S.cruise.auto = false;
    }
}
/** Docking at the stations (1.101.0, src/scene/cruise.js): ATTRACCA, P, brings the cruiser alongside the station
 * chosen as target, or the nearest one within reach; from afar the autopilot flies there first. Docked, the panel
 * of the station shows what it does, and SGANCIA lets the cruiser go. */
const dockSite = k => W.dockSite(S, W.systems[S.system], k);
/** The site of a dock at a target, a station or the pier of a port (1.102.0), and that of a dock under way. */
const targetSite = t => (t.kind === 'porto' ? W.portSite(S, W.systems[S.system], t.port) : dockSite(t.station));
const siteOf = D => W.siteOfDock(S, W.systems[S.system], D);
const dockKind = t => t?.kind === 'stazione' || t?.kind === 'porto';
/** The station to dock at now: the target when it is a station within reach; with no station as target, the
 * nearest station within reach. A station chosen as target farther away is flown to first (attracca). */
function dockable() {
    const CR = S.cruise;
    if (!CR || CR.dock) return null;
    const T = cruiseTarget(),
        ok = t => {
            const site = targetSite(t);
            return site && canDock(CR.C, site);
        };
    if (dockKind(T)) return ok(T) ? T : null;
    const n = nearest((W.cruiseTargets || []).filter(dockKind), CR.C.p);
    return n && ok(n.body) ? n.body : null;
}
function beginDock(t) {
    const CR = S.cruise,
        site = t && targetSite(t);
    if (!CR || !site) return;
    CR.dock = { ...startDock(CR.C, site), station: t.station, port: t.port, index: t.index, name: t.name };
    CR.target = targetKey(t);
    CR.auto = false;
    CR.dockAfter = false;
    S.dockInfo = t.kind !== 'porto';
    say(
        t.kind === 'porto'
            ? `Attracco al ${t.name}: il ${CRUISER_NAME} si mette di traverso in testa al molo e il tubo d’attracco lo aggancia.`
            : `Attracco a ${t.name}: il ${CRUISER_NAME} si porta di fianco alla stazione e il tubo d’attracco lo aggancia.`
    );
}
function attracca() {
    const CR = S.cruise;
    if (!CR) return;
    if (CR.dock) {
        if (CR.dock.phase === 'attraccato' || CR.dock.phase === 'aggancio') leaveDock();
        return;
    }
    const t = dockable();
    if (t) {
        beginDock(t);
        return;
    }
    const T = cruiseTarget();
    if (dockKind(T)) {
        CR.auto = true;
        CR.dockAfter = true;
        say(
            T.kind === 'porto'
                ? `Autopilot verso il molo del ${T.name}, poi l’attracco.`
                : `Autopilot verso ${T.name}, poi l’attracco.`
        );
    } else
        say(
            'Scegli una stazione o un porto come target, con TARGET o toccandone il segno: il Viator ci arriva e attracca.'
        );
}
function leaveDock() {
    const CR = S.cruise;
    if (!CR?.dock) return;
    undock(CR.dock);
    say(`Sgancio da ${CR.dock.name}: il tubo rientra e il ${CRUISER_NAME} si allontana di fianco.`);
}
/** One step of a dock; a command of flight before the contact gives the ship back to the pilot. */
function dockTick(CR, dt, key, steer) {
    const D = CR.dock,
        site = siteOf(D);
    if (!site) {
        CR.dock = null;
        return;
    }
    const manual =
        Math.abs(steer[0]) > 0.05 ||
        Math.abs(steer[1]) > 0.05 ||
        ['w', 's', 'a', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' ', 'shift'].some(key) ||
        S.brakeHeld != null ||
        S.boostHeld != null;
    if (manual && (D.phase === 'avvicinamento' || D.phase === 'accosto')) {
        CR.dock = null;
        say('Attracco interrotto: la nave è tua.');
        return;
    }
    const ev = stepDock(D, CR.C, dt, site);
    if (ev.includes('attraccato')) recordDock(D);
    if (ev.includes('libero')) {
        CR.dock = null;
        S.dockInfo = false;
        say(`Il ${CRUISER_NAME} è libero: la nave è di nuovo tua.`);
    }
}
/** The stations where the cruiser has docked, in the diary: the first dock at each is announced. */
function recordDock(D) {
    if (D.port != null) {
        const ports = store.data.porti,
            first = !ports.includes(D.index);
        if (first) {
            ports.push(D.index);
            store.save();
        }
        say(
            first
                ? `Attraccato al ${D.name}: il porto entra nel registro degli attracchi del taccuino. SHUTTLE porta sul pianeta la nave ${currentShip().name}.`
                : `Attraccato al ${D.name}. SHUTTLE porta sul pianeta la nave ${currentShip().name}.`
        );
        return;
    }
    const id = W.craft?.list?.[D.station]?.entry?.id,
        list = store.data.attracchi;
    if (!id) return;
    const first = !list.includes(id);
    if (first) {
        list.push(id);
        store.save();
    }
    say(
        first
            ? `Attraccato a ${D.name}: la stazione entra nel registro degli attracchi del taccuino, ${list.length} in tutto.`
            : `Attraccato a ${D.name}.`
    );
}
/** The shuttle (1.102.0): docked at a port, the ship chosen in the hangar leaves the bay of the cruiser and goes
 * down to the planet (src/scene/porto.js, shuttleFlight); at the top of its air the view passes to the flight over
 * the base. The cruiser waits at the port (S.mothership) and the shuttle comes back up to the bay from the orbit. */
function launchShuttle() {
    const CR = S.cruise,
        D = CR?.dock;
    if (!D || D.port == null || D.phase !== 'attraccato' || CR.shuttle) return;
    const ship = currentShip();
    CR.shuttle = { mode: 'discesa', u: 0, key: ship.key, slot: D.port, index: D.index };
    S.dockInfo = false;
    say(`La nave ${ship.name} esce dalla baia del ${CRUISER_NAME} e scende verso il pianeta.`);
}
function shuttleTick(CR, dt) {
    const sh = CR.shuttle;
    sh.u += ((sh.mode === 'discesa' ? 1 : -1) * dt) / SHUTTLE.seconds;
    if (sh.mode === 'discesa' && sh.u >= 1) {
        S.mothership = { system: S.system, port: sh.slot, index: sh.index, name: CR.dock.name, ship: sh.key };
        crossfade();
        S.cruise = null;
        S.steer = null;
        selectIndex(sh.index);
        flyNow();
    } else if (sh.mode === 'risalita' && sh.u <= 0) {
        CR.shuttle = null;
        S.mothership = null;
        say(`La nave ${shipOf(sh.key).name} è di nuovo nella baia del ${CRUISER_NAME}, attraccato al ${CR.dock.name}.`);
    }
}
/** The next ship of the hangar for the shuttle. */
function nextShuttle() {
    const k = SHIPS.findIndex(x => x.key === currentShip().key);
    useShip(SHIPS[(k + 1) % SHIPS.length].key);
}
/** RIENTRA ALL’AIRONE, from the orbit of the planet where the shuttle went down: the view of the system opens and the
 * shuttle climbs back to the bay of the cruiser, still docked at the port. */
const mothershipHere = () => {
    const M = S.mothership;
    return M && M.system === S.system && M.index === S.selected ? M : null;
};
function returnToCruiser() {
    const M = mothershipHere();
    if (!M) return;
    crossfade();
    S.resumeCruise = { port: M.port };
    route('system', { system: M.system });
}
/** The views of the map: leaving the system for one of them ends the command of the cruiser; any other view is a page,
 * from which the cruiser is taken back (1.104.1). */
const WORLD_SCENES = ['galaxy', 'region', 'system', 'orbit', 'surface'];
/** Whether the reader is on a page opened from the cruiser, or in the orbit of a planet of its system. */
/** The history of the pages (1.104.2): each page remembers the view it was opened from, a page or a view of the map,
 * and the back of the page (the button in the top bar, Esc, Backspace, ←) leads there. A view of the map reached
 * without going back starts a new history. For a walk or a flight the explorer, the ship and the region are kept,
 * so that they go on where they were; for the cruiser, its own memory (S.cruiseAway) is used. */
const pageBack = () => !WORLD_SCENES.includes(S.scene) && !!S.back?.length;
/** Pages that draw their own button ← in the row of levels; the others show the way back in the top bar. */
const OWN_BACK = ['craft', 'ship', 'gaia', 'outpost'];
const backBar = () => pageBack() && !OWN_BACK.includes(S.scene);
function backEntry() {
    const e = { scene: S.scene, system: S.system, selected: S.selected };
    if (S.scene === 'surface')
        Object.assign(e, {
            explore: !!S.explore && !!S.avatar,
            avatar: S.avatar,
            lander: S.lander,
            flight: S.flight,
            region: S.region,
            focus: S.exploreFocus,
            yaw: S.yaw,
            chaseYaw: S.chaseYaw
        });
    if (S.scene === 'system' && S.cruise) e.cruise = true;
    if (!WORLD_SCENES.includes(S.scene))
        e.extra = {
            reader: S.reader,
            section: S.section,
            pdfDoc: S.pdfDoc,
            pdfPage: S.pdfPage,
            journalTab: S.journalTab,
            craftModel: S.craftModel,
            bookSection: S.bookSection,
            selected: S.selected,
            unit: education?.id
        };
    return e;
}
function backName(e) {
    if (!e) return '';
    if (e.cruise) return CRUISER_NAME;
    const m = data.modules[e.selected];
    if (e.scene === 'surface') return e.flight ? 'Volo' : e.explore ? 'Esplorazione' : 'Stazioni';
    return (
        {
            galaxy: 'Galassia',
            region: 'Mappa',
            system: AREAS[e.system]?.name,
            orbit: m?.title,
            catalogue: 'Argomenti',
            briefing: 'Scheda dell’unità',
            mission: m?.title,
            pilot: 'Unità pilota',
            theory: 'Teoria',
            pdf: 'Fonte',
            sources: 'Fonti',
            research: 'Ricerca',
            frontiera: 'Frontiera',
            lab: 'Laboratori',
            paths: 'Percorsi',
            journal: 'Diario',
            moduli: 'Moduli',
            libro: 'Capitolo',
            craft: 'Catalogo dei modelli',
            ship: 'Nave',
            gaia: 'Nucleo di Gaia',
            outpost: 'Avamposto'
        }[e.scene] || 'Indietro'
    );
}
const backLabel = () => {
    const e = S.back.at(-1);
    return e.cruise ? '← RETURN TO ' + CRUISER_NAME : '← ' + backName(e);
};
const backHint = () => {
    const e = S.back.at(-1);
    return e.cruise ? `Torna al ${CRUISER_NAME}, dove l’hai lasciato` : `Torna a ${backName(e)} (Esc)`;
};
/** Back to the view the page was opened from. */
function goBack() {
    const e = S.back?.pop();
    if (!e) return false;
    if (e.cruise && S.cruiseAway) {
        S.back = [];
        returnToCruise();
        return true;
    }
    siteSearch?.hide();
    S.menu = false;
    S.backing = true;
    try {
        if (WORLD_SCENES.includes(e.scene)) {
            const walk = e.scene === 'surface' && e.explore;
            S.back = [];
            crossfade();
            route(e.scene, { system: e.system, selected: e.selected, ...(walk ? { explore: true } : {}) });
            if (walk)
                Object.assign(S, {
                    explore: true,
                    avatar: e.avatar,
                    lander: e.lander,
                    flight: e.flight,
                    region: e.region,
                    exploreGoal: null,
                    exploreFocus: e.focus ? [...e.focus] : [e.avatar.x, e.avatar.z],
                    yaw: e.yaw ?? S.yaw,
                    chaseYaw: e.chaseYaw ?? S.yaw
                });
        } else {
            if (e.extra?.unit && education && e.scene === 'mission') education.select(e.extra.unit);
            const { unit, ...extra } = e.extra || {};
            route(e.scene, extra);
        }
    } finally {
        S.backing = false;
    }
    return true;
}
const awayOrbit = () => !!S.cruiseAway && S.scene === 'orbit' && S.system === S.cruiseAway.system;
/** The orbit entered from the cruiser (ORBIT) or reached by the ship of the shuttle: there one level up is the cruiser. */
const orbitFromCruiser = () =>
    S.scene === 'orbit' && (!!mothershipHere() || (awayOrbit() && S.cruiseAway.orbit === S.selected));
/** Back to the cruiser from a page or from the orbit: the view of its system opens, then the cruiser is where it was. */
function returnToCruise() {
    const A = S.cruiseAway;
    if (!A) return;
    crossfade();
    S.resumeAway = true;
    siteSearch?.hide();
    S.menu = false;
    route('system', { system: A.system });
}
function resumeAway() {
    const A = S.cruiseAway;
    S.cruiseAway = null;
    S.resumeAway = false;
    if (!A) return;
    S.cruise = A.cruise;
    S.steer = null;
    const D = A.cruise.dock;
    say(
        D ? `Di nuovo a bordo del ${CRUISER_NAME}, attraccato a ${D.name}.` : `Di nuovo ai comandi del ${CRUISER_NAME}.`
    );
}
/** The cruiser docked at the port of the mothership, with the shuttle on its way up from the planet. */
function resumeAtPort() {
    const M = S.mothership;
    S.resumeCruise = null;
    if (!M || M.system !== S.system) return;
    const system = W.systems[S.system],
        site = W.portSite(S, system, M.port);
    if (!site) return;
    const C = newCruise(site.position, 0),
        D = { ...startDock(C, site), station: undefined, port: M.port, index: M.index, name: M.name };
    Object.assign(D, { phase: 'attraccato', t: 0, tube: 1 });
    stepDock(D, C, 0, site);
    S.cruise = {
        C,
        target: null,
        auto: false,
        marks: [],
        dock: D,
        shuttle: { mode: 'risalita', u: 1, key: M.ship, slot: M.port, index: M.index }
    };
    say(`La nave ${shipOf(M.ship).name} risale dal pianeta verso la baia del ${CRUISER_NAME}, al ${M.name}.`);
}

/** The view of the cruiser: marks on the star, the planets and the stations in view (the target ringed, with an
 * arrow at the edge when it is out of view), and the panel with the drive, the target and the controls. */
function cruiseUI(mobile, system, tint) {
    const CR = S.cruise,
        K = CR.C,
        w = R.w,
        h = R.h,
        list = W.cruiseTargets || [],
        G = cruiseTarget(),
        D = CR.dock;
    CR.marks = [];
    // The title stays legible over a bright star or planet.
    titleShade();
    titleFade();
    if (moored()) {
        dockUI(mobile, tint, D);
        return;
    }
    title(
        levelTrail(selected(), [['CRUISER', null]]),
        `${CRUISER_NAME} nel sistema ${system.name}`,
        mobile ? '' : 'Trascina sulla vista per virare e salire; Esc torna alla vista del sistema.'
    );
    const dist = t => Math.hypot(...t.position.map((v, i) => v - K.p[i]));
    const shown = [...list].sort((a, b) => dist(a) - dist(b)).slice(0, mobile ? 5 : 9),
        labels = [];
    if (G) {
        if (shown.includes(G)) shown.splice(shown.indexOf(G), 1);
        shown.unshift(G);
    }
    for (const t of shown) {
        const xy = W.proj?.(t.position),
            on = targetKey(t) === CR.target,
            colorOf = t.kind === 'stazione' ? C.cyan : t.kind === 'stella' ? C.amber : C.lime;
        if (!xy || xy[2] <= 0 || xy[0] < 8 || xy[0] > w - 8 || xy[1] < 80 || xy[1] > h - 60) {
            // The target out of view: an arrow at the edge of the view pointing to it, clear of the panels.
            if (on && xy) {
                const top = mobile ? 330 : 110,
                    bottom = mobile ? h - 250 : h - 84 - CRUISE_PH,
                    cx = w / 2,
                    cy = (top + bottom) / 2,
                    back = xy[2] <= 0 ? -1 : 1,
                    dx = (xy[0] - cx) * back,
                    dy = (xy[1] - cy) * back,
                    k = Math.min(
                        (w / 2 - 40) / Math.max(1e-6, Math.abs(dx)),
                        (bottom - top) / 2 / Math.max(1e-6, Math.abs(dy))
                    ),
                    ax = cx + dx * k,
                    ay = cy + dy * k,
                    l = Math.hypot(dx, dy) || 1,
                    fx = dx / l,
                    fy = dy / l;
                R.poly(
                    [
                        [ax + fx * 14, ay + fy * 14],
                        [ax - fx * 8 + fy * 9, ay - fy * 8 - fx * 9],
                        [ax - fx * 8 - fy * 9, ay - fy * 8 + fx * 9]
                    ],
                    colorOf
                );
            }
            continue;
        }
        const r = on ? 18 : 12;
        R.roundRect(xy[0] - r, xy[1] - r, 2 * r, 2 * r, on ? 4 : r, color('#000000', 0), colorOf, on ? 2 : 1);
        // A label over the label of a nearer mark is left out (1.102.0): a far port can lie behind a near one.
        const label = `${t.name} · ${num(dist(t), 1)}`,
            tw = R.textWidth(label, 'micro') + 14,
            box = [xy[0] - tw / 2, xy[1] + r + 4, tw, 20],
            free = !labels.some(
                b => box[0] < b[0] + b[2] && b[0] < box[0] + box[2] && box[1] < b[1] + b[3] && b[1] < box[1] + box[3]
            );
        if ((on || !mobile) && (on || free)) {
            labels.push(box);
            R.roundRect(box[0], box[1], tw, 20, 10, color(T.bg, 0.78));
            U.text(label, xy[0] - tw / 2 + 7, xy[1] + r + 7, 'micro', on ? C.pale : C.muted);
        }
        CR.marks.push({ x: xy[0], y: xy[1], r: Math.max(22, r + 8), key: targetKey(t) });
    }
    const drive = D
            ? D.phase === 'partenza'
                ? 'undocking'
                : D.phase === 'accosto'
                  ? 'docking, alongside'
                  : 'docking, approach'
            : K.drive === 'crociera'
              ? 'cruise'
              : K.drive === 'carica'
                ? `cruise charging, ${num(Math.max(0, CRUISE.charge - K.charge), 1)} s`
                : K.boost
                  ? 'impulse + afterburner'
                  : 'impulse',
        near = orbitNear();
    const speed = `Velocità ${num(K.speed, 2)} unità/s · motore ${Math.round(K.throttle * 100)} %${CR.auto ? ' · autopilot' : ''}`;
    const aim = G
        ? `Target: ${G.name}, ${G.kind}, a ${num(dist(G), 1)} unità · ${K.speed > 0.02 ? 'arrivo in circa ' + Math.round(dist(G) / Math.max(K.speed, 0.02)) + ' s' : 'fermo'}`
        : 'Nessun target: TARGET sceglie il più vicino, o tocca un segno nella vista.';
    const tune = d => () => {
        K.throttle = Math.max(0, Math.min(1, Math.round((K.throttle + d) * 4) / 4));
    };
    const B = (id, label, x, y, bw, bh, act, hint, o = {}) => {
        U.button(id, label, x, y, bw, bh, act, { small: true, ...o });
        U.buttons.at(-1).label = hint;
    };
    // The fourth command (1.101.0): ATTRACCA when the target is a station, or a station is within reach and the
    // target is not a planet; else IN ORBITA near a planet with units; else ATTRACCA, waiting for a station.
    const dk = dockable(),
        orbit = near && !dockKind(G) && !(dk && G?.kind !== 'pianeta'),
        fourth = (label, x, y, bw) =>
            orbit
                ? B('cruise-orbit', label[0], x, y, bw, 34, cruiseToOrbit, `Entra nell’orbita di ${near.name}`, {
                      active: true
                  })
                : B(
                      'cruise-dock',
                      label[1],
                      x,
                      y,
                      bw,
                      34,
                      attracca,
                      dk
                          ? `Attracca a ${dk.name}`
                          : dockKind(G)
                            ? `Vola a ${G.name} e attracca`
                            : 'Scegli prima una stazione o un porto come target',
                      { active: !!dk, disabled: !!D || (!dk && !dockKind(G)) }
                  );
    if (!mobile) {
        const x = 35,
            hw = Math.min(560, w - 35 - 24),
            y = h - 60 - CRUISE_PH;
        U.panel(x, y, hw, CRUISE_PH, tint, 0.86);
        U.tag(`${CRUISER_NAME} · ${drive}`, x + 18, y + 14, C.lime);
        B('cruise-exit', 'EXIT', x + hw - 16 - 84, y + 8, 84, 26, stopCruise, 'Torna alla vista del sistema');
        [
            speed,
            aim,
            'A D e frecce, o trascina sulla vista, per virare e salire · W S motore · H guida dei tasti'
        ].forEach((t, i) =>
            wrapClipText(
                t,
                x + 18,
                y + 40 + i * 20,
                hw - 36,
                i === 2 ? 'micro' : 'mini',
                i === 2 ? C.muted : C.pale,
                i === 2 ? 2 : 1
            )
        );
        const bx = x + 18,
            by = y + 122,
            bw = hw - 36;
        R.rect(bx, by, bw, 5, color(T.ink, 0.25));
        R.rect(bx, by, bw * Math.min(1, K.speed / CRUISE.cruise), 5, K.drive === 'impulso' ? C.lime : C.cyan);
        const c4 = (hw - 32 - 18) / 4,
            at = i => x + 16 + i * (c4 + 6),
            r1 = y + 134,
            r2 = y + 176;
        B('cruise-drive', 'CRUISE', at(0), r1, c4, 34, toggleCruiseDrive, 'Cruise per i tratti lunghi', {
            active: K.drive !== 'impulso',
            disabled: !!D
        });
        B('cruise-auto', 'AUTOPILOT', at(1), r1, c4, 34, toggleAutopilot, 'Autopilot verso il target', {
            active: CR.auto,
            disabled: !G || !!D
        });
        B('cruise-target', 'TARGET', at(2), r1, c4, 34, nextTarget, 'Il target seguente, dal più vicino', {
            disabled: !!D
        });
        fourth(['ORBIT', 'DOCK'], at(3), r1, c4);
        B('cruise-slow', 'MOTORE −', at(0), r2, c4, 34, tune(-0.25), 'Riduci il motore di un quarto');
        B('cruise-fast', 'MOTORE +', at(1), r2, c4, 34, tune(0.25), 'Aumenta il motore di un quarto');
        B('fly-boost', 'AFTERBURNER', at(2), r2, c4, 34, () => {}, 'Tieni premuto per l’afterburner', {
            active: S.boostHeld != null || K.boost
        });
        B('fly-brake', 'BRAKE', at(3), r2, c4, 34, () => {}, 'Tieni premuto per frenare', {
            active: S.brakeHeld != null
        });
    } else {
        const y = 196;
        U.panel(18, y, w - 36, 74, tint, 0.84);
        U.tag(
            `${CRUISER_NAME} · ${drive.replace('impulse + afterburner', 'afterburner').replace('docking, ', '')}`,
            36,
            y + 14,
            C.lime
        );
        B('cruise-exit', 'EXIT', w - 18 - 12 - 58, y + 8, 58, 24, stopCruise, 'Torna alla vista del sistema');
        wrapClipText(speed, 36, y + 32, w - 72, 'micro', C.pale, 1);
        wrapClipText(
            G ? `${G.name} · ${num(dist(G), 1)} unità` : 'Nessun target',
            36,
            y + 51,
            w - 72,
            'micro',
            C.muted,
            1
        );
        const sw = (w - 36 - 12) / 4;
        B('cruise-drive', 'CRUISE', 18, y + 80, sw, 34, toggleCruiseDrive, 'Cruise per i tratti lunghi', {
            active: K.drive !== 'impulso',
            disabled: !!D
        });
        B('cruise-auto', 'AUTO', 22 + sw, y + 80, sw, 34, toggleAutopilot, 'Autopilot verso il target', {
            active: CR.auto,
            disabled: !G || !!D
        });
        B('cruise-target', 'TARGET', 26 + 2 * sw, y + 80, sw, 34, nextTarget, 'Il target seguente, dal più vicino', {
            disabled: !!D
        });
        fourth(['ORBIT', 'DOCK'], 30 + 3 * sw, y + 80, sw);
        const bx = w - 134,
            sy = h - 130,
            ry = sy - 50,
            ty = ry - 44;
        B('cruise-slow', '−', bx, ty, 56, 36, tune(-0.25), 'Riduci il motore di un quarto');
        B('cruise-fast', '+', bx + 60, ty, 56, 36, tune(0.25), 'Aumenta il motore di un quarto');
        B('fly-boost', 'AFTERBURNER', bx, ry, 116, 44, () => {}, 'Tieni premuto per l’afterburner', {
            active: S.boostHeld != null || K.boost,
            small: false
        });
        B('fly-brake', 'BRAKE', bx, sy, 116, 36, () => {}, 'Tieni premuto per frenare', {
            active: S.brakeHeld != null
        });
        R.rect(bx, ty - 12, 116, 5, color(T.ink, 0.25));
        R.rect(bx, ty - 12, 116 * K.throttle, 5, K.boost ? C.amber : C.lime);
    }
    const z = stickZone();
    if (z) {
        R.roundRect(z.x - z.r, z.y - z.r, 2 * z.r, 2 * z.r, z.r, color(T.bg, 0.55), color(T.line, 1));
        const v = stick?.v || [0, 0];
        R.roundRect(
            z.x + v[0] * z.r * 0.6 - 24,
            z.y + v[1] * z.r * 0.6 - 24,
            48,
            48,
            24,
            stick ? C.cyan : color(T.raised, 0.95),
            color(T.line, 1)
        );
    }
}
/** Whether the cruiser lies alongside a station: the tube reaching out, holding or drawing back. */
const moored = () => ['aggancio', 'attraccato', 'sgancio'].includes(S.cruise?.dock?.phase);
/** The view of a dock (1.101.0): the panel of the cruiser with the station, what it does now and the commands,
 * and the panel «Che cosa succede» of the station, with its numbers, its concept and its exercises. */
function dockUI(mobile, tint, D) {
    if (D.port != null) {
        portDockUI(mobile, tint, D);
        return;
    }
    const w = R.w,
        h = R.h,
        CR = S.cruise,
        item = W.craft?.list?.[D.station],
        e = item ? CRAFT_BY_ID.get(item.entry.id) || item.entry : null,
        life = W.craft?.life?.stations?.[D.station];
    const state = D.phase === 'attraccato' ? 'docked' : D.phase === 'aggancio' ? 'clamping' : 'releasing',
        report = life ? stationReport(life) : [],
        n = store.data.attracchi.length;
    title(
        levelTrail(selected(), [
            ['CRUISER', null],
            ['DOCK', null]
        ]),
        `${CRUISER_NAME} attraccato a ${D.name}`,
        mobile ? '' : 'La camera gira intorno alla stazione; UNDOCK o Esc per ripartire.'
    );
    const B = (id, label, x, y, bw, bh, act, hint, o = {}) => {
        U.button(id, label, x, y, bw, bh, act, { small: true, ...o });
        U.buttons.at(-1).label = hint;
    };
    const info = S.dockInfo && D.phase === 'attraccato',
        drill = e && chainable(e),
        register = `Registro degli attracchi del taccuino: ${n} ${n === 1 ? 'stazione' : 'stazioni'}.`;
    const cmds = [
        [
            'dock-leave',
            'UNDOCK',
            leaveDock,
            'Il tubo rientra e la nave si allontana di fianco',
            { active: true, disabled: D.phase === 'sgancio' }
        ],
        [
            'dock-info',
            'INFO',
            () => {
                S.dockInfo = !S.dockInfo;
            },
            'Il pannello di quello che succede nella stazione',
            { active: info, disabled: D.phase !== 'attraccato' }
        ],
        drill
            ? [
                  'dock-drill',
                  'ESERCIZI',
                  () => {
                      openCraft(e.id);
                      S.craftModel = e.id;
                      openStationDrill(e);
                  },
                  'Esercizi sulla ricetta di ' + e.name,
                  {}
              ]
            : e
              ? ['dock-catalog', 'CATALOGO', () => openCraft(e.id), 'Apri ' + e.name + ' nel catalogo 3D', {}]
              : null
    ].filter(Boolean);
    if (!mobile) {
        const x = 35,
            hw = Math.min(560, w - 35 - 24 - (info ? 337 : 0)),
            ph = 182,
            y = h - 60 - ph;
        U.panel(x, y, hw, ph, tint, 0.86);
        U.tag(`${CRUISER_NAME} · ${state}`, x + 18, y + 14, C.lime);
        wrapClipText(
            e ? `${D.name}, ${(e.typeName || e.name).toLowerCase()}` : D.name,
            x + 18,
            y + 40,
            hw - 36,
            'mini',
            C.pale,
            1
        );
        [...report, register].forEach((t, i) =>
            wrapClipText(t, x + 18, y + 62 + i * 20, hw - 36, i < 2 ? 'mini' : 'micro', i < 2 ? C.pale : C.muted, 1)
        );
        const cw = (hw - 32 - 6 * (cmds.length - 1)) / cmds.length;
        cmds.forEach(([id, label, act, hint, o], i) =>
            B(id, label, x + 16 + i * (cw + 6), y + ph - 50, cw, 36, act, hint, o)
        );
    } else {
        const y = 196;
        U.panel(18, y, w - 36, 74, tint, 0.84);
        U.tag(`${CRUISER_NAME} · ${state}`, 36, y + 14, C.lime);
        wrapClipText(report[0] || D.name, 36, y + 32, w - 72, 'micro', C.pale, 1);
        wrapClipText(report[1] || register, 36, y + 51, w - 72, 'micro', C.muted, 1);
        const cw = (w - 36 - 4 * (cmds.length - 1)) / cmds.length;
        cmds.forEach(([id, label, act, hint, o], i) => B(id, label, 18 + i * (cw + 4), y + 80, cw, 34, act, hint, o));
    }
    if (info) {
        const F = W.followSubject({ ...S, follow: { kind: 'station', k: D.station } });
        if (F)
            followPanel(
                F,
                tint,
                () => {
                    S.dockInfo = false;
                },
                'Chiudi il pannello della stazione'
            );
    }
}
/** The view of a dock at a polar port (1.102.0): the panel of the cruiser with what the port does now and the
 * commands of the shuttle, and the card of the port, with why it stands over the pole. */
function portDockUI(mobile, tint, D) {
    const w = R.w,
        h = R.h,
        CR = S.cruise,
        sh = CR.shuttle,
        ship = currentShip(),
        system = W.systems[S.system],
        port = system && W.portsFor(system).find(p => p.slot === D.port);
    const unit = data.modules.find(u => u.planetIndex === D.index),
        ships = port ? portTraffic(port, S.time) : [],
        moored = ships.filter(v => v.phase === 'ormeggio').length,
        planet = ships.filter(v => v.kind === 'navetta' && v.moving).length,
        moving = ships.filter(v => v.moving && v.kind !== 'navetta').length;
    const state = sh
            ? sh.mode === 'discesa'
                ? 'shuttle descending'
                : 'shuttle ascending'
            : D.phase === 'attraccato'
              ? 'docked'
              : D.phase === 'aggancio'
                ? 'clamping'
                : 'releasing',
        n = store.data.attracchi.length + store.data.porti.length;
    title(
        levelTrail(selected(), [
            ['CRUISER', null],
            ['PORT', null]
        ]),
        `${CRUISER_NAME} al ${D.name}`,
        mobile
            ? ''
            : sh
              ? 'La camera segue lo shuttle.'
              : 'SHUTTLE porta la nave dell’hangar sul pianeta; UNDOCK o Esc per ripartire.'
    );
    const B = (id, label, x, y, bw, bh, act, hint, o = {}) => {
        U.button(id, label, x, y, bw, bh, act, { small: true, ...o });
        U.buttons.at(-1).label = hint;
    };
    const ready = D.phase === 'attraccato' && !sh,
        info = S.dockInfo && ready;
    const lines = [
        `Sopra il polo nord del pianeta dell’unità ${D.index + 1}${unit ? ', ' + unit.title : ''}`,
        `${moored} navi all’ormeggio · ${moving} in arrivo o in partenza · ${planet} ${planet === 1 ? 'navetta' : 'navette'} verso il pianeta`,
        `Shuttle: ${ship.name} · registro degli attracchi del taccuino: ${n}`
    ];
    const cmds = [
        [
            'dock-leave',
            'UNDOCK',
            leaveDock,
            'Il tubo rientra e la nave si allontana di fianco',
            { active: ready, disabled: !ready && D.phase !== 'aggancio' }
        ],
        [
            'dock-shuttle',
            'SHUTTLE',
            launchShuttle,
            `La nave ${ship.name} scende sul pianeta dalla baia del ${CRUISER_NAME}`,
            { active: ready, disabled: !ready }
        ],
        [
            'dock-ship',
            mobile ? 'SHIP' : 'SHIP · ' + ship.name,
            nextShuttle,
            'La nave seguente dell’hangar per lo shuttle',
            { disabled: !ready }
        ],
        [
            'dock-info',
            'INFO',
            () => {
                S.dockInfo = !S.dockInfo;
            },
            'La scheda del porto',
            { active: info, disabled: !ready }
        ]
    ];
    if (!mobile) {
        const x = 35,
            hw = Math.min(560, w - 35 - 24 - (info ? 337 : 0)),
            ph = 182,
            y = h - 60 - ph;
        U.panel(x, y, hw, ph, tint, 0.86);
        U.tag(`${CRUISER_NAME} · ${state}`, x + 18, y + 14, C.lime);
        lines.forEach((t, i) =>
            wrapClipText(t, x + 18, y + 40 + i * 22, hw - 36, i < 2 ? 'mini' : 'micro', i < 2 ? C.pale : C.muted, 1)
        );
        const cw = (hw - 32 - 6 * (cmds.length - 1)) / cmds.length;
        cmds.forEach(([id, label, act, hint, o], i) =>
            B(id, label, x + 16 + i * (cw + 6), y + ph - 50, cw, 36, act, hint, o)
        );
    } else {
        const y = 196;
        U.panel(18, y, w - 36, 74, tint, 0.84);
        U.tag(`${CRUISER_NAME} · ${state}`, 36, y + 14, C.lime);
        wrapClipText(
            `${moored} all’ormeggio · ${moving} in transito · ${planet} verso il pianeta`,
            36,
            y + 32,
            w - 72,
            'micro',
            C.pale,
            1
        );
        wrapClipText(`Shuttle: ${ship.name}`, 36, y + 51, w - 72, 'micro', C.muted, 1);
        const cw = (w - 36 - 4 * (cmds.length - 1)) / cmds.length;
        cmds.forEach(([id, label, act, hint, o], i) => B(id, label, 18 + i * (cw + 4), y + 80, cw, 34, act, hint, o));
    }
    if (info && port) portCard(mobile, tint, D, port, unit, moored);
}
/** The card of a polar port: its numbers and why it stands over the pole. */
function portCard(mobile, tint, D, port, unit, moored) {
    const w = R.w,
        h = R.h,
        pw = mobile ? w - 36 : 320,
        px = mobile ? 18 : w - 24 - pw,
        py = mobile ? 320 : 110,
        ph = mobile ? h - 320 - 40 : h - 110 - 60;
    U.panel(px, py, pw, ph, tint, 0.92);
    U.tag('Portus Polaris', px + 18, py + 19, tint);
    U.button(
        'port-close',
        'CHIUDI',
        px + pw - 16 - 78,
        py + 11,
        78,
        28,
        () => {
            S.dockInfo = false;
        },
        { small: true }
    );
    U.buttons.at(-1).label = 'Chiudi la scheda del porto';
    let y = py + 50;
    U.text(fit(D.name, pw - 36, 'sub'), px + 18, y, 'sub', C.pale);
    y += 34;
    for (const [l, v] of [
        ['Pianeta', unit ? `Unità ${D.index + 1}, ${unit.title}` : `Unità ${D.index + 1}`],
        ['Altezza sul centro', `${num(port.height, 1)} unità, ${num(port.height / port.planetRadius, 1)} raggi`],
        ['Ormeggi', `10 e il molo del ${CRUISER_NAME}`],
        ['All’ormeggio', `${moored} ${moored === 1 ? 'nave' : 'navi'}`]
    ]) {
        U.text(l, px + 18, y, 'micro', C.muted);
        wrapClipText(v, px + 18 + (pw - 36) * 0.42, y, (pw - 36) * 0.58, 'micro', C.pale, 2);
        y += 34;
    }
    U.tag('Perché sopra il polo', px + 18, y + 6, C.lime);
    y += 32;
    U.wrap(
        'Un corpo in orbita gira in un piano che passa per il centro del pianeta, e così taglia due volte a ogni giro il piano dell’equatore, dove girano le stazioni del pianeta. Il porto resta invece sopra il polo nord: la spinta continua dei suoi motori bilancia l’attrazione del pianeta.',
        px + 18,
        y,
        pw - 36,
        C.muted,
        21,
        9,
        'mini'
    );
}

/** The hangar (1.99.0, src/craft/hangar.js): the three ships of the explorer, the one chosen turning in front of the
 * planet (src/scene/world.js, drawHangar), with what it is and how it would fly on this planet. */
function toggleHangar() {
    S.hangar = S.hangar ? null : { pick: currentShip().key };
    if (S.hangar) Object.assign(S, { physicsFor: null, expeditionsFor: null });
}
function useShip(key) {
    const ship = setShip(key);
    store.data.preferences.ship = ship.key;
    store.save();
    // A ship left on this planet stays in the hangar: the new one comes down to the pad at the next landing.
    if (S.lander && !S.flight) {
        S.lander = null;
        S.landerPose = null;
    }
    say(`Nave ${ship.name} pronta, ${ship.role}. ${ship.text}`);
}
function hangarPanel(m, mobile) {
    const w = R.w,
        h = R.h,
        px = mobile ? 18 : w - 370,
        pw = mobile ? w - 36 : 334,
        py = mobile ? h - 372 : 247,
        ph = mobile ? 276 : h - 337,
        H = S.hangar,
        ship = shipOf(H.pick),
        inUse = currentShip().key === ship.key;
    U.panel(px, py, pw, ph, C.cyan, 0.92);
    U.tag(`Hangar · ${SHIPS.length} navi dell’esploratore`, px + 20, py + 19, C.cyan);
    const bw = (pw - 40 - 16) / 3;
    SHIPS.forEach((s, k) => {
        U.button(
            'hangar-' + s.key,
            s.name.toUpperCase(),
            px + 20 + k * (bw + 8),
            py + 40,
            bw,
            32,
            () => {
                H.pick = s.key;
            },
            { small: true, active: H.pick === s.key }
        );
        U.buttons.at(-1).label = `${s.name}, ${s.role}`;
    });
    U.text(`${ship.name} · ${ship.role}${inUse ? ' · in uso' : ''}`, px + 20, py + 84, 'mini', C.lime);
    let y = py + 106;
    const lines = mobile ? 2 : 4;
    wrapClipText(ship.text, px + 20, y, pw - 40, 'micro', C.pale, lines);
    y += lines * 18 + 10;
    // How it would fly on this planet: the model of the planet times the handling of the ship.
    const M = modelOf(S.selected, ship),
        km = (scanReach(1000, ship.handling.scan) / 1000).toFixed(1).replace('.', ',');
    const rows = [
        ['Velocità massima', `${Math.round(M.top)} m/s`],
        ['Afterburner', `${Math.round(M.boost)} m/s`],
        ['Virate', `${num(M.yaw, 2)} rad/s`],
        ['Motori di sostegno', `${Math.round(M.hover)} m/s`],
        ['Scanner da 1 km di quota', `${km} km`]
    ];
    if (!mobile) {
        U.text('Su questo pianeta', px + 20, y, 'micro', C.amber);
        y += 22;
    }
    const shown = mobile ? rows.filter((_, k) => k !== 1 && k !== 3) : rows,
        room = py + ph - (mobile ? 50 : 56) - y,
        n = Math.max(0, Math.min(shown.length, Math.floor(room / 20)));
    shown.slice(0, n).forEach(([a, b], k) => {
        U.text(a, px + 20, y + k * 20, 'micro', C.muted);
        U.text(b, px + pw - 20, y + k * 20, 'micro', C.pale, { align: 'right' });
    });
    const cw = (pw - 40 - 8) / 2,
        by = py + ph - (mobile ? 44 : 50);
    U.button('hangar-use', inUse ? 'IN USE ✓' : 'USE THIS SHIP', px + 20, by, cw, 36, () => useShip(ship.key), {
        small: mobile,
        active: !inUse,
        disabled: inUse || !!S.flight
    });
    U.buttons.at(-1).label = `Usa ${ship.name} per volare sui pianeti`;
    U.button(
        'hangar-close',
        'CHIUDI',
        px + 28 + cw,
        by,
        cw,
        36,
        () => {
            S.hangar = null;
        },
        { small: mobile }
    );
    U.buttons.at(-1).label = 'Chiudi l’hangar';
}
function orbitPanel(m, mobile) {
    const w = R.w,
        h = R.h;
    // On phones the panel ends above the bottom buttons.
    const px = mobile ? 18 : w - 370,
        pw = mobile ? w - 36 : 334,
        py = mobile ? h - 372 : 247,
        ph = mobile ? 276 : h - 337;
    U.panel(px, py, pw, ph, sectorColors[m.sector], 0.76);
    U.tag(sectors[m.sector] + ' · ' + areaOf(S.selected).name, px + 20, py + 19, sectorColors[m.sector]);
    wrapClipText(m.title, px + 20, py + 50, pw - 40, 'sub', C.pale, 2);
    U.text(coverage(m), px + 20, py + 100, 'mini', C.lime);
    if (!mobile) {
        const room = ph - 110 - 48 - 139,
            lines = Math.max(1, Math.min(5, Math.floor((room - 64) / 25)));
        wrapClipText(m.description, px + 20, py + 139, pw - 40, 'body', C.muted, lines);
        const y = py + 139 + lines * 25 + 10;
        const entry = worldEntry(m.id);
        if (entry && y + 70 < py + ph - 158) {
            U.text('Fenomeno del pianeta', px + 20, y, 'mini', C.amber);
            wrapClipText(
                entry.phenomenon +
                    (entry.status === 'prototipo' ? ': scendi in superficie per vederlo.' : ': in preparazione.'),
                px + 20,
                y + 22,
                pw - 40,
                'micro',
                C.muted,
                2
            );
        } else if (y + 54 < py + ph - 158) {
            U.text('NELL’UNITÀ', px + 20, y, 'mini', C.amber);
            wrapClipText(
                'Lezione su tre livelli · laboratorio · quattro domande · fonti',
                px + 20,
                y + 22,
                pw - 40,
                'micro',
                C.muted,
                2
            );
        }
    }
    // The expeditions of the planet: exercises of the chapter, or questions of the mathematics path.
    const done = expeditionsOf(S.selected).filter(x => x.done).length,
        open = expeditionsOf(S.selected).filter(x => x.kind !== 'attesa').length;
    U.button(
        'expeditions',
        `SPEDIZIONI · ${done} DI ${open}`,
        px + 18,
        mobile ? py + 124 : py + ph - 158,
        pw - 36,
        mobile ? 34 : 38,
        () => Object.assign(S, { expeditionsFor: S.selected, physicsFor: null }),
        { small: mobile }
    );
    U.buttons.at(-1).label = `Apri le spedizioni del pianeta: ${done} completate su ${open}`;
    buttonsModule(m, px + 18, py + ph - 110, pw - 36);
}
function surfaceUI() {
    const w = R.w,
        h = R.h,
        mobile = w < 850,
        m = selected(),
        tint = sectorColors[m.sector];
    markLanded(S.selected);
    titleFade();
    titleShade();
    if (S.explore && exploreReady()) {
        exploreUI(m, mobile);
        return;
    }
    worldPanel(m, mobile);
    title(
        levelTrail(m, [['SUPERFICIE', null]]),
        m.title,
        mobile && pilotWorld(m.id) ? '' : 'Quattro stazioni, una per ogni attività dell’unità.'
    );
    const names = ['Stazione della lezione', 'Laboratorio', 'Stazione di verifica', 'Stazione dei collegamenti'],
        short = ['Lezione', 'Laboratorio', 'Verifica', 'Collegamenti'];
    const desc = [
        'La spiegazione su tre livelli: Base, Applica, Approfondisci.',
        'Prevedi, cambia i parametri e confronta due esperimenti.',
        'Quattro domande con la spiegazione di ogni risposta.',
        'Le unità collegate e le fonti per approfondire.'
    ];
    const stages = [0, 2, 4, 5];
    const px = mobile ? 18 : w - 353,
        pw = mobile ? w - 36 : 320,
        py = mobile ? h - 304 : 258,
        ph = mobile ? 220 : 300;
    U.panel(px, py, pw, ph, tint, 0.78);
    // A station counts as done once the unit has moved past its phase, or the unit is complete.
    const record = store.data.courses?.[m.id],
        done = i => !!(record?.completedAt || (record?.stage ?? 0) > stages[i]);
    U.tag('Stazione ' + (S.station + 1) + ' di 4' + (done(S.station) ? ' · fatta' : ''), px + 18, py + 20, tint);
    wrapClipText(names[S.station], px + 18, py + 52, pw - 36, 'sub', C.pale, 2);
    wrapClipText(desc[S.station], px + 18, py + 112, pw - 36, 'body', C.muted, 3);
    U.button(
        'enter-station',
        'APRI QUESTA ATTIVITÀ',
        px + 16,
        py + ph - 55,
        pw - 32,
        40,
        () => {
            if (m.curriculum) openCourse(m.id, stages[S.station]);
            else openTheory(m.id);
        },
        { active: true }
    );
    if (!mobile)
        for (const p of W.projections) {
            if (p.type !== 'station' || !Number.isFinite(p.x)) continue;
            const label = (done(p.index) ? '✓ ' : '') + short[p.index],
                on = p.index === S.station || U.hover === 'station-' + p.index,
                tw = on ? R.textWidth(label, 'mini') + 44 : 30,
                x = p.x + 16,
                y = p.y - 16;
            R.roundRect(x, y, tw, 30, 15, color(T.bg, 0.9), on ? tint : color(T.line, 1));
            R.roundRect(x + 4, y + 4, 22, 22, 11, on ? tint : color(T.raised, 1));
            U.text(String(p.index + 1), x + 15, y + 8, 'micro', on ? color(T.ink) : C.pale, { align: 'center' });
            if (on) U.text(label, x + 32, y + 7, 'mini', C.pale);
        }
    // On narrow phones (1.93.0) the four stations get narrower, so that ORBITA stays inside the screen.
    const sw = mobile ? Math.min(55, (w - 35 - 18 - 65 - 4 * 8) / 4) : 124,
        bxo = 35 + 4 * (sw + 8);
    U.button(
        'back-planet',
        mobile ? 'ORBITA' : 'TORNA AL PIANETA',
        mobile ? bxo : 35 + 4 * (sw + 8) + 12,
        h - 86,
        mobile ? Math.max(65, w - 18 - bxo) : 190,
        36,
        () => route('orbit'),
        { small: mobile }
    );
    // Between 850 and 1000 pixels (1.93.0) the exploration and the map of the zone sit side by side under the panel
    // of the station, where they cover neither the panel nor the row of the stations.
    const under = !mobile && w < 1000 && h >= py + ph + 52 + 86,
        uw = (pw - 8) / 2;
    if (exploreReady())
        U.button(
            'explore-start',
            mobile ? 'ESPLORA' : under ? 'ESPLORA' : 'ESPLORA IL PIANETA',
            mobile ? px + pw - 104 : under ? px : Math.min(773, w - 220),
            mobile ? py + 10 : under ? py + ph + 8 : w < 1000 ? h - 132 : h - 86,
            mobile ? 90 : under ? uw : 200,
            mobile ? 28 : 36,
            startExplore,
            { small: mobile }
        );
    // The map of the zone (1.75.0): the explorer boards the ship and lands where it is chosen.
    // The teaching modules of the planet (1.82.0): inside the panel of the stations, above the phone panel.
    const shelf = moduleShelf?.planet(m.id);
    if (shelf) {
        U.button(
            'modules',
            mobile ? 'MODULI' : `MODULI DEL PIANETA · ${shelf.moduli.length}`,
            mobile ? px + pw - 186 : px + 16,
            mobile ? py - 40 : py + ph - 101,
            mobile ? 90 : pw - 32,
            mobile ? 30 : 38,
            () => moduleShelf.showList(m.id),
            { small: mobile }
        );
        U.buttons.at(-1).label = `Apri l’elenco dei ${shelf.moduli.length} moduli didattici del pianeta`;
    }
    // The signals of the teaching modules (1.91.0): how many places of the zone hold modules, and the way to follow them.
    const sigs = (S.moduleSignals || []).filter(g => g.type !== 'base'),
        left = sigs.filter(g => !g.done).length;
    if (!mobile && sigs.length && exploreReady()) {
        // Between the title and the panel of the station; on narrow screens the words take a third line.
        const bx = 35,
            by = 228,
            bw = Math.min(520, w - 35 - 353 - 24),
            words = left
                ? `${left} ${left === 1 ? 'luogo della zona ha moduli' : 'luoghi della zona hanno moduli'} da leggere: esplorando, li segnano colonne di luce dorata.`
                : `I moduli dei ${sigs.length} luoghi della zona sono letti: colonne chiare ne segnano i luoghi.`,
            lines = Math.min(3, Math.max(2, R.multilineCount(words, bw - 190, 'micro')));
        U.panel(bx, by, bw, 60 + 18 * (lines - 1), MODULE_TINT, 0.88);
        U.tag('Segnali dei moduli', bx + 16, by + 14, MODULE_TINT);
        wrapClipText(words, bx + 16, by + 36, bw - 190, 'micro', C.pale, lines);
        U.button(
            'follow-signals',
            left ? 'SEGUI I SEGNALI' : 'ESPLORA',
            bx + bw - 164,
            by + 22,
            148,
            36,
            followSignals,
            { active: !!left }
        );
        U.buttons.at(-1).label = left
            ? 'Esplora la zona rivolto verso il luogo più vicino con un modulo da leggere'
            : 'Esplora la zona';
    } else if (sigs.length && exploreReady() && left) {
        // On phones a single button, marked in gold, beside MODULI.
        const bx = px,
            by = py - 40,
            bw = Math.min(168, pw - 196),
            bh = 30;
        U.button('follow-signals', `SEGNALI · ${left}`, bx, by, bw, bh, followSignals, { small: true });
        U.buttons.at(-1).label =
            `${left} ${left === 1 ? 'luogo della zona ha moduli' : 'luoghi della zona hanno moduli'} da leggere: esplora la zona rivolto verso il più vicino`;
        R.roundRect(bx + 7, by + bh / 2 - 7, 4, 14, 2, MODULE_TINT);
    }
    if (exploreReady() && S.lander) {
        U.button(
            'zone-map',
            mobile ? 'MAPPA' : under ? 'MAPPA' : 'MAPPA DELLA ZONA',
            mobile ? px + pw - 90 : under ? px + uw + 8 : w >= 1201 ? 981 : Math.min(773, w - 220),
            mobile ? py - 40 : under ? py + ph + 8 : w < 1000 ? h - 178 : w >= 1201 ? h - 86 : h - 132,
            mobile ? 90 : under ? uw : 200,
            mobile ? 30 : 36,
            openZoneMap,
            { small: mobile }
        );
        U.buttons.at(-1).label = 'Apri la mappa della zona e scegli dove atterrare con la nave';
    }
    for (let i = 0; i < 4; i++)
        U.button(
            'station-' + i,
            mobile ? String(i + 1) : i + 1 + ' · ' + short[i],
            35 + i * (sw + 8),
            h - 86,
            sw,
            36,
            () => (S.station = i),
            { active: S.station === i }
        );
    zoneMapUI(mobile);
}
/** Identifier of the model of an exploration entry in the catalogue (1.69.0): the species, or the first
 * building of the colony or of the village; places have none. */
function entryModel(e) {
    const rec = worldIndex?.planets?.[S.selected];
    if (!rec || !e) return null;
    if (e.type === 'species') return `m${S.selected}-${e.data.id}`;
    if (e.type !== 'settlement') return null;
    return e.data.kind === 'colonia'
        ? rec.t[0]
            ? `m${S.selected}-c-${rec.t[0]}`
            : null
        : rec.v?.t[0]
          ? `m${S.selected}-v-${rec.v.t[0]}`
          : null;
}
/** Where the joystick of the explorer is drawn (1.68.0): on phones while the card is closed, and on wide
 * screens once a touch has been seen. */
function stickZone() {
    // The cruiser (1.100.0) is steered with the same stick on touch screens.
    if (S.scene === 'system' && S.cruise)
        return !moored() && (S.touch || R.w < 850)
            ? { x: 96, y: R.h - (R.w < 850 ? 150 : 140 + CRUISE_PH), r: 60 }
            : null;
    if (S.scene !== 'surface' || !S.explore || !S.avatar) return null;
    // In flight (1.96.0) the stick steers the ship, on every touch screen.
    if (S.flight) return S.touch || R.w < 850 ? { x: 96, y: R.h - (R.w < 850 ? 150 : 140 + PLANCIA_H), r: 60 } : null;
    const mobile = R.w < 850;
    if (mobile ? S.exploreCard || S.groundFollow : !S.touch) return null;
    return mobile
        ? R.h < 700
            ? { x: 92, y: R.h - 160, r: 48 }
            : { x: 92, y: R.h - 196, r: 56 }
        : { x: 95, y: R.h - 126 - PLANCIA_H - 80, r: 56 };
}
function moveStick(x, y) {
    const z = stickZone();
    if (!z || !stick) return;
    let dx = (x - z.x) / z.r,
        dy = (y - z.y) / z.r;
    const m = Math.hypot(dx, dy);
    if (m > 1) {
        dx /= m;
        dy /= m;
    }
    stick.v = [dx, dy];
    stick.push = Math.min(1, m);
}
/** The subject «Che cosa succede» of the jump of the explorer (src/craft/succede.js). */
function jumpSubject() {
    const A = S.avatar,
        g = W.surface?.genome?.gravity;
    if (!A || !g) return null;
    return {
        ground: true,
        kind: 'salto',
        name: 'Il salto dell’esploratore',
        label: 'Stessa spinta, gravità diversa',
        gravity: g,
        g0: G0,
        speed: JUMP,
        earth: (JUMP * JUMP) / (2 * G0),
        last: A.last,
        jumps: A.jumps,
        pack: { ...packOf(g), last: A.packLast || 0 }
    };
}
/** The base of the landing site: the middle of the four stations. */
// In a wild region of the planet (1.96.0) the base lies far away on the plane of the region, where the compass points.
const baseOf = () => {
    if (W?.surface?.region)
        return onPlane(globeRegion(S.selected, W.surface.region), globeRegion(S.selected, 'base').dir) || [0, 0];
    const st = W.surface?.stations || [];
    return st.length
        ? [st.reduce((a, s) => a + s.position[0], 0) / st.length, st.reduce((a, s) => a + s.position[2], 0) / st.length]
        : [14, 28];
};
/** Quick travel back to the base (1.70.0), from anywhere in the zone of the landing site. */
function goBase() {
    if (wildRegion()) {
        stopExplore();
        return;
    }
    const A = S.avatar,
        env = W.explorerEnv?.();
    if (!A || !env) return;
    const b = baseOf();
    if (travelTo(A, b[0], b[1], env, A.mode === 'rover' ? 12 : 8)) {
        S.exploreGoal = null;
        S.chaseYaw = S.yaw;
        say('Di ritorno alla base.');
    }
}
/** The ship of the explorer (1.75.0, src/worlds/lander.js). Each time the surface is reached from space it comes
 * down on the pad of the base; it stays where it lands while the planet is open. The explorer boards it to fly to
 * another point of the zone, chosen on the map of the zone, or back to the orbit. S.lander holds the flight, from
 * which landerTick makes, at every frame, the pose that the scene draws (S.landerPose) and, during the flights the
 * explorer makes, the camera that follows them (S.landerView). */
function arrival(s) {
    const pad = s.pad,
        b = baseOf(),
        at = pad ? [pad.x, pad.z] : [b[0] - 90, b[1] - 120],
        h = Math.atan2(at[0] - b[0], at[1] - b[1]);
    const P = landingSpot(s, at[0], at[1], h, 260);
    if (!P) return null;
    return {
        planet: S.selected,
        x: P.x,
        z: P.z,
        h: P.h,
        pose: P,
        phase: S.paused ? 'parked' : 'descent',
        t0: Date.now(),
        then: null,
        cam: false
    };
}
const turnTo = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(b - a));
function landerTick() {
    const s = W?.surface;
    // A wild region of the planet (1.96.0) has no stations: the ship is there because it flew there.
    if (S.scene !== 'surface' || !exploreReady() || !s.heightAt || (!s.stations?.length && !s.region)) {
        S.landerPose = null;
        S.landerView = null;
        return;
    }
    // The flight from the orbit (1.96.0, VOLA): the ship comes in high over the base, already under the pilot's hands.
    if (S.pendingFlight === S.selected && !s.region && S.avatar) {
        S.pendingFlight = null;
        S.lander = flightFromOrbit(s);
    }
    let L = S.lander;
    if (!L || L.planet !== S.selected || (L.region || 'base') !== (S.region || 'base'))
        L = S.lander = s.region ? null : arrival(s);
    if (!L) {
        S.landerPose = null;
        S.landerView = null;
        return;
    }
    const now = Date.now(),
        g = s.genome.gravity;
    if (L.phase === 'pilot') {
        flightTick(L, s);
        return;
    }
    if (L.phase === 'cruise') {
        const C = L.cruise,
            u = (now - L.t0) / 1000 / C.seconds,
            p = cruiseAt(C, u),
            q = cruiseAt(C, u + 0.02 / C.seconds),
            k = Math.min(1, u / 0.35),
            h = L.h + turnTo(L.h, C.h) * k * k * (3 - 2 * k);
        S.landerPose = {
            planet: L.planet,
            x: p[0],
            y: p[1],
            z: p[2],
            h,
            legs: 0,
            ramp: 0,
            open: 0,
            thrust: 1.05,
            dust: 0,
            drop: L.pose.drop,
            height: p[1] - s.heightAt(p[0], p[2]),
            speed: (q[1] - p[1]) / 0.02,
            run: Math.hypot(q[0] - p[0], q[2] - p[2]) / 0.02,
            left: Math.hypot(C.to[0] - p[0], C.to[2] - p[2])
        };
        // The plants and animals of a wild region (1.96.0) are placed as the ship starts its descent there.
        if (u >= 1) {
            Object.assign(L, {
                x: C.to[0],
                z: C.to[2],
                h: C.h,
                pose: C.pose,
                phase: 'descent',
                t0: now,
                then: 'explore',
                cruise: null
            });
            if (s.region) W.populateRegion();
        }
    } else {
        const st = (L.state = landerState(L, now, g)),
            P = L.pose;
        S.landerPose = {
            planet: L.planet,
            x: L.x,
            y: P.y + st.height,
            z: L.z,
            h: L.h,
            legs: st.legs,
            ramp: P.ramp,
            open: st.ramp,
            thrust: st.thrust,
            dust: st.dust,
            drop: P.drop,
            dustAt: [L.x, P.y, L.z],
            height: st.height,
            speed: st.speed,
            run: 0
        };
        if (st.done) landerDone(L, now, s);
    }
    S.landerView = S.explore && L.cam && S.lander ? landerView(L, s) : null;
}
/** End of a phase: after a descent the ship stands on the ground and the explorer walks down the ramp; after a
 * climb it flies to the point chosen, or the view goes back to the orbit. */
function landerDone(L, now, s) {
    if (L.phase === 'descent') {
        const rec = (store.data.explore[String(L.planet)] ||= { s: [], l: [] });
        rec.t = (rec.t || 0) + 1;
        rec.at = new Date().toISOString();
        store.save();
        L.phase = 'parked';
        delete L.dropH;
        delete L.dropT;
        if (L.then === 'explore') leaveShip(L);
        L.then = null;
        L.cam = false;
    } else if (L.phase === 'ascent' && L.then === 'pilot') {
        startFlight(L);
    } else if (L.phase === 'ascent' && L.then === 'orbit') {
        // Out of the atmosphere (1.95.0): since 1.98.0 the orbit opens under the last image of the climb (toOrbit).
        S.orbitAsk = { planet: L.planet };
    } else if (L.phase === 'ascent' && L.then === 'hop') {
        const D = L.to,
            from = [L.x, L.pose.y + L.state.height, L.z],
            to = [D.x, D.y + DESCENT.metres * METRE, D.z];
        L.cruise = {
            from,
            to,
            v0: L.state.speed,
            v1: -descentSpeed(),
            seconds: cruiseSeconds(Math.hypot(to[0] - from[0], to[2] - from[2])),
            h: D.h,
            pose: D
        };
        L.phase = 'cruise';
        L.t0 = now;
    }
}
/** The camera of the flights: on the ground beside the ship for the climb and the descent, looking up at it,
 * and behind it during the flight. */
function landerView(L, s) {
    const P = S.landerPose;
    if (!P) return null;
    if (L.phase === 'cruise') {
        const C = L.cruise,
            dx = C.to[0] - C.from[0],
            dz = C.to[2] - C.from[2],
            n = Math.hypot(dx, dz) || 1,
            bx = dx / n,
            bz = dz / n;
        return {
            key: 'volo',
            eye: [P.x - bx * 85 + bz * 28, P.y + 32, P.z - bz * 85 - bx * 28],
            target: [P.x + bx * 20, P.y + 2, P.z + bz * 20],
            fov: 0.74
        };
    }
    const rx = Math.cos(L.h),
        rz = -Math.sin(L.h),
        fx = Math.sin(L.h),
        fz = Math.cos(L.h),
        gx = L.x + rx * 64 + fx * 34,
        gz = L.z + rz * 64 + fz * 34,
        gy = Math.max(s.heightAt(gx, gz), s.seaY ?? -99) + 6;
    return {
        key: L.phase === 'ascent' ? 'salita' : 'discesa',
        eye: [gx, gy, gz],
        target: [L.x, Math.min(P.y + 8, gy + 240), L.z],
        fov: 0.8
    };
}
/** The explorer walks down the ramp and on past the stern, then turns to look at the ship; the rover parks beside it. */
function leaveShip(L) {
    const A = S.avatar,
        env = W.explorerEnv?.();
    if (!A || !env) return;
    A.aboard = false;
    A.mode = 'piedi';
    const e = L.pose.end,
        bx = -Math.sin(L.h),
        bz = -Math.cos(L.h);
    // The rover travels in the hold (1.96.0): after a flight to another region it is parked again beside the ship.
    if (!A.rover) A.rover = newExplorer(e[0], e[2], L.h, env, 9).rover;
    // It walks on while the ground is free and has no step higher than 0.9 units, at most 14 units.
    let out = [e[0], e[2]];
    for (let d = 1; d <= 14; d++) {
        const x = e[0] + bx * d,
            z = e[2] + bz * d;
        if (
            env.blocked(x, z) ||
            Math.abs(env.ground(x, z) - env.ground(...out)) > 0.9 ||
            (env.sea !== null && env.ground(x, z) < env.sea)
        )
            break;
        out = [x, z];
    }
    if (!travelTo(A, out[0], out[1], env, 0)) travelTo(A, e[0], e[2], env, 0);
    A.h = A.cam = Math.atan2(-(L.z - A.z), L.x - A.x);
    S.exploreFocus = [A.x, A.z];
    S.chaseYaw = S.yaw;
    S.exploreGoal = null;
    say(`${SHIP_NAME} a terra: l’esploratore scende dalla rampa.`);
}
/** The explorer boards the ship, which takes off for the orbit (then 'orbit') or for the pose `dest` (then 'hop'). */
function board(then, dest = null) {
    const L = S.lander;
    if (!L || L.phase !== 'parked') return false;
    const A = S.avatar;
    if (A) Object.assign(A, { aboard: true, x: L.x, z: L.z, speed: 0, vy: 0 });
    Object.assign(L, { phase: 'ascent', t0: Date.now(), then, to: dest, cam: true });
    Object.assign(S, { exploreGoal: null, scanTarget: null, scanInfo: null, groundFollow: null });
    return true;
}
/** Distance of the explorer from the end of the ramp of a ship standing on the ground, or null. */
const shipGap = () => {
    const A = S.avatar,
        L = S.lander;
    return A && !A.aboard && L?.phase === 'parked' && L.planet === S.selected
        ? Math.hypot(A.x - L.pose.end[0], A.z - L.pose.end[2])
        : null;
};
/** The button of the ship: DECOLLA by the ramp, otherwise NAVE, a quick travel to the ramp. */
function shipAction() {
    const A = S.avatar,
        L = S.lander,
        gap = shipGap(),
        env = W.explorerEnv?.();
    if (!A || !L || A.aboard || !env) return;
    if (L.phase !== 'parked') {
        say('La nave sta ancora atterrando.');
        return;
    }
    if (gap < BOARD) {
        board('orbit');
        say(`Decollo: i motori danno una spinta doppia del peso e la ${SHIP_NAME} sale verso l’orbita.`);
        return;
    }
    if (travelTo(A, L.pose.end[0], L.pose.end[2], env, 3)) {
        S.exploreGoal = null;
        S.chaseYaw = S.yaw;
        say('Di ritorno alla nave.');
    }
}
const shipLabel = () => {
    const g = shipGap();
    return g !== null && g < BOARD ? 'TAKE OFF' : 'SHIP';
};
/** The flight of the ship over the whole planet (1.96.0, src/worlds/flight.js, src/worlds/globe.js). PILOTA takes off
 * with the pilot at the controls; VOLA, from the orbit, brings the ship in high over the base. The ship flies over the
 * region whose plane draws the ground: when it passes into the next region, the zone and the ground of that region
 * are prepared round the point ahead of it and the flight goes on on its plane. ATTERRA chooses a point where the
 * ship can land near the point below it, in the region that holds it, and the ship comes down there; ORBITA climbs to
 * the ceiling and leaves for the orbit. */
const flightEnv = s => ({
    ground: (x, z) => s.heightAt(x, z),
    sea: s.seaY,
    gravity: s.genome.gravity,
    model: modelOf(s.index)
});
/** The flight by the planet (1.98.0, src/worlds/flight.js): the density of the air at the surface from the pressure,
 * the temperature and the carbon dioxide of the card of the planet (src/worlds/planet-physics.js), and the model of
 * the flight from it and from the gravity; made once a planet. */
const models = new Map();
function modelOf(i, ship = currentShip()) {
    const key = i + ':' + ship.key;
    if (models.has(key)) return models.get(key);
    // Since 1.99.0 the handling of the ship of the hangar (src/craft/hangar.js) multiplies the model of the planet.
    const p = planetPhysics()[i],
        g = planetGenomes()[i],
        rho = p && !p.exosphere ? airDensity(p.pressure, p.ts, p.co2Share) : 0,
        M = flightModel(g.gravity, rho, ship.handling);
    models.set(key, M);
    return M;
}
/** One number in Italian with `d` decimals at most. */
const num = (v, d = 1) => (Math.round(v * 10 ** d) / 10 ** d).toLocaleString('it-IT');
/** What the air and the gravity of the planet make of the flight, said when the pilot takes the controls. */
function flightText(i) {
    const M = modelOf(i),
        hover = `motori di sostegno fino a ${Math.round(M.hover)} m/s con gravità ${num(M.gravity, 2)} g.`;
    if (!M.rho)
        return `Senz’aria la nave vira con i soli propulsori di assetto, più lenta e senza inclinarsi; velocità massima ${Math.round(M.top)} m/s, ${hover}`;
    return `Aria di ${num(M.rho, M.rho < 0.1 ? 3 : 2)} kg/m³, ${num(M.rho / RHO_EARTH, M.rho < 0.1 ? 2 : 1)} volte quella della Terra: velocità massima ${Math.round(M.top)} m/s, ${Math.round(M.boost)} con l’afterburner; ${hover}`;
}
/** A ship that takes off (board 'pilot') hands its controls to the pilot at the end of its climb. */
function startFlight(L) {
    const st = L.state || { height: 0, speed: 0 },
        F = newFlight(L.x, L.pose.y + st.height, L.z, L.h);
    F.vy = st.speed / METRE;
    F.throttle = 0.35;
    Object.assign(L, { phase: 'pilot', cam: true, then: null, region: S.region || 'base' });
    S.flight = { F, focus: [F.x, F.z], over: st.height, leaving: false, next: null, wantLand: false };
    say(`${SHIP_NAME} ai tuoi comandi. ${flightText(S.selected)}`);
}
/** The ship over the base, 1 km high and 1,5 km away, facing the stations, for the flight from the orbit. Since
 * 1.98.0 it gets there from space: it meets the air at SPACE, ENTRY.back units farther from the base along the same
 * line, and comes down on the autopilot along entryPath in ENTRY.seconds, braking from ENTRY.speed to ENTRY.end
 * metres a second; any control gives it to the pilot at once. */
const ENTRY = Object.freeze({ seconds: 15, back: 5000, speed: 1100, end: 160, pitch: -0.35 });
function flightFromOrbit(s) {
    const b = baseOf(),
        a = 2.3,
        x = b[0] + Math.cos(a) * 950,
        z = b[1] + Math.sin(a) * 950,
        h = Math.atan2(b[0] - x, b[1] - z),
        y = Math.max(s.heightAt(x, z), s.seaY ?? -99) + 640;
    const F = newFlight(x, y, z, h);
    F.speed = 120;
    F.throttle = 0.55;
    if (S.avatar) Object.assign(S.avatar, { aboard: true, x, z, speed: 0, vy: 0 });
    const FL = (S.flight = { F, focus: [x, z], over: 640, leaving: false, next: null, wantLand: false });
    if (motionReduced()) say(`${SHIP_NAME} in volo sopra la base. ${flightText(S.selected)}`);
    else {
        const from = [x - Math.sin(h) * ENTRY.back, SPACE - 50, z - Math.cos(h) * ENTRY.back],
            c = Math.cos(ENTRY.pitch),
            v0 = [Math.sin(h) * c, Math.sin(ENTRY.pitch), Math.cos(h) * c].map(v => v * ENTRY.speed * METRE),
            v1 = [Math.sin(h), 0, Math.cos(h)].map(v => v * ENTRY.end * METRE);
        FL.entry = { path: entryPath(from, [x, y, z], v0, v1, ENTRY.seconds), t0: Date.now() };
        Object.assign(F, { x: from[0], y: from[1], z: from[2], speed: ENTRY.speed });
        say(
            modelOf(S.selected).rho
                ? `Rientro a ${ENTRY.speed.toLocaleString('it-IT')} m/s: l’aria davanti al muso si scalda e frena la nave fin sopra la base. Un comando qualsiasi la passa a te.`
                : `Discesa senz’aria: la nave frena con i motori fin sopra la base. Un comando qualsiasi la passa a te.`
        );
    }
    return {
        planet: S.selected,
        x,
        z,
        h,
        pose: { y, drop: [0, 0, 0, 0], end: [x, y, z], ok: true },
        phase: 'pilot',
        t0: Date.now(),
        then: null,
        cam: true,
        region: 'base'
    };
}
/** One frame of the way down from space: the ship follows the path; at its end, or at the first control of the
 * pilot, the flight is in the pilot's hands. */
function entryStep(FL) {
    const E = FL.entry,
        F = FL.F,
        u = (Date.now() - E.t0) / 1000 / E.path.T,
        p = E.path.at(u),
        v = E.path.velocity(u),
        hv = Math.hypot(v[0], v[2]);
    Object.assign(F, {
        x: p[0],
        y: p[1],
        z: p[2],
        h: Math.atan2(v[0], v[2]),
        pitch: Math.atan2(v[1], hv),
        roll: 0,
        speed: Math.hypot(v[0], v[1], v[2]) / METRE,
        vy: 0,
        yawRate: 0,
        warn: false
    });
    if (u >= 1) endEntry(FL, false);
}
function endEntry(FL, pilot) {
    const F = FL.F;
    FL.entry = null;
    F.throttle = 0.55;
    if (!pilot) {
        F.pitch = 0;
        F.speed = Math.min(F.speed, modelOf(S.selected).top);
    }
    say(`${SHIP_NAME} ai tuoi comandi${pilot ? '' : ' sopra la base'}. ${flightText(S.selected)}`);
}
/** One frame of the flight: the controls (keys, the pointer dragged on the view, the stick on touch screens and the
 * buttons of the panel), the step of the flight, the pose of the ship, the camera behind it and the regions. */
function flightTick(L, s) {
    const FL = S.flight;
    if (!FL) {
        L.phase = 'parked';
        return;
    }
    const F = FL.F,
        env = flightEnv(s),
        dt = Math.min(0.05, (S.lastFrameMs || 16) / 1000),
        key = c => held.has(c);
    const steer = S.steer || (stick && stick.push > 0.08 ? stick.v : [0, 0]);
    const input = {
        turn: (key('a') || key('arrowleft') ? 1 : 0) - (key('d') || key('arrowright') ? 1 : 0) - steer[0],
        climb: (key('arrowup') ? 1 : 0) - (key('arrowdown') ? 1 : 0) - steer[1],
        throttle: F.throttle + ((key('w') ? 1 : 0) - (key('s') ? 1 : 0)) * dt * 0.6,
        boost: key('shift') || S.boostHeld != null,
        brake: key(' ') || S.brakeHeld != null
    };
    if (FL.leaving) Object.assign(input, { climb: 1, boost: true, brake: false, turn: 0 });
    // Leaving (1.98.0) the ship climbs to the edge of space with the afterburner of the way up.
    if (FL.leaving) Object.assign(env, { ceiling: SPACE, model: { ...env.model, boost: 1200, boostAccel: 140 } });
    if (FL.entry && !FL.leaving && (input.turn || input.climb || key('w') || key('s') || input.boost || input.brake))
        endEntry(FL, true);
    let ev = [];
    if (FL.entry) entryStep(FL);
    else ev = stepFlight(F, input, dt, env);
    if (FL.leaving && (ev.includes('tetto') || F.y >= SPACE - 2)) {
        leaveForOrbit();
        return;
    }
    if (ev.includes('terreno') && Date.now() - (FL.scraped || 0) > 5000) {
        FL.scraped = Date.now();
        say('La nave sfiora il terreno: tira su il muso.');
    }
    const ground = Math.max(s.heightAt(F.x, F.z), s.seaY ?? -99),
        v = F.speed * METRE,
        hover = F.speed < FLY.slow && !FL.entry;
    S.landerPose = {
        planet: L.planet,
        flight: true,
        plasma: plasmaOf(env.model.rho, F.speed),
        x: F.x,
        y: F.y,
        z: F.z,
        h: F.h,
        pitch: F.pitch,
        roll: F.roll,
        legs: 0,
        ramp: 0,
        open: 0,
        thrust: FL.entry ? 0 : hover ? 1 : Math.max(0, 0.9 - F.speed / 60),
        exhaust: hover || FL.entry ? 0 : 3 + 9 * F.throttle + (F.boost ? 10 : 0),
        dust: Math.max(0, 1 - (F.y - ground) / 26),
        dustAt: [F.x, ground, F.z],
        drop: [0, 0, 0, 0],
        height: F.y - ground,
        speed: hover ? F.vy * METRE : Math.sin(F.pitch) * v,
        run: Math.cos(F.pitch) * v
    };
    Object.assign(L, { x: F.x, z: F.z, h: F.h });
    L.pose = { ...L.pose, y: F.y, end: [F.x, F.y, F.z] };
    if (S.avatar) Object.assign(S.avatar, { x: F.x, z: F.z, aboard: true });
    const over = F.y - ground,
        k = bendStrength(over),
        far = (S.chaseFar ? 1.8 : 1) * (1 + 0.7 * k),
        view = chaseView(F, 70 * far, 18 * far, (dipOf(over, GLOBE_RADIUS) + 0.05) * 0.85 * k);
    S.landerView = { key: 'pilota', ...view, fov: 0.86 };
    const lead = Math.min(220, v * 0.9);
    FL.focus = [F.x + Math.sin(F.h) * lead, F.z + Math.cos(F.h) * lead];
    FL.over = F.y - ground;
    S.exploreFocus = [F.x, F.z];
    if (FL.travel) travelTick(FL);
    else if (!FL.entry) regionTick(F, L, s);
    flightBeacons();
    if (FL.wantLand && !FL.next && !FL.travel && !FL.entry) requestLanding();
}
/** The regions under the ship: the next one is prepared as soon as the ship is over it, and its plane takes over once
 * ready, when the ship is 0,03 rad past the line between the two middles, or at once when the ship must land there;
 * beyond 0,08 rad the ship waits for it. */
function regionTick(F, L, s) {
    const FL = S.flight,
        here = globeRegion(S.selected, S.region || 'base'),
        p = offPlane(here, F.x, F.z),
        own = globe(S.selected).owner(p);
    if (own.id === here.id) {
        FL.next = null;
        return;
    }
    const ang = Math.acos(Math.max(-1, Math.min(1, p[0] * here.dir[0] + p[1] * here.dir[1] + p[2] * here.dir[2]))),
        mid = here.near / 2;
    if (FL.next?.id !== own.id) {
        const v = F.speed * METRE * 2.5,
            q = onPlane(own, offPlane(here, F.x + Math.sin(F.h) * v, F.z + Math.cos(F.h) * v)) || onPlane(own, p);
        FL.next = { id: own.id, focus: q };
    }
    const ready = W.prepareRegion(S.selected, own.id, FL.next.focus, W.ground?.finest || 0);
    if (ready && (FL.wantLand || ang > mid + 0.03)) switchRegion(here, own);
    else if (!ready && ang > mid + 0.08 && Date.now() - (FL.waitSaid || 0) > 6000) {
        FL.waitSaid = Date.now();
        say('Preparo il terreno della regione successiva.');
    }
}
/** The flight passes to the plane of region `to`: the ship, its heading and the explorer on board are moved there. */
function switchRegion(from, to) {
    const FL = S.flight,
        F = FL.F,
        c = changePlane(from, to, F.x, F.y, F.z, F.h - Math.PI / 2);
    if (!c) return;
    Object.assign(F, { x: c.x, z: c.z, h: c.h + Math.PI / 2 });
    const L = S.lander;
    if (L) Object.assign(L, { x: F.x, z: F.z, h: F.h, region: to.id });
    if (S.avatar) Object.assign(S.avatar, { x: F.x, z: F.z });
    if (S.avatar) S.avatar.rover = null;
    Object.assign(S, {
        region: to.id,
        exploreFocus: [F.x, F.z],
        exploreGoal: null,
        scanTarget: null,
        scanInfo: null,
        zoneMap: null,
        exploreEntry: 0,
        groundFollow: null
    });
    FL.next = null;
    FL.focus = [F.x, F.z];
    if (noteRegion(to.id)) {
        const n = regionsSeen(store.data.explore[String(S.selected)]).over.size;
        say(
            `Nuova regione sorvolata: ${regionName(to.id)}, ${n} di ${regionCount(S.selected)}. La carta del pianeta (M) ne mostra i colori.`
        );
    }
}
/** ATTERRA: the nearest point where the ship can land within about 400 m of the point 40 units ahead of it, in the
 * region that holds the ship; the ship flies there and comes down braking uniformly from its height. */
function requestLanding() {
    const FL = S.flight,
        L = S.lander,
        s = W.surface;
    if (!FL || !L || !s?.heightAt) return;
    // During the re-entry (1.104.0) LAND takes the ship from the autopilot and lands at once.
    if (FL.entry) {
        endEntry(FL, true);
        FL.wantLand = true;
        return;
    }
    const F = FL.F,
        here = globeRegion(S.selected, S.region || 'base'),
        own = globe(S.selected).owner(offPlane(here, F.x, F.z));
    if (own.id !== here.id) {
        if (!FL.wantLand) say('Preparo la zona di atterraggio sotto la nave.');
        FL.wantLand = true;
        return;
    }
    FL.wantLand = false;
    const ax = F.x + Math.sin(F.h) * 40,
        az = F.z + Math.cos(F.h) * 40,
        P = landingSpot(s, ax, az, F.h, 250);
    if (!P) {
        say('Nessun punto adatto entro 400 m: acqua, pendii troppo ripidi o costruzioni. Vola oltre e riprova.');
        return;
    }
    const D = landingDrop(Math.max(0, F.y - P.y)),
        from = [F.x, F.y, F.z],
        to = [P.x, P.y + D.H, P.z],
        vy = F.speed < FLY.slow ? F.vy * METRE : Math.sin(F.pitch) * F.speed * METRE;
    Object.assign(L, {
        phase: 'cruise',
        t0: Date.now(),
        then: 'explore',
        x: F.x,
        z: F.z,
        h: F.h,
        dropH: D.H,
        dropT: D.T,
        cruise: {
            from,
            to,
            v0: vy,
            v1: -D.v,
            seconds: cruiseSeconds(Math.hypot(to[0] - from[0], to[2] - from[2])),
            h: P.h,
            pose: P
        }
    });
    S.flight = null;
    S.steer = null;
    S.chart = null;
    noteRegion(S.region || 'base', 'u');
    const b = s.field?.biomeAt?.(P.x, P.z)?.name;
    say(
        `Atterraggio a ${distanceText(Math.hypot(P.x - F.x, P.z - F.z))}${b ? ', ' + b.toLowerCase() : ''}: la nave frena da ${Math.round(D.H / METRE)} m di quota.`
    );
}
/** ORBITA, ← or Esc in flight: the ship climbs to the ceiling with the afterburner and leaves for the orbit. */
function leaveFlight() {
    const FL = S.flight;
    if (!FL || FL.leaving) return;
    FL.leaving = true;
    say('La nave sale verso l’orbita con l’afterburner.');
}
function leaveForOrbit() {
    S.orbitAsk = { planet: S.lander?.planet ?? S.selected, flight: true };
}
/** The orbit after a climb (1.98.0), at the start of the next frame, while the image of the climb is still there to
 * keep: the camera starts near the planet and pulls back (S.rise) under that image; with the motion reduced, or
 * where the image cannot be kept, the veil of 1.95.0. */
function toOrbit(now) {
    const A = S.orbitAsk;
    S.orbitAsk = null;
    if (!A) return;
    const kept = crossfade();
    if (S.avatar) S.avatar.aboard = false;
    Object.assign(S, {
        lander: null,
        landerPose: null,
        landerView: null,
        flight: null,
        steer: null,
        region: 'base',
        chart: null,
        flightBeacons: null
    });
    route('orbit');
    if (mothershipHere())
        say(
            `Il ${CRUISER_NAME} ti aspetta al ${S.mothership.name}: RETURN TO ${CRUISER_NAME.toUpperCase()} riporta la nave nella sua baia.`
        );
    if (motionReduced()) return;
    if (kept) {
        S.rise = { t0: now };
        S.diveU = 1;
    } else S.arrive = { t0: now, color: skyOf(A.planet) };
}
/** VOLA, from the orbit: the surface opens with the ship in flight over the base. */
function flyFromOrbit() {
    descend(true);
}
/** The surface opens with the ship in flight (1.96.0); since 1.98.0 it comes down from space (flightFromOrbit). */
function flyNow() {
    S.pendingFlight = S.selected;
    S.region = 'base';
    S.lander = null;
    route('surface', { selected: S.selected, explore: true });
    S.exploreCard = false;
    updateHash();
}
/** PILOTA: by the ramp the explorer boards and the ship takes off with the pilot at the controls; farther away the
 * explorer first goes back to the ship. */
function pilotAction() {
    const A = S.avatar,
        L = S.lander,
        gap = shipGap(),
        env = W.explorerEnv?.();
    if (!A || !L || A.aboard || !env) return;
    if (L.phase !== 'parked') {
        say('La nave sta ancora atterrando.');
        return;
    }
    if (gap < BOARD) {
        board('pilot');
        say(`Decollo: la ${SHIP_NAME} sale e passa ai tuoi comandi.`);
        return;
    }
    // Far from the ship (1.104.0) PILOT brings the explorer back to it and takes off in the same press.
    if (travelTo(A, L.pose.end[0], L.pose.end[2], env, 3)) {
        S.exploreGoal = null;
        S.chaseYaw = S.yaw;
        if (shipGap() < BOARD) {
            board('pilot');
            say(`Di ritorno alla nave e decollo: la ${SHIP_NAME} passa ai tuoi comandi.`);
        } else say('Di ritorno alla nave: premi di nuovo PILOT per decollare.');
    }
}
/** Lines of the panel of the flight: speed, height, heading and the region below, the throttle, the base. */
function pilotLines(mobile) {
    const F = S.flight.F,
        s = W.surface,
        env = flightEnv(s),
        one = v => Math.round(v).toLocaleString('it-IT'),
        v = F.speed,
        over = heightOver(F, env);
    const axes =
            S.compassAxes?.key === s.key ? S.compassAxes.axes : (S.compassAxes = { key: s.key, axes: axesOf(s) }).axes,
        deg = bearingOf(axes, Math.sin(F.h), Math.cos(F.h));
    const b = baseOf(),
        home = s.region ? s.fromBase(F.x, F.z) : Math.hypot(F.x - b[0], F.z - b[1]),
        km = (home / METRE / 1000).toFixed(1).replace('.', ',');
    const biome = s.field?.biomeAt?.(F.x, F.z)?.name || '',
        g = s.genome.gravity.toFixed(2).replace('.', ',');
    const state = S.flight.entry
        ? 'autopilot di rientro'
        : F.boost
          ? 'afterburner'
          : F.speed < FLY.slow
            ? 'in volo stazionario'
            : `motore ${Math.round(F.throttle * 100)} %`;
    // The air of the planet (1.98.0) and how much of the turn it gives at this speed.
    const M = env.model,
        air = !M.rho
            ? mobile
                ? 'senz’aria'
                : 'senz’aria, solo propulsori'
            : `aria ${num(M.rho, M.rho < 0.1 ? 3 : 2)} kg/m³${mobile ? '' : `, comandi aerodinamici ${Math.round((F.aero ?? 0) * 100)} %`}`;
    return {
        tag: `${SHIP_NAME} · ${S.flight.leaving ? 'verso l’orbita' : S.flight.entry ? 'rientro' : S.flight.travel ? 'viaggio rapido' : 'in volo'} · ${mobile ? regionName(S.region).replace('Regione della base', 'Base').replace('Regione', 'Reg.') : regionName(S.region)}${biome && !mobile ? ' · ' + biome : ''}`,
        speed: `${one(v)} m/s (${one(v * 3.6)} km/h) · quota ${one(over)} m · rotta ${Math.round(deg)}° ${pointOf(deg)}`,
        state: `${state[0].toUpperCase() + state.slice(1)} · gravità ${g} g · ${air} · base a ${km} km`,
        warn: S.flight.entry
            ? mobile
                ? 'Autopilot: un comando ti passa la nave.'
                : 'Rientro con l’autopilot: un comando di volo qualsiasi ti passa la nave.'
            : F.warn
              ? 'Terreno davanti: tira su il muso o rallenta.'
              : F.high
                ? 'Quota massima vicina: per salire oltre usa ORBIT.'
                : S.flight.wantLand
                  ? 'Preparo la zona di atterraggio.'
                  : S.flight.travel
                    ? `Preparo ${regionName(S.flight.travel.id).replace('Regione', 'la regione')}.`
                    : ''
    };
}
/** The attitude of the ship at the middle of the view: the horizon line turned with the bank and moved with the
 * pitch, the marks of the pitch every 10°, the nose. */
function attitude(cx, cy, F, scale = 1) {
    const r = 70 * scale,
        ppd = 2.2 * scale,
        c = Math.cos(-F.roll),
        sn = Math.sin(-F.roll),
        P = (u, v) => [cx + u * c - v * sn, cy + u * sn + v * c];
    for (let d = -30; d <= 30; d += 10) {
        const y = ((F.pitch * 180) / Math.PI - d) * ppd;
        if (Math.abs(y) > r) continue;
        const w = d ? r * 0.35 : r;
        R.line(P(-w, y), P(w, y), d ? color(T.ink, 0.35) : C.lime, d ? 1 : 1.6);
    }
    R.line([cx - 14, cy], [cx - 5, cy], C.pale, 2);
    R.line([cx + 5, cy], [cx + 14, cy], C.pale, 2);
    R.line([cx, cy - 3], [cx, cy + 3], C.pale, 2);
}
/** The panel and the buttons of the flight (1.96.0). */
function pilotHUD(mobile, tint) {
    const FL = S.flight;
    if (!FL) return;
    const F = FL.F,
        w = R.w,
        h = R.h,
        L = pilotLines(mobile),
        warn = !!L.warn && (F.warn || F.high);
    attitude(w / 2, h * (mobile ? 0.38 : 0.45), F, mobile ? 0.8 : 1);
    if (L.warn) {
        const tw = R.textWidth(L.warn, 'mini') + 28,
            x = w / 2 - tw / 2,
            y = mobile ? 150 : 118;
        U.panel(x, y, tw, 34, warn ? C.amber : tint, 0.9);
        U.text(L.warn, x + 14, y + 9, 'mini', warn ? C.amber : C.pale);
    }
    const tune = d => () => {
        F.throttle = Math.max(0, Math.min(1, Math.round((F.throttle + d) * 4) / 4));
    };
    const B = (id, label, x, y, bw, bh, act, hint, o = {}) => {
        U.button(id, label, x, y, bw, bh, act, { small: true, ...o });
        U.buttons.at(-1).label = hint;
    };
    if (!mobile) {
        const x = 35,
            hw = Math.min(560, w - 35 - 24),
            y = h - 126 - PLANCIA_H;
        U.panel(x, y, hw, PLANCIA_H, tint, 0.86);
        U.tag(L.tag, x + 18, y + 14, C.lime);
        [
            L.speed,
            L.state,
            'A D e frecce, o trascina sulla vista, per virare e salire · W S motore · H guida dei tasti'
        ].forEach((t, i) =>
            wrapClipText(t, x + 18, y + 40 + i * 20, hw - 36, i === 2 ? 'micro' : 'mini', i === 2 ? C.muted : C.pale, 1)
        );
        // The throttle as a bar, with the afterburner in amber.
        const bx = x + 18,
            by = y + 106,
            bw = hw - 36;
        R.rect(bx, by, bw, 5, color(T.ink, 0.25));
        R.rect(bx, by, bw * F.throttle, 5, F.boost ? C.amber : C.lime);
        const c4 = (hw - 32 - 18) / 4,
            at = i => x + 16 + i * (c4 + 6),
            r1 = y + 122,
            r2 = y + 162;
        B(
            'fly-land',
            'LAND',
            at(0),
            r1,
            c4,
            34,
            requestLanding,
            'Atterra nel punto adatto più vicino davanti alla nave',
            { active: true }
        );
        B(
            'fly-orbit',
            'ORBIT',
            at(1),
            r1,
            c4,
            34,
            leaveFlight,
            'Sali con l’afterburner e lascia il pianeta per l’orbita',
            { active: FL.leaving }
        );
        B(
            'fly-scan',
            'SCANNER',
            at(2),
            r1,
            c4,
            34,
            flightScan,
            'Scanner di bordo: siti e luoghi rari fino all’orizzonte'
        );
        B('fly-chart', 'MAP', at(3), r1, c4, 34, toggleChart, 'Carta del pianeta: regioni sorvolate e viaggio rapido', {
            active: !!S.chart
        });
        B(
            'fly-camera',
            S.chaseFar ? 'NEAR CAMERA' : 'FAR CAMERA',
            x + hw - 16 - 132,
            y + 10,
            132,
            26,
            () => {
                S.chaseFar = !S.chaseFar;
            },
            'Camera più vicina o più lontana dalla nave'
        );
        B('fly-slow', 'MOTORE −', at(0), r2, c4, 34, tune(-0.25), 'Riduci il motore di un quarto');
        B('fly-fast', 'MOTORE +', at(1), r2, c4, 34, tune(0.25), 'Aumenta il motore di un quarto');
        B('fly-boost', 'AFTERBURNER', at(2), r2, c4, 34, () => {}, 'Tieni premuto per l’afterburner', {
            active: S.boostHeld != null || F.boost
        });
        B('fly-brake', 'BRAKE', at(3), r2, c4, 34, () => {}, 'Tieni premuto per frenare fino al volo stazionario', {
            active: S.brakeHeld != null
        });
    } else {
        const y = 196;
        U.panel(18, y, w - 36, 74, tint, 0.84);
        U.tag(L.tag, 36, y + 14, C.lime);
        wrapClipText(L.speed, 36, y + 32, w - 72, 'micro', C.pale, 1);
        wrapClipText(L.state, 36, y + 51, w - 72, 'micro', C.muted, 1);
        const sw = (w - 36 - 12) / 4;
        B(
            'fly-land',
            'LAND',
            18,
            y + 80,
            sw,
            34,
            requestLanding,
            'Atterra nel punto adatto più vicino davanti alla nave',
            { active: true }
        );
        B(
            'fly-orbit',
            'ORBIT',
            22 + sw,
            y + 80,
            sw,
            34,
            leaveFlight,
            'Sali con l’afterburner e lascia il pianeta per l’orbita',
            { active: FL.leaving }
        );
        B(
            'fly-scan',
            'SCANNER',
            26 + 2 * sw,
            y + 80,
            sw,
            34,
            flightScan,
            'Scanner di bordo: siti e luoghi rari fino all’orizzonte'
        );
        B(
            'fly-chart',
            'MAP',
            30 + 3 * sw,
            y + 80,
            sw,
            34,
            toggleChart,
            'Carta del pianeta: regioni sorvolate e viaggio rapido',
            { active: !!S.chart }
        );
        B(
            'fly-camera',
            S.chaseFar ? 'NEAR' : 'FAR',
            w - 18 - 16 - 84,
            y + 8,
            84,
            26,
            () => {
                S.chaseFar = !S.chaseFar;
            },
            'Camera più vicina o più lontana dalla nave'
        );
        const bx = w - 134,
            sy = h - 130,
            ry = sy - 50,
            ty = ry - 44;
        B('fly-slow', '−', bx, ty, 56, 36, tune(-0.25), 'Riduci il motore di un quarto');
        B('fly-fast', '+', bx + 60, ty, 56, 36, tune(0.25), 'Aumenta il motore di un quarto');
        B('fly-boost', 'AFTERBURNER', bx, ry, 116, 44, () => {}, 'Tieni premuto per l’afterburner', {
            active: S.boostHeld != null || F.boost,
            small: false
        });
        B('fly-brake', 'BRAKE', bx, sy, 116, 36, () => {}, 'Tieni premuto per frenare fino al volo stazionario', {
            active: S.brakeHeld != null
        });
        R.rect(bx, ty - 12, 116, 5, color(T.ink, 0.25));
        R.rect(bx, ty - 12, 116 * F.throttle, 5, F.boost ? C.amber : C.lime);
    }
    const z = stickZone();
    if (z) {
        R.roundRect(z.x - z.r, z.y - z.r, 2 * z.r, 2 * z.r, z.r, color(T.bg, 0.55), color(T.line, 1));
        const v = stick?.v || [0, 0];
        R.roundRect(
            z.x + v[0] * z.r * 0.6 - 24,
            z.y + v[1] * z.r * 0.6 - 24,
            48,
            48,
            24,
            stick ? C.cyan : color(T.raised, 0.95),
            color(T.line, 1)
        );
    }
}

/** The regions of the planet from the ship (1.97.0, src/worlds/regioni.js). Region `id` of the open planet is noted as
 * flown over (o) or as the place of a landing (u) in the record of the planet; true when it is new. The base counts
 * as flown over from the start. */
function noteRegion(id, key = 'o') {
    if (!id || (key === 'o' && id === 'base')) return false;
    const rec = (store.data.explore[String(S.selected)] ||= { s: [], l: [] });
    if (!markRegion(rec, key, id)) return false;
    rec.at = new Date().toISOString();
    store.save();
    return true;
}
/** SCANNER of the ship: the sites and rare places of the region below it out to the horizon of the planet, which
 * depends on the height of the ship (scanReach, from 500 m to 3 km), and the minor places within FIND_SCAN of the
 * point below it. They go in the diary of the region as detected (k), their columns take their colours and a ring
 * spreads on the ground; one every SCAN_COOLDOWN milliseconds, as the impulse of the explorer. */
function flightScan() {
    const FL = S.flight,
        s = W.surface;
    if (!FL || !s?.heightAt || FL.travel) return;
    const now = Date.now();
    if (now - (S.pulseAt || 0) < SCAN_COOLDOWN) {
        say('Scanner di bordo in ricarica.');
        return;
    }
    const F = FL.F,
        ground = Math.max(s.heightAt(F.x, F.z), s.seaY ?? -99),
        over = Math.max(0, F.y - ground) / METRE,
        reach = scanReach(over, currentShip().handling.scan) * METRE;
    S.pulseAt = now;
    S.scanPulse = { x: F.x, y: ground, z: F.z, t: now, r: reach };
    const wide = detect(
            [
                ...(s.sites || []).map(o => ({ ...o, type: 'site' })),
                ...(s.rares || []).map(o => ({ ...o, type: 'rare' }))
            ],
            F.x,
            F.z,
            reach
        ),
        small = detect(
            (s.finds || []).map(o => ({ ...o, type: 'find' })),
            F.x,
            F.z,
            FIND_SCAN
        ),
        found = [...wide, ...small];
    const rec = (store.data.explore[String(S.selected)] ||= { s: [], l: [] }),
        k = (zoneStore().k ||= []),
        away = o => Math.hypot(o.x - F.x, o.z - F.z),
        fresh = found.filter(o => !k.includes(o.id)).sort((a, b) => away(a) - away(b));
    if (fresh.length) {
        k.push(...fresh.map(o => o.id));
        rec.at = new Date().toISOString();
        store.save();
    }
    const head = `Scanner di bordo fino all’orizzonte, a ${distanceText(reach)} dalla quota di ${Math.round(over).toLocaleString('it-IT')} m`;
    if (!found.length) {
        say(`${head}: nessun sito e nessun luogo raro in vista.`);
        return;
    }
    const n = wide.filter(o => o.type === 'site').length,
        m = wide.length - n,
        f = small.length,
        first = fresh[0],
        axes = axesOf(s);
    const words = [
        n ? (n === 1 ? '1 sito' : n + ' siti') : '',
        m ? (m === 1 ? '1 luogo raro' : m + ' luoghi rari') : '',
        f ? (f === 1 ? '1 luogo minore' : f + ' luoghi minori') + ' sotto la nave' : ''
    ]
        .filter(Boolean)
        .join(', ');
    say(
        `${head}: ${words}${fresh.length ? `; ${fresh.length === 1 ? 'uno nuovo' : fresh.length + ' nuovi'}` : ''}.${first ? ` Il più vicino dei nuovi: ${first.name}, a ${distanceText(away(first))} verso ${pointOf(bearingOf(axes, first.x - F.x, first.z - F.z))}.` : ''}`
    );
}
/** Columns of light over the sites and rare places of the region in flight, drawn by the World (drawBeacons): tall
 * and in the colour of the place when it is in the diary, lower and pale when it is still to be found. Height in
 * scene units. */
const BEACON = Object.freeze({ known: 380, hidden: 220 }),
    LABEL_FAR = 4000 * METRE;
const knownHere = () => {
    const r = exploreRecord(S.selected);
    return new Set([...(r.k || []), ...(r.r || []), ...(r.n || [])]);
};
function flightBeacons() {
    const s = W.surface;
    if (!S.flight || !s?.sites) {
        S.flightBeacons = null;
        return;
    }
    const known = knownHere(),
        key = s.key + ':' + [...known].sort().join(',');
    if (S.flightBeacons?.key === key) return;
    const pack = list => {
        const a = new Float32Array(Math.max(1, list.length) * 8);
        list.forEach((o, i) =>
            a.set([o.x, o.y, o.z, known.has(o.id) ? BEACON.known : BEACON.hidden, 0, 1, 0, 0], i * 8)
        );
        return { data: a, count: list.length };
    };
    const all = [...s.sites, ...(s.rares || [])];
    S.flightBeacons = {
        key,
        site: pack(s.sites.filter(o => known.has(o.id))),
        rare: pack((s.rares || []).filter(o => known.has(o.id))),
        hidden: pack(all.filter(o => !known.has(o.id)))
    };
}
/** Names over the columns in flight: the places in the diary with their distance, the others as a question mark;
 * the nearest in view within LABEL_FAR, eight on wide screens and four on phones. */
function flightLabels(mobile) {
    const FL = S.flight,
        s = W.surface;
    if (!FL || !s?.sites || !W.proj || S.chart || FL.entry) return;
    const F = FL.F,
        known = knownHere(),
        w = R.w,
        h = R.h;
    const list = [...s.sites.map(o => ({ o, kind: 'site' })), ...(s.rares || []).map(o => ({ o, kind: 'rare' }))]
        .map(e => ({ ...e, d: Math.hypot(e.o.x - F.x, e.o.z - F.z), known: known.has(e.o.id) }))
        .filter(e => e.d < LABEL_FAR)
        .sort((a, b) => a.d - b.d);
    let shown = 0;
    const taken = [];
    for (const e of list) {
        if (shown >= (mobile ? 4 : 8)) break;
        const p = W.proj([e.o.x, e.o.y + (e.known ? BEACON.known : BEACON.hidden), e.o.z]);
        if (!p || !(p[2] > 0) || !Number.isFinite(p[0])) continue;
        const label = e.known ? `${e.o.name} · ${distanceText(e.d)}` : `? · ${distanceText(e.d)}`,
            tw = R.textWidth(label, 'micro') + 18,
            x = p[0] - tw / 2,
            y = p[1] - 24;
        if (
            x < 10 ||
            x + tw > w - 10 ||
            y < 96 ||
            y > h - 130 ||
            (mobile ? y < 320 || (x + tw > w - 140 && y > h - 280) : x < 620 && y + 22 > h - 126 - PLANCIA_H)
        )
            continue;
        // A name that would cover a nearer one is left out.
        if (taken.some(t => x < t[0] + t[2] + 4 && x + tw + 4 > t[0] && y < t[1] + 26 && y + 26 > t[1])) continue;
        taken.push([x, y, tw]);
        R.roundRect(
            x,
            y,
            tw,
            22,
            11,
            color(T.bg, 0.84),
            e.known ? (e.kind === 'rare' ? RARE_TINT : SITE_TINTS[e.o.state]) : color(T.line, 1)
        );
        U.text(label, x + 9, y + 4, 'micro', e.known ? C.pale : C.muted);
        shown++;
    }
}
/** CARTA, or M in flight: the chart of the planet. */
function toggleChart() {
    S.chart = S.chart ? null : { pick: null, note: '' };
}
/** The chart of the open planet: made a few rows at a frame, and painted again when a region is flown over. */
const charts = new Map();
function chartTick() {
    let M = charts.get(S.selected);
    if (!M) {
        if (charts.size > 2) charts.delete(charts.keys().next().value);
        M = { C: planetChart(S.selected), key: null, texture: null };
        charts.set(S.selected, M);
    }
    if (!M.C.done && !M.C.step(7)) return M;
    const seen = regionsSeen(store.data.explore[String(S.selected)]),
        key = [...seen.over].join(',');
    if (M.key !== key && R.uploadPixels) {
        M.texture = R.uploadPixels(CHART_W, CHART_H, chartPixels(M.C, seen.over), M.texture || null);
        M.key = key;
    }
    return M;
}
/** Where the ship is on the sphere, and where it points: two unit directions. */
function shipOnGlobe() {
    const F = S.flight?.F;
    if (!F) return null;
    const r = globeRegion(S.selected, S.region || 'base');
    return { at: offPlane(r, F.x, F.z), ahead: offPlane(r, F.x + Math.sin(F.h) * 300, F.z + Math.cos(F.h) * 300) };
}
/** A tap on the chart chooses the region under it. */
function chartTap(x, y) {
    const Z = S.chart;
    if (!Z?.rect) return;
    const [cx, cy, cw, ch] = Z.rect;
    if (x < cx || y < cy || x > cx + cw || y > cy + ch) return;
    const regions = globeRegions(S.selected),
        r = regions[ownerIndex(regions, fromChart((x - cx) / cw, (y - cy) / ch))];
    Z.pick = r.id;
    Z.note = '';
}
/** The panel of the chart (1.97.0): the regions flown over in the colours of their ground, the others grey; the base,
 * the regions of the landings, the ship and its heading; the region chosen with what the diary holds of it, its
 * distance and the quick travel. */
function chartUI(mobile) {
    const Z = S.chart;
    if (!Z) return;
    const w = R.w,
        h = R.h,
        M = chartTick(),
        cw = Math.round(Math.max(240, Math.min(mobile ? w - 36 : 860, (h - (mobile ? 330 : 300)) * 2))),
        ch = Math.round(cw / 2),
        cx = Math.round((w - cw) / 2),
        cy = mobile ? 128 : 146;
    Z.rect = [cx, cy, cw, ch];
    const rec = store.data.explore[String(S.selected)] || { s: [], l: [] },
        seen = regionsSeen(rec),
        total = regionCount(S.selected),
        regions = globeRegions(S.selected);
    R.rect(0, 0, w, h, color(T.bg, 0.74));
    U.panel(cx - 16, cy - 78, cw + 32, ch + (mobile ? 236 : 186), C.cyan, 0.95);
    U.tag(
        mobile
            ? `Carta del pianeta · ${seen.over.size} di ${total}`
            : `Carta del pianeta · ${seen.over.size} regioni sorvolate su ${total} · ${Math.round((seen.over.size / total) * 100)} %`,
        cx,
        cy - 60,
        C.cyan
    );
    wrapClipText(
        Z.note ||
            (mobile
                ? 'Tocca una regione. Il viaggio rapido porta la nave sopra le regioni già sorvolate.'
                : 'Le regioni sorvolate prendono i colori del suolo, le altre restano grigie. Tocca una regione per vederla; il viaggio rapido porta la nave sopra quelle già sorvolate.'),
        cx,
        cy - 38,
        cw,
        'micro',
        C.pale,
        2
    );
    R.rect(cx, cy, cw, ch, color(T.raised, 1));
    if (M.texture) R.drawImage(M.texture, cx, cy, cw, ch);
    else U.text('Disegno la carta…', cx + cw / 2, cy + ch / 2 - 8, 'mini', C.pale, { align: 'center' });
    const toS = p => {
        const [u, v] = toChart(p);
        return [cx + u * cw, cy + v * ch];
    };
    // The equator of the map and the regions of the landings.
    R.line([cx, cy + ch / 2], [cx + cw, cy + ch / 2], color(T.ink, 0.18), 1);
    for (const id of seen.landed) {
        const r = regions.find(q => q.id === id);
        if (r) {
            const [x, y] = toS(r.dir);
            R.roundRect(x - 3, y - 3, 6, 6, 3, C.amber);
        }
    }
    {
        const [x, y] = toS(regions[0].dir);
        R.roundRect(x - 5, y - 5, 10, 10, 2, C.cyan);
        U.text('BASE', x + 8, y - 7, 'micro', C.cyan);
    }
    const sel = Z.pick ? regions.find(r => r.id === Z.pick) : null;
    if (sel) {
        const [x, y] = toS(sel.dir);
        R.roundRect(x - 10, y - 10, 20, 20, 10, color('#000000', 0), C.pale, 0);
    }
    const G = shipOnGlobe();
    if (G) {
        const [x, y] = toS(G.at),
            [ax, ay] = toS(G.ahead);
        let dx = ax - x,
            dy = ay - y;
        if (Math.abs(dx) > cw / 2) dx -= Math.sign(dx) * cw;
        const l = Math.hypot(dx, dy) || 1,
            fx = dx / l,
            fy = dy / l;
        R.poly(
            [
                [x + fx * 10, y + fy * 10],
                [x - fx * 6 + fy * 6, y - fy * 6 - fx * 6],
                [x - fx * 6 - fy * 6, y - fy * 6 + fx * 6]
            ],
            C.amber
        );
    }
    // The region chosen.
    const by = cy + ch + 14;
    if (sel) {
        const over = seen.over.has(sel.id),
            landed = seen.landed.has(sel.id),
            places = regionPlaces(rec, sel.id),
            here = sel.id === (S.region || 'base');
        const km = G ? (groundMetres(G.at, sel.dir) / 1000).toFixed(1).replace('.', ',') : null;
        const state = here
            ? 'la nave è qui'
            : sel.id === 'base'
              ? 'la regione della base'
              : landed
                ? 'sorvolata, con un atterraggio'
                : over
                  ? 'sorvolata'
                  : 'ancora da sorvolare';
        wrapClipText(
            `${regionName(sel.id)}: ${state}${places ? `, ${places === 1 ? '1 luogo' : places + ' luoghi'} nel diario` : ''}${km && !here ? `, a ${km} km dalla nave` : ''}.`,
            cx,
            by,
            cw,
            mobile ? 'micro' : 'mini',
            over ? C.lime : C.pale,
            2
        );
    } else
        wrapClipText(
            mobile
                ? 'Carta equirettangolare, come la mappa dell’orbita: verso i poli le regioni appaiono più larghe.'
                : 'Carta equirettangolare, come la mappa vista dall’orbita: longitudine e colatitudine in proporzione, così verso i poli le regioni appaiono più larghe di quanto sono.',
            cx,
            by,
            cw,
            'micro',
            C.muted,
            2
        );
    const go = !!sel && seen.over.has(sel.id) && sel.id !== (S.region || 'base') && !!S.flight && !S.flight.travel;
    const bw = mobile ? (cw - 8) / 2 : 200,
        bx = mobile ? cx : cx + cw - 2 * bw - 8,
        row = by + (mobile ? 46 : 44);
    U.button('chart-go', 'VIAGGIO RAPIDO', bx, row, bw, 36, () => regionTravel(sel.id), { active: go, disabled: !go });
    U.buttons.at(-1).label = sel ? `Viaggio rapido sopra ${regionName(sel.id)}` : 'Scegli una regione già sorvolata';
    U.button('chart-close', 'CHIUDI', bx + bw + 8, row, bw, 36, () => {
        S.chart = null;
    });
    U.buttons.at(-1).label = 'Chiudi la carta del pianeta';
}
/** VIAGGIO RAPIDO from the chart: the region is prepared round the point of arrival while the ship flies on, then the
 * view fades and the ship comes out over it (travelTick, arriveRegion). */
function regionTravel(id) {
    const FL = S.flight;
    if (!FL || FL.travel || id === (S.region || 'base')) return;
    // The base is the middle of its stations, on the plane of the region of the base.
    const st = id === 'base' ? W.regionSurfaceOf?.(S.selected, 'base')?.stations || [] : [],
        b = st.length
            ? [
                  st.reduce((a, q) => a + q.position[0], 0) / st.length,
                  st.reduce((a, q) => a + q.position[2], 0) / st.length
              ]
            : [0, 0],
        to = travelArrival(id, b, FL.F.h);
    FL.travel = { id, to };
    FL.next = null;
    FL.wantLand = false;
    S.chart = null;
    say(`Viaggio rapido verso ${regionName(id).replace('Regione', 'la regione')}: preparo il terreno.`);
}
function travelTick(FL) {
    const T = FL.travel;
    if (S.fade) return;
    if (!W.prepareRegion(S.selected, T.id, [T.to.x, T.to.z], 0)) return;
    S.fade = {
        t0: performance.now(),
        done: false,
        run() {
            arriveRegion(T);
        }
    };
}
/** The ship over the region of a quick travel: ARRIVE_OVER units over its ground, at 120 m/s. */
function arriveRegion(T) {
    const FL = S.flight;
    if (!FL || FL.travel !== T) return;
    const F = FL.F,
        s = W.regionSurfaceOf(S.selected, T.id),
        ground = Math.max(s.heightAt(T.to.x, T.to.z), s.seaY ?? -99);
    Object.assign(F, {
        x: T.to.x,
        z: T.to.z,
        h: T.to.h,
        y: ground + ARRIVE_OVER,
        speed: 120,
        vy: 0,
        pitch: 0,
        roll: 0
    });
    const L = S.lander;
    if (L) Object.assign(L, { x: F.x, z: F.z, h: F.h, region: T.id });
    if (S.avatar) Object.assign(S.avatar, { x: F.x, z: F.z, rover: null });
    Object.assign(S, {
        region: T.id,
        exploreFocus: [F.x, F.z],
        exploreGoal: null,
        scanTarget: null,
        scanInfo: null,
        zoneMap: null,
        exploreEntry: 0,
        groundFollow: null
    });
    FL.travel = null;
    FL.next = null;
    FL.focus = [F.x, F.z];
    say(
        `${SHIP_NAME} sopra ${regionName(T.id).replace('Regione', 'la regione')}, a ${Math.round(ARRIVE_OVER / METRE)} m di quota.`
    );
}

/** Map of the zone of the landing site (1.75.0): the colours of the ground with the light of a low sun from the
 * north-west, grey and darker where the ship cannot land (water, or ground steeper than its legs take: the middle of
 * each of MAP_CELLS × MAP_CELLS cells is tried with the nose to the north and to the east); the base, the pad, the
 * ship, the explorer and the sites and rare places known. It is made a few rows at a frame, once a planet. */
/** Half side of the zone drawn on the map (1.96.0): the zone of the base, or the wider square of a wild region. */
const zoneEdge = () => (W?.surface?.region ? W.surface.edge : EDGE);
const zoneMaps = new Map(),
    MAP_PIXELS = 128,
    MAP_CELLS = 40;
function zoneMapTick() {
    const s = W?.surface;
    if (!S.zoneMap || !s?.heightAt) return;
    let M = zoneMaps.get(s.key);
    if (!M) {
        if (zoneMaps.size > 2) zoneMaps.delete(zoneMaps.keys().next().value);
        M = {
            heights: new Float32Array((MAP_PIXELS + 1) ** 2),
            ok: new Float32Array(MAP_CELLS * MAP_CELLS),
            row: 0,
            cell: 0,
            pixels: null,
            texture: null
        };
        zoneMaps.set(s.key, M);
    }
    if (M.pixels) return M;
    const t0 = performance.now(),
        n = MAP_PIXELS + 1,
        at = k => (k / MAP_PIXELS) * 2 * zoneEdge() - zoneEdge();
    while (performance.now() - t0 < 7 && (M.row < n || M.cell < MAP_CELLS * MAP_CELLS)) {
        if (M.row < n) {
            for (let i = 0; i < n; i++) M.heights[M.row * n + i] = s.heightAt(at(i), at(M.row));
            M.row++;
            continue;
        }
        for (let j = 0; j < 8 && M.cell < MAP_CELLS * MAP_CELLS; j++, M.cell++) {
            const c = q => ((q + 0.5) / MAP_CELLS) * 2 * zoneEdge() - zoneEdge(),
                x = c(M.cell % MAP_CELLS),
                z = c(Math.floor(M.cell / MAP_CELLS));
            M.ok[M.cell] = landerPose(s, x, z, 0).ok || landerPose(s, x, z, Math.PI / 2).ok ? 1 : 0;
        }
    }
    if (M.row < n || M.cell < MAP_CELLS * MAP_CELLS) return M;
    const F = s.field,
        px = new Uint8Array(MAP_PIXELS * MAP_PIXELS * 4),
        step = (2 * zoneEdge()) / MAP_PIXELS,
        water = s.water || [0.2, 0.35, 0.5];
    for (let j = 0; j < MAP_PIXELS; j++)
        for (let i = 0; i < MAP_PIXELS; i++) {
            const h = (a, b) => M.heights[b * n + a],
                y = (h(i, j) + h(i + 1, j) + h(i, j + 1) + h(i + 1, j + 1)) / 4,
                x = at(i + 0.5),
                z = at(j + 0.5);
            const hx = (h(i + 1, j) + h(i + 1, j + 1) - h(i, j) - h(i, j + 1)) / (2 * step),
                hz = (h(i, j + 1) + h(i + 1, j + 1) - h(i, j) - h(i + 1, j)) / (2 * step),
                slope = Math.min(1, Math.hypot(hx, hz) * 0.9);
            const wet = s.seaY !== null && y < s.seaY,
                e = F?.E ? F.E(x, z) : 0,
                c = wet
                    ? water.map(v => v * (0.75 + 0.25 * Math.max(0, 1 - (s.seaY - y) / 12)))
                    : F?.colour
                      ? F.colour(x, z, e, slope, F.lava ? F.lava(x, z) : 0)
                      : [0.5, 0.5, 0.5];
            // The cells where the ship can land, read between their middles; elsewhere the colour fades to grey.
            const u = Math.max(0, Math.min(MAP_CELLS - 1.001, ((i + 0.5) / MAP_PIXELS) * MAP_CELLS - 0.5)),
                v = Math.max(0, Math.min(MAP_CELLS - 1.001, ((j + 0.5) / MAP_PIXELS) * MAP_CELLS - 0.5)),
                i0 = Math.floor(u),
                j0 = Math.floor(v),
                fu = u - i0,
                fv = v - j0;
            const r = (a, b) => M.ok[b * MAP_CELLS + a],
                good =
                    (r(i0, j0) * (1 - fu) + r(i0 + 1, j0) * fu) * (1 - fv) +
                    (r(i0, j0 + 1) * (1 - fu) + r(i0 + 1, j0 + 1) * fu) * fv;
            const shade = wet ? 1 : Math.max(0.45, Math.min(1.35, 1 + (hx - hz) * 1.4)),
                bad = wet ? 0 : Math.max(0, Math.min(1, 1.25 - good * 1.5)),
                grey = (c[0] + c[1] + c[2]) / 3;
            for (let q = 0; q < 3; q++)
                px[(j * MAP_PIXELS + i) * 4 + q] = Math.max(
                    0,
                    Math.min(255, Math.round((c[q] + (grey - c[q]) * 0.75 * bad) * shade * (1 - 0.45 * bad) * 255))
                );
            px[(j * MAP_PIXELS + i) * 4 + 3] = 255;
        }
    M.pixels = px;
    M.texture = R.uploadPixels ? R.uploadPixels(MAP_PIXELS, MAP_PIXELS, px) : null;
    return M;
}
function openZoneMap() {
    S.zoneMap = { pick: null, spot: null, dest: null, note: '', page: 0 };
}
/** The places known on the open surface, for the map and the quick travel (1.76.0, src/worlds/travel.js). */
const placesKnown = () => {
    const s = W.surface,
        L = S.lander;
    if (!s) return [];
    const known = knownPlaces(
        s,
        exploreRecord(S.selected),
        L?.planet === S.selected && L.phase === 'parked'
            ? { name: SHIP_NAME, x: L.pose.end[0], z: L.pose.end[2] }
            : null
    ).filter(p => !s.region || p.id !== 'base');
    // The places of the teaching modules (1.91.0): on the map and in its list even before they are discovered.
    for (const g of S.moduleSignals || []) {
        const p = known.find(q => q.id === (g.type === 'base' ? 'base' : g.id));
        if (p) {
            p.modulo = g;
            continue;
        }
        const o =
            g.type === 'site'
                ? s.sites[g.index]
                : g.type === 'rare'
                  ? s.rares[g.index]
                  : g.type === 'find'
                    ? s.finds[g.index]
                    : s.settlements?.[g.index];
        known.push({
            id: g.id,
            name: g.name,
            kind:
                g.type === 'site'
                    ? 'sito'
                    : g.type === 'rare'
                      ? 'raro'
                      : g.type === 'find'
                        ? 'minore'
                        : o?.kind || 'luogo',
            state: o?.state,
            x: g.x,
            z: g.z,
            gap:
                g.type === 'site'
                    ? 22
                    : g.type === 'rare'
                      ? Math.min(40, (o?.r || 20) * 0.6)
                      : g.type === 'find'
                        ? (o?.r || 2) + 2
                        : 6,
            modulo: g
        });
    }
    return known;
};
/** Where the times of the map are counted from: the explorer, or the base from the stations. */
const travelFrom = () => (S.explore && S.avatar && !S.avatar.aboard ? [S.avatar.x, S.avatar.z] : baseOf());
/** A point tapped on the map. Near a known place it chooses that place (1.76.0), with the times of the way there
 * and a quick travel; anywhere it looks for the nearest point within 189 units (300 m) where the ship can land,
 * with the nose towards the direction of the flight. */
function zoneTap(x, y) {
    const Z = S.zoneMap,
        s = W.surface,
        L = S.lander;
    if (!Z?.rect || !s?.heightAt) return;
    const [mx, my, size] = Z.rect;
    if (x < mx || y < my || x > mx + size || y > my + size) return;
    const toS = (px, pz) => [
            mx + ((px + zoneEdge()) / (2 * zoneEdge())) * size,
            my + ((pz + zoneEdge()) / (2 * zoneEdge())) * size
        ],
        dest = placeAt(placesKnown(), toS, x, y, 16);
    if (dest) {
        chooseDest(dest);
        return;
    }
    Z.dest = null;
    const px = ((x - mx) / size) * 2 * zoneEdge() - zoneEdge(),
        pz = ((y - my) / size) * 2 * zoneEdge() - zoneEdge();
    Z.pick = [px, pz];
    Z.spot = shipSpot(px, pz);
    Z.note = Z.spot?.note || Z.why;
}
/** The point where the ship would land near (x, z), with a note; null with the reason in S.zoneMap.why. */
function shipSpot(x, z) {
    const s = W.surface,
        L = S.lander,
        Z = S.zoneMap,
        from = L ? [L.x, L.z] : baseOf();
    if (Math.hypot(x - from[0], z - from[1]) < 40) {
        Z.why = 'La nave è già qui: scegli un punto più lontano.';
        return null;
    }
    const P = landingSpot(s, x, z, Math.atan2(x - from[0], z - from[1]), 189);
    if (!P) {
        Z.why = 'Nessun punto adatto entro 300 m: acqua, pendii troppo ripidi o costruzioni. Scegli un altro punto.';
        return null;
    }
    const b = s.field?.biomeAt?.(P.x, P.z)?.name,
        d = distanceText(Math.hypot(P.x - from[0], P.z - from[1]));
    P.note = `Punto adatto a ${d} dalla nave${b ? ', ' + b.toLowerCase() : ''}: le gambe compensano fino a ${(Math.max(...P.drop) / METRE).toFixed(1).replace('.', ',')} m di dislivello.`;
    return P;
}
/** PIAZZOLA: the ship lands at the middle of the pad of the base. */
function padPick() {
    const Z = S.zoneMap,
        pad = W.surface?.pad;
    if (!Z || !pad) return;
    Z.dest = null;
    Z.pick = [pad.x, pad.z];
    Z.spot = shipSpot(pad.x, pad.z);
    Z.note = Z.spot?.note || Z.why;
}
/** A known place chosen on the map or in its list: the times of the way there, a quick travel and, when the ship
 * can land near it, a flight. */
function chooseDest(p) {
    const Z = S.zoneMap;
    if (!Z) return;
    const from = travelFrom(),
        d = Math.hypot(p.x - from[0], p.z - from[1]),
        t = travelTimes(d);
    Z.dest = p;
    Z.pick = [p.x, p.z];
    Z.spot = p.kind === 'nave' ? null : shipSpot(p.x, p.z);
    Z.note =
        d < 30
            ? `${p.name}, ${PLACE_WORDS[p.kind]}: sei già qui.`
            : `${p.name}, ${PLACE_WORDS[p.kind]}, a ${distanceText(d)}: a piedi ${minutesText(t.walk)}, di corsa ${minutesText(t.run)}, in rover ${minutesText(t.rover)}.`;
}
/** VIAGGIO RAPIDO (1.76.0): the screen fades to black, the explorer stands before the place chosen, facing it,
 * and the view comes back. From the stations the exploration begins there. */
function quickTravel() {
    const Z = S.zoneMap,
        p = Z?.dest,
        env = W.explorerEnv?.();
    if (!p || !env) return;
    if (!S.explore) startExplore();
    if (!S.avatar || S.avatar.planet !== S.selected) startAvatar(env);
    const A = S.avatar;
    if (A.aboard) return;
    S.zoneMap = null;
    S.fade = {
        t0: performance.now(),
        done: false,
        run() {
            if (A.mode === 'rover') toggleRover(A, env);
            if (!travelTo(A, p.x, p.z, env, p.gap)) {
                say('Viaggio rapido: nessun punto libero vicino a ' + p.name + '.');
                return;
            }
            S.exploreFocus = [A.x, A.z];
            S.exploreGoal = null;
            S.chaseYaw = S.yaw;
            S.scanTarget = null;
            S.scanInfo = null;
            const k = exploreEntries().findIndex(e => e.id === p.id || (p.kind === 'nave' && e.type === 'ship'));
            if (k >= 0) selectEntry(k, false);
            say(`Viaggio rapido: ${p.name}.`);
        }
    };
}
/** The fade of a quick travel: 0.45 s to black, the move, 0.45 s back. */
function fadeUI() {
    const F = S.fade;
    if (!F) return;
    const u = (performance.now() - F.t0) / 900;
    if (u >= 0.5 && !F.done) {
        F.done = true;
        F.run();
    }
    if (u >= 1) {
        S.fade = null;
        return;
    }
    R.rect(0, 0, R.w, R.h, color(T.bg, Math.min(1, 1 - Math.abs(u * 2 - 1))));
}
/** ATTERRA QUI: the explorer boards the ship, which flies to the point chosen; from the stations the exploration begins. */
function landHere() {
    const Z = S.zoneMap,
        L = S.lander;
    if (!Z?.spot || !L) return;
    if (L.phase !== 'parked') {
        Z.note = 'La nave sta ancora atterrando: aspetta che sia a terra.';
        return;
    }
    const env = W.explorerEnv?.();
    if (!env) return;
    if (!S.explore) startExplore();
    if (!S.avatar || S.avatar.planet !== S.selected) startAvatar(env);
    if (board('hop', Z.spot)) {
        S.zoneMap = null;
        say(
            `Rotta verso il punto scelto: decollo, volo di ${distanceText(Math.hypot(Z.spot.x - L.x, Z.spot.z - L.z))} e discesa.`
        );
    }
}
function zoneMapUI(mobile) {
    const Z = S.zoneMap,
        s = W.surface;
    if (!Z || !s?.heightAt) return;
    // Wide screens show the known places in a list beside the map (1.76.0).
    const w = R.w,
        h = R.h,
        M = zoneMapTick(),
        list = !mobile && w >= 1100,
        size = Math.max(180, Math.min(mobile ? w - 36 : 540, h - (mobile ? 270 : 220))),
        side = list ? 296 : 0,
        mx = Math.round((w - size - side) / 2),
        my = mobile ? 112 : 128;
    Z.rect = [mx, my, size];
    R.rect(0, 0, w, h, color(T.bg, 0.74));
    U.panel(mx - 16, my - 74, size + 32 + side, size + (mobile ? 196 : 150), C.cyan, 0.95);
    U.tag('Mappa della zona di atterraggio · 4 × 4 km', mx, my - 56, C.cyan);
    wrapClipText(
        Z.note ||
            (mobile
                ? 'Tocca un luogo scoperto per un viaggio rapido o un punto dove atterrare con la nave.'
                : 'Tocca un luogo scoperto per andarci con un viaggio rapido, o un punto qualsiasi per atterrarci con la nave. Le zone scure sono acqua o terreno troppo ripido per le gambe.'),
        mx,
        my - 36,
        size + side,
        'micro',
        Z.spot || Z.dest ? C.lime : C.pale,
        2
    );
    R.rect(mx, my, size, size, color(T.raised, 1));
    if (M?.texture) R.drawImage(M.texture, mx, my, size, size);
    else
        U.text(
            `Rilievo della mappa… ${Math.round((((M?.row || 0) / (MAP_PIXELS + 1)) * 0.6 + ((M?.cell || 0) / MAP_CELLS ** 2) * 0.4) * 100)}%`,
            mx + size / 2,
            my + size / 2 - 8,
            'mini',
            C.pale,
            { align: 'center' }
        );
    const toS = (x, z) => [
        mx + ((x + zoneEdge()) / (2 * zoneEdge())) * size,
        my + ((z + zoneEdge()) / (2 * zoneEdge())) * size
    ];
    // The known places (src/worlds/travel.js), the pad, the explorer and the ship.
    const known = placesKnown();
    for (const p of known) {
        const [x, y] = toS(p.x, p.z);
        if (p.kind === 'base') {
            R.roundRect(x - 5, y - 5, 10, 10, 2, C.cyan);
            U.text('BASE', x + 8, y - 7, 'micro', C.cyan);
        } else if (p.kind === 'sito') R.roundRect(x - 4, y - 4, 8, 8, 4, SITE_TINTS[p.state]);
        else if (p.kind === 'raro')
            R.poly(
                [
                    [x, y - 5],
                    [x + 5, y],
                    [x, y + 5],
                    [x - 5, y]
                ],
                RARE_TINT
            );
        else if (p.kind === 'minore')
            R.poly(
                [
                    [x - 4, y - 3],
                    [x + 4, y - 3],
                    [x, y + 4]
                ],
                FIND_TINT
            );
        else if (p.kind !== 'nave') R.roundRect(x - 4, y - 4, 8, 8, 1, C.pale);
        // A ring round the places of the teaching modules (1.91.0).
        if (p.modulo)
            R.roundRect(x - 8, y - 8, 16, 16, 8, color('#000000', 0), p.modulo.done ? MODULE_DONE : MODULE_TINT, 0);
    }
    if (s.pad) {
        const p = toS(s.pad.x, s.pad.z);
        R.roundRect(p[0] - 6, p[1] - 6, 12, 12, 6, color('#000000', 0), C.cyan, 0);
    }
    const A = S.avatar;
    if (A && S.explore && !A.aboard) {
        const a = toS(A.x, A.z);
        R.roundRect(a[0] - 4, a[1] - 4, 8, 8, 4, C.lime);
    }
    const L = S.lander;
    if (L) {
        const q = toS(L.x, L.z),
            fx = Math.sin(L.h),
            fz = Math.cos(L.h);
        R.poly(
            [
                [q[0] + fx * 9, q[1] + fz * 9],
                [q[0] - fx * 6 + fz * 5, q[1] - fz * 6 - fx * 5],
                [q[0] - fx * 6 - fz * 5, q[1] - fz * 6 + fx * 5]
            ],
            C.amber
        );
    }
    if (Z.dest) {
        const q = toS(Z.dest.x, Z.dest.z),
            tw = Math.min(220, R.textWidth(Z.dest.name, 'micro') + 16),
            lx = Math.min(mx + size - tw - 4, Math.max(mx + 4, q[0] - tw / 2));
        R.roundRect(q[0] - 10, q[1] - 10, 20, 20, 10, color('#000000', 0), C.pale, 0);
        R.roundRect(lx, q[1] - 34, tw, 20, 10, color(T.bg, 0.9), color(T.line, 1));
        wrapClipText(Z.dest.name, lx + 8, q[1] - 31, tw - 16, 'micro', C.pale, 1);
    } else if (Z.pick) {
        const q = toS(...Z.pick);
        R.line([q[0] - 7, q[1] - 7], [q[0] + 7, q[1] + 7], C.pale, 2);
        R.line([q[0] - 7, q[1] + 7], [q[0] + 7, q[1] - 7], C.pale, 2);
    }
    if (Z.spot) {
        const q = toS(Z.spot.x, Z.spot.z);
        R.roundRect(q[0] - 9, q[1] - 9, 18, 18, 9, color('#000000', 0), C.lime, 0);
        if (L) {
            const o = toS(L.x, L.z);
            R.line(o, q, color(T.line, 1), 1);
        }
    }
    // North, from the course of the sun (src/worlds/compass.js), and a bar of 1 km.
    const ax =
            S.compassAxes?.key === s.key ? S.compassAxes.axes : (S.compassAxes = { key: s.key, axes: axesOf(s) }).axes,
        nx = ax.north[0],
        nz = ax.north[1],
        cx = mx + size - 26,
        cy = my + 30;
    R.roundRect(cx - 18, cy - 18, 36, 36, 18, color(T.bg, 0.8), color(T.line, 1));
    R.poly(
        [
            [cx + nx * 13, cy + nz * 13],
            [cx - nz * 5, cy + nx * 5],
            [cx + nz * 5, cy - nx * 5]
        ],
        C.lime
    );
    U.text('N', cx - nx * 9, cy - nz * 9 - 6, 'micro', C.pale, { align: 'center' });
    const km = ((1000 * METRE) / (2 * zoneEdge())) * size;
    R.rect(mx + 14, my + size - 18, km, 3, C.pale);
    U.text('1 km', mx + 14, my + size - 36, 'micro', C.pale);
    // The legend of the symbols (1.107.0), in the top left corner, where the compass leaves room.
    if (size >= 300) {
        const lx = mx + 10,
            ly = my + 10,
            rows = [
                ['sito', 'sito, colore per stato'],
                ['raro', 'luogo raro'],
                ['minore', 'luogo minore'],
                ['modulo', 'luogo di un modulo'],
                ['esploratore', 'esploratore'],
                ['nave', 'nave']
            ];
        R.roundRect(lx - 4, ly - 4, 170, rows.length * 16 + 8, 6, color(T.bg, 0.82), color(T.line, 1));
        rows.forEach(([k, label], i) => {
            const x = lx + 8,
                y = ly + 8 + i * 16;
            if (k === 'sito') R.roundRect(x - 4, y - 4, 8, 8, 4, SITE_TINTS[Object.keys(SITE_TINTS)[0]]);
            else if (k === 'raro')
                R.poly(
                    [
                        [x, y - 5],
                        [x + 5, y],
                        [x, y + 5],
                        [x - 5, y]
                    ],
                    RARE_TINT
                );
            else if (k === 'minore')
                R.poly(
                    [
                        [x - 4, y - 3],
                        [x + 4, y - 3],
                        [x, y + 4]
                    ],
                    FIND_TINT
                );
            else if (k === 'modulo') R.roundRect(x - 6, y - 6, 12, 12, 6, color('#000000', 0), MODULE_TINT, 0);
            else if (k === 'esploratore') R.roundRect(x - 4, y - 4, 8, 8, 4, C.lime);
            else
                R.poly(
                    [
                        [x + 6, y],
                        [x - 4, y + 4],
                        [x - 4, y - 4]
                    ],
                    C.amber
                );
            U.text(label, x + 12, y - 7, 'micro', C.pale);
        });
    }
    // The list of the known places, nearest first, in pages.
    const from = travelFrom(),
        order = known.map(p => ({ p, d: Math.hypot(p.x - from[0], p.z - from[1]) })).sort((a, b) => a.d - b.d);
    if (list) {
        const lx = mx + size + 24,
            lw = side - 24,
            rows = Math.max(1, Math.floor((size - 64) / 40)),
            pages = Math.max(1, Math.ceil(order.length / rows)),
            page = Math.min(Z.page || 0, pages - 1);
        U.tag(`Luoghi scoperti e dei moduli · ${order.length}`, lx, my + 2, C.cyan);
        order.slice(page * rows, page * rows + rows).forEach(({ p, d }, j) => {
            U.button(
                'zone-dest-' + j,
                `${p.name}${p.modulo ? (p.modulo.modules.length > 1 ? ` · ${p.modulo.modules.length} moduli` : ' · modulo') : ''} · ${distanceText(d)}`,
                lx,
                my + 24 + j * 40,
                lw,
                34,
                () => chooseDest(p),
                { small: true, active: Z.dest?.id === p.id }
            );
            U.buttons.at(-1).label =
                `${p.name}, ${PLACE_WORDS[p.kind]}${p.modulo ? `, ${p.modulo.modules.length === 1 ? 'luogo di un modulo' : 'luogo di ' + p.modulo.modules.length + ' moduli'}` : ''}, a ${distanceText(d)}`;
        });
        if (pages > 1) {
            U.button('zone-list-prev', '◂', lx, my + size - 34, 44, 34, () => {
                Z.page = (page + pages - 1) % pages;
            });
            U.text(`${page + 1} di ${pages}`, lx + lw / 2, my + size - 26, 'micro', C.muted, { align: 'center' });
            U.button('zone-list-next', '▸', lx + lw - 44, my + size - 34, 44, 34, () => {
                Z.page = (page + 1) % pages;
            });
        }
    }
    const by = my + size + 14,
        L0 = S.lander,
        step = k => {
            if (!order.length) return;
            const i = order.findIndex(o => o.p.id === Z.dest?.id);
            chooseDest(order[((i < 0 ? (k > 0 ? -1 : 0) : i) + k + order.length) % order.length].p);
        };
    const go = {
        active: !!Z.dest && !S.avatar?.aboard,
        disabled: !Z.dest || !!S.avatar?.aboard || (Z.dest.kind === 'nave' && !L0)
    };
    if (mobile) {
        const bw = (size - 8) / 2;
        U.button('zone-land', 'LAND HERE', mx, by, bw, 36, landHere, {
            active: !!Z.spot,
            disabled: !Z.spot || L0?.phase !== 'parked'
        });
        U.buttons.at(-1).label = 'Vola fino al punto scelto e atterra';
        U.button('zone-travel', 'VIAGGIO RAPIDO', mx + bw + 8, by, bw, 36, quickTravel, go);
        U.buttons.at(-1).label = 'Viaggio rapido fino al luogo scelto';
        const cw = (size - 24 - 88) / 2;
        U.button('zone-dest-prev', '◂', mx, by + 44, 44, 36, () => step(-1));
        U.buttons.at(-1).label = 'Luogo scoperto precedente';
        U.button('zone-pad', 'PIAZZOLA', mx + 52, by + 44, cw, 36, padPick, { small: true });
        U.buttons.at(-1).label = 'Scegli la piazzola della base';
        U.button(
            'zone-close',
            'CHIUDI',
            mx + 60 + cw,
            by + 44,
            cw,
            36,
            () => {
                S.zoneMap = null;
            },
            { small: true }
        );
        U.buttons.at(-1).label = 'Chiudi la mappa della zona';
        U.button('zone-dest-next', '▸', mx + size - 44, by + 44, 44, 36, () => step(1));
        U.buttons.at(-1).label = 'Luogo scoperto successivo';
    } else {
        // Without the list the arrows at the ends of the row go through the known places.
        const arrows = list ? 0 : 52,
            bw = (size - 24 - 2 * arrows) / 4,
            x0 = mx + arrows;
        if (!list) {
            U.button('zone-dest-prev', '◂', mx, by, 44, 36, () => step(-1));
            U.buttons.at(-1).label = 'Luogo scoperto precedente';
            U.button('zone-dest-next', '▸', mx + size - 44, by, 44, 36, () => step(1));
            U.buttons.at(-1).label = 'Luogo scoperto successivo';
        }
        U.button('zone-land', 'LAND HERE', x0, by, bw, 36, landHere, {
            active: !!Z.spot,
            disabled: !Z.spot || L0?.phase !== 'parked'
        });
        U.buttons.at(-1).label = 'Vola fino al punto scelto e atterra';
        U.button('zone-travel', 'VIAGGIO RAPIDO', x0 + bw + 8, by, bw, 36, quickTravel, go);
        U.buttons.at(-1).label = 'Viaggio rapido fino al luogo scelto';
        U.button('zone-pad', 'PIAZZOLA', x0 + 2 * (bw + 8), by, bw, 36, padPick);
        U.buttons.at(-1).label = 'Scegli la piazzola della base';
        U.button('zone-close', 'CHIUDI', x0 + 3 * (bw + 8), by, bw, 36, () => {
            S.zoneMap = null;
        });
        U.buttons.at(-1).label = 'Chiudi la mappa della zona';
    }
}
/** During a flight of the ship: the phase, the height, the vertical speed and the thrust in weights. */
function flightHUD(mobile, tint) {
    const P = S.landerPose,
        L = S.lander;
    if (!P || !L) return;
    const w = R.w,
        x = mobile ? 18 : 35,
        y = mobile ? 196 : R.h - 262,
        pw = mobile ? w - 36 : Math.min(500, w - 35 - 353 - 24),
        one = v => (Math.abs(v) < 9.95 ? v.toFixed(1) : v.toFixed(0)).replace('.', ','),
        m = v => Math.round(v / METRE);
    const phase =
            L.phase === 'ascent'
                ? L.then === 'orbit' && !mobile
                    ? 'Decollo verso l’orbita'
                    : 'Decollo'
                : L.phase === 'cruise'
                  ? mobile
                      ? 'Volo'
                      : 'Volo verso il punto scelto'
                  : 'Discesa',
        g = W.surface.genome.gravity;
    U.panel(x, y, pw, mobile ? 80 : 112, tint, 0.86);
    U.tag(SHIP_NAME + ' · ' + phase, x + 18, y + 16, C.lime);
    wrapClipText(
        mobile
            ? `Quota ${m(P.height)} m · ${one(P.speed / METRE)} m/s in verticale${P.run ? `, ${one(P.run / METRE)} in avanti` : ''}`
            : `Quota ${m(P.height)} m · velocità verticale ${one(P.speed / METRE)} m/s${P.run ? ` · in avanti ${one(P.run / METRE)} m/s` : ''}`,
        x + 18,
        y + 38,
        pw - 36,
        'micro',
        C.pale,
        1
    );
    wrapClipText(
        P.thrust > 0
            ? mobile
                ? `Spinta ${one(P.thrust)} pesi${P.left ? ` · mancano ${distanceText(P.left)}` : ''}`
                : `Spinta ${one(P.thrust)} volte il peso, gravità ${g.toFixed(2).replace('.', ',')} g${P.left ? ` · mancano ${distanceText(P.left)}` : ''}`
            : 'Motori spenti',
        x + 18,
        y + 58,
        pw - 36,
        'micro',
        C.muted,
        1
    );
    if (!mobile)
        wrapClipText(
            L.phase === 'descent'
                ? 'Frenata uniforme: la spinta supera il peso finché la nave si ferma a terra.'
                : L.phase === 'cruise'
                  ? 'In volo i motori reggono il peso e spingono la nave in avanti.'
                  : 'Con una spinta doppia del peso la nave sale con accelerazione g.',
            x + 18,
            y + 80,
            pw - 36,
            'micro',
            C.muted,
            1
        );
}
/** Lines of the explorer: how it moves, its jump against the Earth's, the scanner and the walk to a goal. */
function explorerLines(mobile) {
    const A = S.avatar,
        J = jumpOf(W.surface.genome.gravity),
        one = v => v.toFixed(1).replace('.', ','),
        cm = v => Math.round(v * 100) + ' cm',
        v = Math.abs(A.speed) / METRE;
    const how =
        A.mode === 'rover'
            ? 'Rover'
            : !A.grounded
              ? A.boosting
                  ? 'Zaino acceso'
                  : 'In salto'
              : v > 2.5
                ? 'Di corsa'
                : v > 0.05
                  ? 'A piedi'
                  : 'Fermo';
    // The jetpack (1.76.0): its charge and, after a flight, the height reached with it.
    const fuel = Math.round(((A.fuel ?? PACK.burn) / PACK.burn) * 100),
        up = A.y - A.take,
        flight =
            !A.grounded && A.packed
                ? ` · quota ${one(Math.max(0, up) / METRE)} m`
                : A.packLast > 0
                  ? ` · zaino ${one(A.packLast)} m`
                  : '';
    const jump =
        A.mode === 'rover'
            ? 'Per saltare scendi dal rover'
            : `Salto ${cm(J.height)}, sulla Terra ${cm(J.earth)}` +
              (A.last > 0 ? ` · ultimo ${cm(A.last)}` : '') +
              ` · zaino ${fuel} %` +
              flight;
    const I = S.scanInfo,
        scanner = I
            ? I.name
                ? `Scanner: ${I.name}, ${Math.round(I.metres)} m ${I.where}`
                : 'Scanner: nulla entro circa 40 metri'
            : mobile
              ? 'Scanner: tocca SCANNER vicino a specie e luoghi'
              : 'Scanner: premi F vicino a specie e luoghi';
    const goal = S.exploreGoal
        ? `Verso la meta: ${Math.round(Math.hypot(S.exploreGoal[0] - A.x, S.exploreGoal[1] - A.z) / METRE)} m`
        : null;
    const b = baseOf(),
        far = (W.surface.region ? W.surface.fromBase(A.x, A.z) : Math.hypot(A.x - b[0], A.z - b[1])) / METRE,
        home =
            far > 50
                ? ` · base a ${far >= 1000 ? (far / 1000).toFixed(2).replace('.', ',') + ' km' : Math.round(far) + ' m'}`
                : '';
    // The biome where the explorer stands (1.71.0): in the title on large screens, at the start of the line of
    // motion on phones, where the title has no room for it.
    const biome = W.surface.field?.biomeAt?.(A.x, A.z)?.name,
        g = W.surface.genome.gravity.toFixed(2).replace('.', ',');
    // The weather (1.79.0): its kind and strength, and on large screens the wind.
    const M = W.weatherNow,
        sky =
            M && M.kind !== 'sereno' && M.strength > 0.05
                ? WEATHER_KINDS[M.kind].label +
                  (strengthWord(M.kind, M.strength) ? ' ' + strengthWord(M.kind, M.strength) : '')
                : !mobile && M?.wind > 0
                  ? WEATHER_KINDS.sereno.label
                  : '';
    const meteo = sky
        ? ' · ' + sky + (!mobile && M.wind > 0 ? `, vento ${Math.round(M.wind)} m/s da ${pointOf(M.from)}` : '')
        : '';
    const motion =
        (mobile && biome ? `${biome} · ${how} · ${one(v)} m/s · ${g} g` : `${how} · ${one(v)} m/s · gravità ${g} g`) +
        meteo;
    return {
        tag:
            'Esploratore · ' +
            (A.mode === 'rover' ? 'rover' : 'a piedi') +
            (biome && !mobile ? ' · ' + biome : '') +
            home,
        motion,
        jump,
        scanner,
        goal
    };
}
/** Icons of the dashboard of the explorer (1.93.0), drawn with lines and shapes in a box of about 18 pixels
 * centred at (cx, cy): jump, rover, scanner, impulse, weather, physics, base, ship, map, modules and card. */
function icon(kind, cx, cy, c) {
    const L = (a, b, w = 1.6) => R.line(a, b, c, w),
        O = (r, x = cx, y = cy) => R.roundRect(x - r, y - r, 2 * r, 2 * r, r, color('#000000', 0), c),
        D = (r, x = cx, y = cy) => R.roundRect(x - r, y - r, 2 * r, 2 * r, r, c);
    const arc = (r, a0, a1, x = cx, y = cy) => {
        const p = [];
        for (let i = 0; i <= 10; i++) {
            const a = a0 + ((a1 - a0) * i) / 10;
            p.push([x + r * Math.cos(a), y + r * Math.sin(a)]);
        }
        R.polyline(p, c, 1.6);
    };
    if (kind === 'salta') {
        L([cx, cy + 6], [cx, cy - 4], 2);
        R.poly(
            [
                [cx - 5, cy - 2],
                [cx + 5, cy - 2],
                [cx, cy - 8]
            ],
            c
        );
        L([cx - 8, cy + 8], [cx + 8, cy + 8], 1.4);
    } else if (kind === 'rover') {
        R.roundRect(cx - 8, cy - 4, 16, 6, 2, c);
        D(2.6, cx - 5, cy + 4);
        D(2.6, cx + 5, cy + 4);
        L([cx + 4, cy - 4], [cx + 6, cy - 9], 1.4);
    } else if (kind === 'scanner') {
        D(2, cx - 6, cy);
        arc(5, -0.9, 0.9, cx - 6);
        arc(9.5, -0.75, 0.75, cx - 6);
    } else if (kind === 'impulso') {
        D(2);
        O(5);
        O(8.5);
    } else if (kind === 'meteo') {
        D(4, cx - 4, cy - 1);
        D(5, cx + 1, cy - 3);
        D(3.6, cx + 5, cy);
        R.rect(cx - 7, cy - 1, 14, 4.5, c);
        L([cx - 4, cy + 6], [cx - 5, cy + 9], 1.3);
        L([cx + 1, cy + 6], [cx, cy + 9], 1.3);
        L([cx + 6, cy + 6], [cx + 5, cy + 9], 1.3);
    } else if (kind === 'fisica') {
        const p = [];
        for (let i = 0; i <= 12; i++) {
            const u = -1 + i / 6;
            p.push([cx + u * 8, cy + 7 - 13 * (1 - u * u)]);
        }
        R.polyline(p, c, 1.6);
        D(2, cx, cy - 6);
        L([cx - 9, cy + 8], [cx + 9, cy + 8], 1.2);
    } else if (kind === 'base') {
        const p = [];
        for (let i = 0; i <= 10; i++) {
            const a = Math.PI + (Math.PI * i) / 10;
            p.push([cx + 8 * Math.cos(a), cy + 4 + 8 * Math.sin(a)]);
        }
        R.poly([[cx, cy + 4], ...p], c);
        L([cx - 9, cy + 5], [cx + 9, cy + 5], 1.6);
    } else if (kind === 'volo') {
        R.poly(
            [
                [cx + 9, cy],
                [cx - 7, cy - 7],
                [cx - 3, cy],
                [cx - 7, cy + 7]
            ],
            c
        );
        L([cx - 9, cy], [cx - 5, cy], 1.4);
    } else if (kind === 'nave') {
        R.poly(
            [
                [cx, cy - 8],
                [cx + 5, cy + 2],
                [cx - 5, cy + 2]
            ],
            c
        );
        L([cx - 3, cy + 2], [cx - 7, cy + 8], 1.4);
        L([cx + 3, cy + 2], [cx + 7, cy + 8], 1.4);
        L([cx, cy + 2], [cx, cy + 7], 1.2);
    } else if (kind === 'mappa') {
        const p = [
            [cx - 8, cy - 6],
            [cx - 3, cy - 8],
            [cx + 3, cy - 6],
            [cx + 8, cy - 8],
            [cx + 8, cy + 6],
            [cx + 3, cy + 8],
            [cx - 3, cy + 6],
            [cx - 8, cy + 8]
        ];
        R.polyline([...p, p[0]], c, 1.5);
        L([cx - 3, cy - 8], [cx - 3, cy + 6], 1.1);
        L([cx + 3, cy - 6], [cx + 3, cy + 8], 1.1);
    } else if (kind === 'moduli') {
        R.polyline(
            [
                [cx, cy - 5],
                [cx - 8, cy - 7],
                [cx - 8, cy + 6],
                [cx, cy + 8],
                [cx + 8, cy + 6],
                [cx + 8, cy - 7],
                [cx, cy - 5],
                [cx, cy + 8]
            ],
            c,
            1.5
        );
        L([cx - 6, cy - 2], [cx - 2, cy - 1], 1.1);
        L([cx + 2, cy - 1], [cx + 6, cy - 2], 1.1);
    } else if (kind === 'scheda') {
        R.roundRect(cx - 7, cy - 8, 14, 16, 2, color('#000000', 0), c);
        L([cx - 4, cy - 3], [cx + 4, cy - 3], 1.3);
        L([cx - 4, cy + 1], [cx + 4, cy + 1], 1.3);
        L([cx - 4, cy + 5], [cx + 1, cy + 5], 1.3);
    }
}
/** A button of the dashboard (1.93.0): an icon and a word, side by side, or the icon alone where the word does not
 * fit; `tint` colours the icon by group. */
function dockButton(
    id,
    label,
    kind,
    x,
    y,
    bw,
    bh,
    action,
    { tint = C.pale, active = false, disabled = false, hint = '' } = {}
) {
    const key = U.keyOf?.(id) || '';
    U.button(id, '', x, y, bw, bh, action, { active, disabled, small: true, key: '' });
    Object.assign(U.buttons.at(-1), { label: hint || caseLabel(label), key });
    const ink = active ? color(T.ink) : disabled ? C.dim : C.pale,
        ic = active ? color(T.ink) : disabled ? C.dim : tint,
        word = caseLabel(label),
        tw = R.textWidth(word, 'micro');
    // The key of the keyboard (1.104.0) takes the place of the icon when the word still fits beside it.
    const cap = U.capWidth(key);
    if (cap && cap + tw + 19 <= bw) {
        const gx = x + (bw - cap - tw - 7) / 2;
        U.keycap(key, gx, y + bh / 2, { active, disabled, tint: ic });
        U.text(word, gx + cap + 7, y + bh / 2 - 8, 'micro', ink);
        return;
    }
    if (tw + 34 > bw) {
        icon(kind, x + bw / 2, y + bh / 2, ic);
        return;
    }
    const gx = x + (bw - tw - 26) / 2;
    icon(kind, gx + 9, y + bh / 2, ic);
    U.text(word, gx + 24, y + bh / 2 - 8, 'micro', ink);
}
/** A phone held sideways (1.104.3): the views of the map are laid out for a phone held upright, so a small note
 * suggests turning it, without covering the commands. */
function sidewaysHint() {
    const w = R.w,
        h = R.h;
    if (
        !(S.touch || w < 850) ||
        h >= 460 ||
        w <= h ||
        !WORLD_SCENES.includes(S.scene) ||
        S.menu ||
        S.settings ||
        atlas?.sheet === 'welcome'
    )
        return;
    const t = 'Meglio in verticale: ruota il telefono',
        tw = R.textWidth(t, 'micro') + 28,
        x = Math.round(w / 2 - tw / 2);
    R.roundRect(x, 100, tw, 26, 13, color(T.bg, 0.9), color(T.line, 1));
    U.text(t, w / 2, 106, 'micro', C.pale, { align: 'center' });
}
/** The guide of the keys (1.104.0), opened and closed by H, by ? and by the button TASTI of the bottom bar. */
function toggleKeyGuide() {
    S.keyGuide = !S.keyGuide;
}
/** The first time the reader walks, flies the ship or commands the cruiser with a keyboard, the guide opens by itself. */
function keyGuideTick() {
    const place = keyPlace(S);
    if (place === S.keyPlace) return;
    S.keyPlace = place;
    const seen = store.data.preferences.keysSeen || [];
    if (U.keys && ['piedi', 'volo', 'incrociatore'].includes(place) && !seen.includes(place)) {
        store.data.preferences.keysSeen = [...seen, place];
        store.save();
        // Where the guide would cover buttons of the view (screens about 1000 pixels wide, 1.104.3) a message
        // points to it instead of opening it.
        const L = guideLayout(),
            covers = U.buttons.some(
                b =>
                    b.y > 84 &&
                    b.y < R.h - 40 &&
                    b.x < L.x + L.pw &&
                    b.x + b.w > L.x &&
                    b.y < L.y + L.ph &&
                    b.y + b.h > L.y
            );
        if (covers) sayAfter('H, o il pulsante TASTI in basso, apre l’elenco dei tasti di questa vista.');
        else S.keyGuide = true;
    }
}
/** Where the guide stands and what it lists: the keys of the place, then the global ones. */
function guideLayout() {
    const w = R.w,
        mobile = w < 850,
        G = keyGuideLines(keyPlace(S)),
        pw = Math.min(470, w - 32),
        x = mobile ? 16 : w - 24 - pw,
        y = mobile ? 106 : 96,
        col = x + 18 + (w < 600 ? 96 : 118);
    const capW = k => Math.max(20, R.textWidth(k, 'micro') + 10),
        lay = ([keys, what]) => {
            const tx = Math.max(col, x + 18 + keys.reduce((a, k) => a + capW(k) + 4, 0) + 6),
                n = Math.max(1, R.multilineCount(what, x + pw - 16 - tx, 'micro', 2));
            return { keys, what, tx, h: 7 + 19 * n };
        };
    const own = G.own.map(lay),
        all = G.all.map(lay),
        sum = list => list.reduce((a, r) => a + r.h, 0);
    return { G, x, y, pw, ph: 50 + sum(own) + 30 + sum(all) + 12, own, all };
}
/** The panel of the guide: the keys of the place where the reader is, then those valid everywhere. On narrow
 * screens a line can take two rows. */
function keyGuideUI() {
    keyGuideTick();
    if (!S.keyGuide) return;
    const { G, x, y, pw, ph, own, all } = guideLayout();
    U.panel(x, y, pw, ph, C.cyan, 0.97);
    U.tag('Tasti · ' + G.title, x + 18, y + 14, C.lime);
    U.button(
        'key-guide-close',
        'CHIUDI',
        x + pw - 16 - 104,
        y + 8,
        104,
        26,
        () => {
            S.keyGuide = false;
        },
        { small: true, key: U.keys ? 'H' : '' }
    );
    U.buttons.at(-1).label = 'Chiudi la guida dei tasti';
    let yy = y + 46;
    const line = r => {
        let kx = x + 18;
        for (const k of r.keys) kx += U.keycap(k, kx, yy + 10) + 4;
        wrapClipText(r.what, r.tx, yy + 2, x + pw - 16 - r.tx, 'micro', C.pale, 2);
        yy += r.h;
    };
    own.forEach(line);
    U.tag('Ovunque', x + 18, yy + 8, C.muted);
    yy += 30;
    all.forEach(line);
}
/** A key of the table of src/navigation/tasti.js runs its button, when the button is on screen and enabled. */
function pressButtonKey(e) {
    const k = keyName(e);
    if (!k) return false;
    for (const [keys, , id] of KEYS[keyPlace(S)] || []) {
        if (!id || !keys.includes(k)) continue;
        const b = U.buttons.find(x => x.id === id && !x.disabled);
        if (b) {
            U.activate(b);
            return true;
        }
    }
    return false;
}
/** Height of the dashboard of the explorer on wide screens (1.93.0). */
const PLANCIA_H = 214;
const KEY_LINES = [
    'W A S D o frecce per camminare · Maiusc per correre · Spazio per saltare, tenuto per lo zaino',
    'R rover · F scanner · Q impulso · B base · N ship · V pilot · M mappa della zona',
    'Clic sul terreno per andarci · trascina per ruotare · H guida dei tasti · / cerca nel sito'
];
const ROVER_LINES = [
    'W A S D o frecce per guidare il rover · R per scendere',
    'F scanner · Q impulso · B base · N ship · V pilot · M mappa della zona',
    'Clic sul terreno per andarci · trascina per ruotare · H guida dei tasti · / cerca nel sito'
];
/** The tab DIARIO of the dashboard: what the diary holds of this planet. */
function diaryLines() {
    const rec = exploreRecord(S.selected),
        list = exploreEntries(),
        ns = list.filter(e => e.type === 'species').length,
        np = list.filter(e => e.type !== 'species' && e.type !== 'ship').length;
    const p = explorerTotals() || rec.p || { w: 0, d: 0, j: 0 },
        n = v => Math.round(v || 0).toLocaleString('it-IT'),
        places = rec.l.length + (rec.r?.length || 0) + (rec.n?.length || 0) + (rec.f?.length || 0);
    return [
        `Nel diario ${rec.s.length} specie su ${ns} e ${places} luoghi su ${np}`,
        `Percorsi ${n(p.w)} m a piedi e ${n(p.d)} m in rover · salto migliore ${n(p.j)} cm`,
        `Biomi attraversati ${rec.b?.length || 0} · meteo osservati ${rec.e?.length || 0} · atterraggi della nave ${rec.t || 0}`
    ];
}
/** The explorer on the ground (1.68.0), as a dashboard since 1.93.0 («plancia di bordo»). On wide screens a panel
 * with three tabs, STATO (motion, jump, scanner), TASTI and DIARIO, and ten instruments in two rows, each with an
 * icon coloured by group: moving (green), instruments (blue), travel (violet) and study (gold). On phones the jump,
 * the rover and the scanner stand at the right, under the thumb, and the other instruments in two rows of icons
 * below the panel; the card of the entry closes to show them. */
function explorerHUD(mobile, card, tint) {
    const A = S.avatar;
    if (!A || !W.surface?.genome) return;
    const w = R.w,
        h = R.h,
        L = explorerLines(mobile),
        rover = A.mode === 'rover',
        ship = shipLabel(),
        shelf = moduleShelf?.planet(selected().id);
    const G = { moto: C.lime, strumenti: C.cyan, viaggio: C.purple, studio: MODULE_TINT };
    const fuel = (x, y, bw, bh) => {
        if (rover) return;
        const f = Math.max(0, Math.min(1, (A.fuel ?? PACK.burn) / PACK.burn));
        R.rect(x + 8, y + bh - 6, bw - 16, 3, color(T.ink, 0.35));
        R.rect(x + 8, y + bh - 6, (bw - 16) * f, 3, A.boosting ? C.amber : color(T.ink, 0.85));
    };
    const jumpHint = 'Salta con la gravità del pianeta; tieni premuto per accendere lo zaino a reazione';
    const shipHint =
        ship === 'TAKE OFF' ? 'Sali a bordo e decolla verso l’orbita' : 'Torna alla nave con un viaggio rapido';
    const tools = [
        [
            'explore-pulse',
            'IMPULSO',
            'impulso',
            impulse,
            'strumenti',
            'Impulso dello scanner: rileva siti e luoghi rari entro 1,3 km'
        ],
        [
            'explore-weather',
            'METEO',
            'meteo',
            () => followGround('meteo'),
            'strumenti',
            'Il meteo della zona e la sua fisica'
        ],
        [
            'explore-physics',
            'FISICA',
            'fisica',
            () => followGround('salto'),
            'strumenti',
            'La fisica del salto su questo pianeta'
        ],
        ['explore-base', 'BASE', 'base', goBase, 'viaggio', 'Torna alla base con un viaggio rapido'],
        ['explore-ship', ship === 'TAKE OFF' ? 'TAKE OFF' : 'SHIP', 'nave', shipAction, 'viaggio', shipHint],
        [
            'explore-fly',
            'PILOT',
            'volo',
            pilotAction,
            'viaggio',
            'Sali a bordo e pilota la nave sopra tutto il pianeta'
        ],
        ['zone-map', 'MAPPA', 'mappa', openZoneMap, 'viaggio', 'Apri la mappa della zona e scegli dove atterrare'],
        ...(shelf
            ? [
                  [
                      'explore-modules',
                      'MODULI',
                      'moduli',
                      () => moduleShelf.showList(selected().id),
                      'studio',
                      `Apri l’elenco dei ${shelf.moduli.length} moduli didattici del pianeta`
                  ]
              ]
            : [])
    ];
    if (!mobile) {
        const x = 35,
            hw = Math.min(700, w - 35 - 353 - 24),
            y = h - 126 - PLANCIA_H,
            tab = S.plancia || 'stato';
        U.panel(x, y, hw, PLANCIA_H, tint, 0.86);
        U.tag(L.tag, x + 18, y + 14, C.lime);
        [
            ['stato', 'STATO'],
            ['tasti', 'TASTI'],
            ['diario', 'DIARIO']
        ].forEach(([k, label], i) => {
            U.button(
                'plancia-' + k,
                label,
                x + 16 + i * 90,
                y + 34,
                84,
                26,
                () => {
                    S.plancia = k;
                    semanticSignature = '';
                },
                { small: true, active: tab === k }
            );
            U.buttons.at(-1).label = 'Plancia: ' + caseLabel(label);
        });
        const lines =
            tab === 'tasti'
                ? rover
                    ? ROVER_LINES
                    : KEY_LINES
                : tab === 'diario'
                  ? diaryLines()
                  : [L.motion, L.goal || L.jump, L.scanner];
        lines.forEach((s, i) =>
            wrapClipText(
                s,
                x + 18,
                y + 70 + i * 18,
                hw - 36,
                'micro',
                tab === 'stato' && i === 2 ? (S.scanInfo?.name ? C.lime : C.muted) : C.pale,
                1
            )
        );
        // Six buttons a row since 1.96.0, for PILOTA.
        const bw = (hw - 32 - 5 * 6) / 6,
            bh = 34,
            r1 = y + 130,
            r2 = y + 170,
            at = i => x + 16 + i * (bw + 6);
        dockButton(
            'explore-jump',
            'SALTA',
            'salta',
            at(0),
            r1,
            bw,
            bh,
            () => {
                S.jumpAsk = true;
            },
            { tint: G.moto, active: !rover, disabled: rover, hint: jumpHint }
        );
        fuel(at(0), r1, bw, bh);
        dockButton('explore-rover', rover ? 'SCENDI' : 'ROVER', 'rover', at(1), r1, bw, bh, roverToggle, {
            tint: G.moto,
            hint: rover ? 'Scendi dal rover' : 'Sali sul rover'
        });
        dockButton('explore-scan', 'SCANNER', 'scanner', at(2), r1, bw, bh, scan, {
            tint: G.strumenti,
            hint: 'Scanner: registra nel diario la specie o il luogo più vicino'
        });
        tools.forEach(([id, label, kind, act, group, hint], i) => {
            const k = i + 3;
            dockButton(id, label, kind, at(k % 6), k < 6 ? r1 : r2, bw, bh, act, {
                tint: G[group],
                hint,
                active: id === 'explore-ship' && ship === 'TAKE OFF'
            });
        });
    } else if (!card) {
        const y = 196;
        U.panel(18, y, w - 36, 74, tint, 0.84);
        U.tag(L.tag, 36, y + 14, C.lime);
        wrapClipText(L.motion, 36, y + 32, w - 72, 'micro', C.pale, 1);
        wrapClipText(
            S.scanInfo || !L.goal ? L.scanner : L.goal,
            36,
            y + 51,
            w - 72,
            'micro',
            S.scanInfo?.name ? C.lime : C.muted,
            1
        );
        // The other instruments in two rows of icons below the panel, the card of the entry first.
        // On short phones the icons share one row, without their words.
        const items = [
                [
                    'explore-card',
                    'SCHEDA',
                    'scheda',
                    () => {
                        S.exploreCard = true;
                    },
                    'studio',
                    'Apri la scheda della voce scelta'
                ],
                ...tools
            ],
            per = h < 700 ? items.length : Math.ceil(items.length / 2),
            sw = (w - 36 - (per - 1) * 4) / per;
        items.forEach(([id, label, kind, act, group, hint], i) =>
            dockButton(id, label, kind, 18 + (i % per) * (sw + 4), y + 80 + Math.floor(i / per) * 38, sw, 34, act, {
                tint: G[group],
                hint,
                active: id === 'explore-ship' && ship === 'TAKE OFF'
            })
        );
        // The jump, the rover and the scanner at the right, under the thumb, above the buttons at the bottom.
        const bx = w - 134,
            jh = h < 700 ? 40 : 48,
            sy = h - 130,
            ry = sy - 42,
            jy = ry - 6 - jh;
        U.button(
            'explore-jump',
            'SALTA',
            bx,
            jy,
            116,
            jh,
            () => {
                S.jumpAsk = true;
            },
            { active: !rover, disabled: rover }
        );
        U.buttons.at(-1).label = jumpHint;
        fuel(bx, jy, 116, jh);
        U.button('explore-rover', rover ? 'SCENDI' : 'ROVER', bx, ry, 116, 36, roverToggle, { small: true });
        U.buttons.at(-1).label = rover ? 'Scendi dal rover' : 'Sali sul rover';
        U.button('explore-scan', 'SCANNER', bx, sy, 116, 36, scan, { small: true });
        U.buttons.at(-1).label = 'Scanner: registra nel diario la specie o il luogo più vicino';
    }
    const z = stickZone();
    if (z) {
        R.roundRect(z.x - z.r, z.y - z.r, 2 * z.r, 2 * z.r, z.r, color(T.bg, 0.55), color(T.line, 1));
        const v = stick?.v || [0, 0],
            kx = z.x + v[0] * z.r * 0.6,
            ky = z.y + v[1] * z.r * 0.6;
        R.roundRect(kx - 24, ky - 24, 48, 48, 24, stick ? C.cyan : color(T.raised, 0.95), color(T.line, 1));
    }
}
/** Exploration panel: one species or place at a time, with its explanation and the diary button. */
function exploreUI(m, mobile) {
    const w = R.w,
        h = R.h,
        tint = sectorColors[m.sector],
        list = exploreEntries(),
        rec = exploreRecord(S.selected);
    // On phones the card of the entry and the controls of the explorer take turns (1.68.0).
    const card = !mobile || S.exploreCard || !!S.groundFollow;
    // In flight (1.96.0) the trail ends with the flight, and ← leaves for the orbit.
    if (S.flight)
        title(
            levelTrail(m, [['VOLO', null]]),
            m.title,
            mobile
                ? ''
                : 'Trascina sulla vista per virare e salire; Esc o il pulsante in alto a sinistra riportano in orbita.'
        );
    else
        title(
            levelTrail(m, [
                ['SUPERFICIE', stopExplore],
                ['ESPLORAZIONE', null]
            ]),
            m.title,
            mobile
                ? card
                    ? 'Tocca il terreno per andarci, trascina per ruotare.'
                    : ''
                : 'Clic sul terreno per andarci, trascina per ruotare; H elenca i tasti.'
        );
    const px = mobile ? 18 : w - 353,
        pw = mobile ? w - 36 : 320,
        ph = mobile ? 300 : Math.min(520, h - 368),
        py = mobile ? h - 384 : 258;
    // On board the ship (1.75.0) its numbers take the place of those of the explorer.
    const aboard = !!S.avatar?.aboard;
    if (S.flight) pilotHUD(mobile, tint);
    else if (aboard) flightHUD(mobile, tint);
    else explorerHUD(mobile, card, tint);
    if (!S.groundFollow && !aboard) compassHUD(mobile, card);
    // «Che cosa succede» on the ground (1.65.0) takes the place of the exploration panel.
    const ground = S.groundFollow
        ? S.groundFollow.k === 'salto'
            ? jumpSubject()
            : S.groundFollow.k === 'meteo'
              ? W.weatherSubject()
              : W.groundSubject(S.groundFollow)
        : null;
    if (ground) followPanel({ subject: ground }, tint, stopGround);
    else if (card && !aboard) {
        U.panel(px, py, pw, ph, tint, 0.84);
        const ns = list.filter(e => e.type === 'species').length,
            np = list.filter(e => e.type !== 'species' && e.type !== 'ship').length,
            e = list[S.exploreEntry] || list[0];
        if (e) {
            const ship = e.type === 'ship',
                done = !ship && isRegistered(e, rec),
                species = e.type === 'species';
            const site = e.type === 'site',
                rare = e.type === 'rare',
                find = e.type === 'find';
            U.tag(
                (species
                    ? 'Specie '
                    : site
                      ? 'Sito '
                      : rare
                        ? 'Luogo raro '
                        : find
                          ? 'Luogo minore '
                          : ship
                            ? 'Nave '
                            : 'Luogo ') +
                    (S.exploreEntry + 1) +
                    ' di ' +
                    list.length +
                    (done && !W.sunNow ? ' · nel diario' : ''),
                px + 18,
                py + 18,
                species ? C.lime : ship ? C.amber : tint
            );
            wrapClipText(e.data.name, px + 18, py + 44, pw - 36, 'sub', C.pale, 1);
            U.text(
                species
                    ? (e.data.kind === 'plant' ? 'Pianta' : e.data.kind === 'fungus' ? 'Fungo' : 'Animale') +
                          ' · ' +
                          e.data.label +
                          ' · ' +
                          e.data.habitatName
                    : site
                      ? STATES[e.data.state] + ' · ' + SITE_KINDS[e.data.kind].label + distanceTo(e.at)
                      : rare
                        ? 'Luogo raro · ' +
                          RARE_KINDS[e.data.kind].label +
                          ' · ' +
                          BIOME[e.data.biome].name +
                          distanceTo(e.at)
                        : find
                          ? 'Luogo minore · ' +
                            FIND_KINDS[e.data.kind].label +
                            ' · ' +
                            BIOME[e.data.biome].name +
                            distanceTo(e.at)
                          : ship
                            ? `Nave dell’esploratore · ${LANDER_METRES} m` + distanceTo(e.at)
                            : PLACE_KINDS[e.data.kind],
                px + 18,
                py + 76,
                'micro',
                species ? C.lime : rare ? RARE_TINT : find ? FIND_TINT : ship ? C.amber : tint
            );
            // Phones show one trait at a time; wide screens show them all. A site shows its story (1.73.0).
            const parts =
                    species || e.type === 'settlement'
                        ? e.data.traits
                        : site || rare || find || ship
                          ? e.data.story
                          : ns
                            ? [e.data.text]
                            : [e.data.text, lifelessReason(W.surface.genome)],
                bottom = py + ph - 104;
            let y = py + 102;
            if (mobile) {
                const k = Math.min(S.exploreTrait, parts.length - 1);
                U.wrap(parts[k], px + 18, y, pw - 36, C.pale, 19, 5, 'micro');
                if (parts.length > 1) {
                    U.button(
                        'explore-trait',
                        'Caratteristica ' + (k + 1) + ' di ' + parts.length + ' ▸',
                        px + 16,
                        bottom - 8,
                        pw - 32,
                        28,
                        () => {
                            S.exploreTrait = (k + 1) % parts.length;
                        },
                        { small: true }
                    );
                }
            } else {
                // Wide screens show all the parts; when they do not fit, as the longer stories of the sites (1.73.0), they
                // go in pages of whole parts, with a button for the next page.
                const rowsOf = parts.map(t => fittedRows(R, [t], pw - 36, 'mini').filter(Boolean)),
                    tall = r => r.length * 21 + 9;
                const fits = rowsOf.reduce((a, r) => a + tall(r), 0) - 9 <= bottom - y,
                    pages = [];
                if (fits) pages.push(rowsOf.map((_, i) => i));
                else {
                    let page = [],
                        used = 0;
                    rowsOf.forEach((r, i) => {
                        if (page.length && used + tall(r) - 9 > bottom - 34 - y) {
                            pages.push(page);
                            page = [];
                            used = 0;
                        }
                        page.push(i);
                        used += tall(r);
                    });
                    pages.push(page);
                }
                const k = S.exploreTrait % pages.length,
                    end = fits ? bottom : bottom - 34;
                for (const i of pages[k]) {
                    const rows = rowsOf[i],
                        n = Math.min(rows.length, Math.floor((end - y) / 21));
                    rows.slice(0, n).forEach((row, j) => U.text(row, px + 18, y + j * 21, 'mini', C.pale));
                    y += n * 21 + 9;
                    if (y > end - 21) break;
                }
                if (pages.length > 1)
                    U.button(
                        'explore-trait',
                        'Pagina ' + (k + 1) + ' di ' + pages.length + ' ▸',
                        px + 16,
                        bottom - 8,
                        pw - 32,
                        28,
                        () => {
                            S.exploreTrait = (k + 1) % pages.length;
                        },
                        { small: true }
                    );
            }
            const by = py + ph - 92;
            U.button('explore-prev', '◂', px + 16, by + 20, 44, 36, () => selectEntry(S.exploreEntry - 1));
            U.buttons.at(-1).label = 'Voce precedente';
            U.button('explore-next', '▸', px + 66, by + 20, 44, 36, () => selectEntry(S.exploreEntry + 1));
            U.buttons.at(-1).label = 'Voce successiva';
            // The model of the species or of the settlement in the 3D catalogue (1.69.0).
            const model = entryModel(e);
            if (ship) {
                const label = shipLabel();
                U.button(
                    'explore-register',
                    label === 'TAKE OFF' ? 'DECOLLA PER L’ORBITA' : 'TORNA ALLA NAVE',
                    px + 118,
                    by + 20,
                    pw - 134,
                    36,
                    shipAction,
                    { active: true }
                );
                U.buttons.at(-1).label =
                    label === 'TAKE OFF'
                        ? 'Sali a bordo e decolla verso l’orbita'
                        : 'Torna alla nave con un viaggio rapido';
            } else
                U.button(
                    'explore-register',
                    done ? 'NEL DIARIO ✓' : 'REGISTRA NEL DIARIO',
                    px + 118,
                    by + 20,
                    pw - 134 - (model ? 50 : 0),
                    36,
                    () => register(e),
                    { active: !done, disabled: done }
                );
            if (model) {
                U.button('explore-model', '3D', px + pw - 60, by + 20, 44, 36, () => openCraft(model));
                U.buttons.at(-1).label = 'Apri il modello 3D di ' + e.data.name + ' nel catalogo';
            }
        } else wrapClipText(lifelessReason(W.surface.genome), px + 18, py + 52, pw - 36, 'body', C.pale, 6);
        const sun = W.sunNow,
            hour = sun
                ? ` · ore ${String(Math.floor(sun.hour)).padStart(2, '0')}:${String(Math.floor((sun.hour % 1) * 60)).padStart(2, '0')}`
                : '';
        U.text(
            `Diario: ${rec.s.length} specie su ${ns} · ${rec.l.length + (rec.r?.length || 0) + (rec.n?.length || 0) + (rec.f?.length || 0)} luoghi su ${np}${hour}`,
            px + 18,
            py + ph - 26,
            'micro',
            C.muted
        );
        // The sun of the landing site and, for an animal, its group: both open «Che cosa succede».
        if (sun) {
            U.button('ground-sun', 'SOLE', px + pw - 16 - 62, py + 10, 62, 26, () => followGround(null), {
                small: true
            });
            U.buttons.at(-1).label = 'Il sole e il giorno del sito: che cosa succede';
        }
        // The teaching module that stands at this place (1.82.0).
        const lesson = e && moduleShelf?.at(m.id, e.type, e.index);
        if (lesson) {
            U.button(
                'explore-module',
                'MODULO',
                px + pw - 16 - 84 - (sun ? 68 : 0),
                py + 10,
                84,
                26,
                () => moduleShelf.openModule(moduleKey(m.id, lesson.id)),
                { small: true, active: true }
            );
            U.buttons.at(-1).label = `Apri il modulo «${lesson.titolo}»`;
        }
        if (e?.type === 'species' && e.data.kind === 'animal' && W.eco) {
            U.button('ground-follow', 'SEGUI', px + pw - 16 - 62 - 68, py + 10, 62, 26, () => followGround(e.index), {
                small: true
            });
            U.buttons.at(-1).label = 'Segui ' + e.data.name + ' e guarda che cosa succede';
        }
        if (mobile) {
            U.button(
                'explore-play',
                'CONTROLLI',
                px + pw - 132,
                py - 40,
                132,
                30,
                () => {
                    S.exploreCard = false;
                },
                { small: true }
            );
            U.buttons.at(-1).label = 'Chiudi la scheda e mostra i controlli dell’esploratore';
        }
    }
    if (!mobile) {
        U.text(
            S.flight
                ? `Ipotesi illustrative: il pianeta è in scala ridotta, con ${Math.round((2 * Math.PI * GLOBE_RADIUS) / METRE / 1000)} km di circonferenza; il volo segue la gravità e l’aria della sua carta.`
                : 'Ipotesi illustrative ricavate dalla carta d’identità del pianeta.',
            35,
            h - 112,
            'micro',
            C.muted
        );
        for (const p of W.projections) {
            if (
                !['place', 'settlement', 'site', 'rare', 'find', 'ship'].includes(p.type) ||
                !Number.isFinite(p.x) ||
                p.depth <= 0 ||
                (p.type === 'ship' && aboard)
            )
                continue;
            // In flight (1.97.0) the sites and rare places have their names over their columns (flightLabels).
            if (S.flight && ['site', 'rare', 'find'].includes(p.type)) continue;
            const place =
                    p.type === 'ship'
                        ? { id: 'nave', name: p.name }
                        : (p.type === 'place'
                              ? W.surface.places
                              : p.type === 'site'
                                ? W.surface.sites
                                : p.type === 'rare'
                                  ? W.surface.rares
                                  : p.type === 'find'
                                    ? W.surface.finds
                                    : W.surface.settlements)[p.index],
                on = S.exploreTarget?.type === p.type && S.exploreTarget.index === p.index,
                label =
                    (p.type !== 'ship' && isRegistered({ type: p.type, id: place.id }, exploreRecord(S.selected))
                        ? '✓ '
                        : '') + place.name,
                tw = R.textWidth(label, 'mini') + 24,
                x = p.x - tw / 2,
                y = p.y - 34;
            if (
                x < 20 ||
                x + tw > w - 370 ||
                y < 96 ||
                (y < 250 && x < 760) ||
                y > h - 120 ||
                (S.flight && x < 620 && y + 26 > h - 126 - PLANCIA_H)
            )
                continue;
            R.roundRect(x, y, tw, 26, 13, color(T.bg, 0.88), on ? tint : color(T.line, 1));
            U.text(label, x + 12, y + 6, 'mini', on ? C.pale : C.muted);
        }
    }
    signalBeacons(mobile);
    if (S.flight) flightLabels(mobile);
    // In flight (1.96.0) the panel of the ship has its own ways out: ATTERRA and ORBITA.
    if (!S.flight) {
        U.button(
            'explore-stop',
            mobile ? 'STAZIONI' : wildRegion() ? 'TORNA ALLA BASE' : 'TORNA ALLE STAZIONI',
            35,
            h - 86,
            mobile ? 120 : 220,
            36,
            stopExplore,
            { small: mobile }
        );
        U.button(
            'back-planet',
            mobile ? 'ORBITA' : 'TORNA AL PIANETA',
            mobile ? w - 140 : 267,
            h - 86,
            mobile ? 105 : 190,
            36,
            () => route('orbit'),
            { small: mobile }
        );
    }
    chartUI(mobile);
    zoneMapUI(mobile);
    fadeUI();
}
function researchUI() {
    const w = R.w,
        h = R.h,
        n = RESEARCH[S.node],
        mobile = w < 850;
    title(
        'RETE DELLA RICERCA',
        'LE CONOSCENZE SI COLLEGANO',
        'I legami descrivono connessioni concettuali, non prerequisiti completati o blocchi di accesso.'
    );
    const px = mobile ? 18 : w - 350,
        pw = mobile ? w - 36 : 316,
        py = mobile ? h - 295 : 250,
        ph = mobile ? 211 : 365;
    U.panel(px, py, pw, ph, C.cyan, 0.78);
    U.tag('NODO ' + String(S.node + 1).padStart(2, '0'), px + 18, py + 20);
    wrapClipText(n.label, px + 18, py + 53, pw - 36, 'sub', C.pale, 2);
    const m = moduleById(n.module);
    let available = n.lab || n.module === 'gaia' || m?.status !== 'planned';
    wrapClipText(
        n.lab
            ? 'Laboratorio interattivo con modello dichiarato.'
            : n.module === 'gaia'
              ? 'Dossier trasversale Gaia. Lezioni, ipotesi e limiti del modello.'
              : m?.description || '',
        px + 18,
        py + 113,
        pw - 36,
        'body',
        C.muted,
        mobile ? 2 : 5
    );
    if (!mobile)
        U.text(available ? 'PERCORSO DISPONIBILE' : 'CONTENUTI IN PREPARAZIONE', px + 18, py + 270, 'micro', C.lime);
    U.button(
        'open-node',
        'ESPLORA IL COLLEGAMENTO',
        px + 16,
        py + ph - 54,
        pw - 32,
        39,
        () => {
            if (n.lab) route('lab', { lab: n.lab });
            else if (n.module === 'gaia') openTheory('gaia', n.section || 0);
            else if (m) {
                selectIndex(m.planetIndex);
                openTheory(m.id);
            }
        },
        { active: true }
    );
    for (const p of W.projections) {
        if (p.x > 45 && p.x < px - 20 && p.y > 235 && p.y < h - 80) {
            U.text(RESEARCH[p.index].label, p.x, p.y + 17, 'micro', p.index === S.node ? C.pale : C.muted, {
                align: 'center'
            });
        }
    }
    U.button('node-prev', '◂', 35, h - 84, 44, 34, () => (S.node = (S.node + RESEARCH.length - 1) % RESEARCH.length));
    U.button('node-next', '▸', 87, h - 84, 44, 34, () => (S.node = (S.node + 1) % RESEARCH.length));
    U.text(S.node + 1 + ' / ' + RESEARCH.length + ' NODI', 145, h - 74, 'micro', C.muted);
}
function catalogueUI() {
    const w = R.w,
        h = R.h,
        mobile = w < 850;
    // 3.1.0: con i fogli l'elenco scorre intero, per aree, e sul telefono i comandi salgono sotto il titolo.
    const list = !!fogli?.attivi,
        x = mobile ? 16 : 34,
        ww = w - 2 * x,
        top = list && mobile ? 176 : 245;
    // The console of the simulations sits beside the search, where a student looks for what to do next (2.1.0).
    const pathsW = mobile ? 96 : 150,
        simW = mobile ? 110 : 170,
        searchW = ww - pathsW - simW - 16;
    U.button(
        'search',
        education.short(
            mobile ? S.query || 'CERCA' : 'CERCA: ' + (S.query || 'argomento o codice'),
            searchW - 18,
            'mini'
        ),
        x,
        top,
        searchW,
        42,
        () => startEdit('search'),
        { active: S.editing === 'search' }
    );
    U.button('open-paths', 'PERCORSI', x + searchW + 8, top, pathsW, 42, () => route('paths'), { small: mobile });
    U.button(
        'open-terminal',
        mobile ? 'SIMULA' : 'SIMULAZIONI',
        x + searchW + pathsW + 16,
        top,
        simW,
        42,
        () => route('terminale'),
        { small: mobile }
    );
    U.buttons.at(-1).label = 'Apri la console delle simulazioni';
    let bw = (ww - 20) / 5;
    ['TUTTE', 'MATEMATICA', 'FISICA', 'CHIMICA', 'BIOLOGIA'].forEach((t, i) =>
        U.button(
            'filter-' + i,
            mobile ? ['TUTTE', 'MAT', 'FIS', 'CHI', 'BIO'][i] : t,
            x + i * (bw + 5),
            top + 53,
            bw,
            32,
            () => {
                S.sector = i - 1;
                S.catalogPage = 0;
            },
            { active: S.sector === i - 1, small: mobile }
        )
    );
    const items = data.modules.filter(
        m =>
            (S.sector < 0 || m.sector === S.sector) &&
            (m.title + ' ' + m.code + ' ' + sectors[m.sector] + ' ' + m.description)
                .toLocaleLowerCase('it')
                .includes(S.query.toLocaleLowerCase('it'))
    );
    // 1.106.0: the title says what the filter and the search show.
    title(
        'ARGOMENTI',
        S.sector < 0 && !S.query
            ? 'Tutte le ' + UNIT_COUNT + ' unità'
            : `${S.sector < 0 ? 'Tutte le discipline' : sectors[S.sector]}: ${items.length} unità${S.query ? ' per «' + S.query + '»' : ''}`,
        S.sector === 3 && !(list && mobile)
            ? 'Il settore di biologia è un percorso di astrobiologia: completa il programma di scienze naturali e ne tratta soltanto una parte.'
            : list
              ? mobile
                  ? ''
                  : 'Le unità per area, nell’ordine di studio; la barra dice quanto ne hai fatto.'
              : 'Cerca per nome o filtra per disciplina. Ogni scheda indica l’area della mappa a cui appartiene.'
    );
    if (list) {
        topicsSheet(items, { x, y: top + 96, w: ww, h: h - 44 - top - 96 });
        return;
    }
    const cols = mobile ? 1 : w > 1400 ? 3 : 2,
        rows = Math.max(1, Math.floor((h - 449) / 94)),
        per = cols * rows,
        pages = Math.max(1, Math.ceil(items.length / per));
    S.catalogPage = clamp(S.catalogPage, 0, pages - 1);
    const tileW = (ww - (cols - 1) * 12) / cols;
    items.slice(S.catalogPage * per, (S.catalogPage + 1) * per).forEach((m, i) => {
        const xx = x + (i % cols) * (tileW + 12),
            yy = 348 + Math.floor(i / cols) * 94;
        U.panel(xx, yy, tileW, 82, sectorColors[m.sector], m.planetIndex === S.selected ? 0.82 : 0.55);
        U.text(
            /^\d/.test(m.code) ? 'M' + m.code : m.code,
            xx + (mobile ? 12 : 14),
            yy + (mobile ? 12 : 14),
            mobile ? 'body' : 'sub',
            sectorColors[m.sector]
        );
        const tx = mobile ? xx + 56 : xx + 66,
            tw = tileW - (tx - xx) - 54;
        if (mobile) wrapClipText(m.title, tx, yy + 10, tw, 'mini', C.pale, 2);
        else wrapClipText(m.title, tx, yy + 13, tw, 'body', C.pale, 1);
        U.text(
            fitText(
                (sectors[m.sector] + ' · ' + areaOf(m.planetIndex).name).toUpperCase(),
                tw,
                'micro',
                mobile ? 0 : 0.4
            ),
            tx,
            mobile ? yy + 56 : yy + 50,
            'micro',
            C.muted,
            { track: mobile ? 0 : 0.4 }
        );
        const chapter = !!book?.has(m.id),
            go = () => {
                if (chapter) openChapter(m.id);
                else if (m.curriculum) openCourse(m.id);
                else {
                    selectIndex(m.planetIndex);
                    route('briefing');
                }
            };
        U.button('catalog-unit-' + m.id, '▸', xx + tileW - 44, yy + 24, 32, 32, go, { small: true });
        U.buttons.at(-1).label = (chapter ? 'Leggi il capitolo ' : 'Apri l’unità ') + m.title;
        U.buttons.push({
            id: 'catalog-row-' + m.id,
            label: m.title + ', ' + sectors[m.sector] + ', area ' + areaOf(m.planetIndex).name,
            x: xx,
            y: yy,
            w: tileW - 50,
            h: 82,
            action: go
        });
    });
    U.button('catalog-prev', 'PRECEDENTI', x, h - 85, 126, 36, () => S.catalogPage--, {
        disabled: S.catalogPage === 0
    });
    U.button('catalog-next', 'SUCCESSIVE', w - 160, h - 85, 126, 36, () => S.catalogPage++, {
        disabled: S.catalogPage >= pages - 1
    });
    // On phones the count stands above the two buttons, which it covered (1.104.3).
    U.text(
        `${items.length} RISULTATI · ${S.catalogPage + 1}/${pages}`,
        w / 2,
        mobile ? h - 106 : h - 72,
        'micro',
        C.muted,
        { align: 'center' }
    );
}
/** The units grouped by area in a sheet that scrolls (3.1.0). */
function topicsSheet(items, rect) {
    const P = planetsState(),
        wanted = new Map(items.map(m => [m.planetIndex, m]));
    const key = [
        S.sector,
        S.query,
        selected().id,
        store.data.updatedAt,
        store.data.read.length,
        moduleShelf?.index ? 1 : 0
    ].join('|');
    fogli.mostra(
        'argomenti',
        rect,
        key,
        () =>
            elencoArgomenti(
                sezioniArgomenti(AREAS, i => {
                    const m = wanted.get(i);
                    if (!m) return null;
                    const stato = unitStatus(m, store.data).code;
                    return {
                        id: m.id,
                        codice: /^\d/.test(m.code) ? 'M' + m.code : m.code,
                        titolo: m.title,
                        stato,
                        quota: quotaUnita(P[i], stato),
                        fatto: fattoUnita(P[i], stato),
                        capitolo: !!book?.has(m.id)
                    };
                }),
                { discipline: sectors, scelta: selected().id, vuoto: 'Nessuna unità corrisponde alla ricerca.' }
            ),
        {
            classe: 'f-elenco',
            scala: R.readingScale || 1,
            etichetta: 'Elenco delle unità',
            azione: d => {
                const m = moduleById(d.unita);
                if (!m) return;
                if (d.azione === 'capitolo') openChapter(m.id);
                else if (m.curriculum) openCourse(m.id);
                else {
                    selectIndex(m.planetIndex);
                    route('briefing');
                }
            }
        }
    );
}
function briefingUI() {
    const m = selected(),
        w = R.w,
        h = R.h,
        mobile = w < 850;
    U.tag('DOSSIER / ' + sectors[m.sector].toUpperCase(), 24, 110, C.lime);
    U.wrap(m.title, 24, 139, w - 48, C.pale, 28, 2, mobile ? 'body' : 'sub');
    U.text(coverage(m), 24, 207, 'micro', C.muted);
    const x = mobile ? 18 : Math.max(40, (w - 1050) / 2),
        ww = mobile ? w - 36 : Math.min(1050, w - 80),
        rect = { x, y: 245, w: ww, h: h - 357 - (mobile && h >= 600 ? 48 : 0) };
    U.panel(rect.x, rect.y, rect.w, rect.h, sectorColors[m.sector], 0.94);
    education.select(m.id);
    const d = education.definition;
    education.readingUI(
        U,
        [
            d.narrativeStatus,
            ...d.objectives,
            'Ambito: ' + d.scope + '. Nucleo guidato: non esaurisce tutti i sottotemi del programma.',
            'Prerequisiti consigliati: ' +
                (d.prerequisites.map(id => moduleById(id)?.title || id).join('; ') || 'nessuno') +
                '. La navigazione è libera.'
        ],
        rect,
        'OBIETTIVI E COPERTURA'
    );
    // The fourth button appears once the register says this unit has a bank of templates (2.1.0).
    banche.register().catch(() => {});
    const simulabile = knownScope(banche.registerData, m.id),
        cols = simulabile ? 4 : 3;
    const per = mobile && h >= 600 ? 2 : cols,
        bw = (ww - 8 * (per - 1)) / per,
        by = h - 95 - (per < cols ? 48 : 0),
        at = i => [x + (i % per) * (bw + 8), by + Math.floor(i / per) * 48];
    U.button('brief-course', 'PERCORSO 3D', ...at(0), bw, 40, () => openCourse(m.id), { active: true, small: mobile });
    U.button(
        'brief-read',
        m.lesson ? 'TEORIA ORIGINALE' : 'SPIEGAZIONI',
        ...at(1),
        bw,
        40,
        () => (m.lesson ? openTheory(m.id) : openCourse(m.id, 1)),
        { small: mobile }
    );
    U.button('brief-source', 'DISPENSA PDF', ...at(2), bw, 40, () => openPDF(m.source.pdfPages[0], docOf(m.source)), {
        disabled: !m.source,
        small: mobile
    });
    // 2.2.0: il pulsante dice che la prova è di questa unità, perché l'altra strada è la disciplina intera.
    if (simulabile) {
        U.button(
            'brief-sim',
            mobile ? 'PROVA L’UNITÀ' : 'PROVA DI QUESTA UNITÀ',
            ...at(3),
            bw,
            40,
            () => openSimulation(m.id),
            { small: mobile }
        );
        U.buttons.at(-1).label = 'Prova di questa unità: venti quesiti estratti dai suoi modelli';
    }
}
function documentView(key, rect, { invert = false } = {}) {
    const doc = readerIndex[key];
    if (!doc) {
        U.wrap('Documento non disponibile nel pacchetto.', rect.x + 15, rect.y + 20, rect.w - 30, C.red);
        return;
    }
    const variant = doc.variants[rect.w < 570 ? 'mobile' : 'desktop'],
        scale = rect.w / variant.width;
    S.maxScroll = Math.max(0, variant.height * scale - rect.h);
    S.scroll = clamp(S.scroll, 0, S.maxScroll);
    let pending = false;
    for (const tile of variant.tiles) {
        const y = rect.y + tile.top * scale - S.scroll,
            h = tile.height * scale;
        if (y + h <= rect.y || y >= rect.y + rect.h) continue;
        const top = Math.max(rect.y, y),
            bot = Math.min(rect.y + rect.h, y + h),
            v0 = (top - y) / h,
            v1 = (bot - y) / h;
        const o = cache.draw(tile.file, rect.x, top, rect.w, bot - top, [0, v0, 1, v1], invert);
        pending = pending || o.loading;
        if (o.error) U.text('Errore nella pagina: ' + tile.file, rect.x + 16, top + 20, 'mini', C.red);
    }
    if (pending) U.text('CARICAMENTO DEL TESTO…', rect.x + 14, rect.y + 8, 'mini', C.muted);
    if (S.maxScroll > 0) {
        const xx = rect.x + rect.w + 7,
            hh = Math.max(25, (rect.h * rect.h) / (variant.height * scale));
        R.roundRect(xx, rect.y, 3, rect.h, 1, color('#427472', 0.3));
        R.roundRect(xx, rect.y + ((rect.h - hh) * S.scroll) / S.maxScroll, 3, hh, 1, C.cyan);
    }
    S.visibleDoc = { key, variant, rect, scale };
}
function theoryUI() {
    const w = R.w,
        h = R.h,
        mobile = w < 850,
        l = lessons[S.reader] || lessons['math-c08'],
        s = l.sections[S.section] || l.sections[0];
    S.reader = l.id;
    title(
        l.id === 'gaia' ? 'DOSSIER TRASVERSALE' : 'TEORIA / ' + l.id.toUpperCase(),
        l.title + ' / TEORIA',
        `${S.section + 1} di ${l.sections.length} sezioni · spiegazioni, condizioni, esempi e dimostrazioni`
    );
    const x = mobile ? 16 : 274,
        y = 245,
        ww = mobile ? w - 32 : Math.min(1010, w - x - 45),
        hh = h - y - (mobile ? 162 : 121);
    U.panel(x, y, ww, hh, C.cyan, S.light ? 0.98 : 0.83);
    if (S.light) R.roundRect(x + 1, y + 1, ww - 2, hh - 2, 15, color('#e8eedf', 0.98));
    if (!mobile) {
        U.tag('INDICE DEL MODULO', 32, 250);
        l.sections.forEach((sec, i) => {
            const yy = 281 + i * 43;
            if (yy > h - 150) return;
            U.button(
                'section-' + i,
                sec.sourceSection + ' · ' + sec.title.slice(0, 23) + (sec.title.length > 23 ? '…' : ''),
                30,
                yy,
                224,
                36,
                () => {
                    S.section = i;
                    S.scroll = 0;
                    updateHash();
                },
                { active: i === S.section, small: true }
            );
        });
    }
    documentView(s.id, { x: x + 8, y: y + 10, w: ww - 24, h: hh - 20 }, { invert: S.light });
    const by = h - (mobile ? 142 : 101),
        bw = mobile ? (w - 46) / 3 : 140;
    U.button(
        'previous-section',
        '◂ PRECEDENTE',
        x,
        by,
        bw,
        36,
        () => {
            S.section = Math.max(0, S.section - 1);
            S.scroll = 0;
            updateHash();
        },
        { disabled: S.section === 0, small: mobile }
    );
    U.button(
        'next-section',
        'SUCCESSIVA ▸',
        x + bw + 7,
        by,
        bw,
        36,
        () => {
            S.section = Math.min(l.sections.length - 1, S.section + 1);
            S.scroll = 0;
            updateHash();
        },
        { disabled: S.section === l.sections.length - 1, small: mobile }
    );
    U.button(
        'mark-read',
        store.data.read.includes(s.id) ? 'STUDIATA ✓' : 'SEGNA STUDIATA',
        x + 2 * (bw + 7),
        by,
        mobile ? bw : 160,
        36,
        () => {
            if (!store.data.read.includes(s.id)) store.data.read.push(s.id);
            store.save();
            say('Registrata come studiata; non equivale a una verifica di comprensione.');
        },
        { active: store.data.read.includes(s.id), small: mobile }
    );
    if (mobile) {
        U.button('copy-lesson', 'COPIA', x, h - 97, bw, 34, () => copyText(readerIndex[s.id].plainSource), {
            small: true
        });
        U.button('light-reader', S.light ? 'SCURO' : 'CHIARO', x + bw + 7, h - 97, bw, 34, () => (S.light = !S.light), {
            small: true
        });
        U.button(
            'source-reader',
            l.id === 'gaia' ? 'FONTI' : 'FONTE PDF',
            x + 2 * (bw + 7),
            h - 97,
            bw,
            34,
            () => (l.id === 'gaia' ? route('sources') : openPDF((s.printedPage || l.source.printedPages[0]) + 12)),
            { small: true }
        );
    }
    if (!mobile) {
        U.button('copy-lesson', 'COPIA TESTO', x + 477, by, 132, 36, () => copyText(readerIndex[s.id].plainSource));
        U.button('light-reader', S.light ? 'SCURO' : 'CHIARO', x + 617, by, 90, 36, () => (S.light = !S.light));
        U.button('source-reader', l.id === 'gaia' ? 'FONTI' : 'FONTE PDF', x + 715, by, 120, 36, () =>
            l.id === 'gaia' ? route('sources') : openPDF((s.printedPage || l.source.printedPages[0]) + 12)
        );
    }
}
function pdfUI() {
    const w = R.w,
        h = R.h,
        mobile = w < 850,
        key = docKey(S.pdfDoc),
        d = DOCUMENTS[key],
        index = pageIndex(key),
        p = index?.[S.pdfPage - 1],
        label = printedLabel(key, S.pdfPage, p);
    title(
        'Archivio / dispensa originale',
        d.title,
        `Pagina PDF ${S.pdfPage} di ${d.pages}${label && label !== String(S.pdfPage) ? ' · pagina stampata ' + label : label ? '' : ' · preliminari'}`
    );
    const by = h - 90;
    let bx = mobile ? 16 : 34;
    if (p) {
        const top = 238,
            bottom = h - 110,
            available = bottom - top,
            baseW = Math.min(mobile ? w - 30 : w - 150, 900),
            scale = (baseW / p.width) * S.pdfZoom,
            ww = p.width * scale,
            hh = p.height * scale,
            x = (w - ww) / 2;
        S.maxScroll = Math.max(0, hh - available);
        S.scroll = clamp(S.scroll, 0, S.maxScroll);
        let cropTop = S.scroll / hh,
            cropBottom = Math.min(1, (S.scroll + available) / hh);
        cache.draw(p.file, x, top, ww, (cropBottom - cropTop) * hh, [0, cropTop, 1, cropBottom]);
    } else U.text('Caricamento delle pagine…', w / 2, 300, 'body', C.muted, { align: 'center' });
    U.button(
        'pdf-prev',
        '◂',
        bx,
        by,
        40,
        37,
        () => {
            S.pdfPage = Math.max(1, S.pdfPage - 1);
            S.scroll = 0;
            updateHash();
        },
        { disabled: S.pdfPage === 1 }
    );
    U.button(
        'pdf-next',
        '▸',
        bx + 47,
        by,
        40,
        37,
        () => {
            S.pdfPage = Math.min(d.pages, S.pdfPage + 1);
            S.scroll = 0;
            updateHash();
        },
        { disabled: S.pdfPage === d.pages }
    );
    U.button('pdf-goto', 'PAGINA ' + S.pdfPage, bx + 96, by, 108, 37, () => startEdit('page'), { small: mobile });
    U.button('pdf-plus', '+', bx + 211, by, 38, 37, () => (S.pdfZoom = clamp(S.pdfZoom + 0.2, 0.6, 2)));
    U.button('pdf-minus', '−', bx + 256, by, 38, 37, () => (S.pdfZoom = clamp(S.pdfZoom - 0.2, 0.6, 2)));
    if (!mobile) {
        U.button('pdf-copy', 'COPIA TESTO ESTRATTO', bx + 315, by, 206, 37, () => copyText(p?.text || ''), {
            disabled: !p
        });
        U.button('pdf-original', 'APRI PDF ORIGINALE', bx + 529, by, 200, 37, () =>
            window.open(asset(d.file) + '#page=' + S.pdfPage, '_blank', 'noopener')
        );
    }
}
function labControlsFooter() {
    const w = R.w,
        h = R.h,
        mobile = w < 850,
        labels = [
            ['lab-save', 'CONSERVA A', saveScenario],
            [
                'lab-reset',
                'RIPRISTINA',
                () => {
                    S.lum = 1;
                    S.death = 0.3;
                    S.labValues = {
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
                    };
                    S.labCompare = null;
                    computeLab();
                }
            ],
            ['lab-export', 'ESPORTA JSON', () => exportLab(false)],
            ['lab-csv', 'ESPORTA CSV', () => exportLab(true)]
        ];
    const bw = mobile ? (w - 50) / 3 : 145;
    labels
        .slice(0, mobile ? 3 : S.lab === 'daisyworld' ? 4 : 3)
        .forEach(([id, label, act], i) =>
            U.button(id, label, 30 + i * (bw + 8), h - 85, bw, 36, act, { small: mobile })
        );
}
function labUI() {
    const w = R.w,
        h = R.h,
        mobile = w < 1050;
    title('LABORATORI / MODELLI RIPRODUCIBILI', labNames[S.lab].toUpperCase(), labGoals[S.lab] || '');
    let x = 32,
        y = 242;
    // The tab of the frontier (3.2.0) opens its own laboratories; on phones it is in the first group of four.
    const tabs = mobile ? [...labIds.slice(0, 3), 'frontiera', ...labIds.slice(3)] : [...labIds, 'frontiera'],
        group = Math.floor(tabs.indexOf(S.lab) / 4),
        count = mobile ? 4 : tabs.length,
        bw = mobile ? (w - 73 - 66) / 4 : (w - 64 - 7 * (count - 1)) / count;
    // 3.1.0: where the buttons are narrow each one is as wide as its name asks, so no name is cut.
    const labTab = id =>
        id === 'daisyworld'
            ? 'DAISYWORLD'
            : id === 'rectangle'
              ? 'AREA'
              : id === 'transform'
                ? 'FUNZIONI'
                : id === 'radical'
                  ? 'RADICI'
                  : id === 'linear'
                    ? 'SISTEMI'
                    : id === 'reserve'
                      ? 'RISERVE'
                      : id === 'frontiera'
                        ? 'FRONTIERA'
                        : 'SEGNI';
    const shownLabs = mobile ? tabs.slice(group * 4, group * 4 + 4) : tabs,
        asked = shownLabs.map(id => (w < 600 ? R.textWidth(caseLabel(labTab(id)), 'micro') + 14 : bw)),
        room = w < 600 ? count * bw : 0,
        share = room ? (room - asked.reduce((p, q) => p + q, 0)) / shownLabs.length : 0;
    let labX = x;
    shownLabs.forEach((id, i) => {
        const lw = asked[i] + share;
        U.button(
            'lab-' + id,
            labTab(id),
            labX,
            y,
            lw,
            33,
            () => {
                if (id === 'frontiera') {
                    apriFrontiera({ vista: 'elenco' });
                    return;
                }
                S.lab = id;
                S.labCompare = null;
                computeLab();
                updateHash();
            },
            { active: S.lab === id, small: true }
        );
        if (id === 'frontiera')
            U.buttons.at(-1).label =
                'Laboratori di frontiera: autovettori, ricorsione, automi, macchina di Turing, circuiti quantistici';
        labX += lw + 7;
    });
    if (mobile)
        U.button(
            'more-labs',
            'Altri ▸',
            w - 79,
            y,
            59,
            33,
            () => {
                S.lab = tabs[group ? 0 : 4];
                S.labCompare = null;
                computeLab();
            },
            { small: true }
        );
    if (S.lab === 'daisyworld') daisyUI();
    else mathLabUI();
    labControlsFooter();
}
/** Numbers of the laboratories in Italian (1.105.0): decimal comma and the minus sign. */
const dec = (x, d) => (Number.isFinite(x) ? x.toFixed(d) : String(x)).replace('.', ',').replace(/^-/, '−');
/** `name − c` written with the sign of c: x − 2, x + 2, x. */
const minus = (name, c, d = null) => {
    const t = d === null ? String(Math.abs(c)).replace('.', ',') : dec(Math.abs(c), d);
    return c === 0 ? name : c < 0 ? `${name} + ${t}` : `${name} − ${t}`;
};
/** `+ k` written with the sign of k. */
const plus = (k, d = null) => {
    const t = d === null ? String(Math.abs(k)).replace('.', ',') : dec(Math.abs(k), d);
    return k === 0 ? '' : k < 0 ? ` − ${t}` : ` + ${t}`;
};
function daisyUI() {
    const w = R.w,
        h = R.h,
        d = S.sim.final,
        mobile = w < 1050;
    const right = mobile ? w - 285 : w - 305,
        top = 297;
    if (mobile) {
        U.panel(18, top, w - 36, 165, C.cyan, 0.89);
        U.slider(
            'lum',
            'LUMINOSITÀ L',
            37,
            top + 15,
            w - 74,
            S.lum,
            0.6,
            1.6,
            0.01,
            v => {
                S.lum = v;
                computeLab();
            },
            v => dec(v, 2)
        );
        U.slider(
            'death',
            'MORTALITÀ γ',
            37,
            top + 75,
            w - 74,
            S.death,
            0.1,
            0.6,
            0.01,
            v => {
                S.death = v;
                computeLab();
            },
            v => dec(v, 2)
        );
        const gy = top + 210,
            gh = Math.max(95, h - gy - 185);
        U.graph(
            59,
            gy,
            w - 95,
            gh,
            [
                { points: S.sweep.map(t => [t.luminosity, t.temperatureC]), color: C.amber },
                { points: S.sweep.map(t => [t.luminosity, t.bareC]), color: C.muted }
            ],
            { xmin: 0.6, xmax: 1.6, ymin: -20, ymax: 80, xLabel: 'L (adimensionale)', yLabel: 'Temperatura (°C)' }
        );
        U.text(
            dec(d.temperatureC, 1) +
                ' °C · scure ' +
                dec(d.black * 100, 0) +
                '% · chiare ' +
                dec(d.white * 100, 0) +
                '%',
            34,
            h - 135,
            'mini',
            C.lime
        );
        return;
    }
    // Both graphs, their axis labels and legends fit inside the panel above the footer buttons.
    const gx = Math.max(470, w * 0.35),
        gw = right - gx - 28,
        avail = h - 125 - top - 73 - 49 - 59 - 66,
        gh = Math.max(120, avail * 0.6);
    U.panel(gx - 34, top, gw + 63, h - top - 117, C.cyan, 0.69);
    U.tag('RISPOSTA ALLA LUMINOSITÀ', gx - 10, top + 19);
    U.graph(
        gx,
        top + 73,
        gw,
        gh,
        [
            { points: S.sweep.map(t => [t.luminosity, t.temperatureC]), color: C.amber },
            { points: S.sweep.map(t => [t.luminosity, t.bareC]), color: C.muted }
        ],
        { xmin: 0.6, xmax: 1.6, ymin: -20, ymax: 80, xLabel: 'Luminosità L', yLabel: 'Temperatura (°C)' }
    );
    const mark = gx + (S.lum - 0.6) * gw;
    R.line([mark, top + 73], [mark, top + 73 + gh], color('#e6efe8', 0.65), 1);
    U.text('● Con biologia', gx, top + gh + 122, 'micro', C.amber);
    U.text('● Suolo privo di organismi', gx + 130, top + gh + 122, 'micro', C.muted);
    const py = top + gh + 181,
        ph = Math.max(48, h - 125 - 66 - py);
    U.graph(
        gx,
        py,
        gw,
        ph,
        [
            { points: S.sweep.map(t => [t.luminosity, t.black]), color: C.cyan },
            { points: S.sweep.map(t => [t.luminosity, t.white]), color: C.lime }
        ],
        { xmin: 0.6, xmax: 1.6, ymin: 0, ymax: 1, xLabel: 'Luminosità L', yLabel: 'Frazione di superficie', ticks: 2 }
    );
    U.text('● Margherite scure', gx, py + ph + 52, 'micro', C.cyan);
    U.text('● Margherite chiare', gx + 150, py + ph + 52, 'micro', C.lime);
    U.panel(right, top, 270, h - top - 117, C.lime, 0.84);
    U.tag('ESPERIMENTO CORRENTE', right + 18, top + 18, C.lime);
    // 1.105.0: the rows stay inside the panel and above the button, without the numbers meant for developers.
    U.metric('TEMPERATURA', dec(d.temperatureC, 2) + ' °C', right + 18, top + 50, C.amber);
    U.text('Senza organismi: ' + dec(d.bareC, 2) + ' °C', right + 18, top + 117, 'mini', C.muted);
    U.slider(
        'lum',
        'LUMINOSITÀ L',
        right + 18,
        top + 150,
        234,
        S.lum,
        0.6,
        1.6,
        0.01,
        v => {
            S.lum = v;
            computeLab();
        },
        v => dec(v, 2)
    );
    U.slider(
        'death',
        'MORTALITÀ γ',
        right + 18,
        top + 208,
        234,
        S.death,
        0.1,
        0.6,
        0.01,
        v => {
            S.death = v;
            computeLab();
        },
        v => dec(v, 2)
    );
    U.text('Scure ' + dec(100 * d.black, 1) + '%', right + 18, top + 270, 'body', C.cyan);
    U.text('Chiare ' + dec(100 * d.white, 1) + '%', right + 140, top + 270, 'body', C.lime);
    U.text(
        'Albedo ' +
            dec(d.albedo, 3) +
            ' · ' +
            (S.sim.converged ? 'equilibrio raggiunto' : 'equilibrio non ancora raggiunto'),
        right + 18,
        top + 300,
        'mini',
        S.sim.converged ? C.muted : C.amber
    );
    if (S.labCompare?.lab === 'daisyworld')
        U.text('A: ' + dec(S.labCompare.data.final.temperatureC, 2) + ' °C', right + 18, top + 324, 'mini', C.amber);
    U.button('gaia-model', 'EQUAZIONI E LIMITI', right + 16, Math.max(h - 173, top + 348), 238, 37, () =>
        openTheory('gaia', 3)
    );
    U.tag('DAISYWORLD', 35, top + 20, C.lime);
    U.wrap(
        'Le tessere sulla sfera rappresentano coperture simulate. Il terreno esagonale è una visualizzazione separata.',
        35,
        h - 205,
        Math.max(260, gx - 100),
        C.muted,
        24,
        3
    );
}
function mathData(v = S.labValues) {
    const n = 241,
        range = (a, b, fn) =>
            Array.from({ length: n }, (_, i) => {
                let x = a + ((b - a) * i) / (n - 1);
                return [x, fn(x)];
            });
    if (S.lab === 'rectangle') {
        const m = rectangleModel(v.p, v.x);
        return {
            series: [{ points: range(0, v.p / 2, x => x * (v.p / 2 - x)), color: C.amber }],
            xmin: 0,
            xmax: v.p / 2,
            ymin: 0,
            ymax: ((v.p * v.p) / 16) * 1.1,
            formula: `A(x) = x · (${dec(v.p / 2, v.p % 2 ? 1 : 0)} − x)`,
            explain: `Lati ${dec(v.x, 1)} e ${dec(m.y, 1)} m. Area ${dec(m.area, 2)} m². Massimo ${dec(m.maxArea, 2)} m².`,
            result: m
        };
    }
    if (S.lab === 'transform') {
        const base = v.base || 'quadratic',
            b = v.b ?? 1;
        return {
            series: [
                { points: range(-6, 6, x => transformFunction(x, { base, a: v.a, b, h: v.h, k: v.k })), color: C.cyan },
                { points: range(-6, 6, x => transformFunction(x, { base })), color: C.dim }
            ],
            xmin: -6,
            xmax: 6,
            ymin: -8,
            ymax: 18,
            formula: `g(x) = ${v.a === 1 ? '' : v.a === -1 ? '−' : dec(v.a, 1) + ' '}f(${b === 1 ? minus('x', v.h, 1) : `${b === -1 ? '−' : dec(b, 1)}${v.h === 0 ? 'x' : `(${minus('x', v.h, 1)})`}`})${plus(v.k, 1)}`,
            explain: `Base f(x)=${base === 'sine' ? 'sin(x)' : base === 'absolute' ? '|x|' : 'x²'}. Grigio: base originale. a e b modificano scale e riflessioni; h e k traslano.`
        };
    }
    if (S.lab === 'radical') {
        const square = v.mode === 'square';
        return {
            series: [
                {
                    points: range(-6, 8, x => radicalValue(x, { index: v.index, h: v.h, mode: v.mode || 'root' })),
                    color: C.lime
                }
            ],
            xmin: -6,
            xmax: 8,
            ymin: -4,
            ymax: square ? 12 : 5,
            formula: square
                ? `√((${minus('x', v.h)})²) = |${minus('x', v.h)}|`
                : `f(x) = radice di indice ${v.index} di (${minus('x', v.h)})`,
            explain: square
                ? 'Radice quadrata di un quadrato: dominio reale completo e risultato non negativo. L’indice è fissato a 2.'
                : v.index % 2 === 0
                  ? `Dominio reale: x ≥ ${String(v.h).replace('.', ',').replace('-', '−')}. Radice principale non negativa.`
                  : 'Indice dispari: tutti gli ingressi reali sono ammessi.'
        };
    }
    if (S.lab === 'linear') {
        const m = intersectLines(v.m1, v.q1, v.m2, v.q2);
        return {
            series: [
                { points: range(-6, 6, x => v.m1 * x + v.q1), color: C.cyan },
                { points: range(-6, 6, x => v.m2 * x + v.q2), color: C.amber }
            ],
            xmin: -6,
            xmax: 6,
            ymin: -7,
            ymax: 8,
            formula: `y = ${dec(v.m1, Number.isInteger(v.m1) ? 0 : 1)}x${plus(v.q1)}  ;  y = ${dec(v.m2, Number.isInteger(v.m2) ? 0 : 1)}x${plus(v.q2)}`,
            explain:
                m.type === 'unique'
                    ? `Unica soluzione: x = ${dec(m.x, 3)}, y = ${dec(m.y, 3)}. Sostituendo nelle due equazioni i due membri coincidono.`
                    : m.type === 'infinite'
                      ? 'Le due rette coincidono: infinite soluzioni.'
                      : 'Rette parallele distinte: nessuna soluzione.',
            result: m
        };
    }
    if (S.lab === 'reserve') {
        const value = exponentialReserve(v.initial, v.loss, v.t);
        return {
            series: [{ points: range(0, 50, t => exponentialReserve(v.initial, v.loss, t)), color: C.lime }],
            xmin: 0,
            xmax: 50,
            ymin: 0,
            ymax: v.initial * 1.1,
            formula: `Q(t) = ${v.initial} · (1 − ${dec(v.loss, 2)})^t`,
            explain: `Dopo ${v.t} intervalli: ${dec(value, 3)}. Dimezzamento: ${dec(halfLife(v.loss), 3)} intervalli. Tasso costante assunto.`
        };
    }
    const m = rationalSignAnalysis(v.zeroA, v.zeroB, v.pole),
        pts = range(-7, 7, x => (Math.abs(x - v.pole) < 0.09 ? null : rationalValue(x, v.zeroA, v.zeroB, v.pole)));
    // 1.105.0: the vertical range follows the function away from the asymptote, so both branches stay in view.
    const far = pts
            .filter(([x, y]) => y !== null && Number.isFinite(y) && Math.abs(x - v.pole) > 1.2)
            .map(([, y]) => Math.abs(y)),
        top = Math.min(40, Math.max(10, Math.ceil((Math.max(0, ...far) * 1.15) / 5) * 5));
    const it = n => String(n).replace('.', ',').replace('-', '−');
    return {
        series: [{ points: pts, color: C.cyan }],
        xmin: -7,
        xmax: 7,
        ymin: -top,
        ymax: top,
        formula: `f(x) = (${minus('x', v.zeroA)})(${minus('x', v.zeroB)}) / (${minus('x', v.pole)})`,
        explain: `Punto escluso: ${it(v.pole)}. Zeri ammessi: ${m.zeros.map(it).join(', ') || 'nessuno'}. ${m.removable ? 'Discontinuità eliminabile: la cancellazione non riempie il punto escluso.' : `Il numeratore non si annulla in x = ${it(v.pole)}: vicino al punto escluso la funzione diventa illimitata, con un asintoto verticale.`}`,
        result: m
    };
}
function mathLabUI() {
    const w = R.w,
        h = R.h,
        v = S.labValues,
        m = mathData(),
        mobile = w < 1050;
    const controls = {
        rectangle: [
            ['p', 'PERIMETRO P', 20, 160, 2],
            ['x', 'LATO x', 0.1, v.p / 2 - 0.1, 0.1]
        ],
        transform: [
            ['a', 'FATTORE a', -3, 3, 0.1],
            ['b', 'FATTORE b', -3, 3, 0.1],
            ['h', 'TRASLAZIONE h', -4, 4, 0.1],
            ['k', 'TRASLAZIONE k', -5, 5, 0.1]
        ],
        radical: [
            ['index', 'INDICE', 2, 5, 1],
            ['h', 'ORIGINE h', -4, 4, 0.5]
        ],
        linear: [
            ['m1', 'PENDENZA 1', -3, 3, 0.25],
            ['q1', 'INTERCETTA 1', -5, 5, 0.5],
            ['m2', 'PENDENZA 2', -3, 3, 0.25],
            ['q2', 'INTERCETTA 2', -5, 5, 0.5]
        ],
        reserve: [
            ['initial', 'QUANTITÀ INIZIALE', 20, 300, 10],
            ['loss', 'FRAZIONE PERSA', 0.02, 0.5, 0.01],
            ['t', 'TEMPO', 0, 50, 1]
        ],
        rational: [
            ['zeroA', 'ZERO a', -5, 5, 0.5],
            ['zeroB', 'ZERO b', -5, 5, 0.5],
            ['pole', 'PUNTO ESCLUSO', -5, 5, 0.5]
        ]
    }[S.lab];
    const hasChoice = S.lab === 'transform' || S.lab === 'radical';
    const cx = mobile ? 30 : 38,
        cy = hasChoice && mobile ? 341 : 300,
        cw = mobile ? w - 60 : 246;
    const cols = mobile && controls.length >= 3 ? 2 : 1;
    const rows = Math.ceil(controls.length / cols),
        cellWidth = cw / cols;
    U.panel(cx - 10, cy, cw + 20, mobile ? rows * 61 + 12 : h - cy - 116, C.cyan, 0.85);
    controls.forEach(([key, label, min, max, step], i) =>
        U.slider(
            'param-' + key,
            label,
            cx + 8 + (i % cols) * cellWidth,
            cy + 16 + Math.floor(i / cols) * 61,
            cellWidth - 20,
            v[key],
            min,
            max,
            step,
            value => {
                v[key] = value;
                if (key === 'p') v.x = Math.min(v.x, v.p / 2 - 0.1);
            },
            n =>
                String(Number(n.toFixed(2)))
                    .replace('.', ',')
                    .replace('-', '−')
        )
    );
    const gx = mobile ? 65 : 365,
        gy = mobile ? cy + rows * 61 + 72 : 359,
        gw = mobile ? w - 105 : w - 425,
        gh = Math.max(100, h - gy - 216);
    if (hasChoice) {
        const choices =
            S.lab === 'transform'
                ? [
                      ['quadratic', 'PARABOLA'],
                      ['absolute', 'MODULO'],
                      ['sine', 'SENO']
                  ]
                : [
                      ['root', 'RADICE'],
                      ['square', 'RADICE DI QUADRATO']
                  ];
        const bx = mobile ? 30 : cx + 7,
            by = mobile ? 296 : cy + 16 + rows * 61 + 4,
            totalWidth = mobile ? w - 60 : cw - 14,
            bw = (totalWidth - (choices.length - 1) * 5) / choices.length;
        choices.forEach(([value, label], i) =>
            U.button(
                'model-' + value,
                label,
                bx + i * (bw + 5),
                by,
                bw,
                32,
                () => {
                    if (S.lab === 'transform') v.base = value;
                    else v.mode = value;
                },
                { active: (S.lab === 'transform' ? v.base : v.mode) === value, small: true }
            )
        );
    }
    if (!mobile) U.panel(gx - 40, 300, gw + 70, h - 416, C.cyan, 0.78);
    U.text(m.formula, mobile ? 34 : gx, gy - 43, mobile ? 'mini' : 'sub', C.lime);
    if (S.labCompare?.lab === S.lab) {
        const old = mathData(S.labCompare.data);
        for (const line of old.series) m.series.push({ ...line, color: C.purple });
    }
    U.graph(gx, gy, gw, gh, m.series, {
        xmin: m.xmin,
        xmax: m.xmax,
        ymin: m.ymin,
        ymax: m.ymax,
        xLabel: S.lab === 'reserve' ? 't (intervalli)' : 'x',
        yLabel: S.lab === 'rectangle' ? 'A (m²)' : 'valore'
    });
    U.wrap(m.explain, mobile ? 34 : gx - 15, h - 160, mobile ? w - 68 : gw + 10, C.pale, 22, 2, 'mini');
    if (S.lab === 'rectangle' && mobile)
        U.button('find-square', 'QUADRATO', 30, 206, 111, 27, () => (v.x = v.p / 4), { small: true });
    if (S.lab === 'rectangle' && !mobile) {
        U.button('find-square', 'TROVA IL QUADRATO', cx + 7, cy + 171, cw - 14, 38, () => (v.x = v.p / 4), {
            active: true
        });
        U.text('Area: ' + dec(m.result.area, 2) + ' m²', cx + 7, cy + 235, 'body', C.pale);
        U.text('Massimo: ' + dec(m.result.maxArea, 2) + ' m²', cx + 7, cy + 269, 'body', C.amber);
    }
    if (S.labCompare?.lab === S.lab) {
        const a = S.labCompare.data;
        U.text('SCENARIO A CONSERVATO', mobile ? 34 : cx + 7, mobile ? h - 112 : cy + 335, 'micro', C.amber);
    }
}
function quizList() {
    return S.quizFilter ? questions.filter(q => S.quizFilter.includes(q.id)) : questions;
}
/** The console of the simulations (2.1.0): the register arrives first, the banks of the chosen scope afterwards, and
 * the typed line passes through the hidden editor so a telephone opens its own keyboard on it. The commands and the
 * marking live in src/quiz/terminale.js, which knows nothing of the canvas. */
const banche = bankStore(json);
function openTerminal() {
    if (S.terminal) {
        startEdit('terminale');
        return;
    }
    S.terminal = newTerminal();
    // La scelta sugli argomenti avanzati resta quella dell'ultima volta (2.1.0).
    S.terminal.avanzati = !!store.data.preferences.avanzati;
    S.termInput = '';
    S.termScroll = 0;
    banche
        .register()
        .then(() => {
            const saved = store.data.simulazione;
            if (!saved || (!saved.modelli && !knownScope(banche.registerData, saved.scope))) return;
            return banche.need(saved.modelli ? saved.unita.join(',') : saved.scope, !!saved.avanzati).then(banks => {
                if (!saved.modelli && banche.manca(saved.scope, !!saved.avanzati).length)
                    throw Error('banche mancanti');
                if (termResume(S.terminal, saved, banks, Date.now())) say('Simulazione ripresa dove l’avevi lasciata.');
            });
        })
        .catch(() => say('Registro delle simulazioni irraggiungibile. Riprova più tardi.'));
    startEdit('terminale');
}
/** Keeps the open run and the short history of the results in the diary; the questions are rebuilt from the seed. */
function saveRun() {
    const t = S.terminal;
    if (!t) return;
    store.data.simulazione = t.run && !t.run.ended ? termSnapshot(t) : null;
    store.data.preferences.avanzati = !!t.avanzati;
    const r = t.report;
    // 2.7.0: la prova consegnata entra una volta sola nella padronanza dei concetti e nella storia degli esiti.
    if (r && t.run?.ended && !r.registrata) {
        r.registrata = true;
        aggiornaPadronanza(
            store.data.padronanza,
            t.run.questions,
            t.run.answers,
            new Date().toISOString().slice(0, 10)
        );
        store.data.simulazioni = [
            ...store.data.simulazioni,
            {
                scope: r.scope,
                centesimi: r.centesimi,
                total: r.total,
                correct: r.correct,
                wrong: r.wrong,
                unanswered: r.unanswered,
                seed: r.seed,
                at: new Date().toISOString().slice(0, 10)
            }
        ].slice(-60);
    }
    store.save();
}
/** Runs one line of the console, reading the banks the command needs before handing it over. */
async function termCommand(text) {
    const t = S.terminal;
    if (!t || S.termBusy) return;
    S.termRegistro = false;
    const parts = String(text).trim().split(/\s+/),
        head = (parts[0] || '').toUpperCase();
    S.termScroll = 0;
    if (['SIM', 'SEED', 'SCOPES', 'AMBITI', 'AVANZATI', 'ADVANCED'].includes(head)) {
        S.termBusy = true;
        try {
            if (['SCOPES', 'AMBITI', 'AVANZATI', 'ADVANCED'].includes(head)) await banche.register();
            else {
                const ambito =
                    head === 'SIM'
                        ? chiaveAmbito(parts[1]) || 'tutto'
                        : chiaveAmbito(parts[2]) || t.run?.scope || t.report?.scope || 'tutto';
                await banche.need(ambito, t.avanzati);
                // 2.7.0: con una banca di meno lo stesso seme darebbe altri quesiti, quindi la prova aspetta la rete.
                const n = banche.manca(ambito, t.avanzati).length;
                if (n) {
                    S.termBusy = false;
                    scriviTerm(
                        t,
                        n === 1
                            ? 'Una banca della prova è irraggiungibile: controlla la rete e ripeti il comando.'
                            : `${n} banche della prova sono irraggiungibili: controlla la rete e ripeti il comando.`,
                        'bad'
                    );
                    return;
                }
            }
        } catch {
            say('Banca dei modelli non raggiungibile.');
        }
        S.termBusy = false;
    } else if (head === 'RECUPERO' || head === 'RECUPERA') {
        const u = unitaDaRipassare(store.data.padronanza);
        if (u.length) {
            S.termBusy = true;
            try {
                await banche.need(u.join(','), true);
            } catch {
                say('Banca dei modelli non raggiungibile.');
            }
            S.termBusy = false;
        }
    }
    const prima = t.run?.seed ?? null;
    runCommand(t, text, {
        banks: banche.loaded(),
        catalogo: banche.registerData ? scopesFromRegister(banche.registerData, t.avanzati) : null,
        now: Date.now(),
        padronanza: store.data.padronanza,
        moduli: moduleShelf?.index || null
    });
    if (t.studia) {
        const k = t.studia;
        t.studia = null;
        moduleShelf?.openModule(k, { from: 'ricerca' });
    }
    // 2.3.0: una prova che parte chiude la scelta; il comando SCEGLI la riapre.
    if (t.run && !t.run.ended && S.termScelta) S.termScelta.aperta = false;
    if (t.scegli) {
        t.scegli = false;
        apriScelta();
    }
    // 2.5.0: il referto in PDF e la mappa della prova, chiesti dalla console, si fanno sulla pagina.
    if (t.stampa) {
        t.stampa = false;
        stampaReferto();
    }
    if (t.mappa) {
        t.mappa = false;
        if (R.w < 1180) S.termMappa = !S.termMappa;
        else scriviTerm(t, 'La mappa della prova sta a destra della console.', 'note');
    }
    if (!t.run) S.termMappa = false;
    saveRun();
    // A prova that begins or ends changes the address, so the link always points at the prova on screen (2.1.0).
    if ((t.run?.seed ?? null) !== prima && S.scene === 'terminale') updateHash();
}
/** Apre la scelta della prova, con le unità del registro (2.3.0). */
function apriScelta() {
    const reg = banche.registerData,
        av = !!S.terminal?.avanzati;
    if (!reg) {
        banche
            .register()
            .then(apriScelta)
            .catch(() => say('Registro delle simulazioni irraggiungibile.'));
        return;
    }
    fogli?.prepara();
    if (!S.termScelta) S.termScelta = nuovaScelta(reg, av);
    riallinea(S.termScelta, reg, av);
    S.termScelta.aperta = true;
}
/** Il nome di una unità nella scelta: il codice del catalogo e il titolo. */
function nomeScelta(id) {
    const m = moduleById(id);
    if (!m) return id;
    return `${/^\d/.test(m.code) ? 'M' + m.code : m.code} · ${m.title}`;
}
/**
 * La scelta della prova sulla pagina della console (2.3.0): in alto le quattro discipline, sotto le unità della
 * disciplina in vista, ciascuna con la sua casella, e in fondo il pulsante che avvia la prova su quelle prese.
 */
function sceltaUI(rect, by, bh, rows, mobile, bassa = false) {
    const reg = banche.registerData,
        sc = S.termScelta,
        t = S.terminal;
    riallinea(sc, reg, !!t.avanzati);
    U.panel(rect.x, rect.y, rect.w, rect.h, C.cyan, 0.9);
    const pad = mobile ? 12 : 18,
        x0 = rect.x + pad,
        w0 = rect.w - pad * 2;
    // Le discipline: una senza unità resta spenta e dice che è in preparazione.
    const tw = (w0 - 3 * 8) / 4;
    SCELTA_DISCIPLINE.forEach((d, i) => {
        const tutte = unitaDi(reg, d, sc.avanzati),
            vuota = !tutte.length;
        const etichetta = mobile
            ? ['MAT', 'FIS', 'CHI', 'BIO'][i]
            : vuota
              ? parola(d) + ' · in preparazione'
              : `${parola(d)} · ${tutte.length} unità`;
        U.button(
            'scelta-disc-' + i,
            etichetta,
            x0 + i * (tw + 8),
            rect.y + pad,
            tw,
            38,
            () => {
                sc.disciplina = d;
                sc.pagina = 0;
            },
            { active: sc.disciplina === d, disabled: vuota, small: mobile }
        );
        U.buttons.at(-1).label = vuota
            ? parola(d) + ': banche in preparazione'
            : `Prova di ${parola(d.toLowerCase())}: ${tutte.length} unità`;
    });
    // Le unità nell'ordine del catalogo, lo stesso della pagina ARGOMENTI.
    const posto = u => {
        const i = data.modules.findIndex(m => m.id === u);
        return i < 0 ? 1e6 : i;
    };
    const tutte = unitaDi(reg, sc.disciplina, sc.avanzati).sort((a, b) => posto(a) - posto(b)),
        prese = sc.scelte[sc.disciplina] || new Set();
    const quante = tutte.filter(u => prese.has(u)).length,
        ambito = ambitoDi(sc, reg),
        nq = quesitiDi(sc, reg);
    // Che cosa darà la prova, in una riga: la disciplina intera, una sola unità, o alcune unità.
    const spiega = !ambito
        ? 'Prendi almeno una unità per avviare la prova.'
        : ambito.includes(',')
          ? `${quante} unità prese su ${tutte.length}: prova di ${nq} quesiti presi a turno da quelle unità.`
          : quante === 1
            ? `Una sola unità: prova di ${nq} quesiti su quell'unità.`
            : `Tutte le ${tutte.length} unità: prova complessiva di ${nq} quesiti su tutta la disciplina.`;
    const ry = rect.y + pad + 38 + 14;
    if (mobile)
        U.wrap(bassa ? fit(spiega, w0 - 210, 'micro') : spiega, x0, ry, w0, ambito ? C.lime : C.amber, 17, 2, 'micro');
    else U.text(fit(spiega, w0 - 250, 'mini'), x0, ry + 6, 'mini', ambito ? C.lime : C.amber);
    if (!mobile) {
        U.button('scelta-tutte', 'TUTTE', x0 + w0 - 236, ry, 112, 30, () => tutteNessuna(sc, reg, true), {
            small: true,
            disabled: quante === tutte.length
        });
        U.button('scelta-nessuna', 'NESSUNA', x0 + w0 - 116, ry, 116, 30, () => tutteNessuna(sc, reg, false), {
            small: true,
            disabled: !quante
        });
    }
    // Le unità, una casella ciascuna, a pagine quando non ci stanno tutte.
    const cols = bassa ? (rect.w >= 700 ? 3 : 2) : mobile ? 1 : rect.w >= 1050 ? 3 : 2,
        gy = ry + (mobile ? (bassa ? 24 : 42) : bassa ? 38 : 44),
        th = bassa ? 34 : mobile ? 40 : 44,
        gap = bassa ? 6 : 8;
    const righe = Math.max(1, Math.floor((rect.y + rect.h - (bassa ? 2 : pad + 40) - gy) / (th + gap)));
    const per = righe * cols,
        pagine = Math.max(1, Math.ceil(tutte.length / per));
    sc.pagina = clamp(sc.pagina, 0, pagine - 1);
    const cw = (w0 - (cols - 1) * gap) / cols;
    tutte.slice(sc.pagina * per, (sc.pagina + 1) * per).forEach((u, i) => {
        const bx = x0 + (i % cols) * (cw + gap),
            byy = gy + Math.floor(i / cols) * (th + gap),
            presa = prese.has(u);
        U.button('scelta-u-' + u, '', bx, byy, cw, th, () => alterna(sc, u), { small: true });
        U.buttons.at(-1).label = (presa ? 'Togli ' : 'Prendi ') + nomeScelta(u);
        // La casella: piena e con il segno quando l'unità è presa.
        const cx = bx + 12,
            cy = byy + th / 2 - 9;
        R.roundRect(cx, cy, 18, 18, 4, presa ? C.lime : color('#0b1626', 1), presa ? C.lime : C.dim, 1);
        if (presa) R.text('✓', cx + 3, cy + 1, 'mini', color('#04121c'));
        R.text(
            fit(nomeScelta(u), cw - 50, mobile ? 'micro' : 'mini'),
            cx + 28,
            byy + th / 2 - 8,
            mobile ? 'micro' : 'mini',
            presa ? C.pale : C.muted
        );
    });
    if (pagine > 1) {
        // Con poca altezza le pagine si girano accanto alla spiegazione invece che in fondo al riquadro.
        const py = bassa ? ry - 10 : rect.y + rect.h - pad - 32,
            px = bassa ? x0 + w0 - (mobile ? 196 : 446) : x0,
            ph = bassa ? 28 : 32;
        U.button('scelta-prec', '◂', px, py, 44, ph, () => sc.pagina--, { disabled: sc.pagina === 0, small: true });
        U.button('scelta-succ', '▸', px + 52, py, 44, ph, () => sc.pagina++, {
            disabled: sc.pagina >= pagine - 1,
            small: true
        });
        U.text(`pagina ${sc.pagina + 1} di ${pagine}`, px + 108, py + (bassa ? 7 : 9), 'micro', C.muted);
    }
    // In fondo, al posto dei pulsanti della console: avvia, tutte o nessuna sul telefono, avanzati, terminale.
    const azioni = [
        [
            ambito ? `AVVIA LA PROVA · ${nq} QUESITI` : 'AVVIA LA PROVA',
            () => {
                sc.aperta = false;
                termCommand('SIM ' + ambito);
                startEdit('terminale');
            },
            { active: !!ambito, disabled: !ambito },
            2.4,
            'scelta-avvia'
        ],
        ...(mobile
            ? [
                  [
                      quante === tutte.length ? 'NESSUNA' : 'TUTTE',
                      () => tutteNessuna(sc, reg, quante !== tutte.length),
                      {},
                      1,
                      'scelta-tutte'
                  ]
              ]
            : []),
        [t.avanzati ? 'SOLO BASE' : 'AVANZATI', () => termCommand('AVANZATI'), {}, 1, 'scelta-avanzati'],
        [
            'DOCENTE',
            () => {
                location.href = asset('leggera.html') + '#/docente';
            },
            {},
            1,
            'scelta-docente'
        ],
        [
            'TERMINALE',
            () => {
                sc.aperta = false;
                startEdit('terminale');
            },
            {},
            1,
            'scelta-terminale'
        ]
    ];
    // Sul telefono l'avvio prende da solo la prima riga e gli altri tre stanno sotto.
    const file = mobile && !bassa ? [azioni.slice(0, 1), azioni.slice(1)] : [azioni];
    file.forEach((fila, r) => {
        const somma = fila.reduce((n, a) => n + a[3], 0),
            spazio = rect.w - (fila.length - 1) * 8;
        let bx = rect.x;
        for (const [etichetta, azione, opz, peso, id] of fila) {
            const bw = (spazio * peso) / somma;
            U.button(id, etichetta, bx, by + r * (bh + 8), bw, bh, azione, { small: mobile, ...opz });
            bx += bw + 8;
        }
    });
    U.buttons.find(b => b.id === 'scelta-avvia').label = ambito
        ? `Avvia la prova: ${nq} quesiti su ${scopeLabel(ambito)}`
        : 'Prendi almeno una unità';
    U.buttons.find(b => b.id === 'scelta-docente').label =
        'Prova per la classe: collegamento, codice QR e fogli da stampare';
    U.buttons.find(b => b.id === 'scelta-terminale').label = 'Torna al terminale e scrivi i comandi';
    const avviso = mobile
        ? 'Tocca le unità da prendere, poi avvia la prova.'
        : 'Prendi una disciplina e, dentro di essa, le unità che vuoi; con tutte le unità la prova è quella complessiva della materia.';
    if (!bassa) R.text(fit(avviso, rect.w, 'mini'), rect.x, by + rows * (bh + 8) + 3, 'mini', C.dim);
}
/**
 * Il risultato della prova consegnata, in PDF (2.5.0): un documento vettoriale nei caratteri standard del formato,
 * composto sul posto senza scaricare nulla; il file si scarica con un nome che porta l'ambito e il seme.
 */
async function stampaReferto() {
    const t = S.terminal,
        c = contenutoReferto(t, { quando: new Date(), indirizzo: location.href });
    if (!c || S.termStampa) return;
    S.termStampa = true;
    try {
        const pagine = impaginaReferto(c, misuraReferto);
        const bytes = await pdfReferto(pagine, {
                titolo: `Risultato della simulazione GAIA · ${c.ambito} · seme ${c.seme}`
            }),
            nome = nomeReferto(c);
        const url = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }));
        const a = document.createElement('a');
        a.href = url;
        a.download = nome;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 120000);
        S.termReferto = { nome, pagine: pagine.length, byte: bytes.length };
        scriviTerm(
            t,
            `Risultato scaricato: ${nome} · ${pagine.length} ${pagine.length === 1 ? 'pagina' : 'pagine'} · ${Math.max(1, Math.round(bytes.length / 1024))} kB.`,
            'good'
        );
    } catch (e) {
        scriviTerm(t, 'Composizione del risultato fallita (' + (e?.message || 'errore sconosciuto') + ').', 'bad');
    }
    S.termStampa = false;
}
/** Porta la finestra del registro al punto della barra di scorrimento che sta all'altezza `y` (2.5.0). */
function scrollDaBarra(y) {
    const g = S.termGrid?.guida;
    if (!g) return;
    const k = clamp((y - g.y - g.alto / 2) / Math.max(1, g.h - g.alto), 0, 1);
    S.termScroll = Math.round(g.maxScroll * (1 - k));
}
/** Opens the console on a scope: the unit of a page, a discipline, or everything (2.1.0). */
function openSimulation(scope) {
    S.termQueue = 'SIM ' + scope;
    route('terminale');
}
function terminaleUI() {
    const w = R.w,
        h = R.h,
        mobile = w < 850,
        t = S.terminal;
    if (!t) {
        openTerminal();
        return;
    }
    if (S.termQueue && !S.termBusy) {
        const line = S.termQueue;
        S.termQueue = null;
        if (S.termAvanzati !== null) {
            t.avanzati = S.termAvanzati;
            S.termAvanzati = null;
        }
        termCommand(line);
    }
    if (tickTerminal(t, Date.now())) saveRun();
    const run = t.run && !t.run.ended;
    const scegliendo = !run && !!S.termScelta?.aperta;
    const corrente = run ? t.run.questions[t.run.index] : null,
        data = corrente ? t.run.answers[corrente.id] : null;
    const consultato = run
            ? corrente
            : t.run?.ended
              ? t.run.questions.find(q => q.id === t.lines.findLast?.(l => l.question)?.question)
              : null,
        figura = consultato?.figura || null;
    // 2.7.0: sul telefono la figura prende il posto del titolo, così la domanda resta sullo schermo con le alternative.
    // Su un telefono tenuto in orizzontale il titolo e la seconda fila di pulsanti coprirebbero la console: ne resta una.
    const bassa = h < 560,
        stretta = bassa || (mobile && !!figura && run);
    if (!stretta)
        title(
            'SIMULAZIONI / CONSOLE',
            scegliendo ? 'SCEGLI LA PROVA' : 'TERMINALE',
            mobile
                ? ''
                : scegliendo
                  ? 'Una disciplina intera, oppure soltanto le unità che ti servono.'
                  : run
                    ? 'Rispondi con una lettera; CONSEGNA chiude la prova e dà la valutazione.'
                    : 'SIM <codice unità> prova una sola unità, SIM <disciplina> una materia intera; SCEGLI apre la scelta delle unità.'
        );
    // La console tiene una colonna di lettura comoda invece di allargarsi a tutto lo schermo (2.1.0). 2.5.0: sugli
    // schermi larghi le sta accanto la mappa della prova, sugli altri la mappa si apre sopra il registro.
    const affianco = !mobile && !bassa && w >= 1180,
        lato = affianco ? (w >= 1500 ? 320 : 290) : 0;
    const larga = Math.min(w - 80, 1180 + (lato ? lato + 14 : 0)),
        x = mobile ? 12 : Math.max(40, Math.round((w - larga) / 2));
    const cw = mobile ? w - 24 : larga,
        y = stretta ? 108 : mobile ? 196 : 236;
    const tasti = consoleKeys(t, !affianco),
        rows = mobile && !bassa ? Math.ceil(tasti.length / (run ? 5 : 4)) : 1;
    const bh = mobile ? 42 : 44,
        by = h - (bassa ? 84 : mobile ? 118 : 110) - (rows - 1) * (bh + 8);
    const rect = { x, y, w: cw, h: Math.max(bassa ? 110 : 160, by - y - (bassa ? 8 : 16)) };
    const registro = lato ? { ...rect, w: cw - lato - 14 } : { ...rect };
    // 2.7.0: la figura del quesito: sotto la mappa sullo schermo largo, sopra il registro sugli altri.
    const altaFigura = figura
        ? lato
            ? Math.min(Math.round(rect.h * 0.42), 250)
            : Math.min(Math.round(rect.h * (stretta ? 0.3 : 0.38)), 220)
        : 0;
    const fianco = bassa && figura ? Math.min(260, Math.round(cw * 0.34)) : 0;
    if (fianco) registro.w -= fianco + 8;
    else if (altaFigura && !lato) {
        registro.y += altaFigura + 8;
        registro.h -= altaFigura + 8;
    }
    // 2.3.0: alla prima apertura, senza una prova in corso né un comando in arrivo, la pagina mostra la scelta.
    // Una prova in corso la chiude, perché la scelta vale soltanto prima di cominciare.
    if (!S.termScelta && !run && !S.termQueue && banche.registerData) apriScelta();
    if (run && S.termScelta) S.termScelta.aperta = false;
    if (S.termScelta?.aperta && banche.registerData) {
        sceltaUI(rect, by, bh, mobile && !bassa ? 2 : 1, mobile, bassa);
        return;
    }
    // 2.5.0: al posto della pioggia di glifi, gli effetti di uno schermo a fosfori: l'accensione quando si arriva
    // sulla pagina, la banda di ritraccia e la vignettatura. Con il moto disattivato restano soltanto le righe fisse.
    const vivo = !motionReduced(),
        adesso = Date.now();
    if (!S.termVisto || adesso - S.termVisto > 1500) S.termAcceso = adesso;
    S.termVisto = adesso;
    // Le righe nuove compaiono carattere per carattere, come su una telescrivente.
    const quante = t.lines.length;
    if (quante !== S.termRighe) {
        S.termSvela = vivo && quante > S.termRighe ? { righe: S.termGrid?.rows ?? 0, da: Date.now() } : null;
        S.termRighe = quante;
        S.termScroll = 0;
        S.termCapo = true;
    }
    if (S.termSvela && S.termGrid?.finito) S.termSvela = null;
    const due = v => String(v).padStart(2, '0'),
        oggi = new Date(adesso);
    // Under the sheet of the question the register stays at its end, so its pill does not show (3.1.0).
    if (t.scheda && !S.termRegistro && fogli?.attivi) {
        S.termScroll = 0;
        S.termCapo = false;
    }
    S.termGrid = paintConsole(R, C, color, registro, t, {
        input: S.termInput,
        caret: S.editing === 'terminale' && Math.floor(performance.now() / 500) % 2 === 0,
        scroll: S.termScroll,
        now: adesso,
        answered: data || null,
        svela: S.termSvela,
        crt: vivo ? { fase: performance.now() / 1000, acceso: S.termAcceso } : null,
        ora: `${due(oggi.getHours())}:${due(oggi.getMinutes())}`
    });
    if (S.termCapo) {
        S.termCapo = false;
        S.termScroll = S.termGrid.capo;
    }
    S.termScroll = clamp(S.termScroll, 0, S.termGrid.maxScroll);
    // 3.1.0: il quesito, o la sua correzione, sta in un foglio sopra il registro, con le formule composte; il pulsante
    // «Registro» lo toglie e riporta le righe della console.
    const G = S.termGrid,
        foglio =
            t.scheda && !S.termRegistro && fogli?.attivi && !(S.termMappa && !lato)
                ? fogli.mostra(
                      'quesito',
                      {
                          x: registro.x + 1,
                          y: registro.y + G.testa + 1,
                          w: registro.w - 2,
                          h: G.prompt.y - 5 - registro.y - G.testa
                      },
                      chiaveScheda(t),
                      () =>
                          schedaQuesito(t, {
                              studia: q => moduloPer(moduleShelf?.index, q.unita, q.concetti?.[0] || q.topic)
                          }),
                      {
                          classe: 'f-quesito',
                          scala: R.readingScale || 1,
                          etichetta: 'Quesito',
                          riserva: () => schedaQuesito(t, { formuleComposte: false }),
                          azione: d => {
                              if (d.azione === 'scelta') {
                                  termCommand(d.scelta);
                                  startEdit('terminale');
                              } else if (d.azione === 'registro') {
                                  S.termRegistro = true;
                                  startEdit('terminale');
                              } else if (d.azione === 'studia') moduleShelf?.openModule(d.modulo, { from: 'ricerca' });
                          }
                      }
                  )
                : null;
    // Il tocco sulla console porta a scrivere. Questo rettangolo entra nell'elenco prima delle alternative, perché
    // l'ultimo pulsante aggiunto è quello che risponde al tocco: messo in fondo, copriva le alternative e un tocco
    // su una risposta apriva soltanto la tastiera (2.2.0).
    U.buttons.push({
        id: 'term-focus',
        label: 'Scrivi un comando',
        x: registro.x,
        y: registro.y,
        w: registro.w,
        h: registro.h,
        action: () => startEdit('terminale')
    });
    // 2.5.0: la barra di scorrimento si afferra e si trascina; la pastiglia in fondo riporta alle ultime righe.
    const guida = foglio ? null : S.termGrid.guida;
    if (t.scheda && S.termRegistro && fogli?.attivi)
        U.button(
            'term-scheda',
            'QUESITO COMPOSTO',
            registro.x + registro.w - 190,
            registro.y + G.testa + 6,
            172,
            30,
            () => {
                S.termRegistro = false;
                startEdit('terminale');
            },
            { small: true, key: '' }
        );
    if (guida)
        U.buttons.push({
            id: 'term-barra',
            label: 'Scorri il registro',
            x: guida.x,
            y: guida.y,
            w: guida.w,
            h: guida.h,
            action: () => {}
        });
    const fondo = foglio ? null : S.termGrid.fondo;
    if (fondo)
        U.buttons.push({
            id: 'term-fondo',
            label: 'Torna alle ultime righe',
            ...fondo,
            action: () => {
                S.termScroll = 0;
                startEdit('terminale');
            }
        });
    // La mappa della prova: accanto al registro, oppure sopra di esso quando la si apre sul telefono.
    const sec = run ? termTrascorso(t, adesso) : 0,
        ore = Math.floor(sec / 3600);
    const orologio = run
        ? (ore ? ore + ':' : '') + due(ore ? Math.floor(sec / 60) % 60 : Math.floor(sec / 60)) + ':' + due(sec % 60)
        : '';
    const storia = store.data.simulazioni || [];
    S.termFigura =
        altaFigura && !(S.termMappa && !lato)
            ? lato
                ? { x: x + cw - lato, y: y + rect.h - altaFigura, w: lato, h: altaFigura }
                : fianco
                  ? { x: x + cw - fianco, y: rect.y, w: fianco, h: rect.h }
                  : { x: rect.x, y: rect.y, w: rect.w, h: altaFigura }
            : null;
    if (S.termFigura) paintFigura(R, C, color, S.termFigura, figura);
    const vediMappa = lato || (S.termMappa && t.run);
    if (vediMappa) {
        const mr = lato
            ? { x: x + cw - lato, y, w: lato, h: rect.h - (altaFigura ? altaFigura + 8 : 0) }
            : { x: rect.x + 6, y: rect.y + 6, w: rect.w - 12, h: rect.h - 12 };
        const m = paintMappa(R, C, color, mr, t, { now: adesso, hover: U.hover, storia, orologio, sopra: !lato });
        if (!lato) {
            U.buttons.push({ id: 'term-mappa-sfondo', label: 'Mappa della prova', ...mr, action: () => {} });
            U.button(
                'term-mappa-chiudi',
                'CHIUDI',
                mr.x + mr.w - 92,
                mr.y + 4,
                84,
                26,
                () => {
                    S.termMappa = false;
                },
                { small: true }
            );
        }
        for (const c of m.celle)
            U.buttons.push({
                id: c.id,
                label: (t.run?.ended ? 'Correzione del quesito ' : 'Vai al quesito ') + c.n,
                x: c.x,
                y: c.y,
                w: c.w,
                h: c.h,
                action: () => {
                    if (!lato) S.termMappa = false;
                    termCommand(c.comando);
                    startEdit('terminale');
                }
            });
        if (!lato) {
            drawTermKeys(t, tasti, x, by, cw, bh, rows, mobile);
            return;
        }
    }
    // Le alternative del quesito in corso si scelgono con un tocco, oltre che con la lettera (2.1.0).
    // Il registro può portare lo stesso quesito più volte, per esempio dopo INDIETRO: vale l'ultima copia scritta.
    const ultime = new Map();
    if (foglio) {
        // Le alternative del foglio entrano nell'elenco dei pulsanti con il loro posto sullo schermo, per la tastiera.
        if (run)
            for (const p of fogli.posti('quesito', 'scelta'))
                U.buttons.push({
                    id: 'term-scelta-' + p.valore,
                    label: 'Risposta ' + p.valore,
                    x: p.x,
                    y: p.y,
                    w: p.w,
                    h: p.h,
                    action: () => {
                        termCommand(p.valore);
                        startEdit('terminale');
                    }
                });
        drawTermKeys(t, tasti, x, by, cw, bh, rows, mobile);
        return;
    }
    for (const s of S.termGrid.scelte)
        if (s.viva && (!ultime.has(s.answer) || ultime.get(s.answer).y < s.y)) ultime.set(s.answer, s);
    for (const s of ultime.values()) {
        if (U.hover === 'term-scelta-' + s.answer && data !== s.answer)
            R.roundRect(s.x, s.y, s.w, s.h, 7, color('#8ab8ff', 0.12));
        U.buttons.push({
            id: 'term-scelta-' + s.answer,
            label: 'Risposta ' + s.answer,
            x: s.x,
            y: s.y,
            w: s.w,
            h: s.h,
            action: () => {
                termCommand(s.answer);
                startEdit('terminale');
            }
        });
    }
    // 2.7.0: i concetti da riprendere aprono il loro modulo con un tocco; ogni riga vale per l'elenco in cui sta.
    for (const l of S.termGrid.legami) {
        const id = `term-studia-${l.n}-${l.riga}`;
        if (U.hover === id) R.roundRect(l.x, l.y, l.w, l.h, 6, color('#ff9c8a', 0.14));
        U.buttons.push({
            id,
            label: 'Studia il concetto ' + l.n,
            x: l.x,
            y: l.y,
            w: l.w,
            h: l.h,
            action: () => {
                t.daStudiare = l.elenco;
                termCommand('STUDIA ' + l.n);
            }
        });
    }
    drawTermKeys(t, tasti, x, by, cw, bh, rows, mobile);
}
/** I pulsanti della console: le cinque lettere strette come tasti, i comandi larghi quanto serve alla parola. */
function drawTermKeys(t, list, x, by, cw, bh, rows, mobile) {
    const peso = list.map(([l]) => (l.length === 1 ? 1 : l.length <= 3 ? 1.4 : 2.1));
    const per = Math.ceil(list.length / rows),
        gap = 8;
    let i0 = 0;
    for (let r = 0; r < rows; r++) {
        const fetta = list.slice(i0, i0 + per),
            pesi = peso.slice(i0, i0 + per);
        const somma = pesi.reduce((a, b) => a + b, 0),
            spazio = cw - (fetta.length - 1) * gap;
        let bx = x;
        fetta.forEach(([label, command], j) => {
            const bw = (spazio * pesi[j]) / somma;
            U.button(
                'term-' + command,
                label,
                bx,
                by + r * (bh + gap),
                bw,
                bh,
                () => {
                    termCommand(command);
                    startEdit('terminale');
                },
                {
                    small: mobile,
                    key: '',
                    active: command === 'MAPPA' && S.termMappa,
                    disabled: command === 'PDF' && S.termStampa
                }
            );
            bx += bw + gap;
        });
        i0 += per;
    }
    if (R.h < 560) return; // in orizzontale l'avviso starebbe sopra il piè di pagina
    const ky = by + rows * (bh + 8) + 3;
    const avviso = S.termBusy
        ? 'Lettura della banca dei modelli…'
        : S.termStampa
          ? 'Composizione del risultato in PDF…'
          : mobile
            ? 'Tocca la console per scrivere; trascina per scorrere il registro.'
            : 'Scrivi il comando e premi Invio; rotella, trascinamento, ↑ ↓ e PagSu PagGiù scorrono il registro, Inizio e Fine vanno ai due capi, Esc torna indietro.';
    R.text(fit(avviso, cw, 'mini'), x, ky, 'mini', C.dim);
}
function quizUI() {
    const w = R.w,
        h = R.h,
        mobile = w < 850,
        qs = quizList();
    if (!qs.length) {
        S.quizFilter = null;
        say('Nessun errore controllato da ripassare.');
        return;
    }
    S.quizIndex = clamp(S.quizIndex, 0, qs.length - 1);
    const q = qs[S.quizIndex],
        answers = S.quizMode === 'exam' ? S.exam : store.data.quiz,
        answer = answers[q.id];
    title(
        'FUNZIONI / QUESITI DELLA DISPENSA',
        S.quizMode === 'exam' ? 'VERIFICA' : 'ALLENAMENTO',
        `Quesito ${q.id} · ${S.quizIndex + 1}/${qs.length} · ${S.quizMode === 'exam' ? 'correzione alla consegna' : 'spiegazione dopo il controllo'}`
    );
    const x = mobile ? 14 : 270,
        y = 243,
        ww = mobile ? w - 28 : Math.min(950, w - x - 50),
        hh = h - y - 167;
    U.panel(x, y, ww, hh, C.cyan, 0.87);
    const shownSolution = S.quizSolution && (S.quizMode === 'training' ? answer?.checked : S.examSubmitted);
    documentView(q.id + (shownSolution ? '-solution' : '-question'), { x: x + 8, y: y + 8, w: ww - 24, h: hh - 16 });
    if (!shownSolution) {
        const doc = S.visibleDoc;
        for (const o of doc.variant.options) {
            const yy = doc.rect.y + o.y * doc.scale - S.scroll,
                oh = o.height * doc.scale,
                top = Math.max(doc.rect.y, yy),
                bottom = Math.min(doc.rect.y + doc.rect.h, yy + oh);
            if (bottom <= top) continue;
            const selectedAnswer = answer?.answer === o.id;
            R.roundRect(
                doc.rect.x,
                top,
                doc.rect.w,
                bottom - top,
                7,
                color('#50afa0', selectedAnswer ? 0.11 : 0),
                selectedAnswer ? C.lime : null,
                3
            );
            U.buttons.push({
                id: 'answer-' + o.id,
                label: 'Risposta ' + o.id,
                x: doc.rect.x,
                y: top,
                w: doc.rect.w,
                h: bottom - top,
                disabled: S.quizMode === 'exam' && S.examSubmitted,
                action: () => {
                    answers[q.id] = { answer: o.id, checked: false };
                    S.quizSolution = false;
                    if (S.quizMode === 'training') store.save();
                }
            });
        }
    }
    const by = h - 148,
        bw = mobile ? (w - 48) / 3 : 158;
    U.button(
        'quiz-prev',
        '◂',
        x,
        by,
        mobile ? 46 : 55,
        35,
        () => {
            S.quizIndex = Math.max(0, S.quizIndex - 1);
            S.scroll = 0;
            S.quizSolution = false;
        },
        { disabled: S.quizIndex === 0 }
    );
    U.button(
        'quiz-next',
        '▸',
        x + (mobile ? 53 : 63),
        by,
        mobile ? 46 : 55,
        35,
        () => {
            S.quizIndex = Math.min(qs.length - 1, S.quizIndex + 1);
            S.scroll = 0;
            S.quizSolution = false;
        },
        { disabled: S.quizIndex >= qs.length - 1 }
    );
    if (S.quizMode === 'training')
        U.button(
            'quiz-check',
            answer?.checked ? (S.quizSolution ? 'CONSEGNA' : 'SOLUZIONE') : 'CONTROLLA',
            x + (mobile ? 112 : 135),
            by,
            mobile ? ww - 116 : 170,
            35,
            () => {
                if (!answer?.answer) {
                    say('Seleziona prima una risposta.');
                    return;
                }
                if (!answer.checked) {
                    answer.checked = true;
                    store.save();
                    say(
                        answer.answer === q.correctOptionId
                            ? 'Risposta corretta. Leggi il ragionamento.'
                            : 'Risposta da rivedere. Consulta la spiegazione.'
                    );
                    S.quizSolution = true;
                } else S.quizSolution = !S.quizSolution;
                S.scroll = 0;
            }
        );
    else
        U.button(
            'quiz-submit',
            S.examSubmitted ? 'SOLUZIONE' : 'CONSEGNA VERIFICA',
            x + (mobile ? 112 : 135),
            by,
            mobile ? ww - 116 : 210,
            35,
            () => {
                if (S.examSubmitted) {
                    S.quizSolution = !S.quizSolution;
                    S.scroll = 0;
                    return;
                }
                S.examSubmitted = true;
                for (const [id, a] of Object.entries(S.exam)) {
                    a.checked = true;
                    store.data.quiz[id] = a;
                }
                store.save();
                const g = grade(questions, S.exam);
                say(`${g.correct} corrette, ${g.wrong} errate, ${g.unanswered} non risposte.`);
            }
        );
    if (!mobile) {
        U.tag('MODALITÀ', 33, 254);
        U.button(
            'mode-training',
            'ALLENAMENTO',
            31,
            288,
            212,
            38,
            () => {
                S.quizMode = 'training';
                S.quizSolution = false;
                S.scroll = 0;
            },
            { active: S.quizMode === 'training' }
        );
        U.button(
            'mode-exam',
            'NUOVA VERIFICA',
            31,
            337,
            212,
            38,
            () => {
                S.quizMode = 'exam';
                S.exam = {};
                S.examSubmitted = false;
                S.quizIndex = 0;
                S.quizFilter = null;
                S.quizSolution = false;
                S.scroll = 0;
            },
            { active: S.quizMode === 'exam' }
        );
        U.button(
            'review-errors',
            'RIPASSA GLI ERRORI',
            31,
            386,
            212,
            38,
            () => {
                S.quizFilter = questions
                    .filter(v => store.data.quiz[v.id]?.checked && store.data.quiz[v.id].answer !== v.correctOptionId)
                    .map(v => v.id);
                S.quizMode = 'training';
                S.quizIndex = 0;
                S.scroll = 0;
                S.quizSolution = false;
            },
            { small: true }
        );
        U.button(
            'all-questions',
            'TUTTI I QUESITI',
            31,
            435,
            212,
            38,
            () => {
                S.quizFilter = null;
                S.quizIndex = 0;
                S.scroll = 0;
                S.quizSolution = false;
            },
            { small: true }
        );
        let graded = S.quizMode === 'exam' ? S.examSubmitted : null;
        const g = grade(questions, answers);
        U.tag('RISULTATI', 34, 506, C.muted);
        if (S.quizMode === 'training' || graded) {
            U.text(g.correct + ' corrette', 34, 540, 'sub', C.lime);
            U.text(g.wrong + ' errate', 34, 576, 'body', C.red);
            U.text(g.unanswered + ' non risposte', 34, 608, 'body', C.muted);
        } else U.text(40 - g.unanswered + ' / 40 risposte', 34, 540, 'body', C.pale);
        U.button('quiz-source', 'FONTE ORIGINALE', 31, 670, 212, 37, () => openPDF(q.source.pdfPage));
    }
    if (mobile) {
        const mw = (w - 44) / 3;
        U.button(
            'mode-training',
            'ALLENAMENTO',
            14,
            h - 68,
            mw,
            26,
            () => {
                S.quizMode = 'training';
                S.quizSolution = false;
                S.scroll = 0;
            },
            { active: S.quizMode === 'training', small: true }
        );
        U.button(
            'mode-exam',
            'VERIFICA',
            22 + mw,
            h - 68,
            mw,
            26,
            () => {
                S.quizMode = 'exam';
                S.exam = {};
                S.examSubmitted = false;
                S.quizIndex = 0;
                S.quizFilter = null;
                S.quizSolution = false;
                S.scroll = 0;
            },
            { active: S.quizMode === 'exam', small: true }
        );
        U.button(
            'review-errors',
            'ERRORI',
            30 + mw * 2,
            h - 68,
            mw,
            26,
            () => {
                S.quizFilter = questions
                    .filter(v => store.data.quiz[v.id]?.checked && store.data.quiz[v.id].answer !== v.correctOptionId)
                    .map(v => v.id);
                S.quizMode = 'training';
                S.quizIndex = 0;
                S.scroll = 0;
                S.quizSolution = false;
            },
            { small: true }
        );
    }
    U.text(answer?.answer ? 'Scelta: ' + answer.answer : 'Nessuna scelta registrata', x, h - 92, 'mini', C.muted);
    if (S.quizMode === 'training' && answer?.checked)
        U.text(
            answer.answer === q.correctOptionId ? 'CORRETTA' : 'DA RIVEDERE',
            x + 230,
            h - 92,
            'mini',
            answer.answer === q.correctOptionId ? C.lime : C.red
        );
}
function startEdit(mode) {
    S.editing = mode;
    editor.value =
        mode === 'search'
            ? S.query
            : mode === 'page'
              ? String(S.pdfPage)
              : mode === 'terminale'
                ? S.termInput
                : store.data.notes[S.journalTab] || '';
    editor.focus();
    if (mode === 'page') editor.select();
    else editor.setSelectionRange(editor.value.length, editor.value.length);
    say(
        mode === 'page'
            ? 'Scrivi un numero di pagina e premi Invio.'
            : mode === 'search'
              ? 'Digita per cercare; Esc termina la ricerca.'
              : mode === 'terminale'
                ? 'Scrivi il comando e premi Invio; Esc lascia la console.'
                : 'Scrivi gli appunti. Salva o premi Esc per tornare alla navigazione.'
    );
}
function finishEdit(save = true) {
    if (S.editing === 'notes' && save) {
        store.data.notes[S.journalTab] = editor.value.slice(0, 30000);
        store.save();
        say('Appunti salvati' + (store.persistent ? ' nel browser.' : ' per la sessione; esporta una copia.'));
    }
    if (S.editing === 'page') {
        const n = Number(editor.value);
        const pages = DOCUMENTS[docKey(S.pdfDoc)].pages;
        if (Number.isInteger(n) && n >= 1 && n <= pages) {
            S.pdfPage = n;
            S.scroll = 0;
            updateHash();
        } else say('La pagina deve essere compresa tra 1 e ' + pages + '.');
    }
    S.editing = null;
    editor.blur();
    canvas.focus();
}
/** Text of the exploration diary: totals, then the registered species and places, planet by planet. */
let exploreLogCache = ['', ''];
/** Map part of the exploration diary: systems visited and passages opened, with what opened them. */
function mapLog() {
    const e = exploration(passages, store.data),
        read = new Set(store.data.read),
        title = id => moduleById(id)?.title || id,
        rows = [];
    rows.push(
        `Sistemi visitati: ${e.visited} su ${e.systems}. Passaggi scoperti: ${e.opened} su ${e.passages}, ${e.lanes} corsie nello stesso braccio e ${e.jumps} porte di salto fra bracci diversi. Un passaggio si apre leggendo fino in fondo la sezione di un capitolo che rimanda a un’altra area, oppure arrivando ai collegamenti di un percorso guidato.`
    );
    for (const p of passages.filter(p => e.open.has(p.id))) {
        const via = [
            ...new Set(
                p.links
                    .filter(l => linkOpen(l, store.data, read))
                    .map(
                        l => (l.via === 'capitolo' ? 'dal capitolo «' : 'dal percorso guidato «') + title(l.from) + '»'
                    )
            )
        ].slice(0, 3);
        rows.push(
            `${p.kind === 'salto' ? 'Porta di salto' : 'Corsia'} fra «${AREAS[p.systems[0]].name}» e «${AREAS[p.systems[1]].name}», aperta ${via.length > 1 ? via.slice(0, -1).join(', ') + ' e ' + via.at(-1) : via[0]}.`
        );
    }
    return rows;
}
function exploreLog() {
    const key =
        store.data.updatedAt +
        '|' +
        JSON.stringify(store.data.explore) +
        '|' +
        store.data.read.length +
        '|' +
        JSON.stringify(Object.values(store.data.courses || {}).map(r => r.stage + (r.completedAt ? 'c' : ''))) +
        '|' +
        (store.data.atlas?.visited || []).length;
    if (exploreLogCache[0] === key) return exploreLogCache[1];
    const genomes = planetGenomes(),
        species = planetSpecies(),
        endemics = planetEndemics(),
        places = genomes.map(placeList),
        rows = [],
        physics = planetPhysics();
    let s = 0,
        l = 0,
        planets = 0,
        measuredPlanets = 0,
        landings = 0,
        walked = 0,
        driven = 0;
    for (const rec of Object.values(store.data.explore)) {
        if (rec.v === 1 || rec.s.length) landings++;
        walked += rec.p?.w || 0;
        driven += rec.p?.d || 0;
    }
    for (const [key, rec] of Object.entries(store.data.explore)) {
        const i = Number(key),
            m = data.modules[i],
            measured = (rec.m || []).map(id => INSTRUMENTS.find(x => x.id === id)?.name).filter(Boolean);
        if (
            !m ||
            !(
                rec.s.length +
                rec.l.length +
                measured.length +
                (rec.p ? 1 : 0) +
                (rec.b?.length || 0) +
                (rec.r?.length || 0) +
                (rec.n?.length || 0) +
                (rec.f?.length || 0) +
                (rec.e?.length || 0)
            )
        )
            continue;
        planets++;
        s += rec.s.length;
        l += rec.l.length;
        if (measured.length) measuredPlanets++;
        const sp = [...species[i], ...endemics[i]]
                .filter(x => rec.s.includes(x.id))
                .map(x => x.name + ' (' + x.label + ')'),
            pl = places[i].filter(x => rec.l.includes(x.id)).map(x => x.name);
        const d = rec.m?.includes('biofirme') ? diagnosis(physics[i], species[i].length, landed(i)) : null,
            lovelock = d
                ? 'Diagnosi di Lovelock: ' +
                  VERDICTS[d.verdict] +
                  (d.outcome === 'da-verificare' ? '' : ', ' + OUTCOMES[d.outcome]) +
                  '.'
                : '';
        // The explorer on the ground (1.68.0): distances in metres and the best jump against the Earth's 49 cm.
        const p = rec.p,
            trip = p
                ? `Esploratore: ${p.w} m a piedi, ${p.d} m in rover, ${p.n === 1 ? '1 salto' : p.n + ' salti'}${p.n ? ', il più alto di ' + p.j + ' cm (sulla Terra la stessa spinta dà ' + Math.round(((JUMP * JUMP) / (2 * G0)) * 100) + ' cm)' : ''}${p.z ? `; con lo zaino a reazione è salito fino a ${(p.z / 100).toFixed(1).replace('.', ',')} m` : ''}.`
                : '';
        // The biomes crossed (1.71.0), in the order of the planet's list, out of the five to eight it has.
        const own = biomesOf(genomes[i]),
            crossed = own.filter(id => rec.b?.includes(id)).map(id => BIOME[id].name),
            biomes = crossed.length
                ? `Biomi attraversati: ${crossed.join(', ')} (${crossed.length} su ${own.length}).`
                : '';
        // The sites registered (1.73.0), with their kind; the list of a planet other than the open one is made once.
        const sites = rec.r?.length
                ? sitesOf(i)
                      .filter(x => rec.r.includes(x.id))
                      .map(x => `${x.name} (${SITE_KINDS[x.kind].label})`)
                : [],
            seen = sites.length ? 'Siti: ' + sites.join(', ') + '.' : '';
        // The rare places registered (1.74.0), with their kind.
        const rares = rec.n?.length
                ? raresOf(i)
                      .filter(x => rec.n.includes(x.id))
                      .map(x => `${x.name} (${RARE_KINDS[x.kind].label})`)
                : [],
            wonders = rares.length ? 'Luoghi rari: ' + rares.join(', ') + '.' : '';
        // The minor places registered (1.78.0), with their kind.
        const finds = rec.f?.length
                ? findsOf(i)
                      .filter(x => rec.f.includes(x.id))
                      .map(x => `${x.name} (${FIND_KINDS[x.kind].label})`)
                : [],
            minor = finds.length ? 'Luoghi minori: ' + finds.join(', ') + '.' : '';
        // The weather met (1.79.0), in the order of the kinds.
        const seenSky = Object.keys(WEATHER_KINDS)
                .filter(k => rec.e?.includes(k))
                .map(k => WEATHER_KINDS[k].label),
            sky = seenSky.length ? 'Meteo osservato: ' + seenSky.join(', ') + '.' : '';
        // The landings of the ship (1.75.0).
        const flights = rec.t ? `Atterraggi della ${SHIP_NAME}: ${rec.t}.` : '';
        rows.push(
            [
                m.title.toUpperCase() + ' (' + areaOf(i).name + ').',
                sp.length ? 'Specie: ' + sp.join(', ') + '.' : '',
                pl.length ? 'Luoghi: ' + pl.join(', ') + '.' : '',
                seen,
                wonders,
                minor,
                sky,
                measured.length ? 'Misure: ' + measured.join(', ') + '.' : '',
                trip,
                flights,
                biomes,
                lovelock
            ]
                .filter(Boolean)
                .join(' ')
        );
    }
    const total = species.reduce((n, x) => n + x.length, 0) + endemics.reduce((n, x) => n + x.length, 0),
        totalPlaces = places.reduce((n, x) => n + x.length, 0);
    const head = `Pianeti visitati in superficie: ${landings} su ${genomes.length}. Pianeti con registrazioni: ${planets} su ${genomes.length}. Specie registrate: ${s} su ${total}. Luoghi registrati: ${l} su ${totalPlaces}. Pianeti misurati con gli strumenti della nave: ${measuredPlanets}; strumenti a bordo: ${onBoard(store.data, instrumentSections).size} su ${INSTRUMENTS.length}.${walked + driven ? ` Percorsi a terra: ${walked} m a piedi e ${driven} m in rover.` : ''}`;
    const t = expeditionTotals(store.data, expeditionLists),
        expeditionRows = data.modules
            .filter(m => expeditionsOf(m.planetIndex).some(x => x.solved))
            .map(m => m.title.toUpperCase() + ': spedizioni ' + expeditionLine(m.id, false));
    const outposts = AREAS.filter((x, k) => outpostOf(k).built).length;
    const expeditionHead = `Mondi di sintesi visitati nel Nucleo di Gaia: ${(store.data.atlas.core || []).length} su ${SYNTHESIS_WORLDS.length}. Avamposti di ricerca costruiti: ${outposts} su ${AREAS.length}. Spedizioni completate: ${t.done} su ${t.available}, su ${t.planets} pianeti. Esercizi del libro e domande dei percorsi di matematica risolti: ${t.solved} su ${t.total}. Gli esercizi contano quando lo studente li segna come risolti nel libro, dopo il confronto con la soluzione.`;
    exploreLogCache = [
        key,
        [
            ...mapLog(),
            head,
            expeditionHead,
            ...expeditionRows,
            ...(rows.length
                ? rows
                : [
                      'Nessuna registrazione. Scendi su un pianeta, scegli «Esplora il pianeta» e registra specie e luoghi; in orbita, «Dati fisici» registra le misure degli strumenti a bordo.'
                  ])
        ].join('\n')
    ];
    return exploreLogCache[1];
}
const capital = s => s[0].toUpperCase() + s.slice(1);
/** One line per instrument: how it came on board, or what to study to obtain it. */
function instrumentStatus(i, short = false) {
    const how = obtainedBy(i, store.data, instrumentSections),
        chapter = moduleById(i.unit)?.title || i.unit,
        { left, total } = sectionsLeft(i, store.data, instrumentSections);
    if (how)
        return {
            on: true,
            text: how === 'percorso' ? 'A bordo: percorso guidato completato.' : 'A bordo: capitolo letto per intero.'
        };
    if (!total)
        return {
            on: false,
            text: short
                ? 'Completa il percorso guidato.'
                : `Da ottenere: completa il percorso guidato dell’unità «${chapter}».`
        };
    return {
        on: false,
        text: short
            ? `Mancano ${left} sezioni su ${total} di «${chapter}», oppure il percorso guidato.`
            : `Da ottenere: leggi le ${total} sezioni del capitolo «${chapter}» (ne mancano ${left}) oppure completa il suo percorso guidato.`
    };
}
/** The exploration ship: instruments on board and to obtain, and the explorer mode. */
function shipUI() {
    const w = R.w,
        h = R.h,
        mobile = w < 850,
        board = onBoard(store.data, instrumentSections),
        explorer = explorerMode(store.data);
    title(
        'DIARIO ▸ NAVE',
        'La nave da esplorazione',
        mobile
            ? `Strumenti a bordo: ${board.size} di ${INSTRUMENTS.length}.`
            : `Strumenti a bordo: ${board.size} di ${INSTRUMENTS.length}. Ogni strumento si ottiene studiando un’unità e mostra una parte dei dati fisici dei pianeti.`
    );
    const x = mobile ? 18 : 40,
        ww = mobile ? w - 36 : w - 80,
        top = 238;
    U.button(
        'ship-explorer',
        explorer ? 'MODALITÀ ESPLORATORE: SÌ' : 'MODALITÀ ESPLORATORE: NO',
        x,
        top,
        mobile ? ww : 320,
        38,
        () => {
            store.data.preferences.explorer = !explorer;
            store.save();
        },
        { active: explorer, small: mobile }
    );
    U.buttons.at(-1).label = explorer
        ? 'Modalità esploratore attiva: i dati fisici compaiono con gli strumenti. Premi per mostrarli tutti.'
        : 'Modalità esploratore disattivata: i dati fisici sono tutti visibili. Premi per farli comparire con gli strumenti.';
    if (!mobile)
        wrapClipText(
            explorer
                ? 'I dati fisici compaiono quando lo strumento che li misura è a bordo.'
                : 'Tutti i dati fisici sono visibili, come in un archivio.',
            x + 340,
            top + 9,
            ww - 340,
            'micro',
            C.muted,
            2
        );
    const y0 = top + 54,
        cols = w >= 1100 ? 2 : 1,
        cw = (ww - (cols - 1) * 16) / cols,
        ch = mobile ? Math.min(172, Math.max(112, h - y0 - 162)) : 128;
    const per = cols * Math.max(1, Math.floor((h - y0 - 150) / (ch + 12))),
        pages = Math.ceil(INSTRUMENTS.length / per),
        page = (S.shipPage = clamp(S.shipPage || 0, 0, pages - 1));
    INSTRUMENTS.slice(page * per, (page + 1) * per).forEach((ins, k) => {
        const cx = x + (k % cols) * (cw + 16),
            cy = y0 + Math.floor(k / cols) * (ch + 12),
            st = instrumentStatus(ins, mobile),
            unit = moduleById(ins.unit);
        U.panel(cx, cy, cw, ch, st.on ? C.lime : C.cyan, 0.9);
        U.text(capital(ins.name), cx + 16, cy + 14, 'sub', st.on ? C.pale : C.muted);
        // Short phones keep one line of description, so the status always fits in the card.
        const descLines = mobile ? (ch >= 160 ? 4 : 1) : 2,
            y =
                cy +
                46 +
                18 *
                    wrapClipText(
                        capital(ins.measures) + '. Rivela: ' + ins.rows.join(', ') + '.',
                        cx + 16,
                        cy + 46,
                        cw - 32,
                        'micro',
                        C.muted,
                        descLines
                    );
        // On phones the study button sits in the bottom right corner, beside the status, clear of the name.
        const study = !st.on && unit,
            side = study && mobile ? 112 : 0;
        wrapClipText(
            st.text,
            cx + 16,
            y + 4,
            cw - 32 - side,
            'micro',
            st.on ? C.lime : C.pale,
            Math.max(1, Math.floor((cy + ch - y - 8) / 18))
        );
        if (study) {
            const label = book?.has(ins.unit)
                ? mobile
                    ? 'CAPITOLO'
                    : 'LEGGI IL CAPITOLO'
                : mobile
                  ? 'UNITÀ'
                  : 'APRI L’UNITÀ';
            U.button(
                'ship-study-' + ins.id,
                label,
                mobile ? cx + cw - 116 : cx + cw - 196,
                mobile ? cy + ch - 42 : cy + 10,
                mobile ? 100 : 180,
                32,
                () => (book?.has(ins.unit) ? openChapter(ins.unit) : openCourse(ins.unit)),
                { small: true }
            );
            U.buttons.at(-1).label = 'Studia ' + unit.title + ' per ottenere ' + ins.the;
        }
    });
    const bw = mobile ? (w - 48) / 2 : 220;
    if (pages > 1) {
        U.button(
            'ship-prev',
            'INDIETRO',
            mobile ? 18 : w - 2 * 130 - 40,
            h - 134,
            mobile ? bw : 120,
            36,
            () => {
                S.shipPage = page - 1;
            },
            { disabled: page === 0, small: true }
        );
        U.button(
            'ship-next',
            'AVANTI',
            mobile ? 30 + bw : w - 160,
            h - 134,
            mobile ? bw : 120,
            36,
            () => {
                S.shipPage = page + 1;
            },
            { disabled: page === pages - 1, small: true }
        );
    }
    const nb = mobile ? (w - 60) / 3 : 220;
    U.button(
        'ship-orbit',
        mobile ? 'PIANETA' : 'TORNA AL PIANETA',
        mobile ? 18 : 35,
        h - 88,
        nb,
        39,
        () => route('orbit'),
        { small: mobile }
    );
    U.button(
        'ship-journal',
        mobile ? 'DIARIO' : 'DIARIO DI ESPLORAZIONE',
        mobile ? 30 + nb : 267,
        h - 88,
        nb,
        39,
        () => {
            S.journalTab = 'explore';
            S.scroll = 0;
            route('journal');
        },
        { small: mobile }
    );
    U.button(
        'ship-gaia',
        mobile ? 'GAIA' : 'NUCLEO DI GAIA',
        mobile ? 42 + 2 * nb : 499,
        h - 88,
        nb,
        39,
        () => route('gaia'),
        { small: mobile }
    );
    U.buttons.at(-1).label = 'Apri il Nucleo di Gaia: la diagnosi di Lovelock dei pianeti misurati';
}
function shipText() {
    const board = onBoard(store.data, instrumentSections);
    return (
        `La nave da esplorazione. Strumenti a bordo: ${board.size} di ${INSTRUMENTS.length}. Modalità esploratore ${explorerMode(store.data) ? 'attiva: i dati fisici compaiono con gli strumenti' : 'disattivata: i dati fisici sono tutti visibili'}. ` +
        INSTRUMENTS.map(
            i =>
                `${capital(i.name)}: ${i.verb || 'misura'} ${i.measures}; rivela ${i.rows.join(', ')}. ${instrumentStatus(i).text}`
        ).join(' ')
    );
}
/** Research outposts (src/navigation/outposts.js): the summary of an area, reached from its system. */
const modulesByPlanet = () => data.modules.reduce((a, m) => ((a[m.planetIndex] = m), a), []);
const outpostOf = area =>
    outpostReport(area, modulesByPlanet(), store.data, { lists: expeditionLists, sections: chapterSections, passages });
/** Lines of text as blocks of the paged panel; the last one carries the gap below the paragraph. */
function textBlocks(t, c, at, w, gap = 10) {
    const rows = fittedRows(R, [t], w, 'micro').filter(Boolean);
    return rows.map((r, k) => ({ h: 18 + (k === rows.length - 1 ? gap : 0), draw: y => U.text(r, at, y, 'micro', c) }));
}
const pathLine = u =>
    u.path.completed ? 'Percorso guidato completato' : `Percorso guidato: tappa ${u.path.stage + 1} di ${PATH_STEPS}`;
const chapterLine = u =>
    u.chapter ? `Capitolo: ${u.chapter.read} di ${u.chapter.total} sezioni lette` : 'Senza capitolo nel libro';
function outpostIntro(r) {
    const t = r.totals;
    return (
        (r.built
            ? `Avamposto costruito: ${t.done === 1 ? 'una spedizione completata' : t.done + ' spedizioni completate'} su ${t.available} nell’area.`
            : 'Cantiere: l’avamposto si costruisce completando la prima spedizione di un pianeta dell’area. Il riepilogo è già consultabile.') +
        ` L’area «${r.name}» ha ${r.units.length} unità.`
    );
}
function outpostBlocks(r, tab, x, ww, mobile) {
    // The status of the outpost opens the first tab; the other tabs start with their own totals.
    const tx = x + 16,
        tw = ww - 32,
        t = r.totals,
        blocks = tab === 'unita' ? textBlocks(outpostIntro(r), r.built ? C.lime : C.pale, tx, tw) : [];
    if (tab === 'unita') {
        blocks.push(
            ...textBlocks(
                `Sezioni lette nei capitoli dell’area: ${t.sectionsRead} di ${t.sections}. Percorsi guidati completati: ${t.paths} di ${r.units.length}. Ogni percorso ha il suo laboratorio alla terza tappa.`,
                C.muted,
                tx,
                tw
            )
        );
        r.units.forEach((u, k) => {
            const head = fittedRows(R, [k + 1 + '. ' + u.title], tw, 'micro')
                    .filter(Boolean)
                    .slice(0, 2),
                bw = Math.min(150, (tw - 16) / 3);
            blocks.push({
                h: head.length * 18 + 36 + 46,
                draw: y => {
                    head.forEach((row, i) => U.text(row, tx, y + i * 18, 'micro', C.pale));
                    const yy = y + head.length * 18;
                    U.text(
                        chapterLine(u),
                        tx,
                        yy,
                        'micro',
                        u.chapter && u.chapter.read === u.chapter.total ? C.lime : C.muted
                    );
                    U.text(pathLine(u), tx, yy + 18, 'micro', u.path.completed ? C.lime : C.muted);
                    if (u.chapter) {
                        U.button('outpost-book-' + u.index, 'LIBRO', tx, yy + 40, bw, 34, () => openChapter(u.unit), {
                            small: true
                        });
                        U.buttons.at(-1).label = 'Leggi il capitolo «' + u.title + '»';
                    }
                    U.button(
                        'outpost-lab-' + u.index,
                        'LABORATORIO',
                        tx + bw + 8,
                        yy + 40,
                        bw,
                        34,
                        () => openCourse(u.unit, LAB_STAGE),
                        { small: true }
                    );
                    U.buttons.at(-1).label = 'Apri il laboratorio del percorso «' + u.title + '»';
                    U.button(
                        'outpost-planet-' + u.index,
                        'PIANETA',
                        tx + 2 * (bw + 8),
                        yy + 40,
                        bw,
                        34,
                        () => enterPlanet(u.index),
                        { small: true }
                    );
                    U.buttons.at(-1).label = 'Vai in orbita al pianeta «' + u.title + '»';
                }
            });
        });
    } else if (tab === 'spedizioni') {
        blocks.push(
            ...textBlocks(
                `Spedizioni completate nell’area: ${t.done} di ${t.available}. Esercizi del libro e domande dei percorsi risolti: ${t.solved} di ${t.exercises}.` +
                    (r.built ? '' : ' La prima spedizione completata costruisce l’avamposto.'),
                r.built ? C.lime : C.pale,
                tx,
                tw
            )
        );
        r.units.forEach((u, k) => {
            const head = fittedRows(R, [k + 1 + '. ' + u.title], tw - 104, 'micro').filter(Boolean);
            blocks.push({
                h: Math.max(head.length * 18, 32) + u.expeditions.length * 18 + 12,
                draw: y => {
                    head.forEach((row, i) => U.text(row, tx, y + i * 18, 'micro', C.pale));
                    U.button(
                        'outpost-exp-' + u.index,
                        'APRI',
                        x + ww - 16 - 92,
                        y - 4,
                        92,
                        32,
                        () => {
                            enterPlanet(u.index);
                            S.expeditionsFor = u.index;
                            S.physicsFor = null;
                        },
                        { small: true }
                    );
                    U.buttons.at(-1).label = 'Apri le spedizioni del pianeta «' + u.title + '»';
                    const yy = y + Math.max(head.length * 18, 32);
                    u.expeditions.forEach((e, i) =>
                        U.text(
                            capital(e.place) + ': ' + expeditionStatus(e),
                            tx + 12,
                            yy + i * 18,
                            'micro',
                            e.done ? C.lime : e.kind === 'attesa' ? C.dim : C.muted
                        )
                    );
                }
            });
        });
    } else {
        blocks.push(
            ...textBlocks(
                `Pianeti misurati con gli strumenti di bordo: ${t.measured} di ${r.units.length}. Pianeti visitati in superficie: ${t.landed}. Specie registrate: ${t.species}.`,
                C.pale,
                tx,
                tw
            )
        );
        blocks.push(
            ...textBlocks(
                r.routes.length
                    ? `Passaggi aperti verso altre aree: ${r.routes.length}; ancora chiusi: ${r.closed}.`
                    : `Nessun passaggio aperto verso altre aree; passaggi ancora chiusi: ${r.closed}. Si aprono leggendo le sezioni con i rimandi e completando i percorsi.`,
                C.muted,
                tx,
                tw
            )
        );
        for (const p of r.routes) {
            const label = (p.kind === 'salto' ? 'Porta di salto verso «' : 'Corsia verso «') + p.name + '»',
                rows = fittedRows(R, [label], tw - 104, 'micro')
                    .filter(Boolean)
                    .slice(0, 2);
            blocks.push({
                h: Math.max(rows.length * 18, 32) + 10,
                draw: y => {
                    rows.forEach((row, i) =>
                        U.text(row, tx, y + i * 18, 'micro', p.kind === 'salto' ? C.amber : C.cyan)
                    );
                    U.button('outpost-route-' + p.to, 'VAI', x + ww - 16 - 92, y - 4, 92, 32, () => enterSystem(p.to), {
                        small: true
                    });
                    U.buttons.at(-1).label = 'Vai al sistema «' + p.name + '»';
                }
            });
        }
    }
    return blocks;
}
function outpostUI() {
    const w = R.w,
        h = R.h,
        mobile = w < 850,
        short = h < 700,
        r = outpostOf(S.system),
        m = selected(),
        tint = sectorColors[r.sector];
    title(
        levelTrail(m, [['AVAMPOSTO', null]]),
        r.built ? 'Avamposto di ricerca' : 'Cantiere dell’avamposto',
        short ? '' : mobile ? r.name + '.' : `«${r.name}»: capitoli, laboratori, spedizioni e rotte dell’area.`
    );
    pagedTabs(
        'outpost',
        'dell’avamposto',
        [
            ['unita', 'UNITÀ DELL’AREA', 'UNITÀ'],
            ['spedizioni', 'SPEDIZIONI'],
            ['rotte', 'ESPLORAZIONE', 'ROTTE']
        ],
        'outpostTab',
        'outpostPage',
        (tab, x, ww, mob) => outpostBlocks(r, tab, x, ww, mob),
        tint
    );
    const bw = mobile ? (w - 60) / 3 : 220;
    U.button(
        'outpost-system',
        mobile ? 'SISTEMA' : 'TORNA AL SISTEMA',
        mobile ? 18 : 35,
        h - 88,
        bw,
        39,
        () => enterSystem(S.system),
        { small: mobile }
    );
    U.button(
        'outpost-region',
        mobile ? 'REGIONE' : 'REGIONE DEL BRACCIO',
        mobile ? 30 + bw : 267,
        h - 88,
        bw,
        39,
        () => route('region'),
        { small: mobile }
    );
    U.buttons.at(-1).label = 'Apri la regione del braccio della ' + ARM_NAMES[r.sector];
    U.button(
        'outpost-journal',
        mobile ? 'DIARIO' : 'DIARIO DI ESPLORAZIONE',
        mobile ? 42 + 2 * bw : 499,
        h - 88,
        bw,
        39,
        () => {
            S.journalTab = 'explore';
            S.scroll = 0;
            route('journal');
        },
        { small: mobile }
    );
}
function outpostText() {
    const r = outpostOf(S.system),
        t = r.totals;
    return [
        `${r.built ? 'Avamposto di ricerca' : 'Cantiere dell’avamposto'} dell’area «${r.name}». ${outpostIntro(r)}`,
        `Sezioni lette: ${t.sectionsRead} di ${t.sections}; percorsi guidati completati: ${t.paths} di ${r.units.length}.`,
        ...r.units.map(
            (u, k) =>
                `${k + 1}. ${u.title}: ${chapterLine(u).toLowerCase()}; ${pathLine(u).toLowerCase()}; spedizioni ${u.expeditions.map(e => e.place + ' ' + expeditionStatus(e)).join(', ')}.`
        ),
        `Esercizi e domande risolti: ${t.solved} di ${t.exercises}. Pianeti misurati: ${t.measured}; visitati in superficie: ${t.landed}; specie registrate: ${t.species}.`,
        r.routes.length
            ? 'Passaggi aperti: ' +
              r.routes
                  .map(p => (p.kind === 'salto' ? 'porta di salto verso «' : 'corsia verso «') + p.name + '»')
                  .join(', ') +
              `. Ancora chiusi: ${r.closed}.`
            : `Nessun passaggio aperto; ancora chiusi: ${r.closed}.`
    ].join(' ');
}
/** Regions of the galaxy (src/navigation/regions.js): the progress along one discipline arm. */
const regionOf = sector =>
    regionReport(sector, modulesByPlanet(), store.data, {
        lists: expeditionLists,
        sections: chapterSections,
        passages
    });
function regionSummary(r) {
    const t = r.totals;
    return (
        `Il braccio della ${r.name} ha ${t.areas} aree e ${t.units} unità, disposte dal nucleo verso l’esterno nell’ordine di studio. Avamposti costruiti: ${t.built} di ${t.areas}. Spedizioni completate: ${t.done} di ${t.available}.` +
        (t.sections ? ` Sezioni lette: ${t.sectionsRead} di ${t.sections}.` : '') +
        ` Percorsi guidati completati: ${t.paths} di ${t.units}.`
    );
}
const areaLine = a =>
    (a.built ? 'Avamposto costruito' : 'Cantiere') +
    `; spedizioni ${a.totals.done} di ${a.totals.available}` +
    (a.totals.sections ? `; sezioni lette ${a.totals.sectionsRead} di ${a.totals.sections}` : '');
const cloudShare = r =>
    `Stelle brillanti aggiunte intorno alla nube del braccio: ${Math.round(r.cloud.share * 100)}% di quelle che arricchiscono le cinque nubi della galassia.`;
function regionBlocks(r, tab, x, ww, mobile) {
    const tx = x + 16,
        tw = ww - 32,
        blocks = [];
    if (tab === 'aree') {
        blocks.push(...textBlocks(regionSummary(r), C.pale, tx, tw));
        r.areas.forEach((a, k) => {
            const head = fittedRows(R, [k + 1 + '. ' + a.name], tw, 'micro').filter(Boolean),
                line = fittedRows(R, [areaLine(a)], tw, 'micro').filter(Boolean),
                bw = Math.min(150, (tw - 8) / 2);
            const T0 = a.totals,
                share =
                    (T0.available ? T0.done / T0.available : 0) * (T0.sections ? 0.5 : 1) +
                    (T0.sections ? (0.5 * T0.sectionsRead) / T0.sections : 0);
            blocks.push({
                h: (head.length + line.length) * 18 + 56,
                draw: y => {
                    head.forEach((row, i) => U.text(row, tx, y + i * 18, 'micro', C.pale));
                    // The bar of the area (3.1.0): expeditions and sections read, half each.
                    R.roundRect(tx, y + (head.length + line.length) * 18 + 2, tw, 4, 2, color(T.line, 1));
                    if (share > 0)
                        R.roundRect(
                            tx,
                            y + (head.length + line.length) * 18 + 2,
                            Math.max(4, tw * share),
                            4,
                            2,
                            sectorColors[r.sector ?? AREAS[a.area].sector]
                        );
                    line.forEach((row, i) =>
                        U.text(row, tx, y + (head.length + i) * 18, 'micro', a.built ? C.lime : C.muted)
                    );
                    const yy = y + (head.length + line.length) * 18 + 14;
                    U.button('region-system-' + a.area, 'SISTEMA', tx, yy, bw, 34, () => enterSystem(a.area), {
                        small: true
                    });
                    U.buttons.at(-1).label = 'Vai al sistema «' + a.name + '»';
                    U.button(
                        'region-outpost-' + a.area,
                        a.built ? 'AVAMPOSTO' : 'CANTIERE',
                        tx + bw + 8,
                        yy,
                        bw,
                        34,
                        () => route('outpost', { selected: AREAS[a.area].units[0] }),
                        { small: true, active: a.built }
                    );
                    U.buttons.at(-1).label =
                        (a.built ? 'Entra nell’avamposto' : 'Apri il cantiere') + ' dell’area «' + a.name + '»';
                }
            });
        });
    } else if (tab === 'rotte') {
        blocks.push(
            ...textBlocks(
                `Corsie fra le aree del braccio: ${r.lanes.open} aperte su ${r.lanes.total}. Porte di salto verso gli altri bracci: ${r.jumps.open.length} aperte su ${r.jumps.total}.` +
                    (r.jumps.open.length
                        ? ''
                        : ' Le porte si aprono leggendo le sezioni con rimandi ad altre discipline e completando i percorsi.'),
                C.pale,
                tx,
                tw
            )
        );
        for (const p of r.jumps.open) {
            const rows = fittedRows(
                R,
                [`Porta di salto verso «${p.name}», braccio della ${ARM_NAMES[p.sector]}`],
                tw - 104,
                'micro'
            ).filter(Boolean);
            blocks.push({
                h: Math.max(rows.length * 18, 32) + 10,
                draw: y => {
                    rows.forEach((row, i) => U.text(row, tx, y + i * 18, 'micro', sectorColors[p.sector]));
                    U.button('region-jump-' + p.id, 'VAI', x + ww - 16 - 92, y - 4, 92, 32, () => enterSystem(p.to), {
                        small: true
                    });
                    U.buttons.at(-1).label = 'Vai al sistema «' + p.name + '»';
                }
            });
        }
    } else {
        blocks.push(
            ...textBlocks(`La nube del braccio: ${r.cloud.family.toLowerCase()}.`, C.pale, tx, tw),
            ...textBlocks(r.sky, C.muted, tx, tw),
            ...textBlocks(cloudShare(r), C.muted, tx, tw)
        );
        blocks.push(
            ...textBlocks(
                'Le nubi sono volumi calcolati dal motore grafico del sito, senza immagini: ogni braccio ha la propria, con il colore della sua famiglia, e una nube più tenue segna la periferia della galassia in fondo al braccio della Fisica.',
                C.dim,
                tx,
                tw
            )
        );
    }
    return blocks;
}
/** The 3D catalogue of stations and ships (1.51.0, src/craft/registry.js): the model turns at the centre, the
 * list on the left filters by group and by system, the card on the right says what the model is and what
 * it does in the economy or in the defence. On phones the card sits under the model and the list takes its
 * place on request. */
const fmtInt = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
/** The models of the living worlds (1.69.0): species, buildings, inhabitants and rovers of the 125 planets. */
function worldList() {
    if (!worldCache && worldIndex) {
        worldCache = worldModels(worldIndex);
        worldById = new Map(worldCache.map(e => [e.id, e]));
        if (W) W.worldModels = worldById;
    }
    return worldCache || [];
}
const isWorldId = id => /^(m\d|colono-|rover-)/.test(String(id || ''));
const modelById = id => CRAFT_BY_ID.get(id) || (isWorldId(id) ? (worldList(), worldById.get(id)) : null);
/** The catalogue has two families, each with its groups: stations and ships, models of the living worlds. */
const FAMILY_GROUPS = { spazio: GROUPS, mondi: [['tutti', 'Tutti'], ...WORLD_GROUPS] };
const familyOf = () => S.craftFamily || (craftEntry().family === 'mondi' ? 'mondi' : 'spazio');
const groupIn = fam => (FAMILY_GROUPS[fam].some(([g]) => g === S.craftGroup) ? S.craftGroup : 'tutti');
/** Card of a model of the catalogue: a station or ship, or a model of the living worlds. */
const modelCard = e =>
    e.family === 'mondi' ? worldCard(e, i => data?.modules[i]?.title || 'pianeta ' + (i + 1)) : craftCard(e);
const modelKind = e => (e.family === 'mondi' ? WORLD_KINDS[e.kind] : craftCard(e).kind);
function catalogueText(e, levels = null) {
    if (e.family !== 'mondi') return craftText(e, levels);
    const c = modelCard(e),
        tri = levels ? ` Modello di ${levels.full} triangoli, ${levels.low} nella versione semplificata.` : '';
    return `${c.kind} ${c.title}, ${c.style}. ${c.lines.join('. ')}. ${c.about}${tri}`;
}
function craftEntry() {
    return modelById(S.craftModel) || craftList({ system: S.system })[0] || CRAFT[0];
}
/** The list of the catalogue: stations, ships and models of the living worlds of the group, in the system of
 * the model shown or in the whole galaxy. */
function craftItems() {
    const fam = familyOf(),
        g = groupIn(fam),
        sys = S.craftScope === 'galassia' ? -1 : craftEntry().system,
        key = [fam, g, sys, worldCache ? 1 : 0].join('|');
    if (itemsCache[0] !== key)
        itemsCache = [
            key,
            fam === 'spazio'
                ? craftList({ group: g, system: sys })
                : worldList().filter(e => (g === 'tutti' || e.group === g) && (sys < 0 || e.system === sys))
        ];
    return itemsCache[1];
}
/** Opens the catalogue on a model, from the system, from a station or ship of the scene or, for the models of
 * the living worlds, from the exploration of a planet. */
function openCraft(id = null) {
    const e = modelById(id) || craftList({ system: S.system })[0];
    Object.assign(S, {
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
function pickCraft(e) {
    if (!e) return;
    S.craftModel = e.id;
    S.craftPage = null;
    if (S.craftDrill?.id !== e.id) S.craftDrill = null;
    updateHash();
}
/** Exercises on a station of the catalogue (1.53.0, src/craft/esercizi-catene.js): the stores are those of the
 * open system when the station is there; they stay fixed while the student answers. */
function openStationDrill(e) {
    const seed = (S.craftDrill?.seed || 0) + 1,
        life = W.craft?.system === e.system ? W.craft.life : null,
        live = life?.stations.find(s => s.entry.id === e.id) || null;
    S.craftDrill = {
        id: e.id,
        seed,
        i: 0,
        chosen: [],
        live: !!live,
        list: chainExercises(chainStation(e, live, seed), seed)
    };
}
/** From the card of a unit on the map: a station of the unit's system with exercises, or the first one. */
function openUnitStationDrill(id) {
    const m = moduleById(id),
        sys = m ? systemForPlanet(m.planetIndex) : 0,
        e = CHAIN_STATIONS.find(x => x.system === sys) || CHAIN_STATIONS[0];
    openCraft(e.id);
    S.craftModel = e.id;
    openStationDrill(e);
}
/** One exercise at a time in a panel: question, four options, then the right answer and the worked solution. */
function drillPanel(D, x, y, w, h, tint, compact) {
    const e = D.list[(D.i = clamp(D.i, 0, D.list.length - 1))],
        pick = D.chosen[D.i],
        answered = pick !== undefined,
        right = D.chosen.filter((c, i) => c === D.list[i].correct).length,
        done = D.chosen.filter(c => c !== undefined).length,
        bottom = y + h - 60,
        score = done ? ` · ESATTE ${right} SU ${done}` : '';
    U.panel(x, y, w, h, tint, 0.9);
    let yy = y + 18;
    U.tag(`ESERCIZIO ${D.i + 1} DI ${D.list.length}${score}`, x + 18, yy, tint);
    yy += 22;
    U.tag(e.title.toUpperCase(), x + 18, yy, C.lime);
    yy += 26;
    const wrap = (t, tint, lh, style, max) => {
        const n = U.wrap(t, x + 18, yy, w - 36, tint, lh, max, style);
        yy += lh * Math.max(1, n || 1) + 6;
    };
    const cols = compact ? 2 : 1,
        ow = (w - 36 - (cols - 1) * 6) / cols,
        rows = Math.ceil(e.options.length / cols),
        lines = (t, style) => R.multilineCount(t, w - 36, style, 99);
    // Once answered, the solution needs room: first the options give way, then the question.
    const solution = 40 + e.steps.reduce((a, t) => a + 17 * lines(t, 'micro') + 6, 0),
        room = bottom - yy,
        ask = (compact ? 17 : 19) * lines(e.prompt, compact ? 'micro' : 'mini') + 6;
    const showOpts = !answered || ask + rows * 46 + solution <= room,
        showAsk = !answered || ask + (showOpts ? rows * 46 : 0) + solution <= room;
    if (showAsk) wrap(e.prompt, C.pale, compact ? 17 : 19, compact ? 'micro' : 'mini', 12);
    if (showOpts) {
        const top = yy;
        e.options.forEach((o, k) => {
            U.button(
                'drill-option-' + k,
                o,
                x + 18 + (k % cols) * (ow + 6),
                top + Math.floor(k / cols) * 46,
                ow,
                40,
                () => {
                    if (D.chosen[D.i] === undefined) {
                        D.chosen[D.i] = k;
                        if (!compact)
                            say(k === e.correct ? 'Esatto.' : 'La risposta corretta è ' + e.options[e.correct] + '.');
                    }
                },
                {
                    active: answered && k === e.correct,
                    disabled: answered && k !== e.correct && k !== pick,
                    small: true
                }
            );
            U.buttons.at(-1).label = `Risposta ${'ABCD'[k]}: ${o}`;
        });
        yy = top + rows * 46 + 4;
    }
    if (answered) {
        wrap(
            pick === e.correct
                ? `Esatto: ${e.options[e.correct]}.`
                : `Hai scelto ${e.options[pick]}; la risposta corretta è ${e.options[e.correct]}.`,
            pick === e.correct ? C.lime : C.amber,
            18,
            'micro',
            3
        );
        for (const t of e.steps) {
            if (yy + 17 > bottom) break;
            wrap(t, C.muted, 17, 'micro', Math.max(1, Math.floor((bottom - yy) / 17)));
        }
    }
    const bw = 44,
        mw = (w - 36 - 2 * bw - 12) / 2,
        by = y + h - 52,
        chapter = book?.has(e.unit);
    U.button('drill-prev', '◂', x + 18, by, bw, 38, () => D.i--, { disabled: D.i <= 0 });
    U.buttons.at(-1).label = 'Esercizio precedente';
    U.button('drill-card', 'Scheda', x + 24 + bw, by, mw, 38, () => (S.craftDrill = null), { small: true });
    U.buttons.at(-1).label = 'Torna alla scheda del modello';
    U.button('drill-unit', 'Unità', x + 30 + bw + mw, by, mw, 38, () => openCourse(e.unit), {
        active: true,
        small: true
    });
    U.buttons.at(-1).label = 'Apri l’unità ' + (moduleById(e.unit)?.title || e.unit);
    U.button('drill-next', '▸', x + w - 18 - bw, by, bw, 38, () => D.i++, { disabled: D.i >= D.list.length - 1 });
    U.buttons.at(-1).label = 'Esercizio successivo';
}
/** Accessible description of the catalogue page: the model, its card and the size of its mesh. */
function craftPageText() {
    const e = craftEntry(),
        info = W.viewerInfo?.id === e.id && W.viewerInfo.full ? W.viewerInfo : null,
        D = S.craftDrill?.id === e.id && S.craftDrill.list.length ? S.craftDrill : null;
    let text = 'Catalogo dei modelli: ' + craftItems().length + ' modelli nell’elenco. ' + catalogueText(e, info);
    if (D) {
        const x = D.list[clamp(D.i, 0, D.list.length - 1)],
            pick = D.chosen[D.i];
        text +=
            ` Esercizio ${D.i + 1} di ${D.list.length} sulla stazione, ${x.title}. ${x.prompt} Risposte: ${x.options.map((o, k) => 'ABCD'[k] + ', ' + o).join('; ')}.` +
            (pick === undefined
                ? ''
                : ` ${pick === x.correct ? 'Esatto.' : 'La risposta corretta è ' + x.options[x.correct] + '.'} ${x.steps.join(' ')}`);
    }
    return text;
}
function craftUI() {
    const w = R.w,
        h = R.h,
        mobile = w < 850,
        e = craftEntry(),
        card = modelCard(e),
        world = e.family === 'mondi',
        canDrill = chainable(e),
        drill = S.craftDrill?.id === e.id && S.craftDrill.list.length ? S.craftDrill : null,
        items = craftItems(),
        [tint] = CRAFT_STYLE[e.style],
        info = W.viewerInfo?.id === e.id ? W.viewerInfo : null;
    if (S.craftModel !== e.id) S.craftModel = e.id;
    if (worldCache && W.worldModels !== worldById) W.worldModels = worldById;
    titleShade();
    titleFade();
    const kicker = mobile
        ? AREAS[e.system].name.toUpperCase()
        : 'GALASSIA ▸ ' + AREAS[e.system].name.toUpperCase() + ' ▸ CATALOGO DEI MODELLI';
    // On phones the exercises take the room of the title of the model.
    title(
        kicker,
        mobile && drill ? '' : card.title,
        mobile ? '' : card.kind + ', ' + card.style + '. Trascina per girare il modello.'
    );
    const tris = info?.full
        ? `${fmtInt(info.full)} triangoli, ${fmtInt(info.low)} nella versione semplificata`
        : 'Costruzione del modello in corso';
    // The list: groups, this system or the whole galaxy, then one page of models.
    const listUI = (x, y, lw, lh) => {
        U.panel(x, y, lw, lh, C.lime, 0.78);
        U.tag(`${items.length} MODELLI`, x + 18, y + 18, C.lime);
        // Two families (1.69.0): stations and ships of the systems, models of the living worlds of the planets.
        const fam = familyOf(),
            gw = (lw - 36 - 6) / 2,
            groups = FAMILY_GROUPS[fam],
            gh = Math.ceil(groups.length / 2) * 40,
            group = groupIn(fam);
        [
            ['spazio', 'SPAZIO'],
            ['mondi', 'MONDI']
        ].forEach(([id, label], i) => {
            U.button(
                'craft-family-' + id,
                label,
                x + lw - 18 - 134 + i * 70,
                y + 10,
                64,
                28,
                () => {
                    S.craftFamily = id;
                    S.craftGroup = 'tutti';
                    S.craftPage = null;
                },
                { active: fam === id, small: true }
            );
            U.buttons.at(-1).label =
                id === 'spazio' ? 'Stazioni e navi dei sistemi' : 'Specie, edifici, abitanti e rover dei pianeti';
        });
        groups.forEach(([id, label], i) => {
            U.button(
                'craft-group-' + id,
                label.toUpperCase(),
                x + 18 + (i % 2) * (gw + 6),
                y + 42 + Math.floor(i / 2) * 40,
                gw,
                34,
                () => {
                    S.craftGroup = id;
                    S.craftPage = null;
                },
                { active: group === id, small: true }
            );
        });
        [
            ['sistema', mobile ? 'SISTEMA' : 'QUESTO SISTEMA'],
            ['galassia', mobile ? 'GALASSIA' : 'TUTTA LA GALASSIA']
        ].forEach(([id, label], i) => {
            U.button(
                'craft-scope-' + id,
                label,
                x + 18 + i * (gw + 6),
                y + 48 + gh,
                gw,
                34,
                () => {
                    S.craftScope = id;
                    S.craftPage = null;
                },
                { active: (S.craftScope || 'sistema') === id, small: true }
            );
            U.buttons.at(-1).label =
                id === 'sistema' ? 'Modelli del sistema ' + AREAS[e.system].name : 'Modelli di tutta la galassia';
        });
        const top = y + 96 + gh,
            rows = Math.max(1, Math.floor((lh - 96 - gh - 52) / 40)),
            pages = Math.max(1, Math.ceil(items.length / rows)),
            at = items.indexOf(e);
        if (S.craftPage === null || S.craftPage === undefined) S.craftPage = at >= 0 ? Math.floor(at / rows) : 0;
        S.craftPage = clamp(S.craftPage, 0, pages - 1);
        items.slice(S.craftPage * rows, S.craftPage * rows + rows).forEach((m, i) => {
            U.button(
                'craft-item-' + m.id,
                m.name,
                x + 18,
                top + i * 40,
                lw - 36,
                34,
                () => {
                    pickCraft(m);
                    if (mobile) S.craftListOpen = false;
                },
                { active: m.id === e.id, small: true }
            );
            U.buttons.at(-1).label = m.name + ', ' + modelKind(m).toLowerCase();
        });
        const py = y + lh - 46;
        U.button('craft-page-prev', '◂', x + 18, py, 44, 34, () => S.craftPage--, {
            disabled: S.craftPage <= 0,
            small: true
        });
        U.buttons.at(-1).label = 'Pagina precedente dell’elenco';
        U.button('craft-page-next', '▸', x + lw - 62, py, 44, 34, () => S.craftPage++, {
            disabled: S.craftPage >= pages - 1,
            small: true
        });
        U.buttons.at(-1).label = 'Pagina successiva dell’elenco';
        U.text(
            `PAGINA ${S.craftPage + 1} DI ${pages}`,
            x + lw / 2 - R.textWidth(`PAGINA ${S.craftPage + 1} DI ${pages}`, 'micro', 0.7) / 2,
            py + 11,
            'micro',
            C.muted,
            { track: 0.7 }
        );
    };
    const step = k => pickCraft(craftStep(items.length ? items : [e], e.id, k));
    if (!mobile) {
        listUI(35, 245, 300, Math.max(330, h - 355));
        // The card of the model, or the exercises on the station in its place (1.53.0).
        if (drill) drillPanel(drill, w - 357, 245, 324, h - 355, tint, false);
        // The card is as tall as its text, within the room between the title and the bottom buttons.
        else {
            const cx = w - 337,
                cw = 304,
                rows = t => Math.max(1, R.multilineCount(t, cw - 36, 'mini', 5));
            const need =
                    47 +
                    card.lines.reduce((a, l) => a + 19 * Math.min(2, rows(l)) + 4, 0) +
                    6 +
                    19 * rows(card.about) +
                    8 +
                    40 +
                    72 +
                    (canDrill ? 48 : 0),
                ch = Math.min(h - 355, Math.max(300, need));
            U.panel(cx, 245, cw, ch, tint, 0.82);
            U.tag(card.kind.toUpperCase(), cx + 18, 263, tint);
            let y = 292;
            for (const line of card.lines) {
                const n = U.wrap(line, cx + 18, y, cw - 36, C.pale, 19, 2, 'mini');
                y += 19 * Math.max(1, n || 1) + 4;
            }
            y += 6;
            const n = U.wrap(card.about, cx + 18, y, cw - 36, C.muted, 19, 5, 'mini');
            y += 19 * Math.max(1, n || 1) + 8;
            if (y < 245 + ch - 100) U.wrap(tris, cx + 18, y, cw - 36, C.dim, 17, 2, 'micro');
            const bw = (cw - 42) / 2;
            if (world) {
                U.button(
                    'craft-planet',
                    'SUL PIANETA',
                    cx + 16,
                    245 + ch - 56,
                    bw,
                    40,
                    () => route('surface', { selected: e.planet }),
                    { active: true }
                );
                U.buttons.at(-1).label =
                    'Scendi sulla superficie del pianeta ' +
                    (data.modules[e.planet]?.title || '') +
                    ', dove si trova il modello';
            } else {
                U.button(
                    'craft-system',
                    'VAI AL SISTEMA',
                    cx + 16,
                    245 + ch - 56,
                    bw,
                    40,
                    () => enterSystem(e.system),
                    { active: true }
                );
                U.buttons.at(-1).label = 'Vai al sistema ' + AREAS[e.system].name + ', dove si trova il modello';
            }
            U.button(
                'craft-turn',
                S.craftTurn === false ? 'RUOTA' : 'FERMA',
                cx + 26 + bw,
                245 + ch - 56,
                bw,
                40,
                () => (S.craftTurn = S.craftTurn === false)
            );
            U.buttons.at(-1).label =
                S.craftTurn === false ? 'Fai ruotare il modello' : 'Ferma la rotazione del modello';
            if (canDrill) {
                U.button('craft-drill', 'ESERCIZI SULLA STAZIONE', cx + 16, 245 + ch - 104, cw - 32, 40, () =>
                    openStationDrill(e)
                );
                U.buttons.at(-1).label = 'Esercizi di stechiometria e velocità con la ricetta di questa stazione';
            }
        }
        if (world)
            U.button('back-planet', 'TORNA AL PIANETA', 35, h - 88, 220, 39, () =>
                route('orbit', { selected: e.planet })
            );
        else U.button('back-system', 'TORNA AL SISTEMA', 35, h - 88, 220, 39, () => enterSystem(S.system));
        const bx = w / 2 - 166;
        U.button('craft-prev', '◂ PRECEDENTE', bx, h - 77, 120, 30, () => step(-1), { small: true });
        U.buttons.at(-1).label = 'Modello precedente dell’elenco';
        U.button('craft-zoom-in', '+', bx + 128, h - 77, 34, 30, () => changeZoom(0.86));
        U.button('craft-zoom-out', '−', bx + 170, h - 77, 34, 30, () => changeZoom(1 / 0.86));
        U.button('craft-next', 'SUCCESSIVO ▸', bx + 212, h - 77, 120, 30, () => step(1), { small: true });
        U.buttons.at(-1).label = 'Modello successivo dell’elenco';
        return;
    }
    // Phones: the card or the list under the model, the way back and the zoom at the bottom.
    const short = h < 700,
        pw = w - 36;
    if (S.craftListOpen) listUI(18, short ? 150 : 200, pw, h - (short ? 150 : 200) - 100);
    else if (drill) {
        drillPanel(drill, 18, 136, pw, h - 136 - 48, tint, true);
        return;
    } else {
        const ph = short ? 168 : 214,
            py = h - ph - 100;
        U.panel(18, py, pw, ph, tint, 0.84);
        U.tag(
            world ? card.kind.toUpperCase() : card.kind.toUpperCase() + ' · ' + card.style.toUpperCase(),
            36,
            py + 18,
            tint
        );
        // The system line drops the arm on phones; the other lines wrap while there is room above the buttons.
        let y = py + 42;
        const end = py + ph - 60,
            lines = world ? card.lines : [card.lines[0], 'Sistema ' + AREAS[e.system].name, ...card.lines.slice(2)];
        for (const line of lines) {
            if (y + 17 > end) break;
            const n = U.wrap(line, 36, y, pw - 36, C.pale, 17, y + 34 <= end ? 2 : 1, 'micro');
            y += 17 * Math.max(1, n || 1) + 4;
        }
        if (y + 21 <= end) U.wrap(card.about, 36, y + 4, pw - 36, C.muted, 17, Math.floor((end - y - 4) / 17), 'micro');
        const n = canDrill ? 4 : 3,
            bw = (pw - 36 - 6 * (n - 1)) / n;
        U.button('craft-prev', '◂', 34, py + ph - 52, bw, 38, () => step(-1));
        U.buttons.at(-1).label = 'Modello precedente dell’elenco';
        U.button(
            'craft-list',
            'Elenco',
            40 + bw,
            py + ph - 52,
            bw,
            38,
            () => {
                S.craftListOpen = true;
                S.craftPage = null;
            },
            { active: true, small: true }
        );
        U.buttons.at(-1).label = 'Apri l’elenco dei modelli';
        if (canDrill) {
            U.button('craft-drill', 'Esercizi', 46 + 2 * bw, py + ph - 52, bw, 38, () => openStationDrill(e), {
                small: true
            });
            U.buttons.at(-1).label = 'Esercizi di stechiometria e velocità con la ricetta di questa stazione';
        }
        U.button('craft-next', '▸', 34 + (n - 1) * (bw + 6), py + ph - 52, bw, 38, () => step(1));
        U.buttons.at(-1).label = 'Modello successivo dell’elenco';
    }
    U.button(
        world ? 'back-planet' : 'back-system',
        w < 360 ? (world ? 'PIANETA' : 'SISTEMA') : world ? 'TORNA AL PIANETA' : 'TORNA AL SISTEMA',
        18,
        h - 88,
        Math.min(190, w - 154 - 26),
        39,
        () =>
            S.craftListOpen
                ? (S.craftListOpen = false)
                : world
                  ? route('orbit', { selected: e.planet })
                  : enterSystem(S.system)
    );
    if (S.craftListOpen) U.buttons.at(-1).label = 'Chiudi l’elenco dei modelli';
    U.button('craft-zoom-in', '+', w - 154, h - 77, 34, 30, () => changeZoom(0.86));
    U.button('craft-zoom-out', '−', w - 112, h - 77, 34, 30, () => changeZoom(1 / 0.86));
    U.button(
        'craft-turn',
        S.craftTurn === false ? 'RUOTA' : 'FERMA',
        w - 70,
        h - 77,
        52,
        30,
        () => (S.craftTurn = S.craftTurn === false),
        { small: true }
    );
    U.buttons.at(-1).label = S.craftTurn === false ? 'Fai ruotare il modello' : 'Ferma la rotazione del modello';
}
function regionUI() {
    const w = R.w,
        h = R.h,
        mobile = w < 850,
        short = h < 700,
        sector = AREAS[S.system].sector,
        r = regionOf(sector),
        tint = sectorColors[sector];
    title(
        [
            ['GALASSIA', () => route('galaxy')],
            [r.name.toUpperCase(), null],
            ['REGIONE', null]
        ],
        'Braccio della ' + r.name,
        short
            ? ''
            : mobile
              ? r.cloud.family + '.'
              : `${r.cloud.family}: ${r.totals.areas} aree, ${r.totals.built} avamposti costruiti.`
    );
    pagedTabs(
        'region',
        'della regione',
        [
            ['aree', 'AREE DEL BRACCIO', 'AREE'],
            ['rotte', 'ROTTE'],
            ['cielo', 'CIELO DEL BRACCIO', 'CIELO']
        ],
        'regionTab',
        'regionPage',
        (tab, x, ww, mob) => regionBlocks(r, tab, x, ww, mob),
        tint
    );
    const bw = mobile ? (w - 48) / 2 : 220;
    U.button(
        'region-map',
        mobile ? 'MAPPA' : 'TORNA ALLA MAPPA',
        mobile ? 18 : 35,
        h - 88,
        bw,
        39,
        () => {
            route('galaxy');
            S.sector = sector;
        },
        { small: mobile }
    );
    U.buttons.at(-1).label = 'Torna alla mappa con il braccio della ' + r.name + ' evidenziato';
    U.button(
        'region-outpost',
        mobile ? 'AVAMPOSTO' : 'AVAMPOSTO DELL’AREA',
        mobile ? 30 + bw : 267,
        h - 88,
        bw,
        39,
        () => route('outpost'),
        { small: mobile }
    );
}
function regionText() {
    const r = regionOf(AREAS[S.system].sector);
    return [
        `Braccio della ${r.name}. ${regionSummary(r)}`,
        ...r.areas.map((a, k) => `${k + 1}. ${a.name}: ${areaLine(a).toLowerCase()}.`),
        `Corsie aperte: ${r.lanes.open} su ${r.lanes.total}. Porte di salto aperte: ${r.jumps.open.length} su ${r.jumps.total}` +
            (r.jumps.open.length ? ', verso ' + r.jumps.open.map(p => '«' + p.name + '»').join(', ') : '') +
            '.',
        `La nube del braccio: ${r.cloud.family.toLowerCase()}. ${r.sky} ${cloudShare(r)}`
    ].join(' ');
}
/** Nucleo di Gaia: Lovelock's diagnosis of the planets the analyser of biosignatures has measured, beside
 * the Solar System worlds that calibrate it (src/worlds/biosignatures.js). With the explorer mode off every
 * planet is diagnosed and its surface is known. */
function gaiaDiagnoses() {
    const archive = !explorerMode(store.data),
        physics = planetPhysics(),
        out = [];
    for (let i = 0; i < UNIT_COUNT; i++) {
        const m = data.modules[i];
        if (m && (archive || store.data.explore[String(i)]?.m?.includes('biofirme')))
            out.push({
                index: i,
                title: m.title,
                area: areaOf(i).name,
                ...diagnosis(physics[i], speciesCount(i), archive || landed(i))
            });
    }
    return out;
}
const OUTCOME_COLOR = {
    confermata: C.lime,
    'nessuna-vita': C.lime,
    superficie: C.amber,
    'falso-negativo': C.red,
    'falso-positivo': C.red,
    'da-verificare': C.muted
};
const VERDICT_COLOR = { probabile: C.lime, incerta: C.amber, assente: C.dim };
/** Outcomes counted in the summary of the diagnosis. */
const OUTCOME_COUNTS = {
    confermata: n => n + (n === 1 ? ' diagnosi confermata' : ' diagnosi confermate'),
    superficie: n => n + ' con vita trovata oltre la diagnosi aperta',
    'falso-negativo': n => n + (n === 1 ? ' falso negativo' : ' falsi negativi'),
    'falso-positivo': n => n + (n === 1 ? ' falso positivo' : ' falsi positivi'),
    'nessuna-vita': n => n + ' senza vita in superficie'
};
const jmol = x => italian(x, x >= 100 ? 4 : 2) + ' J/mol';
const GAIA_INTRO =
    'Un pianeta abitato mantiene nella sua atmosfera gas che senza la vita reagirebbero fino all’equilibrio. Lovelock propose nel 1965 di cercare la vita misurando questo squilibrio chimico, che si esprime come energia libera disponibile per mole di atmosfera.';
const GAIA_WORLDS_NOTE =
    'Con l’oceano la Terra supera Marte di circa 17 volte. La sua sola atmosfera, con 1,5 J/mol, resta sotto Marte, il cui squilibrio è prodotto dalla luce ultravioletta: per riconoscere la vita conta quali gas coesistono, oltre a quanto vale lo squilibrio. Valori di Krissansen-Totton, Bergsman e Catling (2016).';
function gaiaSummary(list) {
    const count = f => list.filter(f).length,
        done = list.filter(d => d.outcome !== 'da-verificare');
    if (!list.length)
        return 'Nessun pianeta analizzato. Porta a bordo l’analizzatore di biofirme e apri i dati fisici di un pianeta in orbita: la sua firma atmosferica entra in questa diagnosi. Scendendo in superficie la diagnosi si confronta con le specie che vivono sul pianeta.';
    const head = explorerMode(store.data)
        ? `Pianeti analizzati con l’analizzatore di biofirme: ${list.length} su ${UNIT_COUNT}.`
        : `Modalità esploratore disattivata: la diagnosi riguarda tutti i ${list.length} pianeti e la loro superficie è già nota.`;
    const verdicts = Object.keys(VERDICTS)
        .map(v => `${VERDICTS[v]} ${count(d => d.verdict === v)}`)
        .join(', ');
    const outcomes = Object.entries(OUTCOME_COUNTS)
        .map(([o, f]) => [count(d => d.outcome === o), f])
        .filter(([n]) => n)
        .map(([n, f]) => f(n));
    return `${head} Verdetti dell’atmosfera: ${verdicts}. Confrontati con la superficie: ${done.length}${outcomes.length ? ' (' + outcomes.join(', ') + ')' : ''}.`;
}
/** Blocks of the current tab, each with its height and a draw function. Text is split into lines, so a
 * page can end inside a paragraph on short screens; a block marked `keep` stays with the next one. */
function gaiaBlocks(tab, list, x, ww, mobile) {
    const line = 18,
        blocks = [],
        tx = x + 16,
        tw = ww - 32;
    const lines = (t, w = tw) => fittedRows(R, [t], w, 'micro').filter(Boolean);
    const para = (t, c = C.muted, at = tx, w = tw, gap = 10) => {
        const rows = lines(t, w);
        rows.forEach((r, k) =>
            blocks.push({ h: line + (k === rows.length - 1 ? gap : 0), draw: y => U.text(r, at, y, 'micro', c) })
        );
    };
    if (tab === 'mondi') {
        para(GAIA_INTRO, C.pale);
        const nameW = mobile ? 0 : 230,
            barX = tx + nameW + (mobile ? 0 : 14),
            valueW = 110,
            barW = tw - nameW - (mobile ? 0 : 14) - valueW,
            lo = -4,
            hi = 4;
        para(
            'Scala logaritmica da 0,0001 a 10.000 J/mol: ogni tacca è un fattore 10.',
            C.dim,
            mobile ? tx : barX,
            mobile ? tw : tw - nameW - 14,
            6
        );
        for (const r of REFERENCE_WORLDS) {
            const top = mobile ? 22 : 0;
            blocks.push({
                h: top + 22,
                keep: true,
                draw: y => {
                    U.text(r.name, tx, y + 2, mobile ? 'micro' : 'mini', r.life ? C.lime : C.pale);
                    const by = y + top + 4,
                        frac = (Math.log10(r.phi) - lo) / (hi - lo);
                    R.rect(barX, by, barW, 10, color(T.line, 0.9));
                    for (let k = 1; k < hi - lo; k++)
                        R.rect(barX + (barW * k) / (hi - lo), by - 2, 1, 14, color(T.hover, 1));
                    R.rect(barX, by, Math.max(3, barW * frac), 10, r.life ? C.lime : C.cyan);
                    U.text(jmol(r.phi), x + ww - 16, y + top + 1, 'micro', C.pale, { align: 'right' });
                }
            });
            para('Causa: ' + r.cause + '.', C.muted, mobile ? tx : barX, mobile ? tw : tw - nameW - 14, 12);
        }
        para(GAIA_WORLDS_NOTE);
    } else if (tab === 'firme') {
        para(
            'Cinque firme atmosferiche, ognuna con il criterio pubblicato che la interpreta. Il verdetto viene dalla sola atmosfera; la discesa in superficie dice se era giusto.',
            C.pale
        );
        for (const [id, sg] of Object.entries(SIGNATURES)) {
            const n = list.filter(d => d.signature === id).length;
            blocks.push({
                h: 24,
                keep: true,
                draw: y => {
                    U.text(sg.name, tx, y, 'mini', C.pale);
                    U.text(VERDICTS[sg.verdict].toUpperCase(), x + ww - 16, y + 1, 'micro', VERDICT_COLOR[sg.verdict], {
                        align: 'right'
                    });
                }
            });
            para(capital(sg.gases) + '. ' + sg.reading, C.muted, tx, tw, 0);
            para('Fonte: ' + sg.source + '. Pianeti analizzati con questa firma: ' + n + '.', C.dim, tx, tw, 14);
        }
    } else if (tab === 'sintesi') {
        // The three worlds of synthesis; the world shown is recorded as visited (gaiaUI).
        const world = SYNTHESIS_WORLDS.find(v => v.id === S.gaiaWorld) || SYNTHESIS_WORLDS[0],
            visited = store.data.atlas.core || [],
            bw = Math.min(200, (tw - 16) / 3);
        para(
            `Tre mondi di sintesi, dove il modello fisico del sito e la diagnosi di Lovelock si incontrano. Visitati: ${visited.length} di ${SYNTHESIS_WORLDS.length}.`,
            C.pale
        );
        blocks.push({
            h: 48,
            draw: y =>
                SYNTHESIS_WORLDS.forEach((v, k) => {
                    U.button(
                        'gaia-world-' + v.id,
                        v.id === 'archeano' ? (mobile ? 'ARCHEANO' : 'TERRA ARCHEANA') : v.name.toUpperCase(),
                        tx + k * (bw + 8),
                        y,
                        bw,
                        36,
                        () => {
                            S.gaiaWorld = v.id;
                            S.gaiaPage = 0;
                        },
                        { active: world.id === v.id, small: mobile }
                    );
                    U.buttons.at(-1).label = 'Visita ' + v.name;
                })
        });
        blocks.push({ h: 26, keep: true, draw: y => U.text(world.name + ' · ' + world.era, tx, y, 'mini', C.lime) });
        for (const [label, value] of world.rows) para(label + ': ' + value + '.', C.muted, tx, tw, 2);
        const heading = t => blocks.push({ h: 30, keep: true, draw: y => U.text(t, tx, y + 8, 'micro', C.pale) });
        heading('IL MODELLO DEL SITO');
        para(modelText(world.id));
        heading('LA LETTURA DI LOVELOCK');
        para(world.reading);
        heading('CAPITOLI COLLEGATI');
        for (const id of world.units) {
            const m = moduleById(id);
            if (!m) continue;
            const rows = fittedRows(R, [m.title], tw - 104, 'micro').filter(Boolean);
            blocks.push({
                h: Math.max(rows.length * 18, 32) + 8,
                draw: y => {
                    rows.forEach((row, i) => U.text(row, tx, y + i * 18, 'micro', C.muted));
                    U.button('gaia-chapter-' + id, 'LIBRO', x + ww - 16 - 92, y - 4, 92, 32, () => openChapter(id), {
                        small: true
                    });
                    U.buttons.at(-1).label = 'Leggi il capitolo «' + m.title + '»';
                }
            });
        }
        para('Fonti: ' + world.source + '.', C.dim);
    } else {
        para(gaiaSummary(list), C.pale);
        for (const d of list) {
            const verdictW = mobile ? 0 : 200,
                head = lines(d.title + ' · ' + d.area, tw - verdictW),
                text = lines(SIGNATURES[d.signature].name + '. ' + capital(OUTCOMES[d.outcome]) + '.');
            // One planet is one block: its name, the verdict of the atmosphere and the outcome at the surface.
            blocks.push({
                h: (head.length + text.length + (mobile ? 1 : 0)) * line + 10,
                draw: y => {
                    head.forEach((r, k) => U.text(r, tx, y + k * line, 'micro', C.pale));
                    let yy = y + head.length * line;
                    if (mobile) {
                        U.text(VERDICTS[d.verdict], tx, yy, 'micro', VERDICT_COLOR[d.verdict]);
                        yy += line;
                    } else
                        U.text(VERDICTS[d.verdict], x + ww - 16, y, 'micro', VERDICT_COLOR[d.verdict], {
                            align: 'right'
                        });
                    text.forEach((r, k) => U.text(r, tx, yy + k * line, 'micro', OUTCOME_COLOR[d.outcome]));
                }
            });
        }
    }
    return blocks;
}
/** Tabs above a panel of blocks ({ h, draw(y), keep }) packed into pages, shared by the Nucleo di Gaia and
 * the outposts. `tabs` are [id, label, phone label]; S[tabKey] and S[pageKey] hold the tab and the page. */
function pagedTabs(prefix, name, tabs, tabKey, pageKey, blocksOf, tint = C.lime) {
    const w = R.w,
        h = R.h,
        mobile = w < 850,
        short = h < 700;
    // Short phones have no subtitle, and the tabs move up into its room.
    const x = mobile ? 18 : 40,
        ww = mobile ? w - 36 : w - 80,
        top = short ? 196 : 238,
        tab = (S[tabKey] ||= tabs[0][0]),
        tw = Math.min(240, (ww - 8 * (tabs.length - 1)) / tabs.length);
    tabs.forEach(([id, label, phone], k) =>
        U.button(
            prefix + '-' + id,
            mobile && phone ? phone : label,
            x + k * (tw + 8),
            top,
            tw,
            36,
            () => {
                S[tabKey] = id;
                S[pageKey] = 0;
            },
            { active: tab === id, small: mobile }
        )
    );
    const py = top + 48,
        ph = h - py - 104,
        room = ph - 28 - 50,
        blocks = blocksOf(tab, x, ww, mobile);
    // Blocks are packed into pages as tall as the panel; a heading never ends a page.
    const pages = [[]];
    let used = 0;
    blocks.forEach((b, k) => {
        const need = b.h + (b.keep && blocks[k + 1] ? blocks[k + 1].h : 0);
        if (pages.at(-1).length && used + need > room) {
            pages.push([]);
            used = 0;
        }
        pages.at(-1).push(b);
        used += b.h;
    });
    const page = (S[pageKey] = clamp(S[pageKey] || 0, 0, pages.length - 1));
    U.panel(x, py, ww, ph, tint, 0.9);
    let y = py + 16;
    for (const b of pages[page]) {
        b.draw(y);
        y += b.h;
    }
    if (pages.length > 1) {
        // The page buttons leave room for the counter between them on the narrowest phones.
        const by = py + ph - 46,
            pb = Math.min(110, (ww - 32 - 64) / 2);
        U.text(page + 1 + ' di ' + pages.length, x + ww / 2, by + 11, 'micro', C.muted, { align: 'center' });
        U.button(
            prefix + '-prev',
            'INDIETRO',
            x + 16,
            by,
            pb,
            36,
            () => {
                S[pageKey] = page - 1;
            },
            { disabled: page === 0, small: true }
        );
        U.buttons.at(-1).label = 'Pagina precedente ' + name;
        U.button(
            prefix + '-next',
            'AVANTI',
            x + ww - 16 - pb,
            by,
            pb,
            36,
            () => {
                S[pageKey] = page + 1;
            },
            { disabled: page === pages.length - 1, small: true }
        );
        U.buttons.at(-1).label = 'Pagina successiva ' + name;
    }
}
function gaiaUI() {
    const w = R.w,
        h = R.h,
        mobile = w < 850,
        short = h < 700,
        list = gaiaDiagnoses();
    title(
        'DIARIO ▸ NAVE ▸ NUCLEO DI GAIA',
        'Il Nucleo di Gaia',
        short
            ? ''
            : mobile
              ? 'La diagnosi di Lovelock.'
              : 'La diagnosi di Lovelock, dall’atmosfera alla superficie dei pianeti.'
    );
    // A world of synthesis counts as visited once it is shown.
    if (S.gaiaTab === 'sintesi') {
        const id = (S.gaiaWorld ||= SYNTHESIS_WORLDS[0].id),
            core = (store.data.atlas.core ||= []);
        if (!core.includes(id)) {
            core.push(id);
            store.save();
        }
    }
    pagedTabs(
        'gaia',
        'del Nucleo di Gaia',
        [
            ['mondi', 'MONDI DI RIFERIMENTO', 'MONDI'],
            ['firme', 'FIRME ATMOSFERICHE', 'FIRME'],
            ['diagnosi', 'DIAGNOSI'],
            ['sintesi', 'MONDI DI SINTESI', 'SINTESI']
        ],
        'gaiaTab',
        'gaiaPage',
        (tab, x, ww, mobile) => gaiaBlocks(tab, list, x, ww, mobile)
    );
    const bw = mobile ? (w - 48) / 2 : 220;
    U.button('gaia-ship', mobile ? 'NAVE' : 'TORNA ALLA NAVE', mobile ? 18 : 35, h - 88, bw, 39, () => route('ship'), {
        small: mobile
    });
    U.button(
        'gaia-journal',
        mobile ? 'DIARIO' : 'DIARIO DI ESPLORAZIONE',
        mobile ? 30 + bw : 267,
        h - 88,
        bw,
        39,
        () => {
            S.journalTab = 'explore';
            S.scroll = 0;
            route('journal');
        },
        { small: mobile }
    );
}
function gaiaText() {
    const list = gaiaDiagnoses();
    return [
        'Il Nucleo di Gaia. ' + GAIA_INTRO,
        'Mondi di riferimento, energia libera disponibile: ' +
            REFERENCE_WORLDS.map(r => `${r.name} ${jmol(r.phi)}, per ${r.cause}`).join('; ') +
            '. ' +
            GAIA_WORLDS_NOTE,
        'Firme atmosferiche: ' +
            Object.values(SIGNATURES)
                .map(sg => `${sg.name}, ${VERDICTS[sg.verdict]}: ${sg.gases}. ${sg.reading} Fonte: ${sg.source}.`)
                .join(' '),
        'Diagnosi. ' +
            gaiaSummary(list) +
            ' ' +
            list
                .map(
                    d =>
                        `${d.title}: ${SIGNATURES[d.signature].name.toLowerCase()}, ${VERDICTS[d.verdict]}, ${OUTCOMES[d.outcome]}.`
                )
                .join(' '),
        'Mondi di sintesi, visitati ' +
            (store.data.atlas.core || []).length +
            ' di ' +
            SYNTHESIS_WORLDS.length +
            '. ' +
            SYNTHESIS_WORLDS.map(
                v =>
                    `${v.name}, ${v.era}: ${v.rows.map(([a, b]) => a + ' ' + b).join('; ')}. ${modelText(v.id)} ${v.reading}`
            ).join(' '),
        'Fonti: ' + GAIA_SOURCES.join(' ')
    ].join(' ');
}
function journalUI() {
    const w = R.w,
        h = R.h,
        mobile = w < 850;
    // 1.106.0: one eyebrow for every tab and a heading that names the tab, with the full title of the unit.
    title(
        'DIARIO',
        S.journalTab.startsWith('course:')
            ? 'Unità: ' + (moduleById(S.journalTab.slice(7))?.title || 'unità')
            : S.journalTab === 'mission:echo08-signal'
              ? 'Missione Echo-08'
              : S.journalTab === 'studio'
                ? 'Il tuo studio'
                : S.journalTab === 'explore'
                  ? 'Esplorazione'
                  : S.journalTab === 'taccuino'
                    ? 'Taccuino dell’esploratore'
                    : 'Diario generale',
        store.persistent
            ? mobile
                ? 'Salvataggio attivo in questo browser.'
                : 'Salvataggio locale attivo. Esporta una copia per trasferire il lavoro fra dispositivi.'
            : 'Persistenza non disponibile: esporta il diario prima di chiudere.'
    );
    const x = mobile ? 20 : 40,
        ww = mobile ? w - 40 : w - 80;
    // Four tabs since 1.94.0: the notebook of the explorer joins the general diary, the unit and the exploration.
    // Five since 3.1.0: the board of the study comes first.
    const quote = mobile ? [1, 0.8, 0.78, 1, 1.24] : [1, 1, 1, 1, 1],
        gapT = mobile ? 5 : 8,
        unit = Math.min(220, (ww - 4 * gapT) / 5) / (quote.reduce((a, b) => a + b, 0) / 5),
        wide = k => unit * quote[k],
        tab = k => x + quote.slice(0, k).reduce((a, b) => a + b, 0) * unit + k * gapT;
    U.button(
        'journal-studio',
        'STUDIO',
        tab(0),
        245,
        wide(0),
        35,
        () => {
            finishEdit();
            S.journalTab = 'studio';
            S.scroll = 0;
        },
        { active: S.journalTab === 'studio', small: mobile }
    );
    U.buttons.at(-1).label = 'Il tuo studio: unità, moduli, concetti da riprendere e prove';
    U.button(
        'journal-global',
        mobile ? 'NOTE' : 'DIARIO GENERALE',
        tab(1),
        245,
        wide(1),
        35,
        () => {
            finishEdit();
            S.journalTab = 'general';
            S.scroll = 0;
        },
        { active: S.journalTab === 'general', small: mobile }
    );
    U.button(
        'journal-module',
        mobile ? selected().code : 'UNITÀ ' + selected().code,
        tab(2),
        245,
        wide(2),
        35,
        () => {
            finishEdit();
            S.journalTab = 'course:' + selected().id;
            S.scroll = 0;
        },
        { active: S.journalTab === 'course:' + selected().id, small: mobile }
    );
    U.button(
        'journal-explore',
        mobile ? 'ESPLORA' : 'ESPLORAZIONE',
        tab(3),
        245,
        wide(3),
        35,
        () => {
            finishEdit();
            S.journalTab = 'explore';
            S.scroll = 0;
        },
        { active: S.journalTab === 'explore', small: mobile }
    );
    U.button(
        'journal-notebook',
        'TACCUINO',
        tab(4),
        245,
        wide(4),
        35,
        () => {
            finishEdit();
            S.journalTab = 'taccuino';
            S.scroll = 0;
        },
        { active: S.journalTab === 'taccuino', small: mobile }
    );
    U.buttons.at(-1).label = 'Taccuino dell’esploratore: traguardi, passaporto dei pianeti e tavole delle specie';
    const by = 298,
        study = S.journalTab === 'studio',
        hh = h - by - (study ? 52 : 180),
        log = S.journalTab === 'explore',
        book = S.journalTab === 'taccuino';
    if (study && fogli?.attivi) {
        studySheet({ x, y: by - 6, w: ww, h: hh + 6 });
        return;
    }
    U.panel(x, by, ww, hh, C.cyan, 0.85);
    if (book) notebookUI(x, by, ww, hh);
    else {
        const text = log
            ? exploreLog()
            : S.editing === 'notes'
              ? editor.value
              : store.data.notes[S.journalTab] ||
                'Domanda → Ipotesi → Parametri → Osservazioni → Conclusioni → Limiti.\n\nSeleziona «Scrivi» per iniziare.';
        const rows = [];
        for (const paragraph of text.split('\n')) {
            let line = '';
            for (const word of paragraph.split(/\s+/)) {
                const next = line ? line + ' ' + word : word;
                if (R.textWidth(next, 'body') > ww - 44 && line) {
                    rows.push(line);
                    line = word;
                } else line = next;
            }
            rows.push(line || ' ');
            rows.push(' ');
        }
        S.maxScroll = Math.max(0, rows.length * 27 - hh + 46);
        S.scroll = clamp(S.scroll, 0, S.maxScroll);
        if (S.journalAutoEnd) {
            S.scroll = S.maxScroll;
            S.journalAutoEnd = false;
        }
        let yy = by + 23 - S.scroll;
        for (const line of rows) {
            if (yy >= by + 12 && yy < by + hh - 23) U.text(line, x + 22, yy, 'body', C.pale);
            yy += 27;
        }
        if (S.editing === 'notes' && Math.floor(performance.now() / 600) % 2 === 0)
            R.rect(x + 24, Math.min(yy, by + hh - 25), 2, 19, C.lime);
    }
    const bottom = h - 156,
        bw = mobile ? (ww - 16) / 3 : 170;
    if (book) {
        U.button('open-progress', mobile ? 'LETTURA' : 'AVANZAMENTO', x, bottom, bw, 38, () =>
            searchGo({ to: 'library', tab: 'avanzamento' })
        );
        U.buttons.at(-1).label = 'Avanzamento della lettura nella biblioteca dei moduli';
        U.button('open-map', 'MAPPA', x + bw + 8, bottom, bw, 38, () => route('galaxy'));
        U.buttons.at(-1).label = 'La mappa della galassia, con le aree illuminate da ciò che hai fatto';
    } else if (log) {
        U.button('open-ship', 'LA NAVE', x, bottom, bw, 38, () => route('ship'));
        U.button('open-gaia', mobile ? 'GAIA' : 'NUCLEO DI GAIA', x + bw + 8, bottom, bw, 38, () => route('gaia'));
        U.buttons.at(-1).label = 'Apri il Nucleo di Gaia: la diagnosi di Lovelock dei pianeti misurati';
    } else {
        U.button('edit-notes', 'SCRIVI', x, bottom, bw, 38, () => startEdit('notes'), {
            active: S.editing === 'notes'
        });
        U.button('save-notes', 'SALVA', x + bw + 8, bottom, bw, 38, () => finishEdit(true));
    }
    U.button('export-journal', 'ESPORTA', x + 2 * (bw + 8), bottom, bw, 38, () => {
        if (S.editing === 'notes') finishEdit();
        download('GAIA_Diario.json', store.export());
    });
    if (mobile)
        U.button(
            'import-journal',
            'IMPORTA JSON',
            x,
            h - 79,
            ww,
            30,
            () => document.querySelector('#fileInput').click(),
            { small: true }
        );
    if (!mobile)
        U.button('import-journal', 'IMPORTA JSON', x + 3 * (bw + 8), bottom, bw, 38, () =>
            document.querySelector('#fileInput').click()
        );
    U.text(
        mobile
            ? `${store.data.read.length} sezioni studiate · ${store.data.scenarios.length} scenari`
            : `${store.data.read.length} sezioni segnate come studiate · ${store.data.scenarios.length} scenari conservati`,
        x,
        mobile ? h - 113 : h - 95,
        'mini',
        C.muted
    );
    if (!mobile) {
        U.button('import-old', 'IMPORTA REGISTRO V7', w - 300, h - 85, 240, 34, () => {
            try {
                const old = JSON.parse(localStorage.getItem('mentat-science-atlas-v1') || 'null');
                if (!old) {
                    say('Nessun registro precedente trovato su questa origine. Importa il suo JSON.');
                    return;
                }
                importJournal(old);
                say('Registro precedente importato senza cancellare la chiave originale.');
            } catch {
                say('Registro precedente non accessibile.');
            }
        });
    }
}
/** The board of the study (3.1.0, src/navigation/studio.js), from what the diary already records. */
function studySheet(rect) {
    const D = store.data,
        key = [D.updatedAt, D.read.length, D.simulazioni.length, moduleShelf?.index ? 1 : 0, D.ultimo?.t || ''].join(
            '|'
        );
    fogli.mostra(
        'studio',
        rect,
        key,
        () => {
            const P = planetsState(),
                concepts = elencoConcetti(D.padronanza),
                read = id => D.read.filter(k => k.startsWith('libro:' + id + '#')).length;
            const subjects = sectors.map((name, d) => ({
                nome: name,
                d,
                c: contiStudio(
                    data.modules.filter(m => m.sector === d),
                    {
                        pianeti: P,
                        stato: m => unitStatus(m, D).code,
                        sezioniLette: read,
                        sezioniTotali: id => chapterSections[id]?.length || 0,
                        padronanza: concepts
                    }
                )
            }));
            const weak = concettiDeboli(D.padronanza)
                .slice(0, 8)
                .map(c => ({
                    nome: nomeConcetto(c.concetto),
                    unita: moduleById(c.unita)?.title || c.unita,
                    esatti: Math.round(c.quota * c.esiti),
                    esiti: c.esiti,
                    modulo: moduloPer(moduleShelf?.index, c.unita, c.concetto)?.key || ''
                }));
            return quadroStudio({
                riprendi: D.ultimo ? resumeText(D.ultimo).replace(/^Riprendi /, '') : null,
                materie: subjects,
                deboli: weak,
                prove: [...D.simulazioni].reverse().slice(0, 6),
                nomeProva: s => scopeLabel(s, true)
            });
        },
        {
            classe: 'f-studio',
            scala: R.readingScale || 1,
            etichetta: 'Il tuo studio',
            azione: d => {
                if (d.azione === 'riprendi') resumeLast();
                else if (d.azione === 'argomenti') route('catalogue');
                else if (d.azione === 'studia') moduleShelf?.openModule(d.modulo, { from: 'ricerca' });
            }
        }
    );
}
function importJournal(value) {
    if (value?.schemaVersion === 1) {
        const mapped = {
            schema: 1,
            notes: {},
            read: value.readSections || [],
            quiz: {},
            scenarios: [],
            preferences: store.data.preferences
        };
        for (const [k, v] of Object.entries(value.notes || {}))
            if (typeof v?.text === 'string') mapped.notes[k] = v.text;
        for (const [key, v] of Object.entries(value.quiz || {})) {
            const id = key.split(':').pop();
            mapped.quiz[id] = v;
        }
        store.import(mapped);
    } else store.import(value);
    say('Diario importato e verificato.');
}
/** Entries of the page «FONTI»: author and licence first (1.61.1), then the sources and their limits. */
function sourceRows() {
    return [
        LICENCE_ROW,
        [
            'CONTENUTI DIDATTICI',
            'Dispensa «Matematica di base» di Marzio De Corato e Danilo Liuzzi: 793 pagine, 25 unità. Quattro lezioni narrative e 40 quesiti di Funzioni ripresi dalle versioni precedenti del sito.'
        ],
        [
            'DAISYWORLD',
            'Equazioni di Watson & Lovelock (1983), scelte numeriche documentate. Il modello non è una previsione del clima terrestre e non garantisce autoregolazione universale.'
        ],
        [
            'GEOMETRIA E TEXTURE',
            'Mappe planetarie: NASA Earth Observatory, NASA/GSFC/SVS, NASA/JPL-Caltech/USGS e NASA VTAD. File e risoluzioni originali documentati. Le famiglie di aspetti dei pianeti si ispirano al videogioco Haegemonia. Nessuna texture planetaria inventata o generata con IA.'
        ],
        [
            'COPERTURA',
            UNIT_COUNT +
                ' nuclei guidati: 25 di matematica, 40 di fisica, 25 di chimica e 35 di biologia, orientata all’astrobiologia, con modelli ed esercizi specifici. Non sono manuali integrali: revisione scientifico-didattica umana da completare.'
        ],
        [
            'RENDERING',
            'Tutti i pixel visibili del sito sono composti in WebGL 2. Testi matematici e pagine originali sono texture tipografiche su superfici GPU. Il livello semantico non visibile supporta tastiera e lettura assistita.'
        ]
    ];
}
/** The page «FONTI» as text, for the accessible layer. */
function sourcesText() {
    return (
        'Fonti e limiti. ' +
        sourceRows()
            .map(([a, b]) => caseLabel(a).replace(/ E /g, ' e ') + '. ' + b)
            .join(' ')
    );
}
function sourcesUI() {
    const w = R.w,
        h = R.h;
    title(
        'TRACCIABILITÀ / FONTI E LIMITI',
        'CHE COSA STAI OSSERVANDO',
        'Sorgenti, risultati di modelli e ambientazioni illustrative sono distinti.'
    );
    const x = 36,
        ww = w - 72,
        y = 248;
    U.panel(x, y, ww, h - y - 112, C.cyan, 0.84);
    const rows = sourceRows();
    // Each entry takes the lines its text needs (1.61.1), at least 145 px, and stays inside the panel; the first
    // one, author and licence, ends with the button to the licence.
    const bottom = h - 112,
        line = 27;
    let yy = y + 22 - S.scroll,
        total = 0,
        shownAny = false;
    rows.forEach(([a, b], k) => {
        const n = R.multilineCount(b, ww - 48, 'body', 99),
            extra = k === 0 ? 56 : 0,
            height = Math.max(145, 50 + n * line + extra);
        // An entry is drawn whole; only the first one in view may be cut, on screens too low to hold it.
        if (yy >= y && yy < bottom - 70 && (!shownAny || yy + 38 + n * line + extra <= bottom - 8)) {
            shownAny = true;
            U.tag(a, x + 24, yy, C.lime);
            const shown = Math.max(1, Math.min(n, Math.floor((bottom - 12 - extra - yy - 30) / line)));
            // A cut entry ends with an ellipsis on its last line.
            let text = b;
            if (shown < n) {
                const words = b.split(/\s+/);
                let lo = 1,
                    hi = words.length;
                while (lo < hi) {
                    const mid = (lo + hi + 1) >> 1;
                    if (R.multilineCount(words.slice(0, mid).join(' ') + ' …', ww - 48, 'body', 99) <= shown) lo = mid;
                    else hi = mid - 1;
                }
                text = words.slice(0, lo).join(' ') + ' …';
            }
            U.wrap(text, x + 24, yy + 30, ww - 48, C.pale, line, shown);
            if (extra && yy + 38 + shown * line + 44 <= bottom - 8) {
                U.button('source-licence', 'LEGGI LA LICENZA', x + 24, yy + 38 + shown * line, 220, 44, () =>
                    window.open(LICENCE.url, '_blank', 'noopener,noreferrer')
                );
                U.buttons.at(-1).label = 'Apri la licenza ' + LICENCE.short + ' sul sito di Creative Commons';
            }
        }
        yy += height;
        total += height;
    });
    S.maxScroll = Math.max(0, total - (h - y - 145));
    // Where the four buttons do not fit side by side (1.61.2), they share the width of the panel with short names;
    // the network of the research (1.106.0) is reached from here too.
    const links = [
        ['source-pdf', 'DISPENSA DI MATEMATICA', 'MATEMATICA', 230, () => openPDF(1)],
        ['source-pdf-fis', 'DISPENSA DI FISICA', 'FISICA', 210, () => openPDF(1, 'fis')],
        ['source-model', 'DOSSIER GAIA', 'DOSSIER', 180, () => openTheory('gaia')],
        ['source-research', 'RETE DELLA RICERCA', 'RETE', 200, () => route('research')]
    ];
    if (x + 844 <= w - 36)
        links.reduce((at, [id, label, , bw, action]) => {
            U.button(id, label, at, h - 88, bw, 39, action);
            return at + bw + 8;
        }, x);
    else {
        const need = links.map(l => R.textWidth(caseLabel(l[2]), 'mini') + 24),
            k = (ww - 16) / need.reduce((a, b) => a + b, 0);
        let at = x;
        links.forEach(([id, label, short, , action], i) => {
            const bw = need[i] * k;
            U.button(id, short, at, h - 88, bw, 44, action);
            U.buttons.at(-1).label = caseLabel(label);
            at += bw + 8;
        });
    }
}
function overlay() {
    const w = R.w,
        h = R.h;
    if (S.menu) {
        U.panel(15, 108, w - 30, h - 161, C.cyan, 0.97);
        // «Riprendi» and the search of the whole site (1.92.0) come first; each page has its line on one column.
        const L = store.data.ultimo,
            entries = [
                ...(L ? [['resume', 'RIPRENDI · ' + L.t]] : []),
                ['site-search', 'CERCA NEL SITO'],
                ...nav,
                ['sources', 'FONTI'],
                ['access', 'ACCESSIBILITÀ'],
                ['tour', 'VISITA GUIDATA'],
                ...(w >= 350 ? [] : [['lingua', OTHER_LANGUAGE[2]]])
            ],
            passo = entries.length * 50 <= h - 195 ? 50 : 47,
            rows = Math.max(1, Math.floor((h - 195) / passo)),
            columns = Math.ceil(entries.length / rows),
            bw = (w - 70 - (columns - 1) * 8) / columns;
        entries.forEach(([id, label], i) => {
            const bx = 35 + Math.floor(i / rows) * (bw + 8),
                by = 132 + (i % rows) * passo,
                note = columns === 1 && nav.some(n => n[0] === id) ? navNote(id) : '';
            U.button(
                'mobile-' + id,
                columns === 1 ? '' : label,
                bx,
                by,
                bw,
                44,
                () =>
                    id === 'access'
                        ? atlas.open('access')
                        : id === 'site-search'
                          ? openSearch()
                          : id === 'resume'
                            ? resumeLast()
                            : id === 'tour'
                              ? openTour()
                              : id === 'lingua'
                                ? cambiaLingua()
                                : id === 'frontiera'
                                  ? entraFrontiera()
                                  : route(id),
                {
                    active: ['resume', 'site-search', 'tour', 'lingua'].includes(id) ? false : navActive(id),
                    small: columns > 1
                }
            );
            // On one column the names line up at the left and what one does there at the right (2.8.0).
            if (columns === 1) {
                const on = !['resume', 'site-search', 'tour', 'lingua'].includes(id) && navActive(id),
                    room = bw - 32 - (note ? R.textWidth(note, 'micro') + 12 : 0);
                U.buttons.at(-1).label = label + (note ? ': ' + note : '');
                U.text(
                    education.short(caseLabel(label), room, 'mini'),
                    bx + 16,
                    by + 14,
                    'mini',
                    on ? color(T.ink) : C.pale
                );
                if (note) U.text(note, bx + bw - 16, by + 15, 'micro', on ? color(T.ink) : C.muted, { align: 'right' });
            }
            if (id === 'resume') U.buttons.at(-1).label = resumeText(L);
        });
    }
    if (S.settings) {
        const pw = Math.min(480, w - 32),
            x = w - pw - 16,
            y = 111;
        U.panel(x, y, pw, 416, C.cyan, 0.97);
        U.tag('RENDERING E ACCESSIBILITÀ', x + 19, y + 21);
        [
            ['high', 'DETTAGLIO ALTO · 1.000.000 STELLE'],
            ['balanced', 'BILANCIATO · 1.000.000 STELLE'],
            ['low', 'LEGGERO · 1.000.000 STELLE']
        ].forEach(([mode, label], i) =>
            U.button(
                'graphics-' + mode,
                label,
                x + 18,
                y + 61 + i * 45,
                pw - 36,
                36,
                () => {
                    S.graphics = mode;
                    store.data.preferences.graphics = mode;
                    store.data.preferences.graphicsSet = true;
                    store.data.preferences.quality = MIN_STARS;
                    store.save();
                },
                { active: S.graphics === mode }
            )
        );
        // Movement and voice of the ship side by side; sounds beside the accessibility (1.95.0).
        const half = (pw - 44) / 2,
            voiceOn = store.data.preferences.voice !== false,
            soundOn = store.data.preferences.sound === true;
        U.button(
            'toggle-motion',
            S.paused ? 'MOVIMENTO: RIDOTTO' : 'MOVIMENTO: PIENO',
            x + 18,
            y + 208,
            half,
            36,
            () => {
                S.paused = !S.paused;
                store.data.preferences.motion = !S.paused;
                store.save();
            }
        );
        U.buttons.at(-1).label = S.paused ? 'Attiva il movimento' : 'Riduci il movimento';
        U.button(
            'toggle-voice',
            voiceOn ? 'VOCE DI BORDO: SÌ' : 'VOCE DI BORDO: NO',
            x + 26 + half,
            y + 208,
            half,
            36,
            () => {
                store.data.preferences.voice = !voiceOn;
                store.save();
            },
            { active: voiceOn }
        );
        U.buttons.at(-1).label = voiceOn ? 'Spegni la voce di bordo' : 'Accendi la voce di bordo';
        U.button('open-sources', 'FONTI', x + 18, y + 254, (pw - 44) / 2, 36, () => route('sources'));
        U.buttons.at(-1).label = 'Fonti, materiali e limiti';
        // The first visit (1.93.0), again.
        U.button('open-tour', 'VISITA GUIDATA', x + 26 + (pw - 44) / 2, y + 254, (pw - 44) / 2, 36, () => openTour());
        U.buttons.at(-1).label = 'Prima visita guidata, in tre passi';
        U.button('open-access', 'ACCESSIBILITÀ', x + 18, y + 300, half, 44, () => atlas.open('access'));
        U.buttons.at(-1).label = 'Testo, contrasto e navigazione';
        U.button('toggle-sound', soundOn ? 'SUONI: SÌ' : 'SUONI: NO', x + 26 + half, y + 300, half, 44, toggleSound, {
            active: soundOn
        });
        U.buttons.at(-1).label = soundOn ? 'Spegni i suoni' : 'Accendi i suoni leggeri, sintetizzati nel browser';
        U.button('close-settings', 'CHIUDI', x + 18, y + 352, pw - 36, 44, () => (S.settings = false));
    }
    if (S.editing === 'page') {
        const x = Math.max(15, (w - 420) / 2),
            pw = Math.min(420, w - 30);
        U.panel(x, 180, pw, 180, C.cyan, 0.97);
        U.tag(`PAGINA PDF 1–${DOCUMENTS[docKey(S.pdfDoc)].pages}`, x + 20, 205);
        U.text(editor.value || '…', x + 20, 246, 'number', C.pale);
        U.button('confirm-page', 'VAI ALLA PAGINA', x + 20, 301, pw - 40, 38, () => finishEdit());
    }
    // The first visit (1.93.0) frames one control at a time over everything else.
    if (S.tour) tourUI();
    if (S.toastNext && !(performance.now() < S.toastUntil)) {
        const q = S.toastNext;
        S.toastNext = null;
        say(q.t ?? q, !!q.voice);
        if (q.voice) sounds.play('voice');
    }
    messageBand();
}
/** Messages have a band of their own (3.1.0), where nothing has to be read or pressed: the left of the bottom bar on
 * wide screens, the line under the name of the site on phones. A long message is shown a piece at a time, each for
 * the time it takes to read it; the whole of it is in the live region from the start. */
function messageBand() {
    const now = performance.now(),
        w = R.w,
        h = R.h,
        mobile = w < 850;
    if (!S.toast || !(now < S.toastUntil)) {
        S.toastShown = null;
        return;
    }
    const voice = S.toastVoice,
        tag = voice ? 'BORDO' : '',
        keys = U.buttons.find(b => b.id === 'key-guide'),
        back = U.buttons.find(b => b.id === 'back-page' && b.y > h - 40),
        credits = U.buttons.find(b => b.id === 'credits');
    const stop = Math.min(...[keys, back, credits].filter(b => b && b.x > 120).map(b => b.x), w) - 14;
    const box = mobile ? { x: 14, y: 55, w: w - 28, h: 41 } : { x: 14, y: h - 34, w: stop - 14, h: 32 };
    const lines = mobile ? 2 : 1,
        tx = box.x + 12 + (tag ? 46 : 0),
        tw = box.w - (tx - box.x) - 10;
    const key = S.toast + '|' + voice + '|' + w;
    if (S.toastShown?.key !== key) {
        const pieces = messagePieces(S.toast, tw, lines),
            times = pieces.map(p => Math.max(2800, 900 + 48 * p.join(' ').length));
        S.toastShown = { key, pieces, times, from: now };
        S.toastUntil =
            now +
            Math.max(
                pieces.length > 1 ? 0 : 4500,
                times.reduce((a, b) => a + b, 0)
            );
    }
    const M = S.toastShown;
    let k = 0,
        t = now - M.from;
    while (k < M.pieces.length - 1 && t >= M.times[k]) t -= M.times[k++];
    const tint = voice ? C.cyan : C.lime;
    R.rect(box.x - 14, box.y, box.w + 20, box.h, color(T.bg, 1));
    R.roundRect(box.x, box.y, box.w, box.h, 8, color(T.raised, 1), color(T.line, 1));
    R.roundRect(box.x + 4, box.y + 6, 3, box.h - 12, 1.5, tint);
    if (tag) U.text(tag, box.x + 14, box.y + box.h / 2 - 8, 'micro', tint);
    const one = M.pieces[k],
        y0 = box.y + (box.h - one.length * 17) / 2;
    one.forEach((line, i) => U.text(line, tx, y0 + i * 17, 'micro', C.pale));
}
/** A message broken into pieces of `lines` lines, `width` wide. */
function messagePieces(text, width, lines) {
    const rows = [];
    let line = '';
    for (const word of String(text).split(/\s+/).filter(Boolean)) {
        const next = line ? line + ' ' + word : word;
        if (line && R.textWidth(next, 'micro') > width) {
            rows.push(line);
            line = word;
        } else line = next;
    }
    if (line) rows.push(line);
    const out = [];
    for (let i = 0; i < rows.length; i += lines) out.push(rows.slice(i, i + lines));
    return out.length ? out : [['']];
}
function drawMathObjects() {
    if (S.scene !== 'lab' || S.lab !== 'rectangle') return;
    const m = rectangleModel(S.labValues.p, S.labValues.x),
        a = m.x / 6,
        b = m.y / 6,
        key = `${m.x}-${m.y}`;
    if (W.basinKey !== key) {
        R.makeMesh('basin', box(a, 0.1, b));
        R.makeMesh('basin-edge-x', box(a + 0.15, 0.22, 0.08));
        R.makeMesh('basin-edge-z', box(0.08, 0.22, b));
        W.basinKey = key;
    }
    const base = [-7, -1, -1];
    R.drawMesh('basin', W.vp, transform(...base, 0.7), {
        eye: W.eye,
        tint: [0.12, 0.48, 0.59, 1],
        emission: 0.12,
        opacity: 0.8
    });
    for (const dz of [-b, b])
        R.drawMesh('basin-edge-x', W.vp, transform(base[0], base[1] + 0.11, base[2] + dz * 0.7, 0.7), {
            eye: W.eye,
            tint: [0.45, 0.67, 0.64, 1]
        });
    for (const dx of [-a, a])
        R.drawMesh('basin-edge-z', W.vp, transform(base[0] + dx * 0.7, base[1] + 0.11, base[2], 0.7), {
            eye: W.eye,
            tint: [0.45, 0.67, 0.64, 1]
        });
}
let bookFrames = 0;
function draw() {
    if (!S.loaded || S.contextLost) return;
    // «Riprendi» (1.92.0) follows the activity on screen; the voice, the journeys and the sounds (1.95.0) too.
    trackActivity();
    {
        const now = performance.now();
        cinemaTick(now);
        voiceTick(now);
        soundTick(now);
    }
    // While the search of the site covers the scene, the scene is redrawn about five times a second.
    if (siteSearch?.visible) {
        siteSearch.setVisible(!S.menu && !S.settings);
        if (!S.menu && !S.settings && ++bookFrames % 12) return;
    }
    // While a chapter is open the 3D backdrop is redrawn about five times a second, which keeps reading light.
    if (S.scene === 'libro' && book?.visible && !S.menu && !S.settings && ++bookFrames % 12) {
        syncBook();
        return;
    }
    // The same while the library of the modules is open (1.91.0).
    if (S.scene === 'moduli' && library?.visible && !S.menu && !S.settings && ++bookFrames % 12) {
        syncLibrary();
        return;
    }
    // The same while the frontier is open (3.2.0).
    if (
        S.scene === 'frontiera' &&
        frontiera?.aperta &&
        !frontiera.mappa3D &&
        !S.menu &&
        !S.settings &&
        ++bookFrames % 12
    ) {
        syncFrontiera();
        return;
    }
    // The same while a teaching module or the list of the modules covers the surface (1.82.0).
    if (moduleShelf?.open && !S.menu && !S.settings && ++bookFrames % 12) return;
    moduleShelf?.setVisible(!S.menu && !S.settings);
    R.sceneQuality = S.graphics;
    R.hoverStarIndex = S.hoveredTarget?.type === 'system' ? W.systems[S.hoveredTarget.index]?.starIndex : -1;
    R.begin();
    atlas?.tick(performance.now());
    worldTick();
    const page = S.scene === 'libro' || S.scene === 'moduli' || S.scene === 'frontiera';
    // The cluster and the maps of the frontier draw themselves; until their code arrives the galaxy stays in view.
    const cluster = S.scene === 'frontiera' && drawFrontiera(),
        waiting = S.scene === 'frontiera' && !frontiera;
    if (!cluster)
        W.draw(
            waiting ? 'galaxy' : page ? 'orbit' : S.scene,
            waiting ? { ...S, scene: 'galaxy' } : page ? { ...S, scene: 'orbit' } : S,
            data
        );
    atlas?.draw3D(S, hoverPointer, pointer, U?.focus);
    if (S.scene === 'pilot') pilotEducation.draw3D({ ...S, scene: 'mission' });
    else education.draw3D(S);
    fogli?.inizio();
    drawMathObjects();
    scrim();
    cinema();
    common();
    syncBook();
    syncLibrary();
    if (!cluster) syncFrontiera();
    const screens = {
        libro: () => {},
        moduli: () => {},
        frontiera: frontieraUI,
        ship: shipUI,
        gaia: gaiaUI,
        outpost: outpostUI,
        region: regionUI,
        craft: craftUI,
        galaxy: galaxyUI,
        system: systemUI,
        orbit: orbitUI,
        surface: surfaceUI,
        research: researchUI,
        catalogue: catalogueUI,
        briefing: briefingUI,
        theory: theoryUI,
        pdf: pdfUI,
        lab: labUI,
        quiz: quizUI,
        terminale: terminaleUI,
        journal: journalUI,
        sources: sourcesUI,
        mission: () => education.drawUI(U, S),
        pilot: () => pilotEducation.drawUI(U, S),
        paths: pathsUI
    };
    (screens[S.scene] || galaxyUI)();
    sidewaysHint();
    keyGuideUI();
    drawHover();
    overlay();
    atlas?.drawOverlay(U);
    fogli?.fine(!!(S.menu || S.settings || S.tour || S.keyGuide || atlas?.sheet || S.editing === 'page'));
    R.drawUI();
    frameCount++;
    syncSemantic();
}
/** Cost of the last frames on this machine (src/ui/diagnostics.js), for the panel and GAIA.diagnostics(). */
function performanceReport() {
    const gl = R.gl,
        ext = gl.getExtension('WEBGL_debug_renderer_info'),
        fs = R.frameStats;
    return {
        version: VERSION,
        frame: meter.summary(),
        meshDrawCalls: fs.draws || 0,
        meshTriangles: fs.triangles || 0,
        stars: fs.stars || 0,
        craft: S.scene === 'system' || S.scene === 'orbit' ? W.craftStats || null : null,
        craftFactory: W.factory?.stats || null,
        quality: S.graphics,
        canvas: [R.canvas.width, R.canvas.height],
        sceneSize: [R.sceneWidth || 0, R.sceneHeight || 0],
        pixelRatio: R.dpr || 1,
        gpu: ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER)
    };
}
/** The library of the modules (1.91.0) is HTML over the canvas too: shown in the 'moduli' scene while no module is
 * open, hidden while a canvas menu is open. */
function syncLibrary() {
    if (!library) return;
    if (S.scene !== 'moduli' || moduleShelf?.open) {
        library.hide();
        return;
    }
    library.show();
    library.setVisible(!S.menu && !S.settings);
}
/** The frontier (3.2.0, src/frontiera/): the laboratories and the lessons of the new galaxies, HTML over the canvas in
 * the 'frontiera' scene. Its code and its register come the first time it is opened, so the start weighs as before.
 * The cluster and the maps of the galaxies (3.4.0, src/frontiera/scena.js) are drawn on the canvas, with a bar and a
 * panel of the page at their sides. */
let frontiera = null,
    frontieraAttesa = null,
    ammassoPronto = null,
    scenaFrontiera = null;
const registroFrontiera = () =>
    (ammassoPronto ||= json('content/frontiera/index.json')
        .then(r => creaAmmasso(r, data.modules))
        .catch(e => {
            ammassoPronto = null;
            throw e;
        }));
function apriFrontiera(dove = {}) {
    S.daGalassia = S.scene === 'galaxy';
    S.versoGaia = false;
    S.frontiera = dove;
    if (S.scene === 'frontiera') updateHash('push');
    else route('frontiera');
}
/** The frontier from its doors in the site: the last galaxy visited opens again, the cluster the first time. */
function entraFrontiera() {
    const g = store.data.preferences.galassia;
    apriFrontiera(g ? { galassia: g } : {});
}
/** From a choice of the cluster: a galaxy of the frontier, or the first galaxy, where the camera flies before its map opens. */
function vaiGalassia(id) {
    if (id !== 'gaia') {
        apriFrontiera({ galassia: id });
        return;
    }
    const apri = () => {
        if (S.scene === 'frontiera') {
            if (!motionReduced()) crossfade();
            S.back = [];
            route('galaxy');
        }
    };
    if (motionReduced() || !scenaFrontiera) apri();
    else {
        S.versoGaia = true;
        scenaFrontiera.alArrivo = () => {
            S.versoGaia = false;
            apri();
        };
    }
}
function leaveFrontiera() {
    if (!goBack()) route('galaxy');
}
async function caricaFrontiera() {
    const [{ Frontiera, contoStazioni }, { Scena }, ammasso] = await Promise.all([
        import('./frontiera/pagina.js'),
        import('./frontiera/scena.js'),
        registroFrontiera()
    ]);
    scenaFrontiera = new Scena(R, ammasso);
    scenaFrontiera.conto = contoStazioni;
    frontiera = new Frontiera({
        ammasso,
        scena: true,
        fetchText: async path => {
            const r = await fetch(asset(path));
            if (!r.ok) throw Error('Lezione mancante: ' + path);
            return r.text();
        },
        vai: apriFrontiera,
        esci: leaveFrontiera,
        unita: (unit, anchor) => openChapter(unit, anchor),
        top: () => (R.w < 850 ? 98 : 82),
        livello: () => store.data.preferences.lettura,
        onLivello: l => {
            store.data.preferences.lettura = l;
            store.save();
        },
        onRead: (l, id) => {
            const key = 'frontiera:' + l + '#' + id;
            if (!store.data.read.includes(key)) {
                store.data.read.push(key);
                store.save();
            }
        },
        isRead: (l, id) => store.data.read.includes('frontiera:' + l + '#' + id),
        onSolved: (l, id, value) => {
            if (setSolved(store.data, l, id, value)) store.save();
        },
        isSolved: (l, id) => store.data.solved.includes(solvedKey(l, id))
    });
}
function syncFrontiera() {
    if (S.scene !== 'frontiera') {
        S.versoGaia = false;
        frontiera?.nascondi();
        return;
    }
    if (!frontiera) {
        frontieraAttesa ||= caricaFrontiera()
            .catch(e => {
                console.warn('GAIA frontiera:', e.message);
                say('La frontiera non si è caricata. Riprova.');
                leaveFrontiera();
            })
            .finally(() => {
                frontieraAttesa = null;
            });
        return;
    }
    frontiera.mostra(S.frontiera || {});
    frontiera.velo(!!(S.menu || S.settings));
    const g = frontiera.qui?.galassia;
    if (g && store.data.preferences.galassia !== g) {
        store.data.preferences.galassia = g;
        store.save();
    }
}
/** Whether the 'frontiera' scene shows the cluster or the map of a galaxy, the page over it being closed. */
const mappaFrontiera = () => S.scene === 'frontiera' && !!frontiera?.mappa3D && !!scenaFrontiera?.posa;
/** One frame of the cluster (3.4.0): the page first, which decides what is free, then the camera, the stars. */
function drawFrontiera() {
    syncFrontiera();
    if (!frontiera?.mappa3D) return false;
    scenaFrontiera.aggiorna(S.versoGaia ? { galassia: 'gaia' } : frontiera.qui, frontiera.libero(R.w, R.h), {
        tutto: frontiera.intero(R.w, R.h),
        ms: S.lastFrameMs || 16,
        quieto: motionReduced(),
        qualita: S.graphics,
        scala: Math.min(1.25, atlas?.prefs.textScale || 1),
        da: S.daGalassia ? 'gaia' : null
    });
    S.daGalassia = false;
    if (S.versoGaia && !scenaFrontiera.volo) {
        S.versoGaia = false;
        scenaFrontiera.alArrivo?.();
        if (S.scene !== 'frontiera') return false;
    }
    if (hoverPointer && !pointer) scenaFrontiera.puntata = scenaFrontiera.sotto(hoverPointer.x, hoverPointer.y);
    else if (!hoverPointer) scenaFrontiera.puntata = null;
    scenaFrontiera.disegna();
    return true;
}
function frontieraUI() {
    if (!frontiera) U.text('Rotta verso la frontiera…', R.w / 2, R.h - 84, 'body', C.pale, { align: 'center' });
    if (!mappaFrontiera()) return;
    scenaFrontiera.scritte(U, {
        vai: vaiGalassia,
        letta: l => frontiera.letta(l),
        scala: atlas?.prefs.textScale || 1,
        stato: scenaFrontiera.conto
    });
}
/** Closing the library goes back to the view it was opened from. */
function leaveLibrary() {
    if (goBack()) return;
    const back = S.libraryFrom && !['moduli', 'libro'].includes(S.libraryFrom) ? S.libraryFrom : 'galaxy';
    route(back);
}
/** The book page is HTML over the canvas: shown in the 'libro' scene, hidden while a canvas menu is open. */
function syncBook() {
    if (!book) return;
    if (S.scene !== 'libro') {
        book.hide();
        return;
    }
    book.show(selected().id, S.bookSection || null);
    book.root.style.visibility = S.menu || S.settings ? 'hidden' : '';
}
function syncSemantic() {
    const accessibleButtons = atlas?.sheet ? [...U.buttons] : [...U.buttons, ...sceneActions()];
    const signature =
        S.scene +
        '|' +
        (atlas?.sheet || '') +
        '|' +
        accessibleButtons.map(b => b.id + ':' + b.label + ':' + Boolean(b.disabled)).join('|');
    if (signature !== semanticSignature) {
        const focused = document.activeElement?.dataset?.id;
        semantic.replaceChildren();
        const heading = document.createElement('h1');
        heading.textContent = 'GAIA — ' + (nav.find(n => n[0] === S.scene)?.[1] || S.scene);
        semantic.append(heading);
        const content = document.createElement('article');
        content.id = 'semantic-text';
        semantic.append(content);
        for (const b of accessibleButtons) {
            let el = document.createElement(b.slider ? 'input' : 'button');
            el.dataset.id = b.id;
            if (b.slider) {
                el.type = 'range';
                el.min = b.min;
                el.max = b.max;
                el.step = b.step;
                el.value = b.value;
                el.setAttribute('aria-label', b.label);
                el.oninput = () => U.buttons.find(x => x.id === b.id)?.action(Number(el.value));
            } else {
                el.textContent = b.label;
                el.disabled = Boolean(b.disabled);
                if (b.key)
                    el.setAttribute(
                        'aria-keyshortcuts',
                        b.key
                            .split(' ')
                            .map(
                                k => ({ '⇧': 'Shift', '↵': 'Enter', Spazio: 'Space', Esc: 'Escape', '−': '-' })[k] || k
                            )
                            .join(' ')
                    );
                el.onclick = () => [...U.buttons, ...sceneActions()].find(x => x.id === b.id)?.action?.();
            }
            el.onfocus = () => {
                U.focus = b.id;
                const match = /^scene-system-(\d+)$/.exec(b.id);
                if (S.scene === 'galaxy' && match) atlas?.focusKey(Number(match[1]));
            };
            el.onblur = () => {
                if (U.focus === b.id) U.focus = null;
            };
            semantic.append(el);
        }
        semanticSignature = signature;
        textSignature = '';
        const restore = semantic.querySelector(`[data-id="${focused}"]`);
        if (restore) restore.focus();
    }
    for (const b of U.buttons.filter(b => b.slider)) {
        const e = semantic.querySelector(`[data-id="${b.id}"]`);
        if (e && document.activeElement !== e) e.value = b.value;
    }
    const key = S.tour
        ? 'tour-' + (S.tour.profile || '') + '-' + S.tour.step
        : S.scene === 'system' && S.follow && W.followed
          ? 'follow-' + followKey(S.follow) + '-' + Math.floor(S.time / 5)
          : physicsOpen()
            ? 'physics-' + S.selected + '-' + store.data.updatedAt
            : expeditionsOpen()
              ? 'expeditions-' + S.selected + '-' + store.data.updatedAt
              : S.scene === 'ship'
                ? 'ship-' + store.data.updatedAt + '-' + (S.shipPage || 0)
                : S.scene === 'gaia'
                  ? 'gaia-' + store.data.updatedAt + '-' + S.gaiaTab + '-' + (S.gaiaPage || 0) + '-' + S.gaiaWorld
                  : S.scene === 'region'
                    ? 'region-' + S.system + '-' + store.data.updatedAt
                    : S.scene === 'craft'
                      ? 'craft-' +
                        craftEntry().id +
                        '-' +
                        (W.viewerInfo?.full ?? 0) +
                        '-' +
                        (S.craftDrill
                            ? S.craftDrill.id +
                              S.craftDrill.seed +
                              '-' +
                              S.craftDrill.i +
                              '-' +
                              S.craftDrill.chosen.join('.')
                            : '')
                      : S.scene === 'outpost'
                        ? 'outpost-' + S.system + '-' + store.data.updatedAt
                        : S.scene === 'galaxy' || atlas?.sheet
                          ? atlas?.semanticKey()
                          : S.scene === 'paths'
                            ? 'paths-' +
                              (S.pathsKind || 'unita') +
                              '-' +
                              education.pathIndex +
                              '-' +
                              education.pathPage +
                              '-' +
                              (S.pathsPage || 0) +
                              '-' +
                              (library?.paths ? 1 : 0) +
                              '-' +
                              store.data.updatedAt
                            : ['mission', 'pilot'].includes(S.scene)
                              ? activeEducation().semanticKey()
                              : S.scene === 'theory'
                                ? lessons[S.reader]?.sections[S.section]?.id
                                : S.scene === 'quiz'
                                  ? quizList()[S.quizIndex]?.id + (S.quizSolution ? '-solution' : '-question')
                                  : S.scene === 'pdf'
                                    ? 'pdf-' + S.pdfPage
                                    : S.scene;
    if (key !== textSignature) {
        const el = document.querySelector('#semantic-text');
        if (el)
            el.textContent = S.tour
                ? tourText()
                : S.scene === 'system' && S.follow && W.followed
                  ? followText()
                  : physicsOpen()
                    ? 'Dati fisici del pianeta ' +
                      selected().title +
                      '. ' +
                      physicsText(planetPhysics()[S.selected], speciesCount(S.selected), cardReveal())
                    : expeditionsOpen()
                      ? expeditionsText(selected())
                      : S.scene === 'ship'
                        ? shipText()
                        : S.scene === 'gaia'
                          ? gaiaText()
                          : S.scene === 'craft'
                            ? craftPageText()
                            : S.scene === 'outpost'
                              ? outpostText()
                              : S.scene === 'region'
                                ? regionText()
                                : S.scene === 'galaxy' || atlas?.sheet
                                  ? atlas?.semanticText()
                                  : S.scene === 'paths'
                                    ? S.pathsKind === 'tematici' && library
                                        ? thematicText()
                                        : education.semanticPathsText()
                                    : ['mission', 'pilot'].includes(S.scene)
                                      ? activeEducation().semanticText()
                                      : S.scene === 'pdf'
                                        ? pdfIndexes[docKey(S.pdfDoc)]?.[S.pdfPage - 1]?.text
                                        : S.scene === 'sources'
                                          ? sourcesText()
                                          : readerIndex[key]?.text || selected().description;
        textSignature = key;
    }
}
function pointerXY(e) {
    const r = canvas.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
}
function events() {
    // Sounds chosen in an earlier visit start with the first gesture, as the browsers require (1.95.0).
    // The remembered sounds start with a gesture of the reader. On iPhone and iPad a touch counts only at its end
    // (1.104.3), so pointerup, touchend, click and keys try again while the context is not running.
    const unlockSound = () => {
        if (store.data.preferences.sound === true && (!sounds.on || sounds.ctx?.state !== 'running')) sounds.enable();
    };
    for (const type of ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown'])
        window.addEventListener(type, unlockSound, { capture: true, passive: true });
    canvas.addEventListener('pointerdown', e => {
        const [x, y] = pointerXY(e),
            b = U.hit(x, y);
        if (e.pointerType === 'touch') S.touch = true;
        // The joystick of the explorer (1.68.0) has its own finger, so another one can turn the view.
        const z = stickZone();
        if (z && !b && !stick && Math.hypot(x - z.x, y - z.y) < z.r * 1.35) {
            stick = { id: e.pointerId, v: [0, 0], push: 0, view: S.avatar.cam + (S.chaseOrbit || 0) };
            moveStick(x, y);
            canvas.setPointerCapture(e.pointerId);
            return;
        }
        // A second finger on a view with a zoom starts the pinch (1.80.0): spreading brings the camera closer,
        // closing takes it away and, at the farthest distance, climbs one level.
        if (
            pointer &&
            pointer.id !== e.pointerId &&
            pointer.pointerType === 'touch' &&
            e.pointerType === 'touch' &&
            !pinch &&
            !pointer.blocked &&
            (!b || mappaFrontiera()) &&
            pinchable() &&
            !S.menu &&
            !S.settings
        ) {
            pinch = {
                a: pointer.id,
                b: e.pointerId,
                at: { [pointer.id]: [pointer.x, pointer.y], [e.pointerId]: [x, y] }
            };
            pinch.d = Math.hypot(pointer.x - x, pointer.y - y);
            pointer.moved = true;
            try {
                canvas.setPointerCapture(e.pointerId);
            } catch {
                /* a pointer the browser no longer tracks */
            }
            return;
        }
        if (pointer && pointer.id !== e.pointerId && pointer.pointerType === 'touch') return;
        // SALTA jumps as soon as it is pressed and, held, fires the jetpack (1.76.0); it has its own finger too.
        if (b?.id === 'explore-jump' && !b.disabled) {
            S.jumpAsk = true;
            S.jumpHeld = e.pointerId;
            canvas.setPointerCapture(e.pointerId);
            return;
        }
        // The afterburner and the brake of the flight (1.96.0) work while held, each with its own finger.
        if (b?.id === 'fly-boost') {
            S.boostHeld = e.pointerId;
            canvas.setPointerCapture(e.pointerId);
            return;
        }
        if (b?.id === 'fly-brake') {
            S.brakeHeld = e.pointerId;
            canvas.setPointerCapture(e.pointerId);
            return;
        }
        pointer = {
            id: e.pointerId,
            x,
            y,
            startX: x,
            startY: y,
            moved: false,
            pointerType: e.pointerType || 'mouse',
            blocked:
                (!!b && !mappaFrontiera()) ||
                !!S.zoneMap ||
                !!S.chart ||
                (['galaxy', 'system'].includes(S.scene) && sceneBlocked(x, y))
        };
        // 2.5.0: sul registro della console il trascinamento scorre le righe; sulla barra di scorrimento la segue.
        if (S.scene === 'terminale' && b && (b.id === 'term-focus' || b.id.startsWith('term-scelta-'))) {
            pointer.registro = true;
            pointer.scrollInizio = S.termScroll;
        }
        if (S.scene === 'terminale' && b?.id === 'term-barra') {
            pointer.barra = true;
            scrollDaBarra(y);
        }
        hover.clear();
        S.hoveredTarget = null;
        activeSlider = b?.slider ? b : null;
        if (activeSlider) U.activate(activeSlider, x);
        canvas.setPointerCapture(e.pointerId);
    });
    canvas.addEventListener('pointermove', e => {
        const [x, y] = pointerXY(e);
        if (stick && e.pointerId === stick.id) {
            moveStick(x, y);
            return;
        }
        if (pinch && (e.pointerId === pinch.a || e.pointerId === pinch.b)) {
            pinch.at[e.pointerId] = [x, y];
            const [p, q] = [pinch.at[pinch.a], pinch.at[pinch.b]],
                d = Math.hypot(p[0] - q[0], p[1] - q[1]);
            if (d > 0) {
                changeZoom(pinchFactor(pinch.d, d));
                pinch.d = d;
            }
            return;
        }
        if (pointer && e.pointerId !== pointer.id) return;
        hoverPointer = { x, y };
        if (e.pointerType !== 'touch') touchTarget = null;
        U.hover = U.hit(x, y)?.id || null;
        canvas.style.cursor =
            U.hover || (mappaFrontiera() && scenaFrontiera.puntata)
                ? 'pointer'
                : S.scene === 'galaxy' || mappaFrontiera()
                  ? 'grab'
                  : 'default';
        if (!pointer) return;
        const dx = x - pointer.x,
            dy = y - pointer.y;
        pointer.moved = pointer.moved || Math.hypot(x - pointer.startX, y - pointer.startY) > 6;
        if (activeSlider) {
            const current = U.buttons.find(b => b.id === activeSlider.id) || activeSlider;
            U.activate(current, x);
        }
        // In flight (1.96.0) dragging on the view steers the ship: the farther from where the drag began, the sharper.
        else if (pointer.barra) scrollDaBarra(y);
        else if (pointer.moved && pointer.registro && S.termGrid)
            S.termScroll = clamp(
                pointer.scrollInizio + Math.round((y - pointer.startY) / (S.termGrid.riga || 21)),
                0,
                S.termGrid.maxScroll
            );
        else if (
            pointer.moved &&
            !pointer.blocked &&
            ((S.flight && S.scene === 'surface') || (S.cruise && S.scene === 'system'))
        )
            S.steer = [
                clamp((x - pointer.startX) / (R.w * 0.2), -1, 1),
                clamp((y - pointer.startY) / (R.h * 0.2), -1, 1)
            ];
        else if (pointer.moved && !pointer.blocked) {
            atlas?.cancelFlight();
            if (mappaFrontiera()) scenaFrontiera.gira(dx, dy);
            else if (
                ['galaxy', 'system', 'orbit', 'surface', 'research', 'craft'].includes(S.scene) ||
                (['mission', 'pilot'].includes(S.scene) &&
                    activeEducation().scene.contains(pointer.startX, pointer.startY) &&
                    !S.menu &&
                    !S.settings)
            ) {
                S.yaw += dx * 0.006;
                S.pitch = clamp(S.pitch + dy * 0.003, 0.1, 1.2);
            } else S.scroll = clamp(S.scroll - dy, 0, S.maxScroll);
        }
        pointer.x = x;
        pointer.y = y;
    });
    canvas.addEventListener('pointerup', e => {
        const [x, y] = pointerXY(e);
        if (S.jumpHeld === e.pointerId) {
            S.jumpHeld = null;
            return;
        }
        if (S.boostHeld === e.pointerId) {
            S.boostHeld = null;
            return;
        }
        if (S.brakeHeld === e.pointerId) {
            S.brakeHeld = null;
            return;
        }
        if (stick && e.pointerId === stick.id) {
            stick = null;
            return;
        }
        // Lifting either finger ends the pinch; the other finger no longer taps.
        if (pinch && (e.pointerId === pinch.a || e.pointerId === pinch.b)) {
            pinch = null;
            if (pointer) pointer.moved = true;
            if (pointer?.id === e.pointerId) pointer = null;
            return;
        }
        if (pointer && e.pointerId !== pointer.id) return;
        if (pointer && !pointer.moved && !activeSlider) {
            const b = U.hit(x, y);
            // While the map of the zone is open (1.75.0) only its buttons answer, and a tap on it chooses a point.
            if (b && (!S.zoneMap || b.id.startsWith('zone-')) && (!S.chart || b.id.startsWith('chart-')))
                U.activate(b, x);
            else if (S.zoneMap) zoneTap(x, y);
            // While the chart of the planet is open (1.97.0) a tap on it chooses a region.
            else if (S.chart) chartTap(x, y);
            // With the cruiser (1.100.0) a tap on a mark of the view makes it the target.
            else if (S.cruise && S.scene === 'system') cruiseTap(x, y);
            else if (!b && atlas?.tocco(x, y)) {
                /* dall'ingresso alla mappa (2.8.0) */
            } else if (mappaFrontiera()) {
                const p = scenaFrontiera.sotto(x, y);
                if (p?.stazione) apriFrontiera({ galassia: frontiera.qui.galassia, stazione: p.stazione });
            } else if (!pointer.blocked) {
                const hit = W.pick(x, y, S);
                if (hit?.type === 'system' || hit?.type === 'planet') {
                    const touch = pointer.pointerType === 'touch',
                        same = touchTarget?.type === hit.type && touchTarget?.index === hit.index;
                    if (touch && !same) {
                        touchTarget = hit;
                        S.hoveredTarget = hit;
                        if (hit.type === 'system') {
                            const units = indicesForSystem(hit.index);
                            selectIndex(units.includes(S.selected) ? S.selected : units[0]);
                        } else selectIndex(hit.index);
                        updateHash();
                    } else if (hit.type === 'system') enterSystem(hit.index);
                    else enterPlanet(hit.index);
                } else if (hit?.type === 'ambient') startFollow({ kind: 'planet', slot: hit.body.slot });
                else if (hit?.type === 'star') startFollow({ kind: 'star' });
                else if ((hit?.type === 'comet' || hit?.type === 'belt') && hit.follow) startFollow(hit.follow);
                else if (hit?.type === 'craft') {
                    if (hit.follow) startFollow(hit.follow);
                    else {
                        touchTarget = hit;
                        say([hit.entry.name, ...(hit.lines || [])].join(' · '));
                    }
                } else if (hit?.type === 'node') S.node = hit.index;
                else if (hit?.type === 'station') S.station = hit.index;
                else if (['place', 'settlement', 'site', 'rare', 'find', 'ship'].includes(hit?.type))
                    selectTarget({ type: hit.type, index: hit.index });
                else if (hit?.type === 'module') {
                    const g = (S.moduleSignals || [])[hit.index];
                    if (g && g.type !== 'base') selectTarget({ type: g.type, index: g.index });
                } else if (hit?.type === 'ground') {
                    const near = W.nearest(hit.point);
                    if (near) selectTarget(near);
                    else {
                        S.exploreGoal = [hit.point[0], hit.point[2]];
                        S.exploreStop = undefined;
                    }
                }
            }
        }
        pointer = null;
        activeSlider = null;
        S.steer = null;
    });
    canvas.addEventListener('pointercancel', e => {
        S.steer = null;
        if (S.boostHeld === e.pointerId) S.boostHeld = null;
        if (S.brakeHeld === e.pointerId) S.brakeHeld = null;
        if (pinch && (e.pointerId === pinch.a || e.pointerId === pinch.b)) pinch = null;
        if (S.jumpHeld === e.pointerId) {
            S.jumpHeld = null;
            return;
        }
        if (stick && e.pointerId === stick.id) {
            stick = null;
            return;
        }
        pointer = null;
        activeSlider = null;
        hover.clear();
        S.hoveredTarget = null;
    });
    window.addEventListener('keyup', e => {
        held.delete(e.key.toLowerCase());
        if (e.key === 'Shift') held.delete('shift');
    });
    window.addEventListener('blur', () => {
        held.clear();
        stick = null;
        S.jumpHeld = null;
        S.boostHeld = null;
        S.brakeHeld = null;
        S.steer = null;
    });
    canvas.addEventListener('pointerleave', () => {
        hoverPointer = null;
        hover.clear();
        S.hoveredTarget = null;
        U.hover = null;
    });
    canvas.addEventListener(
        'wheel',
        e => {
            e.preventDefault();
            // The surface has no zoom: there zooming out only pulls towards the orbit (1.80.0).
            if (
                ['galaxy', 'system', 'orbit'].includes(S.scene) ||
                mappaFrontiera() ||
                (S.scene === 'surface' && !S.explore && e.deltaY > 0)
            ) {
                if (!S.menu && !S.settings) changeZoom(Math.exp(e.deltaY * 0.001));
            } else if (['theory', 'pdf', 'quiz', 'sources', 'journal'].includes(S.scene))
                S.scroll = clamp(S.scroll + e.deltaY * 0.7, 0, S.maxScroll);
            // 2.5.0: la rotella scorre il registro della console, una riga ogni tacca e più righe con un trackpad veloce.
            else if (S.scene === 'terminale' && S.termGrid && !S.termScelta?.aperta) {
                const riga = S.termGrid.riga || 21,
                    passi = e.deltaMode === 1 ? e.deltaY : e.deltaY / riga;
                S.termRuota = (S.termRuota || 0) - passi;
                const intere = Math.trunc(S.termRuota);
                if (intere) {
                    S.termRuota -= intere;
                    S.termScroll = clamp(S.termScroll + intere, 0, S.termGrid.maxScroll);
                }
            }
        },
        { passive: false }
    );
    // Safari on the Mac (1.104.3): the pinch of the trackpad arrives as gesture events, without the ctrl+wheel
    // of the other browsers. On iPhone and iPad the two fingers already zoom through the pointers, so the gesture
    // zooms only when no pinch of pointers is under way.
    let gestureScale = 1;
    canvas.addEventListener('gesturestart', e => {
        e.preventDefault();
        gestureScale = e.scale || 1;
    });
    canvas.addEventListener('gesturechange', e => {
        e.preventDefault();
        const sc = e.scale || 1,
            k = sc / gestureScale;
        gestureScale = sc;
        if (
            !pinch &&
            k > 0 &&
            (['galaxy', 'system', 'orbit'].includes(S.scene) || mappaFrontiera()) &&
            !S.menu &&
            !S.settings
        )
            changeZoom(1 / k);
    });
    canvas.addEventListener('gestureend', e => e.preventDefault());
    window.addEventListener('keydown', e => {
        // The first visit (1.93.0): Esc closes it, the arrows and Enter move between its steps.
        if (S.tour) {
            if (e.key === 'Escape') {
                e.preventDefault();
                endTour();
            } else if (S.tour.profile && ['ArrowRight', 'Enter'].includes(e.key)) {
                e.preventDefault();
                tourStep(1);
            } else if (S.tour.profile && e.key === 'ArrowLeft') {
                e.preventDefault();
                tourStep(-1);
            }
            return;
        }
        // The search of the whole site (1.92.0) keeps the keys while it is open; / and Ctrl+K open it from anywhere.
        if (siteSearch?.visible && !S.menu && !S.settings) {
            if (e.key === 'Escape') {
                e.preventDefault();
                closeSearch();
            }
            return;
        }
        const typing = ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target?.tagName) || e.target?.isContentEditable;
        if (
            siteSearch &&
            (((e.ctrlKey || e.metaKey) && !e.altKey && e.key.toLowerCase() === 'k') ||
                (e.key === '/' && !typing && !e.ctrlKey && !e.metaKey && !e.altKey))
        ) {
            e.preventDefault();
            openSearch();
            return;
        }
        // In the book the browser scrolls and selects text; only Escape goes back to the planet.
        if (S.scene === 'libro' && !S.menu && !S.settings) {
            if (e.key === 'Escape') backToParent();
            return;
        }
        // Over the modules of a planet (1.82.0) the explorer stays still; Escape goes back one step.
        if (moduleShelf?.open && !S.menu && !S.settings) {
            if (e.key === 'Escape') {
                e.preventDefault();
                moduleShelf.back();
            }
            return;
        }
        // In the library of the modules (1.91.0) the keys belong to the page; Escape closes it.
        if (S.scene === 'moduli' && !S.menu && !S.settings) {
            if (e.key === 'Escape') leaveLibrary();
            return;
        }
        if (S.scene === 'frontiera' && !S.menu && !S.settings && !mappaFrontiera()) {
            if (e.key === 'Escape') {
                if (frontiera?.aperta) frontiera.sali();
                else leaveFrontiera();
            }
            return;
        }
        // The cluster and the maps of the frontier (3.4.0): the arrows turn the view, Esc climbs one level. In the
        // panel the arrows scroll the text.
        if (mappaFrontiera() && !S.menu && !S.settings && !e.ctrlKey && !e.metaKey && !e.altKey && e.key !== 'Tab') {
            const F = scenaFrontiera,
                nelPannello = !!e.target?.closest?.('.fr-pannello');
            if (['h', 'H', '?'].includes(e.key)) {
                e.preventDefault();
                toggleKeyGuide();
                return;
            }
            if (['Escape', 'Backspace'].includes(e.key)) {
                e.preventDefault();
                if (S.keyGuide) toggleKeyGuide();
                else frontiera.sali();
                return;
            }
            if (['+', '=', '-'].includes(e.key)) {
                e.preventDefault();
                changeZoom(e.key === '-' ? 1 / 0.86 : 0.86);
                return;
            }
            const giro = { ArrowLeft: [-14, 0], ArrowRight: [14, 0], ArrowUp: [0, 24], ArrowDown: [0, -24] }[e.key];
            if (giro && !nelPannello) {
                e.preventDefault();
                F.gira(...giro);
                return;
            }
            if (e.key === 'Home' && !nelPannello) {
                e.preventDefault();
                F.riporta();
            }
            return;
        }
        if (atlas?.key(e)) return;
        // The console of the simulations (2.1.0): Enter runs the line, the arrows scroll the register, Esc leaves.
        if (S.editing === 'terminale' && e.target === editor && !e.ctrlKey && !e.metaKey && !e.altKey) {
            if (e.key === 'Enter') {
                e.preventDefault();
                const line = S.termInput;
                S.termInput = '';
                editor.value = '';
                if (line.trim()) termCommand(line);
                return;
            }
            if (e.key === 'Escape') {
                e.preventDefault();
                finishEdit(false);
                backToParent();
                return;
            }
            if (
                fogli?.aperto('quesito') &&
                (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown'].includes(e.key) ||
                    (['Home', 'End'].includes(e.key) && !S.termInput))
            ) {
                e.preventDefault();
                fogli.scorri(
                    'quesito',
                    { ArrowUp: -1, ArrowDown: 1, PageUp: 'su', PageDown: 'giu', Home: 'inizio', End: 'fine' }[e.key]
                );
                return;
            }
            if (['ArrowUp', 'PageUp'].includes(e.key)) {
                e.preventDefault();
                S.termScroll = Math.min(
                    S.termGrid?.maxScroll || 0,
                    S.termScroll + (e.key === 'PageUp' ? Math.max(8, (S.termGrid?.height || 9) - 2) : 1)
                );
                return;
            }
            if (['ArrowDown', 'PageDown'].includes(e.key)) {
                e.preventDefault();
                S.termScroll = Math.max(
                    0,
                    S.termScroll - (e.key === 'PageDown' ? Math.max(8, (S.termGrid?.height || 9) - 2) : 1)
                );
                return;
            }
            // 2.5.0: Inizio e Fine portano ai due capi del registro, quando la riga del comando è vuota.
            if (['Home', 'End'].includes(e.key) && !S.termInput) {
                e.preventDefault();
                S.termScroll = e.key === 'Home' ? S.termGrid?.maxScroll || 0 : 0;
                return;
            }
            return;
        }
        if (e.target === editor) {
            if (e.key === 'Escape' || (S.editing === 'page' && e.key === 'Enter')) {
                e.preventDefault();
                finishEdit();
            }
            return;
        }
        if (e.key === 'Tab') return;
        if (e.target?.tagName === 'INPUT') return;
        if (e.target?.tagName === 'BUTTON' && ['Enter', ' '].includes(e.key)) return;
        // The guide of the keys (1.104.0): H or ? opens and closes it, Esc closes it before going back.
        if (
            !S.menu &&
            !S.settings &&
            !S.editing &&
            !e.ctrlKey &&
            !e.metaKey &&
            !e.altKey &&
            !e.repeat &&
            ['h', 'H', '?'].includes(e.key)
        ) {
            e.preventDefault();
            toggleKeyGuide();
            return;
        }
        if (e.key === 'Escape' && S.keyGuide && !S.menu && !S.settings) {
            e.preventDefault();
            S.keyGuide = false;
            return;
        }
        // The cruiser keeps Esc and Backspace (1.104.0): undock when moored, wait while the shuttle flies, else leave the
        // command for the view of the system; before, the climb of one level took them to the galaxy.
        if (
            (e.key === 'Escape' || e.key === 'Backspace') &&
            S.scene === 'system' &&
            S.cruise &&
            !S.menu &&
            !S.settings &&
            !S.editing
        ) {
            e.preventDefault();
            if (!S.cruise.shuttle) {
                if (moored()) leaveDock();
                else stopCruise();
            }
            return;
        }
        // Backspace climbs one level, like Esc and the button ← (1.80.0).
        if (e.key === 'Backspace' && !S.menu && !S.settings && !S.editing && (parentOf(S) || pageBack())) {
            e.preventDefault();
            if (S.zoneMap) S.zoneMap = null;
            else if (S.chart) S.chart = null;
            else backToParent();
            return;
        }
        if (e.key === 'Escape') {
            if (S.zoneMap) {
                S.zoneMap = null;
                return;
            }
            if (S.chart) {
                S.chart = null;
                return;
            }
            if (S.hangar) {
                S.hangar = null;
                return;
            }
            if (S.scene === 'system' && S.follow && !S.menu && !S.settings && !S.editing) {
                stopFollow();
                return;
            }
            if (!S.menu && !S.settings && !S.editing) backToParent();
            S.menu = false;
            S.settings = false;
            S.quizSolution = false;
            return;
        }
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
            e.preventDefault();
            route('catalogue');
            startEdit('search');
            return;
        }
        // Exploration (1.68.0): W A S D or the arrows move the explorer while held, Shift runs, the space bar
        // jumps, R boards or leaves the rover, F runs the scanner, B goes back to the base (1.70.0), Q sends the
        // impulse of the scanner (1.74.0), N goes back to the ship or takes off beside it, M opens the map of the
        // zone (1.75.0). On board the ship only M works.
        // The flight of the ship (1.96.0): A D and the arrows steer, W S the throttle, Shift the afterburner, the space
        // bar brakes, L lands, O leaves for the orbit, C moves the camera; F runs the scanner of the ship and M opens
        // the chart of the planet (1.97.0).
        if (S.scene === 'surface' && S.flight && !e.ctrlKey && !e.metaKey && !e.altKey) {
            const c = e.key.toLowerCase();
            if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'shift', ' '].includes(c)) {
                held.add(c);
                e.preventDefault();
                return;
            }
            if (c === 'l' && !e.repeat) {
                requestLanding();
                return;
            }
            if (c === 'o' && !e.repeat) {
                leaveFlight();
                return;
            }
            if (c === 'c' && !e.repeat) {
                S.chaseFar = !S.chaseFar;
                return;
            }
            // The scanner of the ship and the chart of the planet (1.97.0).
            if (c === 'f' && !e.repeat) {
                flightScan();
                return;
            }
            if (c === 'm' && !e.repeat) {
                toggleChart();
                return;
            }
            if (e.key !== 'Escape' && e.key !== 'Backspace') return;
        }
        // The cruiser (1.100.0): the same steering and throttle; C the cruise drive, T the next target, G the
        // autopilot, O the orbit of the planet near it, Esc or Backspace back to the view of the system.
        if (S.scene === 'system' && S.cruise && !e.ctrlKey && !e.metaKey && !e.altKey) {
            const c = e.key.toLowerCase();
            if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'shift', ' '].includes(c)) {
                held.add(c);
                e.preventDefault();
                return;
            }
            // While the shuttle flies (1.102.0) the keys wait; docked, the commands of flight wait for the undock.
            if (S.cruise.shuttle) {
                if (e.key === 'Escape' || e.key === 'Backspace') e.preventDefault();
                return;
            }
            // Docked (1.104.0), the keys of the table run the buttons of the dock: I info, K the next ship, N shuttle.
            if (S.cruise.dock && !e.repeat && pressButtonKey(e)) {
                e.preventDefault();
                return;
            }
            if (S.cruise.dock && ['c', 't', 'g', 'o'].includes(c)) return;
            if (c === 'c' && !e.repeat) {
                toggleCruiseDrive();
                return;
            }
            if (c === 't' && !e.repeat) {
                nextTarget();
                return;
            }
            if (c === 'g' && !e.repeat) {
                toggleAutopilot();
                return;
            }
            if (c === 'o' && !e.repeat) {
                cruiseToOrbit();
                return;
            }
            if (c === 'p' && !e.repeat) {
                attracca();
                return;
            }
            if (c === 'n' && !e.repeat) {
                launchShuttle();
                return;
            }
            if (e.key === 'Escape' || e.key === 'Backspace') {
                e.preventDefault();
                if (moored()) leaveDock();
                else stopCruise();
                return;
            }
            return;
        }
        if (S.scene === 'surface' && S.explore && S.avatar && !e.ctrlKey && !e.metaKey && !e.altKey) {
            const c = e.key.toLowerCase();
            if (c === 'm' && !e.repeat) {
                if (S.zoneMap) S.zoneMap = null;
                else openZoneMap();
                return;
            }
            if (S.avatar.aboard || S.zoneMap) return;
            if (c === 'n' && !e.repeat) {
                shipAction();
                return;
            }
            if (c === 'v' && !e.repeat) {
                pilotAction();
                return;
            }
            if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'shift'].includes(c)) {
                held.add(c);
                e.preventDefault();
                return;
            }
            if (c === ' ') {
                e.preventDefault();
                held.add(' ');
                if (!e.repeat) S.jumpAsk = true;
                return;
            }
            if (c === 'r' && !e.repeat) {
                roverToggle();
                return;
            }
            if (c === 'f' && !e.repeat) {
                scan();
                return;
            }
            if (c === 'b' && !e.repeat) {
                goBase();
                return;
            }
            if (c === 'q' && !e.repeat) {
                impulse();
                return;
            }
        }
        // The map of the zone opened from the station closes with M too (1.104.0).
        if (S.scene === 'surface' && S.zoneMap && !S.explore && e.key.toLowerCase() === 'm' && !e.repeat) {
            S.zoneMap = null;
            return;
        }
        // In the system, in orbit and at the station of the surface (1.104.0) a key of the table runs its button:
        // C the cruiser, Invio down a level, V pilot, N the hangar, E explore, M the map of the zone.
        if (
            ['sistema', 'orbita', 'superficie'].includes(keyPlace(S)) &&
            !S.menu &&
            !S.settings &&
            !S.editing &&
            !e.ctrlKey &&
            !e.metaKey &&
            !e.altKey &&
            !e.repeat &&
            pressButtonKey(e)
        ) {
            e.preventDefault();
            return;
        }
        if (e.key === 'ArrowLeft') S.yaw -= 0.1;
        if (e.key === 'ArrowRight') S.yaw += 0.1;
        if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (['theory', 'pdf', 'quiz', 'sources', 'journal'].includes(S.scene))
                S.scroll = Math.max(0, S.scroll - 65);
            else S.pitch = Math.min(1.2, S.pitch + 0.07);
        }
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (['theory', 'pdf', 'quiz', 'sources', 'journal'].includes(S.scene))
                S.scroll = Math.min(S.maxScroll, S.scroll + 65);
            else S.pitch = Math.max(0.1, S.pitch - 0.07);
        }
        if (['mission', 'pilot'].includes(S.scene) && ['PageDown', 'PageUp'].includes(e.key)) {
            e.preventDefault();
            activeEducation().page += e.key === 'PageDown' ? 1 : -1;
            return;
        }
        if (e.key === 'PageDown') {
            e.preventDefault();
            S.scroll = Math.min(S.maxScroll, S.scroll + R.h * 0.7);
        }
        if (e.key === 'PageUp') {
            e.preventDefault();
            S.scroll = Math.max(0, S.scroll - R.h * 0.7);
        }
        if (e.key === '+') changeZoom(0.9);
        if (e.key === '-') changeZoom(1 / 0.9);
        if (e.key === 'Enter' && S.scene === 'galaxy') enterSystem();
        else if (e.key === 'Enter' && S.scene === 'system' && W.cameraProgress === 1 && S.observedBody === null)
            enterPlanet();
        if (e.key === ' ') {
            e.preventDefault();
            S.paused = !S.paused;
            say(S.paused ? 'Moto in pausa: Spazio lo riprende.' : 'Moto ripreso.');
        }
    });
    editor.addEventListener('input', () => {
        if (S.editing === 'search') {
            S.query = editor.value.slice(0, 140);
            S.catalogPage = 0;
        }
        if (S.editing === 'terminale') S.termInput = editor.value.replace(/[\r\n]+/g, '').slice(0, 90);
        if (S.editing === 'notes') {
            store.data.notes[S.journalTab] = editor.value.slice(0, 30000);
            S.journalAutoEnd = true;
            store.save();
        }
    });
    document.querySelector('#fileInput').addEventListener('change', async e => {
        const file = e.target.files[0];
        if (!file) return;
        try {
            if (file.size > 8000000) throw Error('File troppo grande');
            const value = JSON.parse(await file.text());
            // 1.105.0: the file replaces the diary; with notes or progress in the browser the student confirms first.
            const d = store.data,
                notes = Object.values(d.notes || {}).filter(t => String(t).trim()).length,
                read = (d.read || []).length;
            if (
                (notes || read) &&
                typeof globalThis.confirm === 'function' &&
                !globalThis.confirm(
                    `Il diario del file sostituirà quello di questo browser (${notes} ${notes === 1 ? 'nota' : 'note'}, ${read} ${read === 1 ? 'sezione studiata' : 'sezioni studiate'}). Per conservarlo, annulla ed esporta prima una copia. Vuoi continuare?`
                )
            ) {
                say('Importazione annullata: il diario resta quello di prima.');
                e.target.value = '';
                return;
            }
            importJournal(value);
        } catch (err) {
            say('Importazione rifiutata: ' + err.message);
        }
        e.target.value = '';
    });
    // A lost context (1.104.3), frequent on iPhone and iPad when memory runs short: the page reloads by itself as
    // soon as the browser gives the context back, in the same place (the address keeps the view) and with the
    // saved progress.
    canvas.addEventListener('webglcontextlost', e => {
        e.preventDefault();
        S.contextLost = true;
        cancelAnimationFrame(raf);
        store.save?.();
        failure(
            'Il contesto grafico è stato perso. I contenuti e gli appunti non sono stati cancellati: la pagina si ricarica da sola appena il browser lo restituisce, oppure con il pulsante.'
        );
    });
    canvas.addEventListener('webglcontextrestored', () => {
        failure('Contesto grafico ripristinato: ricarico la pagina nello stesso punto.');
        setTimeout(() => location.reload(), 600);
    });
    window.addEventListener('hashchange', () => {
        parseHash();
        S.scroll = 0;
        computeLab();
    });
    document.addEventListener('visibilitychange', () => {
        prevTime = performance.now();
    });
}
function failure(msg) {
    annulla();
    error.style.display = 'block';
    error.replaceChildren();
    const p = document.createElement('p');
    p.textContent = msg;
    error.append(p);
    const link = document.createElement('a');
    link.href = asset('materials/matematica-di-base.pdf');
    link.textContent = 'Consulta la dispensa originale';
    const lieve = document.createElement('a');
    lieve.href = asset('leggera.html');
    lieve.textContent = 'Apri la versione leggera, con lezioni e prove senza grafica 3D';
    error.append(lieve, document.createElement('br'), link);
    const reload = document.createElement('button');
    reload.textContent = 'Ricarica';
    reload.onclick = () => location.reload();
    error.append(document.createElement('br'), reload);
}
async function init() {
    try {
        R = new GPU(canvas);
        const [metrics, fontAtlas] = await Promise.all([json('assets/glyphs.json'), image('assets/glyph-atlas.png')]);
        R.setFontAtlas(fontAtlas, metrics);
        avanza(0.2, 'Apertura delle carte stellari');
        [data, readerIndex, pdfIndexes.mat, textureManifest, worlds] = await Promise.all([
            json('content/catalogue.json'),
            json('assets/reader/index.json'),
            json('assets/pdf/index.json'),
            json('assets/planets/manifest.json'),
            json('content/worlds/catalogue.json')
        ]);
        avanza(0.26, 'Lezioni e missioni');
        lessons = {};
        await Promise.all(
            data.modules
                .filter(m => m.lesson)
                .map(async m => {
                    lessons[m.id] = await json(m.lesson);
                })
        );
        lessons.gaia = await json('content/gaia.json');
        questions = (await json('content/quizzes/math-c08.json')).questions;
        const missionIndex = await json('content/missions/index.json');
        const missionEntry = missionIndex.missions?.find(m => m.id === 'echo08-signal');
        if (missionIndex.schemaVersion !== 1 || missionEntry?.path !== 'content/missions/echo08-signal.json')
            throw Error('Registro delle missioni non valido');
        const missionDefinition = await json(missionEntry.path);
        const curriculum = await loadCurriculum(json, {
            onFallback: reason => console.warn('GAIA: caricamento alternativo del curriculum:', reason)
        });
        const textures = {};
        // Le superfici dei pianeti sono il grosso dei dati: la barra ne segue una per una (2.8.0).
        let pronte = 0;
        for (const m of textureManifest) {
            avanza(0.34 + (0.44 * pronte++) / textureManifest.length, 'Superfici dei pianeti');
            textures[m.id] = R.uploadTexture(await image(m.path));
            if (m.mesh) {
                const buffers = await Promise.all(
                    [m.mesh.vertices, m.mesh.indices].map(async p => {
                        const r = await fetch(asset(p));
                        if (!r.ok) throw Error('Geometria planetaria mancante: ' + p);
                        return r.arrayBuffer();
                    })
                );
                R.makeMesh(m.mesh.id, { v: new Float32Array(buffers[0]), i: new Uint32Array(buffers[1]), stride: 12 });
            }
        }
        avanza(0.78, 'Capitoli, moduli e percorsi');
        // Book chapters written so far (content/libro/index.json) and the reading layer over the canvas.
        const bookIndex = await json('content/libro/index.json');
        // Passages between systems, opened by reading the chapters and following the guided paths.
        passages = cleanPassages(await json('content/atlas/passages.json').catch(() => null));
        // Chapter sections that bring each instrument of the ship on board.
        instrumentSections = cleanInstrumentSections(await json('content/atlas/instruments.json').catch(() => null));
        // Exercises of each chapter by level, and the questions of the mathematics paths, for the expeditions.
        expeditionLists = cleanExpeditionLists(await json('content/atlas/expeditions.json').catch(() => null));
        // Sections of each chapter, which the research outposts count as read.
        chapterSections = cleanChapterSections(await json('content/atlas/chapters.json').catch(() => null));
        worldIndex = await json('content/worlds/modelli.json').catch(() => null);
        fogli = new Fogli();
        book = new BookReader({
            index: bookIndex.capitoli,
            fetchText: async path => {
                const r = await fetch(asset(path));
                if (!r.ok) throw Error('Capitolo mancante: ' + path);
                return r.text();
            },
            onClose: () => backToParent(),
            onUnit: (unit, anchor) => openChapter(unit, anchor),
            onMission: unit => {
                if (moduleById(unit)?.curriculum) openCourse(unit);
            },
            onRead: (unit, id) => {
                const key = 'libro:' + unit + '#' + id;
                if (!store.data.read.includes(key)) {
                    store.data.read.push(key);
                    store.save();
                }
            },
            isRead: (unit, id) => store.data.read.includes('libro:' + unit + '#' + id),
            onSolved: (unit, id, value) => {
                if (setSolved(store.data, unit, id, value)) {
                    store.save();
                    say(value ? 'Esercizio segnato come risolto.' : 'Esercizio di nuovo da risolvere.');
                }
            },
            isSolved: (unit, id) => store.data.solved.includes(solvedKey(unit, id)),
            expeditionNote: unit => expeditionLine(unit),
            unitInfo: unit => {
                const m = moduleById(unit);
                return m ? { title: m.title, area: areaOf(m.planetIndex).name } : null;
            },
            top: () => (R.w < 850 ? 98 : 82)
        });
        // Teaching modules of the planets (1.82.0): the index is small, the text of a module comes when it is opened.
        moduleShelf = new ModuleView({
            index: registraNomi(await json('content/moduli/index.json').catch(() => null)),
            fetchText: async path => {
                const r = await fetch(asset(path));
                if (!r.ok) throw Error('Modulo mancante: ' + path);
                return r.text();
            },
            onClose: () => {
                semanticSignature = '';
                updateHash();
            },
            canGo: unit => S.scene === 'surface' && S.explore && exploreReady() && selected().id === unit,
            onGo: (unit, m) => {
                const k = exploreEntries().findIndex(e => e.type === m.luogo.type && e.index === m.luogo.index);
                if (k >= 0) {
                    selectEntry(k);
                    S.exploreCard = true;
                }
            },
            onChapter: (unit, anchor) => {
                moduleShelf.close();
                openChapter(unit, anchor);
            },
            onRead: (key, id) => {
                const k = 'modulo:' + key + '#' + id;
                if (!store.data.read.includes(k)) {
                    store.data.read.push(k);
                    store.save();
                }
            },
            isRead: (key, id) => store.data.read.includes('modulo:' + key + '#' + id),
            onSolved: (key, id, value) => {
                const p = splitKey(key);
                if (setSolved(store.data, p.unit, p.id + '-' + id, value)) {
                    store.save();
                    say(value ? 'Esercizio segnato come risolto.' : 'Esercizio di nuovo da risolvere.');
                }
            },
            isSolved: (key, id) => {
                const p = splitKey(key);
                return store.data.solved.includes(solvedKey(p.unit, p.id + '-' + id));
            },
            // The library of the modules (1.91.0): exercises to review, modules opened last, the way back to it.
            onReview: (key, id, title, value) => {
                if (setReview(store.data.moduli, key + '#' + id, title, value)) {
                    store.save();
                    say(
                        value
                            ? 'Esercizio aggiunto agli esercizi da rivedere della biblioteca dei moduli.'
                            : 'Esercizio tolto dagli esercizi da rivedere.'
                    );
                }
            },
            isReview: (key, id) => store.data.moduli.rivedere.some(x => x.k === key + '#' + id),
            onOpen: key => {
                touchRecent(store.data.moduli, key);
                store.save();
                updateHash();
            },
            onLibrary: () => {
                if (S.scene === 'moduli') library?.show();
                else route('moduli');
            },
            top: () => (R.w < 850 ? 98 : 82)
        });
        if (pendingModule) {
            const k = pendingModule;
            pendingModule = null;
            openModuleOfHash(k);
        }
        // The library of the modules (1.91.0): every module of every planet, the thematic paths and the progress.
        if (moduleShelf.index)
            library = new ModuleLibrary({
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
                    S.pathsKind = 'unita';
                    route('paths');
                },
                top: () => (R.w < 850 ? 98 : 82)
            });
        // The search of the whole site (1.92.0): pages, units, chapters, modules, paths, laboratories, areas, places
        // and species, with «Riprendi» while the field is empty.
        siteSearch = new SiteSearch({
            entries: () => searchEntries(),
            load: () => loadSearch(),
            onGo: g => searchGo(g),
            onClose: () => closeSearch(),
            resume: () => resumeEntry(),
            recent: () => recentEntries(),
            top: () => (R.w < 850 ? 98 : 82)
        });
        avanza(0.88, 'Un milione di stelle');
        const sceneManifest = await json('assets/scenes/manifest.json');
        // Only the scene metadata: the landing surfaces are generated, the Blender geometry (about 52 MB) is not needed.
        const biomes = sceneMetadata(sceneManifest);
        W = new World(R, textures, biomes);
        W.planetTextures = new PlanetTextures(R, textureManifest, textures, image);
        cache = new ImageCache(R, asset);
        const bytes = await new Promise((resolve, reject) => {
            if (globalThis.__GAIA_WORKER_SOURCE__) {
                worker = new Worker(
                    URL.createObjectURL(new Blob([globalThis.__GAIA_WORKER_SOURCE__], { type: 'text/javascript' }))
                );
            } else worker = new Worker(new URL('./scene/worker.js', import.meta.url), { type: 'module' });
            const timer = setTimeout(() => reject(Error('Generazione delle stelle non completata')), 45000);
            worker.onmessage = ({ data }) => {
                clearTimeout(timer);
                if (data.error) reject(Error(data.error));
                else resolve(data.values);
            };
            worker.onerror = e => {
                clearTimeout(timer);
                reject(Error('Worker delle stelle: ' + e.message));
            };
            worker.postMessage({ count: MIN_STARS, seed: 554412 });
        });
        W.bindStars(bytes, data.modules);
        R.makeStars(highlightSystemStars(bytes, W.systems));
        worker.terminate();
        parseHash();
        computeLab();
        events();
        S.loaded = true;
        window.GAIA = {
            version: VERSION,
            state: S,
            get atlas() {
                return atlas;
            },
            get book() {
                return book;
            },
            get fogli() {
                return fogli;
            },
            get frontiera() {
                return frontiera;
            },
            get ammasso() {
                return scenaFrontiera;
            },
            apriFrontiera,
            get education() {
                return education;
            },
            get catalogue() {
                return data;
            },
            get buttons() {
                return U?.buttons || [];
            },
            get store() {
                return store;
            },
            get world() {
                return W;
            },
            get renderer() {
                return R;
            },
            get library() {
                return library;
            },
            get moduleShelf() {
                return moduleShelf;
            },
            get siteSearch() {
                return siteSearch;
            },
            sounds,
            descend,
            flyFromOrbit,
            requestLanding,
            leaveFlight,
            pilotAction,
            flightScan,
            toggleChart,
            regionTravel,
            startCruise,
            stopCruise,
            toggleCruiseDrive,
            nextTarget,
            toggleAutopilot,
            cruiseToOrbit,
            attracca,
            leaveDock,
            launchShuttle,
            returnToCruiser,
            nextShuttle,
            speak,
            searchEntries: () => searchEntries(),
            openSearch,
            resumeLast,
            openTour,
            endTour,
            route,
            openCourse,
            openTheory,
            openPDF,
            computeLab,
            enterSystem,
            enterPlanet,
            backToParent,
            diagnostics() {
                const gl = R.gl,
                    ext = gl.getExtension('WEBGL_debug_renderer_info');
                return {
                    webgl: gl.getParameter(gl.VERSION),
                    renderer: ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER),
                    starsGenerated: R.starCount,
                    starsDrawn: R.frameStats.stars,
                    starDrawCalls: R.frameStats.starDrawCalls,
                    navigableSystems: W.systems.length,
                    atlasMarkers: R.frameStats.atlasMarkers || 0,
                    systemStarIndices: W.systems.map(s => s.starIndex),
                    activeSystem: S.system,
                    cosmicRegion: W.cosmos?.systems[S.system]?.region,
                    cosmicVolumes: R.frameStats.cosmicVolumes || 0,
                    volumeSteps: R.frameStats.volumeSteps || 0,
                    cameraProgress: W.cameraProgress,
                    biome: W.biome,
                    sceneTriangles: W.surface.meshes
                        ? W.surface.meshes.reduce((n, m) => n + m.indexCount / 3, 0)
                        : (W.surface.mesh?.i.length || 0) / 3,
                    planets: data.modules.length,
                    mathModules: data.modules.filter(m => m.sector === 0).length,
                    planned: data.modules.filter(m => m.status === 'planned').length,
                    lessonSections: Object.values(lessons).reduce((a, l) => a + l.sections.length, 0),
                    questions: questions.length,
                    guidedModules: education.bundle.courses.length,
                    guidedQuestions: education.bundle.courses.reduce((n, d) => n + d.questions.length, 0),
                    courseTriangles: R.frameStats.courseTriangles || 0,
                    sourcePages: pdfIndexes.mat.length,
                    physicsSourcePages: DOCUMENTS.fis.pages,
                    terrainCells: W.terrain.height.size,
                    webglError: gl.getError(),
                    textureErrors: [...cache.errors, ...W.planetTextures.errors],
                    planetCounts: W.systems.map(s => s.count),
                    totalPlanetBodies: W.systems.reduce((n, s) => n + s.count, 0),
                    explorablePlanets: UNIT_COUNT,
                    persistent: store.persistent,
                    performance: performanceReport(),
                    frontier: W.frontier?.summary() || null,
                    allVisiblePixelsWebGL: true,
                    graphicsBackend: 'WebGL 2 (API browser, non OpenGL desktop)',
                    timeUnit: 'tempo del modello',
                    frameCount
                };
            },
            saveScenario,
            exportLab
        };
        U = new UI(R);
        // A soft tick for every button, when the sounds are on (1.95.0).
        U.onActivate = () => sounds.play('click');
        pilotEducation = new MissionUI(R, store, missionDefinition, {
            state: S,
            route,
            openTheory,
            openPDF,
            download,
            say
        });
        education = new CourseUI(R, store, curriculum, {
            state: S,
            route,
            openCourse,
            openTheory,
            openPDF,
            openExternal,
            download,
            say,
            currentUnit: () => selected().id,
            labsOf: labsOfUnit,
            fogli: () => fogli,
            labName: id => labNames[id] || id,
            openLab: id => {
                S.lab = id;
                S.labCompare = null;
                route('lab');
            }
        });
        education.select(selected().id);
        atlas = new AtlasUI(R, W, store, data, curriculum, {
            state: S,
            passages,
            selectIndex,
            enterSystem,
            openCourse,
            openChapter,
            openSearch: () => openSearch(),
            resumeLast: () => resumeLast(),
            openFrontier: () => entraFrontiera(),
            openCluster: () => apriFrontiera({}),
            lastActivity: () => store.data.ultimo,
            annuncia: t => {
                document.querySelector('#status').textContent = t;
            },
            startTour: p => openTour(p),
            openTeacher: () => {
                location.href = asset('leggera.html') + '#/docente';
            },
            tourDone: () => store.data.preferences.tourDone === true,
            thematicPaths: () => library?.paths || null,
            loadThematic: () => library?.loadPaths(),
            light: () => mapLight(),
            openModule: key => moduleShelf?.openModule(key, { from: 'ricerca' }),
            openStationDrill: openUnitStationDrill,
            hasChapter: id => !!book?.has(id),
            riservaQuiz: () => reserveFor(banche.registerData, 'tutto'),
            route,
            zoom: changeZoom,
            updateHash,
            say,
            invalidate: () => {
                semanticSignature = '';
                textSignature = '';
            },
            focusCanvas: () => canvas.focus(),
            reducedMotion: () => matchMedia('(prefers-reduced-motion: reduce)').matches
        });
        atlas.onRoute(S.scene);
        // Il registro delle banche arriva subito, 18 kilobyte, così il benvenuto dice quanti quesiti ci sono (2.2.0).
        banche.register().catch(() => {});
        if (S.scene === 'galaxy' && !/[a-z]/i.test(initialHash.replace(/^#\/?(galaxy)?/, ''))) atlas.open('welcome');
        const motionQuery = matchMedia('(prefers-reduced-motion: reduce)');
        motionQuery.addEventListener?.('change', e => {
            if (e.matches) {
                S.paused = true;
                atlas.cancelFlight();
            }
        });

        if (S.courseStage !== null && S.courseStage !== undefined) education.setStage(S.courseStage);
        if (new URLSearchParams(location.search).has('diagnostica')) diagnosticPanel = mountDiagnostics(document);
        const frame = now => {
            if (S.contextLost) return;
            S.lastFrameMs = now - (prevTime || now);
            if (!document.hidden && !S.paused) S.time += Math.min(0.08, S.lastFrameMs / 1000);
            prevTime = now;
            try {
                const start = performance.now();
                draw();
                meter.add(S.lastFrameMs, performance.now() - start);
                // Graphics that adapt to the device (1.77.0, src/ui/adaptive.js) until the reader chooses them.
                // Only while the page has the focus (1.104.3): a page out of sight can be slowed by the browser.
                if (!store.data.preferences.graphicsSet && !document.hidden && document.hasFocus?.() !== false) {
                    const q = adaptStep(adaptive, S.graphics, S.lastFrameMs, now, S.scene),
                        lighter =
                            q &&
                            ['high', 'balanced', 'low'].indexOf(q) > ['high', 'balanced', 'low'].indexOf(S.graphics);
                    if (q) {
                        S.graphics = q;
                        sayAfter(
                            lighter
                                ? `Grafica alleggerita a «${GRAPHICS_NAMES[q]}» per tenere fluide le immagini; si sceglie nelle impostazioni.`
                                : `Grafica riportata a «${GRAPHICS_NAMES[q]}»: le immagini restano fluide.`
                        );
                    }
                }
                if (diagnosticPanel && now - diagnosticTime > 500) {
                    diagnosticTime = now;
                    diagnosticPanel.textContent = diagnosticLines(performanceReport()).join('\n');
                }
            } catch (err) {
                console.error(err);
                failure('Errore nella scena: ' + err.message);
                return;
            }
            raf = requestAnimationFrame(frame);
        };
        raf = requestAnimationFrame(frame);
        concludi();
    } catch (e) {
        console.error(e);
        failure('Impossibile completare l’avvio di GAIA: ' + e.message);
    }
}
init();
