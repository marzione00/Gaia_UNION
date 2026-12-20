// The console of the simulations (2.1.0): it turns the buffer of src/quiz/terminale.js into rows of a monospaced
// grid and draws them. The logic of the commands lives in terminale.js and knows nothing of the canvas; here there
// is no state, so the same rows can be measured in a test.
import { wrapLines } from './testo.js';
import { PROMPT, remaining, current, num } from './terminale.js';

export const MONO = 'mono';
/** The colour of each tone of line, resolved against the palette of the site by the caller. */
export const TONE = { out: 'muted', cmd: 'cyan', ask: 'pale', opt: 'pale', good: 'lime', bad: 'red', note: 'amber', title: 'cyan' };
/** The width of one character of the monospaced face, measured once against the atlas. */
export const advance = R => R.textWidth('M', MONO) || 9.031;
export const LINE = 20;

/** The buffer broken into rows of at most `cols` characters, oldest first, each keeping the tone of its line. */
export function layout(lines, cols) {
    const rows = [];
    for (const l of lines) for (const t of wrapLines(l.text, Math.max(8, cols))) rows.push({ text: t, tone: l.tone, answer: l.answer, question: l.question });
    return rows;
}

/** The rows on screen: the last `height` of them, climbing by `scroll` rows towards the beginning. */
export function visible(rows, height, scroll = 0) {
    const h = Math.max(1, height), top = Math.max(0, rows.length - h - Math.max(0, scroll));
    return rows.slice(top, top + h);
}

/** How far back the buffer can be scrolled, in rows. */
export function maxScroll(rows, height) { return Math.max(0, rows.length - Math.max(1, height)); }

/** The line above the prompt: scope, position in the simulation and time left. On a narrow grid it says the same
 * in fewer words, since the line is one and the console does not wrap it. */
export function status(t, now = Date.now(), cols = 80) {
    const stretta = cols < 52;
    if (!t.run || t.run.ended) return t.report
        ? (stretta ? `esito ${num(t.report.centesimi)}/100 · SIM o RIPASSA` : `esito ${num(t.report.centesimi)}/100 · ${t.report.scope} · SIM per una nuova prova · REVIEW per gli errori`)
        : (stretta ? `SIM comincia · ${t.avanzati ? 'avanzati inclusi' : 'solo base'}` : `nessuna simulazione in corso · SIM per cominciare · ${t.avanzati ? 'argomenti avanzati inclusi' : 'soltanto argomenti di base'}`);
    const s = remaining(t, now), mm = String(Math.floor(s / 60)).padStart(2, '0'), ss = String(s % 60).padStart(2, '0');
    const q = current(t), date = Object.keys(t.run.answers).length, n = Math.min(t.run.index + 1, t.run.questions.length);
    if (stretta) return `${n}/${t.run.questions.length} · date ${date} · ${mm}:${ss}`;
    return `${t.run.scope} · quesito ${n}/${t.run.questions.length} · date ${date} · ${mm}:${ss}${q ? ' · ' + q.difficulty : ''}`;
}

/** The commands of the keyboard offered as buttons, so a telephone needs no keyboard (2.1.0). */
export function keys(t) {
    if (!t.run || t.run.ended) return [['SIM', 'SIM matematica'], ['AMBITI', 'SCOPES'], [t.avanzati ? 'SOLO BASE' : 'AVANZATI', 'AVANZATI'], ['AIUTO', 'HELP'], ...(t.report ? [['RIPASSA', 'REVIEW'], ['ESITO', 'LAST']] : [])];
    return [['A', 'A'], ['B', 'B'], ['C', 'C'], ['D', 'D'], ['E', 'E'], ['SALTA', 'SKIP'], ['INDIETRO', 'BACK'], ['CONSEGNA', 'STOP']];
}

/** Draws the console inside the rectangle, with the prompt and the typed line at the bottom. */
export function paint(R, C, color, rect, t, { input = '', caret = true, scroll = 0, now = Date.now() } = {}) {
    const ch = advance(R), pad = 14;
    const cols = Math.max(20, Math.floor((rect.w - pad * 2) / ch));
    const body = rect.h - pad * 2 - LINE * 2;
    const height = Math.max(1, Math.floor(body / LINE));
    const rows = layout(t.lines, cols);
    R.roundRect(rect.x, rect.y, rect.w, rect.h, 10, color('#050f1c', .92), color('#8ab8ff', .32), 1);
    const shown = visible(rows, height, scroll);
    // The rectangles of the alternatives on screen, which the page turns into buttons (2.1.0).
    const scelte = [];
    shown.forEach((r, i) => {
        const y = rect.y + pad + i * LINE;
        R.text(r.text, rect.x + pad, y, MONO, C[TONE[r.tone]] || C.pale);
        if (!r.answer) return;
        // Un'alternativa lunga occupa più righe: resta un solo rettangolo, così è un solo pulsante.
        const ultima = scelte.at(-1);
        if (ultima && ultima.answer === r.answer && ultima.question === r.question && Math.abs(ultima.y + ultima.h - (y - 3)) < 2) ultima.h += LINE;
        else scelte.push({ answer: r.answer, question: r.question, x: rect.x + 6, y: y - 3, w: rect.w - 12, h: LINE });
    });
    const sy = rect.y + pad + height * LINE;
    R.text(status(t, now, cols).slice(0, cols), rect.x + pad, sy, MONO, C.muted);
    const line = `${PROMPT} ${input}${caret ? '_' : ' '}`;
    R.text(line.slice(-cols), rect.x + pad, sy + LINE, MONO, C.lime);
    return { cols, height, rows: rows.length, maxScroll: maxScroll(rows, height), scelte };
}
