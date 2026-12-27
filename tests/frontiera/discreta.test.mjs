// Il motore della matematica discreta: ogni risultato è confrontato con un conto fatto per un'altra strada.
import test from 'node:test';
import assert from 'node:assert/strict';
import {
    assegnazioni,
    assiomi,
    binomiale,
    cammino,
    chiusa,
    chiusura,
    cicli,
    cinese,
    classi,
    clausole,
    colora,
    componenti,
    controesempi,
    daRighe,
    diEquivalenza,
    differenze,
    dijkstra,
    diOrdine,
    euclide,
    euleriano,
    fi,
    frecce,
    generato,
    gradi,
    inFila,
    inverso,
    inversoIn,
    kruskal,
    laterali,
    leggiFormula,
    leggiGrafo,
    lettere,
    mcd,
    natura,
    numeroCromatico,
    ordine,
    parti,
    percorsi,
    potenza,
    potenze,
    proprieta,
    quantifica,
    ricorri,
    scrivi,
    soddisfa,
    struttura,
    tartaglia,
    valuta,
    visita,
    zone
} from '../../src/frontiera/discreta.js';

const F = leggiFormula,
    vicino = (a, b, nota, errore = 1e-9) => assert.ok(Math.abs(a - b) <= errore, `${nota}: ${a} e ${b}`);

test('le formule si leggono con le precedenze giuste e si riscrivono senza parentesi inutili', () => {
    for (const [scritta, attesa] of [
        ['!p & q | r -> s', '((¬p ∧ q) ∨ r) → s'],
        ['p -> q -> r', 'p → (q → r)'],
        ['p <-> q', 'p ↔ q'],
        ['~(p & q)', '¬(p ∧ q)'],
        ['p & (q & r)', 'p ∧ q ∧ r'],
        ['(p | q) & r', '(p ∨ q) ∧ r'],
        ['p ^ q | r', '(p ⊕ q) ∨ r']
    ]) {
        const f = F(scritta);
        assert.equal(differenze(f, F(attesa)).length, 0, scritta);
        assert.equal(differenze(f, F(scrivi(f))).length, 0, `${scritta} riscritta: ${scrivi(f)}`);
    }
    assert.equal(scrivi(F('p&(q&r)')), 'p ∧ q ∧ r');
    assert.equal(scrivi(F('!p->q'), true), '\\lnot p \\to q');
    for (const rotta of ['p &', '(p', 'p q', '-> p', 'p % q', '']) assert.throws(() => F(rotta), undefined, rotta);
    assert.deepEqual(
        parti(F('(p & q) -> (p | (p & q))')).map(f => scrivi(f)),
        ['p ∧ q', 'p ∨ (p ∧ q)', '(p ∧ q) → (p ∨ (p ∧ q))']
    );
});

test('tautologie, equivalenze e conseguenze note', () => {
    for (const t of ['p | !p', '((p -> q) & p) -> q', '(p -> q) | (q -> p)', '((p -> q) -> p) -> p'])
        assert.equal(natura(F(t)), true, t);
    assert.equal(natura(F('p & !p')), false);
    assert.equal(natura(F('p -> q')), null);
    for (const [a, b] of [
        ['p -> q', '!q -> !p'],
        ['!(p & q)', '!p | !q'],
        ['p & (q | r)', '(p & q) | (p & r)'],
        ['p ^ q', '(p | q) & !(p & q)']
    ])
        assert.deepEqual(differenze(F(a), F(b)), [], `${a} e ${b}`);
    assert.deepEqual(differenze(F('p -> q'), F('q -> p')), [
        { p: true, q: false },
        { p: false, q: true }
    ]);
    assert.deepEqual(controesempi([F('p -> q'), F('q')], F('p')), [{ p: false, q: true }]);
    assert.deepEqual(controesempi([F('p -> q'), F('!q')], F('!p')), []);
    assert.deepEqual(lettere(F('q & p'), F('r')), ['p', 'q', 'r']);
    assert.deepEqual(assegnazioni(['p', 'q'])[1], { p: true, q: false });
});

test('le clausole dicono lo stesso della formula, e la ricerca trova una soluzione quando c’è', () => {
    for (const t of ['(p -> q) & (q -> r) & p', '(p ^ q) & (q ^ r) & (p ^ r)', '(a | b) & (!a | c) & (!c | !b)']) {
        const f = F(t),
            c = clausole(f);
        for (const v of assegnazioni(lettere(f)))
            assert.equal(
                c.every(x => Object.entries(x).some(([n, b]) => v[n] === b)),
                valuta(f, v)
            );
        const { valori } = soddisfa(c);
        if (natura(f) === false) assert.equal(valori, null, t);
        else assert.equal(valuta(f, valori), true, t);
    }
});

test('relazioni: quantificatori, proprietà, chiusure, classi e file', () => {
    const R = daRighe(['100', '010', '001']);
    assert.deepEqual(
        Object.values(quantifica(R)).map(x => x.vera),
        [true, false, true, false]
    );
    assert.equal(quantifica(daRighe(['110', '010', '011'])).unY.colonna, 1);
    const p = proprieta(daRighe(['110', '011', '001']));
    assert.equal(p.riflessiva, true);
    assert.deepEqual(p.simmetrica[0], [0, 1]);
    assert.equal(p.antisimmetrica, true);
    assert.deepEqual(p.transitiva, [
        [0, 1],
        [1, 2],
        [0, 2]
    ]);
    const T = chiusura(daRighe(['0100', '0010', '0000', '0000']), {
        riflessiva: true,
        simmetrica: true,
        transitiva: true
    });
    assert.ok(diEquivalenza(T));
    assert.deepEqual(classi(T), [[0, 1, 2], [3]]);
    // «divide» fra 1, 2, 3, 4, 6, 12 è un ordine
    const numeri = [1, 2, 3, 4, 6, 12],
        D = numeri.map(a => numeri.map(b => Number(b % a === 0)));
    assert.ok(diOrdine(D));
    const fila = inFila(D);
    numeri.forEach((a, i) =>
        numeri.forEach((b, j) => i !== j && D[i][j] && assert.ok(fila.indexOf(i) < fila.indexOf(j)))
    );
    assert.equal(inFila(daRighe(['010', '001', '100'])), null, 'un giro di precedenze');
    assert.deepEqual(
        ['funzione', 'iniettiva', 'suriettiva'].map(k => frecce(daRighe(['100', '010']))[k]),
        [true, true, false]
    );
});

test('ricorrenze: la forma chiusa ridà i termini nei tre casi', () => {
    for (const r of [
        { p: 1, q: 1, inizio: [0, 1] },
        { p: 5, q: -6, inizio: [1, 4] },
        { p: 4, q: -4, inizio: [1, 6] },
        { p: 1, q: -1, inizio: [2, 1] },
        { p: 1.2, q: -0.8, inizio: [1, 1] }
    ]) {
        const { f } = chiusa(r);
        ricorri(r, 20).forEach((a, n) =>
            vicino(f(n), a, `p=${r.p}, q=${r.q}, n=${n}`, 1e-6 * Math.max(1, Math.abs(a)))
        );
    }
    assert.deepEqual(ricorri({ p: 2, c: 1, inizio: [0] }, 6), [0, 1, 3, 7, 15, 31], 'torri di Hanoi');
});

test('contare: binomiali, percorsi e unioni contro un elenco esplicito', () => {
    const righe = tartaglia(12);
    righe.forEach((r, n) => r.forEach((c, k) => assert.equal(c, binomiale(n, k))));
    assert.equal(binomiale(90, 5), 43949268, 'cinquine del lotto');
    assert.equal(percorsi(7, 3).length, 35);
    assert.equal(new Set(percorsi(6, 2).map(String)).size, 15);
    assert.deepEqual(tartaglia(4, 2)[4], [1, 0, 0, 0, 1]);
    const conta = f => Array.from({ length: 100 }, (_, k) => k + 1).filter(f).length,
        z = zone({
            A: conta(n => n % 2 === 0),
            B: conta(n => n % 3 === 0),
            C: conta(n => n % 5 === 0),
            AB: conta(n => n % 6 === 0),
            AC: conta(n => n % 10 === 0),
            BC: conta(n => n % 15 === 0),
            ABC: conta(n => n % 30 === 0)
        });
    assert.equal(
        z.unione,
        conta(n => n % 2 === 0 || n % 3 === 0 || n % 5 === 0)
    );
    assert.equal(
        z.soloA,
        conta(n => n % 2 === 0 && n % 3 && n % 5)
    );
    assert.equal(z.possibile, true);
});

test('aritmetica modulare: Bézout, inversi, potenze, cicli e resti insieme', () => {
    for (const [a, b] of [
        [252, 198],
        [17, 3120],
        [1071, 462]
    ]) {
        const e = euclide(a, b);
        assert.equal(e.d, mcd(a, b));
        assert.equal(e.x * a + e.y * b, e.d);
        for (const r of e.passi) assert.equal(r.a, r.q * r.b + r.r);
    }
    assert.equal(inverso(17, 3120), 2753);
    assert.equal(inverso(6, 9), null);
    for (const [a, e, n] of [
        [3, 200, 13],
        [7, 13, 11],
        [2, 0, 5],
        [65, 17, 3233]
    ]) {
        let r = 1 % n;
        for (let k = 0; k < e; k++) r = (r * a) % n;
        assert.equal(potenza(a, e, n).valore, r);
    }
    assert.equal(potenza(65, 17, 3233).valore, 2790);
    assert.equal(fi(12), 4);
    assert.equal(ordine(3, 7), 6);
    assert.equal(ordine(2, 7), 3);
    assert.equal(ordine(2, 6), null);
    assert.deepEqual(
        cicli(10, x => (3 * x) % 10).map(c => c.length),
        [1, 4, 4, 1]
    );
    const { x, N } = cinese([
        [2, 3],
        [3, 5],
        [2, 7]
    ]);
    assert.deepEqual([x, N], [23, 105]);
});

test('gruppi e campi finiti: assiomi, ordini, sottogruppi e classi laterali', () => {
    for (const [nome, n, commutativa] of [
        ['Z6+', 6, true],
        ['Z7*', 6, true],
        ['Z12*', 4, true],
        ['D3', 6, false],
        ['D4', 8, false],
        ['F4+', 4, true],
        ['F8*', 7, true],
        ['F9*', 8, true],
        ['F16*', 15, true]
    ]) {
        const G = struttura(nome),
            a = assiomi(G);
        assert.equal(G.n, n, nome);
        assert.ok(a.associativa && a.neutro !== null && a.inversi, `${nome} è un gruppo`);
        assert.equal(a.commutativa, commutativa, nome);
        for (let x = 0; x < G.n; x++) {
            const H = generato(G, [x]);
            assert.equal(H.length, potenze(G, x).length, 'le potenze sono il sottogruppo generato');
            assert.equal(G.n % H.length, 0, 'Lagrange');
            const L = laterali(G, H);
            assert.equal(L.length * H.length, G.n);
            assert.equal(new Set(L.flat()).size, G.n);
            assert.equal(G.op(x, inversoIn(G, x)), a.neutro);
        }
    }
    assert.equal(assiomi(struttura('Z6.')).inversi, false);
    // distributiva nei campi, provata su tutte le terne
    for (const q of [4, 8, 9]) {
        const P = struttura(`F${q}+`),
            M = struttura(`F${q}.`);
        for (let a = 0; a < q; a++)
            for (let b = 0; b < q; b++)
                for (let c = 0; c < q; c++) assert.equal(M.op(a, P.op(b, c)), P.op(M.op(a, b), M.op(a, c)), `F${q}`);
        assert.ok([...Array(q - 1).keys()].some(g => potenze(struttura(`F${q}*`), g).length === q - 1));
    }
    assert.deepEqual(struttura('F8+').nomi, ['0', '1', 'x', 'x + 1', 'x²', 'x² + 1', 'x² + x', 'x² + x + 1']);
});

const CITTA = {
    nodi: { A: [0, 0], B: [1, 0], C: [2, 0], D: [0, 1], E: [1, 1], F: [2, 1] },
    archi: [
        ['A', 'B', 4],
        ['A', 'D', 2],
        ['D', 'B', 1],
        ['B', 'C', 5],
        ['D', 'E', 7],
        ['B', 'E', 3],
        ['E', 'F', 2],
        ['C', 'F', 1]
    ]
};
test('grafi: visite, cammini minimi, albero, colori e percorsi di Eulero', () => {
    const G = leggiGrafo(CITTA);
    const nomi = l => l.map(v => G.nomi[v]).join('');
    assert.equal(nomi(visita(G, 0, 'ampiezza').at(-1).ordine), 'ABDCEF');
    assert.equal(nomi(visita(G, 0, 'profondita').at(-1).ordine), 'ABCFED');
    const fine = dijkstra(G, 0).at(-1);
    // distanze ricalcolate rilassando tutti gli archi molte volte
    const d = G.nomi.map((_, k) => (k ? Infinity : 0));
    for (let giro = 0; giro < 6; giro++)
        for (const { a, b, peso } of G.archi) {
            d[b] = Math.min(d[b], d[a] + peso);
            d[a] = Math.min(d[a], d[b] + peso);
        }
    assert.deepEqual(fine.distanza, d);
    const via = cammino(G, fine.padre, 5);
    assert.equal(
        via.reduce((s, k) => s + G.archi[k].peso, 0),
        d[5]
    );
    // l'albero minimo contro tutti gli insiemi di cinque archi
    let minimo = Infinity;
    for (let m = 0; m < 2 ** G.archi.length; m++) {
        const scelti = CITTA.archi.filter((_, k) => (m >> k) & 1);
        if (scelti.length !== 5) continue;
        if (componenti(leggiGrafo({ nodi: CITTA.nodi, archi: scelti })).length > 1) continue;
        minimo = Math.min(
            minimo,
            scelti.reduce((s, a) => s + a[2], 0)
        );
    }
    assert.equal(kruskal(G).at(-1).costo, minimo);
    const colori = colora(G).at(-1).colori;
    for (const { a, b } of G.archi) assert.notEqual(colori[a], colori[b]);
    assert.equal(numeroCromatico(G).quanti, 3);
    assert.equal(
        gradi(G).reduce((s, g) => s + g, 0),
        2 * G.archi.length
    );
    const ponti = leggiGrafo({
        nodi: { A: [0, 0], B: [0, 1], C: [0, 2], D: [1, 1] },
        archi: [
            ['A', 'B'],
            ['A', 'B'],
            ['B', 'C'],
            ['B', 'C'],
            ['A', 'D'],
            ['B', 'D'],
            ['C', 'D']
        ]
    });
    assert.deepEqual([euleriano(ponti).via, euleriano(ponti).dispari.length], [null, 4], 'Königsberg');
    const giro = euleriano(G);
    if (giro.via) assert.equal(giro.via.length, G.archi.length + 1);
    const casa = leggiGrafo({
        nodi: { A: [0, 2], B: [2, 2], C: [2, 0], D: [0, 0], E: [1, 3] },
        archi: ['AB', 'BC', 'CD', 'DA', 'AC', 'BD', 'AE', 'BE'].map(x => [...x])
    });
    assert.equal(euleriano(casa).via.length, 9);
});
