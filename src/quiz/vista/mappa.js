/** La mappa dei quesiti e la figura accanto alla console. */
import { parola } from '../../lingua.js';
import { dipingi } from '../figura.js';
import { comando, conta, griglia, LEGENDA, stati } from '../mappa.js';
import { scopeLabel } from '../simulazione.js';
import { advance, lineHeight, MONO } from './righe.js';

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
