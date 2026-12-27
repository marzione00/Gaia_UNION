/** The start-up: contents, readers, 3D scene, events, interface and first frame, in this order. */
import { avanza, concludi } from '../avvio.js';
import { GPU } from '../renderer.js';
import { mountDiagnostics } from '../ui/diagnostics.js';
import { setShip } from '../worlds/lander.js';
import { atlas, catalogue, connect, education } from './core/context.js';
import { canvas } from './core/dom.js';
import { frames } from './core/input.js';
import { json } from './core/resources.js';
import { initialHash, state, store } from './core/state.js';
import { failure } from './frame/failure.js';
import { events } from './input/events.js';
import { startLoop } from './loop.js';
import { parseHash } from './navigation/address.js';
import { reopenEntrance } from './navigation/entrance.js';
import { banche } from './screens/console/bank.js';
import { computeLab } from './screens/labs/model.js';
import { loadCatalogue, loadGlyphs, loadLessons, loadPlanets, loadProgressIndexes } from './start/contents.js';
import { createInterface } from './start/interface.js';
import { publish } from './start/public.js';
import { createReaders } from './start/readers.js';
import { createScene } from './start/scene.js';

/** The motion stops when the reader asks the system for less of it, also after the start. */
function followReducedMotion() {
    matchMedia('(prefers-reduced-motion: reduce)').addEventListener?.('change', e => {
        if (!e.matches) return;
        state.paused = true;
        atlas.cancelFlight();
    });
}

async function open() {
    connect({ renderer: new GPU(canvas) });
    await loadGlyphs();
    avanza(0.2, 'Apertura delle carte stellari');
    await loadCatalogue();
    avanza(0.26, 'Lezioni e missioni');
    const courses = await loadLessons(catalogue.modules);
    const textures = await loadPlanets();
    avanza(0.78, 'Capitoli, moduli e percorsi');
    const { capitoli } = await json('content/libro/index.json');
    await loadProgressIndexes();
    await createReaders(capitoli);
    avanza(0.88, 'Un milione di stelle');
    await createScene(textures);

    parseHash();
    computeLab();
    events();
    state.loaded = true;
    publish();
    createInterface(courses);
    atlas.onRoute(state.scene);
    // The register of the banks, 18 kilobytes, comes at once, so the welcome says how many questions there are (2.2.0).
    banche.register().catch(() => {});
    // An address without a view opens the entrance, and so does a page read again at the entrance.
    if (state.scene === 'galaxy' && !/[a-z]/i.test(initialHash.replace(/^#\/?(galaxy)?/, ''))) atlas.open('welcome');
    else reopenEntrance();
    followReducedMotion();
    if (state.courseStage !== null && state.courseStage !== undefined) education.setStage(state.courseStage);
    if (new URLSearchParams(location.search).has('diagnostica')) frames.panel = mountDiagnostics(document);
    startLoop();
    concludi();
}

export async function start() {
    // The ship of the hangar chosen before (1.99.0).
    setShip(store.data.preferences.ship);
    try {
        await open();
    } catch (e) {
        console.error(e);
        failure('Impossibile completare l’avvio di GAIA: ' + e.message);
    }
}
