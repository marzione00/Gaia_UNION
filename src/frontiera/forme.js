/** Le forme delle galassie di frontiera (3.4.0): lo stesso codice genera le stelle e i posti delle stazioni di cinque
 * galassie diverse, e serve sia la scena 3D sia le mappe disegnate delle pagine. Coordinate proprie di ogni galassia:
 * il disco sta nel piano x, z, l'asse è y, il bordo visibile sta a circa RAGGIO unità dal centro. Funzioni pure. */
export const RAGGIO = 40;
export const FORME = Object.freeze(['anello', 'spirale-barrata', 'ellittica', 'anello-polare', 'nucleo-attivo']);
const DUE_PI = Math.PI * 2, { sin, cos, sqrt, abs, log, exp, min, max, pow } = Math;

/** Numeri casuali con seme, uguali su ogni macchina. */
export function sorte(seme) { let a = seme >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t ^= t + Math.imul(t ^ (t >>> 7), 61 | t); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
export const tinta = esa => [1, 3, 5].map(i => parseInt(esa.slice(i, i + 2), 16) / 255);
const mista = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);

/** I bracci della spirale barrata: partono dalle punte della barra e si aprono di mezzo giro abbondante. */
const BARRA = 15, braccio = (k, t) => { const r = BARRA + t * (RAGGIO - BARRA - 1), a = k * Math.PI + 2.05 * log(r / BARRA) / log(RAGGIO / BARRA) * 1.35; return [r * cos(a), 0, r * sin(a)]; };
/** Le tre orbite della galassia ellittica: raggio, inclinazione e fase, scelta perché nella mappa nessuna stazione ne copra un'altra. */
const ORBITE = [[14, .16, 2.241], [23, -.13, .8], [32.5, .1, .442]];
/** L'anello polare gira attorno al disco centrale, quasi perpendicolare al suo piano. */
const POLARE = { r: 30, incl: .2 }, polare = a => { const x = POLARE.r * cos(a), y = POLARE.r * sin(a); return [x * cos(POLARE.incl), y, x * sin(POLARE.incl)]; };

/**
 * Le stelle di una galassia: `n` punti di sette numeri, posizione, colore e grandezza, nell'ordine in cui conviene
 * disegnarli. Ogni tratto iniziale dell'elenco ha già la forma intera, così da lontano ne basta una parte.
 */
export function stelle(forma, n, colore, seme = 1) {
    if (!FORME.includes(forma)) throw Error('Forma di galassia sconosciuta: ' + forma);
    const r = sorte(seme * 7919 + FORME.indexOf(forma)), g = () => (r() + r() + r() + r() - 2) * .866, a = new Float32Array(n * 7), T = tinta(colore).map(v => v ** 1.7), caldo = [1, .74, .42], bianco = [.92, .95, 1], chiaro = mista(T, bianco, .1);
    const alone = () => { const d = 6 + pow(r(), .6) * 46, y = r() * 2 - 1, f = r() * DUE_PI, k = sqrt(1 - y * y); return [[d * k * cos(f), d * y * .8, d * k * sin(f)], mista(T, bianco, .5), .5, .35]; };
    const nucleo = (ampio, piatto) => { const d = pow(r(), 2.1) * ampio, y = r() * 2 - 1, f = r() * DUE_PI, k = sqrt(1 - y * y); return [[d * k * cos(f), d * y * piatto, d * k * sin(f)], mista(caldo, bianco, .25 + .3 * (1 - d / ampio)), .9, 1]; };
    const punto = {
        anello() {
            const u = r(); if (u < .05) return alone(); if (u < .3) return nucleo(10, .75);
            // L'anello ha cinque addensamenti, uno per settore, e un velo sottile che lo unisce al nucleo.
            if (u < .36) { const d = 9 + r() * 16, f = r() * DUE_PI; return [[d * cos(f), g() * .5, d * sin(f)], mista(T, caldo, .5), .55, .45]; }
            let f; do f = r() * DUE_PI; while (r() > .62 + .38 * cos(5 * f - Math.PI)); const d = 29.5 + g() * 3.1 + (r() < .12 ? 5 * r() : 0);
            return [[d * cos(f), g() * .75, d * sin(f)], r() < .12 ? bianco : mista(chiaro, caldo, .35 * r()), 1, 1];
        },
        'spirale-barrata'() {
            const u = r(); if (u < .05) return alone(); if (u < .16) return nucleo(7, .7);
            if (u < .36) { const x = (r() * 2 - 1) * BARRA * 1.04; return [[x, g() * .8, g() * (2.1 - abs(x) * .05)], mista(caldo, bianco, .3 * r()), .95, 1]; }
            if (u < .9) { const k = r() < .5 ? 0 : 1, t = pow(r(), .85), p = braccio(k, t), s = 1 + t * 1.9; return [[p[0] + g() * s, g() * (.45 + t * .25), p[2] + g() * s], r() < .12 ? bianco : mista(chiaro, [.6, .7, 1], .3 * r()), 1, 1]; }
            const d = 15 + r() * 24, f = r() * DUE_PI; return [[d * cos(f), g() * .7, d * sin(f)], chiaro, .55, .5];
        },
        ellittica() {
            const u = r(); if (u < .04) return alone();
            // Ammassi globulari: nodi piccoli e luminosi sparsi nell'alone.
            if (u < .09) { const c = floorDi(r, 26), q = sorte(9000 + c), d = 12 + q() * 26, y = q() * 2 - 1, f = q() * DUE_PI, k = sqrt(1 - y * y), s = .75; return [[d * k * cos(f) + g() * s, d * y * .62 + g() * s, d * k * sin(f) * .86 + g() * s], mista(mista(caldo, bianco, .4), T, .3), .7, .8]; }
            // Gusci sottili, le tracce di vecchie fusioni.
            if (u < .22) { const c = floorDi(r, 3), d = [20, 28, 36][c] + g() * .5, f = [.4, 2.6, 4.4][c] + g() * .75, y = g() * .45; return [[d * cos(f), d * y * .5, d * sin(f) * .86], chiaro, .75, .7]; }
            const d = pow(r(), 2) * 38, y = r() * 2 - 1, f = r() * DUE_PI, k = sqrt(1 - y * y), w = min(1, d / 30);
            return [[d * k * cos(f), d * y * .62, d * k * sin(f) * .86], mista(mista(caldo, bianco, .3), T, .35 + .6 * w), .9, min(1, .3 + d / 11)];
        },
        'anello-polare'() {
            const u = r(); if (u < .05) return alone(); if (u < .2) return nucleo(7, .6);
            if (u < .5) { const d = 2 + pow(r(), .8) * 16, f = r() * DUE_PI; return [[d * cos(f), g() * .55, d * sin(f)], mista(caldo, chiaro, d / 18), .9, 1]; }
            const f = r() * DUE_PI, p = polare(f), k = 1 + g() * .085, s = g() * .9; return [[p[0] * k - sin(POLARE.incl) * s, p[1] * k, p[2] * k + cos(POLARE.incl) * s], r() < .12 ? bianco : mista(chiaro, [.55, .65, 1], .35 * r()), 1, 1];
        },
        'nucleo-attivo'() {
            const u = r(); if (u < .04) return alone(); if (u < .2) return nucleo(5.5, .8);
            // I getti escono dai due poli, si aprono e finiscono in due lobi.
            if (u < .4) { const v = r() < .5 ? -1 : 1, h = pow(r(), .8) * 38, w = .25 + h * .045 + (h > 30 ? (h - 30) * .28 : 0), nodo = .5 + .5 * cos(h * .95); return [[g() * w, v * (2 + h), g() * w], mista([.75, .88, 1], T, min(1, h / 34)), .85 + .25 * nodo, .8 + .5 * nodo]; }
            const d = 5 + pow(r(), .75) * 27, k = floorDi(r, 3), f = k * DUE_PI / 3 + 2.4 * log(d / 5) + g() * .42; return [[d * cos(f), g() * (.4 + d * .012), d * sin(f)], mista(mista(caldo, T, min(1, d / 16)), bianco, r() < .2 ? .7 : .1), .9, .95];
        }
    }[forma];
    for (let i = 0; i < n; i++) {
        const [p, c, s, luce] = punto(), b = (.62 + r() * .38) * luce, j = i * 7, faro = r() < .003 ? 2.4 : 0;
        a[j] = p[0]; a[j + 1] = p[1]; a[j + 2] = p[2]; a[j + 3] = min(1, c[0] * b); a[j + 4] = min(1, c[1] * b); a[j + 5] = min(1, c[2] * b); a[j + 6] = (.35 + r() * .75) * s + faro;
    }
    return a;
}
function floorDi(r, k) { return min(k - 1, Math.floor(r() * k)); }

/** Il posto della stazione `i` di `n` nel settore `k` di `quanti`, e il punto dove sta bene il nome del settore. */
const POSTI = {
    anello: (k, K, i, n) => { const m = DUE_PI / K, f = -Math.PI / 2 + k * m + m * (.09 + .82 * (n > 1 ? i / (n - 1) : .5)), d = i % 2 ? 33 : 26.4; return [d * cos(f), i % 2 ? .6 : -.4, d * sin(f)]; },
    // I due bracci, ciascuno con un tratto interno e uno esterno.
    'spirale-barrata': (k, K, i, n) => { const fuori = k >= 2, t = (fuori ? .54 : .03) + .42 * (n > 1 ? i / (n - 1) : .5), p = braccio(k % 2, t), d = Math.hypot(p[0], p[2]), s = (i % 2 ? 1 : -1) * (1.1 + t); return [p[0] * (1 + s / d), 0, p[2] * (1 + s / d)]; },
    ellittica: (k, K, i, n) => { const [d, y, fase] = ORBITE[k], f = fase + DUE_PI * i / n; return [d * cos(f), d * sin(f + k) * y, d * sin(f) * .86]; },
    // I primi due settori nel disco, gli altri sull'anello.
    'anello-polare': (k, K, i, n) => { const u = n > 1 ? i / (n - 1) : .5; if (k < 2) { const f = k * Math.PI + .35 + u * (Math.PI - .7), d = 13.5; return [d * cos(f), 0, d * sin(f)]; } const m = DUE_PI / (K - 2); return polare(.12 + (k - 2) * m + m * (.08 + .76 * u)); },
    // Il primo settore attorno al nucleo, tre nel disco, l'ultimo lungo il getto.
    'nucleo-attivo': (k, K, i, n) => { const u = n > 1 ? i / (n - 1) : .5; if (k === 0) { const f = .5 + DUE_PI * i / n; return [9.5 * cos(f), 0, 9.5 * sin(f)]; } if (k === K - 1) return [0, 13 + 21 * u, 0]; const m = DUE_PI / 3, f = -.4 + (k - 1) * m + m * (.08 + .8 * u), d = i % 2 ? 27 : 21; return [d * cos(f), 0, d * sin(f)]; }
};
/** Le stazioni di una galassia del registro con il loro posto, nell'ordine del registro, e il centro di ogni settore. */
export function posti(galassia) {
    const f = POSTI[galassia.forma], K = galassia.settori.length; if (!f) throw Error('Forma di galassia sconosciuta: ' + galassia.forma);
    const stazioni = galassia.settori.flatMap((s, k) => s.stazioni.map((u, i) => ({ id: u.id, settore: k, posto: f(k, K, i, s.stazioni.length) })));
    // Dove le stazioni fanno il giro del centro, il nome del settore sta sulla loro orbita, fra l'ultima e la prima.
    const settori = galassia.settori.map((s, k) => { const l = stazioni.filter(x => x.settore === k), giro = galassia.forma === 'ellittica' || galassia.forma === 'nucleo-attivo' && !k, c = giro ? f(k, K, -.5, l.length) : [0, 1, 2].map(j => l.reduce((t, x) => t + x.posto[j], 0) / l.length); return { nome: s.nome, centro: c, stazioni: l.map(x => x.id) }; });
    return { stazioni, settori };
}
/** Come si guarda ogni galassia nella sua mappa: giro attorno all'asse e altezza dell'occhio, in radianti. */
export const VISTE = Object.freeze({ anello: [.35, .72], 'spirale-barrata': [.2, .8], ellittica: [.3, .6], 'anello-polare': [.42, .34], 'nucleo-attivo': [.3, .5] });

/** I posti dei nomi dei settori: ciascuno appena fuori dalle sue stazioni, dalla parte opposta al centro `c`, senza coprire
 * i rettangoli `presi` e dentro i `limiti`. `nomi` porta punto e misure; chi non ci sta torna `null`. */
export function nomiSettori(c, nomi, presi, limiti) {
    const occupati = [...presi], libero = q => q.x >= limiti.x && q.y >= limiti.y && q.x + q.w <= limiti.x + limiti.w && q.y + q.h <= limiti.y + limiti.h && !occupati.some(o => o.x < q.x + q.w + 2 && o.x + o.w + 2 > q.x && o.y < q.y + q.h && o.y + o.h > q.y);
    return nomi.map(({ x, y, w, h }) => {
        const a = Math.atan2(y - c[1], x - c[0]); for (const d of [14, 26, 40, 58, 80, 104]) for (const p of [0, .3, -.3, .6, -.6, 1, -1, 1.5, -1.5, 2.2, -2.2, Math.PI]) { const u = cos(a + p), v = sin(a + p), q = { x: x + u * (d + w / 2 * abs(u)) - w / 2, y: y + v * (d + h / 2) - h / 2, w, h }; if (libero(q)) { occupati.push(q); return q; } }
        return null;
    });
}
/** La mappa piana di una galassia, vista da VISTE: punti in un riquadro 0..lato, per le pagine e la versione leggera. */
export function mappa(galassia, { lato = 400, punti = 700, seme = 3, corpo = 11 } = {}) {
    const [giro, alto] = VISTE[galassia.forma], cg = cos(giro), sg = sin(giro), ca = cos(alto), sa = sin(alto), k = lato / (2 * RAGGIO * 1.12);
    const P = ([x, y, z]) => { const u = cg * x - sg * z, v = sg * x + cg * z; return [lato / 2 + u * k, lato / 2 + (v * sa - y * ca) * k]; }, { stazioni, settori } = posti(galassia), a = stelle(galassia.forma, punti, galassia.colore, seme);
    const qui = stazioni.map(s => ({ ...s, xy: P(s.posto) })), misure = settori.map(s => { const [x, y] = P(s.centro); return { x, y, w: s.nome.length * corpo * .56 + 8, h: corpo * 1.4 }; });
    const nomi = nomiSettori(P([0, 0, 0]), misure, qui.map(s => ({ x: s.xy[0] - 8, y: s.xy[1] - 8, w: 16, h: 16 })), { x: 0, y: 0, w: lato, h: lato });
    return { lato, stazioni: qui, settori: settori.map((s, k) => ({ ...s, riquadro: nomi[k] })), stelle: Array.from({ length: punti }, (_, i) => P([a[i * 7], a[i * 7 + 1], a[i * 7 + 2]])).filter(([x, y]) => x > 0 && y > 0 && x < lato && y < lato) };
}

/** Quanto si estende ogni galassia vista da VISTE, in raggi, a destra e in alto; `gaia` è la prima galassia. */
export const ESTESE = Object.freeze({ anello: [.92, .62], 'spirale-barrata': [1.02, .68], ellittica: [.96, .66], 'anello-polare': [.8, .8], 'nucleo-attivo': [.82, .92], gaia: [1, .52] });
/** Dove vanno le galassie dell'ammasso in un riquadro: tre colonne sugli schermi larghi, due sul telefono, una riga sola
 * dove l'altezza manca. `nome` è l'altezza tenuta per le scritte sotto ogni galassia. Vince la griglia che le fa più grandi. */
export function griglia({ x, y, w, h }, forme, nome = 74) {
    let scelta = null; const n = forme.length;
    for (const colonne of [2, 3, 6]) {
        const file = Math.ceil(n / colonne), cw = w / colonne, ch = h / file, raggi = forme.map(f => min(cw * .47 / ESTESE[f][0], (ch - nome - 10) / 2 / ESTESE[f][1])), m = min(...raggi);
        // Le scritte vogliono larghezza, e due file riempiono meglio uno schermo largo di una sola.
        const voto = m * min(1, cw / 175) * (colonne === 6 ? .8 : 1);
        if (!scelta || voto > scelta.voto) scelta = { voto, m, colonne, celle: forme.map((f, i) => { const r = min(raggi[i], m * 1.22), cx = x + cw * (i % colonne + .5), cy = y + ch * (Math.floor(i / colonne) + .5) - nome / 2; return { x: x + cw * (i % colonne), y: y + ch * Math.floor(i / colonne), w: cw, h: ch, cx, cy, r: max(8, r), base: cy + r * ESTESE[f][1] }; }) };
    }
    return scelta;
}
