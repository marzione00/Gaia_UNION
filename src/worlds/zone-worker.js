// Module worker of src/worlds/zone-factory.js (1.81.0): runs one job of the zone per message (the surface of a
// planet, or the model of one of its places) and sends the result back with its buffers transferred, so the
// drawing loop only takes finished data.
import '../compat.js';
import { runJob, movable } from './zone-jobs.js';

self.onmessage = ({ data }) => {
    const t = performance.now();
    try {
        const result = runJob(data);
        self.postMessage({ key: data.key, result, ms: performance.now() - t }, movable(result));
    } catch (e) {
        self.postMessage({ key: data.key, error: String(e?.message || e) });
    }
};
