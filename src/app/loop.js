/** One frame of the application, and its cost. */
import {
    atlas,
    book,
    catalogue,
    education,
    fogli,
    frontiera,
    library,
    moduleShelf,
    pilotEducation,
    renderer,
    siteSearch,
    ui,
    world
} from './core/context.js';
import { frames, input } from './core/input.js';
import { sayAfter } from './core/messages.js';
import { adaptive, state, store, VERSION } from './core/state.js';
import { sidewaysHint } from './exploration/hud.js';
import { common } from './frame/bars.js';
import { failure } from './frame/failure.js';
import { drawMathObjects } from './frame/math-objects.js';
import { overlay } from './frame/overlay.js';
import { scrim } from './frame/shades.js';
import { drawFrontiera, frontieraUI, syncFrontiera } from './navigation/frontier.js';
import { keyGuideUI } from './navigation/keys.js';
import { syncBook, syncLibrary } from './navigation/library.js';
import { trackActivity } from './navigation/resume.js';
import { cinema, cinemaTick } from './navigation/transitions.js';
import { briefingUI, catalogueUI } from './screens/catalogue.js';
import { terminaleUI } from './screens/console/console.js';
import { craftUI } from './screens/craft/craft.js';
import { pdfUI, theoryUI } from './screens/documents.js';
import { gaiaUI } from './screens/gaia.js';
import { galaxyUI } from './screens/galaxy.js';
import { journalUI } from './screens/journal/journal.js';
import { labUI } from './screens/labs/labs.js';
import { orbitUI } from './screens/orbit/orbit.js';
import { outpostUI } from './screens/outpost.js';
import { pathsUI } from './screens/paths.js';
import { quizUI } from './screens/quiz.js';
import { regionUI } from './screens/region.js';
import { researchUI } from './screens/research.js';
import { shipUI } from './screens/ship.js';
import { sourcesUI } from './screens/sources.js';
import { surfaceUI } from './screens/surface.js';
import { drawHover } from './screens/system/hover.js';
import { systemUI } from './screens/system/system.js';
import { worldTick } from './screens/world-panel.js';
import { syncSemantic } from './semantic.js';
import { soundTick, voiceTick } from './sound/voice.js';

import { adaptStep, NAMES as GRAPHICS_NAMES } from '../ui/adaptive.js';
import { diagnosticLines } from '../ui/diagnostics.js';

let bookFrames = 0;

function draw() {
    if (!state.loaded || state.contextLost) return;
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
        siteSearch.setVisible(!state.menu && !state.settings);
        if (!state.menu && !state.settings && ++bookFrames % 12) return;
    }
    // While a chapter is open the 3D backdrop is redrawn about five times a second, which keeps reading light.
    if (state.scene === 'libro' && book?.visible && !state.menu && !state.settings && ++bookFrames % 12) {
        syncBook();
        return;
    }
    // The same while the library of the modules is open (1.91.0).
    if (state.scene === 'moduli' && library?.visible && !state.menu && !state.settings && ++bookFrames % 12) {
        syncLibrary();
        return;
    }
    // The same while the frontier is open (3.2.0).
    if (
        state.scene === 'frontiera' &&
        frontiera?.aperta &&
        !frontiera.mappa3D &&
        !state.menu &&
        !state.settings &&
        ++bookFrames % 12
    ) {
        syncFrontiera();
        return;
    }
    // The same while a teaching module or the list of the modules covers the surface (1.82.0).
    if (moduleShelf?.open && !state.menu && !state.settings && ++bookFrames % 12) return;
    moduleShelf?.setVisible(!state.menu && !state.settings);
    renderer.sceneQuality = state.graphics;
    renderer.hoverStarIndex =
        state.hoveredTarget?.type === 'system' ? world.systems[state.hoveredTarget.index]?.starIndex : -1;
    renderer.begin();
    atlas?.tick(performance.now());
    worldTick();
    const page = state.scene === 'libro' || state.scene === 'moduli' || state.scene === 'frontiera';
    // The cluster and the maps of the frontier draw themselves; until their code arrives the galaxy stays in view.
    const cluster = state.scene === 'frontiera' && drawFrontiera(),
        waiting = state.scene === 'frontiera' && !frontiera;
    if (!cluster)
        world.draw(
            waiting ? 'galaxy' : page ? 'orbit' : state.scene,
            waiting ? { ...state, scene: 'galaxy' } : page ? { ...state, scene: 'orbit' } : state,
            catalogue
        );
    atlas?.draw3D(state, input.hover, input.pointer, ui?.focus);
    if (state.scene === 'pilot') pilotEducation.draw3D({ ...state, scene: 'mission' });
    else education.draw3D(state);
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
        mission: () => education.drawUI(ui, state),
        pilot: () => pilotEducation.drawUI(ui, state),
        paths: pathsUI
    };
    (screens[state.scene] || galaxyUI)();
    sidewaysHint();
    keyGuideUI();
    drawHover();
    overlay();
    atlas?.drawOverlay(ui);
    fogli?.fine(
        !!(state.menu || state.settings || state.tour || state.keyGuide || atlas?.sheet || state.editing === 'page')
    );
    renderer.drawUI();
    frames.count++;
    syncSemantic();
}

/** Cost of the last frames on this machine (src/ui/diagnostics.js), for the panel and GAIA.diagnostics(). */
export function performanceReport() {
    const gl = renderer.gl,
        ext = gl.getExtension('WEBGL_debug_renderer_info'),
        fs = renderer.frameStats;
    return {
        version: VERSION,
        frame: frames.meter.summary(),
        meshDrawCalls: fs.draws || 0,
        meshTriangles: fs.triangles || 0,
        stars: fs.stars || 0,
        craft: state.scene === 'system' || state.scene === 'orbit' ? world.craftStats || null : null,
        craftFactory: world.factory?.stats || null,
        quality: state.graphics,
        canvas: [renderer.canvas.width, renderer.canvas.height],
        sceneSize: [renderer.sceneWidth || 0, renderer.sceneHeight || 0],
        pixelRatio: renderer.dpr || 1,
        gpu: ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER)
    };
}

/** Graphics that adapt to the device (1.77.0, src/ui/adaptive.js) until the reader chooses them. Only while the page has
 * the focus (1.104.3): a page out of sight can be slowed by the browser. */
function adaptGraphics(now) {
    if (store.data.preferences.graphicsSet || document.hidden || document.hasFocus?.() === false) return;
    const next = adaptStep(adaptive, state.graphics, state.lastFrameMs, now, state.scene);
    if (!next) return;
    const LEVELS = ['high', 'balanced', 'low'],
        lighter = LEVELS.indexOf(next) > LEVELS.indexOf(state.graphics);
    state.graphics = next;
    sayAfter(
        lighter
            ? `Grafica alleggerita a «${GRAPHICS_NAMES[next]}» per tenere fluide le immagini; si sceglie nelle impostazioni.`
            : `Grafica riportata a «${GRAPHICS_NAMES[next]}»: le immagini restano fluide.`
    );
}

/** The panel of the measurements, written twice a second. */
function updateDiagnostics(now) {
    if (!frames.panel || now - frames.panelAt <= 500) return;
    frames.panelAt = now;
    frames.panel.textContent = diagnosticLines(performanceReport()).join('\n');
}

function frame(now) {
    if (state.contextLost) return;
    state.lastFrameMs = now - (frames.previous || now);
    if (!document.hidden && !state.paused) state.time += Math.min(0.08, state.lastFrameMs / 1000);
    frames.previous = now;
    try {
        const start = performance.now();
        draw();
        frames.meter.add(state.lastFrameMs, performance.now() - start);
        adaptGraphics(now);
        updateDiagnostics(now);
    } catch (err) {
        console.error(err);
        failure('Errore nella scena: ' + err.message);
        return;
    }
    frames.request = requestAnimationFrame(frame);
}

export function startLoop() {
    frames.request = requestAnimationFrame(frame);
}
