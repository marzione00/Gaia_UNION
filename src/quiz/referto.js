// Il referto della prova in PDF (2.5.0): la valutazione, ogni quesito con la risposta data, quella esatta, il motivo
// dell'errore e la spiegazione. Qui il contenuto, l'impaginazione e il file; il disegno delle pagine avviene su una
// tela 2D, che ha i caratteri del sistema per tutti i simboli della matematica, e ogni pagina entra nel PDF come
// immagine JPEG. Niente libreria esterna: il formato serve soltanto a impaginare immagini e collegamenti.
import { plain } from './testo.js';
import { scopeLabel, SCORING } from './simulazione.js';
import { esito } from './terminale.js';

/** A4 in punti tipografici, con i margini del referto. */
export const PAGINA = { w: 595.28, h: 841.89, margine: 46, piede: 34 };

const SANS = 'Inter, "Segoe UI", "Helvetica Neue", Helvetica, Arial, "DejaVu Sans", sans-serif';
const MONO = '"DejaVu Sans Mono", Menlo, Consolas, "Courier New", monospace';
/** I caratteri del referto, per ruolo: misura in punti, peso e famiglia. */
export const FONT = {
    marchio: { size: 7.5, weight: 700, family: SANS },
    titolo: { size: 19, weight: 600, family: SANS },
    sezione: { size: 12.5, weight: 700, family: SANS },
    testo: { size: 10, weight: 400, family: SANS },
    forte: { size: 10, weight: 600, family: SANS },
    piccolo: { size: 8.4, weight: 400, family: SANS },
    etichetta: { size: 7.6, weight: 700, family: SANS },
    mono: { size: 8.8, weight: 400, family: MONO },
    voto: { size: 34, weight: 300, family: SANS }
};
/** Lo stile CSS di un ruolo, alla scala `k` (pixel per punto). */
export const css = (ruolo, k = 1) => { const f = FONT[ruolo] || FONT.testo; return `${f.weight} ${(f.size * k).toFixed(2)}px ${f.family}`; };

/** I colori della stampa: inchiostro scuro su carta bianca, verde, rosso e ambra per gli esiti. */
export const COLORE = {
    inchiostro: '#15212c', tenue: '#5a6a79', riga: '#d3dce3', fondo: '#f2f6f9', banda: '#0b1626', bandaTesto: '#e9f3ff', lime: '#6ee0a3',
    accento: '#0b6e88', verde: '#11703f', verdeFondo: '#e2f3e9', rosso: '#ad2a20', rossoFondo: '#fbe8e5', ambra: '#8f5c00', ambraFondo: '#fcf0d9'
};

const MESI = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];
/** Una data per esteso, all'italiana. */
export const data = d => `${d.getDate()} ${MESI[d.getMonth()]} ${d.getFullYear()}, ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
/** Una durata in minuti e secondi, con le ore quando servono. */
export const durata = sec => {
    const s = Math.max(0, Math.round(sec)), h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, r = s % 60;
    return h ? `${h}:${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}` : `${Math.floor(s / 60)}:${String(r).padStart(2, '0')}`;
};
const num = v => String(v).replace('.', ',').replace('-', '−');

/**
 * Il contenuto del referto di una prova consegnata, senza impaginazione: intestazione, sintesi e quesiti. `quando` è
 * il momento della stampa, `indirizzo` quello che riapre la stessa prova.
 */
export function contenuto(t, { quando = new Date(), indirizzo = '' } = {}) {
    const r = t?.report, run = t?.run;
    if (!r || !run?.ended) return null;
    const regola = `${num(SCORING.corretta)} per un’esatta, ${num(SCORING.omessa)} per un’omessa, ${num(SCORING.errata)} per un’errata`;
    return {
        ambito: scopeLabel(r.scope),
        seme: r.seed,
        meta: [
            ['Ambito', scopeLabel(r.scope)],
            ['Stampato il', data(quando)],
            ['Quesiti', String(r.total)],
            ['Tempo impiegato', `${durata(r.impiegato)}${run.indicativo ? ` (indicativo ${durata(run.indicativo)})` : ''}`],
            ['Argomenti', r.avanzati ? 'di base e avanzati' : 'soltanto di base'],
            ['Punteggio', regola],
            ['Seme', String(r.seed)]
        ],
        voto: r.centesimi, sufficiente: r.centesimi >= 60,
        conti: { esatte: r.correct, errate: r.wrong, omesse: r.unanswered, grezzo: r.raw, totale: r.total },
        difficolta: r.difficolta.map(d => `${d.livello} ${d.correct}/${d.total}`).join(' · '),
        deboli: r.concetti.filter(c => c.correct < c.total).slice(0, 10).map(c => `${c.concetto} · ${c.correct}/${c.total}`),
        ripeti: `SEED ${r.seed} ${r.scope} ${r.total}`,
        indirizzo,
        quesiti: run.questions.map((q, i) => {
            const stato = esito(q, run.answers), data = run.answers[q.id] || null;
            return {
                n: i + 1, stato, testa: `${q.unita} · ${q.topic} · ${q.difficulty}`,
                domanda: plain(q.prompt),
                opzioni: q.options.map(o => ({ id: o.id, testo: plain(o.text), esatta: o.id === q.correctOptionId, scelta: o.id === data })),
                perche: stato === 'errata' ? plain(q.distractors[data] || 'risposta errata.') : '',
                spiegazione: plain(q.explanation)
            };
        })
    };
}

/** Il testo spezzato in righe larghe al più `w` punti; una parola più lunga della riga si spezza a sua volta. */
export function avvolgi(testo, ruolo, w, misura) {
    const righe = [];
    for (const paragrafo of String(testo ?? '').split('\n')) {
        let riga = '';
        for (const parola of paragrafo.split(/\s+/).filter(Boolean)) {
            const prova = riga ? riga + ' ' + parola : parola;
            if (misura(prova, ruolo) <= w) { riga = prova; continue; }
            if (riga) righe.push(riga);
            riga = parola;
            while (misura(riga, ruolo) > w && riga.length > 1) {
                let k = riga.length - 1;
                while (k > 1 && misura(riga.slice(0, k), ruolo) > w) k--;
                righe.push(riga.slice(0, k));
                riga = riga.slice(k);
            }
        }
        righe.push(riga);
    }
    return righe;
}

const passo = ruolo => FONT[ruolo].size * 1.42;
const STATO = { esatta: ['ESATTA', 'verde'], errata: ['ERRATA', 'rosso'], omessa: ['OMESSA', 'ambra'] };

/** Un paragrafo come riga di impaginazione: le sue righe di testo una sotto l'altra, a partire da `x`. */
function paragrafo(testo, ruolo, x, w, misura, colore = COLORE.inchiostro, sopra = 0, sotto = 4) {
    const righe = avvolgi(testo, ruolo, w, misura), lh = passo(ruolo);
    return { h: sopra + righe.length * lh + sotto, ops: righe.map((s, i) => ({ t: 'testo', x, y: sopra + i * lh + lh * .74, s, f: ruolo, c: colore })) };
}

/** I blocchi del referto: la sintesi in testa, poi un blocco per quesito, ciascuno fatto di righe che non si spezzano. */
export function blocchi(c, misura, P = PAGINA) {
    const x0 = P.margine, W = P.w - P.margine * 2, out = [];
    // La testata: una banda scura con il marchio e il titolo.
    out.push({ righe: [{ h: 52, ops: [
        { t: 'rett', x: 0, y: -P.margine, w: P.w, h: P.margine + 40, fill: COLORE.banda },
        { t: 'testo', x: x0, y: -14, s: 'GAIA · BEYOND KNOWLEDGE', f: 'marchio', c: COLORE.lime },
        { t: 'testo', x: x0, y: 16, s: 'Referto della simulazione', f: 'titolo', c: COLORE.bandaTesto },
        { t: 'testo', x: x0 + W, y: 16, s: c.ambito.length > 48 ? c.ambito.slice(0, 47) + '…' : c.ambito, f: 'forte', c: COLORE.bandaTesto, align: 'right' }
    ] }], dopo: 12 });
    // La sintesi: a sinistra i dati della prova, a destra la valutazione con le barre degli esiti.
    const colW = W - 196, ops = [];
    let y = 0;
    for (const [k, v] of c.meta) {
        const righe = avvolgi(v, 'testo', colW - 104, misura);
        ops.push({ t: 'testo', x: x0, y: y + 10, s: k.toUpperCase(), f: 'etichetta', c: COLORE.tenue });
        righe.forEach((s, i) => ops.push({ t: 'testo', x: x0 + 104, y: y + 10 + i * passo('testo'), s, f: 'testo', c: COLORE.inchiostro }));
        y += Math.max(1, righe.length) * passo('testo') + 3;
    }
    const cx = x0 + W - 184, tono = c.sufficiente ? 'verde' : 'rosso';
    ops.push({ t: 'rett', x: cx, y: 0, w: 184, h: 128, r: 8, fill: COLORE[tono + 'Fondo'], stroke: COLORE[tono] });
    ops.push({ t: 'testo', x: cx + 14, y: 16, s: 'VALUTAZIONE', f: 'etichetta', c: COLORE[tono] });
    ops.push({ t: 'testo', x: cx + 14, y: 54, s: num(c.voto), f: 'voto', c: COLORE[tono] });
    ops.push({ t: 'testo', x: cx + 14 + misura(num(c.voto), 'voto') + 4, y: 54, s: 'su 100', f: 'forte', c: COLORE[tono] });
    const k = c.conti, bw = 156, tot = Math.max(1, k.totale);
    let bx = cx + 14;
    for (const [n, col] of [[k.esatte, 'verde'], [k.errate, 'rosso'], [k.omesse, 'ambra']]) {
        const w = bw * n / tot;
        if (w > 0) ops.push({ t: 'rett', x: bx, y: 70, w, h: 7, r: 2, fill: COLORE[col] });
        bx += w;
    }
    ops.push({ t: 'testo', x: cx + 14, y: 94, s: `esatte ${k.esatte} · errate ${k.errate} · omesse ${k.omesse}`, f: 'piccolo', c: COLORE.inchiostro });
    ops.push({ t: 'testo', x: cx + 14, y: 110, s: `punteggio grezzo ${num(k.grezzo)} su ${k.totale}`, f: 'piccolo', c: COLORE.tenue });
    out.push({ righe: [{ h: Math.max(y, 128) + 8, ops }], dopo: 6 });
    // Difficoltà, concetti da riprendere e il modo di ripetere la stessa prova.
    const coda = [];
    if (c.difficolta) coda.push(paragrafo('Per difficoltà: ' + c.difficolta, 'testo', x0, W, misura, COLORE.inchiostro, 2, 4));
    if (c.deboli.length) {
        coda.push(paragrafo('Concetti da riprendere', 'forte', x0, W, misura, COLORE.inchiostro, 4, 1));
        for (const d of c.deboli) coda.push(paragrafo('· ' + d, 'testo', x0 + 8, W - 8, misura, COLORE.rosso, 0, 1));
    } else coda.push(paragrafo('Nessun concetto lasciato indietro.', 'forte', x0, W, misura, COLORE.verde, 4, 2));
    coda.push(paragrafo('Per ripetere la stessa prova, nel terminale: ' + c.ripeti, 'testo', x0, W, misura, COLORE.inchiostro, 8, 2));
    if (c.indirizzo) {
        const p = paragrafo(c.indirizzo, 'mono', x0, W, misura, COLORE.accento, 0, 2);
        p.ops.push({ t: 'link', x: x0, y: 0, w: W, h: p.h, uri: c.indirizzo });
        coda.push(p);
    }
    out.push({ righe: coda, dopo: 14 });
    out.push({ righe: [{ h: 26, ops: [
        { t: 'testo', x: x0, y: 14, s: 'Quesiti e correzioni', f: 'sezione', c: COLORE.inchiostro },
        { t: 'rett', x: x0, y: 21, w: W, h: 1, fill: COLORE.riga }
    ] }], dopo: 6, conIlSeguente: true });
    // Un blocco per quesito: intestazione con l'esito, testo, alternative segnate, motivo dell'errore e spiegazione.
    for (const q of c.quesiti) {
        const righe = [], [parola, tono] = STATO[q.stato];
        const pill = misura(parola, 'etichetta') + 14;
        righe.push({ h: 24, ops: [
            { t: 'rett', x: x0, y: 0, w: W, h: 19, r: 4, fill: COLORE.fondo },
            { t: 'rett', x: x0, y: 0, w: 3, h: 19, r: 1.5, fill: COLORE[tono] },
            { t: 'testo', x: x0 + 10, y: 13, s: `Quesito ${q.n}`, f: 'forte', c: COLORE.inchiostro },
            { t: 'testo', x: x0 + 70, y: 13, s: q.testa.length > 74 ? q.testa.slice(0, 73) + '…' : q.testa, f: 'piccolo', c: COLORE.tenue },
            { t: 'rett', x: x0 + W - pill - 5, y: 3.5, w: pill, h: 12, r: 6, fill: COLORE[tono] },
            { t: 'testo', x: x0 + W - pill / 2 - 5, y: 12.4, s: parola, f: 'etichetta', c: '#ffffff', align: 'center' }
        ] });
        righe.push(paragrafo(q.domanda, 'testo', x0 + 4, W - 8, misura, COLORE.inchiostro, 0, 5));
        for (const o of q.opzioni) {
            const tag = o.esatta && o.scelta ? 'la tua risposta, esatta' : o.esatta ? 'risposta esatta' : o.scelta ? 'la tua risposta' : '';
            const tagW = tag ? misura(tag, 'etichetta') + 8 : 0;
            const corpo = avvolgi(o.testo, 'testo', W - 40 - tagW, misura), lh = passo('testo'), h = corpo.length * lh + 5;
            const ops = [];
            const col = o.esatta ? 'verde' : o.scelta ? 'rosso' : null;
            if (col) ops.push({ t: 'rett', x: x0 + 2, y: 0, w: W - 4, h: h - 1, r: 4, fill: COLORE[col + 'Fondo'] });
            ops.push({ t: 'rett', x: x0 + 8, y: 2.5, w: 14, h: 13, r: 3, fill: col ? COLORE[col] : '#ffffff', stroke: col ? null : COLORE.riga });
            ops.push({ t: 'testo', x: x0 + 15, y: 12.6, s: o.id, f: 'forte', c: col ? '#ffffff' : COLORE.inchiostro, align: 'center' });
            corpo.forEach((s, i) => ops.push({ t: 'testo', x: x0 + 30, y: 2 + i * lh + lh * .74, s, f: 'testo', c: COLORE.inchiostro }));
            if (tag) ops.push({ t: 'testo', x: x0 + W - 8, y: 12.4, s: tag.toUpperCase(), f: 'etichetta', c: COLORE[col], align: 'right' });
            righe.push({ h: h + 2, ops });
        }
        if (q.stato === 'errata') righe.push(paragrafo('Perché la tua risposta è sbagliata: ' + q.perche, 'testo', x0 + 4, W - 8, misura, COLORE.rosso, 4, 2));
        if (q.stato === 'omessa') righe.push(paragrafo('Nessuna risposta: un quesito omesso vale zero punti.', 'testo', x0 + 4, W - 8, misura, COLORE.ambra, 4, 2));
        righe.push(paragrafo('Spiegazione: ' + q.spiegazione, 'testo', x0 + 4, W - 8, misura, COLORE.inchiostro, 3, 2));
        out.push({ righe, dopo: 12 });
    }
    return out;
}

/**
 * Le pagine: ogni blocco resta intero quando sta in una pagina, altrimenti si spezza fra le sue righe. In fondo a
 * ogni pagina il piede con l'ambito, il seme e il numero della pagina.
 */
export function impagina(c, misura, P = PAGINA) {
    const lista = blocchi(c, misura, P), alto = P.margine, basso = P.h - P.margine - P.piede, utile = basso - alto;
    const pagine = [{ ops: [] }];
    let y = alto;
    const nuova = () => {
        pagine.push({ ops: [] });
        y = alto;
        // Dalla seconda pagina una testatina ricorda di che prova si tratta.
        pagine.at(-1).ops.push({ t: 'testo', x: P.margine, y: y - 14, s: `GAIA · referto · ${c.ambito.length > 60 ? c.ambito.slice(0, 59) + '…' : c.ambito}`, f: 'piccolo', c: COLORE.tenue });
        pagine.at(-1).ops.push({ t: 'rett', x: P.margine, y: y - 8, w: P.w - 2 * P.margine, h: .6, fill: COLORE.riga });
        y += 4;
    };
    const posa = r => { for (const o of r.ops) pagine.at(-1).ops.push({ ...o, y: o.y + y }); y += r.h; };
    lista.forEach((b, i) => {
        const altezza = b.righe.reduce((s, r) => s + r.h, 0);
        // Il titolo di una sezione resta con il primo blocco che lo segue.
        const seguito = b.conIlSeguente && lista[i + 1] ? lista[i + 1].righe.slice(0, 3).reduce((s, r) => s + r.h, 0) : 0;
        if (y + altezza + seguito > basso && altezza + seguito <= utile && y > alto + 8) nuova();
        for (const r of b.righe) { if (y + r.h > basso && y > alto + 8) nuova(); posa(r); }
        y += b.dopo || 0;
    });
    const n = pagine.length;
    pagine.forEach((p, i) => {
        p.ops.push({ t: 'rett', x: P.margine, y: P.h - P.margine - 14, w: P.w - 2 * P.margine, h: .6, fill: COLORE.riga });
        p.ops.push({ t: 'testo', x: P.margine, y: P.h - P.margine, s: `GAIA · Atlante scientifico · seme ${c.seme}`, f: 'piccolo', c: COLORE.tenue });
        p.ops.push({ t: 'testo', x: P.w - P.margine, y: P.h - P.margine, s: `pagina ${i + 1} di ${n}`, f: 'piccolo', c: COLORE.tenue, align: 'right' });
    });
    return pagine;
}

/** Disegna una pagina su un contesto 2D a `k` pixel per punto, su fondo bianco. */
export function disegna(ctx, pagina, k, P = PAGINA) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, Math.round(P.w * k), Math.round(P.h * k));
    ctx.setTransform(k, 0, 0, k, 0, 0);
    ctx.textBaseline = 'alphabetic';
    for (const o of pagina.ops) {
        if (o.t === 'rett') {
            ctx.beginPath();
            if (o.r && ctx.roundRect) ctx.roundRect(o.x, o.y, o.w, o.h, o.r); else ctx.rect(o.x, o.y, o.w, o.h);
            if (o.fill) { ctx.fillStyle = o.fill; ctx.fill(); }
            if (o.stroke) { ctx.strokeStyle = o.stroke; ctx.lineWidth = .8; ctx.stroke(); }
        } else if (o.t === 'testo') {
            ctx.font = css(o.f, 1);
            ctx.fillStyle = o.c || COLORE.inchiostro;
            ctx.textAlign = o.align || 'left';
            ctx.fillText(o.s, o.x, o.y);
        }
    }
    ctx.setTransform(1, 0, 0, 1, 0, 0);
}

/** I collegamenti di una pagina, per le annotazioni del PDF. */
export const collegamenti = pagina => pagina.ops.filter(o => o.t === 'link');

const ascii = s => new TextEncoder().encode(s);
/** Una stringa di testo del PDF in UTF-16 con il segno d'ordine, così le lettere accentate restano intatte. */
export function stringaPdf(s) {
    let h = 'FEFF';
    for (const ch of String(s)) {
        const c = ch.codePointAt(0);
        if (c > 0xffff) { const v = c - 0x10000; h += (0xd800 + (v >> 10)).toString(16).padStart(4, '0') + (0xdc00 + (v & 0x3ff)).toString(16).padStart(4, '0'); }
        else h += c.toString(16).padStart(4, '0');
    }
    return '<' + h.toUpperCase() + '>';
}
const uri = s => {
    let u = String(s);
    try { u = encodeURI(decodeURI(u)); } catch { u = encodeURI(u); }
    return '(' + u.replace(/[\\()]/g, m => '\\' + m) + ')';
};
const fisso = v => (Math.round(v * 100) / 100).toFixed(2);

/**
 * Il file PDF: una pagina A4 per immagine JPEG, con i collegamenti come annotazioni. `pagine` è un elenco di
 * `{ jpeg, larghezza, altezza, link }`, con la larghezza e l'altezza in pixel e i collegamenti in punti dall'alto.
 */
export function pdf(pagine, { titolo = 'Referto della simulazione', quando = new Date() } = {}, P = PAGINA) {
    const parti = [], offset = [];
    let lunghezza = 0;
    const metti = x => { const b = typeof x === 'string' ? ascii(x) : x; parti.push(b); lunghezza += b.length; };
    const oggetto = (n, corpo, flusso = null) => {
        offset[n] = lunghezza;
        metti(`${n} 0 obj\n${corpo}\n`);
        if (flusso) { metti('stream\n'); metti(flusso); metti('\nendstream\n'); }
        metti('endobj\n');
    };
    // La seconda riga porta quattro byte oltre 127, come chiede il formato per dire che il file è binario.
    metti('%PDF-1.4\n');
    metti(new Uint8Array([0x25, 0xe2, 0xe3, 0xcf, 0xd3, 0x0a]));
    const kids = pagine.map((_, i) => `${4 + i * 3} 0 R`).join(' ');
    oggetto(1, '<< /Type /Catalog /Pages 2 0 R >>');
    oggetto(2, `<< /Type /Pages /Kids [${kids}] /Count ${pagine.length} >>`);
    const d = quando, due = v => String(v).padStart(2, '0');
    const stamp = `D:${d.getFullYear()}${due(d.getMonth() + 1)}${due(d.getDate())}${due(d.getHours())}${due(d.getMinutes())}${due(d.getSeconds())}`;
    oggetto(3, `<< /Title ${stringaPdf(titolo)} /Producer ${stringaPdf('GAIA · Atlante scientifico')} /CreationDate (${stamp}) >>`);
    pagine.forEach((p, i) => {
        const n = 4 + i * 3;
        const annot = (p.link || []).map(l => `<< /Type /Annot /Subtype /Link /Rect [${fisso(l.x)} ${fisso(P.h - l.y - l.h)} ${fisso(l.x + l.w)} ${fisso(P.h - l.y)}] /Border [0 0 0] /A << /S /URI /URI ${uri(l.uri)} >> >>`).join(' ');
        oggetto(n, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${fisso(P.w)} ${fisso(P.h)}] /Resources << /XObject << /Im${i} ${n + 2} 0 R >> >> /Contents ${n + 1} 0 R${annot ? ` /Annots [${annot}]` : ''} >>`);
        const disegno = ascii(`q ${fisso(P.w)} 0 0 ${fisso(P.h)} 0 0 cm /Im${i} Do Q`);
        oggetto(n + 1, `<< /Length ${disegno.length} >>`, disegno);
        oggetto(n + 2, `<< /Type /XObject /Subtype /Image /Width ${p.larghezza} /Height ${p.altezza} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${p.jpeg.length} >>`, p.jpeg);
    });
    const quanti = 4 + pagine.length * 3, xref = lunghezza;
    metti(`xref\n0 ${quanti}\n0000000000 65535 f \n`);
    for (let n = 1; n < quanti; n++) metti(`${String(offset[n]).padStart(10, '0')} 00000 n \n`);
    metti(`trailer\n<< /Size ${quanti} /Root 1 0 R /Info 3 0 R >>\nstartxref\n${xref}\n%%EOF\n`);
    const out = new Uint8Array(lunghezza);
    let at = 0;
    for (const b of parti) { out.set(b, at); at += b.length; }
    return out;
}

/** Il nome del file: ambito e seme, con i soli caratteri che ogni sistema accetta. */
export const nomeFile = c => `GAIA-referto-${String(c.ambito.split(' (')[0]).replace(/[^A-Za-z0-9-]+/g, '-').replace(/^-+|-+$/g, '')}-seme-${c.seme}.pdf`;
