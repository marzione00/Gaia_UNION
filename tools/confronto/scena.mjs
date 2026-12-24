/** Registra ogni comando che la scena manda alla scheda grafica: sistemi, orbite, superfici, esplorazione a terra, volo,
 * con la camera, gli oggetti toccabili e i soggetti inquadrati.
 *   node tools/confronto/scena.mjs <cartella dei sorgenti> <file del registro> [parti, separate da virgole] */
import fs from 'node:fs';
import path from 'node:path';
import { impronta, fermaIlCaso, Registro } from './impronta.mjs';

const [, , sorgenti, uscita, scelta] = process.argv,
    calendario = fermaIlCaso(),
    contenuti = path.resolve(import.meta.dirname, '../..'),
    importa = file => import(path.join(sorgenti, 'src', file)),
    leggi = file => JSON.parse(fs.readFileSync(path.join(contenuti, file), 'utf8'));

let orologio = 0;
Object.defineProperty(globalThis, 'performance', { value: { now: () => (orologio += 0.02) }, configurable: true });

const { World } = await importa('scene/world.js'),
    { stars } = await importa('scene/data.js'),
    { systemForPlanet, indicesForSystem } = await importa('scene/systems.js'),
    { newExplorer, freeSpot } = await importa('worlds/explorer.js'),
    { newFlight } = await importa('worlds/flight.js');

const registro = new Registro(uscita),
    scrivi = (nome, ...valori) => registro.scrivi(nome, ...valori.map(v => impronta(v)));

/** Una parte che per certi stati si rifiuta di rispondere deve rifiutarsi allo stesso modo nelle due versioni. */
function prova(nome, f) {
    try {
        scrivi(nome, f());
    } catch (e) {
        registro.scrivi(nome, 'errore', e.message);
    }
}

/* ---------- Una scheda grafica che annota ---------- */

const COMANDI = new Set(
    'makeStars drawEnvironment drawStars renderShadow drawMesh uploadTexture updateMesh drawVolumes drawCosmos drawAtlasMarkers deleteTexture'.split(
        ' '
    )
);

const scheda = {
    w: 1600,
    h: 1000,
    dpr: 1,
    sceneQuality: 'high',
    shadowKey: null,
    starCount: 1e6,
    frameStats: {},
    meshes: new Map(),
    instanceSets: new Map(),
    makeMesh(id, { i }) {
        this.meshes.set(id, { count: i.length });
        return id;
    },
    deleteMesh(id) {
        this.meshes.delete(id);
    },
    makeInstances(id, mesh, dati) {
        this.instanceSets.set(id, { mesh, n: dati.length / 8 });
        return id;
    },
    updateInstances(id, dati) {
        const serie = this.instanceSets.get(id);
        if (serie) serie.n = dati.length / 8;
    },
    deleteInstances(id) {
        this.instanceSets.delete(id);
    }
};

const renderer = new Proxy(scheda, {
    get(t, nome) {
        if (typeof nome === 'symbol' || (nome in t && typeof t[nome] !== 'function')) return t[nome];
        if (!(nome in t) && !COMANDI.has(nome)) return undefined;
        return (...a) => {
            scrivi(nome, ...a);
            return t[nome]?.(...a);
        };
    },
    set(t, nome, valore) {
        if (valore === null || typeof valore !== 'object' || Array.isArray(valore)) scrivi('= ' + String(nome), valore);
        t[nome] = valore;
        return true;
    }
});

/* ---------- La scena ---------- */

const catalogo = leggi('content/catalogue.json'),
    world = new World(renderer, { moon: 'moon', earth: 'earth' }, leggi('assets/scenes/manifest.json').biomes);
world.bindStars(stars(1e6, 554412), catalogo.modules);

const statoDiPartenza = (campi = {}) => ({
    scene: 'galaxy',
    selected: 7,
    system: 1,
    hoveredTarget: null,
    observedBody: null,
    sector: -1,
    node: 0,
    station: 0,
    quality: 1e6,
    graphics: 'high',
    yaw: 0.3,
    pitch: 0.45,
    distance: 60,
    time: 0,
    paused: false,
    lab: 'daisyworld',
    sim: { final: { black: 0.3, white: 0.4 } },
    explore: false,
    exploreEntry: 0,
    exploreTrait: 0,
    exploreFocus: null,
    exploreGoal: null,
    exploreTarget: null,
    exploreBlend: 0,
    region: 'base',
    ...campi
});

const PUNTI = [
    [800, 500],
    [400, 300],
    [1200, 700]
];

function disegna(scena, s, tocca = true) {
    s.scene = scena;
    world.draw(scena, s, catalogo);
    scrivi('CAMERA', world.eye, world.target, world.fov, world.projections);
    if (!tocca) return;
    for (const [x, y] of PUNTI) {
        const p = world.pick(x, y, s);
        scrivi('TOCCO', p && [p.type, p.index, p.point]);
    }
}

const suPianeta = i => statoDiPartenza({ selected: i, system: systemForPlanet(i) });

/* ---------- Le prove ---------- */

function galassia() {
    const s = statoDiPartenza();
    for (let i = 0; i < 30; i++) {
        s.time += 0.1;
        disegna('galaxy', s);
    }
    s.node = 2;
    for (const scena of ['research', 'lab', 'journal'])
        for (let i = 0; i < 4; i++) {
            s.time += 0.1;
            disegna(scena, s);
        }
}

/** Chi segue la camera nel sistema, a partire dal fotogramma indicato. */
const SEGUITI = {
    30: () => ({ kind: 'station', k: 1 }),
    36: () => ({ kind: 'star' }),
    40: () => {
        const nave = world.craft.life?.ships?.[0];
        return nave ? { kind: 'ship', id: nave.id } : null;
    },
    46: () => ({ kind: 'planet', slot: 0 }),
    50: () => null
};

function sistemi() {
    for (const system of [0, 4, 7, 13, 22, 29]) {
        const s = statoDiPartenza({ system, selected: indicesForSystem(system)[0] });
        for (let i = 0; i < 60; i++) {
            s.time += i < 20 ? 0.05 : 7.3;
            calendario.avanti(100);
            renderer.sceneQuality = ['high', 'balanced', 'low'][Math.floor(i / 20)];
            if (i in SEGUITI) s.follow = SEGUITI[i]();
            disegna('system', s, i % 5 === 0);
            if (s.follow && world.followed) prova('SEGUITO', () => world.followSubject(s));
            scrivi('CONTI', world.craftStats);
        }
    }
}

function orbite() {
    for (const i of [0, 7, 33, 61, 99, 124]) {
        const s = suPianeta(i);
        for (let k = 0; k < 25; k++) {
            s.time += 0.4;
            if (k === 15) s.hangar = { pick: 'airone', key: 's06-6' };
            disegna('orbit', s, k % 6 === 0);
        }
    }
}

const SOGGETTI = {
    species: 'species',
    place: 'places',
    settlement: 'settlements',
    site: 'sites',
    rare: 'rares',
    find: 'finds'
};

/** Cammina davanti al primo e all'ultimo soggetto di ogni genere. */
function esplora(s) {
    const suolo = world.explorerEnv?.(),
        [x, z] = freeSpot(2, 2, suolo) || [2, 2];
    Object.assign(s, { explore: true, exploreBlend: 1, avatar: newExplorer(x, z, 0.3, suolo) });
    const { avatar } = s;
    let passo = 0;
    for (const [type, elenco] of Object.entries(SOGGETTI)) {
        const quanti = world.surface[elenco]?.length || 0;
        for (const index of quanti ? [0, quanti - 1] : []) {
            s.exploreTarget = { type, index };
            s.time += 0.35;
            calendario.avanti(200);
            avatar.x += 9;
            avatar.z += 5;
            avatar.boosting = passo % 3 === 0;
            s.scanTarget = passo % 2 ? [avatar.x + 3, avatar.y, avatar.z] : null;
            s.scanPulse =
                passo % 4 === 1 ? { x: avatar.x, y: avatar.y, z: avatar.z, t: calendario.adesso() - 600 } : null;
            disegna('surface', s);
            prova('VICINO', () => world.nearest([avatar.x, avatar.y, avatar.z]));
            passo++;
        }
    }
    for (const k of ['meteo', null, 0, 1]) {
        s.groundFollow = { k };
        for (const metodo of ['groundSubject', 'weatherSubject']) prova(metodo, () => world[metodo](k, s));
    }
    s.groundFollow = null;
}

const SEGNALI = [
    { type: 'place', index: 0, x: 4, y: 1, z: 6, read: 0, total: 3, done: false, position: [4, 1, 6] },
    { type: 'site', index: 0, x: 40, y: 1, z: 16, read: 3, total: 3, done: true, position: [40, 1, 16] }
];

function sorvola(s) {
    const gruppo = valore => ({ data: new Float32Array(16).fill(valore), count: 2 });
    Object.assign(s, {
        explore: false,
        flight: {
            F: newFlight(20, 140, 30, 0.4),
            focus: [30, 40],
            over: 20,
            leaving: false,
            next: null,
            wantLand: false
        },
        flightBeacons: { key: 'fari', site: gruppo(3), rare: gruppo(4), hidden: gruppo(5) }
    });
    for (const [k, quota] of [20, 60, 120, 300, 800, 1500].entries()) {
        s.time += 0.3;
        Object.assign(s.flight, { over: quota, focus: [30 + k * 70, 40] });
        prova('VOLO', () => disegna('surface', s, k % 3 === 0));
    }
}

function superfici() {
    renderer.sceneQuality = 'high';
    for (const i of [7, 0, 33, 61, 99]) {
        const s = suPianeta(i);
        for (let k = 0; k < 12; k++) {
            s.time += 0.7;
            calendario.avanti(300);
            s.station = k % 4;
            disegna('surface', s, k % 4 === 0);
        }
        esplora(s);
        s.moduleSignals = SEGNALI;
        for (let k = 0; k < 3; k++) {
            s.time += 0.2;
            prova('SEGNALI', () => disegna('surface', s, false));
        }
        s.moduleSignals = [];
        sorvola(s);
    }
}

const PARTI = { galassia, sistemi, orbite, superfici };

for (const parte of scelta ? scelta.split(',') : Object.keys(PARTI)) PARTI[parte]();
console.log(registro.righe, 'righe');
process.exit(0);
