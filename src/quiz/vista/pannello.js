/** La console disegnata. */
import { current, PROMPT } from '../terminale/registro.js';
import {
    accensione,
    advance,
    band,
    barra,
    face,
    heading,
    layout,
    lineHeight,
    MAX_COLS,
    maxScroll,
    MONO_LARGE,
    posizione,
    TONE,
    VELOCITA,
    visible
} from './righe.js';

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
