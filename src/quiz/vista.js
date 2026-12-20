// The console of the simulations (2.1.0): it turns the buffer of src/quiz/terminale.js into rows of a monospaced
// grid and draws them. The logic of the commands lives in terminale.js and knows nothing of the canvas; here there
// is no state, so the same rows can be measured in a test.
import { wrapLines } from './testo.js';
import { PROMPT, trascorso, current, num } from './terminale.js';
import { scopeLabel } from './simulazione.js';
import { celle } from './pioggia.js';

/** Two monospaced sizes: the small one fits a telephone, the large one is what a wide screen reads. */
export const MONO = 'mono';
export const MONO_LARGE = 'mono2';
export const face = width => (width >= 760 ? MONO_LARGE : MONO);
/** The colour of each tone of line, resolved against the palette of the site by the caller. */
export const TONE = { out: 'muted', cmd: 'cyan', ask: 'pale', opt: 'pale', good: 'lime', bad: 'red', note: 'amber', title: 'cyan' };
/** The width of one character of the monospaced face, measured against the atlas. */
export const advance = (R, style = MONO) => R.textWidth('M', style) || (style === MONO_LARGE ? 10.839 : 9.031);
export const lineHeight = style => (style === MONO_LARGE ? 25 : 21);
export const LINE = 21;
/** A line reads badly past about a hundred characters, so the grid stops there however wide the panel is. */
export const MAX_COLS = 104;
/** Caratteri al secondo della scrittura a macchina. */
export const VELOCITA = 1400;

/** The buffer broken into rows of at most `cols` characters, oldest first, each keeping the marks of its line. */
export function layout(lines, cols) {
    const rows = [];
    for (const l of lines) {
        const pezzi = wrapLines(l.text, Math.max(8, cols));
        pezzi.forEach((t, i) => rows.push({ text: t, tone: l.tone, answer: l.answer, question: l.question, head: l.head, esito: l.esito, first: i === 0 }));
    }
    return rows;
}

/** The rows on screen: the last `height` of them, climbing by `scroll` rows towards the beginning. */
export function visible(rows, height, scroll = 0) {
    const h = Math.max(1, height), top = Math.max(0, rows.length - h - Math.max(0, scroll));
    return rows.slice(top, top + h);
}

/** How far back the buffer can be scrolled, in rows. */
export function maxScroll(rows, height) { return Math.max(0, rows.length - Math.max(1, height)); }

/**
 * Where the question on screen begins and ends among the visible rows: from the last heading of that question to
 * its last row. The band drawn around it is what tells the reader where to look.
 */
export function band(shown, id) {
    if (!id) return null;
    let start = -1, end = -1;
    shown.forEach((r, i) => {
        if (r.question !== id) return;
        if (r.head && r.first) { start = i; end = i; return; }
        if (start >= 0) end = i;
    });
    return start >= 0 && end >= start ? { start, end } : null;
}

/**
 * The heading of the console: where the prova stands, in the pieces the drawing places itself. With `cols` the two
 * pieces are shortened until they fit side by side, since a narrow panel would otherwise overlap them.
 */
export function heading(t, now = Date.now(), cols = MAX_COLS) {
    const stringa = (left, right, breve) => {
        if (left.length + right.length + 3 <= cols) return { left, right };
        if (breve.length + right.length + 3 <= cols) return { left: breve, right };
        return { left: '', right: right.length <= cols ? right : right.slice(0, cols) };
    };
    if (!t.run || t.run.ended) {
        const esito = t.report ? `esito ${num(t.report.centesimi)}/100 · ${scopeLabel(t.report.scope, true)}` : 'nessuna prova in corso';
        const breve = t.report ? `esito ${num(t.report.centesimi)}/100` : 'nessuna prova';
        return { ...stringa(esito, t.avanzati ? 'avanzati inclusi' : 'solo argomenti di base', breve), quota: 1, tempo: null };
    }
    const q = current(t), tot = t.run.questions.length, n = Math.min(t.run.index + 1, tot);
    // 2.2.0: il cronometro conta quanto dura la prova e la barra dice a che punto è, perché non c'è una scadenza.
    const s = trascorso(t, now), ore = Math.floor(s / 3600), mm = String(ore ? Math.floor(s / 60) % 60 : Math.floor(s / 60)).padStart(2, '0'), ss = String(s % 60).padStart(2, '0') , orologio = (ore ? ore + ':' : '') + mm + ':' + ss;
    const lungo = `quesito ${n}/${tot} · risposte ${Object.keys(t.run.answers).length} · ${orologio}`;
    const corto = `${n}/${tot} · ${orologio}`;
    const nome = scopeLabel(t.run.scope, true), sinistra = `${nome}${q ? ' · ' + q.topic : ''}`;
    const scelta = sinistra.length + lungo.length + 3 <= cols ? stringa(sinistra, lungo, nome) : stringa(sinistra, corto, nome);
    return { ...scelta, quota: Math.max(0, Math.min(1, n / tot)), tempo: s };
}

/** The same heading in one line, for a narrow screen and for whoever wants it in one piece. */
export function status(t, now = Date.now(), cols = 80) {
    const h = heading(t, now, cols);
    return h.left ? `${h.left} · ${h.right}` : h.right;
}

/** The commands of the keyboard offered as buttons, so a telephone needs no keyboard (2.1.0). */
export function keys(t) {
    // 2.3.0: il primo pulsante apre la scelta, dove si prende una disciplina e dentro di essa le unità.
    if (!t.run || t.run.ended) return [['SCEGLI LA PROVA', 'SCEGLI'], [t.avanzati ? 'SOLO BASE' : 'AVANZATI', 'AVANZATI'], ['AIUTO', 'HELP'], ...(t.report ? [['RIPASSA', 'REVIEW'], ['ESITO', 'LAST']] : [])];
    return [['A', 'A'], ['B', 'B'], ['C', 'C'], ['D', 'D'], ['E', 'E'], ['SALTA', 'SKIP'], ['INDIETRO', 'BACK'], ['CONSEGNA', 'STOP']];
}

/**
 * Draws the console inside the rectangle: a heading with the clock, the register, the question on screen inside its
 * own band with a chip for each alternative, and the prompt at the bottom.
 */
export function paint(R, C, color, rect, t, { input = '', caret = true, scroll = 0, now = Date.now(), answered = null, pioggia = null, svela = null } = {}) {
    const style = face(rect.w), ch = advance(R, style), riga = lineHeight(style);
    const pad = style === MONO_LARGE ? 20 : 12;
    const testa = style === MONO_LARGE ? 40 : 34;
    const chip = Math.round(riga * .84), gutter = chip + 10;
    const cols = Math.max(20, Math.min(MAX_COLS, Math.floor((rect.w - pad * 2 - gutter) / ch)));
    const height = Math.max(1, Math.floor((rect.h - pad * 2 - testa - riga * 1.7) / riga));
    const rows = layout(t.lines, cols);
    const shown = visible(rows, height, scroll);
    const q = current(t);
    const fuoco = band(shown, q?.id);
    const x0 = rect.x + pad + gutter, y0 = rect.y + pad + testa;
    const velato = c => [c[0], c[1], c[2], (c[3] ?? 1) * .5];

    // Il pannello: fondo scuro, bordo tenue, intestazione in una striscia più chiara.
    R.roundRect(rect.x, rect.y, rect.w, rect.h, 12, color('#030c12', .96), color('#8ab8ff', .26), 1);
    // Le righe di scansione: un velo che ricorda uno schermo a fosfori.
    for (let y = rect.y + testa + 3; y < rect.y + rect.h - 2; y += 4) R.roundRect(rect.x + 1, y, rect.w - 2, 1, 0, color('#000000', .2));
    R.roundRect(rect.x + 1, rect.y + 1, rect.w - 2, testa - 1, 11, color('#0c1c2e', .92));
    const h = heading(t, now, cols);
    const ty = rect.y + (testa - riga) / 2;
    // Un pallino segnala che una prova è in corso, come la spia di una registrazione.
    const corsa = t.run && !t.run.ended;
    if (corsa) R.roundRect(rect.x + pad, ty + riga / 2 - 3, 6, 6, 3, Math.floor(now / 600) % 2 ? C.red : color('#ff9c8a', .35));
    if (h.left) R.text(h.left.slice(0, cols), rect.x + pad + (corsa ? 12 : 0), ty, style, C.cyan);
    const tintaDestra = h.tempo !== null && h.tempo < 60 ? C.red : C.muted;
    // Senza la parte di sinistra la riga di stato si appoggia al bordo sinistro, per non lasciare un vuoto.
    if (h.left) R.text(h.right, rect.x + rect.w - pad, ty, style, tintaDestra, { align: 'right' });
    else R.text(h.right, rect.x + pad + (corsa ? 12 : 0), ty, style, tintaDestra);
    if (h.tempo !== null) {
        const bx = rect.x + 1, by = rect.y + testa - 2, bw = rect.w - 2;
        R.roundRect(bx, by, bw, 3, 1.5, color('#0c1c2e', .95));
        R.roundRect(bx, by, Math.max(3, bw * h.quota), 3, 1.5, C.cyan);
    }

    // Il referto della prova sta dentro la sua cornice, verde o ambra secondo la valutazione.
    const esiti = shown.map((r, i) => (r.esito ? i : -1)).filter(i => i >= 0);
    if (esiti.length) {
        const a0 = esiti[0], b0 = esiti.at(-1), buono = t.report && t.report.centesimi >= 60;
        // La cornice si chiude sopra la riga seguente, quindi il bordo non taglia il testo che viene dopo il referto.
        R.roundRect(rect.x + pad / 2, y0 + a0 * riga - 5, rect.w - pad, (b0 - a0 + 1) * riga + 1, 8, color(buono ? '#0b2a20' : '#2a1a10', .7), buono ? C.lime : C.amber, 1);
    }

    // Il quesito sullo schermo sta dentro una fascia, con una barra di colore a sinistra.
    if (fuoco) {
        const fy = y0 + fuoco.start * riga - 5, fh = (fuoco.end - fuoco.start + 1) * riga + 9;
        R.roundRect(rect.x + pad / 2, fy, rect.w - pad, fh, 8, color('#102539', .66));
        R.roundRect(rect.x + pad / 2, fy, 3, fh, 1.5, C.cyan);
    }

    // La pioggia di glifi cade negli spazi vuoti della console: mai sopra una riga scritta, mai dentro la fascia
    // del quesito, così resta scenografica senza togliere leggibilità (2.2.0).
    if (pioggia) {
        const occupato = shown.map(r => r.text.length + 2);
        for (const c of celle(pioggia, Math.round(cols * 2.4))) {
            if (c.y >= shown.length) continue;
            if (fuoco && c.y >= fuoco.start && c.y <= fuoco.end) continue;
            if (c.x < (occupato[c.y] ?? 0)) continue;
            const y = y0 + c.y * riga;
            if (y < y0 - riga || y > rect.y + rect.h - riga) continue;
            R.text(c.ch, x0 + c.x * ch, y, style, color('#4dffa8', c.vita > .92 ? .55 : .22 * c.vita));
        }
    }

    // Le righe: quelle scritte prima del quesito in corso restano in secondo piano.
    const scelte = [];
    // La scrittura a macchina: dalla riga `svela.righe` in poi il testo compare al ritmo di VELOCITA caratteri
    // al secondo, e la console dice quando ha finito (2.2.0).
    let budget = svela ? Math.max(0, (now - svela.da) / 1000 * VELOCITA) : Infinity;
    let finito = true;
    shown.forEach((r, i) => {
        const y = y0 + i * riga, dietro = fuoco && i < fuoco.start;
        const tinta = C[TONE[r.tone]] || C.pale;
        const indice = rows.length - shown.length + i;
        if (svela && indice >= svela.righe) {
            if (budget <= 0) { finito = false; return; }
            const quanti = Math.min(r.text.length, Math.floor(budget));
            budget -= r.text.length + 1;
            if (quanti) R.text(r.text.slice(0, quanti), x0, y, style, tinta);
            if (quanti < r.text.length) {
                R.roundRect(x0 + quanti * ch + 1, y + 2, Math.max(2, ch * .62), riga * .76, 1, C.lime);
                finito = false;
                return;
            }
            return;
        }
        R.text(r.text, x0, y, style, dietro ? velato(tinta) : tinta);
        if (!r.answer) return;
        const ultima = scelte.at(-1);
        if (ultima && ultima.answer === r.answer && ultima.question === r.question && Math.abs(ultima.y + ultima.h - (y - 3)) < 2) { ultima.h += riga; return; }
        scelte.push({ answer: r.answer, question: r.question, x: rect.x + pad / 2, y: y - 3, w: rect.w - pad, h: riga, chipX: rect.x + pad + 2, chipY: y, chip, viva: r.question === q?.id });
    });
    // Le pastiglie delle lettere stanno nel margine, disegnate dopo il testo.
    for (const s of scelte) {
        const scelta = s.viva && answered === s.answer;
        R.roundRect(s.chipX, s.chipY - 1, s.chip, s.chip, 6, scelta ? C.lime : color('#13263a', s.viva ? .95 : .45), s.viva && !scelta ? color('#8ab8ff', .5) : null, 1);
        R.text(s.answer, s.chipX + s.chip / 2, s.chipY - 1 + (s.chip - riga) / 2, style, scelta ? color('#04121b') : s.viva ? C.pale : C.dim, { align: 'center' });
    }

    // Il prompt, in basso, con il cursore che lampeggia.
    const py = y0 + height * riga + riga * .35;
    R.text(PROMPT, rect.x + pad, py, style, C.lime);
    const x1 = rect.x + pad + (PROMPT.length + 1) * ch;
    const scritto = String(input).slice(-(cols - PROMPT.length - 2));
    R.text(scritto, x1, py, style, C.pale);
    // Il cursore è un rettangolo disegnato, così nessun carattere deve esistere nell'atlante per rappresentarlo.
    if (caret) R.roundRect(x1 + scritto.length * ch + 1, py + 2, Math.max(2, ch * .62), riga * .76, 1, C.lime);
    return { cols, height, rows: rows.length, maxScroll: maxScroll(rows, height), scelte, style, riga, testa, finito };
}
