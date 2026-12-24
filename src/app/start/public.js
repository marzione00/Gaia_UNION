/** The object `GAIA` of the page, for the console of the browser and for the browser tests (tools/qa_*_browser.py). */
import { DOCUMENTS } from '../../documents.js';
import { UNIT_COUNT } from '../../scene/systems.js';
import * as context from '../core/context.js';
import { cache, catalogue, education, lessons, questions, renderer, ui, world } from '../core/context.js';
import { frames } from '../core/input.js';
import { pdfIndexes } from '../core/resources.js';
import { state, store, VERSION } from '../core/state.js';
import {
    cruiseToOrbit,
    nextTarget,
    startCruise,
    stopCruise,
    toggleAutopilot,
    toggleCruiseDrive
} from '../cruise/cruise.js';
import { attracca, leaveDock } from '../cruise/dock.js';
import { launchShuttle, nextShuttle, returnToCruiser } from '../cruise/shuttle.js';
import { toggleChart } from '../flight/chart.js';
import { leaveFlight, requestLanding } from '../flight/flight.js';
import { flyFromOrbit } from '../flight/fly-from-orbit.js';
import { pilotAction } from '../flight/pilot.js';
import { flightScan } from '../flight/regions.js';
import { regionTravel } from '../flight/travel.js';
import { performanceReport } from '../loop.js';
import { backToParent } from '../navigation/levels.js';
import { resumeLast } from '../navigation/resume.js';
import {
    apriFrontiera,
    enterPlanet,
    enterSystem,
    openCourse,
    openPDF,
    openTheory,
    route
} from '../navigation/routes.js';
import { searchEntries } from '../navigation/search-index.js';
import { openSearch } from '../navigation/search.js';
import { endTour, openTour } from '../navigation/tour.js';
import { descend } from '../navigation/transitions.js';
import { exportLab, saveScenario } from '../screens/labs/controls.js';
import { computeLab } from '../screens/labs/model.js';
import { sounds } from '../sound/sounds.js';
import { speak } from '../sound/voice.js';

/** The numbers of the scene and of the contents, for the tests and for a report on a device. */
function diagnostics() {
    const gl = renderer.gl,
        ext = gl.getExtension('WEBGL_debug_renderer_info');
    return {
        webgl: gl.getParameter(gl.VERSION),
        renderer: ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER),
        starsGenerated: renderer.starCount,
        starsDrawn: renderer.frameStats.stars,
        starDrawCalls: renderer.frameStats.starDrawCalls,
        navigableSystems: world.systems.length,
        atlasMarkers: renderer.frameStats.atlasMarkers || 0,
        systemStarIndices: world.systems.map(s => s.starIndex),
        activeSystem: state.system,
        cosmicRegion: world.cosmos?.systems[state.system]?.region,
        cosmicVolumes: renderer.frameStats.cosmicVolumes || 0,
        volumeSteps: renderer.frameStats.volumeSteps || 0,
        cameraProgress: world.cameraProgress,
        biome: world.biome,
        sceneTriangles: world.surface.meshes
            ? world.surface.meshes.reduce((n, m) => n + m.indexCount / 3, 0)
            : (world.surface.mesh?.i.length || 0) / 3,
        planets: catalogue.modules.length,
        mathModules: catalogue.modules.filter(m => m.sector === 0).length,
        planned: catalogue.modules.filter(m => m.status === 'planned').length,
        lessonSections: Object.values(lessons).reduce((a, l) => a + l.sections.length, 0),
        questions: questions.length,
        guidedModules: education.bundle.courses.length,
        guidedQuestions: education.bundle.courses.reduce((n, d) => n + d.questions.length, 0),
        courseTriangles: renderer.frameStats.courseTriangles || 0,
        sourcePages: pdfIndexes.mat.length,
        physicsSourcePages: DOCUMENTS.fis.pages,
        terrainCells: world.terrain.height.size,
        webglError: gl.getError(),
        textureErrors: [...cache.errors, ...world.planetTextures.errors],
        planetCounts: world.systems.map(s => s.count),
        totalPlanetBodies: world.systems.reduce((n, s) => n + s.count, 0),
        explorablePlanets: UNIT_COUNT,
        persistent: store.persistent,
        performance: performanceReport(),
        frontier: world.frontier?.summary() || null,
        allVisiblePixelsWebGL: true,
        graphicsBackend: 'WebGL 2 (API browser, non OpenGL desktop)',
        timeUnit: 'tempo del modello',
        frameCount: frames.count
    };
}

/** The parts of the page, read when asked because the start-up creates them one after the other. */
const PARTS = [
    'atlas',
    'book',
    'fogli',
    'frontiera',
    'education',
    'catalogue',
    'world',
    'renderer',
    'library',
    'moduleShelf',
    'siteSearch'
];

const COMMANDS = {
    apriFrontiera,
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
    searchEntries,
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
    diagnostics,
    saveScenario,
    exportLab
};

export function publish() {
    const page = {
        version: VERSION,
        state,
        store,
        get buttons() {
            return ui?.buttons || [];
        },
        get ammasso() {
            return context.scenaFrontiera;
        },
        ...COMMANDS
    };
    // Spreading would read the getters once, so the parts are added after.
    for (const name of PARTS) Object.defineProperty(page, name, { enumerable: true, get: () => context[name] });
    window.GAIA = page;
}
