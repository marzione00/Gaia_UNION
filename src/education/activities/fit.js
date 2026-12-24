/** A model to fit to the data. */
import { descriptor, MODEL_IDS, parameters, value } from '../../models/curriculum.js';
import { num, plain, slug, words } from './shared.js';

// ---------- Fit: adjust the parameters of a model until it passes through the data ----------
const near = (a, b) => Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(a), Math.abs(b));

const onGrid = (c, v) =>
    Number.isFinite(v) &&
    v >= c.min - 1e-12 &&
    v <= c.max + 1e-12 &&
    near(Math.round((v - c.min) / c.step) * c.step + c.min, v);

/** The measured points of a round: the model at the hidden parameters plus the declared fixed deviations. */
export function fitData(round) {
    return round.x.map((x, i) => ({ x, y: value(round.model, x, round.hidden) + round.noise[i] }));
}

export function fitError(round, p) {
    const pts = fitData(round);
    let sum = 0;
    for (const q of pts) {
        const y = value(round.model, q.x, p);
        if (y === null) return Infinity;
        sum += (y - q.y) ** 2;
    }
    return Math.sqrt(sum / pts.length);
}

/** Starting parameters: fixed ones at their hidden value, adjustable ones away from it. */
export function fitStart(round) {
    const p = { ...round.hidden },
        m = descriptor(round.model);
    for (const key of round.fit) {
        const c = m.controls.find(c => c.key === key);
        p[key] = near(c.value, round.hidden[key]) ? (near(c.min, round.hidden[key]) ? c.max : c.min) : c.value;
    }
    return parameters(round.model, p);
}

export function fitStep(round, p, key, dir) {
    const c = descriptor(round.model).controls.find(c => c.key === key);
    if (!c || !round.fit.includes(key) || ![-1, 1].includes(dir)) throw Error('Parametro non regolabile');
    const v = Math.min(c.max, Math.max(c.min, Number((p[key] + dir * c.step).toPrecision(12))));
    return parameters(round.model, { ...p, [key]: v });
}

export function validateFit(a) {
    if (!plain(a) || a.kind !== 'fit' || !Array.isArray(a.rounds) || a.rounds.length < 1 || a.rounds.length > 6)
        throw Error('Serie di dati non valide');
    const seen = new Set();
    for (const r of a.rounds) {
        if (
            !plain(r) ||
            !slug(r.id) ||
            seen.has(r.id) ||
            !words(r.title, 60) ||
            !words(r.prompt, 400) ||
            !words(r.explain, 700) ||
            !MODEL_IDS.includes(r.model)
        )
            throw Error('Serie di dati non valida: ' + r?.id);
        seen.add(r.id);
        const m = descriptor(r.model);
        if (
            !Array.isArray(r.x) ||
            r.x.length < 4 ||
            r.x.length > 12 ||
            !Array.isArray(r.noise) ||
            r.noise.length !== r.x.length ||
            r.noise.some(n => !Number.isFinite(n))
        )
            throw Error('Punti non validi: ' + r.id);
        if (
            r.x.some(
                x => !Number.isFinite(x) || x < m.domain[0] || x > m.domain[1] || (m.discrete && !Number.isInteger(x))
            )
        )
            throw Error('Ascisse fuori dominio: ' + r.id);
        if (!plain(r.hidden) || m.controls.some(c => !onGrid(c, r.hidden[c.key])))
            throw Error('Parametri nascosti non validi: ' + r.id);
        parameters(r.model, r.hidden);
        if (
            !Array.isArray(r.fit) ||
            r.fit.length < 1 ||
            r.fit.length > 2 ||
            new Set(r.fit).size !== r.fit.length ||
            r.fit.some(k => !m.controls.some(c => c.key === k))
        )
            throw Error('Parametri da regolare non validi: ' + r.id);
        if (fitData(r).some(q => !Number.isFinite(q.y))) throw Error('Dati non finiti: ' + r.id);
    }
    if (!Number.isInteger(a.goal) || a.goal < 1 || a.goal > a.rounds.length) throw Error('Obiettivo non valido');
    return a;
}

const fitLabel = (round, key) => descriptor(round.model).controls.find(c => c.key === key).label;

/** attempts: number of earlier checks on this round; after two, the message suggests a direction. */
export function checkFit(round, p, attempts = 0) {
    const err = fitError(round, p),
        best = fitError(round, round.hidden),
        fmtErr = x => num(x, 3);
    if (round.fit.every(k => near(p[k], round.hidden[k])))
        return {
            ok: true,
            error: err,
            message: `Esatto: scarto quadratico medio ${fmtErr(err)}, dovuto solo alla dispersione delle misure. ${round.explain}`
        };
    let message = `Non ancora: lo scarto quadratico medio è ${fmtErr(err)}; con i parametri migliori scende a ${fmtErr(best)}.`;
    if (attempts >= 2) {
        for (const key of round.fit) {
            if (near(p[key], round.hidden[key])) continue;
            const up = fitError(round, fitStep(round, p, key, 1)),
                down = fitError(round, fitStep(round, p, key, -1));
            message += ` Suggerimento: lo scarto diminuisce ${up < down ? 'aumentando' : 'diminuendo'} «${fitLabel(round, key)}».`;
            break;
        }
    }
    return { ok: false, error: err, message };
}
