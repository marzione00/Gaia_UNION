/** Laboratorio «Eliminazione di Gauss» (3.5.0): una matrice, tre mosse sulle righe e, con due incognite, le rette che le
 * righe rappresentano. Le frazioni restano esatte; «Prossima mossa» segue l'algoritmo di calcolo.js. */
import { elimina, frazione, fr, daNumero, operazioneTeX } from '../calcolo.js';
import { el, sv, formula, pulsante, scelta, cornice } from './comune.js';

const zero = x => !x.p,
    TINTE = ['v', 'av', 'terza', 'quarta'],
    INCOGNITE = [
        ['x', 'y'],
        ['x', 'y', 'z'],
        ['x', 'y', 'z', 't'],
        ['x_1', 'x_2', 'x_3', 'x_4', 'x_5']
    ];
/** Una frazione scritta dallo studente: 3, −2, 3/4. Dà null quando il testo è un'altra cosa. */
export function leggiFrazione(t) {
    const m = String(t)
        .trim()
        .replace(/[−–]/g, '-')
        .replace(',', '.')
        .match(/^([+-]?\d{1,4})(?:\/(\d{1,4}))?$|^([+-]?\d{1,3}\.\d{1,3})$/);
    if (!m) return null;
    if (m[3]) return daNumero(Number(m[3]));
    const q = m[2] ? Number(m[2]) : 1;
    return q ? frazione(Number(m[1]), q) : null;
}
/** Che cosa dice una matrice sulle righe: a gradini, ridotta, posizioni dei gradini, riga impossibile. */
export function esamina(M, termini) {
    const n = M[0].length - (termini ? 1 : 0),
        testa = M.map(r => r.findIndex(x => !zero(x))),
        gradini = testa.map((j, i) => ({ i, j })).filter(g => g.j >= 0);
    const scala = testa.every((j, i) => i === 0 || j < 0 || (testa[i - 1] >= 0 && testa[i - 1] < j)),
        ridotta =
            scala &&
            gradini.every(({ i, j }) => M[i][j].p === 1 && M[i][j].q === 1 && M.every((r, h) => h === i || zero(r[j])));
    const impossibile = termini && testa.some(j => j === n),
        rango = gradini.filter(g => g.j < n).length;
    return { n, testa, gradini, scala, ridotta, impossibile, rango, libere: n - rango };
}
export function mossa(M, { op, i, j, k }) {
    return op === 'scambia'
        ? M.map((r, h) => (h === i ? M[j] : h === j ? M[i] : r))
        : op === 'scala'
          ? M.map((r, h) => (h === i ? r.map(x => fr.per(x, k)) : r))
          : M.map((r, h) => (h === i ? r.map((x, c) => fr.piu(x, fr.per(k, M[j][c]))) : r));
}
const tex = (M, termini) => {
    const n = M[0].length;
    return `\\left(\\begin{array}{${termini ? 'r'.repeat(n - 1) + '|r' : 'r'.repeat(n)}}${M.map(r => r.map(x => fr.tex(x)).join('&')).join('\\\\')}\\end{array}\\right)`;
};

export function crea(
    radice,
    {
        matrice = [
            [2, 1, 5],
            [1, -1, 1]
        ],
        termini = true
    } = {}
) {
    const L = cornice(
            radice,
            termini
                ? 'Eliminazione di Gauss: un sistema, riga per riga'
                : 'Eliminazione di Gauss: una matrice, riga per riga',
            'lab-gauss'
        ),
        inizio = matrice.map(r => r.map(daNumero)),
        m = inizio.length;
    let M = inizio,
        storia = [],
        tipo = 'somma',
        i = Math.min(1, m - 1),
        j = 0;
    const quadro = el('div', { class: 'lab-formula lab-grande' }),
        esito = el('p', { class: 'lab-esito' }),
        mosse = el('ol', { class: 'lab-mosse' }),
        avviso = el('p', { class: 'lab-avviso', role: 'alert' }),
        k = el('input', {
            type: 'text',
            value: '-1/2',
            size: 5,
            'aria-label': 'Moltiplicatore k, anche una frazione come −3/2',
            autocomplete: 'off'
        });
    const piano =
            termini && inizio[0].length === 3
                ? sv('svg', { viewBox: '0 0 320 320', class: 'lab-piano lab-rette', role: 'img' })
                : null,
        riga = (nome, v, al) =>
            scelta(
                nome,
                Array.from({ length: m }, (_, h) => [String(h), `R${h + 1}`]),
                String(v),
                x => al(Number(x))
            );
    const campi = el('span', { class: 'lab-riga' });
    function comandi() {
        const pezzi = {
            somma: () => [
                riga('Riga da cambiare', i, x => {
                    i = x;
                }),
                el('span', { class: 'lab-segno' }, '+ k ·'),
                riga('Riga aggiunta', j, x => {
                    j = x;
                }),
                el('label', { class: 'lab-campo' }, el('span', {}, 'k ='), k)
            ],
            scambia: () => [
                riga('Prima riga', i, x => {
                    i = x;
                }),
                riga('Seconda riga', j, x => {
                    j = x;
                })
            ],
            scala: () => [
                riga('Riga da moltiplicare', i, x => {
                    i = x;
                }),
                el('label', { class: 'lab-campo' }, el('span', {}, 'k ='), k)
            ]
        };
        campi.replaceChildren(...pezzi[tipo]());
    }
    function applica(p) {
        storia.push({ M, p });
        M = mossa(M, p);
        avviso.textContent = '';
        mostra();
    }
    function prova() {
        const f = tipo === 'scambia' ? null : leggiFrazione(k.value);
        if (tipo !== 'scambia' && !f) {
            avviso.textContent = 'Scrivi k come numero intero o frazione, per esempio −3/2.';
            k.focus();
            return;
        }
        if (tipo !== 'scala' && i === j) {
            avviso.textContent = 'Scegli due righe diverse.';
            return;
        }
        if (tipo === 'scala' && !f.p) {
            avviso.textContent = 'Moltiplicare una riga per zero cancella un’equazione: k deve essere diverso da zero.';
            return;
        }
        applica({ op: tipo, i, j, k: f });
    }
    const prossima = () => elimina(M, { colonne: inizio[0].length - (termini ? 1 : 0) }).passi[0];
    function disegna(E) {
        if (!piano) return;
        const R = 6,
            P = ([x, y]) => [160 + (x * 150) / R, 160 - (y * 150) / R],
            g = [],
            linea = (a, b, c) => {
                const [x1, y1] = P(a),
                    [x2, y2] = P(b);
                return sv('line', { x1, y1, x2, y2, class: c });
            };
        for (let q = -R; q <= R; q++)
            g.push(linea([q, -R], [q, R], q ? 'fine' : 'asse'), linea([-R, q], [R, q], q ? 'fine' : 'asse'));
        M.forEach((r, h) => {
            const [a, b, c] = r.map(fr.valore);
            if (!a && !b) return;
            const n = a * a + b * b,
                p = [(a * c) / n, (b * c) / n],
                d = [-b, a].map(x => (x / Math.sqrt(n)) * 20);
            g.push(
                sv(
                    'g',
                    { 'clip-path': 'none', class: 'retta ' + TINTE[h] },
                    linea([p[0] - d[0], p[1] - d[1]], [p[0] + d[0], p[1] + d[1]], 'retta')
                )
            );
        });
        const { M: S, pivot } = elimina(M, { colonne: 2 });
        if (pivot.length === 2 && M.length === 2) {
            const [x, y] = P([fr.valore(S[0][2]), fr.valore(S[1][2])]);
            g.push(sv('circle', { cx: x, cy: y, r: 6, class: 'scia' }));
        }
        piano.replaceChildren(...g);
        piano.setAttribute('aria-label', 'Le rette del sistema, una per ogni riga della matrice');
    }
    function mostra() {
        const E = esamina(M, termini),
            nomi = INCOGNITE[Math.min(3, Math.max(0, E.n - 2))],
            p = prossima();
        formula(quadro, tex(M, termini));
        disegna(E);
        mosse.replaceChildren(
            ...storia.slice(-6).map(({ p }) => {
                const s = el('li', {});
                formula(s, operazioneTeX(p));
                return s;
            })
        );
        mosse.hidden = !storia.length;
        mosse.setAttribute('start', Math.max(1, storia.length - 5));
        const valori =
            E.ridotta && !E.libere && termini
                ? E.gradini
                      .filter(g => g.j < E.n)
                      .map(({ i, j }) => `${nomi[j].replace('_', '')} = ${fr.testo(M[i][E.n])}`)
                      .join(', ')
                : '';
        let t;
        if (E.impossibile)
            t = `La riga ${E.testa.indexOf(E.n) + 1} dice che zero è uguale a un numero diverso da zero: il sistema è impossibile.`;
        else if (!E.scala)
            t = 'La matrice va ancora portata a gradini: ogni riga deve cominciare con più zeri della precedente.';
        else if (!termini)
            t =
                `Matrice a gradini, con ${E.rango} gradini: il rango è ${E.rango}.` +
                (E.ridotta ? ' È anche in forma ridotta.' : '');
        else if (E.libere)
            t = `Matrice a gradini, rango ${E.rango} e ${E.n} incognite: ne ${E.libere === 1 ? 'resta 1 libera' : `restano ${E.libere} libere`}, e le soluzioni sono infinite.`;
        else
            t = E.ridotta
                ? `Forma ridotta: la soluzione si legge nell’ultima colonna, ${valori}.`
                : 'Matrice a gradini, con un gradino per ogni incognita: la soluzione è una sola e si ricava dal basso verso l’alto.';
        esito.textContent = t;
        esito.className = 'lab-esito' + (E.impossibile ? ' no' : E.scala ? ' si' : '');
        L.di(t);
        annulla.disabled = ricomincia.disabled = !storia.length;
        avanti.disabled = tutto.disabled = !p;
    }
    const annulla = pulsante('Annulla', () => {
            const s = storia.pop();
            if (s) {
                M = s.M;
                mostra();
            }
        }),
        ricomincia = pulsante('Ricomincia', () => {
            M = inizio;
            storia = [];
            mostra();
        }),
        avanti = pulsante('Prossima mossa', () => {
            const p = prossima();
            if (p) applica(p);
        }),
        tutto = pulsante('Fino in fondo', () => {
            for (let p, n = 0; (p = prossima()) && n < 40; n++) {
                storia.push({ M, p });
                M = mossa(M, p);
            }
            mostra();
        });
    L.comandi.append(
        scelta(
            'Mossa',
            [
                ['somma', 'Aggiungi un multiplo di un’altra riga'],
                ['scambia', 'Scambia due righe'],
                ['scala', 'Moltiplica una riga']
            ],
            tipo,
            x => {
                tipo = x;
                avviso.textContent = '';
                comandi();
            }
        ),
        campi,
        pulsante('Applica', prova, { class: 'lab-forte' })
    );
    k.addEventListener('keydown', e => {
        if (e.key === 'Enter') {
            e.preventDefault();
            prova();
        }
    });
    L.corpo.append(
        ...(piano
            ? [
                  el(
                      'div',
                      { class: 'lab-figura' },
                      piano,
                      el(
                          'p',
                          { class: 'lab-legenda' },
                          'Una retta per riga. Le mosse cambiano le rette, il punto comune resta.'
                      )
                  )
              ]
            : []),
        el(
            'div',
            { class: piano ? 'lab-lato' : 'lab-largo' },
            quadro,
            avviso,
            esito,
            el('div', { class: 'lab-riga' }, avanti, tutto, annulla, ricomincia),
            mosse
        )
    );
    comandi();
    mostra();
    return { chiudi: L.chiudi, stato: () => ({ M, storia: storia.length, ...esamina(M, termini) }), applica };
}
