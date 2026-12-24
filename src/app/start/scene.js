/** The 3D world: the scene, the textures of the planets and the million stars of the galaxy. */
import { PlanetTextures, sceneMetadata } from '../../scene/assets.js';
import { highlightSystemStars, MIN_STARS } from '../../scene/systems.js';
import { World } from '../../scene/world.js';
import { ImageCache } from '../../ui/toolkit.js';
import { catalogue, connect, renderer, textureManifest, world } from '../core/context.js';
import { asset, image, json } from '../core/resources.js';

const STARS_TIMEOUT = 45000;

/** The stars are generated in a worker, so the bar of the start-up keeps moving. */
async function generateStars() {
    const worker = new Worker(new URL('../../scene/star-worker.js', import.meta.url), { type: 'module' });
    try {
        return await new Promise((resolve, reject) => {
            const timer = setTimeout(() => reject(Error('Generazione delle stelle non completata')), STARS_TIMEOUT);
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
    } finally {
        worker.terminate();
    }
}

export async function createScene(textures) {
    // Only the scene metadata: the landing surfaces are generated, the Blender geometry (about 52 MB) is not needed.
    const biomes = sceneMetadata(await json('assets/scenes/manifest.json'));
    connect({ world: new World(renderer, textures, biomes), cache: new ImageCache(renderer, asset) });
    world.planetTextures = new PlanetTextures(renderer, textureManifest, textures, image);
    const stars = await generateStars();
    world.bindStars(stars, catalogue.modules);
    renderer.makeStars(highlightSystemStars(stars, world.systems));
}
