/** Laboratorio «Autovettori» (3.2.0): si ruota un vettore v e si guarda dove la matrice manda Av. Le direzioni in cui i due
 * restano sulla stessa retta sono gli autovettori. */
import { mat, autovalori2, matriceTeX, reale, numero, complessoTeX, caratteristico, numeroTeX } from '../calcolo.js';
import { el, sv, formula, pulsante, scelta, casella, numerico, cornice, freccia } from './comune.js';

const ESEMPI = [
    [
        'simmetrica',
        'Simmetrica',
        [
            [2, 1],
            [1, 2]
        ]
    ],
    [
        'stira',
        'Allungamento lungo gli assi',
        [
            [2, 0],
            [0, 0.5]
        ]
    ],
    [
        'triangolare',
        'Triangolare',
        [
            [2, 1],
            [0, 1]
        ]
    ],
    [
        'taglio',
        'Scorrimento',
        [
            [1, 1],
            [0, 1]
        ]
    ],
    [
        'proiezione',
        'Proiezione',
        [
            [0.5, 0.5],
            [0.5, 0.5]
        ]
    ],
    [
        'riflessione',
        'Riflessione',
        [
            [0, 1],
            [1, 0]
        ]
    ],
    [
        'rotazione',
        'Rotazione di 90°',
        [
            [0, -1],
            [1, 0]
        ]
    ],
    [
        'scala',
        'Ingrandimento',
        [
            [1.5, 0],
            [0, 1.5]
        ]
    ]
];
const LATO = 420,
    META = LATO / 2,
    gradi = Math.PI / 180;

export function crea(
    radice,
    {
        matrice = [
            [2, 1],
            [1, 2]
        ],
        angolo = 20,
        direzioni = false,
        esempi = true
    } = {}
) {
    const L = cornice(radice, 'Autovettori: la direzione che resta', 'lab-autovettori');
    let scia = [],
        A = matrice.map(r => r.slice()),
        t = angolo * gradi,
        mostra = direzioni,
        griglia = true,
        trovate = new Set(),
        E,
        scala = 60;
    const disegno = sv('svg', {
        viewBox: `0 0 ${LATO} ${LATO}`,
        class: 'lab-piano',
        tabindex: 0,
        role: 'slider',
        'aria-label': 'Direzione del vettore v: usa le frecce per ruotarlo',
        'aria-valuemin': 0,
        'aria-valuemax': 359
    });
    const presa = el('div', { class: 'lab-presa', 'aria-hidden': 'true' }),
        letture = {
            m: el('div', { class: 'lab-formula' }),
            av: el('div', { class: 'lab-formula' }),
            pol: el('div', { class: 'lab-formula' })
        },
        esito = el('p', { class: 'lab-esito' });
    const campi = [
        [0, 0, 'a'],
        [0, 1, 'b'],
        [1, 0, 'c'],
        [1, 1, 'd']
    ].map(([i, j, k]) => {
        const c = numerico(k, A[i][j], {
            min: -4,
            max: 4,
            passo: 0.5,
            al: x => {
                A[i][j] = x;
                nuova();
            }
        });
        c.i = i;
        c.j = j;
        return c;
    });
    const P = ([x, y]) => [META + x * scala, META - y * scala];
    function nuova() {
        azzera();
        E = autovalori2(A);
        trovate = new Set();
        const m = Math.max(
            1,
            ...[0, 1, 2, 3, 4, 5].map(k =>
                Math.hypot(...mat.vettore(A, [Math.cos((k * Math.PI) / 6), Math.sin((k * Math.PI) / 6)]))
            )
        );
        scala = Math.min(78, (META - 22) / m);
        disegna();
    }
    /** La direzione propria più vicina, se dista meno di un grado e mezzo. */
    const vicina = () =>
        E.direzioni.findIndex(d => Math.abs(d.v[0] * Math.sin(t) - d.v[1] * Math.cos(t)) < Math.sin(1.5 * gradi));
    function disegna() {
        const k = vicina();
        let v = [Math.cos(t), Math.sin(t)];
        if (k >= 0) {
            const d = E.direzioni[k].v,
                s = v[0] * d[0] + v[1] * d[1] < 0 ? -1 : 1;
            v = d.map(x => x * s);
            trovate.add(k);
        }
        const w = mat.vettore(A, v),
            O = P([0, 0]),
            R = META / scala + 1,
            g = [];
        const linea = (a, b, classe) => {
            const [x1, y1] = P(a),
                [x2, y2] = P(b);
            return sv('line', { x1, y1, x2, y2, class: classe });
        };
        for (let q = -Math.ceil(R); q <= R; q++) {
            g.push(linea([q, -R], [q, R], 'fine'), linea([-R, q], [R, q], 'fine'));
            if (griglia) {
                const a = mat.vettore(A, [q, -9]),
                    b = mat.vettore(A, [q, 9]),
                    c = mat.vettore(A, [-9, q]),
                    d = mat.vettore(A, [9, q]);
                g.push(linea(a, b, 'mossa'), linea(c, d, 'mossa'));
            }
        }
        g.push(linea([-R, 0], [R, 0], 'asse'), linea([0, -R], [0, R], 'asse'));
        const giro = f =>
            'M' +
            Array.from({ length: 73 }, (_, i) =>
                P(f([Math.cos(i * 5 * gradi), Math.sin(i * 5 * gradi)]))
                    .map(x => x.toFixed(1))
                    .join(' ')
            ).join('L');
        g.push(
            sv('path', { d: giro(x => x), class: 'cerchio' }),
            sv('path', { d: giro(x => mat.vettore(A, x)), class: 'ellisse' })
        );
        E.direzioni.forEach((d, i) => {
            if (mostra || trovate.has(i))
                g.push(
                    linea(
                        d.v.map(x => -9 * x),
                        d.v.map(x => 9 * x),
                        'propria' + (i === k ? ' scelta' : '')
                    )
                );
        });
        // La scia: le direzioni da cui v è passato applicando più volte la matrice.
        scia.forEach((a, i) => {
            const [x, y] = P([Math.cos(a), Math.sin(a)]);
            g.push(sv('circle', { cx: x, cy: y, r: 4, class: 'scia', opacity: 0.35 + (0.65 * (i + 1)) / scia.length }));
        });
        const [vx, vy] = P(v),
            [wx, wy] = P(w);
        g.push(
            freccia(...O, wx, wy, { classe: 'av' }),
            freccia(...O, vx, vy, { classe: 'v' }),
            sv('circle', { cx: vx, cy: vy, r: 13, class: 'presa' })
        );
        presa.style.left = (vx / LATO) * 100 + '%';
        presa.style.top = (vy / LATO) * 100 + '%';
        const etichetta = (p, q, s, classe) => {
            const n = Math.hypot(...q) || 1;
            const [x, y] = P(q.map(z => z + ((z / n) * 20) / scala));
            return sv('text', { x, y: y + 5, class: classe }, s);
        };
        g.push(etichetta(O, v, 'v', 'v'));
        if (Math.hypot(...w) > 0.15) g.push(etichetta(O, w, 'Av', 'av'));
        disegno.replaceChildren(...g);
        const nv = Math.hypot(...w),
            angoloFra = nv < 1e-9 ? null : Math.atan2(v[0] * w[1] - v[1] * w[0], v[0] * w[0] + v[1] * w[1]) / gradi,
            gr = ((Math.round(t / gradi) % 360) + 360) % 360,
            lam = k >= 0 ? E.direzioni[k].valore : E.tutte ? A[0][0] : null;
        disegno.setAttribute('aria-valuenow', gr);
        disegno.setAttribute('aria-valuetext', `${gr} gradi`);
        formula(letture.m, `A=${matriceTeX(A)}`);
        formula(
            letture.av,
            `A\\,v=${matriceTeX(A)}\\begin{pmatrix}${numeroTeX(v[0])}\\\\${numeroTeX(v[1])}\\end{pmatrix}=\\begin{pmatrix}${numeroTeX(w[0])}\\\\${numeroTeX(w[1])}\\end{pmatrix}`
        );
        const co = caratteristico(A),
            segno = (x, dopo = '') =>
                (x < 0 ? '-' : '+') + (Math.abs(x) === 1 && dopo ? '' : reale(Math.abs(x))) + dopo,
            l = E.valori;
        formula(
            letture.pol,
            `\\lambda^2${co[1] ? segno(co[1], '\\lambda') : ''}${co[2] ? segno(co[2]) : ''}=0\\;\\Rightarrow\\;` +
                (E.direzioni.length === 1 || E.tutte
                    ? `\\lambda_1=\\lambda_2=${reale(l[0].re)}`
                    : `\\lambda_1=${complessoTeX(l[0])},\\;\\lambda_2=${complessoTeX(l[1])}`)
        );
        const n = E.direzioni.length;
        esito.className = 'lab-esito' + (lam !== null ? ' si' : '');
        esito.textContent = E.tutte
            ? `Ogni direzione resta ferma: tutti i vettori sono autovettori, con λ = ${numero(lam)}.`
            : lam !== null
              ? `Av sta sulla stessa retta di v: v è un autovettore, con λ = ${numero(lam)}. ${n === 1 ? 'È l’unica direzione di questa matrice.' : trovate.size === 2 ? 'Hai trovato tutte e due le direzioni.' : 'Manca l’altra direzione.'}`
              : nv < 1e-9
                ? 'Av è il vettore nullo.'
                : n
                  ? `Av è ruotato di ${numero(Math.abs(angoloFra), 0)}° rispetto a v: questa direzione cambia.`
                  : `Av è ruotato di ${numero(Math.abs(angoloFra), 0)}° rispetto a v. Gli autovalori sono complessi: nel piano reale ogni direzione cambia.`;
        L.di(esito.textContent);
    }
    const punta = e => {
        azzera();
        const b = disegno.getBoundingClientRect();
        t = Math.atan2(-(e.clientY - b.top - b.height / 2), e.clientX - b.left - b.width / 2);
        disegna();
    };
    // Con il dito si trascina la punta, e il resto della figura lascia scorrere la pagina; un tocco porta v lì.
    presa.addEventListener('pointerdown', e => {
        presa.setPointerCapture(e.pointerId);
        disegno.focus({ preventScroll: true });
        e.preventDefault();
    });
    presa.addEventListener('pointermove', e => {
        if (presa.hasPointerCapture(e.pointerId)) punta(e);
    });
    disegno.addEventListener('click', punta);
    disegno.addEventListener('pointermove', e => {
        if (e.buttons && e.pointerType === 'mouse') punta(e);
    });
    disegno.addEventListener('keydown', e => {
        const d = { ArrowLeft: 1, ArrowUp: 1, ArrowRight: -1, ArrowDown: -1 }[e.key];
        if (!d) return;
        e.preventDefault();
        azzera();
        t += d * (e.shiftKey ? 10 : 1) * gradi;
        disegna();
    });
    /** Il passo delle potenze: v prende la direzione di Av, con lunghezza riportata a 1. */
    function ripeti() {
        const w = mat.vettore(A, [Math.cos(t), Math.sin(t)]);
        if (Math.hypot(...w) < 1e-9) return;
        scia.push(t);
        if (scia.length > 24) scia.shift();
        t = Math.atan2(w[1], w[0]);
        volte++;
        disegna();
        conta.textContent = volte === 1 ? 'applicata una volta' : `applicata ${volte} volte`;
    }
    let volte = 0;
    const conta = el('span', { class: 'lab-legenda' }),
        azzera = () => {
            scia = [];
            volte = 0;
            conta.textContent = '';
        };
    const mostraScelta = casella('Mostra le direzioni proprie', mostra, x => {
        mostra = x;
        disegna();
    });
    if (esempi)
        L.comandi.append(
            scelta(
                'Matrice',
                [['', 'a tua scelta'], ...ESEMPI.map(([k, n]) => [k, n])],
                ESEMPI.find(x => JSON.stringify(x[2]) === JSON.stringify(A))?.[0] || '',
                k => {
                    const x = ESEMPI.find(y => y[0] === k);
                    if (!x) return;
                    A = x[2].map(r => r.slice());
                    campi.forEach(c => c.scrivi(A[c.i][c.j]));
                    nuova();
                }
            )
        );
    L.comandi.append(
        mostraScelta,
        casella('Griglia trasformata', griglia, x => {
            griglia = x;
            disegna();
        })
    );
    L.corpo.append(
        el(
            'div',
            { class: 'lab-figura' },
            el('div', { class: 'lab-quadro' }, disegno, presa),
            el(
                'p',
                { class: 'lab-legenda' },
                el('span', { class: 'v' }, 'v'),
                ' il vettore da ruotare · ',
                el('span', { class: 'av' }, 'Av'),
                ' la sua immagine'
            ),
            esito,
            el(
                'div',
                { class: 'lab-riga' },
                pulsante(
                    '◂ 10°',
                    () => {
                        azzera();
                        t += 10 * gradi;
                        disegna();
                    },
                    { 'aria-label': 'Ruota v di 10° in senso antiorario' }
                ),
                pulsante(
                    '10° ▸',
                    () => {
                        azzera();
                        t -= 10 * gradi;
                        disegna();
                    },
                    { 'aria-label': 'Ruota v di 10° in senso orario' }
                ),
                el('span', { class: 'lab-legenda' }, 'Trascina la punta di v, oppure usa le frecce.')
            ),
            el('div', { class: 'lab-riga' }, pulsante('Metti v dove sta Av', ripeti), conta)
        ),
        el(
            'div',
            { class: 'lab-lato' },
            el(
                'div',
                { class: 'lab-matrice', role: 'group', 'aria-label': 'I quattro numeri della matrice' },
                campi.map(c => c.nodo)
            ),
            letture.av,
            el(
                'details',
                { class: 'lab-altro' },
                el('summary', {}, 'Il conto degli autovalori'),
                letture.m,
                letture.pol
            )
        )
    );
    nuova();
    return {
        chiudi: L.chiudi,
        stato: () => ({ A, gradi: t / gradi, trovate: trovate.size }),
        metti: g => {
            t = g * gradi;
            disegna();
        }
    };
}
