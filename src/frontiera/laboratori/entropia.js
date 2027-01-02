/** Laboratorio «Entropia» (3.6.0): i pesi dei simboli si spostano, l'entropia dice quante domande servono in media e il
 * codice di Huffman le trova. Con una seconda legge si vede il costo di una previsione sbagliata. */
import { numero } from '../calcolo.js';
import { divergenza, entropia, huffman, incrociata, lunghezza, normalizza } from '../probabilita.js';
import { cornice, el, pulsante, sv } from './comune.js';

const LETTERE = 'ABCDEFGH',
    tre = x => numero(x, 3);
export function crea(radice, { p = [4, 2, 1, 1], q = null } = {}) {
    const L = cornice(
            radice,
            q ? 'Entropia incrociata: costo di una previsione errata' : 'Entropia: lunghezza media di un codice',
            'lab-entropia'
        ),
        partenza = { p: p.slice(), q: q?.slice() };
    let A = p.slice(),
        B = q?.slice() || null;
    const esito = el('p', { class: 'lab-esito' }),
        conti = el('dl', { class: 'lab-somme' }),
        quadro = el('div', { class: 'lab-dosi' }),
        albero = sv('svg', { class: 'lab-codice-albero', role: 'img' }),
        tavola = el('div', { class: 'lab-tabella' });
    const righe = A.map((_, i) => {
        const fai = (V, nome, c) => {
                const o = el('output', { class: 'lab-conto' }),
                    k = el('input', {
                        type: 'range',
                        min: 0,
                        max: 100,
                        step: 1,
                        class: c,
                        'aria-label': `${nome} ${LETTERE[i]}`,
                        oninput: () => {
                            const T = V();
                            T[i] = (Number(k.value) / 100) * Math.max(...inizio(V));
                            if (T.every(x => x < 1e-9)) T[i] = 0.01;
                            mostra(k);
                        }
                    });
                return { o, k, V, nodo: el('span', { class: 'lab-dose' }, k, o) };
            },
            uno = fai(() => A, 'Peso di', 'primo'),
            due = B ? fai(() => B, 'Peso previsto di', 'secondo') : null;
        return {
            uno,
            due,
            nodo: el('div', { class: 'lab-simbolo' }, el('b', {}, LETTERE[i]), el('div', {}, uno.nodo, due?.nodo))
        };
    });
    const inizio = V => (V() === A ? partenza.p : partenza.q);
    function mostra(mosso) {
        const a = normalizza(A),
            b = B && normalizza(B),
            H = entropia(a),
            voci = [];
        righe.forEach(({ uno, due }, i) => {
            for (const [r, T, P] of [
                [uno, A, a],
                [due, B, b]
            ])
                if (r) {
                    if (r.k !== mosso) r.k.value = Math.round((T[i] / Math.max(...inizio(r.V))) * 100);
                    r.o.textContent = tre(P[i]);
                }
        });
        if (B) {
            const X = incrociata(a, b),
                D = divergenza(a, b);
            voci.push(
                ['entropia di p', `${tre(H)} bit`],
                ['entropia incrociata', X === Infinity ? 'infinita' : `${tre(X)} bit`],
                ['divergenza', D === Infinity ? 'infinita' : `${tre(D)} bit`]
            );
            esito.textContent =
                X === Infinity
                    ? 'La previsione dà probabilità zero a un simbolo che invece arriva: il costo è infinito.'
                    : D < 1e-9
                      ? 'La previsione coincide con la legge vera: si spende soltanto l’entropia.'
                      : `Ogni simbolo costa in media ${tre(X)} bit: ${tre(H)} inevitabili e ${tre(D)} dovuti alla previsione sbagliata.`;
        } else {
            const vivi = a.map((x, i) => [x, i]).filter(x => x[0] > 0),
                parole = huffman(vivi.map(x => x[0])),
                m = lunghezza(
                    vivi.map(x => x[0]),
                    parole
                ),
                C = Object.fromEntries(vivi.map(([, i], k) => [i, parole[k]]));
            voci.push(
                ['entropia', `${tre(H)} bit`],
                ['massimo possibile', `${tre(Math.log2(A.length))} bit`],
                ['lunghezza media del codice', `${tre(m)} bit`]
            );
            esito.textContent =
                vivi.length === 1
                    ? 'Un solo simbolo possibile: la sorpresa è zero.'
                    : m - H < 1e-9
                      ? 'Il codice raggiunge l’entropia: ogni probabilità è una potenza di un mezzo.'
                      : `Il codice usa in media ${tre(m)} cifre per simbolo, ${tre(m - H)} più dell’entropia.`;
            disegna(C, a);
            tavola.replaceChildren(
                el(
                    'table',
                    {},
                    el(
                        'thead',
                        {},
                        el(
                            'tr',
                            {},
                            ['Simbolo', 'Probabilità', 'Sorpresa in bit', 'Parola'].map(t =>
                                el('th', { scope: 'col' }, t)
                            )
                        )
                    ),
                    el(
                        'tbody',
                        {},
                        a.map((x, i) =>
                            el(
                                'tr',
                                {},
                                el('th', { scope: 'row' }, LETTERE[i]),
                                el('td', {}, tre(x)),
                                el('td', {}, x ? tre(-Math.log2(x)) : '–'),
                                el('td', { class: 'parola' }, C[i] ?? '–')
                            )
                        )
                    )
                )
            );
        }
        conti.replaceChildren(...voci.flatMap(([k, v]) => [el('dt', {}, k), el('dd', {}, v)]));
        L.di(esito.textContent);
    }
    /** L'albero del codice: a sinistra lo zero, a destra l'uno. */
    function disegna(C) {
        const foglie = Object.entries(C).sort((x, y) => (x[1] < y[1] ? -1 : 1)),
            prof = Math.max(1, ...foglie.map(f => f[1].length)),
            w = Math.max(240, foglie.length * 58),
            P = {},
            g = [],
            y = d => 22 + d * 46;
        foglie.forEach(([i, c], k) => {
            P[c] = { x: 29 + k * 58, i: +i };
        });
        const nodo = c => {
            if (P[c]) return P[c];
            const s = nodo(c + '0'),
                d = nodo(c + '1');
            return (P[c] = { x: (s.x + d.x) / 2 });
        };
        if (foglie.length > 1) nodo('');
        for (const [c, n] of Object.entries(P)) {
            if (c && P[c.slice(0, -1)]) {
                const u = P[c.slice(0, -1)],
                    d = c.length;
                g.push(
                    sv('line', { x1: u.x, y1: y(d - 1), x2: n.x, y2: y(d), class: 'ramo' }),
                    sv(
                        'text',
                        {
                            x: (u.x + n.x) / 2 + (c.at(-1) === '0' ? -9 : 9),
                            y: (y(d - 1) + y(d)) / 2 + 2,
                            class: 'cifra'
                        },
                        c.at(-1)
                    )
                );
            }
        }
        for (const [c, n] of Object.entries(P))
            g.push(
                sv(
                    'g',
                    { class: n.i === undefined ? 'bivio' : 'foglia' },
                    sv('circle', { cx: n.x, cy: y(c.length), r: n.i === undefined ? 5 : 15 }),
                    n.i === undefined ? null : sv('text', { x: n.x, y: y(c.length) + 5 }, LETTERE[n.i])
                )
            );
        albero.setAttribute('viewBox', `0 0 ${w} ${y(prof) + 24}`);
        albero.style.maxWidth = w * 1.15 + 'px';
        albero.setAttribute(
            'aria-label',
            'L’albero del codice: ' + foglie.map(([i, c]) => `${LETTERE[i]} ${c}`).join(', ')
        );
        albero.replaceChildren(...g);
    }
    quadro.append(...righe.map(r => r.nodo));
    const uguali = pulsante('Rendi uguali i pesi', () => {
            A.fill(Math.max(...partenza.p));
            mostra();
        }),
        copia = pulsante('Prevedi la legge vera', () => {
            B = A.map(x => (x / Math.max(...A)) * Math.max(...partenza.q));
            mostra();
        }),
        daccapo = pulsante('Ricomincia', () => {
            A = partenza.p.slice();
            B = partenza.q?.slice() || null;
            mostra();
        });
    L.corpo.append(
        el(
            'div',
            { class: 'lab-figura' },
            quadro,
            B ? el('p', { class: 'lab-legenda' }, 'In alto la legge vera p, in basso la previsione q.') : null,
            el('div', { class: 'lab-riga' }, B ? copia : uguali, daccapo)
        ),
        el('div', { class: 'lab-lato' }, esito, conti, ...(B ? [] : [albero, tavola]))
    );
    mostra();
    return { chiudi: L.chiudi, stato: () => ({ p: normalizza(A), q: B && normalizza(B) }) };
}
