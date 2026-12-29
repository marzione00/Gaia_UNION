/** Laboratorio «Automi finiti» (3.2.0): si costruisce un automa finito, gli si dà una parola e la si legge un simbolo alla volta. */
import { automa, leggi, accetta, determinizza, minimizza, deterministico } from '../automi.js';
import { el, sv, pulsante, scelta, cornice, passi } from './comune.js';

export const ESEMPI = {
    tornello: {
        nome: 'Un tornello: 1 è una moneta, 0 una spinta',
        stati: ['chiuso', 'aperto'],
        alfabeto: ['0', '1'],
        iniziale: 'chiuso',
        finali: ['chiuso'],
        delta: { ['chiuso']: { 0: ['chiuso'], 1: ['aperto'] }, ['aperto']: { 0: ['chiuso'], 1: ['aperto'] } },
        parola: '1100'
    },
    parita: {
        nome: 'Numero pari di 1',
        stati: ['pari', 'dispari'],
        alfabeto: ['0', '1'],
        iniziale: 'pari',
        finali: ['pari'],
        delta: { ['pari']: { 0: ['pari'], 1: ['dispari'] }, ['dispari']: { 0: ['dispari'], 1: ['pari'] } },
        parola: '10110'
    },
    tre: {
        nome: 'Multipli di 3 in binario',
        stati: ['r0', 'r1', 'r2'],
        alfabeto: ['0', '1'],
        iniziale: 'r0',
        finali: ['r0'],
        delta: { r0: { 0: ['r0'], 1: ['r1'] }, r1: { 0: ['r2'], 1: ['r0'] }, r2: { 0: ['r1'], 1: ['r2'] } },
        parola: '10010'
    },
    fine: {
        nome: 'Finisce con 01, non deterministico',
        stati: ['a', 'b', 'c'],
        alfabeto: ['0', '1'],
        iniziale: 'a',
        finali: ['c'],
        delta: { a: { 0: ['a', 'b'], 1: ['a'] }, b: { 1: ['c'] }, c: {} },
        parola: '11001'
    },
    contiene: {
        nome: 'Contiene aba',
        stati: ['q0', 'q1', 'q2', 'q3'],
        alfabeto: ['a', 'b'],
        iniziale: 'q0',
        finali: ['q3'],
        delta: {
            q0: { a: ['q1'], b: ['q0'] },
            q1: { a: ['q1'], b: ['q2'] },
            q2: { a: ['q3'], b: ['q0'] },
            q3: { a: ['q3'], b: ['q3'] }
        },
        parola: 'aababb'
    },
    vuoto: {
        nome: 'Da costruire',
        stati: ['q0'],
        alfabeto: ['0', '1'],
        iniziale: 'q0',
        finali: [],
        delta: { q0: {} },
        parola: '01'
    }
};
const copia = e => ({
    stati: [...e.stati],
    alfabeto: [...e.alfabeto],
    iniziale: e.iniziale,
    finali: [...e.finali],
    delta: Object.fromEntries(
        e.stati.map(q => [q, Object.fromEntries(Object.entries(e.delta[q] || {}).map(([a, l]) => [a, [...l]]))])
    )
});

/** Un automa scritto in una lezione: l'alfabeto, gli stati finali e le frecce; si parte dal primo stato dell'elenco. */
export const daLezione = ({ alfabeto, finali, delta }) => ({
    stati: Object.keys(delta),
    alfabeto: [...alfabeto],
    iniziale: Object.keys(delta)[0],
    finali,
    delta: Object.fromEntries(
        Object.entries(delta).map(([q, r]) => [
            q,
            Object.fromEntries(Object.entries(r).map(([a, v]) => [a, [].concat(v)]))
        ])
    )
});

/** Il disegno: stati su un cerchio, una freccia per coppia di stati con i simboli insieme, cappi verso l'esterno. */
function disegna(svg, A, attivi, percorse) {
    const n = A.stati.length,
        W = 460,
        H = n <= 2 ? 210 : 330,
        cx = W / 2,
        cy = H / 2 + (n <= 2 ? 14 : 0),
        r = Math.max(23, Math.min(31, Math.max(...A.stati.map(s => s.length)) * 3.6 + 9)),
        R = n === 1 ? 0 : n === 2 ? 115 : Math.min(118, 60 + n * 16);
    const posto = Object.fromEntries(
            A.stati.map((q, i) => {
                const t =
                    n === 2
                        ? Math.PI * (1 + i)
                        : -Math.PI / 2 - (Math.PI / n) * (n % 2 ? 0 : 1) + (2 * Math.PI * i) / n;
                return [q, [cx + (n <= 2 ? R : R * 1.25) * Math.cos(t), cy + (n <= 2 ? 0 : R) * Math.sin(t)]];
            })
        ),
        archi = new Map(),
        g = [];
    for (const q of A.stati)
        for (const [a, l] of Object.entries(A.delta[q]))
            for (const x of l) {
                const k = q + '→' + x;
                if (!archi.has(k)) archi.set(k, { q, x, s: [] });
                archi.get(k).s.push(a);
            }
    const punta = (x, y, t, classe) =>
        sv('path', {
            d: `M${x} ${y}L${x - 10 * Math.cos(t - 0.38)} ${y - 10 * Math.sin(t - 0.38)}L${x - 10 * Math.cos(t + 0.38)} ${y - 10 * Math.sin(t + 0.38)}Z`,
            class: 'punta' + classe
        });
    for (const { q, x, s } of archi.values()) {
        const viva = percorse.some(f => f[0] === q && f[1] === x) ? ' viva' : '',
            [x1, y1] = posto[q],
            [x2, y2] = posto[x],
            testo = s.join(', ');
        if (q === x) {
            const t = n === 1 ? -Math.PI / 2 : n === 2 ? -Math.PI / 2 : Math.atan2(y1 - cy, x1 - cx),
                a = t - 0.42,
                b = t + 0.42,
                ax = x1 + r * Math.cos(a),
                ay = y1 + r * Math.sin(a),
                bx = x1 + r * Math.cos(b),
                by = y1 + r * Math.sin(b),
                k = r + 44;
            g.push(
                sv('path', {
                    d: `M${ax} ${ay}C${x1 + k * Math.cos(t - 0.55)} ${y1 + k * Math.sin(t - 0.55)} ${x1 + k * Math.cos(t + 0.55)} ${y1 + k * Math.sin(t + 0.55)} ${bx} ${by}`,
                    class: 'arco' + viva
                }),
                punta(bx, by, t + Math.PI + 0.3, viva),
                sv(
                    'text',
                    { x: x1 + (r + 46) * Math.cos(t), y: y1 + (r + 46) * Math.sin(t) + 5, class: 'simbolo' + viva },
                    testo
                )
            );
            continue;
        }
        const d = Math.hypot(x2 - x1, y2 - y1),
            ux = (x2 - x1) / d,
            uy = (y2 - y1) / d,
            piega = archi.has(x + '→' + q) || n > 3 ? 26 : 0,
            mx = (x1 + x2) / 2 - uy * piega * 1.6,
            my = (y1 + y2) / 2 + ux * piega * 1.6,
            ta = Math.atan2(my - y1, mx - x1),
            tb = Math.atan2(y2 - my, x2 - mx),
            sx = x1 + r * Math.cos(ta),
            sy = y1 + r * Math.sin(ta),
            ex = x2 - (r + 2) * Math.cos(tb),
            ey = y2 - (r + 2) * Math.sin(tb);
        g.push(
            sv('path', { d: `M${sx} ${sy}Q${mx} ${my} ${ex} ${ey}`, class: 'arco' + viva }),
            punta(ex, ey, tb, viva),
            sv(
                'text',
                {
                    x: (sx + 2 * mx + ex) / 4 - uy * (piega ? 13 : 15),
                    y: (sy + 2 * my + ey) / 4 + ux * (piega ? 13 : 15) + 5,
                    class: 'simbolo' + viva
                },
                testo
            )
        );
    }
    // La freccia d'inizio arriva di fianco al cappio, che punta sempre verso l'esterno.
    const [ix, iy] = posto[A.iniziale],
        ti = n > 2 ? Math.atan2(iy - cy, ix - cx) - 1.13 : Math.PI,
        [ci, si] = [Math.cos(ti), Math.sin(ti)];
    g.push(
        sv('path', {
            d: `M${ix + (r + 36) * ci} ${iy + (r + 36) * si}L${ix + (r + 3) * ci} ${iy + (r + 3) * si}`,
            class: 'arco'
        }),
        punta(ix + (r + 2) * ci, iy + (r + 2) * si, ti + Math.PI, '')
    );
    for (const q of A.stati) {
        const [x, y] = posto[q],
            vivo = attivi.includes(q);
        g.push(
            sv(
                'g',
                { class: 'stato' + (vivo ? ' vivo' : '') },
                sv('circle', { cx: x, cy: y, r }),
                A.finali.includes(q) ? sv('circle', { cx: x, cy: y, r: r - 4.5, class: 'dentro' }) : null,
                sv('text', { x, y: y + 5 }, q)
            )
        );
    }
    // La cornice segue ciò che c'è: un cappio in alto o di lato chiede spazio.
    const xs = [],
        ys = [];
    for (const q of A.stati) {
        const [x, y] = posto[q],
            c = archi.has(q + '→' + q) ? 66 : 14,
            t = n <= 2 ? -Math.PI / 2 : Math.atan2(y - cy, x - cx),
            k = r + c;
        xs.push(x - r - 14, x + r + 14, x + k * Math.cos(t));
        ys.push(y - r - 14, y + r + 14, y + k * Math.sin(t));
    }
    xs.push(ix + (r + 44) * ci);
    ys.push(iy + (r + 44) * si);
    const x0 = Math.min(...xs),
        x1 = Math.max(...xs),
        y0 = Math.min(...ys),
        y1 = Math.max(...ys),
        largo = Math.max(x1 - x0, 380);
    svg.setAttribute('viewBox', [(x0 + x1 - largo) / 2, y0, largo, y1 - y0].map(v => v.toFixed(1)).join(' '));
    svg.replaceChildren(...g);
}
export function crea(
    radice,
    { esempio = 'parita', parola = null, modifica = true, automa: scritto = null, esempi = !scritto } = {}
) {
    const L = cornice(radice, 'Automi finiti: riconoscimento di una parola', 'lab-automi');
    let E = copia(scritto ? daLezione(scritto) : ESEMPI[esempio]),
        A = automa(E),
        p = parola ?? (scritto ? '' : ESEMPI[esempio].parola),
        T;
    const svg = sv('svg', { class: 'lab-grafo', role: 'img' }),
        nastro = el('div', { class: 'lab-nastro' }),
        nota = el('p', { class: 'lab-esito' }),
        tabella = el('div', { class: 'lab-tabella' }),
        elencoParole = el('p', { class: 'lab-parole' }),
        avviso = el('p', { class: 'lab-avviso', role: 'alert' });
    const campo = el('input', {
            type: 'text',
            value: p,
            maxlength: 24,
            spellcheck: 'false',
            autocapitalize: 'none',
            autocomplete: 'off',
            oninput: () => {
                p = campo.value.trim();
                leggiParola();
            }
        }),
        comandi = passi(mostra, { nome: 'Lettura della parola' });
    const nome = q => (A.stati.length > 1 || q ? q : '');
    function leggiParola() {
        T = leggi(A, p);
        comandi.nuovi(T.passi.length);
    }
    function mostra(i) {
        const m = T.passi[i],
            fine = i === T.passi.length - 1,
            simboli = [...p];
        disegna(svg, A, m.stati, m.frecce);
        svg.setAttribute(
            'aria-label',
            `Automa con ${A.stati.length} stati; attivi: ${m.stati.join(', ') || 'nessuno'}`
        );
        nastro.replaceChildren(
            ...(simboli.length
                ? simboli.map((s, k) => el('span', { class: k < i ? 'letto' : k === i ? 'qui' : '' }, s))
                : [el('span', { class: 'vuota' }, 'parola vuota')])
        );
        const dove =
            m.stati.length === 0
                ? 'nessuno stato attivo: la lettura si ferma'
                : m.stati.length === 1
                  ? `stato ${nome(m.stati[0])}`
                  : `stati attivi ${m.stati.join(', ')}`;
        let t = i === 0 ? `Si parte: ${dove}.` : `Letto ${m.letto}: ${dove}.`;
        if (fine)
            t += T.estraneo
                ? ` Il simbolo ${T.estraneo} manca dall’alfabeto.`
                : T.accetta
                  ? ' La parola è finita in uno stato finale: accettata.'
                  : ' La parola è finita fuori dagli stati finali: rifiutata.';
        nota.className = 'lab-esito' + (fine ? (T.accetta ? ' si' : ' no') : '');
        nota.textContent = t;
        L.di(t);
    }
    function aggiorna() {
        try {
            A = automa(E);
            avviso.textContent = '';
        } catch (e) {
            avviso.textContent = e.message;
            return;
        }
        const testa = el(
            'tr',
            {},
            el('th', { scope: 'col' }, 'Stato'),
            E.alfabeto.map(a => el('th', { scope: 'col' }, a)),
            el('th', { scope: 'col' }, 'ε'),
            el('th', { scope: 'col' }, 'Finale'),
            el('th', { scope: 'col' }, 'Inizio')
        );
        tabella.replaceChildren(
            el(
                'table',
                {},
                el('thead', {}, testa),
                el(
                    'tbody',
                    {},
                    E.stati.map(q =>
                        el(
                            'tr',
                            {},
                            el('th', { scope: 'row' }, q),
                            [...E.alfabeto, 'ε'].map(a => {
                                const c = el('input', {
                                    type: 'text',
                                    value: (E.delta[q][a] || []).join(','),
                                    'aria-label': `Da ${q} leggendo ${a}`,
                                    autocapitalize: 'none',
                                    autocomplete: 'off',
                                    spellcheck: 'false',
                                    onchange: () => {
                                        const l = c.value.split(/[,\s]+/).filter(Boolean),
                                            ignoto = l.find(x => !E.stati.includes(x));
                                        if (ignoto) {
                                            avviso.textContent = `Lo stato ${ignoto} manca: scrivi uno di ${E.stati.join(', ')}.`;
                                            c.value = (E.delta[q][a] || []).join(',');
                                            return;
                                        }
                                        if (l.length) E.delta[q][a] = l;
                                        else delete E.delta[q][a];
                                        aggiorna();
                                    }
                                });
                                return el('td', {}, c);
                            }),
                            el(
                                'td',
                                {},
                                el('input', {
                                    type: 'checkbox',
                                    checked: E.finali.includes(q),
                                    'aria-label': `${q} è finale`,
                                    onchange: () => {
                                        E.finali = E.finali.includes(q)
                                            ? E.finali.filter(x => x !== q)
                                            : [...E.finali, q];
                                        aggiorna();
                                    }
                                })
                            ),
                            el(
                                'td',
                                {},
                                el('input', {
                                    type: 'radio',
                                    name: 'inizio-' + radice.id,
                                    checked: E.iniziale === q,
                                    'aria-label': `Si parte da ${q}`,
                                    onchange: () => {
                                        E.iniziale = q;
                                        aggiorna();
                                    }
                                })
                            )
                        )
                    )
                )
            )
        );
        let l = [''];
        const buone = accetta(A, '') ? ['parola vuota'] : [];
        for (let k = 0; k < 4; k++) {
            l = l.flatMap(x => A.alfabeto.map(a => x + a));
            buone.push(...l.filter(x => accetta(A, x)));
        }
        elencoParole.textContent = buone.length
            ? `Parole accettate fino a quattro simboli (${buone.length} su ${2 ** 5 - 1}): ${buone.slice(0, 14).join(', ')}${buone.length > 14 ? '…' : ''}`
            : 'Nessuna parola accettata fino a quattro simboli.';
        det.disabled = deterministico(A);
        leggiParola();
    }
    const nuovoNome = () => {
        let k = 0;
        while (E.stati.includes('q' + k)) k++;
        return 'q' + k;
    };
    const det = pulsante('Rendi deterministico', () => {
            E = copia(rinomina(determinizza(A)));
            aggiorna();
        }),
        min = pulsante('Riduci al minimo', () => {
            E = copia(rinomina(minimizza(A)));
            aggiorna();
        });
    /** Nomi brevi per gli stati nati da una trasformazione. */
    function rinomina(X) {
        const m = new Map(X.stati.map((q, i) => [q, 'q' + i])),
            f = q => m.get(q);
        return {
            stati: X.stati.map(f),
            alfabeto: X.alfabeto,
            iniziale: f(X.iniziale),
            finali: X.finali.map(f),
            delta: Object.fromEntries(
                X.stati.map(q => [f(q), Object.fromEntries(Object.entries(X.delta[q]).map(([a, l]) => [a, l.map(f)]))])
            )
        };
    }
    if (esempi)
        L.comandi.append(
            scelta(
                'Automa',
                Object.entries(ESEMPI).map(([k, e]) => [k, e.nome]),
                esempio,
                k => {
                    E = copia(ESEMPI[k]);
                    p = campo.value = ESEMPI[k].parola;
                    aggiorna();
                }
            )
        );
    L.comandi.append(el('label', { class: 'lab-campo' }, el('span', {}, 'Parola'), campo));
    L.corpo.append(
        el('div', { class: 'lab-figura' }, svg),
        el('div', { class: 'lab-lato' }, nastro, elencoParole),
        modifica
            ? el(
                  'details',
                  { class: 'lab-altro lab-largo', open: esempio === 'vuoto' },
                  el('summary', {}, 'Modifica l’automa'),
                  el(
                      'p',
                      {},
                      'In ogni casella scrivi lo stato di arrivo; più stati, separati da una virgola, danno un automa non deterministico. La colonna ε vale senza leggere simboli.'
                  ),
                  tabella,
                  avviso,
                  el(
                      'div',
                      { class: 'lab-riga' },
                      pulsante('Aggiungi uno stato', () => {
                          if (E.stati.length >= 8) {
                              avviso.textContent = 'Otto stati sono il massimo.';
                              return;
                          }
                          const q = nuovoNome();
                          E.stati.push(q);
                          E.delta[q] = {};
                          aggiorna();
                      }),
                      pulsante('Togli l’ultimo', () => {
                          if (E.stati.length < 2) return;
                          const q = E.stati.pop();
                          delete E.delta[q];
                          E.finali = E.finali.filter(x => x !== q);
                          if (E.iniziale === q) E.iniziale = E.stati[0];
                          for (const s of E.stati)
                              for (const a of Object.keys(E.delta[s])) {
                                  E.delta[s][a] = E.delta[s][a].filter(x => x !== q);
                                  if (!E.delta[s][a].length) delete E.delta[s][a];
                              }
                          aggiorna();
                      }),
                      det,
                      min
                  )
              )
            : null
    );
    L.guida.append(nota, comandi.nodo);
    aggiorna();
    return {
        chiudi() {
            comandi.ferma();
            L.chiudi();
        },
        stato: () => ({ stati: A.stati.length, accetta: T.accetta, passo: comandi.i }),
        vai: comandi.vai
    };
}
