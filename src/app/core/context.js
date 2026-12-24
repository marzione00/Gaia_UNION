/** What the start-up creates once and every area reads: the renderer, the interface, the 3D world, the contents and the
 * readers. The names are live bindings: a module imports them once and always sees the current value. Only connect()
 * assigns them, so there is a single place where each of them can change. */

/** The WebGL 2 renderer (src/renderer.js), the interface drawn with it (src/ui/toolkit.js) and the 3D world (src/scene/world.js). */
export let renderer, ui, world;
/** The images of the documents, uploaded when a page shows them. */
export let cache;

/** The contents: the units of the first galaxy, the theory of mathematics, its quiz, the pages drawn as images, the
 * textures of the planets, the phenomena of the 125 planets and the index of the models of the living worlds. */
export let catalogue,
    lessons,
    questions,
    readerIndex,
    textureManifest,
    worlds = { worlds: [] },
    worldIndex = null;

/** The guided courses, the mission of the pilot planet and the map of the galaxy with its sheets. */
export let education, pilotEducation, atlas;

/** The HTML pages over the canvas: book, modules of a planet, library, search, sheets of text. */
export let book = null,
    moduleShelf = null,
    library = null,
    siteSearch = null,
    fogli = null;

/** What the progress of the reader opens: passages, instruments, expeditions, sections of the outposts. */
export let passages = [],
    instrumentSections = {},
    expeditionLists = {},
    chapterSections = {};

/** The page and the 3D scene of the frontier, loaded on the first visit (navigation/frontier.js). */
export let frontiera = null,
    scenaFrontiera = null;

/** Gives a value to one or more of the names above; the others keep the one they have. */
export function connect(parts) {
    ({
        renderer = renderer,
        ui = ui,
        world = world,
        cache = cache,
        catalogue = catalogue,
        lessons = lessons,
        questions = questions,
        readerIndex = readerIndex,
        textureManifest = textureManifest,
        worlds = worlds,
        worldIndex = worldIndex,
        education = education,
        pilotEducation = pilotEducation,
        atlas = atlas,
        book = book,
        moduleShelf = moduleShelf,
        library = library,
        siteSearch = siteSearch,
        fogli = fogli,
        passages = passages,
        instrumentSections = instrumentSections,
        expeditionLists = expeditionLists,
        chapterSections = chapterSections,
        frontiera = frontiera,
        scenaFrontiera = scenaFrontiera
    } = parts);
}
