import { spawn } from 'node:child_process';
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
const root = fileURLToPath(new URL('../', import.meta.url)),
    port = Number(process.env.GAIA_TEST_PORT || 8099);
const server = spawn(process.execPath, ['scripts/serve.mjs', '--dist'], {
    cwd: root,
    env: { ...process.env, PORT: String(port) },
    stdio: ['ignore', 'pipe', 'pipe']
});
const sha = b => createHash('sha256').update(b).digest('hex');
const results = [];
try {
    await new Promise((resolve, reject) => {
        const timer = setTimeout(() => reject(Error('Server startup timeout')), 8000);
        server.stdout.once('data', () => {
            clearTimeout(timer);
            resolve();
        });
        server.once('error', e => {
            clearTimeout(timer);
            reject(e);
        });
        server.once('exit', code => {
            if (code) {
                clearTimeout(timer);
                reject(Error('Server exited ' + code));
            }
        });
    });
    const curriculum = JSON.parse(await readFile(root + 'dist/content/curriculum/index.json', 'utf8'));
    for (const path of [
        ...curriculum.courses.map(c => c.path),
        'content/curriculum/index.json',
        'content/curriculum/bundle.json',
        'content/atlas/passages.json',
        'src/navigation/passages.js',
        'content/atlas/instruments.json',
        'src/navigation/instruments.js',
        'src/worlds/biosignatures.js',
        'src/navigation/expeditions.js',
        'content/atlas/expeditions.json',
        'src/navigation/outposts.js',
        'content/atlas/chapters.json',
        'src/navigation/regions.js',
        'src/worlds/synthesis.js',
        'src/worlds/physics.js',
        'src/worlds/planet-physics.js',
        'src/scene/layout.js',
        'content/curriculum/sources.json',
        'content/curriculum/paths.json',
        'src/education/course-engine.js',
        'src/education/curriculum-loader.js',
        'src/education/resource-loader.js',
        'src/education/course-ui.js',
        'src/education/course-scene.js',
        'src/models/curriculum.js',
        'docs/CURRICULUM.md',
        'content/missions/index.json',
        'content/missions/echo08-signal.json',
        'src/education/mission-engine.js',
        'src/education/mission-ui.js',
        'src/education/signal-scene.js',
        'src/education/geometry.js',
        'src/models/signal.js',
        'build-info.json',
        'src/documents.js',
        'content/worlds/catalogue.json',
        'content/worlds/genomes.json',
        'src/worlds/genome.js',
        'src/worlds/terrain.js',
        'src/worlds/surface.js',
        'src/worlds/species.js',
        'src/worlds/places.js',
        'src/worlds/orbit-texture.js',
        'content/libro/index.json',
        ...Array.from({ length: 40 }, (_, i) => `content/libro/physics-${String(i + 1).padStart(2, '0')}.md`),
        ...Array.from({ length: 25 }, (_, i) => `content/libro/chemistry-${String(i + 1).padStart(2, '0')}.md`),
        ...Array.from({ length: 35 }, (_, i) => `content/libro/biology-${String(i + 1).padStart(2, '0')}.md`),
        'content/libro/fig/physics-07-01.svg',
        'content/libro/fig/physics-25-67.svg',
        'src/book/markdown.js',
        'src/book/figures.js',
        'src/book/reader.js',
        'src/book/reader.css',
        'content/quiz-modelli/index.json',
        'content/quiz-modelli/math-a.json',
        'content/quiz-modelli/math-c04.json',
        'content/quiz-modelli/math-p12.json',
        'src/quiz/modelli.js',
        'src/quiz/simulazione.js',
        'src/quiz/terminale.js',
        'src/quiz/testo.js',
        'src/quiz/vista.js',
        'src/quiz/banche.js',
        'src/quiz/mappa.js',
        'src/quiz/referto.js',
        'src/quiz/scelta.js',
        'src/moduli/moduli.js',
        'src/moduli/vista.js',
        'src/moduli/biblioteca.js',
        'src/moduli/biblioteca-vista.js',
        'src/moduli/segnali.js',
        'src/navigation/ricerca.js',
        'src/navigation/ricerca-vista.js',
        'src/navigation/visita.js',
        'src/navigation/taccuino.js',
        'src/navigation/tasti.js',
        'src/navigation/voce.js',
        'src/audio/suoni.js',
        'src/worlds/globe.js',
        'src/worlds/flight.js',
        'src/scene/bend.js',
        'src/craft/rondine.js',
        'src/craft/facets.js',
        'src/craft/scafi.js',
        'src/craft/rondone.js',
        'src/craft/albatro.js',
        'src/craft/hangar.js',
        'src/craft/airone.js',
        'src/scene/cruise.js',
        'src/craft/porto.js',
        'src/scene/porto.js',
        'src/worlds/regioni.js',
        'content/ricerca/indice.json',
        'content/moduli/index.json',
        'content/moduli/ricerca.json',
        'content/moduli/percorsi.json',
        'content/moduli/chemistry-21/01-neutro-a-caldo.md',
        'content/moduli/biology-26/18-problemi.md',
        'vendor/mathjax/tex-svg.js',
        'src/worlds/pilots.js',
        'src/worlds/geometry.js',
        'assets/pdf-fisica/index.json',
        'assets/pdf-fisica/001.webp',
        'assets/pdf-fisica/726.webp',
        'materials/fisica-generale-e-moderna.pdf',
        'src/navigation/atlas-model.js',
        'src/navigation/atlas-scene.js',
        'src/navigation/atlas-ui.js',
        'src/navigation/text.js',
        'index.html',
        'src/app.js',
        'src/compat.js',
        'src/scene/worker.js',
        'src/worlds/zone-worker.js',
        'src/worlds/zone-factory.js',
        'src/worlds/zone-jobs.js',
        'src/scene/shaders.js',
        'src/scene/assets.js',
        'src/scene/systems.js',
        'src/scene/cosmos.js',
        'src/scene/cosmic-shader.js',
        'src/scene/minor-bodies.js',
        'src/scene/planet-types.js',
        'assets/planets/manifest.json',
        'assets/planets/earth-8192.png',
        'src/scene/navigation.js',
        'assets/scenes/manifest.json',
        'assets/scenes/simbiosi/terrain-0.f32',
        'assets/scenes/simbiosi/terrain-0.u32',
        'assets/reader/index.json',
        'assets/pdf/index.json',
        'assets/glyph-atlas.png',
        'materials/matematica-di-base.pdf',
        'LICENSE',
        'LICENSE.md',
        'THIRD_PARTY_NOTICES.md',
        'docs/licenses/fonts-dejavu-core.txt',
        'docs/licenses/fonts-inter.txt',
        'docs/licenses/fonts-noto-core.txt',
        'sources/nasa/sources.json',
        'vendor/mathjax/LICENSE',
        'leggera.html',
        'src/lingua.js',
        'en/index.html',
        'en/leggera.html',
        'en/src/app.js',
        'en/src/lingua.js',
        'en/src/leggera/pagina.js',
        'en/src/book/reader.css',
        'en/content/catalogue.json',
        'en/content/curriculum/bundle.json',
        'en/content/moduli/index.json',
        'en/content/quiz-modelli/index.json',
        'en/content/libro/physics-05.md',
        'en/content/ricerca/indice.json'
    ]) {
        const response = await fetch(`http://127.0.0.1:${port}/${path}`),
            bytes = Buffer.from(await response.arrayBuffer());
        assert.equal(response.status, 200, path);
        if (path.endsWith('.js'))
            assert.match(response.headers.get('content-type'), /^(text|application)\/javascript\b/, path);
        assert.equal(sha(bytes), sha(await readFile(root + 'dist/' + path)));
        results.push({
            path,
            status: response.status,
            bytes: bytes.length,
            type: response.headers.get('content-type')
        });
    }
    const missing = await fetch(`http://127.0.0.1:${port}/missing-resource.json`);
    assert.equal(missing.status, 404);
    results.push({ path: 'missing-resource.json', status: 404 });
    await writeFile(
        root + 'docs/HTTP_SMOKE.json',
        JSON.stringify({ version: '3.6.0', passed: results.length, checks: results }, null, 2)
    );
    console.log('HTTP distribution checks:', results.length);
} finally {
    server.kill();
}
