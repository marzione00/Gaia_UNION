/** Laboratorio «Variabili congiunte» (3.6.0): una tabella di probabilità con i suoi margini, che si condiziona toccando
 * una riga o una colonna, e una nuvola di punti in cui la correlazione si regola con un cursore. */
import { numero, numeroTeX } from '../calcolo.js';
import { congiunta, generatore } from '../probabilita.js';
import { casella, cornice, el, formula, pulsante, sv } from './comune.js';

const n4 = x => numero(x, 4);
export function crea(radice, conf = {}) {
    return conf.vista === 'nuvola' ? nuvola(radice, conf) : tabella(radice, conf);
}

function tabella(
    radice,
    {
        righe = [0, 1],
        colonne = [0, 1, 2],
        pesi = [
            [2, 2, 1],
            [1, 2, 2]
        ]
    }
) {
    const L = cornice(radice, 'Variabili congiunte: leggi marginali e condizionate', 'lab-congiunte');
    let T = pesi.map(r => r.slice()),
        scelta = null;
    const quadro = el('div', { class: 'lab-tabella' }),
        esito = el('p', { class: 'lab-esito' }),
        barre = el('div', { class: 'lab-barre' }),
        conti = el('dl', { class: 'lab-somme' }),
        pesiQui = el('div', { class: 'lab-tabella' }),
        titolo = el('p', { class: 'lab-titoletto' });
    function mostra() {
        const C = congiunta(T, righe, colonne),
            alto = Math.max(...C.P.flat()),
            attiva = (i, j) => !scelta || scelta.x === i || scelta.y === j,
            tasto = (k, i, v, p) =>
                pulsante(
                    numero(v, 3),
                    () => {
                        scelta = scelta?.[k] === i ? null : { [k]: i };
                        mostra();
                    },
                    {
                        'aria-pressed': String(scelta?.[k] === i),
                        'aria-label':
                            (k === 'x' ? 'Condiziona a X uguale a ' : 'Condiziona a Y uguale a ') + numero(v, 3),
                        disabled: p < 1e-12,
                        class: 'lab-condiziona'
                    }
                );
        quadro.replaceChildren(
            el(
                'table',
                {},
                el(
                    'thead',
                    {},
                    el(
                        'tr',
                        {},
                        el('th', {}, 'X \\ Y'),
                        colonne.map((y, j) => el('th', { scope: 'col' }, tasto('y', j, y, C.py[j]))),
                        el('th', { scope: 'col', class: 'margine' }, 'P(X)')
                    )
                ),
                el(
                    'tbody',
                    {},
                    righe.map((x, i) =>
                        el(
                            'tr',
                            {},
                            el('th', { scope: 'row' }, tasto('x', i, x, C.px[i])),
                            colonne.map((_, j) =>
                                el(
                                    'td',
                                    {
                                        class: attiva(i, j) ? '' : 'spenta',
                                        style: `--q:${(C.P[i][j] / alto).toFixed(3)}`
                                    },
                                    n4(C.P[i][j])
                                )
                            ),
                            el('td', { class: 'margine' }, n4(C.px[i]))
                        )
                    ),
                    el(
                        'tr',
                        {},
                        el('th', { scope: 'row', class: 'margine' }, 'P(Y)'),
                        C.py.map(p => el('td', { class: 'margine' }, n4(p))),
                        el('td', { class: 'margine' }, '1')
                    )
                )
            )
        );
        const perX = scelta?.x !== undefined,
            perY = scelta?.y !== undefined,
            valori = perY ? righe : colonne,
            q = perX
                ? C.P[scelta.x].map(p => p / C.px[scelta.x])
                : perY
                  ? C.P.map(r => r[scelta.y] / C.py[scelta.y])
                  : C.py,
            base = perY ? C.px : C.py,
            lettera = perY ? 'X' : 'Y';
        titolo.textContent = perX
            ? `Y quando X vale ${numero(righe[scelta.x], 3)}`
            : perY
              ? `X quando Y vale ${numero(colonne[scelta.y], 3)}`
              : 'Y senza condizioni';
        barre.replaceChildren(
            ...valori.map((v, i) =>
                el(
                    'div',
                    { class: 'barra' },
                    el('span', { class: 'nome' }, `${lettera} = ${numero(v, 3)}`),
                    el(
                        'span',
                        { class: 'corsia' },
                        el('i', { style: `width:${(q[i] * 100).toFixed(2)}%` }),
                        el('u', { style: `left:${(base[i] * 100).toFixed(2)}%` })
                    ),
                    el('span', { class: 'quota' }, n4(q[i]))
                )
            )
        );
        const M = v => valori.reduce((a, x, i) => a + x * v[i], 0),
            m0 = M(base),
            m1 = M(q);
        let t;
        if (C.indipendenti)
            t =
                'Ogni casella è il prodotto dei suoi due margini: le variabili sono indipendenti, e condizionare lascia tutto com’è.';
        else if (!scelta)
            t =
                'Le caselle differiscono dai prodotti dei margini: le variabili sono dipendenti. Tocca una riga o una colonna per condizionare.';
        else
            t = `Condizionando, la media di ${lettera} passa da ${n4(m0)} a ${n4(m1)}. La tacca segna la probabilità di prima.`;
        esito.textContent = t;
        L.di(t);
        conti.replaceChildren(
            ...[
                ['media di X', C.mx],
                ['media di Y', C.my],
                ['covarianza', C.cov],
                ['correlazione', C.rho]
            ].flatMap(([k, v]) => [el('dt', {}, k), el('dd', {}, n4(v))])
        );
    }
    function campi() {
        pesiQui.replaceChildren(
            el(
                'table',
                {},
                el(
                    'tbody',
                    {},
                    righe.map((x, i) =>
                        el(
                            'tr',
                            {},
                            colonne.map((y, j) =>
                                el(
                                    'td',
                                    {},
                                    el('input', {
                                        type: 'number',
                                        min: 0,
                                        max: 99,
                                        step: 1,
                                        inputmode: 'numeric',
                                        value: +T[i][j].toFixed(3),
                                        'aria-label': `Peso della casella con X = ${numero(x, 3)} e Y = ${numero(y, 3)}`,
                                        onchange: e => {
                                            const v = Math.min(99, Math.max(0, Number(e.target.value) || 0)),
                                                prima = T[i][j];
                                            T[i][j] = v;
                                            if (T.flat().every(z => z === 0)) T[i][j] = prima;
                                            e.target.value = T[i][j];
                                            scelta = null;
                                            mostra();
                                        }
                                    })
                                )
                            )
                        )
                    )
                )
            )
        );
    }
    L.corpo.append(
        el(
            'div',
            { class: 'lab-figura' },
            quadro,
            el(
                'div',
                { class: 'lab-riga' },
                pulsante('Rendi indipendenti', () => {
                    const C = congiunta(T, righe, colonne);
                    T = C.px.map(a => C.py.map(b => a * b * 100));
                    scelta = null;
                    campi();
                    mostra();
                }),
                pulsante('Ricomincia', () => {
                    T = pesi.map(r => r.slice());
                    scelta = null;
                    campi();
                    mostra();
                })
            ),
            el(
                'details',
                { class: 'lab-altro' },
                el('summary', {}, 'Cambia i pesi delle caselle'),
                el(
                    'p',
                    { class: 'lab-legenda' },
                    'Conta il rapporto fra i pesi: la tabella li divide per la loro somma.'
                ),
                pesiQui
            )
        ),
        el('div', { class: 'lab-lato' }, titolo, barre, esito, conti)
    );
    campi();
    mostra();
    return { chiudi: L.chiudi, stato: () => congiunta(T, righe, colonne) };
}

function nuvola(radice, { rho = 0.7, taglio = 1, punti = 400, seme = 11 }) {
    const L = cornice(radice, 'Variabili congiunte: correlazione e retta di regressione', 'lab-congiunte'),
        W = 420,
        s = 58,
        O = W / 2,
        P = (x, y) => [O + x * s, O - y * s];
    let r = rho,
        x0 = taglio,
        retta = true;
    const g = generatore(seme),
        gauss = () => Math.sqrt(-2 * Math.log(1 - g())) * Math.cos(2 * Math.PI * g()),
        Z = Array.from({ length: punti }, () => [gauss(), gauss()]),
        disegno = sv('svg', { viewBox: `0 0 ${W} ${W}`, class: 'lab-piano lab-punti lab-nuvola', role: 'img' }),
        esito = el('p', { class: 'lab-esito' }),
        conto = el('div', { class: 'lab-formula' });
    const corsa = (nome, min, max, step, v, al) => {
        const o = el('output', { class: 'lab-conto' }),
            i = el('input', {
                type: 'range',
                min,
                max,
                step,
                value: v,
                'aria-label': nome,
                oninput: () => {
                    al(Number(i.value));
                    mostra();
                }
            });
        return { nodo: el('label', { class: 'lab-dose' }, el('span', {}, nome), i, o), o };
    };
    const cr = corsa('correlazione', -1, 1, 0.01, r, v => {
            r = v;
        }),
        cx = corsa('valore di X', -2.5, 2.5, 0.1, x0, v => {
            x0 = v;
        });
    function mostra() {
        const k = Math.sqrt(1 - r * r),
            Q = Z.map(([a, b]) => [a, r * a + k * b]),
            f = [],
            linea = (a, b, c) => sv('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], class: c });
        for (let i = -3; i <= 3; i++)
            f.push(
                linea(P(i, -3.6), P(i, 3.6), i ? 'fine' : 'asse'),
                linea(P(-3.6, i), P(3.6, i), i ? 'fine' : 'asse')
            );
        const [a] = P(x0 - 0.15, 0),
            [b] = P(x0 + 0.15, 0);
        f.push(sv('rect', { x: a, y: 0, width: b - a, height: W, class: 'fetta' }));
        const vicini = Q.filter(q => Math.abs(q[0] - x0) <= 0.15),
            media = vicini.length ? vicini.reduce((t, q) => t + q[1], 0) / vicini.length : NaN;
        f.push(
            ...Q.map(q => {
                const [x, y] = P(...q);
                return sv('circle', {
                    cx: x.toFixed(1),
                    cy: y.toFixed(1),
                    r: 2.6,
                    class: Math.abs(q[0] - x0) <= 0.15 ? 'nube viva' : 'nube'
                });
            })
        );
        if (retta) f.push(linea(P(-3.6, -3.6 * r), P(3.6, 3.6 * r), 'migliore'));
        const c = P(x0, r * x0);
        f.push(
            linea(P(x0, r * x0 - k), P(x0, r * x0 + k), 'fascia'),
            sv('circle', { cx: c[0], cy: c[1], r: 6, class: 'punto' })
        );
        disegno.replaceChildren(...f);
        cr.o.textContent = numero(r);
        cx.o.textContent = numero(x0, 1);
        const n = numeroTeX;
        formula(conto, `E(Y\\mid X=${n(x0, 1)})=\\rho x=${n(r * x0, 3)},\\qquad \\sigma=\\sqrt{1-\\rho^2}=${n(k, 3)}`);
        const t =
            Math.abs(r) < 0.005
                ? 'Correlazione zero: conoscere X lascia a Y la stessa media e la stessa dispersione.'
                : Math.abs(r) > 0.995
                  ? 'I punti stanno su una retta: X determina Y.'
                  : `Con X vicino a ${numero(x0, 1)} la media di Y prevista è ${numero(r * x0)}` +
                    (vicini.length
                        ? `; nei ${vicini.length} punti della striscia è ${numero(media)}.`
                        : '; nella striscia i punti mancano.');
        esito.textContent = t;
        disegno.setAttribute('aria-label', t);
        L.di(t);
    }
    L.corpo.append(
        el(
            'div',
            { class: 'lab-figura' },
            disegno,
            el('p', { class: 'lab-legenda' }, 'Il segmento verticale mostra una deviazione standard sopra e una sotto.')
        ),
        el(
            'div',
            { class: 'lab-lato' },
            cr.nodo,
            cx.nodo,
            casella('Retta delle medie condizionate', retta, x => {
                retta = x;
                mostra();
            }),
            esito,
            conto
        )
    );
    mostra();
    return { chiudi: L.chiudi, stato: () => ({ r, x0 }) };
}
