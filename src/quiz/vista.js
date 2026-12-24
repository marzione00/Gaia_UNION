// The console of the simulations (2.1.0): it turns the buffer of src/quiz/terminale.js into rows of a monospaced
// grid and draws them. The logic of the commands lives in terminale.js and knows nothing of the canvas; here there
// is no state, so the same rows can be measured in a test.
import { wrapLines } from './testo.js';
import { PROMPT, trascorso, current, num } from './terminale/registro.js';
import { scopeLabel } from './simulazione.js';
import { parola } from '../lingua.js';
import { dipingi } from './figura.js';
import { stati, conta, griglia, comando, LEGENDA } from './mappa.js';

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

/** Il pannello: fondo scuro, bordo tenue, righe di scansione e fascia dell'intestazione. */
function cornice(v) {
    const { R, rect, color, testa } = v;
    // Il pannello: fondo scuro, bordo tenue, intestazione in una striscia più chiara.
    R.roundRect(rect.x, rect.y, rect.w, rect.h, 12, color('#030c12', 0.96), color('#8ab8ff', 0.26), 1);
    // Le righe di scansione: un velo che ricorda uno schermo a fosfori.
    for (let y = rect.y + testa + 3; y < rect.y + rect.h - 2; y += 4)
        R.roundRect(rect.x + 1, y, rect.w - 2, 1, 0, color('#000000', 0.2));
    R.roundRect(rect.x + 1, rect.y + 1, rect.w - 2, testa - 1, 11, color('#0c1c2e', 0.92));
}

/** Il titolo della prova, la spia di registrazione, il cronometro. */
function intestazione(v, t, now) {
    const { cols, rect, testa, riga, R, pad, C, color, style } = v;
    const h = heading(t, now, cols);
    const ty = rect.y + (testa - riga) / 2;
    // Un pallino segnala che una prova è in corso, come la spia di una registrazione.
    const corsa = t.run && !t.run.ended;
    if (corsa)
        R.roundRect(
            rect.x + pad,
            ty + riga / 2 - 3,
            6,
            6,
            3,
            Math.floor(now / 600) % 2 ? C.red : color('#ff9c8a', 0.35)
        );
    if (h.left) R.text(h.left.slice(0, cols), rect.x + pad + (corsa ? 12 : 0), ty, style, C.cyan);
    const tintaDestra = h.tempo !== null && h.tempo < 60 ? C.red : C.muted;
    // Senza la parte di sinistra la riga di stato si appoggia al bordo sinistro, per non lasciare un vuoto.
    if (h.left) R.text(h.right, rect.x + rect.w - pad, ty, style, tintaDestra, { align: 'right' });
    else R.text(h.right, rect.x + pad + (corsa ? 12 : 0), ty, style, tintaDestra);
    if (h.tempo !== null) {
        const bx = rect.x + 1,
            by = rect.y + testa - 2,
            bw = rect.w - 2;
        R.roundRect(bx, by, bw, 3, 1.5, color('#0c1c2e', 0.95));
        R.roundRect(bx, by, Math.max(3, bw * h.quota), 3, 1.5, C.cyan);
    }
}

/** Il risultato della prova sta dentro la sua cornice, verde o ambra secondo la soglia. */
function corniceEsito(v, shown, t) {
    const { R, rect, pad, y0, riga, color, C } = v;
    // Il referto della prova sta dentro la sua cornice, verde o ambra secondo la valutazione.
    const esiti = shown.map((r, i) => (r.esito ? i : -1)).filter(i => i >= 0);
    if (esiti.length) {
        const a0 = esiti[0],
            b0 = esiti.at(-1),
            buono = t.report && t.report.centesimi >= 60;
        // La cornice si chiude sopra la riga seguente, quindi il bordo non taglia il testo che viene dopo il referto.
        R.roundRect(
            rect.x + pad / 2,
            y0 + a0 * riga - 5,
            rect.w - pad,
            (b0 - a0 + 1) * riga + 1,
            8,
            color(buono ? '#0b2a20' : '#2a1a10', 0.7),
            buono ? C.lime : C.amber,
            1
        );
    }
}

/** Le pastiglie delle lettere, nel margine a sinistra delle opzioni. */
function lettereScelta(v, scelte, answered) {
    const { R, C, color, riga, style } = v;
    // Le pastiglie delle lettere stanno nel margine, disegnate dopo il testo.
    for (const s of scelte) {
        const scelta = s.viva && answered === s.answer;
        R.roundRect(
            s.chipX,
            s.chipY - 1,
            s.chip,
            s.chip,
            6,
            scelta ? C.lime : color('#13263a', s.viva ? 0.95 : 0.45),
            s.viva && !scelta ? color('#8ab8ff', 0.5) : null,
            1
        );
        R.text(
            s.answer,
            s.chipX + s.chip / 2,
            s.chipY - 1 + (s.chip - riga) / 2,
            style,
            scelta ? color('#04121b') : s.viva ? C.pale : C.dim,
            { align: 'center' }
        );
    }
}

/** La riga in basso dove si scrive, con il cursore. */
function prompt(v, input, caret) {
    const { rect, pad, stato, riga, R, color, style, C, ch, cols } = v;
    // Il prompt, in basso, con il cursore che lampeggia, sopra la barra di stato.
    const by = rect.y + rect.h - pad / 2 - stato + 4;
    const py = by - riga - 6;
    R.roundRect(rect.x + 1, py - 3, rect.w - 2, riga + 5, 0, color('#4dffa8', 0.045));
    R.text(PROMPT, rect.x + pad, py, style, C.lime);
    const x1 = rect.x + pad + (PROMPT.length + 1) * ch;
    const scritto = String(input).slice(-(cols - PROMPT.length - 2));
    R.text(scritto, x1, py, style, C.pale);
    // Il cursore è un rettangolo disegnato, così nessun carattere deve esistere nell'atlante per rappresentarlo.
    if (caret) R.roundRect(x1 + scritto.length * ch + 1, py + 2, Math.max(2, ch * 0.62), riga * 0.76, 1, C.lime);

    return { py, by };
}

/** La barra di stato, come in un multiplexer: marchio e fase a sinistra, posizione a destra. */
function barraStato({ v, t, rows, height, sc, ora, by }) {
    const { rect, pad, ch, riga, R, color, C, style } = v;
    // La barra di stato, come in un multiplexer: marchio e finestra in negativo, poi ambito, posizione e ora.
    const b = barra(t, {
        totale: rows.length,
        altezza: height,
        scroll: sc,
        ora,
        cols: Math.floor((rect.w - pad) / ch)
    });
    const bx = rect.x + 1,
        bw = rect.w - 2,
        bh = riga + 4;
    R.roundRect(bx, by, bw, bh, 0, color('#0f2436', 0.98));
    const marchio = ` ${b.marchio} `,
        modo = ` ${b.modo} `;
    R.roundRect(bx, by, marchio.length * ch, bh, 0, C.lime);
    R.text(marchio, bx, by + 2, style, color('#04121b'));
    R.roundRect(bx + marchio.length * ch, by, modo.length * ch, bh, 0, color('#1f4a66', 1));
    R.text(modo, bx + marchio.length * ch, by + 2, style, C.pale);
    R.text(b.sinistra, bx + (marchio.length + modo.length + 1) * ch, by + 2, style, C.muted);
    R.text(b.destra, bx + bw - ch, by + 2, style, sc ? C.cyan : C.muted, { align: 'right' });
}

/** L'accensione: lo schermo si apre da una linea. */
function aprireSchermo(v, p) {
    const { rect, R, color } = v;
    if (p < 1) {
        const centro = rect.y + rect.h / 2,
            linea = Math.min(1, p / 0.35),
            apre = Math.max(0, (p - 0.35) / 0.65);
        const aperta = apre > 0 ? (rect.h / 2) * (1 - (1 - apre) ** 3) : 1;
        R.roundRect(rect.x - 1, rect.y - 1, rect.w + 2, centro - aperta - rect.y + 1, 0, color('#010509', 1));
        R.roundRect(
            rect.x - 1,
            centro + aperta,
            rect.w + 2,
            rect.y + rect.h - centro - aperta + 1,
            0,
            color('#010509', 1)
        );
        const lw = rect.w * (1 - (1 - linea) ** 2);
        R.roundRect(rect.x + (rect.w - lw) / 2, centro - 1.5, lw, 3, 1.5, color('#d8ffee', 0.9 * (1 - apre * 0.8)));
        if (apre > 0) R.roundRect(rect.x, centro - aperta, rect.w, aperta * 2, 0, color('#c9ffe6', 0.22 * (1 - apre)));
    }
}

/** La fascia chiara che scende, i bordi in ombra e l'accensione, come su un tubo catodico. */
function effettoSchermo(v, crt, now) {
    const { R, rect, testa, color } = v;
    // Gli effetti del tubo catodico (2.5.0): la banda di ritraccia che scende piano, la vignettatura agli angoli e
    // l'accensione, con lo schermo che si apre da una linea luminosa. Spenti quando il moto è disattivato.
    if (crt && R.shadeRect) {
        const giro = 7,
            periodo = ((crt.fase || 0) % giro) / giro,
            alta = 110;
        const cy = rect.y + testa + periodo * (rect.h - testa + alta) - alta;
        const a = Math.max(rect.y + testa, cy),
            z = Math.min(rect.y + rect.h, cy + alta);
        if (z > a)
            R.shadeRect(
                rect.x + 1,
                a,
                rect.w - 2,
                z - a,
                color('#9dffd2', 1),
                (u, v) => {
                    const k = (a + v * (z - a) - cy) / alta;
                    return 0.055 * Math.sin(Math.PI * Math.max(0, Math.min(1, k))) ** 2;
                },
                6
            );
        R.shadeRect(
            rect.x,
            rect.y,
            rect.w,
            rect.h,
            color('#000000', 1),
            (u, v) => 0.34 * Math.max(Math.abs(u - 0.5), Math.abs(v - 0.5)) ** 3 * 8,
            8
        );
        const p = crt.acceso === undefined ? 1 : accensione(now - crt.acceso);
        aprireSchermo(v, p);
    }
}

/** La barra di scorrimento (2.5.0): il cursore dice quanta parte del registro si vede e dove. */
function barraScorrimento({ rows, height, scroll, rect, pad, y0, riga, R, color, C }) {
    // La barra di scorrimento (2.5.0): il cursore dice quanta parte del registro si vede e dove.
    const ms = maxScroll(rows, height),
        sc = Math.min(Math.max(0, scroll), ms);
    const tx = rect.x + rect.w - pad / 2 - 7,
        ty0 = y0 - 4,
        th = height * riga + 2;
    let guida = null;
    if (ms > 0) {
        const alto = Math.max(26, (th * height) / rows.length),
            cima = ty0 + ((th - alto) * (ms - sc)) / ms;
        R.roundRect(tx, ty0, 4, th, 2, color('#8ab8ff', 0.1));
        R.roundRect(tx - 1, cima, 6, alto, 3, sc ? C.cyan : color('#8ab8ff', 0.45));
        guida = { x: tx - 8, y: ty0, w: 20, h: th, cima, alto, maxScroll: ms, height, righe: rows.length };
    }

    return { sc, ms, guida };
}

/**
 * Draws the console inside the rectangle: a heading with the clock, the register, the question on screen inside its
 * own band with a chip for each alternative, and the prompt at the bottom.
 */
export function paint(
    R,
    C,
    color,
    rect,
    t,
    { input = '', caret = true, scroll = 0, now = Date.now(), answered = null, svela = null, crt = null, ora = '' } = {}
) {
    const style = face(rect.w),
        ch = advance(R, style),
        riga = lineHeight(style);
    const pad = style === MONO_LARGE ? 20 : 12;
    const testa = style === MONO_LARGE ? 40 : 34;
    const chip = Math.round(riga * 0.84),
        gutter = chip + 10;
    // 2.5.0: a destra la barra di scorrimento, in fondo la barra di stato.
    const fascia = 14,
        stato = riga + 8;
    const cols = Math.max(20, Math.min(MAX_COLS, Math.floor((rect.w - pad * 2 - gutter - fascia) / ch)));
    const height = Math.max(1, Math.floor((rect.h - pad * 2 - testa - riga * 1.7 - stato) / riga));
    const rows = layout(t.lines, cols);
    const shown = visible(rows, height, scroll);
    const q = current(t);
    const fuoco = band(shown, q?.id);
    const x0 = rect.x + pad + gutter,
        y0 = rect.y + pad + testa;
    // Il pannello su cui disegna ogni parte: la tela, i colori, le misure.
    const v = { R, C, color, rect, style, ch, riga, pad, testa, stato, cols, y0 };
    const velato = c => [c[0], c[1], c[2], (c[3] ?? 1) * 0.5];

    cornice(v);
    intestazione(v, t, now);

    corniceEsito(v, shown, t);

    // Il quesito sullo schermo sta dentro una fascia, con una barra di colore a sinistra.
    if (fuoco) {
        const fy = y0 + fuoco.start * riga - 5,
            fh = (fuoco.end - fuoco.start + 1) * riga + 9;
        R.roundRect(rect.x + pad / 2, fy, rect.w - pad, fh, 8, color('#102539', 0.66));
        R.roundRect(rect.x + pad / 2, fy, 3, fh, 1.5, C.cyan);
    }

    // Le righe: quelle scritte prima del quesito in corso restano in secondo piano.
    const scelte = [],
        legami = [];
    // La scrittura a macchina: dalla riga `svela.righe` in poi il testo compare al ritmo di VELOCITA caratteri
    // al secondo, e la console dice quando ha finito (2.2.0).
    let budget = svela ? Math.max(0, ((now - svela.da) / 1000) * VELOCITA) : Infinity;
    let finito = true;
    shown.forEach((r, i) => {
        const y = y0 + i * riga,
            dietro = fuoco && i < fuoco.start;
        const tinta = C[TONE[r.tone]] || C.pale;
        const indice = rows.length - shown.length + i;
        if (svela && indice >= svela.righe) {
            if (budget <= 0) {
                finito = false;
                return;
            }
            const quanti = Math.min(r.text.length, Math.floor(budget));
            budget -= r.text.length + 1;
            if (quanti) R.text(r.text.slice(0, quanti), x0, y, style, tinta);
            if (quanti < r.text.length) {
                R.roundRect(x0 + quanti * ch + 1, y + 2, Math.max(2, ch * 0.62), riga * 0.76, 1, C.lime);
                finito = false;
                return;
            }
            return;
        }
        R.text(r.text, x0, y, style, dietro ? velato(tinta) : tinta);
        if (r.studia)
            legami.push({
                n: r.studia,
                elenco: r.elenco,
                x: x0 - 4,
                y: y - 2,
                w: rect.w - pad * 2 - gutter - fascia,
                h: riga,
                riga: indice
            });
        if (!r.answer) return;
        const ultima = scelte.at(-1);
        if (
            ultima &&
            ultima.answer === r.answer &&
            ultima.question === r.question &&
            Math.abs(ultima.y + ultima.h - (y - 3)) < 2
        ) {
            ultima.h += riga;
            return;
        }
        scelte.push({
            answer: r.answer,
            question: r.question,
            x: rect.x + pad / 2,
            y: y - 3,
            w: rect.w - pad,
            h: riga,
            chipX: rect.x + pad + 2,
            chipY: y,
            chip,
            viva: r.question === q?.id
        });
    });
    lettereScelta(v, scelte, answered);

    const { sc, ms, guida } = barraScorrimento({ rows, height, scroll, rect, pad, y0, riga, R, color, C });
    const { py, by } = prompt(v, input, caret);

    // Lontano dal fondo una pastiglia riporta alle ultime righe; dove le righe sono poche sta accanto al prompt,
    // per non coprire il testo (2.7.0).
    let fondo = null;
    if (sc > 0) {
        const pos = posizione(rows.length, height, sc),
            etichetta = `↓ ultime righe · ${pos.sotto} sotto`;
        const fw = (etichetta.length + 2) * ch,
            fx = rect.x + rect.w - pad - fascia - fw,
            fy = height < 10 ? py - 2 : y0 + height * riga - riga - 6;
        R.roundRect(fx, fy, fw, riga + 4, (riga + 4) / 2, color('#0c2a3d', 0.96), C.cyan, 1);
        R.text(etichetta, fx + ch, fy + 2, style, C.cyan);
        fondo = { x: fx, y: fy, w: fw, h: riga + 4 };
    }

    barraStato({ v, t, rows, height, sc, ora, by });

    effettoSchermo(v, crt, now);
    // 2.7.0: di quanto risalire perché un quesito più lungo dello schermo si legga dall'inizio. Vale quando il quesito è
    // l'ultima cosa scritta: la risposta a un comando resta in fondo, dove la si aspetta.
    const inizio =
        q && rows.at(-1)?.question === q.id ? rows.findLastIndex(r => r.head && r.first && r.question === q.id) : -1;
    const capo = inizio < 0 ? 0 : Math.max(0, rows.length - inizio - height);
    return {
        cols,
        height,
        capo,
        rows: rows.length,
        maxScroll: ms,
        scelte,
        legami,
        style,
        riga,
        testa,
        finito,
        guida,
        fondo,
        prompt: { y: py, h: riga }
    };
}

const TINTA = {
    corrente: ['#0f3048', 'cyan', 'pale'],
    data: ['#24597a', null, 'pale'],
    saltata: ['#2c200b', 'amber', 'amber'],
    nuova: ['#0b1626', 'dim', 'dim'],
    esatta: ['#1f7a4e', 'lime', 'pale'],
    errata: ['#8a2a22', 'red', 'pale'],
    omessa: ['#5a4310', 'amber', 'pale']
};

/** Il riquadro con la figura del quesito (2.7.0). */
export function paintFigura(R, C, color, rect, spec) {
    R.roundRect(rect.x, rect.y, rect.w, rect.h, 12, color('#030c12', 1), color('#8ab8ff', 0.4), 1);
    // Dove lo spazio manca, sul telefono, il titolo del riquadro lascia il posto al disegno.
    const testa = rect.h >= 170 ? 30 : 8;
    if (testa > 8) R.text('FIGURA', rect.x + 14, rect.y + 7, MONO, C.cyan);
    dipingi(R, color, spec, { x: rect.x + 10, y: rect.y + testa, w: rect.w - 20, h: rect.h - testa - 8 });
}

/** Senza una prova in corso: gli esiti più recenti e i comandi per cominciare. */
function ultimeProve(v, y, storia) {
    const { R, x0, style, C, riga, rect, w0, ch, color } = v;
    R.text('ULTIME PROVE', x0, y, style, C.muted);
    y += riga + 6;
    if (!storia.length) {
        R.text('nessuna prova ancora', x0, y, style, C.dim);
        y += riga + 8;
    }
    for (const e of storia.slice(-6).reverse()) {
        if (y > rect.y + rect.h - riga * 2) break;
        const voto = String(e.centesimi).replace('.', ','),
            tinta = e.centesimi >= 60 ? C.lime : C.amber;
        const nome = scopeLabel(e.scope, true),
            spazio = Math.floor(w0 / ch) - voto.length - 2;
        R.text(nome.length > spazio ? nome.slice(0, spazio - 1) + '…' : nome, x0, y, style, C.pale);
        R.text(voto, x0 + w0, y, style, tinta, { align: 'right' });
        R.roundRect(x0, y + riga + 1, w0, 3, 1.5, color('#13263a', 1));
        R.roundRect(x0, y + riga + 1, Math.max(3, (w0 * Math.min(100, e.centesimi)) / 100), 3, 1.5, tinta);
        y += riga + 12;
    }
    // Sotto, i comandi che servono per muoversi nella console, come la scheda di un terminale.
    y += 10;
    const voci = [
        ['SCEGLI', 'scelta delle unità'],
        ['SIM <unità>', 'prova al volo'],
        ['AIUTO', 'tutti i comandi'],
        ['CORREZIONE', 'dopo la consegna'],
        ['PDF', 'risultato stampabile'],
        ['Inizio Fine', 'capi del registro']
    ];
    if (y + riga * 2 < rect.y + rect.h - riga - 10) {
        R.roundRect(x0, y, w0, 1, 0, color('#8ab8ff', 0.18));
        y += 10;
        R.text('COMANDI UTILI', x0, y, style, C.muted);
        y += riga + 4;
        const largo = Math.max(...voci.map(v => v[0].length)) + 1;
        for (const [c, d] of voci) {
            if (y > rect.y + rect.h - riga * 2 - 10) break;
            R.text(c, x0, y, style, C.cyan);
            const spazio = Math.floor(w0 / ch) - largo;
            R.text(d.length > spazio ? d.slice(0, spazio - 1) + '…' : d, x0 + largo * ch, y, style, C.muted);
            y += riga + 2;
        }
    }

    return y;
}

/** In basso: l'esito per difficoltà dopo la consegna, il tempo indicativo durante la prova. */
function quadroFinale({ v, y, fine, finita, t, now }) {
    const { R, x0, w0, color, style, C, riga, ch } = v;
    if (y + 40 < fine) {
        R.roundRect(x0, y, w0, 1, 0, color('#8ab8ff', 0.18));
        y += 10;
        if (finita) {
            R.text('PER DIFFICOLTÀ', x0, y, style, C.muted);
            y += riga + 4;
            for (const d of t.report.difficolta) {
                if (y + riga > fine) break;
                const etichetta = `${parola(d.livello)} ${d.correct}/${d.total}`;
                R.text(etichetta, x0, y, style, C.pale);
                const bx = x0 + 13 * ch,
                    bw = w0 - 13 * ch;
                R.roundRect(bx, y + riga / 2 - 2, bw, 5, 2.5, color('#13263a', 1));
                R.roundRect(
                    bx,
                    y + riga / 2 - 2,
                    Math.max(4, (bw * d.correct) / Math.max(1, d.total)),
                    5,
                    2.5,
                    d.correct / Math.max(1, d.total) >= 0.6 ? C.lime : C.amber
                );
                y += riga + 4;
            }
        } else {
            const indicativo = t.run.indicativo || 0,
                trascorsi = Math.max(0, Math.round((now - t.run.startedAt) / 1000));
            const m = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
            R.text('TEMPO DI UN TEST VERO', x0, y, style, C.muted);
            y += riga + 4;
            R.roundRect(x0, y + 4, w0, 6, 3, color('#13263a', 1));
            R.roundRect(
                x0,
                y + 4,
                Math.max(4, w0 * Math.min(1, trascorsi / Math.max(1, indicativo))),
                6,
                3,
                trascorsi > indicativo ? C.amber : C.cyan
            );
            y += 16;
            R.text(`${m(Math.min(trascorsi, 359999))} su ${m(indicativo)} indicativi`, x0, y, style, C.dim);
        }
    }

    return y;
}

/**
 * La mappa della prova (2.5.0), accanto al registro o sopra di esso sul telefono: il cronometro, una barra fatta di
 * un segmento per quesito, la griglia delle caselle e la legenda; a prova chiusa la valutazione al posto del
 * cronometro. Senza prova mostra le ultime prove del diario. Restituisce le caselle, che la pagina rende pulsanti.
 */
export function paintMappa(
    R,
    C,
    color,
    rect,
    t,
    { now = Date.now(), hover = null, storia = [], orologio = '', sopra: copre = false } = {}
) {
    const style = MONO,
        ch = advance(R, style),
        riga = lineHeight(style),
        pad = 14;
    const x0 = rect.x + pad,
        w0 = rect.w - pad * 2;
    // Il pannello su cui disegna ogni parte: la tela, i colori, le misure.
    const v = { R, C, color, rect, style, ch, riga, x0, w0 };
    // Sopra il registro, sul telefono, il pannello è opaco: il testo di sotto non deve trasparire.
    R.roundRect(
        rect.x,
        rect.y,
        rect.w,
        rect.h,
        12,
        color('#030c12', copre ? 1 : 0.96),
        color('#8ab8ff', copre ? 0.5 : 0.26),
        1
    );
    R.roundRect(rect.x + 1, rect.y + 1, rect.w - 2, 33, 11, color('#0c1c2e', 0.92));
    R.text('MAPPA DELLA PROVA', x0, rect.y + 7, style, C.cyan);
    const elenco = stati(t),
        celle = [];
    let y = rect.y + 46;
    if (!elenco) {
        y = ultimeProve(v, y, storia);
        return { celle };
    }
    const c = conta(elenco),
        finita = t.run.ended && t.report;
    // In testa il cronometro durante la prova, la valutazione a prova chiusa.
    if (finita) {
        const voto = String(t.report.centesimi).replace('.', ','),
            tinta = t.report.centesimi >= 60 ? C.lime : C.amber;
        R.text(voto, x0, y - 4, 'number', tinta);
        R.text('/100', x0 + R.textWidth(voto, 'number') + 6, y + 22, style, C.muted);
        R.text(parola('valutazione'), x0 + w0, y + 22, style, C.dim, { align: 'right' });
    } else {
        R.text(orologio || '00:00', x0, y - 4, 'number', C.lime);
        R.text(parola('trascorso'), x0 + w0, y + 22, style, C.dim, { align: 'right' });
    }
    y += 54;
    // Un segmento per quesito, nel colore del suo stato; quelli ancora da vedere restano appena accennati.
    const n = elenco.length,
        seg = w0 / n;
    elenco.forEach((e, i) =>
        R.roundRect(
            x0 + i * seg,
            y,
            Math.max(1, seg - (seg > 4 ? 1.5 : 0)),
            8,
            1.5,
            e.stato === 'nuova' ? color('#1d3349', 1) : e.stato === 'corrente' ? C.cyan : color(TINTA[e.stato][0], 1)
        )
    );
    y += 16;
    const riepilogo = finita
        ? `esatte ${c.esatta} · errate ${c.errata} · omesse ${c.omessa}`
        : `risposte ${c.risposte} · saltate ${c.saltata} · da vedere ${c.nuova}`;
    // 3.1.0: dove la riga non sta nel pannello restano le due cose che servono, quante risposte e quante ne mancano.
    const corto = finita
        ? `${c.esatta} sì · ${c.errata} no · ${c.omessa} omesse`
        : `risposte ${c.risposte} · mancano ${n - c.risposte}`;
    R.text(riepilogo.length * ch > w0 ? corto : riepilogo, x0, y, style, C.muted);
    y += riga + 10;
    // La griglia: una casella per quesito, il numero al centro; sotto restano la legenda e il quadro finale.
    // Sul telefono la griglia ha la precedenza sul quadro in basso, che compare soltanto se avanza spazio.
    const spazioGriglia = rect.y + rect.h - y - (riga + 4) * 2 - 12 - (copre ? 0 : 92) - riga - 14;
    const g = griglia(n, w0, { min: 26, max: 46, gap: 6, alto: Math.max(60, spazioGriglia) });
    const lato = Math.min(g.lato, Math.max(18, Math.floor((spazioGriglia + g.gap) / g.righe - g.gap)));
    const larga = g.colonne;
    elenco.forEach((e, i) => {
        const col = i % larga,
            rig = Math.floor(i / larga),
            cx = x0 + col * (lato + g.gap),
            cy = y + rig * (lato + g.gap);
        const [fondo, bordo, testo] = TINTA[e.stato],
            id = 'mappa-' + e.n,
            sopra = hover === id;
        const pulsa = e.corrente ? 0.55 + 0.45 * Math.abs(Math.sin(now / 420)) : 1;
        R.roundRect(
            cx,
            cy,
            lato,
            lato,
            5,
            color(fondo, sopra ? 1 : 0.92),
            bordo ? (e.corrente ? color('#5ee8ff', pulsa) : C[bordo]) : null,
            e.corrente ? 3 : 0
        );
        if (sopra) R.roundRect(cx, cy, lato, lato, 5, color('#ffffff', 0.12));
        R.text(String(e.n), cx + lato / 2, cy + (lato - riga) / 2, style, C[testo], { align: 'center' });
        celle.push({ id, n: e.n, x: cx, y: cy, w: lato, h: lato, comando: comando(t, e.n), stato: e.stato });
    });
    y += Math.ceil(n / larga) * (lato + g.gap) + 6;
    // La legenda: soltanto gli stati che la prova usa in quel momento.
    const voci = finita ? ['esatta', 'errata', 'omessa'] : ['corrente', 'data', 'saltata', 'nuova'];
    voci.forEach((k, i) => {
        const lx = x0 + (i % 2) * (w0 / 2),
            ly = y + Math.floor(i / 2) * (riga + 4);
        if (ly > rect.y + rect.h - riga - 26) return;
        R.roundRect(lx, ly + 4, 10, 10, 2, color(TINTA[k][0], 1), TINTA[k][1] ? C[TINTA[k][1]] : null, 0);
        R.text(parola(LEGENDA[k]), lx + 16, ly, style, C.muted);
    });
    y += Math.ceil(voci.length / 2) * (riga + 4) + 10;
    // Il quadro in basso: a prova chiusa gli esiti per difficoltà, durante la prova il tempo rispetto a quello
    // indicativo di un test di ammissione.
    const fine = rect.y + rect.h - riga - 18;
    y = quadroFinale({ v, y, fine, finita, t, now });
    const consiglio = finita ? 'tocca un quesito: la sua correzione' : 'tocca un quesito per andarci';
    R.text(
        consiglio.length * ch > w0 ? consiglio.slice(0, Math.floor(w0 / ch) - 1) + '…' : consiglio,
        x0,
        rect.y + rect.h - riga - 10,
        style,
        C.dim
    );
    return { celle };
}
