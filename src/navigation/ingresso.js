// L'ingresso di GAIA (2.8.0): la galassia vera a tutto schermo, una frase che dice che cos'è il sito, quattro modi di
// cominciare con la loro spiegazione e i nomi delle discipline accanto ai bracci. Prima era una finestra scura che
// copriva la galassia con quattro pulsanti senza spiegazione. La disposizione sceglie quanto testo mostrare secondo lo
// spazio, così i pulsanti restano di almeno 44 pixel e nulla si tocca su qualunque schermo.
import { color } from '../renderer/math.js';
import { palette, theme, DISCIPLINE } from '../ui/toolkit.js';
import { fittedRows } from '../ui/text-rows.js';
import { AREAS, UNIT_COUNT } from '../scene/systems.js';
import { inquadraOrbita, nomiFrontiera } from './attorno.js';
import { scaledText } from './text.js';

const NOMI = ['Matematica', 'Fisica', 'Chimica', 'Biologia'];
export const TITOLO = 'Impara le scienze esplorando una galassia';
const UNITA = `GAIA raccoglie ${UNIT_COUNT} unità di matematica, fisica, chimica e biologia. Ogni braccio della galassia è una disciplina, ogni area riunisce argomenti vicini e sui suoi pianeti trovi le unità, ciascuna con lezione, laboratorio e verifica.`;
export const LUNGA = `${UNITA} Attorno, cinque galassie di frontiera portano agli argomenti dell’università.`;
const BREVE = `Al centro ${UNIT_COUNT} unità di matematica, fisica, chimica e biologia. Attorno, cinque galassie con argomenti dell’università.`,
    /** Dove le galassie della frontiera mancano, il testo parla della sola galassia centrale. */
    SOLA = `${UNIT_COUNT} unità di matematica, fisica, chimica e biologia. Ogni braccio è una disciplina, sui pianeti trovi le lezioni.`;
/** Le quattro vie: chiave del pulsante, titolo, spiegazione lunga e breve, icona. */
export const VIE = [
    [
        'welcome-map',
        'Esplora la galassia',
        'Scegli un’area della mappa, scendi sui suoi pianeti e apri l’unità che ti interessa.',
        'Aree, pianeti e unità da visitare in 3D.',
        'pianeta'
    ],
    [
        'welcome-study',
        'Studia un argomento',
        `L’elenco delle ${UNIT_COUNT} unità: lezione su tre livelli, laboratorio e domande di verifica.`,
        'L’elenco di tutte le lezioni, per disciplina.',
        'libro'
    ],
    [
        'welcome-sim',
        'Mettiti alla prova',
        'Quesiti a risposta multipla su un’unità o su una disciplina, con voto e correzioni.',
        'Quesiti a scelta multipla, con voto e correzioni.',
        'prova'
    ],
    [
        'welcome-paths',
        'Segui un percorso',
        'Unità in ordine di studio, una tappa dopo l’altra, fino a un obiettivo.',
        'Unità in ordine, una tappa dopo l’altra.',
        'percorso'
    ]
];
const righe = (R, testo, largo, stile) => (testo ? fittedRows(R, [testo], largo, stile).slice(0, -1) : []);
/** Le stesse righe, ma di lunghezza simile: evita l'ultima riga con una parola sola. */
function pari(R, testo, largo, stile) {
    let r = righe(R, testo, largo, stile);
    for (let l = largo * 0.96, n = r.length; n > 1 && l > largo * 0.5; l *= 0.96) {
        const q = righe(R, testo, l, stile);
        if (q.length > n) break;
        r = q;
    }
    return r;
}
/** Lo stile più grande con cui il testo sta in `max` righe senza spezzare una parola. */
function misura(R, testo, largo, stili, max) {
    for (const s of stili) {
        const r = righe(R, testo, largo, s);
        if (r.length <= max && testo.split(' ').every(p => R.textWidth(p, s) <= largo)) return { stile: s, righe: r };
    }
    const s = stili.at(-1);
    return { stile: s, righe: righe(R, testo, largo, s).slice(0, max) };
}
/** Lo spazio delle cinque luci colorate davanti al nome della frontiera. */
const ASTRI = 62;
const ALTEZZA = { number: 48, head: 35, sub: 27, body: 23, mini: 19, micro: 17 };

/** Dove va ogni cosa. `voci` sono i pulsanti brevi sotto le vie, `visita` dice se offrire la prima visita guidata. */
export function disposizione(R, scale, { voci = [], visita = false, frontiera = false } = {}) {
    const w = R.w,
        h = R.h,
        wide = w >= 1000 && h >= 600,
        pad = w < 500 ? 12 : wide ? 36 : 20,
        top = (w < 850 ? 106 : 90) + (wide ? 26 : 6),
        bottom = h - (wide ? 58 : 44),
        W = w - 2 * pad;
    const cols = w >= 720 || (h < 480 && w >= 520) ? 4 : 2,
        gap = w < 500 ? 8 : 12,
        cw = (W - (cols - 1) * gap) / cols,
        sc = Math.min(scale, 1.25),
        tw = wide ? Math.min(640, W * 0.46) : W;
    const titoli = wide ? ['number', 'head'] : w >= 720 || h >= 700 ? ['head', 'sub'] : ['sub', 'body'];
    // Con le galassie della frontiera la finestra vuole più spazio (3.13.1): sul telefono glielo lasciano le spiegazioni,
    // poi il testo e le voci strette in una fila. Se anche così l'orbita non ci sta, l'ingresso è quello della sola galassia.
    const conOrbita = [
            { testo: wide ? LUNGA : BREVE, spiega: true, giro: true },
            { testo: BREVE, spiega: wide, giro: true },
            { testo: '', spiega: false, giro: true, strette: true },
            { testo: '', spiega: false, giro: false, strette: true }
        ].map(l => ({ ...l, vista: 0, orbita: true })),
        livelli = [
            ...(frontiera ? conOrbita : []),
            { testo: wide ? UNITA : SOLA, spiega: true, giro: true, vista: wide ? 0 : 150 },
            { testo: SOLA, spiega: wide, giro: true, vista: wide ? 0 : 110 },
            { testo: SOLA, spiega: false, giro: true, vista: wide ? 0 : 50 },
            { testo: SOLA, spiega: false, giro: false, vista: 40 },
            { testo: '', spiega: false, giro: true, vista: 30 },
            { testo: '', spiega: false, giro: false, vista: 0 }
        ];
    let esito = null;
    for (const L of livelli) {
        const scelto = misura(R, TITOLO, tw / sc, titoli, 2),
            titolo = {
                stile: scelto.stile,
                righe: scelto.righe.length > 1 ? pari(R, TITOLO, tw / sc, scelto.stile) : scelto.righe
            },
            sotto = pari(R, L.testo, tw / scale, wide || h >= 700 ? 'body' : 'mini'),
            st = wide || h >= 700 ? 'body' : 'mini';
        const ht = titolo.righe.length * ALTEZZA[titolo.stile] * sc,
            hs = sotto.length ? sotto.length * ALTEZZA[st] * scale + (wide ? 14 : 8) : 0;
        const carte = VIE.map(([id, nome, lunga, breve, icona]) => {
            const ampia = cw - 28,
                accanto = L.spiega && cw >= 220 ? ampia : ampia - 34,
                nomeR = misura(
                    R,
                    nome,
                    (L.spiega ? accanto : Math.max(accanto, 40)) / sc,
                    L.spiega && wide ? ['sub', 'body', 'mini'] : ['body', 'mini', 'micro'],
                    2
                ),
                stile = wide ? 'mini' : 'micro';
            return {
                id,
                nome,
                icona,
                nomeR,
                stile,
                spiega: L.spiega ? righe(R, wide ? lunga : breve, ampia / sc, stile) : [],
                detta: lunga
            };
        });
        const hn = Math.max(...carte.map(c => c.nomeR.righe.length * ALTEZZA[c.nomeR.stile])) * sc,
            hd = L.spiega ? Math.max(...carte.map(c => c.spiega.length * ALTEZZA[c.stile])) * sc : 0;
        const conIcona = L.spiega && cw >= 220,
            hc = L.spiega
                ? 14 + (conIcona ? 34 : 0) + Math.max(hn, conIcona ? 0 : 24) + 6 + hd + 12
                : Math.max(52, hn + 16),
            file = Math.ceil(4 / cols),
            hC = file * hc + (file - 1) * gap;
        // Sotto le vie: le voci brevi e, finché non è stata fatta, la prima visita guidata.
        const larghe = voci.map(v => R.textWidth(v.esteso || v.nome, 'mini') * sc + 34 + (v.astri ? ASTRI : 0)),
            giro = L.giro && visita,
            unaRiga = wide && larghe.reduce((a, b) => a + b + 8, 0) + (giro ? 3 * 104 + 190 * sc : 0) <= W;
        const doppia = cols === 2 && voci.length >= 3,
            strette = doppia && !!L.strette,
            fileVoci = voci.length ? (doppia && !(strette && voci.length === 3) ? 2 : 1) : 0,
            etichetta = giro && !unaRiga ? 20 * sc : 0,
            hV = fileVoci * 52 - (fileVoci ? 8 : 0),
            hG = giro && !unaRiga ? etichetta + 44 + 8 : 0;
        const hB = hC + gap + hV + hG,
            resto = bottom - top - hB - (wide ? 0 : ht + hs),
            basta = wide ? bottom - top - hB - 24 >= ht + hs : resto >= L.vista,
            y0 = bottom - hB,
            finestra = wide
                ? { x: pad + tw + 20, y: top - 20, w: W - tw - 20, h: y0 - top + 4 }
                : { x: pad, y: top + ht + hs + 4, w: W, h: Math.max(20, y0 - top - ht - hs - 12) },
            orbita = L.orbita && basta ? inquadraOrbita(finestra, h, { scala: sc }) : null;
        esito = {
            wide,
            pad,
            top,
            bottom,
            W,
            cols,
            gap,
            cw,
            sc,
            scale,
            tw,
            titolo,
            sotto,
            stileSotto: st,
            ht,
            hs,
            carte,
            hc,
            conIcona,
            hB,
            spiega: L.spiega,
            giro,
            unaRiga,
            doppia,
            strette,
            etichetta,
            larghe,
            y0,
            finestra,
            orbita,
            posti: orbita?.posti || []
        };
        if (L.orbita ? orbita : basta) break;
    }
    const { y0, ht, hs } = esito,
        testoY = wide ? top + Math.max(0, (y0 - 24 - top - ht - hs) * 0.42) : top;
    return { ...esito, testoY };
}

function icona(R, tipo, cx, cy, c) {
    const giro = (rx, ry, incl = 0, a0 = 0, a1 = Math.PI * 2) => {
        const p = [];
        for (let i = 0; i <= 26; i++) {
            const a = a0 + ((a1 - a0) * i) / 26,
                x = rx * Math.cos(a),
                y = ry * Math.sin(a);
            p.push([cx + x * Math.cos(incl) - y * Math.sin(incl), cy + x * Math.sin(incl) + y * Math.cos(incl)]);
        }
        return p;
    };
    if (tipo === 'pianeta') {
        R.polyline(giro(7.5, 7.5), c, 1.9);
        R.polyline(giro(14, 4.6, -0.45, -0.62, Math.PI + 0.62), c, 1.7);
    } else if (tipo === 'libro') {
        R.polyline(
            [
                [cx, cy - 6],
                [cx - 11, cy - 9],
                [cx - 11, cy + 7],
                [cx, cy + 10],
                [cx + 11, cy + 7],
                [cx + 11, cy - 9],
                [cx, cy - 6],
                [cx, cy + 10]
            ],
            c,
            1.8
        );
        R.line([cx - 8, cy - 3], [cx - 3, cy - 1.6], c, 1.4);
        R.line([cx - 8, cy + 1.6], [cx - 3, cy + 3], c, 1.4);
    } else if (tipo === 'prova') {
        R.roundRect(cx - 10, cy - 10, 20, 20, 4, color('#000000', 0), c);
        R.polyline(
            [
                [cx - 5, cy],
                [cx - 1.4, cy + 4],
                [cx + 6, cy - 5]
            ],
            c,
            2.3
        );
    } else {
        const p = [
            [cx - 11, cy + 7],
            [cx - 3, cy - 3],
            [cx + 4, cy + 4],
            [cx + 11, cy - 8]
        ];
        R.polyline(p, c, 1.6);
        p.forEach(([x, y]) => R.roundRect(x - 2.8, y - 2.8, 5.6, 5.6, 2.8, c));
    }
}
const tocca = (a, b, m = 6) => a.x < b.x + b.w + m && a.x + a.w + m > b.x && a.y < b.y + b.h + m && a.y + a.h + m > b.y;
/** I nomi delle discipline accanto ai bracci: ciascuno segue un'area del proprio braccio, la più esterna che ci sta. */
export function nomiDeiBracci(R, punti, F, sc, prima = null, occupati = []) {
    if (F.h < 120 || F.w < 260) return [];
    const cx = F.x + F.w / 2,
        cy = F.y + F.h / 2,
        sta = (r, fatti) =>
            r.x >= F.x &&
            r.y >= F.y &&
            r.x + r.w <= F.x + F.w &&
            r.y + r.h <= F.y + F.h &&
            !fatti.some(f => tocca(r, f)) &&
            !occupati.some(o => tocca(r, o, 2));
    const riquadro = (k, p, su) => {
            const w = R.textWidth(NOMI[k], 'mini') * sc + 40;
            return { k, index: p.index, su, x: p.x - w / 2, y: p.y + su, w, h: 44 };
        },
        per = new Map(punti.filter(p => p.type === 'system' && p.depth > 0).map(p => [p.index, p]));
    if (prima?.length) {
        const stessi = [];
        for (const n of prima) {
            const p = per.get(n.index),
                r = p && riquadro(n.k, p, n.su);
            if (!r || !sta(r, stessi)) break;
            stessi.push(r);
        }
        if (stessi.length === prima.length) return stessi;
    }
    // Sopra l'area, altrimenti sotto o sull'area stessa. Dove la finestra è bassa si provano altri ordini, e se tre nomi
    // su quattro è il massimo non se ne scrive nessuno: farebbero pensare che una disciplina manchi.
    for (const ordine of [
        [-58, 14, -22],
        [-22, -58, 14],
        [14, -58, -22]
    ])
        for (const verso of [
            [0, 1, 2, 3],
            [3, 2, 1, 0]
        ]) {
            const fatti = [];
            for (const k of verso) {
                const aree = [...per.values()]
                        .filter(p => AREAS[p.index]?.sector === k)
                        .map(p => ({ p, d: Math.hypot((p.x - cx) / F.w, (p.y - cy) / F.h) }))
                        .sort((a, b) => b.d - a.d),
                    scelta = ordine.flatMap(su => aree.map(({ p }) => riquadro(k, p, su))).find(r => sta(r, fatti));
                if (!scelta) break;
                fatti.push(scelta);
            }
            if (fatti.length === 4) return fatti;
        }
    return [];
}

/** Una riga del sottotitolo: i nomi delle discipline hanno il colore del loro braccio e fanno da legenda. */
function aColori(R, riga, x, y, stile, scale) {
    let prima = '';
    for (const pezzo of riga.split(/(?<=\s)/)) {
        const k = NOMI.findIndex(n => pezzo.toLowerCase().startsWith(n.toLowerCase())),
            nome = k < 0 ? '' : pezzo.slice(0, NOMI[k].length),
            da = x + R.textWidth(prima, stile) * scale;
        if (nome) scaledText(R, nome, da, y, stile, DISCIPLINE[k], scale);
        const resto = pezzo.slice(nome.length).trimEnd();
        if (resto) scaledText(R, resto, da + R.textWidth(nome, stile) * scale, y, stile, color('#cbd6e8'), scale);
        prima += pezzo;
    }
}

/** I veli dietro le scritte, il titolo e il sottotitolo. */
function titolo(v) {
    const { D, R, pad, h, notte, w, sc, scale } = v;
    // Veli sotto le scritte, sfumati: la galassia resta visibile e il testo resta leggibile.
    if (D.wide)
        R.shadeRect(0, 82, D.tw + pad + 170, h - 118, notte, u => 0.86 * Math.min(1, Math.max(0, (1 - u) * 1.9)), 14);
    else {
        const a = D.ht + D.hs + 66;
        R.shadeRect(0, 98, w, a, notte, (u, v) => 0.9 * Math.min(1, ((1 - v) * a) / 66), 12);
    }
    R.shadeRect(0, D.y0 - 60, w, h - D.y0 + 26, notte, (u, v) => 0.8 * Math.min(1, v * 3), 10);
    let y = D.testoY;
    D.titolo.righe.forEach(t => {
        scaledText(R, t, pad, y, D.titolo.stile, palette.pale, sc);
        y += ALTEZZA[D.titolo.stile] * sc;
    });
    y += D.wide ? 14 : 8;
    D.sotto.forEach(t => {
        aColori(R, t, pad, y, D.stileSotto, scale);
        y += ALTEZZA[D.stileSotto] * scale;
    });
}

/** I nomi delle discipline, scritti sui bracci della galassia. */
function nomiBracci(v, nomi, azioni) {
    const { stato, sc, R, cornice, premibile } = v;
    nomi.forEach(n => {
        const id = 'braccio-' + n.k,
            s = stato(id),
            ph = 28 * sc,
            py = n.y + 22 - ph / 2;
        R.roundRect(n.x, py, n.w, ph, ph / 2, color(s.sopra ? theme.hover : theme.bg, 0.82), [
            ...DISCIPLINE[n.k].slice(0, 3),
            s.sopra ? 1 : 0.55
        ]);
        if (s.fuoco) cornice(n.x, py, n.w, ph, ph / 2 + 3);
        R.roundRect(n.x + 11, n.y + 18, 8, 8, 4, DISCIPLINE[n.k]);
        scaledText(R, NOMI[n.k], n.x + 26, py + (ph - 14 * sc) / 2 - 1, 'mini', palette.pale, sc);
        premibile(id, `Vai al braccio della ${NOMI[n.k]}`, n.x, n.y, n.w, n.h, () => azioni.braccio(n.k));
    });
}

/** L'interno di una carta: l'icona, il nome e la spiegazione. */
function carta(v, c, x, yy, tinta) {
    const { D, R, sc } = v;
    if (D.conIcona) {
        icona(R, c.icona, x + 27, yy + 29, tinta);
        let ty = yy + 50;
        c.nomeR.righe.forEach(t => {
            scaledText(R, t, x + 14, ty, c.nomeR.stile, palette.pale, sc);
            ty += ALTEZZA[c.nomeR.stile] * sc;
        });
        ty += 5;
        c.spiega.forEach(t => {
            scaledText(R, t, x + 14, ty, c.stile, color('#b9c6db'), sc);
            ty += ALTEZZA[c.stile] * sc;
        });
    } else {
        const hn = c.nomeR.righe.length * ALTEZZA[c.nomeR.stile] * sc,
            primo = D.spiega ? yy + 14 : yy + (D.hc - hn) / 2 + 1;
        icona(R, c.icona, x + 24, D.spiega ? yy + 14 + Math.max(24, hn) / 2 - 1 : yy + D.hc / 2, tinta);
        c.nomeR.righe.forEach((t, k) =>
            scaledText(
                R,
                t,
                x + 44,
                primo + k * ALTEZZA[c.nomeR.stile] * sc + (D.spiega && hn < 24 ? (24 - hn) / 2 : 0),
                c.nomeR.stile,
                palette.pale,
                sc
            )
        );
        c.spiega.forEach((t, k) =>
            scaledText(
                R,
                t,
                x + 14,
                yy + D.hc - 12 - (c.spiega.length - k) * ALTEZZA[c.stile] * sc,
                c.stile,
                color('#b9c6db'),
                sc
            )
        );
    }
}

/** Le voci sotto le carte, in una riga o in due. */
function vociRapide(v, voci) {
    const { pad, D, cols, gap, breve } = v;
    let x = pad,
        yy = D.y0 + Math.ceil(4 / cols) * (D.hc + gap);
    const primaVoce = voci[0]?.attiva ? 1 : 0;
    if (D.unaRiga)
        voci.forEach((v, i) => {
            breve(v.id, v.esteso || v.nome, x, yy, D.larghe[i], v.vai, v.attiva, v.astri);
            x += D.larghe[i] + 8;
        });
    else if (D.doppia) {
        // Due file: con tre voci la prima prende la fila intera, con quattro stanno due a due (3.4.0).
        // Sui telefoni bassi le ultime tre stanno in una fila sola, con il nome corto (3.13.1).
        const quarta = voci.length === 4,
            inFila = D.strette ? 3 : 2,
            ww = (D.W - 8 * (inFila - 1)) / inFila,
            sola = D.strette ? quarta : voci.length === 3;
        voci.forEach((v, i) => {
            const k = sola ? i + inFila - 1 : i,
                intera = sola && !i;
            breve(
                v.id,
                D.strette && !intera ? v.corto || v.nome : v.nome,
                intera ? pad : pad + (k % inFila) * (ww + 8),
                yy + (intera ? 0 : Math.floor(k / inFila) * 52),
                intera ? D.W : ww,
                v.vai,
                v.attiva,
                v.astri,
                v.nome
            );
        });
        yy += D.strette && !quarta ? 52 : 104;
    } else if (voci.length) {
        const ww = (D.W - 8 * (voci.length - 1)) / (voci.length + primaVoce * 0.6);
        voci.forEach((v, i) => {
            const q = i === 0 && primaVoce ? ww * 1.6 : ww;
            breve(v.id, v.nome, x, yy, q, v.vai, v.attiva, v.astri);
            x += q + 8;
        });
        yy += 52;
    }

    return yy;
}

/** Le tre visite guidate. */
function giriGuidati(v, yy, azioni) {
    const { D, pad, breve, R, sc, U } = v;
    if (D.giro) {
        const chi = [
            ['studente', 'Studente'],
            ['docente', 'Docente'],
            ['curioso', 'Curioso']
        ];
        if (D.unaRiga) {
            let dx = pad + D.W;
            [...chi].reverse().forEach(([k, l]) => {
                dx -= 96;
                breve('welcome-tour-' + k, l, dx, yy, 96, () => azioni.visita(k));
                dx -= 8;
            });
            scaledText(
                R,
                'Prima visita guidata:',
                dx - R.textWidth('Prima visita guidata:', 'mini') * sc - 6,
                yy + 14,
                'mini',
                palette.lime,
                sc
            );
        } else {
            scaledText(R, 'Prima visita guidata, in tre passi:', pad, yy, 'mini', palette.lime, sc);
            const ww = (D.W - 16) / 3;
            chi.forEach(([k, l], i) =>
                breve('welcome-tour-' + k, l, pad + i * (ww + 8), yy + D.etichetta, ww, () => azioni.visita(k))
            );
        }
        chi.forEach(([k, l]) => {
            const b = U.buttons.find(b => b.id === 'atlas-welcome-tour-' + k);
            if (b) b.label = `Prima visita guidata per ${l.toLowerCase()}`;
        });
    }
}

/** Disegna l'ingresso e registra i pulsanti. `azioni` ha una funzione per ogni via, voce, disciplina e visita. */
export function disegnaIngresso(R, U, D, { voci, azioni, nomi = [], galassie = [] }) {
    const { pad, gap, cw, cols, sc, scale } = D,
        w = R.w,
        h = R.h,
        notte = color(theme.bg, 1);
    const premibile = (id, label, x, yy, ww, hh, action) =>
            U.buttons.push({ id: 'atlas-' + id, label, x, y: yy, w: ww, h: hh, action, disabled: false, key: '' }),
        stato = id => ({ sopra: U.hover === 'atlas-' + id, fuoco: U.focus === 'atlas-' + id });
    const cornice = (x, yy, ww, hh, r) =>
        R.roundRect(x - 3, yy - 3, ww + 6, hh + 6, r, color('#000000', 0), color('#ffffff', 0.85));
    const breve = (id, nome, x, yy, ww, act, active = false, astri = null, detto = nome) => {
        U.button('atlas-' + id, '', x, yy, ww, 44, act, { active, aria: detto });
        const luci = astri?.length && R.textWidth(nome, 'mini') * sc + ASTRI < ww - 12 ? ASTRI : 0;
        let t = nome;
        const st = R.textWidth(t, 'mini') * sc > ww - 16 ? 'micro' : 'mini';
        while (t.length > 2 && R.textWidth(t + '…', st) * sc > ww - 14 && R.textWidth(nome, st) * sc > ww - 14)
            t = t.slice(0, -1);
        if (t !== nome) t = t.trimEnd() + '…';
        scaledText(
            R,
            t,
            x + (ww + luci) / 2,
            yy + (44 - 14 * sc) / 2 - 1,
            st,
            active ? color(theme.ink) : palette.pale,
            sc,
            { align: 'center' }
        );
        if (luci) {
            const da = x + (ww + luci - R.textWidth(t, st) * sc) / 2 - ASTRI + 4;
            astri.forEach((c, i) => R.roundRect(da + i * 10.5, yy + 18.5, 7, 7, 3.5, color(c)));
        }
    };
    // La pagina e le misure comuni alle sue parti.
    const v = { R, U, D, pad, gap, cols, sc, scale, w, h, notte, stato, cornice, premibile, breve };
    titolo(v);
    nomiFrontiera(v, D.posti, galassie, azioni);
    nomiBracci(v, nomi, azioni);
    D.carte.forEach((c, i) => {
        const x = pad + (i % cols) * (cw + gap),
            yy = D.y0 + Math.floor(i / cols) * (D.hc + gap),
            s = stato(c.id),
            forte = c.icona === 'prova',
            tinta = forte ? palette.lime : palette.cyan;
        R.roundRect(x, yy, cw, D.hc, 12, color(s.sopra ? theme.hover : theme.raised, s.sopra ? 0.97 : 0.9), [
            ...tinta.slice(0, 3),
            s.sopra ? 0.95 : forte ? 0.8 : 0.32
        ]);
        if (s.fuoco) cornice(x, yy, cw, D.hc, 14);
        carta(v, c, x, yy, tinta);
        premibile(c.id, `${c.nome}. ${c.detta}`, x, yy, cw, D.hc, azioni[c.id]);
    });
    const yy = vociRapide(v, voci);
    giriGuidati(v, yy, azioni);
}
