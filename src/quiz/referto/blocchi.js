/** Il risultato in blocchi, e i blocchi disposti sulle pagine. */
import { tratti, trattini } from '../figura.js';
import { plain } from '../testo.js';
import { num } from './contenuto.js';
import { COLORE, FONT, PAGINA } from './misure.js';

/** Il testo spezzato in righe larghe al più `w` punti; una parola più lunga della riga si spezza a sua volta. */
export function avvolgi(testo, ruolo, w, misura) {
    const righe = [];
    for (const paragrafo of String(testo ?? '').split('\n')) {
        let riga = '';
        for (const parola of paragrafo.split(/\s+/).filter(Boolean)) {
            const prova = riga ? riga + ' ' + parola : parola;
            if (misura(prova, ruolo) <= w) {
                riga = prova;
                continue;
            }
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
    const righe = avvolgi(testo, ruolo, w, misura),
        lh = passo(ruolo);
    return {
        h: sopra + righe.length * lh + sotto,
        ops: righe.map((s, i) => ({ t: 'testo', x, y: sopra + i * lh + lh * 0.74, s, f: ruolo, c: colore }))
    };
}

/** La figura di un quesito come riga di impaginazione (2.7.0), in tinte leggibili sulla carta bianca. */
const TINTA_FIGURA = {
    ax: '#15212c',
    muted: '#5a6a79',
    force: '#a86400',
    force2: '#1f5fae',
    force3: '#11703f',
    force4: '#ad2a20',
    body: '#1f5fae',
    accent: '#6a4bb5',
    corpo: '#eaf0f6'
};

function disegno(spec, x0, W) {
    const k = Math.min(0.72, (W - 20) / spec.w),
        dx = x0 + (W - spec.w * k) / 2,
        P = ([x, y]) => [dx + x * k, 4 + y * k],
        ops = [];
    for (const o of tratti(spec)) {
        const c = TINTA_FIGURA[o.c] || TINTA_FIGURA.ax;
        if (o.t === 'linea')
            for (const pts of o.dash ? trattini(o.pts) : [o.pts])
                ops.push({ t: 'via', y: 0, pts: pts.map(P), stroke: c, spessore: Math.max(0.6, o.w * k) });
        else if (o.t === 'area') ops.push({ t: 'via', y: 0, pts: o.pts.map(P), fill: c });
        else {
            const [x, y] = P([o.x, o.y]);
            ops.push({
                t: 'testo',
                x,
                y,
                s: plain(o.s),
                f: 'piccolo',
                c,
                align: o.a === 'middle' ? 'center' : o.a === 'end' ? 'right' : undefined
            });
        }
    }
    return { h: spec.h * k + 12, ops };
}

/** La testata: una banda scura con il marchio e il titolo. */
function testata(foglio, c) {
    const { out, P, x0, W } = foglio;
    // La testata: una banda scura con il marchio e il titolo.
    out.push({
        righe: [
            {
                h: 52,
                ops: [
                    { t: 'rett', x: 0, y: -P.margine, w: P.w, h: P.margine + 40, fill: COLORE.banda },
                    { t: 'testo', x: x0, y: -14, s: 'GAIA · BEYOND KNOWLEDGE', f: 'marchio', c: COLORE.lime },
                    { t: 'testo', x: x0, y: 16, s: 'Risultato della simulazione', f: 'titolo', c: COLORE.bandaTesto },
                    {
                        t: 'testo',
                        x: x0 + W,
                        y: 16,
                        s: c.ambito.length > 48 ? c.ambito.slice(0, 47) + '…' : c.ambito,
                        f: 'forte',
                        c: COLORE.bandaTesto,
                        align: 'right'
                    }
                ]
            }
        ],
        dopo: 12
    });
}

/** La valutazione, con la barra delle risposte esatte, errate e omesse. */
function quadroVoto(foglio, c, ops) {
    const { x0, W, misura } = foglio;
    const cx = x0 + W - 184,
        tono = c.sufficiente ? 'verde' : 'rosso';
    ops.push({ t: 'rett', x: cx, y: 0, w: 184, h: 128, r: 8, fill: COLORE[tono + 'Fondo'], stroke: COLORE[tono] });
    ops.push({ t: 'testo', x: cx + 14, y: 16, s: 'VALUTAZIONE', f: 'etichetta', c: COLORE[tono] });
    ops.push({ t: 'testo', x: cx + 14, y: 54, s: num(c.voto), f: 'voto', c: COLORE[tono] });
    ops.push({
        t: 'testo',
        x: cx + 14 + misura(num(c.voto), 'voto') + 4,
        y: 54,
        s: 'su 100',
        f: 'forte',
        c: COLORE[tono]
    });
    const k = c.conti,
        bw = 156,
        tot = Math.max(1, k.totale);
    let bx = cx + 14;
    for (const [n, col] of [
        [k.esatte, 'verde'],
        [k.errate, 'rosso'],
        [k.omesse, 'ambra']
    ]) {
        const w = (bw * n) / tot;
        if (w > 0) ops.push({ t: 'rett', x: bx, y: 70, w, h: 7, r: 2, fill: COLORE[col] });
        bx += w;
    }
    ops.push({
        t: 'testo',
        x: cx + 14,
        y: 94,
        s: `esatte ${k.esatte} · errate ${k.errate} · omesse ${k.omesse}`,
        f: 'piccolo',
        c: COLORE.inchiostro
    });
    ops.push({
        t: 'testo',
        x: cx + 14,
        y: 110,
        s: `punteggio grezzo ${num(k.grezzo)} su ${k.totale}`,
        f: 'piccolo',
        c: COLORE.tenue
    });
}

/** A sinistra i dati della prova, a destra la valutazione. */
function sintesi(foglio, c) {
    const { W, misura, x0, out } = foglio;
    // La sintesi: a sinistra i dati della prova, a destra la valutazione con le barre degli esiti.
    const colW = W - 196,
        ops = [];
    let y = 0;
    for (const [k, v] of c.meta) {
        const righe = avvolgi(v, 'testo', colW - 104, misura);
        ops.push({ t: 'testo', x: x0, y: y + 10, s: k.toUpperCase(), f: 'etichetta', c: COLORE.tenue });
        righe.forEach((s, i) =>
            ops.push({ t: 'testo', x: x0 + 104, y: y + 10 + i * passo('testo'), s, f: 'testo', c: COLORE.inchiostro })
        );
        y += Math.max(1, righe.length) * passo('testo') + 3;
    }
    quadroVoto(foglio, c, ops);
    out.push({ righe: [{ h: Math.max(y, 128) + 8, ops }], dopo: 6 });
}

/** Difficoltà, concetti da riprendere e il modo di ripetere la stessa prova. */
function ripetere(foglio, c) {
    const { x0, W, misura, out } = foglio;
    // Difficoltà, concetti da riprendere e il modo di ripetere la stessa prova.
    const coda = [];
    if (c.difficolta)
        coda.push(paragrafo('Per difficoltà: ' + c.difficolta, 'testo', x0, W, misura, COLORE.inchiostro, 2, 4));
    if (c.deboli.length) {
        coda.push(paragrafo('Concetti da riprendere', 'forte', x0, W, misura, COLORE.inchiostro, 4, 1));
        for (const d of c.deboli) coda.push(paragrafo('· ' + d, 'testo', x0 + 8, W - 8, misura, COLORE.rosso, 0, 1));
    } else coda.push(paragrafo('Nessun concetto lasciato indietro.', 'forte', x0, W, misura, COLORE.verde, 4, 2));
    coda.push(
        paragrafo(
            'Per ripetere la stessa prova, nel terminale: ' + c.ripeti,
            'testo',
            x0,
            W,
            misura,
            COLORE.inchiostro,
            8,
            2
        )
    );
    if (c.indirizzo) {
        const p = paragrafo(c.indirizzo, 'piccolo', x0, W, misura, COLORE.accento, 0, 2);
        p.ops.push({ t: 'link', x: x0, y: 0, w: W, h: p.h, uri: c.indirizzo });
        coda.push(p);
    }
    out.push({ righe: coda, dopo: 14 });
}

/** Un'opzione del quesito, con il colore del suo esito. */
function opzione(foglio, o, righe) {
    const { misura, W, x0 } = foglio;
    const tag =
        o.esatta && o.scelta
            ? 'la tua risposta, esatta'
            : o.esatta
              ? 'risposta esatta'
              : o.scelta
                ? 'la tua risposta'
                : '';
    const tagW = tag ? misura(tag, 'etichetta') + 8 : 0;
    const corpo = avvolgi(o.testo, 'testo', W - 40 - tagW, misura),
        lh = passo('testo'),
        h = corpo.length * lh + 5;
    const ops = [];
    const col = o.esatta ? 'verde' : o.scelta ? 'rosso' : null;
    if (col) ops.push({ t: 'rett', x: x0 + 2, y: 0, w: W - 4, h: h - 1, r: 4, fill: COLORE[col + 'Fondo'] });
    ops.push({
        t: 'rett',
        x: x0 + 8,
        y: 2.5,
        w: 14,
        h: 13,
        r: 3,
        fill: col ? COLORE[col] : '#ffffff',
        stroke: col ? null : COLORE.riga
    });
    ops.push({
        t: 'testo',
        x: x0 + 15,
        y: 12.6,
        s: o.id,
        f: 'forte',
        c: col ? '#ffffff' : COLORE.inchiostro,
        align: 'center'
    });
    corpo.forEach((s, i) =>
        ops.push({ t: 'testo', x: x0 + 30, y: 2 + i * lh + lh * 0.74, s, f: 'testo', c: COLORE.inchiostro })
    );
    if (tag)
        ops.push({
            t: 'testo',
            x: x0 + W - 8,
            y: 12.4,
            s: tag.toUpperCase(),
            f: 'etichetta',
            c: COLORE[col],
            align: 'right'
        });
    righe.push({ h: h + 2, ops });
}

/** Un quesito: l'esito, il testo, le opzioni, la spiegazione. */
function quesito(foglio, q) {
    const { misura, x0, W, out } = foglio;
    const righe = [],
        [parola, tono] = STATO[q.stato];
    const pill = misura(parola, 'etichetta') + 14;
    righe.push({
        h: 24,
        ops: [
            { t: 'rett', x: x0, y: 0, w: W, h: 19, r: 4, fill: COLORE.fondo },
            { t: 'rett', x: x0, y: 0, w: 3, h: 19, r: 1.5, fill: COLORE[tono] },
            { t: 'testo', x: x0 + 10, y: 13, s: `Quesito ${q.n}`, f: 'forte', c: COLORE.inchiostro },
            {
                t: 'testo',
                x: x0 + 70,
                y: 13,
                s: q.testa.length > 74 ? q.testa.slice(0, 73) + '…' : q.testa,
                f: 'piccolo',
                c: COLORE.tenue
            },
            { t: 'rett', x: x0 + W - pill - 5, y: 3.5, w: pill, h: 12, r: 6, fill: COLORE[tono] },
            {
                t: 'testo',
                x: x0 + W - pill / 2 - 5,
                y: 12.4,
                s: parola,
                f: 'etichetta',
                c: '#ffffff',
                align: 'center'
            }
        ]
    });
    righe.push(paragrafo(q.domanda, 'testo', x0 + 4, W - 8, misura, COLORE.inchiostro, 0, 5));
    if (q.figura) righe.push(disegno(q.figura, x0, W));
    for (const o of q.opzioni) {
        opzione(foglio, o, righe);
    }
    if (q.stato === 'errata')
        righe.push(
            paragrafo(
                'Perché la tua risposta è sbagliata: ' + q.perche,
                'testo',
                x0 + 4,
                W - 8,
                misura,
                COLORE.rosso,
                4,
                2
            )
        );
    if (q.stato === 'omessa')
        righe.push(
            paragrafo(
                'Nessuna risposta: un quesito omesso vale zero punti.',
                'testo',
                x0 + 4,
                W - 8,
                misura,
                COLORE.ambra,
                4,
                2
            )
        );
    righe.push(paragrafo('Spiegazione: ' + q.spiegazione, 'testo', x0 + 4, W - 8, misura, COLORE.inchiostro, 3, 2));
    out.push({ righe, dopo: 12 });
}

/** I blocchi del risultato: la sintesi in testa, poi un blocco per quesito, ciascuno fatto di righe che non si spezzano. */
export function blocchi(c, misura, P = PAGINA) {
    const x0 = P.margine,
        W = P.w - P.margine * 2,
        out = [];
    // Il foglio che ogni parte riempie: le misure e i blocchi già composti.
    const foglio = { P, misura, x0, W, out };
    testata(foglio, c);
    sintesi(foglio, c);
    ripetere(foglio, c);
    out.push({
        righe: [
            {
                h: 26,
                ops: [
                    { t: 'testo', x: x0, y: 14, s: 'Quesiti e correzioni', f: 'sezione', c: COLORE.inchiostro },
                    { t: 'rett', x: x0, y: 21, w: W, h: 1, fill: COLORE.riga }
                ]
            }
        ],
        dopo: 6,
        conIlSeguente: true
    });
    // Un blocco per quesito: intestazione con l'esito, testo, alternative segnate, motivo dell'errore e spiegazione.
    for (const q of c.quesiti) {
        quesito(foglio, q);
    }
    return out;
}

/**
 * Le pagine: ogni blocco resta intero quando sta in una pagina, altrimenti si spezza fra le sue righe. In fondo a
 * ogni pagina il piede con l'ambito, il seme e il numero della pagina.
 */
export function impagina(c, misura, P = PAGINA) {
    const lista = blocchi(c, misura, P),
        alto = P.margine,
        basso = P.h - P.margine - P.piede,
        utile = basso - alto;
    const pagine = [{ ops: [] }];
    let y = alto;
    const nuova = () => {
        pagine.push({ ops: [] });
        y = alto;
        // Dalla seconda pagina una testatina ricorda di che prova si tratta.
        pagine.at(-1).ops.push({
            t: 'testo',
            x: P.margine,
            y: y - 14,
            s: `GAIA · risultato della simulazione · ${c.ambito.length > 60 ? c.ambito.slice(0, 59) + '…' : c.ambito}`,
            f: 'piccolo',
            c: COLORE.tenue
        });
        pagine
            .at(-1)
            .ops.push({ t: 'rett', x: P.margine, y: y - 8, w: P.w - 2 * P.margine, h: 0.6, fill: COLORE.riga });
        y += 4;
    };
    const posa = r => {
        for (const o of r.ops) pagine.at(-1).ops.push({ ...o, y: o.y + y });
        y += r.h;
    };
    lista.forEach((b, i) => {
        const altezza = b.righe.reduce((s, r) => s + r.h, 0);
        // Il titolo di una sezione resta con il primo blocco che lo segue.
        const seguito =
            b.conIlSeguente && lista[i + 1] ? lista[i + 1].righe.slice(0, 3).reduce((s, r) => s + r.h, 0) : 0;
        if (y + altezza + seguito > basso && altezza + seguito <= utile && y > alto + 8) nuova();
        for (const r of b.righe) {
            if (y + r.h > basso && y > alto + 8) nuova();
            posa(r);
        }
        y += b.dopo || 0;
    });
    const n = pagine.length;
    pagine.forEach((p, i) => {
        p.ops.push({
            t: 'rett',
            x: P.margine,
            y: P.h - P.margine - 14,
            w: P.w - 2 * P.margine,
            h: 0.6,
            fill: COLORE.riga
        });
        p.ops.push({
            t: 'testo',
            x: P.margine,
            y: P.h - P.margine,
            s: `GAIA · Atlante scientifico · seme ${c.seme}`,
            f: 'piccolo',
            c: COLORE.tenue
        });
        p.ops.push({
            t: 'testo',
            x: P.w - P.margine,
            y: P.h - P.margine,
            s: `pagina ${i + 1} di ${n}`,
            f: 'piccolo',
            c: COLORE.tenue,
            align: 'right'
        });
    });
    return pagine;
}
