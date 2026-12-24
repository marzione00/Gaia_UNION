/** Prepares the landing surfaces and the places of their zones away from the drawing loop (1.81.0). In a browser
 * the jobs of src/worlds/zone-jobs.js run in a module worker (src/worlds/zone-worker.js) and their results arrive
 * with the buffers transferred: the surface of a planet is asked while its orbit is on screen, so the landing
 * finds it made, and the models of the sites, rare places and minor places are asked one at a time as the camera
 * comes near them. Two jobs are at the worker at once, the surfaces before the models. Without workers (Node
 * tests, a browser that refuses module workers, or after a worker error) nothing is asked and the World builds
 * everything on the main thread, as before. */
const clock = () => globalThis.performance?.now() ?? Date.now();

export class ZoneFactory {
    /** `spawn`, for the tests, makes an object with the interface of a Worker. */
    constructor({ worker = typeof Worker === 'function', spawn = null } = {}) {
        this.queue = [];
        this.busy = new Map();
        this.done = new Map();
        this.failed = new Set();
        this.generation = 0;
        this.worker = null;
        this.stats = { jobs: 0, worker: false, ms: 0, worst: 0, failed: 0, wait: 0 };
        if (worker || spawn) this.start(spawn);
    }
    start(spawn) {
        try {
            const w = spawn ? spawn() : new Worker(new URL('./zone-worker.js', import.meta.url), { type: 'module' });
            w.onmessage = ({ data }) => this.receive(data);
            w.onerror = e => {
                e?.preventDefault?.();
                this.stop();
            };
            this.worker = w;
            this.stats.worker = true;
        } catch {
            this.worker = null;
        }
    }
    /** Back to the main thread: the jobs asked are dropped, and the World builds what it still needs itself. */
    stop() {
        this.worker?.terminate?.();
        this.worker = null;
        this.stats.worker = false;
        this.queue.length = 0;
        this.busy.clear();
    }
    has(key) {
        return this.done.has(key) || this.busy.has(key) || this.failed.has(key) || this.queue.some(j => j.key === key);
    }
    pending() {
        return this.queue.length + this.busy.size;
    }
    /** Ask for the surface of planet `index` with the first `eager` grids of its ground; true if it is on its way. */
    wantSurface(index, eager) {
        const key = 'surface:' + index;
        if (!this.worker || this.failed.has(key)) return false;
        if (!this.has(key))
            this.queue.unshift({ key, kind: 'surface', index, eager, generation: this.generation, asked: clock() });
        return true;
    }
    /** The surface of planet `index`, handed over once; null while it is still being made or if it was never asked. */
    takeSurface(index) {
        const key = 'surface:' + index,
            r = this.done.get(key);
        if (!r) return null;
        this.done.delete(key);
        return r.result;
    }
    /** Ask for the model of a place of the zone of planet `index` (`type` site, rare or find, `j` its place in its
     * list, `level` 0 near or 1 far); `slot` is the place of the feature in the list of the World. Since 1.96.0 the
     * zone may be that of a wild region of the planet (`region`, src/worlds/globe.js). */
    wantModel(index, type, j, level, slot, region = null) {
        const key = region ? `model:${index}:${region}:${type}:${j}:${level}` : `model:${index}:${type}:${j}:${level}`;
        if (!this.worker || this.has(key)) return false;
        this.queue.push({
            key,
            kind: 'model',
            index,
            region,
            type,
            j,
            level,
            slot,
            generation: this.generation,
            asked: clock()
        });
        return true;
    }
    /** The models of planet `index` (and region) arrived since the last call: { job, result } or { job, error }. */
    takeModels(index, region = null) {
        const out = [];
        for (const [key, r] of this.done)
            if (r.job.kind === 'model' && r.job.index === index && (r.job.region || null) === region) {
                out.push(r);
                this.done.delete(key);
            }
        return out;
    }
    /** Ask for the region `id` of planet `index` with its ground round `focus` (1.96.0); true if it is on its way.
     * The regions come before the models, after the surfaces. */
    wantRegion(index, id, focus, finest = 0) {
        const key = `region:${index}:${id}:${Math.round(focus[0])}:${Math.round(focus[1])}:${finest}`;
        if (!this.worker || this.failed.has(key)) return null;
        if (!this.has(key)) {
            const at = this.queue.findIndex(j => j.kind !== 'surface');
            this.queue.splice(at < 0 ? this.queue.length : at, 0, {
                key,
                kind: 'region',
                index,
                id,
                focus: [...focus],
                finest,
                generation: this.generation,
                asked: clock()
            });
        }
        return key;
    }
    /** The region asked with `key`, handed over once; null while it is still being made. */
    takeRegion(key) {
        const r = this.done.get(key);
        if (!r) return null;
        this.done.delete(key);
        return r.result;
    }
    failedRegion(key) {
        return this.failed.has(key);
    }
    /** Keeps only the work for planet `index`: the other jobs are dropped, and those at the worker are discarded
     * when they arrive. */
    forget(index) {
        this.generation++;
        this.queue = this.queue.filter(j => j.index === index);
        for (const j of this.queue) j.generation = this.generation;
        for (const j of this.busy.values()) if (j.index === index) j.generation = this.generation;
        for (const [key, r] of this.done) if (r.job.index !== index) this.done.delete(key);
    }
    /** Sends the next jobs to the worker; called once a frame. */
    pump() {
        while (this.worker && this.busy.size < 2 && this.queue.length) {
            const job = this.queue.shift();
            this.busy.set(job.key, job);
            this.worker.postMessage(job);
        }
    }
    receive(data) {
        const job = this.busy.get(data.key);
        if (!job) return;
        this.busy.delete(data.key);
        if (data.error) {
            this.failed.add(data.key);
            this.stats.failed++;
            if (job.generation === this.generation && job.kind === 'model')
                this.done.set(data.key, { job, error: data.error });
            return;
        }
        if (job.generation === this.generation) this.done.set(data.key, { job, result: data.result });
        const s = this.stats;
        s.jobs++;
        s.ms += data.ms;
        s.worst = Math.max(s.worst, data.ms);
        s.wait = Math.max(s.wait, clock() - job.asked);
    }
}
