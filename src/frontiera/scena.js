/** La scena dell'ammasso (3.4.0): sei galassie viste da lontano e, una alla volta, le cinque della frontiera da vicino, con
 * le loro stazioni. Le stelle nascono da forme.js un tratto per quadro, così l'ingresso resta fluido; le mappe non girano
 * da sole. Chi la usa passa lo stato (la galassia aperta e la stazione scelta) e il riquadro libero dalle pagine. */
import { clamp, color, lookAt, mul, perspective, project, transform } from '../renderer/math.js';
import { palette, theme } from '../ui/toolkit.js';
import { contains, placeLabels } from '../navigation/atlas-model.js';
import { scaledText } from '../navigation/text.js';
import { RAGGIO, VISTE, griglia, nomiSettori, posti, stelle } from './forme.js';
import { PRIMA } from './ammasso.js';
import { cieloDellaMappa, INGRESSO, mettiInOrbita } from './corona.js';

const FOV = 0.7,
    LONTANO = 60,
    TRATTO = 40000,
    VOLO = 1250,
    /** Il volo dall'ingresso dentro una galassia, più lungo perché attraversa più spazio. */
    VOLO_INGRESSO = 1700,
    { sin, cos, tan, hypot, exp, log, min, max, PI } = Math;
/** Quanti tratti di stelle ha la galassia aperta, secondo la qualità grafica. Le altre ne tengono uno solo, così la
 * memoria della scheda grafica porta il dettaglio di una galassia alla volta. */
const TRATTI = { high: 6, balanced: 4, low: 2 };
const ORO = [1, 0.86, 0.62, 1];
const unisci = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t),
    normale = v => {
        const l = hypot(...v) || 1;
        return v.map(x => x / l);
    };
const ORDINE = {
    3: ['matematica', PRIMA, 'informatica', 'dati', 'quantum', 'cybersecurity'],
    altro: [PRIMA, 'matematica', 'informatica', 'dati', 'quantum', 'cybersecurity']
};
/** Un piccolo rollio diverso per ogni galassia: nella sua mappa la camera lo raddrizza. */
const ROLLIO = [0, -0.13, 0.16, -0.1, 0.06, 0.12];

export class Scena {
    constructor(R, ammasso) {
        this.R = R;
        this.ammasso = ammasso;
        this.volo = null;
        this.posa = null;
        this.scelta = undefined;
        this.giro = 0;
        this.alto = 0;
        this.zoom = 1;
        this.tira = 0;
        this.puntata = null;
        this.punti = [];
        this.luce = new Map();
        this.semi = new Set();
        this.fine = { id: null, tratti: 0 };
        const nomi = [PRIMA, ...ammasso.galassie.map(g => g.id)];
        this.corpi = nomi.map((id, i) => {
            const g = ammasso.galassia(id),
                [giro, alto] = g ? VISTE[g.forma] : [0, 0.45],
                e = [sin(giro) * cos(alto), sin(alto), cos(giro) * cos(alto)],
                d = [cos(giro), 0, -sin(giro)],
                u = [-sin(giro) * sin(alto), cos(alto), -cos(giro) * sin(alto)],
                c = cos(ROLLIO[i]),
                s = sin(ROLLIO[i]);
            // Le righe della rotazione: destra, alto e occhio della vista propria, con il rollio attorno all'asse di vista.
            const M = [d.map((v, k) => v * c - u[k] * s), d.map((v, k) => v * s + u[k] * c), e];
            return {
                id,
                g,
                forma: g?.forma || 'gaia',
                colore: color(g?.colore || '#dfe9f5'),
                giro,
                alto,
                M,
                M0: M,
                ...(g ? posti(g) : { stazioni: [], settori: [] }),
                centro: [0, 0, 0],
                scala: 0.2
            };
        });
        for (const k of this.corpi) if (k.g) R.makeCloud('fr-' + k.id, TRATTO);
    }
    corpo(id) {
        return this.corpi.find(k => k.id === id) || null;
    }
    /** Da coordinate proprie della galassia a quelle dell'ammasso. */
    fuori(k, p) {
        return k.M.map((r, i) => k.centro[i] + k.scala * (r[0] * p[0] + r[1] * p[1] + r[2] * p[2]));
    }
    verso(k, p) {
        return k.M.map(r => r[0] * p[0] + r[1] * p[1] + r[2] * p[2]);
    }
    modello(k) {
        const { M, scala: s, centro: c } = k;
        return new Float32Array([
            M[0][0] * s,
            M[1][0] * s,
            M[2][0] * s,
            0,
            M[0][1] * s,
            M[1][1] * s,
            M[2][1] * s,
            0,
            M[0][2] * s,
            M[1][2] * s,
            M[2][2] * s,
            0,
            ...c,
            1
        ]);
    }
    /** Mette le galassie nelle celle del riquadro intero: cambia solo con lo schermo, così i voli partono e arrivano fermi. */
    disponi(libero, scala) {
        if (this.corona) return;
        const { w, h } = this.R,
            chiave = [w, h, scala, ...Object.values(libero)].map(v => Math.round(v * 10)).join();
        if (chiave === this.chiave) return;
        this.chiave = chiave;
        const prova = griglia(
                libero,
                this.corpi.map(k => k.forma),
                74 * scala
            ),
            ordine = ORDINE[prova.colonne] || ORDINE.altro,
            corpi = ordine.map(id => this.corpo(id)),
            G = griglia(
                libero,
                corpi.map(k => k.forma),
                74 * scala
            ),
            perPixel = (2 * LONTANO * tan(FOV / 2)) / h;
        corpi.forEach((k, i) => {
            const c = G.celle[i],
                z = k.g ? (i % 2 ? -5 : 4) : 6,
                f = (LONTANO - z) / LONTANO;
            k.cella = c;
            k.centro = [(c.cx - w / 2) * perPixel * f, (h / 2 - c.cy) * perPixel * f, z];
            k.scala = (c.r * perPixel * f) / RAGGIO;
            k.M = k.M0;
        });
        this.inquadrature = new Map();
        this.volo = null;
        this.posa = null;
    }
    /** La distanza e il centro con cui una galassia sta nel riquadro libero, con il posto per i nomi. */
    inquadra(k, libero) {
        const chiave = k.id + Object.values(libero).map(Math.round).join();
        let q = this.inquadrature.get(chiave);
        if (q) return q;
        const { w, h } = this.R,
            mx = min(74, libero.w * 0.13),
            my = min(46, libero.h * 0.1),
            P = k.g
                ? [
                      ...k.stazioni.map(s => s.posto),
                      ...(k.forma === 'nucleo-attivo'
                          ? [
                                [0, -36, 0],
                                [0, 37, 0]
                            ]
                          : [])
                  ]
                : [
                      [-34, 0, 0],
                      [34, 0, 0],
                      [0, 0, 34],
                      [0, 0, -34]
                  ];
        const pr = perspective(FOV, w / h, 0.05, 400),
            dir = this.verso(k, [sin(k.giro) * cos(k.alto), sin(k.alto), cos(k.giro) * cos(k.alto)]),
            su = this.verso(k, [0, 1, 0]);
        let d = 3 * RAGGIO * k.scala,
            cu = 0,
            cv = 0;
        const L = lookAt(
                [0, 0, 0].map((_, i) => dir[i]),
                [0, 0, 0],
                su
            ),
            destra = [L[0], L[4], L[8]],
            alto = [L[1], L[5], L[9]];
        for (let giro = 0; giro < 14; giro++) {
            const t = k.centro.map((v, i) => v + destra[i] * cu + alto[i] * cv),
                vp = mul(
                    pr,
                    lookAt(
                        t.map((v, i) => v + dir[i] * d),
                        t,
                        su
                    )
                ),
                xy = P.map(p => project(this.fuori(k, p), vp, w, h)),
                x0 = min(...xy.map(p => p[0])),
                x1 = max(...xy.map(p => p[0])),
                y0 = min(...xy.map(p => p[1])),
                y1 = max(...xy.map(p => p[1])),
                pp = (2 * d * tan(FOV / 2)) / h;
            cu += ((x0 + x1) / 2 - w / 2) * pp;
            cv -= ((y0 + y1) / 2 - h / 2) * pp;
            d *= clamp(max((x1 - x0) / (libero.w - 2 * mx), (y1 - y0) / (libero.h - 2 * my)), 0.5, 2);
        }
        q = { d, cu, cv };
        this.inquadrature.set(chiave, q);
        return q;
    }
    /** La camera di una vista: l'ammasso intero o una galassia, con il giro e la distanza scelti da chi guarda. */
    vista(id, libero) {
        const k = id && this.corpo(id),
            { w, h } = this.R;
        if (!k) {
            const y = this.giro,
                p = this.alto,
                d = LONTANO * this.zoom;
            return {
                target: [0, 0, 0],
                eye: [d * sin(y) * cos(p), d * sin(p), d * cos(y) * cos(p)],
                up: [0, 1, 0],
                fov: FOV
            };
        }
        const q = this.inquadra(k, libero),
            g = k.giro + this.giro,
            a = clamp(k.alto + this.alto, 0.08, 1.35),
            dir = this.verso(k, [sin(g) * cos(a), sin(a), cos(g) * cos(a)]),
            up = this.verso(k, [0, 1, 0]),
            d = q.d * this.zoom,
            L = lookAt(dir, [0, 0, 0], up),
            destra = [L[0], L[4], L[8]],
            alto = [L[1], L[5], L[9]],
            pp = (2 * d * tan(FOV / 2)) / h;
        const du = q.cu - (libero.x + libero.w / 2 - w / 2) * pp,
            dv = q.cv + (libero.y + libero.h / 2 - h / 2) * pp,
            target = k.centro.map((v, i) => v + destra[i] * du + alto[i] * dv);
        return { target, eye: target.map((v, i) => v + dir[i] * d), up, fov: FOV };
    }
    /** Un volo dall'ingresso o verso l'ingresso è finito nell'ultimo quadro. */
    get arrivata() {
        return !!this.corona?.volo && !this.volo;
    }
    /** Passa dall'ammasso all'orbita attorno alla prima galassia, dove sta l'ingresso, o viceversa. La galassia aperta resta
     * identica nella finestra, perché la camera si sposta insieme a lei. */
    trasloca(posa = null, giro = 0) {
        this.corona = null;
        this.chiave = null;
        if (posa) mettiInOrbita(this, posa.eye, giro).volo = true;
        this.inquadrature = new Map();
    }
    /** Avanza la camera e le stelle. `quieto` toglie i voli. `da` è la vista da cui si arriva la prima volta: il nome di una
     * galassia, oppure la camera dell'ingresso con il suo `giro`. Con `stato.ingresso`, un'altra camera così, si torna lì. */
    aggiorna(stato, libero, { tutto = libero, ms = 16, quieto = false, qualita = 'high', scala = 1, da = null } = {}) {
        this.libero = libero;
        this.stato = stato;
        this.quieto = quieto;
        // L'ingresso ha lasciato le galassie in orbita: chi non arriva in volo da lì le ritrova nell'ammasso. Dal quadro dopo
        // l'arrivo anche la galassia aperta torna al suo posto, e nella finestra resta dov'era.
        if (this.corona && (!this.corona.volo || (this.arrivata && !stato.ingresso))) this.trasloca();
        const arrivo = stato.ingresso || null,
            id = arrivo ? INGRESSO : stato.galassia || null;
        if (da?.eye) {
            this.trasloca(da, da.giro);
            this.scelta = INGRESSO;
            this.posa = da;
            this.volo = null;
            for (const k of this.corpi) this.luce.set(k.id, 1);
            da = null;
        } else if (arrivo && !this.corona) {
            this.trasloca(arrivo, arrivo.giro);
            this.posa = this.scelta && this.posa ? this.vista(this.scelta, libero) : null;
            this.volo = null;
        }
        this.disponi(tutto, scala);
        if (da) {
            this.scelta = da;
            this.giro = this.alto = 0;
            this.zoom = 1;
            this.posa = this.vista(da, libero);
            this.volo = null;
            for (const k of this.corpi) this.luce.set(k.id, k.id === da ? 1 : 0);
        }
        if (this.scelta !== id) {
            const prima = this.scelta;
            this.scelta = id;
            this.giro = this.alto = this.tira = 0;
            this.zoom = 1;
            this.volo =
                prima === undefined || quieto || !this.posa
                    ? null
                    : {
                          da: this.posa,
                          u: 0,
                          durata: this.corona ? VOLO_INGRESSO : VOLO,
                          verso: arrivo || !id ? 'fuori' : prima && prima !== INGRESSO ? 'accanto' : 'dentro'
                      };
        }
        const meta = arrivo || this.vista(id, libero),
            V = this.volo;
        if (V) {
            V.u = min(1, V.u + min(120, ms) / V.durata);
            const t = V.u * V.u * (3 - 2 * V.u),
                A = V.da,
                a = A.eye.map((v, i) => v - A.target[i]),
                b = meta.eye.map((v, i) => v - meta.target[i]),
                da2 = hypot(...a),
                db = hypot(...b),
                tt = V.verso === 'dentro' ? 1 - (1 - t) ** 3 : V.verso === 'fuori' ? t ** 3 : t;
            const d = exp(log(da2) * (1 - t) + log(db) * t) * (V.verso === 'accanto' ? 1 + 1.1 * sin(PI * t) : 1),
                dir = normale(
                    unisci(
                        a.map(v => v / da2),
                        b.map(v => v / db),
                        t
                    )
                ),
                target = unisci(A.target, meta.target, tt);
            this.posa = {
                target,
                eye: target.map((v, i) => v + dir[i] * d),
                up: normale(unisci(A.up, meta.up, t)),
                fov: A.fov + (meta.fov - A.fov) * t,
                lens: unisci(A.lens || [0, 0], meta.lens || [0, 0], t)
            };
            if (V.u >= 1) this.volo = null;
        } else this.posa = meta;
        const { w, h } = this.R;
        this.vp = mul(
            perspective(this.posa.fov, w / h, 0.05, 900, this.posa.lens),
            lookAt(this.posa.eye, this.posa.target, this.posa.up)
        );
        const passo = quieto ? 1 : 1 - exp(-ms / (this.corona ? 560 : 260));
        for (const k of this.corpi) {
            const m = !id || arrivo || k.id === id ? 1 : 0,
                v = this.luce.get(k.id) ?? (id ? 0 : 1);
            this.luce.set(k.id, v + (m - v) * passo);
        }
        this.semina(id, TRATTI[qualita] || 6);
    }
    /** Un tratto di stelle per quadro: la galassia aperta, le altre, poi il dettaglio di quella aperta. */
    semina(id, tratti) {
        const R = this.R,
            corpi = this.corpi.filter(k => k.g && !this.semi.has(k.id)),
            k = corpi.find(k => k.id === id) || corpi[0],
            g = id && this.ammasso.galassia(id);
        this.pronta = false;
        if (k) {
            R.fillCloud('fr-' + k.id, stelle(k.forma, TRATTO, k.g.colore, 1));
            this.semi.add(k.id);
            return;
        }
        if (g && this.fine.id !== id) {
            R.makeCloud('fr-dettaglio', TRATTO * (TRATTI.high - 1));
            this.fine = { id, tratti: 0 };
        }
        if (g && this.fine.tratti < tratti - 1) {
            this.fine.tratti++;
            R.fillCloud('fr-dettaglio', stelle(g.forma, TRATTO, g.colore, this.fine.tratti + 1));
        } else this.pronta = true;
    }
    /** Quante stelle della galassia sono già nella scheda grafica. */
    seminate(k) {
        return k.g
            ? TRATTO * ((this.semi.has(k.id) ? 1 : 0) + (this.fine.id === k.id ? this.fine.tratti : 0))
            : this.R.starCount || 0;
    }
    disegna() {
        const R = this.R,
            { eye, target, up, fov } = this.posa;
        R.fogDensity = 0;
        if (this.corona) cieloDellaMappa(this, this.luce.get(PRIMA) ?? 1);
        else {
            R.drawEnvironment(0, eye, target, fov, [0.4, 1, 0.7], [0, 0, 0], 1);
            const verso = target.map((v, i) => v - eye[i]);
            R.drawStars(mul(perspective(fov, R.w / R.h, 0.05, 400), lookAt([0, 0, 0], verso, up)), 6000, 0, true);
        }
        for (const k of this.corpi) {
            // La prima galassia, vista dall'ingresso, è già nel cielo della mappa.
            if (this.corona && !k.g) continue;
            const accesa = this.puntata?.galassia === k.id && !this.scelta ? 1.45 : 1;
            this.stelleDi(k, this.vp, eye, this.luce.get(k.id) ?? 1, accesa, fov);
        }
    }
    /** Una galassia nella camera data. */
    stelleDi(k, camera, eye, luce, accesa = 1, fov = 0.84) {
        if (luce < 0.02) return;
        const R = this.R,
            d = hypot(...k.centro.map((v, i) => v - eye[i]));
        // Un bagliore dolce attorno al nucleo dà il colore della galassia; poi le stelle.
        for (const [raggio, forza] of [
            [11, 0.5],
            [34, 0.16]
        ])
            R.drawMesh('sphere', camera, transform(...k.centro, raggio * k.scala), {
                eye,
                tint: k.g ? k.colore : ORO,
                material: 17,
                opacity: forza * luce * (0.55 + 0.45 * accesa)
            });
        // La galassia misura `r` volte 105 pixel di raggio: da qui il numero e la grandezza delle stelle, perché da
        // lontano sia nitida e da vicino piena. Se i tratti pronti non bastano, quelle che ci sono brillano di più. Attorno
        // alla prima galassia le stelle sono fitte e minute come le sue.
        const r = (((RAGGIO * k.scala) / d) * R.h) / (2 * tan(fov / 2)) / 105,
            lato = clamp(r, 0.85, 5) ** 0.62,
            vuole = (40000 * r ** 2.6) / lato ** 2,
            n = Math.round(min(this.seminate(k), max(this.corona ? TRATTO : 9000, vuole))),
            // da lontano una stella è un punto dell'immagine: più la galassia è piccola, meno luce chiede a ciascuna
            minimo = this.corona ? 0.7 * clamp(r / 0.55, 0.4, 1) * clamp(R.sceneHeight / R.h || 1, 0.5, 1.2) : 1,
            manca = clamp(vuole / (n || 1), minimo, 6),
            vp = mul(camera, this.modello(k)),
            modo = {
                gain: 1.2 * luce * accesa * manca ** 0.55,
                pixels: (lato * max(1, manca) ** 0.22 * d) / (0.061 * R.h)
            };
        R.drawCloud(k.g ? 'fr-' + k.id : PRIMA, vp, { ...modo, count: n });
        if (k.g && n > TRATTO) R.drawCloud('fr-dettaglio', vp, { ...modo, count: n - TRATTO });
    }
    gira(dx, dy) {
        if (this.volo) return;
        const m = this.scelta ? [9, 1.2] : [0.42, 0.3];
        this.giro = clamp(this.giro - dx * 0.006, -m[0], m[0]);
        this.alto = clamp(this.alto + dy * 0.003, -m[1], m[1]);
    }
    /** Avvicina o allontana. Allontanandosi oltre il limite si risale all'ammasso; dà `true` quando è il momento. */
    avvicina(f) {
        if (this.volo) return false;
        const [a, b] = this.scelta ? [0.3, 1.3] : [0.75, 1.12],
            z = clamp(this.zoom * f, a, b);
        if (this.scelta && f > 1 && z === b) this.tira += log(f);
        else this.tira = 0;
        this.zoom = z;
        if (this.tira < 0.45) return false;
        this.tira = 0;
        return true;
    }
    riporta() {
        this.giro = this.alto = 0;
        this.zoom = 1;
    }
    /** Che cosa c'è sotto il puntatore: una galassia nell'ammasso, la stazione più vicina in una mappa. */
    sotto(x, y) {
        if (this.volo) return null;
        if (!this.scelta) {
            const k = this.corpi.find(k => k.tocco && contains(k.tocco, x, y));
            return k ? { galassia: k.id } : null;
        }
        let v = null,
            m = 24;
        for (const p of this.punti) {
            const d = hypot(p.x - x, p.y - y);
            if (p.depth > 0 && d < m) {
                m = d;
                v = { stazione: p.id };
            }
        }
        return v;
    }
    /** I nomi e i segni sopra le stelle. `letta` dice se una lezione è già stata letta, `vai` porta altrove. */
    scritte(U, { vai, letta, scala = 1, stato = '' }) {
        const R = this.R,
            u = Math.min(scala, 1.25),
            quota = this.volo ? clamp((this.volo.u - 0.72) / 0.28, 0, 1) : 1;
        if (!quota) {
            this.punti = [];
            return;
        }
        const vela = (c, a = 1) => [c[0], c[1], c[2], (c[3] ?? 1) * a * quota];
        if (!this.scelta) {
            for (const k of this.corpi) {
                const [x, y] = project(k.centro, this.vp, R.w, R.h),
                    c = k.cella,
                    sotto = y + (c.base - c.cy) + 6,
                    su = this.puntata?.galassia === k.id || U.focus === 'ammasso-' + k.id,
                    pronte = k.g ? this.ammasso.pronte(k.id).length : 0,
                    nome = k.g?.nome || 'GAIA',
                    materia = k.g ? [k.g.materia] : ['Matematica, fisica, chimica, biologia', 'Quattro discipline'],
                    conto = k.g
                        ? [stato(pronte, k.stazioni.length), `Stazioni: ${pronte} di ${k.stazioni.length}`]
                        : [`${this.ammasso.tutte[0].unita} unità sui pianeti`];
                // Una frase troppo lunga per la cella lascia il posto alla sua forma breve.
                const riga = (voci, yy, stile, tinta, larga) => {
                    const sta = (t, q) => R.textWidth(t, q) * u <= c.w - 10,
                        t = voci.find(x => sta(x, stile)) || voci.at(-1);
                    const s = larga && sta(t, larga) ? larga : stile;
                    let v = t;
                    while (v.length > 3 && R.textWidth(v, s) * u > c.w - 10) v = v.slice(0, -1);
                    if (v !== t) v = v.trimEnd().replace(/[,;]$/, '') + '…';
                    scaledText(R, v, x, yy, s, vela(tinta), u, { align: 'center' });
                };
                riga([nome], sotto, 'body', su ? palette.pale : k.colore, 'sub');
                riga(materia, sotto + 31 * u, 'micro', palette.pale, 'mini');
                riga(conto, sotto + 51 * u, 'micro', pronte || !k.g ? palette.lime : palette.muted);
                k.tocco = {
                    x: x - c.w * 0.47,
                    y: y - (c.base - c.cy) - 4,
                    w: c.w * 0.94,
                    h: 2 * (c.base - c.cy) + 78 * u
                };
                if (quota === 1)
                    U.buttons.push({
                        id: 'ammasso-' + k.id,
                        label: `${nome}, ${materia[0]}: ${conto[0]}`,
                        ...k.tocco,
                        action: () => vai(k.id),
                        key: ''
                    });
                if (U.focus === 'ammasso-' + k.id) {
                    const t = k.tocco;
                    R.roundRect(t.x, t.y, t.w, t.h, 14, color('#000000', 0), vela(palette.pale, 0.85));
                }
            }
            this.punti = [];
            return;
        }
        const k = this.corpo(this.scelta);
        if (!k?.g) {
            this.punti = [];
            return;
        }
        const L = this.libero,
            stile = 'micro',
            misura = t => R.textWidth(t, stile) * u;
        this.punti = k.stazioni.map((s, index) => {
            const [x, y, depth] = project(this.fuori(k, s.posto), this.vp, R.w, R.h);
            return { index, id: s.id, x, y, depth, u: this.ammasso.stazione(s.id) };
        });
        const scelto = this.stato.stazione,
            punto = this.puntata?.stazione,
            visibili = this.punti.filter(p => p.depth > 0 && contains(L, p.x, p.y)),
            pronte = visibili.filter(p => p.u.lezioni.length).length;
        for (const p of visibili) this.segno(p, k.colore, p.id === scelto, p.id === punto, letta, vela);
        // I settori: il nome sta appena fuori dalle sue stazioni, dalla parte opposta al centro.
        const c0 = project(this.fuori(k, [0, 0, 0]), this.vp, R.w, R.h),
            presi = visibili.map(p => ({ x: p.x - 13, y: p.y - 13, w: 26, h: 26 })),
            nucleo = { x: c0[0] - 24, y: c0[1] - 16, w: 48, h: 32 },
            davanti = k.settori
                .map(s => ({ s, p: project(this.fuori(k, s.centro), this.vp, R.w, R.h) }))
                .filter(v => v.p[2] > 0);
        const riquadri = nomiSettori(
            c0,
            davanti.map(({ s, p }) => ({
                x: p[0],
                y: p[1],
                w: R.textWidth(s.nome.toUpperCase(), stile, 0.7) * u + 12,
                h: 21 * u
            })),
            [...presi, nucleo],
            L
        );
        riquadri.forEach((r, i) => {
            if (!r) return;
            const { nome } = davanti[i].s,
                vivo = this.punti.some(q => q.u.settore === nome && q.u.lezioni.length);
            R.roundRect(r.x, r.y, r.w, r.h, 5, vela(color(theme.bg, 0.72)));
            scaledText(R, nome.toUpperCase(), r.x + 6, r.y + 3 * u, stile, vela(vivo ? k.colore : palette.muted), u, {
                track: 0.7
            });
        });
        const nomi = placeLabels(
            this.punti,
            L,
            this.punti.find(p => p.id === scelto)?.index ?? -1,
            misura,
            13,
            i => this.punti[i].u.titolo,
            riquadri.filter(Boolean),
            i => this.punti[i].id === punto || (pronte <= 8 && this.punti[i].u.lezioni.length > 0)
        );
        for (const n of nomi) {
            const p = this.punti[n.index],
                viva = p.u.lezioni.length;
            R.roundRect(
                n.x,
                n.y,
                n.w,
                n.h,
                5,
                vela(color(theme.bg, 0.9)),
                vela(viva ? k.colore : color(theme.line, 1), 0.7)
            );
            scaledText(
                R,
                n.text,
                n.x + 5,
                n.y + 3,
                stile,
                vela(viva || p.id === scelto ? palette.pale : palette.muted),
                u
            );
        }
    }
    /** Una stazione: un anello con quattro bracci, uno per lezione, che si riempiono con la lettura. In preparazione resta spenta. */
    segno(p, tinta, scelta, puntata, letta, vela) {
        const R = this.R,
            viva = p.u.lezioni.length > 0,
            r = viva ? 7.5 : 5,
            cerchio = (q, c, l) => {
                const a = [];
                for (let i = 0; i <= 28; i++) a.push([p.x + q * cos((i / 14) * PI), p.y + q * sin((i / 14) * PI)]);
                R.polyline(a, c, l);
            },
            spenta = color('#a9b8d2', 0.8);
        R.roundRect(p.x - r, p.y - r, 2 * r, 2 * r, r, vela(color(theme.bg, 0.8)));
        if (viva) {
            R.roundRect(p.x - 2.6, p.y - 2.6, 5.2, 5.2, 2.6, vela(palette.pale));
        }
        cerchio(r, vela(viva ? tinta : spenta), viva ? 2.2 : 1.4);
        if (viva)
            p.u.lezioni.forEach((l, i) => {
                const a = -PI / 2 + (i * PI) / 2,
                    fatta = letta(l.id);
                R.line(
                    [p.x + (r + 1) * cos(a), p.y + (r + 1) * sin(a)],
                    [p.x + (r + 6) * cos(a), p.y + (r + 6) * sin(a)],
                    vela(fatta ? palette.lime : tinta),
                    fatta ? 4 : 2
                );
            });
        if (scelta || puntata) cerchio(r + 9, vela(scelta ? palette.pale : tinta, scelta ? 1 : 0.8), scelta ? 2 : 1.5);
    }
}
