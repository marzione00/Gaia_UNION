// Measured wait of the main thread when the explorer lands (1.81.0): the surface of a planet opened with
// everything made on the main thread, as up to the 1.80.0, and opened with the worker of the zone
// (src/worlds/zone-factory.js), which makes the surface while the orbit is on screen and then the models of the
// places as the camera comes near them. The World draws over the counter of scripts/documenti/prestazioni.mjs, so the clock
// gives the time the main thread spends, without the upload to the graphics card. Node has no module workers
// here: the worker is an object with the interface of a Worker that runs the jobs of src/worlds/zone-jobs.js
// between the frames and outside the clock; the clock counts the copy of each result into the main thread,
// made with structuredClone and the buffers transferred, as postMessage does. Usage:
//   node scripts/documenti/arrivo.mjs [--planets 0,10,20] [--frames 240] [--out docs/generati/ARRIVO.md]
// tests/mondi/arrivo.test.mjs checks the file.
import fs from 'node:fs';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import { performance } from 'node:perf_hooks';

const MAIN = process.argv[1] === fileURLToPath(import.meta.url);
const { world } = await import('./prestazioni-mondi.mjs');
const { ZoneFactory } = await import('../../src/worlds/zone-factory.js');
const { runJob, movable } = await import('../../src/worlds/zone-jobs.js');
const { GROUND_EAGER, ZONE_ASK } = await import('../../src/scene/world/constants.js');

/** Planets of the measure, one every ten, and frames drawn after each landing. */
export const PLANETS = Object.freeze(Array.from({ length: 13 }, (_, k) => k * 10)),
    FRAMES = 240;
/** A frame over SLOW milliseconds is a visible jerk at 60 frames a second (two frames lost). */
export const SLOW = 33;
const tick = () => new Promise(r => setImmediate(r));
const median = list => {
    const s = [...list].sort((a, b) => a - b);
    return s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2;
};

/** An object with the interface of a Worker running the jobs of the zone between the frames. `log` collects, for
 * each result, the time of the job (off the main thread) and the time of its copy into the main thread. */
export function inlineWorker(log) {
    const w = { onmessage: null, terminate() {} };
    w.postMessage = job =>
        setImmediate(() => {
            let t = performance.now();
            const result = runJob(job),
                work = performance.now() - t;
            t = performance.now();
            const data = structuredClone({ key: job.key, result, ms: work }, { transfer: movable(result) }),
                copy = performance.now() - t;
            log.push({ kind: job.kind, work, copy });
            w.onmessage({ data });
        });
    return w;
}
/** Landing on planet `i` of the World `ctx`: the time to open the surface, and the frames after it at the camera of
 * the stations. With `log` the World has the inline worker, and the surface is asked first, as in the orbit. */
export async function landing(ctx, i, { frames = FRAMES, log = null } = {}) {
    const { R, w } = ctx;
    w.planetCache?.delete(i);
    w.uploadedPlanet = null;
    let copy = 0;
    if (log) {
        const n = log.length;
        w.prefetchPlanet(i);
        w.zones.pump();
        for (let k = 0; k < 200 && !w.zones.done.has('surface:' + i); k++) await tick();
        copy = log.slice(n).reduce((a, r) => a + r.copy, 0);
    }
    const t = performance.now();
    w.activatePlanet(i);
    const open = performance.now() - t,
        made = w.madeAhead;
    const s = {
            scene: 'surface',
            selected: i,
            time: 30,
            yaw: 0,
            pitch: 0.45,
            distance: 22,
            paused: false,
            lastFrameMs: 1000 / 60
        },
        ms = [],
        n0 = log?.length || 0;
    w.cameraScene = null;
    w.vp = null;
    for (let k = 0; k < frames; k++) {
        const t0 = performance.now();
        R.begin();
        w.draw('surface', s, { modules: [] });
        ms.push(performance.now() - t0);
        s.time += 1 / 60;
        if (log) await tick();
    }
    const models = log ? log.slice(n0).filter(r => r.kind === 'model') : [];
    return {
        index: i,
        made,
        copy,
        open,
        wait: copy + open,
        worst: Math.max(...ms),
        slow: ms.filter(x => x > SLOW).length,
        models: models.length,
        modelCopy: models.reduce((a, r) => Math.max(a, r.copy), 0),
        modelWork: models.reduce((a, r) => Math.max(a, r.work), 0)
    };
}
/** Both landings on every planet of `planets`, each mode on its own World, opened once on another planet first. */
export async function measure({ planets = PLANETS, frames = FRAMES } = {}) {
    const main = world('high'),
        worker = world('high'),
        log = [];
    main.w.zones = new ZoneFactory({ worker: false });
    worker.w.zones = new ZoneFactory({ spawn: () => inlineWorker(log) });
    main.w.activatePlanet(1);
    worker.w.activatePlanet(1);
    const rows = [];
    for (const i of planets) {
        const a = await landing(main, i, { frames }),
            n = log.length,
            b = await landing(worker, i, { frames, log });
        rows.push({
            index: i,
            main: a,
            worker: b,
            surfaceWork: log.slice(n).find(r => r.kind === 'surface')?.work ?? null
        });
        if (MAIN) console.error(`pianeta ${i + 1}: ${a.wait.toFixed(0)} ms → ${b.wait.toFixed(0)} ms`);
    }
    return rows;
}
const ms = x => Math.round(x).toLocaleString('it-IT') + ' ms',
    ms1 = x => x.toFixed(1).replace('.', ',') + ' ms';
/** How many of `all` frames last more than SLOW milliseconds, in words. */
const over = (n, all) =>
    n === 0
        ? `nessuno dei ${all} fotogrammi supera ${SLOW} ms`
        : n === 1
          ? `1 fotogramma su ${all} supera ${SLOW} ms`
          : `${n} fotogrammi su ${all} superano ${SLOW} ms`;
/** The row of planet r in the table. */
export function arrivalRow(r) {
    const a = r.main,
        b = r.worker;
    return `| ${r.index + 1} | ${ms(a.wait)} | ${ms1(a.worst)} | ${a.slow} | ${ms(b.copy)} | ${ms(b.open)} | ${ms1(b.worst)} | ${b.slow} | ${ms(r.surfaceWork)} | ${b.models} |`;
}
/** The text of docs/generati/ARRIVO.md from the rows of measure. */
export function arrivalDoc(rows, { frames = FRAMES, date = new Date().toISOString().slice(0, 10) } = {}) {
    const A = rows.map(r => r.main),
        B = rows.map(r => r.worker),
        range = (list, f) => `da ${ms(Math.min(...list.map(f)))} a ${ms(Math.max(...list.map(f)))}`;
    const slowA = A.reduce((n, a) => n + a.slow, 0),
        slowB = B.reduce((n, b) => n + b.slow, 0),
        all = rows.length * frames;
    return `# Arrivo sulla superficie

Questo file è generato da \`node scripts/documenti/arrivo.mjs\`; \`tests/mondi/arrivo.test.mjs\` ne controlla la forma e la coerenza. Misura il ${date}, Node.js ${process.versions.node}, ${os.cpus().length} processori ${os.cpus()[0]?.model?.trim() || ''}.

Dalla 1.81.0 la superficie di un pianeta si prepara in un worker del browser, un secondo thread accanto a quello che disegna la scena. Il worker riceve la richiesta mentre sullo schermo c'è l'orbita del pianeta e costruisce la superficie con la zona, le prime ${GROUND_EAGER} griglie del terreno attorno alla vista delle stazioni e le maglie delle specie, degli edifici, degli abitanti, dei lampioni e delle condotte della colonia e del rover. All'atterraggio il thread principale riceve questi dati con i buffer trasferiti, senza copiarli, e carica le maglie. Dopo l'atterraggio il worker costruisce anche i modelli dei siti, dei luoghi rari e dei luoghi minori via via che la camera si avvicina, al più ${ZONE_ASK} lavori fra quelli in corso e quelli in coda. Senza worker, come nei test in Node o in un browser che li rifiuta, tutto si costruisce sul thread principale come fino alla 1.80.0.

La misura apre ${rows.length} superfici, un pianeta ogni dieci, nei due modi, e disegna ${frames} fotogrammi dopo ciascun atterraggio con la camera delle stazioni. L'orologio conta il tempo del thread principale, esclusi il caricamento delle maglie sulla scheda grafica e il lavoro svolto nel worker. In Node il worker è un oggetto con la stessa interfaccia, che esegue i lavori fra un fotogramma e l'altro, fuori dall'orologio; l'orologio conta la ricezione dei risultati, fatta con \`structuredClone\` e i buffer trasferiti come in \`postMessage\`.

Senza worker il thread principale si ferma all'atterraggio ${range(A, a => a.wait)}, in mediana ${ms(median(A.map(a => a.wait)))}, e nei fotogrammi seguenti ${over(slowA, all)}; il peggiore dura ${ms1(Math.max(...A.map(a => a.worst)))}. Con il worker la ricezione e l'apertura della superficie richiedono ${range(B, b => b.wait)}, in mediana ${ms(median(B.map(b => b.wait)))}, e ${over(slowB, all)}; il peggiore dura ${ms1(Math.max(...B.map(b => b.worst)))}. Il worker impiega ${range(rows, r => r.surfaceWork)} per una superficie, in mediana ${ms(median(rows.map(r => r.surfaceWork)))}, e la ricezione di un modello richiede al più ${ms1(Math.max(...B.map(b => b.modelCopy)))}.

| Pianeta | Senza worker: attesa | Peggior fotogramma | Oltre ${SLOW} ms | Con il worker: ricezione | Apertura | Peggior fotogramma | Oltre ${SLOW} ms | Superficie nel worker | Modelli ricevuti |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
${rows.map(arrivalRow).join('\n')}
`;
}
if (MAIN) {
    const arg = name => {
        const k = process.argv.indexOf('--' + name);
        return k > 0 ? process.argv[k + 1] : null;
    };
    const planets = arg('planets') ? arg('planets').split(',').map(Number) : PLANETS,
        frames = Number(arg('frames') || FRAMES),
        out = arg('out') || 'docs/generati/ARRIVO.md';
    const rows = await measure({ planets, frames });
    fs.writeFileSync(
        out.startsWith('/') ? out : new URL('../../' + out, import.meta.url),
        arrivalDoc(rows, { frames })
    );
    console.log(`${out}: ${rows.length} pianeti`);
}
