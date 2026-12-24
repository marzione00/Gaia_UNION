// Measured cost of the series «Mondi vivi» (1.62.0–1.69.0) on the processor. Every one of the 125 landing
// surfaces is built and drawn by the World of the site with the renderer replaced by the counter of
// scripts/documenti/prestazioni.mjs, which keeps the rules of src/renderer.js: draw calls, triangles and instances are
// those a frame sends to the graphics card. Each surface is drawn with the camera of the stations and with the
// camera that follows the explorer while it runs, at the three graphics settings, with the ecosystem and the
// day moving. The clock gives the time the main thread spends preparing a frame. Usage:
//   node scripts/documenti/prestazioni-mondi.mjs [--frames 60] [--planets 0,7] [--out docs/generati/PRESTAZIONI_MONDI.md]
import fs from 'node:fs';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import { performance } from 'node:perf_hooks';

const MAIN = process.argv[1] === fileURLToPath(import.meta.url);
export const SEED = 20261124;
if (MAIN)
    Object.defineProperty(globalThis, 'crypto', { value: { getRandomValues: a => a.fill(SEED) }, configurable: true });

const { counter, QUALITIES, QUALITY_NAMES } = await import('./prestazioni.mjs');
const { World } = await import('../../src/scene/world.js');
const { GROUND_MS } = await import('../../src/scene/world/constants.js');
const { planetSurface, planetSpecies, planetGenomes } = await import('../../src/worlds/surface.js');
const { newExplorer, stepExplorer, freeSpot, jumpOf, passable, toggleRover, ROVER, METRE } =
    await import('../../src/worlds/explorer.js');
const { worldModels, worldMesh } = await import('../../src/worlds/catalogo.js');
const { landingSpot } = await import('../../src/worlds/lander.js');
export { QUALITIES };

/** Structural limits of one frame of a landing surface, checked by tests/mondi/mondi.test.mjs. */
export const BUDGET = Object.freeze({ draws: 120, triangles: 1.3e6, instances: 6000, buildMs: 1500, meshMiB: 64 });
export const VIEWS = Object.freeze({
    stazioni: 'camera delle stazioni',
    esploratore: 'esploratore in corsa',
    lontano: 'rover a 1,3 km dalla base'
});
/** Distance from the base of the rover of the view «lontano» (1.70.0): 800 units, about 1.3 km. */
export const FAR = 800;
const read = p => JSON.parse(fs.readFileSync(new URL('../../' + p, import.meta.url), 'utf8'));
const percentile = (list, q) => {
    const s = [...list].sort((a, b) => a - b);
    return s[Math.min(s.length - 1, Math.floor(s.length * q))];
};
const mean = list => list.reduce((a, b) => a + b, 0) / Math.max(1, list.length);
const median = list => percentile(list, 0.5);

/** The World of the site over a counter, ready for the surfaces. */
export function world(quality = 'high') {
    const R = counter(quality),
        make = R.makeMesh;
    // The counter keeps the stride too, to weigh the vertices.
    R.makeMesh = (id, d) => {
        make(id, d);
        R.meshes.get(id).stride = d.stride || 12;
        return id;
    };
    return { R, w: new World(R, {}, read('assets/scenes/manifest.json').biomes) };
}
/** Bytes of the meshes and instance data uploaded for the surface of the planet now active: positions, normals,
 * texture coordinates, colours (and PBR for the kit) with 4 bytes a float, and 4 bytes an index. */
function meshBytes(R) {
    let b = 0;
    for (const m of R.meshes.values()) b += m.vertices * (m.stride || 12) * 4 + m.count * 4;
    for (const set of R.instanceSets.values()) b += set.n * 32;
    return b;
}
/** Builds the surface of planet `i` on the World: the time to make it from the card (Node) and to upload its
 * meshes, and their size. */
export function buildCost(ctx, i) {
    const { R, w } = ctx;
    w.planetCache?.delete(i);
    const t0 = performance.now(),
        s = planetSurface(i),
        t1 = performance.now();
    w.planetCache ||= new Map();
    w.planetCache.set(i, s);
    w.uploadedPlanet = null;
    w.activatePlanet(i);
    const t2 = performance.now();
    // The outer grids of the ground (1.77.0) come in the next frames, GROUND_MS milliseconds at a time.
    let fillFrames = 0;
    while (w.ground?.pending.size && fillFrames < 1000) {
        w.fillGround(GROUND_MS);
        fillFrames++;
    }
    return {
        index: i,
        surfaceMs: t1 - t0,
        uploadMs: t2 - t1,
        fillMs: performance.now() - t2,
        fillFrames,
        bytes: meshBytes(R),
        meshes: R.meshes.size
    };
}
/** `frames` frames of 1/60 s of the surface of planet `i` from one view, after the camera has settled. */
export function measureSurface(ctx, i, quality, view, { frames = 60 } = {}) {
    const { R, w } = ctx;
    R.sceneQuality = quality;
    w.activatePlanet(i);
    w.fillGround(Infinity);
    const s = {
        scene: 'surface',
        selected: i,
        time: 30,
        yaw: 0,
        pitch: 0.45,
        distance: 22,
        paused: false,
        lastFrameMs: 1000 / 60
    };
    // The ship of the explorer (1.75.0) on the pad of the base: coming down, with plumes and dust, in the view of the
    // stations, where it arrives; on the ground, with the ramp open, in the other two.
    const S0 = w.surface,
        P = S0.pad ? landingSpot(S0, S0.pad.x, S0.pad.z, Math.atan2(S0.pad.x - 14, S0.pad.z - 28)) : null,
        down = view === 'stazioni';
    if (P)
        s.landerPose = {
            planet: i,
            x: P.x,
            y: P.y + (down ? 5 : 0),
            z: P.z,
            h: P.h,
            legs: down ? 0.9 : 1,
            ramp: P.ramp,
            open: down ? 0 : 1,
            thrust: down ? 1.5 : 0,
            dust: down ? 0.8 : 0,
            drop: P.drop,
            dustAt: [P.x, P.y, P.z],
            height: down ? 5 : 0
        };
    let A = null,
        env = null;
    if (view !== 'stazioni') {
        env = w.explorerEnv();
        let spot = freeSpot(2, 2, env) || [2, 2],
            h = 0.6;
        // Far from the base: the first dry point on a circle of FAR units, with the rover heading outwards at
        // full speed, so the ground keeps moving with it (1.70.0).
        if (view === 'lontano')
            for (let k = 0; k < 64; k++) {
                const a = (k / 64) * 2 * Math.PI,
                    x = Math.cos(a) * FAR,
                    z = Math.sin(a) * FAR;
                if (passable(x, z, x, z, env, ROVER, true)) {
                    spot = [x, z];
                    h = Math.atan2(-z, x);
                    break;
                }
            }
        A = newExplorer(spot[0], spot[1], h, env);
        if (view === 'lontano') {
            A.rover = { x: A.x, z: A.z, h };
            toggleRover(A, env);
            A.speed = ROVER.top * METRE;
        }
        Object.assign(s, { explore: true, exploreBlend: 1, exploreFocus: [A.x, A.z], avatar: A, chaseOrbit: 0 });
    }
    // The explorer runs straight on and turns away from what stops it.
    const step = () => {
        if (A) {
            const ev = stepExplorer(A, { forward: 1, run: true, turn: A.turning ? 1 : 0 }, 1 / 60, env);
            A.turning = ev.includes('fermo') ? 40 : Math.max(0, (A.turning || 0) - 1);
            s.exploreFocus = [A.x, A.z];
        }
        R.begin();
        w.draw('surface', s, { modules: [] });
        s.time += 1 / 60;
    };
    // The camera starts at the view, without the flight from the previous one.
    w.cameraScene = null;
    w.vp = null;
    for (let k = 0; k < 20; k++) step();
    const ms = [],
        draws = [],
        triangles = [],
        instances = [];
    for (let k = 0; k < frames; k++) {
        const t = performance.now();
        step();
        ms.push(performance.now() - t);
        draws.push(R.frame.draws);
        triangles.push(R.frame.triangles);
        instances.push(R.frame.instances);
    }
    return {
        index: i,
        quality,
        view,
        times: ms,
        ms: { mean: mean(ms), p95: percentile(ms, 0.95), worst: Math.max(...ms) },
        draws: { mean: mean(draws), max: Math.max(...draws) },
        triangles: { mean: mean(triangles), max: Math.max(...triangles) },
        instances: { max: Math.max(...instances) },
        walked: A ? A.walked : 0
    };
}
/** The models of the catalogue: triangles at both levels and the time to build each, by kind. */
export function catalogueCost() {
    const t = performance.now(),
        list = worldModels(read('content/worlds/modelli.json')),
        listMs = performance.now() - t,
        by = {};
    for (const e of list) {
        const k = (by[e.kind] ||= { n: 0, t0: [], t1: [], ms: [] });
        k.n++;
        for (const level of [0, 1]) {
            const a = performance.now(),
                m = worldMesh(e, level);
            k.ms.push(performance.now() - a);
            k[level ? 't1' : 't0'].push(m.i.length / 3);
        }
    }
    return { total: list.length, listMs, by };
}
/** The step of the explorer, on foot and in the rover, in microseconds. */
export function explorerCost(w, calls = 20000) {
    const env = w.explorerEnv(),
        spot = freeSpot(2, 2, env),
        A = newExplorer(spot[0], spot[1], 0.6, env);
    const t = performance.now();
    for (let k = 0; k < calls; k++) stepExplorer(A, { forward: 1, run: true, turn: k % 300 < 40 ? 1 : 0 }, 1 / 60, env);
    return ((performance.now() - t) / calls) * 1000;
}

const dec = (v, n = 1) => v.toFixed(n).replace('.', ',');
const int = v => Math.round(v).toLocaleString('it-IT');
const mega = v => dec(v / 1e6, 2) + ' milioni';
const KIND_NAMES = {
    specie: 'Specie',
    colonia: 'Edifici delle colonie',
    villaggio: 'Edifici dei villaggi',
    nativo: 'Popoli nativi',
    colono: 'Coloni',
    rover: 'Rover'
};

export function report({ frames, results, builds, catalogue, explorer, machine, titles, gravity, speciesMs }) {
    const L = [],
        sel = (q, v) => results.filter(r => r.quality === q && r.view === v),
        worst = (list, f) => list.reduce((a, r) => (f(r) > f(a) ? r : a)),
        name = i => `«${titles[i]}» (pianeta ${i + 1})`;
    const planets = new Set(results.map(r => r.index)).size;
    L.push('# Prestazioni misurate della serie «Mondi vivi»', '');
    L.push(
        'Questo documento è generato da `node scripts/documenti/prestazioni-mondi.mjs`; `tests/mondi/mondi.test.mjs` ne controlla la struttura e i limiti. ' +
            `Le superfici di ${planets} pianeti sono state costruite e disegnate dal codice del sito, con la camera delle stazioni, con la camera che segue l'esploratore mentre corre vicino alla base e con quella che segue il rover a 1,3 km dalla base, alle tre impostazioni grafiche, con l'ecosistema e il giorno in movimento e con la nave dell'esploratore sulla piazzola della base, in discesa con i getti e la polvere nella vista delle stazioni, a terra con la rampa aperta nelle altre due; per ogni vista si misurano ${frames} fotogrammi da 1/60 di secondo dopo 20 fotogrammi di assestamento. ` +
            "Al posto della scheda grafica c'è il contatore di `scripts/documenti/prestazioni.mjs`, che applica le regole di `src/renderer.js`: chiamate di disegno, triangoli e istanze sono quelli che il sito invia alla scheda. " +
            `I tempi sono quelli del processore che prepara il fotogramma, misurati su ${machine}. I tempi della scheda grafica si misurano nel browser aprendo il sito con \`?diagnostica\` nell'indirizzo.`,
        ''
    );
    L.push('## Un fotogramma di superficie', '');
    L.push(
        '| Vista | Grafica | Tempo medio | 95° percentile | Peggiore | Chiamate di disegno (media / massimo) | Triangoli (massimo) | Istanze (massimo) |'
    );
    L.push('|---|---|---|---|---|---|---|---|');
    for (const v of Object.keys(VIEWS))
        for (const q of QUALITIES) {
            const list = sel(q, v);
            L.push(
                `| ${VIEWS[v]} | ${QUALITY_NAMES[q]} | ${dec(mean(list.map(r => r.ms.mean)), 2)} ms | ${dec(
                    percentile(
                        list.flatMap(r => r.times),
                        0.95
                    ),
                    2
                )} ms | ${dec(Math.max(...list.map(r => r.ms.worst)), 1)} ms | ${int(mean(list.map(r => r.draws.mean)))} / ${int(Math.max(...list.map(r => r.draws.max)))} | ${mega(Math.max(...list.map(r => r.triangles.max)))} | ${int(Math.max(...list.map(r => r.instances.max)))} |`
            );
        }
    L.push('');
    const hs = sel('high', 'stazioni'),
        he = sel('high', 'esploratore'),
        all = results,
        slow = worst(all, r => r.ms.mean),
        heavy = worst(all, r => r.triangles.max),
        busy = worst(all, r => r.draws.max);
    L.push(
        `Il tempo medio è la media sui pianeti del tempo medio di ciascuno; il 95° percentile e il peggiore riguardano i singoli fotogrammi. Il pianeta più lento da preparare è ${name(slow.index)}, con ${dec(slow.ms.mean, 2)} ms in media (${VIEWS[slow.view]}, ${QUALITY_NAMES[slow.quality]}); il più ricco di triangoli è ${name(heavy.index)}, con ${mega(heavy.triangles.max)}, e quello con più chiamate di disegno ${name(busy.index)}, con ${int(busy.draws.max)}. ` +
            `Con il dettaglio alto la preparazione richiede in media ${dec(mean(hs.map(r => r.ms.mean)), 2)} ms con la camera delle stazioni, ${dec(mean(he.map(r => r.ms.mean)), 2)} ms con l'esploratore e ${dec(mean(sel('high', 'lontano').map(r => r.ms.mean)), 2)} ms con il rover lontano, su 16,7 ms di un fotogramma a 60 al secondo. In corsa l'esploratore sposta la camera e gli individui si ridistribuiscono fra i due livelli di dettaglio ogni 6 unità; dalla 1.70.0 il terreno segue la camera, e il rover a 10 m/s ricostruisce la griglia più fine ogni 2 unità, cioè circa tre volte al secondo, calcolando soltanto le file di punti nuove. Dalla 1.71.0 ogni punto fuori dal quadrato delle stazioni somma le forme dei biomi vicini, e le rocce dei biomi si rigenerano quando la camera entra in un nuovo gruppo di 64 unità; dalla 1.72.0 negli stessi gruppi nascono le piante e gli animali della zona, che si aggiungono alle istanze delle loro specie. Dalla 1.73.0 i siti della zona entro 1050 unità dalla camera hanno un modello semplificato, costruito uno per fotogramma a partire dal più vicino, e quello dettagliato entro 200 unità. Dalla 1.74.0 lo stesso vale per i luoghi rari, e i modelli semplificati di siti e luoghi rari di ogni quarto della zona sono uniti in una sola mesh: costano al più quattro chiamate di disegno, più una per ogni modello dettagliato entro 70 unità dalla camera.`,
        ''
    );
    L.push(
        `Le impostazioni più leggere disegnano sette o quattro individui su dieci e avvicinano i modelli dettagliati alla camera, quindi riducono i triangoli e le istanze; le chiamate di disegno cambiano poco, perché ogni specie, ogni tipo di edificio e ogni figura di abitanti è una chiamata con istanze per livello. I limiti controllati dai test per un fotogramma di superficie sono ${int(BUDGET.draws)} chiamate di disegno, ${mega(BUDGET.triangles)} di triangoli e ${int(BUDGET.instances)} istanze.`,
        ''
    );
    L.push('## Costruzione di una superficie', '');
    const S = builds.map(b => b.surfaceMs),
        U = builds.map(b => b.uploadMs),
        B = builds.map(b => b.bytes / 2 ** 20),
        big = worst(builds, b => b.bytes),
        long = worst(builds, b => b.surfaceMs + b.uploadMs);
    const Fm = builds.map(b => b.fillMs),
        Ff = builds.map(b => b.fillFrames);
    L.push(
        `Alla prima visita di un pianeta il sito costruisce la superficie dalla carta d'identità (terreno, mari, luoghi, colonia e villaggio, specie) e poi le maglie dei modelli, che carica sulla scheda grafica. Le ultime 3 superfici visitate restano in memoria: tornando su una di esse il sito rifà le maglie e riusa la superficie. Dalla 1.77.0 le tre griglie esterne del terreno, oltre 256 unità dal centro della vista, si costruiscono nei fotogrammi seguenti, ${GROUND_MS} ms per fotogramma: da ${int(Math.min(...Ff))} a ${int(Math.max(...Ff))} fotogrammi, in mediana ${int(median(Ff))}.`,
        ''
    );
    L.push('| Fase | Minimo | Mediana | Massimo |', '|---|---|---|---|');
    L.push(`| Superficie dalla carta | ${int(Math.min(...S))} ms | ${int(median(S))} ms | ${int(Math.max(...S))} ms |`);
    L.push(`| Maglie dei modelli | ${int(Math.min(...U))} ms | ${int(median(U))} ms | ${int(Math.max(...U))} ms |`);
    L.push(
        `| Terreno lontano, nei fotogrammi seguenti | ${int(Math.min(...Fm))} ms | ${int(median(Fm))} ms | ${int(Math.max(...Fm))} ms |`
    );
    L.push(
        `| Memoria delle maglie e delle istanze | ${dec(Math.min(...B), 1)} MiB | ${dec(median(B), 1)} MiB | ${dec(Math.max(...B), 1)} MiB |`,
        ''
    );
    L.push(
        `La superficie più lunga da costruire è quella di ${name(long.index)}, con ${int(long.surfaceMs + long.uploadMs)} ms in tutto, la più pesante in memoria quella di ${name(big.index)}, con ${dec(big.bytes / 2 ** 20, 1)} MiB. La memoria conta 4 byte per ogni numero dei vertici e degli indici e 32 byte per ogni istanza. I limiti dei test sono ${int(BUDGET.buildMs)} ms per la costruzione e ${BUDGET.meshMiB} MiB per la memoria di una superficie.`,
        ''
    );
    L.push('## Catalogo dei modelli dei mondi', '');
    L.push(
        `Il catalogo 3D elenca ${int(catalogue.total)} modelli dei mondi, ricavati in ${int(catalogue.listMs)} ms dall'indice \`content/worlds/modelli.json\` e dalle specie delle carte, che la prima volta si calcolano per tutti i pianeti in ${int(speciesMs)} ms; un modello si costruisce quando lo si apre, prima nella versione semplificata e poi in quella dettagliata.`,
        ''
    );
    L.push(
        '| Genere | Modelli | Triangoli, dettaglio (min / mediana / max) | Triangoli, versione semplificata (min / mediana / max) | Costruzione (mediana / max) |',
        '|---|---|---|---|---|'
    );
    for (const [k, n] of Object.entries(KIND_NAMES)) {
        const c = catalogue.by[k];
        if (!c) continue;
        L.push(
            `| ${n} | ${int(c.n)} | ${int(Math.min(...c.t0))} / ${int(median(c.t0))} / ${int(Math.max(...c.t0))} | ${int(Math.min(...c.t1))} / ${int(median(c.t1))} / ${int(Math.max(...c.t1))} | ${dec(median(c.ms), 2)} / ${dec(Math.max(...c.ms), 1)} ms |`
        );
    }
    L.push('');
    L.push('## Esploratore', '');
    L.push(
        `Un passo dell'esploratore in corsa, con il controllo del suolo, delle pendenze, dell'acqua e degli edifici, richiede ${dec(explorer, 1)} µs. Il salto si calcola con una formula esatta: ${dec(jumpOf(1).height * 100, 0)} cm sulla Terra, da ${dec(jumpOf(gravity[1]).height * 100, 0)} a ${dec(jumpOf(gravity[0]).height * 100, 0)} cm sui 125 pianeti.`,
        ''
    );
    L.push('## Pianeti uno per uno', '');
    L.push(
        'Tempo medio di preparazione e chiamate di disegno massime per fotogramma con il dettaglio alto, triangoli massimi e costruzione della superficie.',
        ''
    );
    L.push(
        '| Pianeta | Stazioni | Esploratore | Rover lontano | Triangoli (massimo) | Costruzione |',
        '|---|---|---|---|---|---|'
    );
    for (const r of hs) {
        const e = he.find(x => x.index === r.index),
            f = sel('high', 'lontano').find(x => x.index === r.index),
            b = builds.find(x => x.index === r.index);
        L.push(
            `| ${r.index + 1} | ${dec(r.ms.mean, 2)} ms · ${int(r.draws.max)} | ${dec(e.ms.mean, 2)} ms · ${int(e.draws.max)} | ${dec(f.ms.mean, 2)} ms · ${int(f.draws.max)} | ${mega(Math.max(r.triangles.max, e.triangles.max, f.triangles.max))} | ${b ? int(b.surfaceMs + b.uploadMs) + ' ms' : ''} |`
        );
    }
    L.push('');
    return L.join('\n');
}

if (MAIN) {
    const arg = (k, d) => {
        const i = process.argv.indexOf('--' + k);
        return i > 0 ? process.argv[i + 1] : d;
    };
    const frames = +arg('frames', 60),
        ids = arg('planets', null)?.split(',').map(Number) ?? Array.from({ length: 125 }, (_, i) => i),
        out = arg('out', 'docs/generati/PRESTAZIONI_MONDI.md');
    const machine = `${os.cpus()[0].model.replace(/\s+/g, ' ').trim()}, Node ${process.version}`,
        titles = read('content/catalogue.json').modules.map(m => m.title);
    const t0 = performance.now();
    planetSpecies();
    const speciesMs = performance.now() - t0;
    const ctx = world('high'),
        builds = [],
        results = [];
    // The first frames run while the JavaScript engine is still compiling the code: one surface is drawn at
    // every setting before the measures start.
    for (const q of QUALITIES)
        for (const v of Object.keys(VIEWS)) measureSurface(ctx, ids.at(-1), q, v, { frames: 60 });
    for (const i of ids) {
        builds.push(buildCost(ctx, i));
        for (const q of QUALITIES)
            for (const v of Object.keys(VIEWS)) results.push(measureSurface(ctx, i, q, v, { frames }));
        const r = results.filter(x => x.index === i);
        process.stderr.write(
            `${i} build ${builds.at(-1).surfaceMs.toFixed(0)}+${builds.at(-1).uploadMs.toFixed(0)} ms ${(builds.at(-1).bytes / 2 ** 20).toFixed(1)} MiB · ${r.map(x => x.ms.mean.toFixed(2) + '/' + x.draws.max).join(' ')}\n`
        );
    }
    const catalogue = catalogueCost(),
        explorer = explorerCost(ctx.w);
    const g = planetGenomes().map(x => x.gravity);
    fs.writeFileSync(
        out,
        report({
            frames,
            results,
            builds,
            catalogue,
            explorer,
            machine,
            titles,
            gravity: [Math.min(...g), Math.max(...g)],
            speciesMs
        })
    );
    console.log(`Scritto ${out}: ${results.length} misure su ${ids.length} pianeti`);
}
