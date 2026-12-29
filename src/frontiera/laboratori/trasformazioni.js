/** Laboratorio «Trasformazioni del piano» (3.5.0): una matrice 2×2 vista per ciò che fa. Cinque viste sullo stesso piano:
 * la griglia e l'area, due trasformazioni in fila, le coordinate in un'altra base, gli assi di un'ellisse, i livelli di
 * una forma quadratica. */
import { mat, matriceTeX, autovalori2, numero, numeroTeX, reale } from '../calcolo.js';
import { el, sv, formula, pulsante, scelta, numerico, cornice, freccia } from './comune.js';

const LATO = 420,
    META = LATO / 2,
    gradi = Math.PI / 180,
    F = [
        [0.25, 0.2],
        [0.25, 1],
        [0.8, 1],
        [0.8, 0.8],
        [0.47, 0.8],
        [0.47, 0.68],
        [0.7, 0.68],
        [0.7, 0.5],
        [0.47, 0.5],
        [0.47, 0.2]
    ];
const NOTE = [
    [
        'rotazione',
        'Rotazione di 90°',
        [
            [0, -1],
            [1, 0]
        ]
    ],
    [
        'riflessione',
        'Riflessione rispetto all’asse x',
        [
            [1, 0],
            [0, -1]
        ]
    ],
    [
        'scorrimento',
        'Scorrimento',
        [
            [1, 1],
            [0, 1]
        ]
    ],
    [
        'stira',
        'Allungamento orizzontale',
        [
            [2, 0],
            [0, 1]
        ]
    ],
    [
        'meta',
        'Riduzione a metà',
        [
            [0.5, 0],
            [0, 0.5]
        ]
    ],
    [
        'proietta',
        'Proiezione sull’asse x',
        [
            [1, 0],
            [0, 0]
        ]
    ]
];
/** I valori singolari di una matrice 2×2 con le direzioni di partenza, dal più grande. */
export function singolari(A) {
    const E = autovalori2(mat.per(mat.trasposta(A), A)),
        v = E.tutte
            ? [
                  [1, 0],
                  [0, 1]
              ]
            : E.direzioni.map(d => d.v),
        l = E.valori.map(z => Math.max(0, z.re));
    return { sigma: l.map(Math.sqrt), v };
}
/** Che forma ha q(x) = a x² + 2 b xy + d y²: il nome viene dai segni degli autovalori. */
export function tipoForma(S) {
    const [p, q] = autovalori2(S).valori.map(z => z.re),
        z = x => Math.abs(x) < 1e-9;
    return z(p) && z(q)
        ? 'nulla'
        : q > 1e-9
          ? 'positiva'
          : p < -1e-9
            ? 'negativa'
            : z(q)
              ? 'semipositiva'
              : z(p)
                ? 'seminegativa'
                : 'indefinita';
}

/** I quattro numeri della matrice e il cursore che porta la griglia alla sua posizione finale. */
function comandiGriglia(lab, esempi) {
    const { quattro, A, L, quale, copia, scrivi, mostra, corsa, stato, sinistra, uno, destra, cornicetta, f1, esito } =
        lab;
    const c = quattro(A, ['a', 'b', 'c', 'd']);
    if (esempi)
        L.comandi.append(
            scelta('Matrice', [['', 'a tua scelta'], ...NOTE.map(([k, n]) => [k, n])], quale(A), k => {
                const n = NOTE.find(x => x[0] === k);
                if (n) {
                    copia(A, n[2]);
                    scrivi(c, A);
                    mostra();
                }
            })
        );
    const q = corsa('Quanto della trasformazione è già avvenuto', 0, 1, 0.01, 1, x => {
        stato.quanto = x;
        mostra();
    });
    sinistra.append(
        uno,
        el('div', { class: 'lab-corsa lab-stretta' }, 'I', q, 'A'),
        el('p', { class: 'lab-legenda' }, 'Il cursore porta la griglia dalla posizione di partenza a quella finale.')
    );
    destra.append(cornicetta(c, 'I quattro numeri della matrice'), f1, esito);
}

/** Due trasformazioni da scegliere, e i due ordini uno accanto all'altro. */
function comandiComposizione(lab) {
    const { copia, mostra, L, quale, A, B, sinistra, uno, f1, destra, due, f2, esito } = lab;
    const voci = NOTE.map(([k, n]) => [k, n]),
        cambia = M => k => {
            copia(M, NOTE.find(x => x[0] === k)[2]);
            mostra();
        };
    L.comandi.append(
        scelta('Trasformazione A', voci, quale(A), cambia(A)),
        scelta('Trasformazione B', voci, quale(B), cambia(B))
    );
    sinistra.append(el('p', { class: 'lab-titoletto' }, 'Prima A, poi B'), uno, f1);
    destra.append(el('p', { class: 'lab-titoletto' }, 'Prima B, poi A'), due, f2);
    L.corpo.append(sinistra, destra, el('div', { class: 'lab-largo' }, esito));
}

/** I vettori della base e il vettore di cui leggere le coordinate. */
function comandiBase(lab) {
    const { v, mostra, sinistra, uno, destra, cornicetta, quattro, A, f1, esito } = lab;
    const nomi = ['b₁, prima coordinata', 'b₂, prima coordinata', 'b₁, seconda coordinata', 'b₂, seconda coordinata'],
        w = [0, 1].map(i =>
            numerico(i ? 'v, seconda coordinata' : 'v, prima coordinata', v[i], {
                min: -4,
                max: 4,
                passo: 0.5,
                al: x => {
                    v[i] = x;
                    mostra();
                }
            })
        );
    sinistra.append(uno);
    destra.append(
        el('p', { class: 'lab-titoletto' }, 'I vettori b₁ e b₂, in colonna'),
        cornicetta(quattro(A, nomi), 'I due vettori della base, in colonna'),
        el('p', { class: 'lab-titoletto' }, 'Il vettore v'),
        el(
            'div',
            { class: 'lab-riga' },
            w.map(c => c.nodo)
        ),
        f1,
        esito
    );
}

/** La coppia di vettori da girare finché le immagini diventano perpendicolari. */
function comandiAssi(lab, angolo) {
    const { corsa, stato, mostra, sinistra, uno, A, f1, destra, due, f3, cornicetta, quattro, f2, L, esito } = lab;
    const giro = corsa('Angolo della coppia, in gradi', 0, 90, 1, angolo, x => {
            stato.t = x * gradi;
            conto.textContent = x + '°';
            mostra();
        }),
        conto = el('output', { class: 'lab-conto' }, angolo + '°');
    sinistra.append(
        el('p', { class: 'lab-titoletto' }, 'Prima: due vettori perpendicolari'),
        uno,
        el('div', { class: 'lab-corsa lab-stretta' }, 'θ', giro, conto),
        el(
            'div',
            { class: 'lab-riga' },
            pulsante('Vai alla coppia giusta', () => {
                const [x, y] = singolari(A).v[0];
                stato.t = ((Math.atan2(y, x) % (Math.PI / 2)) + Math.PI / 2) % (Math.PI / 2);
                giro.value = stato.t / gradi;
                conto.textContent = numero(stato.t / gradi, 1) + '°';
                mostra();
            })
        ),
        f1
    );
    destra.append(
        el('p', { class: 'lab-titoletto' }, 'Dopo: le loro immagini'),
        due,
        f3,
        el(
            'details',
            { class: 'lab-altro' },
            el('summary', {}, 'I quattro numeri della matrice'),
            cornicetta(quattro(A, ['a', 'b', 'c', 'd']), 'I quattro numeri della matrice')
        ),
        el('details', { class: 'lab-altro' }, el('summary', {}, 'I valori singolari'), f2)
    );
    L.corpo.append(sinistra, destra, el('div', { class: 'lab-largo' }, esito));
}

/** I tre coefficienti della forma quadratica. */
function comandiForma(lab) {
    const { campo, A, sinistra, uno, destra, f1, f2, esito } = lab;
    const c = [
        campo(A, 0, 0, 'coefficiente di x²'),
        campo(A, 0, 1, 'metà del coefficiente di xy'),
        campo(A, 1, 1, 'coefficiente di y²')
    ];
    sinistra.append(
        uno,
        el(
            'p',
            { class: 'lab-legenda' },
            el('span', { class: 'lab-su' }, 'valori positivi'),
            ' · ',
            el('span', { class: 'lab-giu' }, 'valori negativi'),
            ' · le rette tratteggiate sono gli assi principali'
        )
    );
    destra.append(
        ...[
            ['x²', c[0]],
            ['xy, metà', c[1]],
            ['y²', c[2]]
        ].map(([n, k]) => el('div', { class: 'lab-riga' }, el('span', { class: 'lab-nome' }, n), k.nodo)),
        f1,
        f2,
        esito
    );
}

export function crea(
    radice,
    {
        vista = 'griglia',
        matrice = [
            [1, 1],
            [0, 1]
        ],
        seconda = [
            [0, -1],
            [1, 0]
        ],
        vettore = [3, 2],
        angolo = 20,
        esempi = vista === 'griglia'
    } = {}
) {
    const TITOLI = {
        griglia: 'Trasformazioni lineari: griglia e determinante',
        composizione: 'Trasformazioni lineari: composizione',
        base: 'Cambiamento di base',
        assi: 'Valori singolari: immagine del cerchio',
        forma: 'Forme quadratiche: curve di livello e assi principali'
    };
    const L = cornice(radice, TITOLI[vista], 'lab-trasforma'),
        A = matrice.map(r => r.slice()),
        B = seconda.map(r => r.slice()),
        v = vettore.slice();

    const nuovo = classe =>
            sv('svg', { viewBox: `0 0 ${LATO} ${LATO}`, class: 'lab-piano lab-mappa ' + (classe || ''), role: 'img' }),
        uno = nuovo(),
        due = nuovo(),
        esito = el('p', { class: 'lab-esito' }),
        f1 = el('div', { class: 'lab-formula' }),
        f3 = el('div', { class: 'lab-formula' }),
        f2 = el('div', { class: 'lab-formula' });

    const stato = { quanto: 1, t: angolo * gradi, scala: 60 };

    const P = ([x, y]) => [META + x * stato.scala, META - y * stato.scala],
        R = () => META / stato.scala + 0.5;
    const linea = (a, b, c) => {
            const [x1, y1] = P(a),
                [x2, y2] = P(b);
            return sv('line', { x1, y1, x2, y2, class: c });
        },
        via = (pts, c, chiusa = true) =>
            sv('path', {
                d:
                    'M' +
                    pts
                        .map(p =>
                            P(p)
                                .map(x => x.toFixed(1))
                                .join(' ')
                        )
                        .join('L') +
                    (chiusa ? 'Z' : ''),
                class: c
            });
    const scritta = (q, s, c) => {
            const n = Math.hypot(...q) || 1,
                [x, y] = P(q.map(z => z + ((z / n) * 20) / stato.scala));
            return sv('text', { x, y: y + 6, class: c }, s);
        },
        punta = (q, c, da = [0, 0]) => freccia(...P(da), ...P(q), { classe: c });
    const fondo = () => {
            const g = [],
                r = Math.ceil(R());
            for (let q = -r; q <= r; q++)
                g.push(linea([q, -r], [q, r], q ? 'fine' : 'asse'), linea([-r, q], [r, q], q ? 'fine' : 'asse'));
            return g;
        },
        griglia = M => {
            const g = [];
            for (let q = -8; q <= 8; q++)
                g.push(
                    linea(mat.vettore(M, [q, -12]), mat.vettore(M, [q, 12]), 'mossa'),
                    linea(mat.vettore(M, [-12, q]), mat.vettore(M, [12, q]), 'mossa')
                );
            return g;
        };
    const stringi = (...misure) => {
            stato.scala = Math.min(86, (META - 34) / Math.max(1, ...misure));
        },
        col = (M, j) => [M[0][j], M[1][j]],
        di = (s, ok = false) => {
            esito.className = 'lab-esito' + (ok ? ' si' : '');
            esito.textContent = s;
            L.di(s);
        };
    const DISEGNI = {
        griglia() {
            const Q = A.map((r, i) => r.map((x, j) => (i === j ? 1 - stato.quanto : 0) + stato.quanto * x)),
                a = col(Q, 0),
                b = col(Q, 1),
                d = mat.det(Q),
                D = mat.det(A);
            stringi(
                Math.hypot(...col(A, 0)),
                Math.hypot(...col(A, 1)),
                Math.hypot(A[0][0] + A[0][1], A[1][0] + A[1][1])
            );
            uno.replaceChildren(
                ...fondo(),
                ...griglia(Q),
                via([[0, 0], a, [a[0] + b[0], a[1] + b[1]], b], d < 0 ? 'area rovescia' : 'area'),
                via(
                    F.map(p => mat.vettore(Q, p)),
                    'effe'
                ),
                punta(a, 'v'),
                punta(b, 'av'),
                scritta(a, 'Ae₁', 'v'),
                scritta(b, 'Ae₂', 'av')
            );
            uno.setAttribute('aria-label', `Il quadrato unitario trasformato, area ${numero(Math.abs(D))}`);
            formula(f1, `A=${matriceTeX(A)},\\qquad\\det A=${reale(D)}`);
            di(
                Math.abs(D) < 1e-9
                    ? A.flat().some(x => x)
                        ? 'Il determinante è zero: il quadrato si schiaccia su un segmento e l’area sparisce.'
                        : 'Il determinante è zero: tutto il piano finisce nell’origine.'
                    : `Ogni area si moltiplica per ${numero(Math.abs(D))}. ${D < 0 ? 'Il determinante è negativo: la F si vede allo specchio.' : 'Il determinante è positivo: la F conserva il suo verso.'}`,
                Math.abs(D) > 1e-9
            );
        },
        composizione() {
            const BA = mat.per(B, A),
                AB = mat.per(A, B);
            stringi(
                ...[A, B, BA, AB].flatMap(M => [
                    Math.hypot(...col(M, 0)),
                    Math.hypot(...col(M, 1)),
                    Math.hypot(M[0][0] + M[0][1], M[1][0] + M[1][1])
                ])
            );
            for (const [s, M, N] of [
                [uno, A, BA],
                [due, B, AB]
            ])
                s.replaceChildren(
                    ...fondo(),
                    via(F, 'effe pallida'),
                    via(
                        F.map(p => mat.vettore(M, p)),
                        'effe mezza'
                    ),
                    via(
                        F.map(p => mat.vettore(N, p)),
                        'effe'
                    ),
                    punta(col(N, 0), 'v'),
                    punta(col(N, 1), 'av')
                );
            uno.setAttribute('aria-label', 'La figura F dopo A e poi B');
            due.setAttribute('aria-label', 'La figura F dopo B e poi A');
            formula(f1, `BA=${matriceTeX(B)}${matriceTeX(A)}=${matriceTeX(BA)}`);
            formula(f2, `AB=${matriceTeX(A)}${matriceTeX(B)}=${matriceTeX(AB)}`);
            const uguali = BA.flat().every((x, i) => Math.abs(x - AB.flat()[i]) < 1e-9);
            di(
                uguali
                    ? 'I due ordini danno la stessa trasformazione: queste due matrici commutano.'
                    : 'I due ordini danno trasformazioni diverse: BA e AB sono matrici differenti.',
                uguali
            );
        },
        base() {
            const a = col(A, 0),
                b = col(A, 1),
                d = mat.det(A);
            stringi(Math.hypot(...a), Math.hypot(...b), Math.hypot(...v));
            const c = Math.abs(d) < 1e-9 ? null : [(v[0] * b[1] - b[0] * v[1]) / d, (a[0] * v[1] - v[0] * a[1]) / d],
                q = c && a.map(x => x * c[0]),
                g = fondo();
            if (c) g.push(...griglia(A), linea(q, v, 'scarto'), linea([0, 0], q, 'scarto'));
            g.push(
                punta(v, 'errore'),
                punta(a, 'v'),
                punta(b, 'av'),
                scritta(a, 'b₁', 'v'),
                scritta(b, 'b₂', 'av'),
                scritta(v, 'v', 'errore')
            );
            uno.replaceChildren(...g);
            uno.setAttribute('aria-label', 'Il vettore v e i due vettori della base');
            formula(
                f1,
                c
                    ? `\\vec v=\\begin{pmatrix}${reale(v[0])}\\\\${reale(v[1])}\\end{pmatrix}=${reale(c[0])}\\,\\vec b_1${c[1] < 0 ? '-' : '+'}${reale(Math.abs(c[1]))}\\,\\vec b_2`
                    : `\\det(\\vec b_1,\\vec b_2)=0`
            );
            di(
                c
                    ? `Nella base di b₁ e b₂ le coordinate di v sono (${numero(c[0])}; ${numero(c[1])}).`
                    : 'I due vettori stanno sulla stessa retta: da soli raggiungono una retta, e il piano ha bisogno di un’altra direzione.',
                !!c
            );
        },
        assi() {
            const S = singolari(A),
                a = [Math.cos(stato.t), Math.sin(stato.t)],
                b = [-Math.sin(stato.t), Math.cos(stato.t)],
                u = mat.vettore(A, a),
                w = mat.vettore(A, b),
                n = Math.hypot(...u) * Math.hypot(...w),
                ang = n < 1e-9 ? 90 : Math.acos(Math.max(-1, Math.min(1, (u[0] * w[0] + u[1] * w[1]) / n))) / gradi,
                ok = Math.abs(ang - 90) < 0.8;
            stringi(S.sigma[0], 1.1);
            const giro = f =>
                Array.from({ length: 72 }, (_, i) => f([Math.cos(i * 5 * gradi), Math.sin(i * 5 * gradi)]));
            uno.replaceChildren(
                ...fondo(),
                via(
                    giro(x => x),
                    'cerchio'
                ),
                punta(a, 'v'),
                punta(b, 'av'),
                scritta(a, 'v₁', 'v'),
                scritta(b, 'v₂', 'av')
            );
            due.replaceChildren(
                ...fondo(),
                via(
                    giro(x => mat.vettore(A, x)),
                    'ellisse'
                ),
                punta(u, 'v'),
                punta(w, 'av'),
                scritta(u, 'Av₁', 'v'),
                scritta(w, 'Av₂', 'av')
            );
            uno.setAttribute('aria-label', 'Il cerchio di raggio uno e due vettori perpendicolari');
            due.setAttribute(
                'aria-label',
                'L’ellisse in cui la matrice manda il cerchio, con le immagini dei due vettori'
            );
            formula(f1, `A=${matriceTeX(A)}`);
            formula(
                f3,
                `|A\\vec v_1|=${numeroTeX(Math.hypot(...u), 3)},\\qquad |A\\vec v_2|=${numeroTeX(Math.hypot(...w), 3)}`
            );
            formula(f2, `\\sigma_1=${reale(S.sigma[0])},\\qquad\\sigma_2=${reale(S.sigma[1])}`);
            di(
                ok
                    ? `Le due immagini sono perpendicolari: v₁ e v₂ sono i vettori singolari, e le lunghezze ${numero(Math.hypot(...u))} e ${numero(Math.hypot(...w))} sono i valori singolari.`
                    : `Fra le due immagini ci sono ${numero(ang, 0)}°. Gira la coppia finché diventano 90°.`,
                ok
            );
        },
        forma() {
            const q = ([x, y]) => A[0][0] * x * x + 2 * A[0][1] * x * y + A[1][1] * y * y,
                E = autovalori2(A),
                g = ((stato.scala = 56), fondo());
            for (const k of [1, 2, 4, 8, -1, -2, -4, -8]) {
                let tratto = [];
                const chiudi = () => {
                    if (tratto.length > 1)
                        g.push(
                            via(
                                tratto,
                                'livello ' + (k > 0 ? 'su' : 'giu') + (Math.abs(k) === 1 ? ' primo' : ''),
                                false
                            )
                        );
                    tratto = [];
                };
                for (let i = 0; i <= 1080; i++) {
                    const u = [Math.cos((i * gradi) / 3), Math.sin((i * gradi) / 3)],
                        z = q(u) / k,
                        r = z > 1e-6 ? 1 / Math.sqrt(z) : 99;
                    if (r < R() * 1.7) tratto.push([u[0] * r, u[1] * r]);
                    else chiudi();
                }
                chiudi();
            }
            (E.tutte ? [{ v: [1, 0] }, { v: [0, 1] }] : E.direzioni).forEach(d =>
                g.push(
                    linea(
                        d.v.map(x => -9 * x),
                        d.v.map(x => 9 * x),
                        'propria'
                    )
                )
            );
            uno.replaceChildren(...g);
            const segno = (x, dopo) =>
                    (x < 0 ? '-' : '+') + (Math.abs(Math.abs(x) - 1) < 1e-9 ? '' : reale(Math.abs(x))) + dopo,
                l = E.valori.map(z => z.re);
            formula(
                f1,
                `q(x,y)=${segno(A[0][0], 'x^2').replace(/^\+/, '')}${A[0][1] ? segno(2 * A[0][1], 'xy') : ''}${A[1][1] ? segno(A[1][1], 'y^2') : ''}`
            );
            formula(f2, `\\lambda_1=${reale(l[0])},\\qquad\\lambda_2=${reale(l[1])}`);
            const k = tipoForma(A);
            uno.setAttribute(
                'aria-label',
                'Le curve su cui la forma quadratica ha lo stesso valore, con i due assi principali'
            );
            di(
                {
                    positiva:
                        'Due autovalori positivi: la forma è definita positiva, i livelli sono ellissi e l’origine è un minimo.',
                    negativa: 'Due autovalori negativi: la forma è definita negativa e l’origine è un massimo.',
                    indefinita:
                        'Autovalori di segno opposto: la forma è indefinita, i livelli sono iperboli e l’origine è una sella.',
                    semipositiva:
                        'Un autovalore è zero e l’altro positivo: la forma è semidefinita positiva, e lungo una retta intera vale zero.',
                    seminegativa:
                        'Un autovalore è zero e l’altro negativo: la forma è semidefinita negativa, e lungo una retta intera vale zero.',
                    nulla: 'Tutti i coefficienti sono zero.'
                }[k],
                k === 'positiva'
            );
        }
    };
    const mostra = () => DISEGNI[vista](),
        campo = (M, i, j, nome, opz = {}) =>
            numerico(nome, M[i][j], {
                min: -5,
                max: 5,
                passo: 0.5,
                al: x => {
                    M[i][j] = x;
                    if (vista === 'forma' && i !== j) M[j][i] = x;
                    mostra();
                },
                ...opz
            }),
        quattro = (M, nomi) =>
            [
                [0, 0],
                [0, 1],
                [1, 0],
                [1, 1]
            ].map(([i, j], k) => campo(M, i, j, nomi[k])),
        cornicetta = (campi, nome) =>
            el(
                'div',
                { class: 'lab-matrice', role: 'group', 'aria-label': nome },
                campi.map(c => c.nodo)
            );
    const scrivi = (campi, M) => campi.forEach((c, k) => c.scrivi(M[k >> 1][k & 1])),
        corsa = (nome, min, max, passo, valore, al) => {
            const i = el('input', {
                type: 'range',
                min,
                max,
                step: passo,
                value: valore,
                'aria-label': nome,
                oninput: () => al(Number(i.value))
            });
            return i;
        },
        copia = (M, N) =>
            N.forEach((r, i) =>
                r.forEach((x, j) => {
                    M[i][j] = x;
                })
            );
    const sinistra = el('div', { class: 'lab-figura' }),
        destra = el('div', { class: 'lab-lato' }),
        quale = M => NOTE.find(n => JSON.stringify(n[2]) === JSON.stringify(M))?.[0] || '';
    // La finestra del laboratorio, la matrice, i riquadri e i comandi che le viste condividono.
    const lab = {
        L,
        A,
        B,
        v,
        stato,
        sinistra,
        destra,
        uno,
        due,
        f1,
        f2,
        f3,
        esito,
        mostra,
        campo,
        quattro,
        cornicetta,
        scrivi,
        corsa,
        copia,
        quale
    };
    if (vista === 'griglia') {
        comandiGriglia(lab, esempi);
    } else if (vista === 'composizione') {
        comandiComposizione(lab);
    } else if (vista === 'base') {
        comandiBase(lab);
    } else if (vista === 'assi') {
        comandiAssi(lab, angolo);
    } else {
        comandiForma(lab);
    }
    if (!sinistra.isConnected && !L.corpo.childNodes.length) L.corpo.append(sinistra, destra);
    mostra();
    return {
        chiudi: L.chiudi,
        stato: () => ({ A, B, v, gradi: stato.t / gradi }),
        ruota: g => {
            stato.t = g * gradi;
            mostra();
        }
    };
}
