// Le figure dei quesiti (2.7.0): un modello può portare un disegno che nasce dagli stessi numeri del testo. La
// descrizione usa gli elementi delle figure del libro (src/book/figures.js); un campo che comincia con «=» è
// un'espressione dei parametri, i testi portano i segnaposti `{{…}}`, e l'elemento «curva» campiona una funzione.
// Da una figura risolta escono tre disegni: SVG per la pagina leggera, tratti per la console e per il PDF.
import { evaluate } from '../moduli/moduli.js';
import { html } from '../ui/html.js';

const NUMERI = 60;
/** Un valore della descrizione con i parametri al loro posto. */
function valore(x, vars, testo) {
    if (Array.isArray(x)) return x.map(v => valore(v, vars, testo));
    if (x && typeof x === 'object')
        return Object.fromEntries(Object.entries(x).map(([k, v]) => [k, valore(v, vars, testo)]));
    if (typeof x !== 'string') return x;
    if (x[0] === '=') {
        const v = evaluate(x.slice(1), vars);
        if (!Number.isFinite(v)) throw Error('Figura: valore non finito «' + x + '»');
        return v;
    }
    return x.includes('{{') ? testo(x, vars) : x;
}
/** Le curve campionate: `f` nella variabile `u`, da `da` ad `a`; fuori da [min, max] la curva si interrompe. */
function curva(it, vars) {
    const v = e => (typeof e === 'string' ? evaluate(e.replace(/^=/, ''), vars) : e),
        da = v(it.da ?? 0),
        a = v(it.a),
        n = it.n || NUMERI;
    const min = it.min === undefined ? -Infinity : v(it.min),
        max = it.max === undefined ? Infinity : v(it.max),
        rami = [[]];
    for (let i = 0; i <= n; i++) {
        const u = da + ((a - da) * i) / n,
            y = evaluate(it.f, { ...vars, u });
        if (Number.isFinite(y) && y >= min && y <= max) rami.at(-1).push([u, y]);
        else if (rami.at(-1).length) rami.push([]);
    }
    return rami
        .filter(r => r.length > 1)
        .map(pts => ({ t: 'plot', o: it.o, sx: it.sx, sy: it.sy, pts, c: it.c, w: it.w, dash: it.dash }));
}
/** La figura concreta di un quesito: soli numeri e testi, con la descrizione per chi non la vede. */
export function risolvi(figura, vars, testo) {
    const items = figura.items
        .flatMap(it => (it.t === 'curva' ? curva(it, vars) : [it]))
        .map(it => valore(it, vars, testo));
    return { w: figura.w, h: figura.h, alt: testo(figura.alt, vars), items };
}
/** Controlla la forma di una figura, oppure lancia il primo problema. */
export function controlla(f) {
    if (!f || !(f.w > 0) || !(f.h > 0) || f.w > 400 || f.h > 300 || !Array.isArray(f.items) || !f.items.length)
        throw Error('figura non valida');
    if (typeof f.alt !== 'string' || f.alt.length < 20) throw Error('figura senza descrizione');
    return true;
}

const punta = (x1, y1, x2, y2, s, c) => {
    const a = Math.atan2(y2 - y1, x2 - x1);
    return {
        t: 'area',
        c,
        pts: [
            [x2, y2],
            [x2 - s * Math.cos(a - 0.42), y2 - s * Math.sin(a - 0.42)],
            [x2 - s * Math.cos(a + 0.42), y2 - s * Math.sin(a + 0.42)]
        ]
    };
};
const forza = c => ['force', 'force2', 'force3', 'force4'].includes(c);
const cerchio = (x, y, r, da = 0, a = 360, n = 36) =>
    Array.from({ length: n + 1 }, (_, i) => {
        const g = ((da + ((a - da) * i) / n) * Math.PI) / 180;
        return [x + r * Math.cos(g), y - r * Math.sin(g)];
    });
/**
 * Una figura risolta come elenco di tratti: linee spezzate, aree e testi. Le posizioni sono quelle della figura; i
 * colori restano i nomi del libro, che la console e il PDF traducono nella propria tavolozza.
 */
export function tratti(spec) {
    const out = [],
        linea = (pts, c, w = 1.6, dash = false) => out.push({ t: 'linea', pts, c: c || 'ax', w, dash }),
        testo = (x, y, it, a = 'middle') => {
            if (it.s)
                out.push({ t: 'testo', x, y, s: String(it.s) + (it.sub ? it.sub : ''), a, c: it.lc || it.c || 'ax' });
        };
    const freccia = it => {
        const [x1, y1, x2, y2] = it.p,
            w = it.w || (forza(it.c) ? 3 : 1.6),
            s = it.head || Math.min(14, 6 + w * 2.2);
        linea(
            [
                [x1, y1],
                [x2, y2]
            ],
            it.c,
            w,
            it.dash
        );
        out.push(punta(x1, y1, x2, y2, s, it.c || 'ax'));
    };
    const uno = it => {
        const w = it.w || (forza(it.c) ? 3 : 1.6);
        switch (it.t) {
            case 'line': {
                const [a, b, c, d] = it.p;
                linea(
                    [
                        [a, b],
                        [c, d]
                    ],
                    it.c,
                    w,
                    it.dash
                );
                break;
            }
            case 'arrow': {
                freccia(it);
                if (!it.s) break;
                const [x1, y1, x2, y2] = it.p,
                    l = Math.hypot(x2 - x1, y2 - y1) || 1,
                    ux = (x2 - x1) / l,
                    uy = (y2 - y1) / l,
                    at = it.at === 'mid' ? [(x1 + x2) / 2, (y1 + y2) / 2] : [x2, y2],
                    off = it.off || [ux * 16 + (it.dx || 0), uy * 16 + 5 + (it.dy || 0)];
                testo(at[0] + off[0], at[1] + off[1], it, it.a || 'middle');
                break;
            }
            case 'rect': {
                const [x, y, a, h] = it.p,
                    [cx, cy] = it.rc || [x + a / 2, y + h / 2],
                    g = ((it.rot || 0) * Math.PI) / 180;
                const pts = [
                    [x, y],
                    [x + a, y],
                    [x + a, y + h],
                    [x, y + h],
                    [x, y]
                ].map(([p, q]) => [
                    cx + (p - cx) * Math.cos(g) - (q - cy) * Math.sin(g),
                    cy + (p - cx) * Math.sin(g) + (q - cy) * Math.cos(g)
                ]);
                out.push({ t: 'area', pts: pts.slice(0, 4), c: 'corpo' });
                linea(pts, it.c || 'body');
                testo(cx, cy + 5, { ...it, c: 'ax' });
                break;
            }
            case 'circle': {
                const [x, y, r] = it.p,
                    pts = cerchio(x, y, r);
                out.push({ t: 'area', pts: pts.slice(0, -1), c: r <= 10 && !it.s ? it.c || 'body' : 'corpo' });
                linea(pts, it.c || 'body');
                testo(x, y + 5, { ...it, c: 'ax' });
                break;
            }
            case 'poly': {
                const pts = it.close ? [...it.pts, it.pts[0]] : it.pts;
                if (it.fill) out.push({ t: 'area', pts: it.pts, c: 'corpo' });
                linea(pts, it.c, w, it.dash);
                break;
            }
            case 'text':
                testo(it.p[0], it.p[1], it, it.a || 'middle');
                break;
            case 'spring': {
                const [x1, y1, x2, y2] = it.p,
                    k = it.n || 8,
                    amp = it.amp || 9,
                    l = Math.hypot(x2 - x1, y2 - y1),
                    ux = (x2 - x1) / l,
                    uy = (y2 - y1) / l,
                    lead = Math.min(14, l * 0.12),
                    pts = [
                        [x1, y1],
                        [x1 + ux * lead, y1 + uy * lead]
                    ];
                for (let j = 0; j < k * 2; j++) {
                    const t = lead + ((l - 2 * lead) * (j + 0.5)) / (k * 2),
                        s = j % 2 ? -1 : 1;
                    pts.push([x1 + ux * t - uy * amp * s, y1 + uy * t + ux * amp * s]);
                }
                linea([...pts, [x2 - ux * lead, y2 - uy * lead], [x2, y2]], it.c, 2);
                break;
            }
            case 'ground': {
                const [a, y, b] = it.p;
                linea(
                    [
                        [a, y],
                        [b, y]
                    ],
                    'ax',
                    1.6
                );
                for (let x = a + 6; x < b; x += 12)
                    linea(
                        [
                            [x, y],
                            [x - 8, y + 9]
                        ],
                        'muted',
                        1.2
                    );
                break;
            }
            case 'arc': {
                const [x, y] = it.p,
                    r = it.r || 30,
                    m = (((it.a[0] + it.a[1]) / 2) * Math.PI) / 180;
                linea(cerchio(x, y, r, it.a[0], it.a[1], 18), it.c);
                testo(x + (r + 14) * Math.cos(m), y - (r + 14) * Math.sin(m) + 5, it);
                break;
            }
            case 'axes': {
                const [x, y] = it.o,
                    lx = it.x[0],
                    ly = it.y[0];
                freccia({ p: [x, y, x + lx, y], c: 'ax', head: 9 });
                freccia({ p: [x, y, x, y - ly], c: 'ax', head: 9 });
                testo(x + lx - 2, y + 22, { s: it.x[1] }, 'end');
                testo(x + 8, y - ly + 4, { s: it.y[1] }, 'start');
                for (const [v, s] of it.xt || []) {
                    linea(
                        [
                            [x + v * it.sx, y],
                            [x + v * it.sx, y + 5]
                        ],
                        'ax',
                        1.2
                    );
                    testo(x + v * it.sx, y + 20, { s, c: 'muted' });
                }
                for (const [v, s] of it.yt || []) {
                    linea(
                        [
                            [x - 5, y - v * it.sy],
                            [x, y - v * it.sy]
                        ],
                        'ax',
                        1.2
                    );
                    testo(x - 9, y - v * it.sy + 4, { s, c: 'muted' }, 'end');
                }
                break;
            }
            case 'plot': {
                const [x, y] = it.o,
                    pts = it.pts.map(([a, b]) => [x + a * it.sx, y - b * it.sy]);
                linea(pts, it.c, it.w || 2.4, it.dash);
                if (it.s) testo(pts.at(-1)[0] + (it.dx ?? 8), pts.at(-1)[1] + (it.dy ?? 4), it, it.a || 'start');
                break;
            }
            default:
                throw Error('Elemento di figura sconosciuto: ' + it.t);
        }
    };
    spec.items.forEach(uno);
    return out;
}
/** Una linea tratteggiata come elenco di segmenti pieni, per chi sa disegnare soltanto quelli. */
export function trattini(pts, pieno = 6, vuoto = 5) {
    const out = [];
    let resto = pieno,
        acceso = true,
        corrente = [pts[0]];
    for (let i = 1; i < pts.length; i++) {
        let [x, y] = pts[i - 1];
        const [bx, by] = pts[i];
        let l = Math.hypot(bx - x, by - y);
        while (l > resto) {
            x += ((bx - x) * resto) / l;
            y += ((by - y) * resto) / l;
            l -= resto;
            if (acceso) {
                corrente.push([x, y]);
                out.push(corrente);
                corrente = [];
            } else corrente = [[x, y]];
            acceso = !acceso;
            resto = acceso ? pieno : vuoto;
        }
        resto -= l;
        if (acceso) corrente.push([bx, by]);
    }
    if (acceso && corrente.length > 1) out.push(corrente);
    return out;
}
const TINTE = {
    ax: '#c9d3e2',
    muted: '#8592a8',
    force: '#f0c27a',
    force2: '#8ab8ff',
    force3: '#9fe0bf',
    force4: '#ff9c8a',
    body: '#8ab8ff',
    accent: '#b9a6ff',
    corpo: '#18243a'
};
/** Disegna la figura nella console, dentro il riquadro, alla scala più grande che ci sta. */
export function dipingi(R, color, spec, rect) {
    const k = Math.min(rect.w / spec.w, rect.h / spec.h, 1.35),
        x0 = rect.x + (rect.w - spec.w * k) / 2,
        y0 = rect.y + (rect.h - spec.h * k) / 2,
        P = ([x, y]) => [x0 + x * k, y0 + y * k];
    for (const o of tratti(spec)) {
        const c = color(TINTE[o.c] || TINTE.ax);
        if (o.t === 'linea')
            for (const pts of o.dash ? trattini(o.pts) : [o.pts]) R.polyline(pts.map(P), c, Math.max(1.2, o.w * k));
        else if (o.t === 'area') R.poly(o.pts.map(P), c);
        else {
            const [x, y] = P([o.x, o.y]);
            R.text(
                o.s,
                x,
                y - 13,
                'micro',
                c,
                o.a === 'middle' ? { align: 'center' } : o.a === 'end' ? { align: 'right' } : {}
            );
        }
    }
    return k;
}
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
/** La figura come SVG, per le pagine in HTML: gli stessi tratti, con le classi `q-<colore>` per lo stile. */
export function svg(spec) {
    const n = v => +(+v).toFixed(1),
        P = pts => pts.map(q => q.map(n).join(',')).join(' ');
    const corpo = tratti(spec)
        .map(o =>
            o.t === 'linea'
                ? html`
                      <polyline
                          points="${P(o.pts)}"
                          class="q-linea q-${o.c}"
                          stroke-width="${o.w}"
                          ${o.dash ? ' stroke-dasharray="6 5"' : ''}
                      />
                  `
                : o.t === 'area'
                  ? html`
                        <polygon points="${P(o.pts)}" class="q-area q-${o.c}" />
                    `
                  : html`
                        <text x="${n(o.x)}" y="${n(o.y)}" text-anchor="${o.a}" class="q-testo q-${o.c}">
                            ${esc(o.s)}
                        </text>
                    `
        )
        .join('');
    return html`
        <svg class="q-figura" viewBox="0 0 ${spec.w} ${spec.h}" role="img" aria-label="${esc(spec.alt)}">${corpo}</svg>
    `;
}
