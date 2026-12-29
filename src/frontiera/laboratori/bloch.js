/** Laboratorio «Sfera di Bloch» (3.3.0): un qubit come punto di una sfera. Due angoli lo muovono, le porte lo ruotano e
 * lasciano la traccia del giro, una misura lungo un asse lo porta su uno dei due estremi. */
import { vettore, angoli, ruota, GIRI, ASSI, probabilitaLungo, proietta } from '../bloch.js';
import { numero, numeroTeX, faseTeX } from '../calcolo.js';
import { el, sv, formula, pulsante, scelta, cornice } from './comune.js';

const O = 150,
    R = 104,
    gradi = Math.PI / 180,
    P = v => {
        const [x, y] = proietta(v);
        return [O + R * x, O - R * y];
    };
const NOTI = [
        ['|0⟩', 0, 0],
        ['|1⟩', 180, 0],
        ['|+⟩', 90, 0],
        ['|−⟩', 90, 180],
        ['|i⟩', 90, 90],
        ['|−i⟩', 90, 270]
    ],
    nome = e => `|${e.replace('-', '−')}⟩`;
const via = l =>
        'M' +
        l
            .map(v =>
                P(v)
                    .map(x => x.toFixed(1))
                    .join(' ')
            )
            .join('L'),
    arco = (n, f) => Array.from({ length: n + 1 }, (_, k) => f(k / n));

export function crea(radice, { theta = 60, phi = 45, porte = true, misure = true } = {}) {
    const L = cornice(radice, 'Sfera di Bloch: stato e misura di un qubit', 'lab-bloch');
    let v = vettore(theta * gradi, phi * gradi),
        traccia = null,
        prima = null,
        conti = {};
    const disegno = sv('svg', { viewBox: '-14 -6 328 314', class: 'lab-sfera grande', role: 'img' }),
        stato = el('div', { class: 'lab-formula' }),
        barre = el('div', { class: 'lab-barre' }),
        nota = el('p', { class: 'lab-esito' }),
        registro = el('p', { class: 'lab-legenda' });
    const corsa = (lettera, max, al) => {
        const uscita = el('output', { class: 'lab-conto' }),
            i = el('input', {
                type: 'range',
                min: 0,
                max,
                step: 1,
                'aria-label': lettera === 'θ' ? 'Angolo θ, dal polo nord' : 'Angolo φ, attorno all’asse verticale',
                oninput: () => {
                    al(Number(i.value));
                }
            });
        return {
            nodo: el('label', { class: 'lab-corsa' }, el('span', {}, lettera), i, uscita),
            metti(x) {
                i.value = Math.round(x);
                uscita.textContent = `${Math.round(x)}°`;
            }
        };
    };
    let longitudine = phi * gradi; // Ai poli φ si conserva, così il cursore resta dove lo studente lo ha messo.
    const A = () => {
        const a = angoli(v);
        if (Math.hypot(v[0], v[1]) < 1e-6) a.f = longitudine;
        else longitudine = a.f;
        return a;
    };
    const th = corsa('θ', 180, x => {
            const { f } = A();
            libera();
            v = vettore(x * gradi, f);
            longitudine = f;
            mostra('Hai spostato lo stato.');
        }),
        ph = corsa('φ', 359, x => {
            const { t } = A();
            libera();
            longitudine = x * gradi;
            v = vettore(t, longitudine);
            mostra('Hai cambiato la fase relativa.');
        });
    const quale = scelta('Stato', [['', 'a tua scelta'], ...NOTI.map(([n], i) => [String(i), n])], '', k => {
        if (k === '') return;
        const [n, t, f] = NOTI[k];
        libera();
        longitudine = f * gradi;
        v = vettore(t * gradi, longitudine);
        mostra(`Stato ${n}.`);
    });
    const libera = () => {
        traccia = null;
        prima = null;
        conti = {};
    };
    function applica(g) {
        const [n, a] = GIRI[g],
            da = v;
        prima = null;
        conti = {};
        traccia = arco(32, s => ruota(da, n, a * s));
        v = traccia.at(-1).map(x => (Math.abs(x) < 1e-12 ? 0 : x));
        mostra(
            `Porta ${g}: rotazione di ${Math.round(a / gradi)}° attorno ${g === 'H' ? 'alla bisettrice fra gli assi x e z' : `all’asse ${g === 'X' ? 'x' : g === 'Y' ? 'y' : 'z'}`}.`
        );
    }
    function misura(k) {
        const { n, esiti } = ASSI[k],
            p = probabilitaLungo(v, n),
            su = Math.random() < p,
            e = esiti[su ? 0 : 1];
        prima ??= v;
        traccia = null;
        v = n.map(x => (su ? x : x ? -x : 0));
        conti[e] = (conti[e] || 0) + 1;
        mostra(
            `Misura lungo ${k}: esito ${nome(e)}, che aveva probabilità ${numero((su ? p : 1 - p) * 100, 1)}%. Ora lo stato è ${nome(e)}.`
        );
    }
    function disegna() {
        const { t, f } = A(),
            g = [],
            linea = (a, b, classe) => {
                const [x1, y1] = P(a),
                    [x2, y2] = P(b);
                return sv('line', { x1, y1, x2, y2, class: classe });
            },
            scritta = (p, s, classe = '') => {
                const [x, y] = P(p);
                return sv('text', { x, y: y + 5, class: classe }, s);
            };
        g.push(
            sv('circle', { cx: O, cy: O, r: R, class: 'palla' }),
            sv('path', { d: via(arco(60, s => vettore(Math.PI / 2, 2 * Math.PI * s))), class: 'giro' }),
            sv('path', { d: via(arco(60, s => vettore(2 * Math.PI * s, 0))), class: 'giro' }),
            sv('path', { d: via(arco(60, s => vettore(2 * Math.PI * s, Math.PI / 2))), class: 'giro' })
        );
        for (const [n, a, b] of NOTI) {
            const q = vettore(a * gradi, b * gradi);
            g.push(
                linea([0, 0, 0], q, 'asse'),
                scritta(
                    q.map(x => x * 1.24),
                    n
                )
            );
        }
        const piede = [v[0], v[1], 0],
            piano = Math.hypot(v[0], v[1]);
        if (piano > 0.02) g.push(linea([0, 0, 0], piede, 'ombra'), linea(piede, v, 'ombra'));
        if (t > 0.12)
            g.push(
                sv('path', { d: via(arco(24, s => vettore(t * s, f).map(x => x * 0.34))), class: 'angolo' }),
                scritta(
                    vettore(t / 2, f).map(x => x * 0.5),
                    'θ',
                    'greca'
                )
            );
        if (piano > 0.02 && f > 0.12)
            g.push(
                sv('path', {
                    d: via(arco(30, s => vettore(Math.PI / 2, f * s).map(x => x * 0.3))),
                    class: 'angolo due'
                }),
                scritta(
                    vettore(Math.PI / 2, f / 2).map(x => x * 0.47),
                    'φ',
                    'greca due'
                )
            );
        if (traccia)
            g.push(
                sv('path', { d: via(traccia), class: 'scia' }),
                sv('circle', { cx: P(traccia[0])[0], cy: P(traccia[0])[1], r: 4.5, class: 'scia-inizio' })
            );
        const [x, y] = P(v);
        g.push(
            sv('line', { x1: O, y1: O, x2: x, y2: y, class: 'vettore' }),
            sv('circle', { cx: x, cy: y, r: 7, class: 'punta' })
        );
        disegno.replaceChildren(...g);
    }
    function mostra(t) {
        const a = A();
        th.metti(a.t / gradi);
        ph.metti((a.f / gradi) % 360);
        quale.querySelector('select').value = String(
            NOTI.findIndex(([, p, q]) => vettore(p * gradi, q * gradi).every((x, i) => Math.abs(x - v[i]) < 1e-6))
        ).replace('-1', '');
        disegna();
        const c = Math.cos(a.t / 2),
            s = Math.sin(a.t / 2),
            f = faseTeX(a.f),
            fase = f === '0' || (!f && a.f < 1e-9) ? '' : f ? `e^{i${f}}` : `e^{i\\,${Math.round(a.f / gradi)}^\\circ}`;
        const p0 = c < 1e-9 ? '' : c > 1 - 1e-9 ? '\\ket{0}' : numeroTeX(c, 3) + '\\,\\ket{0}',
            p1 = s < 1e-9 ? '' : s > 1 - 1e-9 ? '\\ket{1}' : numeroTeX(s, 3) + '\\,' + fase + '\\ket{1}';
        formula(stato, `\\ket{\\psi}=${p0}${p0 && p1 ? '+' : ''}${p1}`);
        barre.replaceChildren(
            ...Object.entries(ASSI).flatMap(([k, { n, esiti }]) => {
                const p = probabilitaLungo(v, n);
                return [
                    el('p', { class: 'lab-asse' }, `Misura lungo ${k}`),
                    ...[p, 1 - p].map((q, i) =>
                        el(
                            'div',
                            { class: 'barra' },
                            el('span', { class: 'nome' }, nome(esiti[i])),
                            el('span', { class: 'corsia' }, el('i', { style: `width:${(q * 100).toFixed(1)}%` })),
                            el('span', { class: 'quota' }, numero(q * 100, 1) + '%')
                        )
                    )
                ];
            })
        );
        riprepara.hidden = !prima;
        const l = Object.entries(conti);
        registro.textContent =
            l.length > 1 || (l[0]?.[1] || 0) > 1
                ? 'Esiti di fila: ' + l.map(([k, n]) => `${nome(k)} ${n}`).join(', ')
                : '';
        nota.textContent = t;
        disegno.setAttribute(
            'aria-label',
            `Stato con θ = ${Math.round(a.t / gradi)}° e φ = ${Math.round(a.f / gradi)}°; coordinate ${v.map(x => numero(x)).join('; ')}`
        );
        L.di(t);
    }
    const riprepara = pulsante('Prepara di nuovo lo stato', () => {
        v = prima;
        prima = null;
        mostra('Lo stato è quello di prima delle misure.');
    });
    L.comandi.append(quale);
    L.corpo.append(
        el('div', { class: 'lab-figura' }, disegno, th.nodo, ph.nodo),
        el(
            'div',
            { class: 'lab-lato' },
            stato,
            porte
                ? el(
                      'div',
                      { class: 'lab-tavola', role: 'group', 'aria-label': 'Porte' },
                      Object.keys(GIRI).map(g => pulsante(g, () => applica(g), { 'aria-label': 'Porta ' + g }))
                  )
                : null,
            el('p', { class: 'lab-titoletto' }, 'Probabilità'),
            barre,
            misure
                ? el(
                      'div',
                      { class: 'lab-riga', role: 'group', 'aria-label': 'Misure' },
                      Object.keys(ASSI).map(k => pulsante(`Misura lungo ${k}`, () => misura(k))),
                      riprepara
                  )
                : null,
            registro
        )
    );
    L.guida.append(nota);
    mostra('Sposta i due cursori oppure applica una porta.');
    return {
        chiudi: L.chiudi,
        stato: () => ({ v }),
        applica,
        misura,
        metti: (t, f) => {
            libera();
            longitudine = f * gradi;
            v = vettore(t * gradi, longitudine);
            mostra('Hai spostato lo stato.');
        }
    };
}
