/** Parametric templates of the multiple choice questions (2.1.0). A template declares its parameters, the guards
 * that keep the numbers clean, the expression of the answer, an independent expression that verifies it, and the
 * expression of each wrong value with the error it comes from. From one template a seed draws a concrete question,
 * so a simulation never repeats the same numbers and the reserve of questions is as large as the parameters allow.
 *
 * The expressions use the engine of the modules (`evaluate` in src/moduli/moduli.js), already tested: the same
 * syntax, the same functions. The text of a question carries placeholders `{{expr}}` and `{{expr|n}}`, with `n`
 * decimals, plus `{{frac(a,b)}}` for a fraction reduced to lowest terms.
 *
 * The order of the five options is drawn too, so the correct answer falls on each letter with the same frequency
 * and no hand balancing is needed. */
import { evaluate } from '../moduli/moduli.js';
import { inglese } from '../lingua.js';
import { risolvi, controlla as controllaFigura } from './figura.js';

export const OPTIONS = ['A', 'B', 'C', 'D', 'E'];
export const DIFFICULTIES = ['base', 'media', 'alta'];
/** How many draws a template may try before it is declared too tight. */
export const TRIES = 4000;
/** How close two values may be and still count as the same option. */
const SAME = 1e-9;

/** A deterministic generator of numbers from a seed, so the same seed gives the same question. */
export function random(seed) {
    let a = seed >>> 0;
    return () => {
        a = (a + 0x6d2b79f5) >>> 0;
        let t = a;
        t = Math.imul(t ^ (t >>> 15), 1 | t);
        t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}
/** The seed of a question: the identifier of the template mixed with the seed of the simulation. */
export function seedOf(id, seed) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < id.length; i++) {
        h ^= id.charCodeAt(i);
        h = Math.imul(h, 16777619) >>> 0;
    }
    h ^= seed >>> 0;
    h = Math.imul(h, 16777619) >>> 0;
    return h >>> 0;
}
const gcd = (a, b) => {
    a = Math.abs(a);
    b = Math.abs(b);
    while (b) {
        [a, b] = [b, a % b];
    }
    return a || 1;
};
/** A fraction in lowest terms, as TeX; an integer denominator of one leaves the numerator alone. */
export function frac(a, b) {
    if (!Number.isInteger(a) || !Number.isInteger(b) || b === 0)
        throw Error(`frac(${a},${b}) richiede interi con denominatore diverso da zero`);
    const s = b < 0 ? -1 : 1,
        g = gcd(a, b),
        p = (s * a) / g,
        q = Math.abs(b) / g;
    if (q === 1) return String(p);
    // The sign goes in front of the fraction, where a reader expects it, instead of inside the numerator.
    return (p < 0 ? '-' : '') + `\\dfrac{${Math.abs(p)}}{${q}}`;
}
/** A number in Italian, with `digits` decimals when asked and the comma as separator. */
export function number(v, digits = null) {
    if (digits === null && Number.isInteger(v)) return String(v);
    const s = digits === null ? String(Math.round(v * 1e6) / 1e6) : v.toFixed(digits);
    return s.replace('.', ',');
}
/** In inglese «a» diventa «an» davanti a un numero che si legge con una vocale: 8, 11, 18 e gli ottanta (3.0.0). */
export function articoliInglesi(s) {
    return s.replace(/(^|[^\p{L}])(an?) (\\\(\s*)?(\d+)(?!\d)/giu, (tutto, prima, art, apre = '', n) => {
        const an = /^8/.test(n) || /^1[18]$/.test(n);
        return `${prima}${art[0]}${an ? 'n' : ''} ${apre}${n}`;
    });
}
// Articles before a drawn number agree with how the number is read: «l’8%», «dell’11%», «lo 0,5%».
const ELISI = { il: 'l’', al: 'all’', del: 'dell’', dal: 'dall’', nel: 'nell’', sul: 'sull’' };
const ZERO = { il: 'lo', al: 'allo', del: 'dello', dal: 'dallo', nel: 'nello', sul: 'sullo' };
export function articles(s) {
    if (inglese) return articoliInglesi(s);
    return s.replace(
        /(^|[^\p{L}])(il|al|del|dal|nel|sul) (\\\(\s*)(\d+(?:,\d+)?)(?!\d|,\d|\\,\d|\\ \d|\s\d)/giu,
        (all, pre, art, open, n) => {
            const low = art.toLowerCase(),
                cap = art[0] !== low[0];
            const up = w => (cap ? w[0].toUpperCase() + w.slice(1) : w);
            if (/^0(,|$)/.test(n)) return `${pre}${up(ZERO[low])} ${open}${n}`;
            if (/^8/.test(n) || /^1{1,2}(,|$)/.test(n)) return `${pre}${up(ELISI[low])}${open}${n}`;
            return all;
        }
    );
}
/** Fills the placeholders of a text with the values of a draw. */
export function fill(text, vars) {
    return articles(
        String(text).replace(/\{\{([^}|{]+)(?:\|(-?\d+))?\}\}/g, (_, expr, digits) => {
            const e = expr.trim(),
                m = e.match(/^frac\(([^,]+),(.+)\)$/),
                sg = e.match(/^sign\((.+)\)$/);
            if (m) return frac(Math.round(evaluate(m[1], vars)), Math.round(evaluate(m[2], vars)));
            // «sign(expr)» writes the value with its sign always in front, so a coefficient joins a formula cleanly.
            if (sg) {
                const v = evaluate(sg[1], vars);
                if (!Number.isFinite(v)) throw Error(`Segnaposto non finito «${e}»`);
                return (
                    (v < 0 ? '-' : '+') +
                    number(Math.abs(v), digits === undefined || digits === null ? null : Number(digits))
                );
            }
            const v = evaluate(e, vars);
            if (!Number.isFinite(v)) throw Error(`Segnaposto non finito «${e}»`);
            return number(v, digits === undefined || digits === null ? null : Number(digits));
        })
    );
}

/** Checks the shape of a template, or throws with the first problem. */
export function checkTemplate(t, concepts = null) {
    const w = `Modello ${t.id}: `;
    if (!/^[a-z][\w-]{3,40}$/.test(t.id || '')) throw Error(w + 'identificativo non valido');
    for (const k of ['topic', 'prompt', 'answer', 'check', 'explanation'])
        if (typeof t[k] !== 'string' || !t[k].trim()) throw Error(w + `campo «${k}» mancante`);
    // The concepts tie a template to the editorial card of its unit, as the modules are tied to it.
    if (!Array.isArray(t.concepts) || !t.concepts.length || t.concepts.some(c => typeof c !== 'string' || !c.trim()))
        throw Error(w + 'concetti mancanti');
    if (concepts && t.concepts.some(c => !concepts.includes(c)))
        throw Error(w + 'concetto estraneo alla carta: ' + t.concepts.find(c => !concepts.includes(c)));
    if (!DIFFICULTIES.includes(t.difficulty)) throw Error(w + 'difficoltà non valida');
    if (!Number.isInteger(t.seconds) || t.seconds < 30 || t.seconds > 300)
        throw Error(w + 'tempo fuori da 30-300 secondi');
    if (!Array.isArray(t.vars) || !t.vars.length) throw Error(w + 'nessun parametro');
    for (const v of t.vars) {
        if (!/^[A-Za-z_]\w*$/.test(v.name || '')) throw Error(w + 'nome di parametro non valido');
        if (Array.isArray(v.values)) {
            if (!v.values.length || v.values.some(x => !Number.isFinite(x)))
                throw Error(w + `valori di «${v.name}» non validi`);
        } else if (!Number.isFinite(v.from) || !Number.isFinite(v.to) || v.from > v.to)
            throw Error(w + `intervallo di «${v.name}» non valido`);
    }
    if (t.guards && (!Array.isArray(t.guards) || t.guards.some(g => typeof g !== 'string')))
        throw Error(w + 'vincoli non validi');
    // 2.7.0: a template may carry a figure drawn from the same parameters (src/quiz/figura.js).
    if (t.figura)
        try {
            controllaFigura(t.figura);
        } catch (e) {
            throw Error(w + e.message, { cause: e });
        }
    // A template offers either computed values («format» with four distractors) or written alternatives («choices»).
    if (t.choices) {
        if (t.format || t.distractors) throw Error(w + 'con «choices» non servono «format» e «distractors»');
        if (!Array.isArray(t.choices) || t.choices.length !== OPTIONS.length)
            throw Error(w + 'cinque alternative attese');
        if (t.choices.filter(c => c.correct).length !== 1) throw Error(w + 'una sola alternativa corretta');
        for (const c of t.choices) {
            if (typeof c.text !== 'string' || !c.text.trim()) throw Error(w + 'alternativa senza testo');
            if (!c.correct && (typeof c.why !== 'string' || c.why.length < 20))
                throw Error(w + 'alternativa errata senza spiegazione');
        }
    } else {
        if (!Array.isArray(t.distractors) || t.distractors.length !== 4) throw Error(w + 'quattro distrattori attesi');
        for (const d of t.distractors) {
            if (typeof d.value !== 'string' || !d.value.trim()) throw Error(w + 'distrattore senza valore');
            if (typeof d.why !== 'string' || d.why.length < 20) throw Error(w + 'distrattore senza spiegazione');
        }
        if (typeof t.format !== 'string' || !t.format.trim()) throw Error(w + 'campo «format» mancante');
    }
    return true;
}

/** One draw of the parameters, with the guards applied; null when this draw is to be discarded. */
function attempt(t, rnd) {
    const vars = {};
    for (const v of t.vars) {
        if (Array.isArray(v.values)) vars[v.name] = v.values[Math.floor(rnd() * v.values.length)];
        else {
            const step = v.step || 1,
                n = Math.floor((v.to - v.from) / step) + 1;
            vars[v.name] = v.from + step * Math.floor(rnd() * n);
        }
    }
    for (const g of t.guards || []) {
        const v = evaluate(g, vars);
        if (!Number.isFinite(v) || v === 0) return null;
    }
    const answer = evaluate(t.answer, vars);
    if (!Number.isFinite(answer)) return null;
    const all = { ...vars, risposta: answer };
    // The verification is independent of the formula of the answer: it must vanish on it.
    const residue = evaluate(t.check, all);
    if (!Number.isFinite(residue) || Math.abs(residue) > 1e-6)
        throw Error(`Modello ${t.id}: la verifica vale ${residue} invece di zero`);
    if (t.choices) {
        // The written alternatives only need their placeholders to resolve and to stay distinct.
        let texts;
        try {
            texts = t.choices.map(c => fill(c.text, all));
        } catch {
            return null;
        }
        if (new Set(texts.map(x => x.trim())).size !== texts.length) return null;
        return { vars: all, answer, texts };
    }
    const wrong = t.distractors.map(d => ({ value: evaluate(d.value, all), why: d.why }));
    if (wrong.some(x => !Number.isFinite(x.value))) return null;
    // When the answer is a whole number the wrong values are whole numbers too: a lone decimal among integers
    // would be recognised as wrong without doing the exercise.
    if (Number.isInteger(answer) && wrong.some(x => !Number.isInteger(x.value))) return null;
    const values = [answer, ...wrong.map(x => x.value)];
    for (let i = 0; i < values.length; i++)
        for (let j = i + 1; j < values.length; j++) if (Math.abs(values[i] - values[j]) < SAME) return null;
    // The printed options must differ too: a format with few decimals can write two distinct values the same way.
    let shown;
    try {
        shown = values.map(v => fill(t.format, { ...all, valore: v }));
    } catch {
        return null;
    }
    if (new Set(shown.map(x => x.trim())).size !== shown.length) return null;
    return { vars: all, answer, wrong };
}

/** Draws a concrete question from a template and a seed, in the shape the pages of the site read. */
export function drawQuestion(t, seed) {
    const rnd = random(seedOf(t.id, seed));
    let got = null;
    for (let i = 0; i < TRIES && !got; i++) got = attempt(t, rnd);
    if (!got) throw Error(`Modello ${t.id}: nessuna estrazione valida in ${TRIES} tentativi`);
    const { vars, answer, wrong, texts } = got;
    const entries = texts
        ? t.choices.map((c, i) =>
              c.correct ? { text: texts[i], correct: true } : { text: texts[i], why: fill(c.why, vars) }
          )
        : [
              { text: fill(t.format, { ...vars, valore: answer }), correct: true },
              ...wrong.map(x => ({ text: fill(t.format, { ...vars, valore: x.value }), why: fill(x.why, vars) }))
          ];
    // The order of the options is drawn, so the correct answer falls on every letter with the same frequency.
    for (let i = entries.length - 1; i > 0; i--) {
        const j = Math.floor(rnd() * (i + 1));
        [entries[i], entries[j]] = [entries[j], entries[i]];
    }
    const options = entries.map((e, i) => ({ id: OPTIONS[i], text: e.text }));
    const correctOptionId = OPTIONS[entries.findIndex(e => e.correct)];
    const distractors = {};
    entries.forEach((e, i) => {
        if (!e.correct) distractors[OPTIONS[i]] = e.why;
    });
    return {
        id: `${t.id}-${seed}`,
        template: t.id,
        prompt: fill(t.prompt, vars),
        options,
        correctOptionId,
        explanation: fill(t.explanation, vars),
        distractors,
        topic: t.topic,
        difficulty: t.difficulty,
        seconds: t.seconds,
        ...(t.figura ? { figura: risolvi(t.figura, vars, fill) } : {})
    };
}

/** How many distinct questions a template can produce: the parameter combinations that pass the guards, counted
 * over the whole space when it is small enough and estimated from a sample when it is not. */
export function reserveOf(t, cap = 20000) {
    const sizes = t.vars.map(v =>
        Array.isArray(v.values) ? v.values.length : Math.floor((v.to - v.from) / (v.step || 1)) + 1
    );
    const space = sizes.reduce((a, b) => a * b, 1);
    if (space <= cap) {
        let ok = 0;
        const walk = (i, vars) => {
            if (i === t.vars.length) {
                for (const g of t.guards || []) {
                    const v = evaluate(g, vars);
                    if (!Number.isFinite(v) || v === 0) return;
                }
                const answer = evaluate(t.answer, vars);
                if (!Number.isFinite(answer)) return;
                const all = { ...vars, risposta: answer };
                if (t.choices) {
                    let texts;
                    try {
                        texts = t.choices.map(c => fill(c.text, all));
                    } catch {
                        return;
                    }
                    if (new Set(texts.map(x => x.trim())).size === texts.length) ok++;
                    return;
                }
                const values = [answer, ...t.distractors.map(d => evaluate(d.value, all))];
                if (values.some(v => !Number.isFinite(v))) return;
                if (Number.isInteger(answer) && values.slice(1).some(v => !Number.isInteger(v))) return;
                for (let a = 0; a < values.length; a++)
                    for (let b = a + 1; b < values.length; b++) if (Math.abs(values[a] - values[b]) < SAME) return;
                let shown;
                try {
                    shown = values.map(v => fill(t.format, { ...all, valore: v }));
                } catch {
                    return;
                }
                if (new Set(shown.map(x => x.trim())).size !== shown.length) return;
                ok++;
                return;
            }
            const v = t.vars[i],
                list = Array.isArray(v.values)
                    ? v.values
                    : Array.from({ length: sizes[i] }, (_, k) => v.from + (v.step || 1) * k);
            for (const x of list) walk(i + 1, { ...vars, [v.name]: x });
        };
        walk(0, {});
        return { space, valid: ok, exact: true };
    }
    let ok = 0;
    const rnd = random(seedOf(t.id, 7));
    const N = 2000;
    for (let i = 0; i < N; i++) {
        try {
            if (attempt(t, rnd)) ok++;
        } catch {
            throw Error(`Modello ${t.id}: verifica fallita durante la stima`);
        }
    }
    return { space, valid: Math.round((space * ok) / N), exact: false };
}
