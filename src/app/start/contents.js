/** First step of the start-up: the contents of the site, from the glyphs of the canvas to the indexes of the progress. */
import { avanza } from '../../avvio.js';
import { loadCurriculum } from '../../education/curriculum-loader.js';
import { cleanExpeditionLists } from '../../navigation/expeditions.js';
import { cleanInstrumentSections } from '../../navigation/instruments.js';
import { cleanChapterSections } from '../../navigation/outposts.js';
import { cleanPassages } from '../../navigation/passages.js';
import { connect, renderer, textureManifest } from '../core/context.js';
import { asset, image, json, pdfIndexes } from '../core/resources.js';

/** The signed distance fields of the letters, without which nothing can be written on the canvas. */
export async function loadGlyphs() {
    const [metrics, fontAtlas] = await Promise.all([json('assets/glyphs.json'), image('assets/glyph-atlas.png')]);
    renderer.setFontAtlas(fontAtlas, metrics);
}

/** The catalogue of the units and the indexes that go with it. */
export async function loadCatalogue() {
    const [catalogue, readerIndex, mathPages, textureManifest, worlds] = await Promise.all([
        json('content/catalogue.json'),
        json('assets/reader/index.json'),
        json('assets/pdf/index.json'),
        json('assets/planets/manifest.json'),
        json('content/worlds/catalogue.json')
    ]);
    pdfIndexes.mat = mathPages;
    connect({ catalogue, readerIndex, textureManifest, worlds });
}

/** The theory of mathematics, the quiz on functions, the mission of the pilot planet and the guided courses. */
export async function loadLessons(modules) {
    const lessons = {};
    const load = async m => {
        lessons[m.id] = await json(m.lesson);
    };
    await Promise.all(modules.filter(m => m.lesson).map(load));
    lessons.gaia = await json('content/gaia.json');
    const { questions } = await json('content/quizzes/math-c08.json');
    connect({ lessons, questions });

    const missions = await json('content/missions/index.json');
    const entry = missions.missions?.find(m => m.id === 'echo08-signal');
    if (missions.schemaVersion !== 1 || entry?.path !== 'content/missions/echo08-signal.json')
        throw Error('Registro delle missioni non valido');
    const mission = await json(entry.path);
    const curriculum = await loadCurriculum(json, {
        onFallback: reason => console.warn('GAIA: caricamento alternativo del curriculum:', reason)
    });
    return { mission, curriculum };
}

async function buffer(path) {
    const r = await fetch(asset(path));
    if (!r.ok) throw Error('Geometria planetaria mancante: ' + path);
    return r.arrayBuffer();
}

/** The surfaces of the planets, most of the data of the start: the bar follows them one by one (2.8.0). */
export async function loadPlanets() {
    const textures = {};
    let ready = 0;
    for (const m of textureManifest) {
        avanza(0.34 + (0.44 * ready++) / textureManifest.length, 'Superfici dei pianeti');
        textures[m.id] = renderer.uploadTexture(await image(m.path));
        if (!m.mesh) continue;
        const [vertices, indices] = await Promise.all([m.mesh.vertices, m.mesh.indices].map(buffer));
        renderer.makeMesh(m.mesh.id, { v: new Float32Array(vertices), i: new Uint32Array(indices), stride: 12 });
    }
    return textures;
}

/** The indexes behind the progress of the reader. Each may be missing: the site then opens without that part. */
export async function loadProgressIndexes() {
    const optional = path => json(path).catch(() => null);
    connect({
        // Passages between systems, opened by reading the chapters and following the guided paths.
        passages: cleanPassages(await optional('content/atlas/passages.json')),
        // Chapter sections that bring each instrument of the ship on board.
        instrumentSections: cleanInstrumentSections(await optional('content/atlas/instruments.json')),
        // Exercises of each chapter by level, and the questions of the mathematics paths, for the expeditions.
        expeditionLists: cleanExpeditionLists(await optional('content/atlas/expeditions.json')),
        // Sections of each chapter, which the research outposts count as read.
        chapterSections: cleanChapterSections(await optional('content/atlas/chapters.json')),
        worldIndex: await optional('content/worlds/modelli.json')
    });
}
