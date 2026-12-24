/** Laboratorio «Minimi quadrati» (3.5.0): la retta che passa più vicino a dei punti, con gli scarti in vista, e la stessa
 * idea nel piano dei vettori, dove il punto più vicino di una retta è la proiezione. */
import { numero, numeroTeX } from '../calcolo.js';
import { el, sv, formula, pulsante, casella, numerico, cornice, freccia } from './comune.js';

/** Intercetta e pendenza che rendono minima la somma dei quadrati degli scarti, dalle equazioni normali. */
export function migliore(punti) {
    const n = punti.length,
        sx = punti.reduce((s, p) => s + p[0], 0),
        sy = punti.reduce((s, p) => s + p[1], 0),
        sxx = punti.reduce((s, p) => s + p[0] ** 2, 0),
        sxy = punti.reduce((s, p) => s + p[0] * p[1], 0),
        d = n * sxx - sx * sx;
    return {
        n,
        sx,
        sy,
        sxx,
        sxy,
        retta: Math.abs(d) < 1e-9 ? null : [(sy * sxx - sx * sxy) / d, (n * sxy - sx * sy) / d]
    };
}
export const scarti = (punti, [q, m]) => punti.map(([x, y]) => y - q - m * x);
const W = 420,
    H = 340;

export function crea(radice, conf = {}) {
    return conf.vista === 'proiezione' ? proiezione(radice, conf) : retta(radice, conf);
}

function retta(
    radice,
    {
        punti = [
            [1, 1],
            [2, 3],
            [3, 2],
            [4, 5]
        ],
        retta: iniziale = [2, 0]
    }
) {
    const L = cornice(radice, 'Minimi quadrati: la retta più vicina ai punti', 'lab-minimi');
    let P = punti.map(p => p.slice()),
        [q, m] = iniziale,
        quadrati = true;
    const xs = punti.map(p => p[0]),
        ys = punti.map(p => p[1]),
        x0 = Math.min(0, ...xs) - 0.5,
        y0 = Math.min(0, ...ys) - 0.8,
        s = Math.min((W - 40) / (Math.max(...xs) + 1 - x0), (H - 30) / (Math.max(...ys) + 1.4 - y0)),
        x1 = x0 + (W - 36) / s,
        y1 = y0 + (H - 28) / s,
        X = x => 26 + (x - x0) * s,
        Y = y => H - 18 - (y - y0) * s;
    const disegno = sv('svg', { viewBox: `0 0 ${W} ${H}`, class: 'lab-piano lab-punti', role: 'img' }),
        quadro = el('div', { class: 'lab-quadro' }, disegno),
        esito = el('p', { class: 'lab-esito' }),
        conti = el('dl', { class: 'lab-somme' }),
        normali = el('div', { class: 'lab-formula' }),
        f = { S: el('dd', {}), r: el('dd', {}), xr: el('dd', {}) };
    const prese = P.map((p, i) => {
        const h = el('div', {
            class: 'lab-presa',
            role: 'slider',
            tabindex: 0,
            'aria-label': `Punto ${i + 1}: le frecce lo spostano in verticale`,
            'aria-valuemin': y0,
            'aria-valuemax': y1
        });
        const vai = y => {
            P[i][1] = Math.min(y1 - 0.4, Math.max(y0 + 0.4, Math.round(y * 10) / 10));
            mostra();
        };
        h.addEventListener('pointerdown', e => {
            h.setPointerCapture(e.pointerId);
            e.preventDefault();
            h.focus({ preventScroll: true });
        });
        h.addEventListener('pointermove', e => {
            if (h.hasPointerCapture(e.pointerId)) {
                const b = disegno.getBoundingClientRect();
                vai(y0 + (H - 18 - ((e.clientY - b.top) * H) / b.height) / s);
            }
        });
        h.addEventListener('keydown', e => {
            const d = { ArrowUp: 0.1, ArrowDown: -0.1 }[e.key];
            if (d) {
                e.preventDefault();
                vai(P[i][1] + d);
            }
        });
        quadro.append(h);
        return h;
    });
    function mostra() {
        const r = scarti(P, [q, m]),
            S = r.reduce((t, x) => t + x * x, 0),
            M = migliore(P),
            ottima = scarti(P, M.retta).reduce((t, x) => t + x * x, 0),
            g = [],
            linea = (a, b, c) => sv('line', { x1: X(a[0]), y1: Y(a[1]), x2: X(b[0]), y2: Y(b[1]), class: c });
        for (let x = Math.ceil(x0); x <= x1; x++) g.push(linea([x, y0], [x, y1], x ? 'fine' : 'asse'));
        for (let y = Math.ceil(y0); y <= y1; y++) g.push(linea([x0, y], [x1, y], y ? 'fine' : 'asse'));
        P.forEach(([x, y], i) => {
            const a = Math.abs(r[i]) * s;
            if (quadrati && a > 1)
                g.push(sv('rect', { x: X(x), y: Math.min(Y(y), Y(y - r[i])), width: a, height: a, class: 'quadrato' }));
            g.push(linea([x, y], [x, y - r[i]], 'scarto'));
        });
        g.push(linea([x0, q + m * x0], [x1, q + m * x1], 'migliore'));
        P.forEach(([x, y], i) => {
            g.push(sv('circle', { cx: X(x), cy: Y(y), r: 6.5, class: 'punto' }));
            prese[i].style.left = (X(x) / W) * 100 + '%';
            prese[i].style.top = (Y(y) / H) * 100 + '%';
            prese[i].setAttribute('aria-valuenow', P[i][1]);
        });
        disegno.replaceChildren(...g);
        f.S.textContent = numero(S, 3);
        f.r.textContent = numero(
            r.reduce((t, x) => t + x, 0),
            3
        );
        f.xr.textContent = numero(
            r.reduce((t, x, i) => t + x * P[i][0], 0),
            3
        );
        const n = numeroTeX;
        formula(
            normali,
            `\\begin{pmatrix}${M.n}&${n(M.sx)}\\\\${n(M.sx)}&${n(M.sxx)}\\end{pmatrix}\\begin{pmatrix}q\\\\m\\end{pmatrix}=\\begin{pmatrix}${n(M.sy)}\\\\${n(M.sxy, 3)}\\end{pmatrix}\\;\\Rightarrow\\;q=${n(M.retta[0], 3)},\\;m=${n(M.retta[1], 3)}`
        );
        const fatta = S - ottima < 1e-6;
        esito.className = 'lab-esito' + (fatta ? ' si' : '');
        esito.textContent = fatta
            ? 'È la retta dei minimi quadrati: le due somme degli scarti sono zero, e ogni altra retta ha una somma dei quadrati più grande.'
            : `La somma dei quadrati vale ${numero(S, 3)}. La retta migliore arriva a ${numero(ottima, 3)}.`;
        disegno.setAttribute(
            'aria-label',
            `${P.length} punti e la retta con intercetta ${numero(q, 3)} e pendenza ${numero(m, 3)}`
        );
        L.di(esito.textContent);
    }
    const cq = numerico('q', q, {
            min: -20,
            max: 20,
            passo: 0.1,
            al: v => {
                q = v;
                mostra();
            }
        }),
        cm = numerico('m', m, {
            min: -10,
            max: 10,
            passo: 0.1,
            al: v => {
                m = v;
                mostra();
            }
        });
    L.comandi.append(
        el(
            'span',
            { class: 'lab-parametri' },
            el('label', { class: 'lab-campo' }, el('span', {}, 'intercetta q'), cq.nodo),
            el('label', { class: 'lab-campo' }, el('span', {}, 'pendenza m'), cm.nodo)
        ),
        casella('Quadrati degli scarti', quadrati, x => {
            quadrati = x;
            mostra();
        })
    );
    conti.append(
        el('dt', {}, 'somma dei quadrati'),
        f.S,
        el('dt', {}, 'somma degli scarti'),
        f.r,
        el('dt', {}, 'somma di x per lo scarto'),
        f.xr
    );
    L.corpo.append(
        el(
            'div',
            { class: 'lab-figura' },
            quadro,
            el('p', { class: 'lab-legenda' }, 'I punti si trascinano in verticale.')
        ),
        el(
            'div',
            { class: 'lab-lato' },
            esito,
            conti,
            el(
                'div',
                { class: 'lab-riga' },
                pulsante('Metti la retta migliore', () => {
                    [q, m] = migliore(P).retta;
                    cq.scrivi(+q.toFixed(4));
                    cm.scrivi(+m.toFixed(4));
                    mostra();
                }),
                pulsante('Ricomincia', () => {
                    P = punti.map(p => p.slice());
                    [q, m] = iniziale;
                    cq.scrivi(q);
                    cm.scrivi(m);
                    mostra();
                })
            ),
            el('details', { class: 'lab-altro' }, el('summary', {}, 'Le equazioni normali'), normali)
        )
    );
    mostra();
    return { chiudi: L.chiudi, stato: () => ({ q, m, S: scarti(P, [q, m]).reduce((t, x) => t + x * x, 0) }) };
}

function proiezione(radice, { a = [3, 1], b = [1, 3], t: t0 = 0 }) {
    const L = cornice(radice, 'Proiezione: il punto più vicino su una retta', 'lab-minimi');
    let t = t0;
    const A = a.slice(),
        B = b.slice();
    let s = 40,
        O = [150, 290];
    const P = ([x, y]) => [O[0] + x * s, O[1] - y * s];
    // La scala e l'origine seguono i due vettori, così entrambi restano nel quadro.
    const inquadra = () => {
        const xs = [0, A[0], B[0]],
            ys = [0, A[1], B[1]],
            x0 = Math.min(...xs) - 0.8,
            x1 = Math.max(...xs) + 1,
            y0 = Math.min(...ys) - 0.8,
            y1 = Math.max(...ys) + 0.8;
        s = Math.min(62, W / (x1 - x0), H / (y1 - y0));
        O = [W / 2 - ((x0 + x1) / 2) * s, H / 2 + ((y0 + y1) / 2) * s];
    };
    const disegno = sv('svg', { viewBox: `0 0 ${W} ${H}`, class: 'lab-piano lab-punti', role: 'img' }),
        esito = el('p', { class: 'lab-esito' }),
        conti = el('div', { class: 'lab-formula' });
    const cursore = el('input', {
            type: 'range',
            min: -2,
            max: 3,
            step: 0.01,
            value: t,
            'aria-label': 'Numero t che moltiplica a',
            oninput: () => {
                t = Number(cursore.value);
                mostra();
            }
        }),
        campo = el('output', { class: 'lab-conto' });
    const coppia = (nome, M, nomi) =>
        el(
            'div',
            { class: 'lab-coppia' },
            el('span', { class: 'lab-nome' }, nome),
            nomi.map(
                (n, i) =>
                    numerico(n, M[i], {
                        min: -6,
                        max: 6,
                        passo: 0.5,
                        al: x => {
                            M[i] = x;
                            mostra();
                        }
                    }).nodo
            )
        );
    function mostra() {
        inquadra();
        const p = A.map(x => x * t),
            e = B.map((x, i) => x - p[i]),
            d = A[0] * e[0] + A[1] * e[1],
            aa = A[0] ** 2 + A[1] ** 2,
            giusto = aa ? (A[0] * B[0] + A[1] * B[1]) / aa : 0,
            qui = Math.abs(t - giusto) < 0.006,
            g = [],
            linea = (u, v, c) => {
                const [x1, y1] = P(u),
                    [x2, y2] = P(v);
                return sv('line', { x1, y1, x2, y2, class: c });
            };
        for (let i = -12; i <= 12; i++)
            g.push(linea([i, -12], [i, 12], i ? 'fine' : 'asse'), linea([-12, i], [12, i], i ? 'fine' : 'asse'));
        g.push(
            linea(
                A.map(x => -12 * x),
                A.map(x => 12 * x),
                'propria'
            )
        );
        const testo = (q, t, c, dx = 14, dy = -8) => {
            const [x, y] = P(q);
            return sv('text', { x: x + dx, y: y + dy, class: c }, t);
        };
        g.push(
            freccia(...P([0, 0]), ...P(B), { classe: 'v' }),
            freccia(...P(p), ...P(B), { classe: 'errore' }),
            freccia(...P([0, 0]), ...P(p), { classe: 'av' })
        );
        if (qui) {
            const k = 13 / s,
                u = A.map(x => (x / (Math.sqrt(aa) || 1)) * k),
                w = e.map(x => (x / (Math.hypot(...e) || 1)) * k);
            g.push(
                sv('path', {
                    d:
                        'M' +
                        [
                            [p[0] - u[0], p[1] - u[1]],
                            [p[0] - u[0] + w[0], p[1] - u[1] + w[1]],
                            [p[0] + w[0], p[1] + w[1]]
                        ]
                            .map(P)
                            .map(z => z.map(x => x.toFixed(1)).join(' '))
                            .join('L'),
                    class: 'retto'
                })
            );
        }
        g.push(
            testo(B, 'b', 'v'),
            testo(p, 'ta', 'av', 8, 22),
            testo(
                p.map((x, i) => (x + B[i]) / 2),
                'e',
                'errore',
                14,
                4
            )
        );
        disegno.replaceChildren(...g);
        campo.textContent = `t = ${numero(t)}`;
        const n = numeroTeX;
        formula(
            conti,
            `\\vec e=\\vec b-t\\,\\vec a=\\begin{pmatrix}${n(e[0])}\\\\${n(e[1])}\\end{pmatrix},\\quad |\\vec e|=${n(Math.hypot(...e), 3)},\\quad \\vec a\\cdot\\vec e=${n(d)}`
        );
        esito.className = 'lab-esito' + (qui ? ' si' : '');
        disegno.setAttribute('aria-label', `I vettori a e b, e l’errore lungo ${numero(Math.hypot(...e), 3)}`);
        esito.textContent = qui
            ? `L’errore è perpendicolare ad a, e la sua lunghezza ${numero(Math.hypot(...e), 3)} è la più piccola possibile.`
            : `L’errore è lungo ${numero(Math.hypot(...e), 3)} e il suo prodotto scalare con a vale ${numero(d)}.`;
        L.di(esito.textContent);
    }
    L.corpo.append(
        el('div', { class: 'lab-figura' }, disegno, el('div', { class: 'lab-corsa lab-stretta' }, 't', cursore, campo)),
        el(
            'div',
            { class: 'lab-lato' },
            esito,
            conti,
            el(
                'div',
                { class: 'lab-riga' },
                pulsante('Vai alla proiezione', () => {
                    const aa = A[0] ** 2 + A[1] ** 2;
                    t = aa ? (A[0] * B[0] + A[1] * B[1]) / aa : 0;
                    cursore.value = t;
                    mostra();
                })
            ),
            coppia('a', A, ['a, prima coordinata', 'a, seconda coordinata']),
            coppia('b', B, ['b, prima coordinata', 'b, seconda coordinata'])
        )
    );
    mostra();
    return { chiudi: L.chiudi, stato: () => ({ t }) };
}
