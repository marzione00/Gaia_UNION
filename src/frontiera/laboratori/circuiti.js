/** Laboratorio «Circuiti quantistici» (3.2.0): si posano le porte sui fili e si seguono ampiezze, fasi, sfera di Bloch e
 * misure. I qubit si contano da destra nel ket, a partire da zero, e dal basso nel disegno. */
import {
    circuito,
    daTesto,
    stati,
    probabilita,
    ampiezza,
    bloch,
    misura,
    ketTeX,
    etichetta,
    colonne,
    qiskit,
    PORTE,
    CON_ANGOLO,
    MASSIMO
} from '../circuiti.js';
import { proietta } from '../bloch.js';
import { cx, faseTeX, matriceTeX, numero } from '../calcolo.js';
import { aParole, el, sv, formula, pulsante, scelta, cornice, passi } from './comune.js';

export const CIRCUITI = {
    vuoto: ['Da costruire', 2, ''],
    moneta: ['Una sovrapposizione', 1, 'H 0'],
    interferenza: ['Interferenza: H due volte', 1, 'H 0; H 0'],
    fase: ['Interferenza con una fase', 1, 'H 0; Z 0; H 0'],
    bell: ['Coppia di Bell', 2, 'H 1; CNOT 1 0'],
    ghz: ['Stato GHZ', 3, 'H 2; CNOT 2 1; CNOT 1 0'],
    nascosta: ['Bernstein-Vazirani, stringa 101', 4, 'X 0; H 3; H 2; H 1; H 0; CNOT 3 0; CNOT 1 0; H 3; H 2; H 1'],
    grover: ['Grover su due qubit', 2, 'H 1; H 0; CZ 1 0; H 1; H 0; X 1; X 0; CZ 1 0; X 1; X 0; H 1; H 0'],
    fourier: [
        'Trasformata di Fourier su |101⟩',
        3,
        'X 2; X 0; H 2; CP(pi/2) 1 2; CP(pi/4) 0 2; H 1; CP(pi/2) 0 1; H 0; SWAP 2 0'
    ]
};
const TAVOLA = ['H', 'X', 'Y', 'Z', 'S', 'T', 'P', 'RX', 'RY', 'RZ', 'SWAP'],
    ANGOLI = [
        ['pi/8', Math.PI / 8],
        ['pi/4', Math.PI / 4],
        ['pi/3', Math.PI / 3],
        ['pi/2', Math.PI / 2],
        ['pi', Math.PI],
        ['-pi/4', -Math.PI / 4],
        ['-pi/2', -Math.PI / 2]
    ];
const NOMI = { SX: '√X', SXdg: '√X†', RX: 'Rx', RY: 'Ry', RZ: 'Rz', SWAP: '×', Sdg: 'S†', Tdg: 'T†' },
    colore = f => `hsl(${((f / Math.PI) * 180 + 570) % 360} 82% 70%)`;
const pigreco = a => (faseTeX(a) || numero(a)).replace('\\pi', 'π').replace('-', '−');

/** La tavola delle porte, con l'angolo di quelle che ne hanno uno. */
function tavolaPorte(tavola, prendi, scegliAngolo) {
    tavola.append(
        ...TAVOLA.map(p =>
            pulsante(NOMI[p] || p, () => prendi(p), {
                'data-porta': p,
                'aria-pressed': false,
                'aria-label': 'Porta ' + p
            })
        ),
        ...['CX', 'CZ', 'CP', 'CCX'].map(p =>
            pulsante({ CX: 'CNOT', CCX: 'Toffoli' }[p] || p, () => prendi(p), {
                'data-porta': p,
                'aria-pressed': false
            })
        ),
        scelta(
            'Angolo',
            ANGOLI.map(([k, v]) => [k, pigreco(v)]),
            'pi/4',
            scegliAngolo
        )
    );
}

/** Il circuito in alto; sotto le ampiezze, le misure e la sfera di Bloch. */
function impagina({
    strumenti,
    L,
    modifica,
    tavola,
    porta,
    fili,
    annulla,
    svuota,
    stato,
    barre,
    isto,
    numeroMisure,
    misuraAncora,
    scegliColpi,
    qubitScelto,
    sfera,
    diSfera,
    testo
}) {
    const riquadro = (nome, titolo, ...figli) =>
        strumenti.includes(nome)
            ? el('div', { class: 'lab-riquadro' }, el('p', { class: 'lab-titoletto' }, titolo), figli)
            : null;
    L.corpo.append(
        el(
            'div',
            { class: 'lab-largo' },
            modifica ? tavola : null,
            porta,
            el('div', { class: 'lab-scorre', tabindex: 0, role: 'group', 'aria-label': 'Il circuito' }, fili),
            modifica
                ? el(
                      'div',
                      { class: 'lab-riga' },
                      annulla,
                      svuota,
                      el('span', { class: 'lab-legenda' }, 'Una porta già posata si toglie toccandola.')
                  )
                : null,
            stato
        ),
        el(
            'div',
            { class: 'lab-lato' },
            riquadro(
                'ampiezze',
                'Ampiezze',
                barre,
                el(
                    'p',
                    { class: 'lab-legenda' },
                    'La lunghezza è il modulo dell’ampiezza, il colore e la lancetta la sua fase, il numero la probabilità.'
                )
            ),
            riquadro(
                'misure',
                'Misure',
                isto,
                numeroMisure,
                el(
                    'div',
                    { class: 'lab-riga' },
                    pulsante('Misura ancora', misuraAncora),
                    scelta(
                        'Esecuzioni',
                        [
                            ['10', '10'],
                            ['100', '100'],
                            ['1000', '1000'],
                            ['10000', '10000']
                        ],
                        '1000',
                        scegliColpi
                    )
                )
            )
        ),
        el(
            'div',
            { class: 'lab-lato' },
            riquadro('bloch', 'Sfera di Bloch', qubitScelto, sfera, diSfera),
            el('details', { class: 'lab-altro' }, el('summary', {}, 'Lo stesso circuito in Qiskit'), testo)
        )
    );
}

export function crea(
    radice,
    {
        esempio = 'bell',
        qubit = null,
        porte = null,
        esempi = true,
        modifica = true,
        strumenti = ['ampiezze', 'bloch', 'misure']
    } = {}
) {
    const L = cornice(radice, 'Circuiti quantistici: costruzione ed esecuzione', 'lab-circuiti');
    let C = porte !== null ? daTesto(qubit || 1, porte) : daTesto(qubit || CIRCUITI[esempio][1], CIRCUITI[esempio][2]),
        S,
        scelto = 0,
        presa = null,
        angolo = Math.PI / 4,
        attesa = null,
        seme = 1,
        colpi = 1000;
    const fili = sv('svg', { class: 'lab-fili' }),
        stato = el('div', { class: 'lab-formula' }),
        barre = el('div', { class: 'lab-barre' }),
        sfera = sv('svg', { viewBox: '0 0 230 230', class: 'lab-sfera', role: 'img' }),
        diSfera = el('p', { class: 'lab-legenda' }),
        qubitScelto = el('div', { class: 'lab-riga' }),
        isto = el('div', { class: 'lab-barre misure' }),
        testo = el('pre', { class: 'lab-qiskit' }),
        nota = el('p', { class: 'lab-esito' }),
        tavola = el('div', { class: 'lab-tavola', role: 'group', 'aria-label': 'Porte' }),
        porta = el('div', { class: 'lab-formula' }),
        numeroMisure = el('p', { class: 'lab-legenda' });
    const comandi = passi(mostra, { nome: 'Esecuzione del circuito' });
    function nuovo(alla = null) {
        S = stati(C);
        scelto = Math.min(scelto, C.n - 1);
        comandi.nuovi(S.length, alla ?? S.length - 1);
        testo.textContent = qiskit(C, 'Qiskit numera i qubit come qui; nei suoi disegni mette il qubit 0 in alto');
        meno.disabled = C.n <= 1;
        piu.disabled = C.n >= MASSIMO;
        annulla.disabled = svuota.disabled = !C.porte.length;
    }
    function disegnaFili(i) {
        const col = colonne(C),
            dove = [];
        col.forEach((l, k) =>
            l.forEach(g => {
                dove[g] = k;
            })
        );
        const dx = 52,
            dy = 50,
            n = Math.max(col.length + (modifica ? 1 : 0), 4),
            W = 78 + n * dx,
            H = C.n * dy + 12,
            X = k => 78 + (k + 0.5) * dx,
            Y = q => 6 + (C.n - q - 0.5) * dy,
            g = [];
        for (let q = 0; q < C.n; q++)
            g.push(
                sv('line', { x1: 58, y1: Y(q), x2: W, y2: Y(q), class: 'filo' }),
                sv('text', { x: 4, y: Y(q) + 5, class: 'numero-filo' }, String(q)),
                sv('text', { x: 22, y: Y(q) + 5, class: 'ket' }, '|0⟩')
            );
        C.porte.forEach((p, k) => {
            const x = X(dove[k]),
                q = [...p.con, ...p.su],
                classe = 'porta' + (k === i - 1 ? ' qui' : k >= i ? ' dopo' : ''),
                G = sv('g', {
                    class: classe,
                    ...(modifica
                        ? {
                              tabindex: 0,
                              role: 'button',
                              'aria-label': `Togli la porta ${NOMI[p.p] || p.p}, posto ${k + 1}`,
                              onclick: () => togli(k),
                              onkeydown: e => {
                                  if (['Enter', ' ', 'Delete', 'Backspace'].includes(e.key)) {
                                      e.preventDefault();
                                      togli(k);
                                  }
                              }
                          }
                        : {})
                });
            if (q.length > 1)
                G.append(sv('line', { x1: x, y1: Y(Math.min(...q)), x2: x, y2: Y(Math.max(...q)), class: 'legame' }));
            for (const c of p.con) G.append(sv('circle', { cx: x, cy: Y(c), r: 5.5, class: 'controllo' }));
            for (const b of p.su) {
                if (p.p === 'SWAP')
                    G.append(
                        sv('path', {
                            d: `M${x - 8} ${Y(b) - 8}L${x + 8} ${Y(b) + 8}M${x + 8} ${Y(b) - 8}L${x - 8} ${Y(b) + 8}`,
                            class: 'legame'
                        })
                    );
                else if (p.p === 'X' && p.con.length)
                    G.append(
                        sv('circle', { cx: x, cy: Y(b), r: 13, class: 'bersaglio' }),
                        sv('path', {
                            d: `M${x - 13} ${Y(b)}H${x + 13}M${x} ${Y(b) - 13}V${Y(b) + 13}`,
                            class: 'legame'
                        })
                    );
                else
                    G.append(
                        sv('rect', { x: x - 20, y: Y(b) - 18, width: 40, height: 36, rx: 7 }),
                        sv('text', { x, y: Y(b) + ('a' in p ? 0 : 5) }, NOMI[p.p] || p.p),
                        'a' in p ? sv('text', { x, y: Y(b) + 13, class: 'angolo' }, pigreco(p.a)) : null
                    );
            }
            g.push(G);
        });
        // I posti liberi: un bersaglio per filo, in fondo al circuito.
        if (modifica)
            for (let q = C.n - 1; q >= 0; q--)
                g.push(
                    sv(
                        'g',
                        {
                            class: 'posto' + (presa ? ' pronto' : '') + (attesa?.q.includes(q) ? ' preso' : ''),
                            tabindex: presa ? 0 : -1,
                            role: 'button',
                            'aria-label': presa
                                ? `Metti ${presa} sul qubit ${q}`
                                : `Qubit ${q}: scegli prima una porta`,
                            onclick: () => posa(q),
                            onkeydown: e => {
                                if (['Enter', ' '].includes(e.key)) {
                                    e.preventDefault();
                                    posa(q);
                                }
                            }
                        },
                        sv('rect', { x: W - dx + 4, y: Y(q) - 19, width: 40, height: 38, rx: 8 }),
                        sv('text', { x: W - dx + 24, y: Y(q) + 6 }, attesa?.q.includes(q) ? '●' : '+')
                    )
                );
        fili.setAttribute('viewBox', `0 0 ${W} ${H}`);
        fili.style.width = W + 'px';
        fili.setAttribute('aria-label', `Circuito con ${C.n} qubit e ${C.porte.length} porte`);
        fili.replaceChildren(...g);
    }
    function togli(k) {
        C = circuito(
            C.n,
            C.porte.filter((_, i) => i !== k)
        );
        nuovo();
    }
    const quanti = p => (p === 'SWAP' ? 2 : /^C/.test(p) ? 1 + p.match(/^C+/)[0].length : 1);
    function posa(q) {
        if (!presa) {
            nota.textContent = 'Scegli prima una porta dalla tavola, poi tocca il filo.';
            return;
        }
        const k = quanti(presa),
            b = { q: [...(attesa?.q || []).filter(x => x !== q), q] };
        if (b.q.length < k) {
            attesa = b;
            nota.className = 'lab-esito';
            nota.textContent =
                presa === 'SWAP'
                    ? 'Ora tocca l’altro filo da scambiare.'
                    : b.q.length === k - 1
                      ? 'Controllo preso: ora tocca il filo su cui la porta agisce.'
                      : 'Primo controllo preso: tocca il secondo.';
            disegnaFili(comandi.i);
            return;
        }
        const p = presa.replace(/^C+/, ''),
            g =
                p === 'SWAP'
                    ? { p, su: b.q }
                    : { p, con: b.q.slice(0, -1), su: b.q.slice(-1), ...(CON_ANGOLO.includes(p) ? { a: angolo } : {}) };
        attesa = null;
        C = circuito(C.n, [...C.porte, g]);
        nuovo();
    }
    function prendi(p) {
        presa = presa === p ? null : p;
        attesa = null;
        tavola.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.porta === presa));
        if (presa) {
            const q = presa.replace(/^C+/, '');
            if (q === 'SWAP') formula(porta, '\\mathrm{SWAP}\\ket{ab}=\\ket{ba}');
            else
                formula(
                    porta,
                    `${{ RX: 'R_x', RY: 'R_y', RZ: 'R_z' }[q] || q}${CON_ANGOLO.includes(q) ? `(${faseTeX(angolo)})` : ''}=${matriceTeX(PORTE[q](angolo))}`
                );
            nota.className = 'lab-esito';
            nota.textContent =
                quanti(presa) > 1 && presa !== 'SWAP'
                    ? 'Tocca il filo di controllo, poi quello su cui la porta agisce.'
                    : 'Tocca il segno + sul filo dove metterla.';
        }
        porta.hidden = !presa;
        disegnaFili(comandi.i);
    }
    function mostra(i) {
        const s = S[i],
            p = probabilita(s),
            vivi = p.map((x, k) => k).filter(k => p[k] > 1e-9);
        disegnaFili(i);
        formula(stato, `\\ket{\\psi}=${ketTeX(s, 8)}`);
        const elenco =
            p.length <= 16
                ? p.map((_, k) => k)
                : [...vivi]
                      .sort((a, b) => p[b] - p[a])
                      .slice(0, 16)
                      .sort((a, b) => a - b);
        barre.replaceChildren(
            ...elenco.map(k => {
                const z = ampiezza(s, k),
                    m = cx.modulo(z),
                    f = cx.fase(z);
                return el(
                    'div',
                    { class: 'barra' + (m < 1e-9 ? ' spenta' : '') },
                    el('span', { class: 'nome' }, `|${etichetta(s.n, k)}⟩`),
                    el(
                        'span',
                        { class: 'corsia' },
                        el('i', { style: `width:${(m * 100).toFixed(1)}%;background:${colore(f)}` })
                    ),
                    el('span', {
                        class: 'fase',
                        style: `--f:${((-f * 180) / Math.PI).toFixed(1)}deg;color:${colore(f)}`,
                        title: m < 1e-9 ? '' : `Fase ${pigreco(f)}`
                    }),
                    el('span', { class: 'quota' }, numero(p[k] * 100, 1) + '%')
                );
            })
        );
        disegnaSfera(s);
        misurazioni(s);
        const g = C.porte[i - 1],
            t =
                i === 0
                    ? `Stato iniziale: ${s.n === 1 ? 'il qubit è in |0⟩' : `tutti i ${s.n} qubit sono in |0⟩`}.`
                    : `Dopo ${i === 1 ? 'la prima porta' : `${i} porte`}, ${NOMI[g.p] || g.p}${g.con.length ? ` controllata dal qubit ${aParole(g.con)}` : ''} sul qubit ${aParole(g.su)}: ${vivi.length === 1 ? 'un solo risultato possibile' : `${vivi.length} risultati possibili`}.`;
        nota.className = 'lab-esito';
        nota.textContent = t;
        L.di(t);
    }
    function disegnaSfera(s) {
        const [x, y, z] = bloch(s, scelto),
            l = Math.hypot(x, y, z),
            O = 115,
            R = 82,
            P = (...v) => {
                const [x, y] = proietta(v);
                return [O + R * x, O - R * y];
            },
            g = [],
            giro = f =>
                'M' +
                Array.from({ length: 49 }, (_, k) =>
                    P(...f((k * Math.PI) / 24))
                        .map(v => v.toFixed(1))
                        .join(' ')
                ).join('L');
        g.push(
            sv('circle', { cx: O, cy: O, r: R, class: 'palla' }),
            sv('path', { d: giro(t => [Math.cos(t), Math.sin(t), 0]), class: 'giro' }),
            sv('path', { d: giro(t => [0, Math.sin(t), Math.cos(t)]), class: 'giro' })
        );
        for (const [v, n] of [
            [[0, 0, 1], '|0⟩'],
            [[0, 0, -1], '|1⟩'],
            [[1, 0, 0], '|+⟩'],
            [[0, 1, 0], '|i⟩']
        ]) {
            const [a, b] = P(...v.map(q => q * 1.2)),
                [c, d] = P(...v);
            g.push(sv('line', { x1: O, y1: O, x2: c, y2: d, class: 'asse' }), sv('text', { x: a, y: b + 4 }, n));
        }
        const [a, b] = P(x, y, z);
        g.push(
            sv('line', { x1: O, y1: O, x2: a, y2: b, class: 'vettore' }),
            sv('circle', { cx: a, cy: b, r: 6.5, class: 'punta' })
        );
        sfera.replaceChildren(...g);
        const t =
            l > 0.999
                ? 'il punto sta sulla superficie: il qubit ha uno stato proprio'
                : l < 0.001
                  ? 'il punto sta al centro: da solo il qubit è del tutto casuale, l’informazione sta nel legame con gli altri'
                  : 'il punto sta all’interno: il qubit è in parte intrecciato con gli altri';
        diSfera.textContent = `Qubit ${scelto}: ${t}. x = ${numero(x)}, y = ${numero(y)}, z = ${numero(z)}.`;
        sfera.setAttribute('aria-label', `Sfera di Bloch del qubit ${scelto}`);
        qubitScelto.replaceChildren(
            ...Array.from({ length: C.n }, (_, k) => C.n - 1 - k).map(q =>
                pulsante(
                    String(q),
                    () => {
                        scelto = q;
                        disegnaSfera(S[comandi.i]);
                    },
                    { 'aria-pressed': q === scelto, 'aria-label': `Qubit ${q}` }
                )
            )
        );
        qubitScelto.hidden = C.n < 2;
    }
    function misurazioni(s) {
        const m = misura(s, colpi, seme),
            p = probabilita(s),
            top = Math.max(...m, 1),
            elenco = m
                .map((_, k) => k)
                .filter(k => m[k] || p[k] > 1e-9)
                .sort((a, b) => m[b] - m[a])
                .slice(0, 16)
                .sort((a, b) => a - b);
        isto.replaceChildren(
            ...elenco.map(k =>
                el(
                    'div',
                    { class: 'barra' },
                    el('span', { class: 'nome' }, etichetta(s.n, k)),
                    el('span', { class: 'corsia' }, el('i', { style: `width:${((100 * m[k]) / top).toFixed(1)}%` })),
                    el('span', { class: 'quota' }, String(m[k]))
                )
            )
        );
        numeroMisure.textContent = `${colpi} esecuzioni simulate; la frequenza si avvicina alla probabilità quando crescono.`;
    }
    const cambia = d => {
        const n = C.n + d;
        if (n < 1 || n > MASSIMO) return;
        C = circuito(
            n,
            C.porte.filter(g => [...g.con, ...g.su].every(q => q < n))
        );
        attesa = null;
        nuovo();
    };
    const misuraAncora = () => {
            seme++;
            misurazioni(S[comandi.i]);
        },
        scegliColpi = k => {
            colpi = Number(k);
            misurazioni(S[comandi.i]);
        },
        scegliAngolo = k => {
            angolo = ANGOLI.find(x => x[0] === k)[1];
            const p = presa;
            if (p && CON_ANGOLO.includes(p.replace(/^C+/, ''))) {
                presa = null;
                prendi(p);
            }
        },
        scegliCircuito = k => {
            const [, n, t] = CIRCUITI[k];
            C = daTesto(n, t);
            attesa = null;
            nuovo();
        };
    const meno = pulsante('−', () => cambia(-1), { 'aria-label': 'Togli un qubit' }),
        piu = pulsante('+', () => cambia(1), { 'aria-label': 'Aggiungi un qubit' }),
        annulla = pulsante('Annulla l’ultima', () => togli(C.porte.length - 1)),
        svuota = pulsante('Svuota', () => {
            C = circuito(C.n);
            nuovo();
        });
    if (esempi)
        L.comandi.append(
            scelta(
                'Circuito',
                Object.entries(CIRCUITI).map(([k, v]) => [k, v[0]]),
                porte === null ? esempio : 'vuoto',
                scegliCircuito
            )
        );
    if (modifica) {
        L.comandi.append(
            el('span', { class: 'lab-campo' }, el('span', {}, 'Qubit'), el('span', { class: 'lab-numero' }, meno, piu))
        );
        tavolaPorte(tavola, prendi, scegliAngolo);
    }
    porta.hidden = true;
    impagina({
        strumenti,
        L,
        modifica,
        tavola,
        porta,
        fili,
        annulla,
        svuota,
        stato,
        barre,
        isto,
        numeroMisure,
        misuraAncora,
        scegliColpi,
        qubitScelto,
        sfera,
        diSfera,
        testo
    });
    L.guida.append(nota, comandi.nodo);
    nuovo();
    return {
        chiudi() {
            comandi.ferma();
            L.chiudi();
        },
        stato: () => ({ n: C.n, porte: C.porte.length, passo: comandi.i, ket: ketTeX(S[comandi.i]) }),
        vai: comandi.vai,
        prendi,
        posa
    };
}
