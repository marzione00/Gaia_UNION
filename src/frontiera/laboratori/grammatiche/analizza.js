/** Un analizzatore con la pila: in cima c'è il simbolo atteso, davanti il prossimo pezzo della parola, e una tabella dice
 * quale regola usare. */
import { analizza, FINE, leggiGrammatica, pezziDi, scriviRegola, tabellaPredittiva } from '../../teorica.js';
import { el, sv } from '../comune.js';
import { LARGO } from '../piano.js';
import { campoParola, disegnaAlbero } from './disegno.js';

export const titolo = 'Analisi LL(1): pila e tabella';
export const predefiniti = {
    regole: ['E -> T R', 'R -> + T R | ε', 'T -> F S', 'S -> * F S | ε', 'F -> ( E ) | n'],
    parola: 'n+n*n',
    passo: 0
};
/** La larghezza lasciata alla pila, a sinistra dell'albero. */
const PILA = 64;

function tabella(G, celle) {
    const colonne = [...G.terminali, FINE],
        testa = el('tr', {}, [el('th', {}, ''), ...colonne.map(t => el('th', { scope: 'col' }, t))]),
        righe = G.variabili.map(v =>
            el(
                'tr',
                {},
                el('th', { scope: 'row' }, v),
                colonne.map(t =>
                    el(
                        'td',
                        { 'data-cella': `${v} ${t}` },
                        (celle[v][t] ?? []).map(r => el('div', {}, scriviRegola(r).replace(/^\S+ → /, '')))
                    )
                )
            )
        );
    return el('table', { class: 'lab-righe stretta tabella-ll' }, el('thead', {}, testa), el('tbody', {}, righe));
}
const RACCONTA = {
    parte: p => `La pila contiene ${p.pila.at(-1)}, il simbolo di partenza, e sotto il segno di fine.`,
    legge: p => `In cima c’era ${p.simbolo}, e in arrivo lo stesso ${p.simbolo}: si leggono insieme.`,
    sviluppa: p => `In cima c’era ${p.regola.da}, in arrivo ${p.simbolo}: la tabella dice ${scriviRegola(p.regola)}.`,
    accetta: () => 'Pila e parola finiscono insieme: la parola è accettata.',
    errore: p => `In cima c’è ${p.cima}, in arrivo ${p.simbolo}: serviva ${p.attesi.join(' oppure ')}.`
};

/** L'albero in costruzione: i simboli ancora da sviluppare restano cerchi. */
const aperto = (n, G) =>
    n.figli ? { ...n, figli: n.figli.map(f => aperto(f, G)) } : { ...n, aperto: G.variabili.includes(n.s) };

export function apri(q) {
    const { conf } = q;
    let G, corsa, parola;
    const P = q.passi({ ritmo: 900, nome: 'Mosse dell’analizzatore' }),
        casella = campoParola('Parola', conf.parola, v => {
            parola = v;
            esegui(0);
            q.mostra();
        }),
        sotto = q.aggiungi(el('div', { class: 'lab-scorre' }));
    q.comandi.append(casella.nodo);
    function esegui(da) {
        corsa = analizza(G, pezziDi(G, parola));
        P.nuovi(corsa.passi.length, da);
    }
    function parti() {
        G = leggiGrammatica(conf.regole);
        ({ parola } = conf);
        casella.campo.value = parola;
        sotto.replaceChildren(tabella(G, tabellaPredittiva(G).celle));
        esegui(conf.passo);
    }
    parti();
    return {
        disegna() {
            const p = corsa.passi[P.i],
                prossimo = corsa.passi[P.i + 1],
                A = disegnaAlbero(aperto(p.albero, G), {
                    classe: n => (n.figli || n.letta ? '' : 'attesa'),
                    x0: PILA + 14,
                    largo: LARGO - PILA - 26,
                    y0: 72,
                    passo: 40
                }),
                h = 27,
                alto = Math.max(A.alto, 72 + p.pila.length * h + 12, 200),
                cella = Math.min(30, (LARGO - PILA - 24) / p.resto.length);
            for (const td of sotto.querySelectorAll('[data-cella]'))
                td.classList.toggle(
                    'qui',
                    ['sviluppa', 'errore'].includes(prossimo?.mossa) &&
                        td.dataset.cella === `${p.pila.at(-1)} ${p.resto[0]}`
                );
            q.conti([]);
            return {
                figura: [
                    sv('text', { x: PILA + 14, y: 14, class: 'didascalia' }, 'da leggere'),
                    p.resto.map((t, k) =>
                        sv(
                            'g',
                            { class: `cella-fila ${k ? '' : 'nuovo'}` },
                            sv('rect', { x: PILA + 14 + k * cella, y: 20, width: cella - 2, height: 28, rx: 4 }),
                            sv('text', { x: PILA + 13 + (k + 0.5) * cella, y: 39 }, t)
                        )
                    ),
                    sv('text', { x: 8, y: 62, class: 'didascalia' }, 'pila'),
                    p.pila
                        .toReversed()
                        .map((s, k) =>
                            sv(
                                'g',
                                { class: `cella-fila ${k ? '' : 'nuovo'}` },
                                sv('rect', { x: 8, y: 68 + k * h, width: PILA - 16, height: h - 3, rx: 4 }),
                                sv('text', { x: PILA / 2, y: 68 + k * h + 17 }, s)
                            )
                        ),
                    A.figura
                ],
                alto,
                bene: p.mossa === 'accetta',
                frase: RACCONTA[p.mossa](p)
            };
        },
        riparti: parti,
        stato: () => ({ parola, accetta: corsa.accetta, passi: corsa.passi.length, passo: P.i })
    };
}
