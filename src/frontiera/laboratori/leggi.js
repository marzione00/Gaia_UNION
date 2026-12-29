/** Laboratorio «Leggi di probabilità» (3.6.0): sei leggi, i loro parametri, l'intervallo colorato la cui probabilità è una
 * somma di barre o un'area, e la media come punto di equilibrio. */
import { LEGGI, ripartizione, fra } from '../probabilita.js';
import { numero } from '../calcolo.js';
import { el, sv, scelta, casella, numerico, cornice } from './comune.js';

const W = 460,
    H = 290,
    X0 = 40,
    Y0 = 244,
    ALTO = 214,
    LARGO = W - X0 - 14;
const NOMI = {
    binomiale: 'Binomiale',
    geometrica: 'Geometrica',
    poisson: 'Poisson',
    uniforme: 'Uniforme',
    esponenziale: 'Esponenziale',
    normale: 'Normale'
};
const CAMPI = {
    binomiale: { n: ['prove n', 1, 60, 1], p: ['probabilità p', 0, 1, 0.05] },
    geometrica: { p: ['probabilità p', 0.05, 1, 0.05] },
    poisson: { m: ['media λ', 0.1, 40, 0.5] },
    uniforme: { a: ['inizio a', -20, 19, 1], b: ['fine b', -19, 60, 1] },
    esponenziale: { m: ['media', 0.1, 60, 0.5] },
    normale: { m: ['media μ', -50, 200, 1], s: ['deviazione σ', 0.1, 40, 0.5] }
};
/** Le tacche dell'asse: passi 1, 2, 5 per una potenza di dieci. */
export function tacche(a, b, quante = 8) {
    const g = (b - a) / quante,
        d = 10 ** Math.floor(Math.log10(g)),
        s = [1, 2, 5, 10].map(k => k * d).find(k => k >= g - 1e-12),
        o = [];
    for (let x = Math.ceil(a / s - 1e-9) * s; x <= b + 1e-9; x += s) o.push(+x.toFixed(6));
    return o;
}

export function crea(
    radice,
    { legge, intervallo, cumulata = false, scelte = legge ? [legge] : Object.keys(NOMI), ...dati } = {}
) {
    const L = cornice(radice, 'Leggi di probabilità: parametri, intervalli, valore atteso', 'lab-leggi');
    let nome = legge || scelte[0],
        q = { ...LEGGI[nome].parametri, ...dati },
        somma = cumulata,
        I = null;
    const disegno = sv('svg', { viewBox: `0 0 ${W} ${H}`, class: 'lab-piano lab-legge', role: 'img' }),
        esito = el('p', { class: 'lab-esito' }),
        conti = el('dl', { class: 'lab-somme' }),
        parametri = el('div', { class: 'lab-parametri lab-colonna' }),
        estremi = el('div', { class: 'lab-parametri lab-colonna' });
    const quadro = () => {
        const G = LEGGI[nome],
            m = G.media(q),
            s = Math.sqrt(G.varianza(q));
        if (nome === 'uniforme') {
            const d = (q.b - q.a) * 0.2;
            return [q.a - d, q.b + d];
        }
        if (nome === 'esponenziale') return [0, 5 * m];
        if (nome === 'normale') return [m - 4.2 * s, m + 4.2 * s];
        const x0 = Math.max(G.inizio || 0, Math.floor(m - 4.5 * s)) - 0.6,
            x1 = Math.min(G.fine?.(q) ?? 1e9, Math.ceil(m + 4.6 * s) + 1) + 0.6;
        return [x0, Math.max(x1, x0 + 4)];
    };
    const scritto = x => numero(x, 4),
        campo = (t, c) => el('label', { class: 'lab-campo' }, el('span', {}, t), c.nodo);
    function mostra() {
        const G = LEGGI[nome],
            [x0, x1] = quadro(),
            X = x => X0 + ((x - x0) / (x1 - x0)) * LARGO,
            g = [],
            linea = (a, b, c, d, k) => sv('line', { x1: a, y1: b, x2: c, y2: d, class: k }),
            m = G.media(q),
            s = Math.sqrt(G.varianza(q)),
            P = fra(nome, I[0], I[1], q),
            dentro = x => x >= I[0] - 1e-9 && x <= I[1] + 1e-9;
        let picco = 1;
        const valori = [];
        if (G.discreta)
            for (let k = Math.ceil(x0); k <= x1; k++) valori.push([k, somma ? ripartizione(nome, k, q) : G.f(k, q)]);
        else
            for (let i = 0; i <= 240; i++) {
                const x = x0 + ((x1 - x0) * i) / 240;
                valori.push([x, somma ? G.F(x, q) : G.f(x, q)]);
            }
        if (!somma) picco = Math.max(...valori.map(v => v[1]));
        const Y = y => Y0 - (y / picco) * ALTO;
        for (const y of tacche(0, picco, 5))
            g.push(
                linea(X0, Y(y), W - 14, Y(y), y ? 'fine' : 'asse'),
                sv('text', { x: X0 - 6, y: Y(y) + 4, class: 'tacca destra' }, numero(y, 3))
            );
        for (const x of tacche(x0, x1))
            if (!G.discreta || Number.isInteger(x))
                g.push(sv('text', { x: X(x), y: Y0 + 17, class: 'tacca' }, numero(x, 3)));
        if (G.discreta && !somma) {
            const l = Math.min(30, (LARGO / (x1 - x0)) * 0.78);
            for (const [k, f] of valori)
                g.push(
                    sv('rect', {
                        x: X(k) - l / 2,
                        y: Y(f),
                        width: l,
                        height: Math.max(0, Y0 - Y(f)),
                        class: 'colonna' + (dentro(k) ? ' scelta' : '')
                    })
                );
        } else if (G.discreta) {
            let d = `M${X0} ${Y0}`,
                prima = 0;
            for (const [k, f] of valori) {
                d += `L${X(k).toFixed(1)} ${Y(prima).toFixed(1)}L${X(k).toFixed(1)} ${Y(f).toFixed(1)}`;
                prima = f;
            }
            g.push(sv('path', { d: d + `L${W - 14} ${Y(prima).toFixed(1)}`, class: 'curva' }));
        } else {
            const via = l => l.map(([x, y]) => `${X(x).toFixed(1)} ${Y(y).toFixed(1)}`).join('L');
            if (!somma) {
                const u = Math.max(x0, I[0]),
                    w = Math.min(x1, I[1]);
                if (w > u)
                    g.push(
                        sv('path', {
                            d: `M${X(u)} ${Y0}L${via([[u, G.f(u, q)], ...valori.filter(v => v[0] > u && v[0] < w), [w, G.f(w, q)]])}L${X(w)} ${Y0}Z`,
                            class: 'sotto'
                        })
                    );
            }
            const tratti =
                nome === 'uniforme' && !somma
                    ? [
                          [x0, 0],
                          [q.a, 0],
                          [q.a, 1 / (q.b - q.a)],
                          [q.b, 1 / (q.b - q.a)],
                          [q.b, 0],
                          [x1, 0]
                      ]
                    : valori;
            g.push(sv('path', { d: 'M' + via(tratti), class: 'curva' }));
        }
        if (somma)
            for (const x of I)
                if (x >= x0 && x <= x1) {
                    const y = Y(ripartizione(nome, x, q));
                    g.push(sv('path', { d: `M${X(x)} ${Y0}V${y}H${X0}`, class: 'livella' }));
                }
        if (m >= x0 && m <= x1)
            g.push(
                sv('path', { d: `M${X(m)} ${Y0 + 21}l-8 14h16Z`, class: 'perno' }),
                sv('text', { x: X(m) + 13, y: Y0 + 34, class: 'tacca sinistra' }, 'media')
            );
        disegno.replaceChildren(...g);
        conti.replaceChildren(
            ...[
                ['media', scritto(m)],
                ['varianza', scritto(s * s)],
                ['deviazione standard', scritto(s)]
            ].flatMap(([t, x]) => [el('dt', {}, t), el('dd', {}, x)])
        );
        const t =
            I[0] === I[1]
                ? G.discreta
                    ? `La probabilità del valore ${numero(I[0], 3)} è ${scritto(P)}.`
                    : 'Un solo punto ha area zero: la sua probabilità è zero.'
                : I[1] < I[0]
                  ? 'L’intervallo è vuoto: il primo estremo supera il secondo.'
                  : `La probabilità di un valore fra ${numero(I[0], 3)} e ${numero(I[1], 3)}, estremi compresi, è ${scritto(P)}.`;
        esito.textContent = t;
        disegno.setAttribute('aria-label', `${NOMI[nome]}. ${t}`);
        L.di(t);
    }
    /** I campi della legge scelta. L'intervallo resta quello di prima quando si passa fra due leggi dello stesso tipo. */
    function nuova(primo, tieni) {
        const G = LEGGI[nome],
            [x0, x1] = quadro(),
            m = G.media(q),
            s = Math.sqrt(G.varianza(q));
        I =
            tieni ||
            (primo && intervallo ? intervallo.slice() : null) ||
            (G.discreta
                ? [Math.max(Math.ceil(x0), Math.round(m - s)), Math.min(Math.floor(x1), Math.round(m + s))]
                : [m - s, m + s].map(x => +Math.max(nome === 'esponenziale' ? 0 : -1e9, x).toFixed(2)));
        const c = CAMPI[nome];
        parametri.replaceChildren(
            ...Object.entries(c).map(([k, [t, min, max, passo]]) =>
                campo(
                    t,
                    numerico(t, q[k], {
                        min,
                        max,
                        passo,
                        al: x => {
                            q[k] = x;
                            if (nome === 'uniforme' && q.b <= q.a) q.b = q.a + 1;
                            if (nome === 'uniforme') {
                                nuova();
                                return;
                            }
                            mostra();
                        }
                    })
                )
            )
        );
        const passo = G.discreta ? 1 : s > 8 ? 1 : s > 0.8 ? 0.1 : 0.05;
        estremi.replaceChildren(
            ...['da', 'a'].map((t, i) =>
                campo(
                    t,
                    numerico(i ? 'fino a' : 'a partire da', I[i], {
                        min: -200,
                        max: 400,
                        passo,
                        al: x => {
                            I[i] = x;
                            mostra();
                        }
                    })
                )
            )
        );
        mostra();
    }
    if (scelte.length > 1)
        L.comandi.append(
            scelta(
                'Legge',
                scelte.map(k => [k, NOMI[k]]),
                nome,
                x => {
                    const stessa = LEGGI[x].discreta === LEGGI[nome].discreta,
                        prima = I;
                    nome = x;
                    q = { ...LEGGI[x].parametri };
                    nuova(false, stessa ? prima : null);
                }
            )
        );
    L.comandi.append(
        casella('Probabilità accumulata', somma, x => {
            somma = x;
            mostra();
        })
    );
    L.corpo.append(
        el('div', { class: 'lab-figura' }, disegno),
        el(
            'div',
            { class: 'lab-lato' },
            parametri,
            el('p', { class: 'lab-titoletto' }, 'Intervallo'),
            estremi,
            esito,
            conti
        )
    );
    nuova(true);
    return { chiudi: L.chiudi, stato: () => ({ nome, q, I, P: fra(nome, I[0], I[1], q) }) };
}
