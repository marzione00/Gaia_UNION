/** Problems in steps. */
import { plain, slug, words } from './shared.js';

// ---------- Steps: a problem solved one decision at a time ----------
export function validateSteps(a) {
    if (!plain(a) || a.kind !== 'steps' || !Array.isArray(a.problems) || a.problems.length < 1 || a.problems.length > 6)
        throw Error('Problemi non validi');
    const seen = new Set();
    for (const pr of a.problems) {
        if (
            !plain(pr) ||
            !slug(pr.id) ||
            seen.has(pr.id) ||
            !words(pr.title, 60) ||
            !words(pr.text, 600) ||
            !words(pr.explain, 700)
        )
            throw Error('Problema non valido: ' + pr?.id);
        seen.add(pr.id);
        if (!Number.isInteger(pr.maxErrors) || pr.maxErrors < 0 || pr.maxErrors > 5)
            throw Error('Soglia non valida: ' + pr.id);
        if (!Array.isArray(pr.steps) || pr.steps.length < 2 || pr.steps.length > 6)
            throw Error('Passi non validi: ' + pr.id);
        for (const st of pr.steps) {
            if (
                !plain(st) ||
                !words(st.prompt, 300) ||
                !words(st.result, 240) ||
                !Array.isArray(st.options) ||
                st.options.length < 2 ||
                st.options.length > 4
            )
                throw Error('Passo non valido: ' + pr.id);
            if (
                st.options.some(o => !plain(o) || !words(o.text, 90) || !words(o.feedback, 400)) ||
                new Set(st.options.map(o => o.text)).size !== st.options.length
            )
                throw Error('Opzioni non valide: ' + pr.id);
            if (!Number.isInteger(st.correct) || st.correct < 0 || st.correct >= st.options.length)
                throw Error('Risposta non valida: ' + pr.id);
        }
    }
    if (!Number.isInteger(a.goal) || a.goal < 1 || a.goal > a.problems.length) throw Error('Obiettivo non valido');
    return a;
}

export function checkStep(problem, index, choice) {
    const st = problem.steps[index];
    if (!st || !Number.isInteger(choice) || choice < 0 || choice >= st.options.length) throw Error('Scelta non valida');
    return { ok: choice === st.correct, message: st.options[choice].feedback };
}
