/** Pure, deterministic teaching models. No network, dynamic evaluation or render state.
 * Inputs/outputs use the units in each descriptor. A null output is a domain gap.
 * These are declared idealisations, not measurements of the fictional planets.
 *
 * Each unit has one model, in the file of its discipline under curriculum/:
 *   formula          the formula as the page shows it
 *   xLabel, xUnit    quantity and unit on the horizontal axis; yLabel, yUnit on the vertical one
 *   domain           interval of x
 *   controls         one or two parameters (A and B of curriculum/parts.js)
 *   fn(x, p)         the value of y for the parameters p, or null outside the domain of the formula
 *   fixture          a pair [x, y] with the first values of the parameters, checked by the tests
 *   kind             'curve' unless the unit says otherwise; discrete: true when x takes only whole values */
import { biologyModels } from './curriculum/biology.js';
import { chemistryModels } from './curriculum/chemistry.js';
import { mathematicsModels } from './curriculum/mathematics.js';
import { physicsModels } from './curriculum/physics.js';

export const MODEL_VERSION = '1.0.0';

const complete = ([id, model]) => [id, Object.freeze({ id, kind: 'curve', discrete: false, ...model })];
export const MODELS = Object.freeze(
    Object.fromEntries(
        [mathematicsModels, physicsModels, chemistryModels, biologyModels].flatMap(Object.entries).map(complete)
    )
);

export function descriptor(id) {
    const m = Object.hasOwn(MODELS, id) ? MODELS[id] : null;
    if (!m) throw new RangeError('Modello sconosciuto: ' + id);
    return m;
}
export function defaults(id) {
    return Object.fromEntries(descriptor(id).controls.map(c => [c.key, c.value]));
}
const integerControls = new Set([
    'math-c10:a',
    'biology-14:a',
    'chemistry-04:a',
    'chemistry-05:a',
    'chemistry-23:b',
    'physics-25:a',
    'biology-10:a'
]);
export function validParameters(id, p) {
    return (
        !!p &&
        typeof p === 'object' &&
        !Array.isArray(p) &&
        descriptor(id).controls.every(
            c =>
                typeof p[c.key] === 'number' &&
                Number.isFinite(p[c.key]) &&
                p[c.key] >= c.min &&
                p[c.key] <= c.max &&
                (!integerControls.has(id + ':' + c.key) || Number.isInteger(p[c.key]))
        )
    );
}

export function parameters(id, p) {
    if (!validParameters(id, p)) throw new RangeError('Parametri fuori dominio: ' + id);
    return Object.fromEntries(descriptor(id).controls.map(c => [c.key, p[c.key]]));
}
export function parameterKey(id, p) {
    return (
        id +
        '|' +
        descriptor(id)
            .controls.map(c => `${c.key}:${p[c.key]}`)
            .join('|')
    );
}
export function value(id, x, p = defaults(id)) {
    const m = descriptor(id);
    parameters(id, p);
    if (
        !Number.isFinite(x) ||
        x < m.domain[0] - 1e-10 ||
        x > m.domain[1] + 1e-10 ||
        (m.discrete && !Number.isInteger(x))
    )
        return null;
    const y = m.fn(x, p);
    return typeof y === 'number' && Number.isFinite(y) ? y : null;
}
export function samples(id, p = defaults(id), count = 121) {
    const m = descriptor(id);
    parameters(id, p);
    if (!Number.isInteger(count) || count < 2 || count > 1001) throw new RangeError('Campioni non validi');
    if (m.discrete) {
        const size = m.domain[1] - m.domain[0] + 1;
        const step = Math.max(1, Math.ceil(size / count));
        const xs = [];
        for (let x = m.domain[0]; x <= m.domain[1]; x += step) xs.push(x);
        if (xs.at(-1) !== m.domain[1]) xs.push(m.domain[1]);
        return xs.map(x => ({ x, y: value(id, x, p) }));
    }
    return Array.from({ length: count }, (_, i) => {
        const x = m.domain[0] + ((m.domain[1] - m.domain[0]) * i) / (count - 1);
        return { x, y: value(id, x, p) };
    });
}
export function probePoints(id) {
    const m = descriptor(id),
        a = m.domain[0],
        d = m.domain[1] - a;
    return [0.25, 0.5].map(f => (m.discrete ? Math.round(a + d * f) : a + d * f));
}
export function trend(id, p) {
    const [x0, x1] = probePoints(id),
        y0 = value(id, x0, p),
        y1 = value(id, x1, p);
    if (y0 === null || y1 === null) return 'undefined';
    const scale = Math.max(
            Number.MIN_VALUE,
            ...samples(id, p, 17)
                .filter(q => q.y !== null)
                .map(q => Math.abs(q.y)),
            Math.abs(y0),
            Math.abs(y1)
        ),
        e = 1e-10 * scale;
    return Math.abs(y1 - y0) <= e ? 'constant' : y1 > y0 ? 'increases' : 'decreases';
}
export const MODEL_IDS = Object.freeze(Object.keys(MODELS));
