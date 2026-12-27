/** The interface drawn on the canvas: buttons and text, the guided courses, the pilot mission and the map of the galaxy. */
import { CourseUI } from '../../education/course-ui.js';
import { MissionUI } from '../../education/mission-ui.js';
import { AtlasUI } from '../../navigation/atlas-ui.js';
import { reserveFor } from '../../quiz/banche.js';
import { UI } from '../../ui/toolkit.js';
import {
    book,
    catalogue,
    connect,
    education,
    fogli,
    library,
    moduleShelf,
    passages,
    renderer,
    ui,
    world
} from '../core/context.js';
import { canvas } from '../core/dom.js';
import { signatures } from '../core/input.js';
import { announce, say } from '../core/messages.js';
import { labNames, labsOfUnit } from '../core/names.js';
import { asset, download } from '../core/resources.js';
import { state, store } from '../core/state.js';
import { openExternal, selected, selectIndex } from '../core/units.js';
import { markEntrance } from '../navigation/entrance.js';
import { coronaFrontiera, galassiaDallIngresso } from '../navigation/frontier.js';
import { changeZoom } from '../navigation/levels.js';
import { resumeLast } from '../navigation/resume.js';
import {
    apriFrontiera,
    enterSystem,
    entraFrontiera,
    openChapter,
    openCourse,
    openPDF,
    openTheory,
    route,
    updateHash
} from '../navigation/routes.js';
import { openSearch } from '../navigation/search.js';
import { openTour } from '../navigation/tour.js';
import { banche } from '../screens/console/bank.js';
import { openUnitStationDrill } from '../screens/craft/drill.js';
import { mapLight } from '../screens/journal/progress.js';
import { sounds } from '../sound/sounds.js';

function createCourses(curriculum) {
    return new CourseUI(renderer, store, curriculum, {
        state,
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
            state.lab = id;
            state.labCompare = null;
            route('lab');
        }
    });
}

function createAtlas(curriculum) {
    return new AtlasUI(renderer, world, store, catalogue, curriculum, {
        state,
        passages,
        selectIndex,
        enterSystem,
        openCourse,
        openChapter,
        openSearch: () => openSearch(),
        resumeLast: () => resumeLast(),
        openFrontier: () => entraFrontiera(),
        openCluster: () => apriFrontiera({}),
        openGalaxy: id => galassiaDallIngresso(id),
        entrance: markEntrance,
        satellites: () => coronaFrontiera(),
        lastActivity: () => store.data.ultimo,
        annuncia: announce,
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
            signatures.buttons = '';
            signatures.text = '';
        },
        focusCanvas: () => canvas.focus(),
        reducedMotion: () => matchMedia('(prefers-reduced-motion: reduce)').matches
    });
}

export function createInterface({ mission, curriculum }) {
    connect({ ui: new UI(renderer) });
    // A soft tick for every button, when the sounds are on (1.95.0).
    ui.onActivate = () => sounds.play('click');
    connect({
        pilotEducation: new MissionUI(renderer, store, mission, { state, route, openTheory, openPDF, download, say }),
        education: createCourses(curriculum)
    });
    education.select(selected().id);
    connect({ atlas: createAtlas(curriculum) });
}
