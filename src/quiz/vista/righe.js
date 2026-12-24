/** Le righe della console: caratteri, larghezze, che cosa si vede, le barre. */
import { scopeLabel } from '../simulazione.js';
import { current, num, trascorso } from '../terminale/registro.js';
import { wrapLines } from '../testo.js';

/** Two monospaced sizes: the small one fits a telephone, the large one is what a wide screen reads. */
export const MONO = 'mono';

export const MONO_LARGE = 'mono2';

export const face = width => (width >= 760 ? MONO_LARGE : MONO);

/** The colour of each tone of line, resolved against the palette of the site by the caller. */
export const TONE = {
    out: 'muted',
    cmd: 'cyan',
    ask: 'pale',
    opt: 'pale',
    good: 'lime',
    bad: 'red',
    note: 'amber',
    title: 'cyan'
};

/** The width of one character of the monospaced face, measured against the atlas. */
export const advance = (R, style = MONO) => R.textWidth('M', style) || (style === MONO_LARGE ? 10.839 : 9.031);

export const lineHeight = style => (style === MONO_LARGE ? 25 : 21);

export const LINE = 21;

/** A line reads badly past about a hundred characters, so the grid stops there however wide the panel is. */
export const MAX_COLS = 104;

/** Caratteri al secondo della scrittura a macchina. */
export const VELOCITA = 1400;

/** Una riga del buffer spezzata nelle righe della griglia, ciascuna con i segni della sua riga. */
function spezza(l, cols, rows) {
    if (l.figura) return; // la figura si vede nel suo riquadro; la descrizione resta nel registro per chi la ascolta
    const pezzi = wrapLines(l.text, Math.max(8, cols));
    pezzi.forEach((t, i) =>
        rows.push({
            text: t,
            tone: l.tone,
            studia: l.studia,
            elenco: l.elenco,
            answer: l.answer,
            question: l.question,
            head: l.head,
            esito: l.esito,
            first: i === 0
        })
    );
}

// 2.5.0: il registro tiene una sessione intera, migliaia di righe; la console le spezza una volta sola e a ogni
// fotogramma aggiunge soltanto quelle arrivate dopo.
let memoria = null;

/** The buffer broken into rows of at most `cols` characters, oldest first, each keeping the marks of its line. */
export function layout(lines, cols) {
    const m = memoria;
    if (
        m &&
        m.lines === lines &&
        m.cols === cols &&
        lines.length >= m.n &&
        lines[0] === m.prima &&
        (!m.n || lines[m.n - 1] === m.ultima)
    ) {
        for (let i = m.n; i < lines.length; i++) spezza(lines[i], cols, m.rows);
    } else {
        memoria = { lines, cols, rows: [] };
        for (const l of lines) spezza(l, cols, memoria.rows);
    }
    Object.assign(memoria, { n: lines.length, prima: lines[0], ultima: lines.at(-1) });
    return memoria.rows;
}

/** The rows on screen: the last `height` of them, climbing by `scroll` rows towards the beginning. */
export function visible(rows, height, scroll = 0) {
    const h = Math.max(1, height),
        top = Math.max(0, rows.length - h - Math.max(0, scroll));
    return rows.slice(top, top + h);
}

/** How far back the buffer can be scrolled, in rows. */
export function maxScroll(rows, height) {
    return Math.max(0, rows.length - Math.max(1, height));
}

/**
 * Where the question on screen begins and ends among the visible rows: from the last heading of that question to
 * its last row. The band drawn around it is what tells the reader where to look.
 */
export function band(shown, id) {
    if (!id) return null;
    let start = -1,
        end = -1;
    shown.forEach((r, i) => {
        if (r.question !== id) return;
        if (r.head && r.first) {
            start = i;
            end = i;
            return;
        }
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
        const esito = t.report
            ? `esito ${num(t.report.centesimi)}/100 · ${scopeLabel(t.report.scope, true)}`
            : 'nessuna prova in corso';
        const breve = t.report ? `esito ${num(t.report.centesimi)}/100` : 'nessuna prova';
        return {
            ...stringa(esito, t.avanzati ? 'avanzati inclusi' : 'solo argomenti di base', breve),
            quota: 1,
            tempo: null
        };
    }
    const q = current(t),
        tot = t.run.questions.length,
        n = Math.min(t.run.index + 1, tot);
    // 2.2.0: il cronometro conta quanto dura la prova e la barra dice a che punto è, perché non c'è una scadenza.
    const s = trascorso(t, now),
        ore = Math.floor(s / 3600),
        mm = String(ore ? Math.floor(s / 60) % 60 : Math.floor(s / 60)).padStart(2, '0'),
        ss = String(s % 60).padStart(2, '0'),
        orologio = (ore ? ore + ':' : '') + mm + ':' + ss;
    const lungo = `quesito ${n}/${tot} · risposte ${Object.keys(t.run.answers).length} · ${orologio}`;
    const corto = `${n}/${tot} · ${orologio}`;
    const nome = scopeLabel(t.run.scope, true),
        sinistra = `${nome}${q ? ' · ' + q.topic : ''}`;
    const scelta =
        sinistra.length + lungo.length + 3 <= cols ? stringa(sinistra, lungo, nome) : stringa(sinistra, corto, nome);
    return { ...scelta, quota: Math.max(0, Math.min(1, n / tot)), tempo: s };
}

/** The same heading in one line, for a narrow screen and for whoever wants it in one piece. */
export function status(t, now = Date.now(), cols = 80) {
    const h = heading(t, now, cols);
    return h.left ? `${h.left} · ${h.right}` : h.right;
}

/**
 * The commands of the keyboard offered as buttons, so a telephone needs no keyboard (2.1.0). With `stretto` the
 * screen has no room for the map beside the console, and a button opens it (2.5.0).
 */
export function keys(t, stretto = false) {
    const mappa = stretto && t.run ? [['MAPPA', 'MAPPA']] : [];
    const avanzati = [t.avanzati ? 'SOLO BASE' : 'AVANZATI', 'AVANZATI'];
    // 2.5.0: a prova consegnata vengono prima la correzione completa e il referto in PDF.
    if (t.run?.ended && t.report)
        return [
            ['NUOVA PROVA', 'SCEGLI'],
            ['CORREZIONE', 'CORREZIONE'],
            ['PDF', 'PDF'],
            ['RIPASSA', 'REVIEW'],
            ['RECUPERO', 'RECUPERO'],
            ...mappa,
            ['ESITO', 'LAST'],
            avanzati,
            ['AIUTO', 'HELP']
        ];
    // 2.3.0: il primo pulsante apre la scelta, dove si prende una disciplina e dentro di essa le unità.
    if (!t.run || t.run.ended)
        return [
            ['SCEGLI LA PROVA', 'SCEGLI'],
            ['PADRONANZA', 'PADRONANZA'],
            ['RECUPERO', 'RECUPERO'],
            avanzati,
            ['AIUTO', 'HELP']
        ];
    return [
        ['A', 'A'],
        ['B', 'B'],
        ['C', 'C'],
        ['D', 'D'],
        ['E', 'E'],
        ['SALTA', 'SKIP'],
        ['INDIETRO', 'BACK'],
        ...mappa,
        ['CONSEGNA', 'STOP']
    ];
}

/** Dove sta la finestra nel registro: la prima e l'ultima riga mostrate, contate da uno, e quante ce ne sono. */
export function posizione(totale, altezza, scroll = 0) {
    const h = Math.max(1, altezza),
        fine = Math.max(0, totale - Math.max(0, scroll)),
        inizio = Math.max(0, fine - h);
    return { da: Math.min(totale, inizio + 1), a: fine, di: totale, sotto: Math.max(0, totale - fine) };
}

/**
 * La barra di stato in fondo alla console, come quella di un multiplexer di terminale: a sinistra la finestra in
 * uso e l'ambito, a destra dove si trova la finestra nel registro e l'ora. Ogni pezzo si accorcia su una griglia
 * stretta.
 */
export function barra(t, { totale = 0, altezza = 1, scroll = 0, ora = '', cols = MAX_COLS } = {}) {
    const corsa = t.run && !t.run.ended;
    const modo = corsa ? `prova ${t.run.index + 1}/${t.run.questions.length}` : t.report ? 'esito' : 'console';
    const ambito = t.run
        ? `${scopeLabel(t.run.scope, true)} · seme ${t.run.seed}`
        : t.avanzati
          ? 'avanzati inclusi'
          : 'argomenti di base';
    const pos = posizione(totale, altezza, scroll);
    const dove = pos.sotto ? `↑ righe ${pos.da}-${pos.a} di ${pos.di}` : `in fondo · ${pos.di} righe`;
    let sinistra = ambito,
        destra = ora ? `${dove} · ${ora}` : dove;
    const spazio = cols - modo.length - 10;
    if (sinistra.length + destra.length + 3 > spazio) destra = pos.sotto ? `↑ ${pos.sotto}` : ora || '';
    if (sinistra.length + destra.length + 3 > spazio)
        sinistra = sinistra.slice(0, Math.max(0, spazio - destra.length - 4)) + (sinistra.length ? '…' : '');
    return { marchio: 'GAIA', modo, sinistra, destra };
}

/** Quanto è aperto lo schermo all'accensione, da zero a uno, nei primi `ms` millisecondi. */
export function accensione(dopo, ms = 800) {
    return Math.max(0, Math.min(1, dopo / ms));
}
