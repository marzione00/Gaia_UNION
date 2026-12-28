import test from 'node:test';
import assert from 'node:assert/strict';
import {
    frazione,
    fr,
    daNumero,
    esatto,
    c,
    cx,
    faseTeX,
    complessoTeX,
    mat,
    caratteristico,
    radici,
    autovalori2,
    elimina,
    operazioneTeX,
    numero
} from '../../src/frontiera/calcolo.js';
import {
    automa,
    deterministico,
    leggi,
    accetta,
    determinizza,
    minimizza,
    macchina,
    esegui,
    scritto
} from '../../src/frontiera/automi.js';
import {
    circuito,
    daTesto,
    finale,
    stati,
    base,
    applica,
    probabilita,
    bloch,
    misura,
    ketTeX,
    qiskit,
    PORTE,
    CON_ANGOLO,
    colonne
} from '../../src/frontiera/circuiti.js';
import { ALGORITMI, traccia, disponi } from '../../src/frontiera/tracce.js';
const vicino = (a, b, m = '', e = 1e-9) => assert.ok(Math.abs(a - b) < e, `${m} ${a} ≠ ${b}`);
/** Numeri pseudocasuali ripetibili. */
const caso =
    (a = 7) =>
    () => {
        a = (a * 1103515245 + 12345) % 2147483648;
        return a / 2147483648;
    };

test('frazioni esatte e forme riconosciute', () => {
    assert.deepEqual(fr.piu(frazione(1, 3), frazione(1, 6)), { p: 1, q: 2 });
    assert.deepEqual(frazione(4, -6), { p: -2, q: 3 });
    assert.deepEqual(daNumero(-1.25), { p: -5, q: 4 });
    assert.throws(() => daNumero(Math.PI));
    for (const [x, t] of [
        [0.5, '\\frac{1}{2}'],
        [-Math.SQRT1_2, '-\\frac{1}{\\sqrt{2}}'],
        [Math.sqrt(3) / 2, '\\frac{\\sqrt{3}}{2}'],
        [Math.sqrt(8), '2\\sqrt{2}'],
        [0, '0'],
        [3, '3'],
        [Math.PI, null]
    ])
        assert.equal(esatto(x), t);
    assert.equal(faseTeX(Math.PI / 4), '\\pi/4');
    assert.equal(faseTeX((-3 * Math.PI) / 4), '-3\\pi/4');
    assert.equal(faseTeX(1), null);
    assert.equal(complessoTeX(c(0, -1)), '-i');
    assert.equal(complessoTeX(c(0.5, -0.5)), '\\frac{1}{2}-\\frac{i}{2}');
    assert.equal(complessoTeX(c(0.3, 0.21)), '0{,}3+0{,}21\\,i');
    assert.equal(numero(-1.5), '−1,5');
});
test('autovalori: somma, prodotto, direzioni e casi particolari', () => {
    const r = caso(3);
    for (let k = 0; k < 300; k++) {
        const n = 2 + (k % 3),
            A = Array.from({ length: n }, () => Array.from({ length: n }, () => Math.round(r() * 10 - 5))),
            l = radici(caratteristico(A));
        const s = l.reduce(cx.piu, c(0)),
            p = l.reduce(cx.per, c(1));
        vicino(s.re, mat.traccia(A), 'traccia', 1e-4);
        vicino(s.im, 0, '', 1e-4);
        vicino(p.re, mat.det(A), 'determinante', 1e-2);
        if (n === 2)
            for (const d of autovalori2(A).direzioni) {
                const w = mat.vettore(A, d.v);
                vicino(w[0], d.valore * d.v[0], 'Av', 1e-6);
                vicino(w[1], d.valore * d.v[1], 'Av', 1e-6);
                vicino(Math.hypot(...d.v), 1);
            }
    }
    assert.equal(
        autovalori2([
            [2, 0],
            [0, 2]
        ]).tutte,
        true
    );
    assert.equal(
        autovalori2([
            [0, -1],
            [1, 0]
        ]).direzioni.length,
        0
    );
    assert.equal(
        autovalori2([
            [1, 1],
            [0, 1]
        ]).direzioni.length,
        1
    );
});
test('eliminazione di Gauss: ogni passo è l’operazione dichiarata, e la forma ridotta risolve il sistema', () => {
    const r = caso(11);
    for (let k = 0; k < 200; k++) {
        const n = 2 + (k % 3),
            x = Array.from({ length: n }, () => Math.round(r() * 8 - 4)),
            A = Array.from({ length: n }, () => Array.from({ length: n }, () => Math.round(r() * 8 - 4))),
            B = A.map(q => [...q, q.reduce((s, y, i) => s + y * x[i], 0)]);
        const e = elimina(B, { colonne: n });
        const M = B.map(q => q.map(daNumero));
        for (const p of e.passi) {
            if (p.op === 'scambia') [M[p.i], M[p.j]] = [M[p.j], M[p.i]];
            else if (p.op === 'scala') M[p.i] = M[p.i].map(y => fr.per(y, p.k));
            else M[p.i] = M[p.i].map((y, j) => fr.piu(y, fr.per(p.k, M[p.j][j])));
            assert.deepEqual(M, p.M);
            assert.ok(operazioneTeX(p).includes('arrow'));
        }
        assert.equal(e.rango === n, Math.abs(mat.det(A)) > 1e-9);
        if (e.rango === n)
            assert.deepEqual(
                e.M.map(q => fr.valore(q[n])),
                x.map(y => y || 0)
            );
    }
});
const PARI = automa({
    stati: ['p', 'd'],
    alfabeto: ['0', '1'],
    iniziale: 'p',
    finali: ['p'],
    delta: { p: { 0: 'p', 1: 'd' }, d: { 0: 'd', 1: 'p' } }
});
const FINE01 = automa({
    stati: ['a', 'b', 'c'],
    alfabeto: ['0', '1'],
    iniziale: 'a',
    finali: ['c'],
    delta: { a: { 0: ['a', 'b'], 1: 'a' }, b: { 1: 'c' } }
});
const parole = (alfabeto, n) => {
    let l = [''],
        out = [''];
    for (let k = 0; k < n; k++) {
        l = l.flatMap(p => alfabeto.map(a => p + a));
        out = out.concat(l);
    }
    return out;
};
test('automi: la lettura dà il linguaggio previsto e le trasformazioni lo conservano', () => {
    for (const p of parole(['0', '1'], 8)) {
        assert.equal(accetta(PARI, p), [...p].filter(x => x === '1').length % 2 === 0, p);
        assert.equal(accetta(FINE01, p), p.endsWith('01'), p);
    }
    const D = determinizza(FINE01),
        M = minimizza(D);
    assert.ok(deterministico(D) && !deterministico(FINE01));
    assert.equal(M.stati.length, 3);
    for (const p of parole(['0', '1'], 8)) {
        assert.equal(accetta(D, p), accetta(FINE01, p));
        assert.equal(accetta(M, p), accetta(FINE01, p));
    }
    // Automi a caso, con mosse vuote.
    const r = caso(5);
    for (let k = 0; k < 40; k++) {
        const stati = ['a', 'b', 'c', 'd'],
            delta = {};
        for (const q of stati) {
            delta[q] = {};
            for (const x of ['0', '1', 'ε']) {
                const v = stati.filter(() => r() < 0.28);
                if (v.length) delta[q][x] = v;
            }
        }
        const A = automa({ stati, alfabeto: ['0', '1'], iniziale: 'a', finali: stati.filter(() => r() < 0.4), delta }),
            X = determinizza(A),
            Y = minimizza(X);
        assert.ok(Y.stati.length <= X.stati.length);
        for (const p of parole(['0', '1'], 6)) {
            assert.equal(accetta(X, p), accetta(A, p));
            assert.equal(accetta(Y, p), accetta(A, p));
        }
    }
    assert.equal(leggi(PARI, '012').estraneo, '2');
    assert.throws(() => automa({ stati: ['a'], alfabeto: ['0'], iniziale: 'b', finali: [], delta: {} }));
});
test('macchina di Turing: incremento binario e limite dei passi', () => {
    const M = macchina({
        iniziale: 'd',
        accetta: 'si',
        delta: {
            'd,0': ['d', '0', 1],
            'd,1': ['d', '1', 1],
            'd,_': ['r', '_', -1],
            'r,1': ['r', '0', -1],
            'r,0': ['si', '1', 0],
            'r,_': ['si', '1', 0]
        }
    });
    for (let n = 0; n < 70; n++) {
        const e = esegui(M, n.toString(2));
        assert.equal(e.esito, 'accetta');
        assert.equal(scritto(e.passi.at(-1)), (n + 1).toString(2));
    }
    assert.equal(
        esegui(macchina({ iniziale: 'a', accetta: 'z', delta: { 'a,_': ['a', '_', 1] } }), '', 50).esito,
        'continua'
    );
    assert.throws(() => macchina({ iniziale: 'a', accetta: 'z', delta: { 'a,0': ['a', '01', 1] } }));
});
test('circuiti: porte unitarie, stati noti, ordine dei qubit, misure', () => {
    for (const [k, f] of Object.entries(PORTE)) {
        const U = f(0.7),
            n = i => U.map(r => r[i]);
        for (const [i, j, v] of [
            [0, 0, 1],
            [1, 1, 1],
            [0, 1, 0]
        ]) {
            const s = n(i).reduce((a, x, h) => cx.piu(a, cx.per(cx.coniugato(x), n(j)[h])), c(0));
            vicino(s.re, v, k);
            vicino(s.im, 0, k);
        }
    }
    assert.equal(ketTeX(finale(daTesto(2, 'H 1; CNOT 1 0'))), '\\frac{1}{\\sqrt{2}}\\left(\\ket{00}+\\ket{11}\\right)');
    assert.equal(ketTeX(finale(daTesto(3, 'X 2'))), '\\ket{100}');
    assert.equal(ketTeX(finale(daTesto(1, 'H 0; Z 0'))), '\\frac{1}{\\sqrt{2}}\\left(\\ket{0}-\\ket{1}\\right)');
    // Bernstein-Vazirani: la stringa nascosta esce con certezza.
    for (const s of ['101', '011', '111', '000']) {
        const n = 3,
            C = daTesto(
                4,
                [
                    'X 0',
                    'H 0',
                    'H 1',
                    'H 2',
                    'H 3',
                    ...[...s].flatMap((b, i) => (b === '1' ? [`CNOT ${3 - i} 0`] : [])),
                    'H 0',
                    'H 1',
                    'H 2',
                    'H 3'
                ].join(';')
            ),
            p = probabilita(finale(C));
        vicino(p[parseInt(s + '1', 2)], 1, s);
        void n;
    }
    // Grover su due qubit trova |11⟩ in un giro.
    vicino(probabilita(finale(daTesto(2, 'H 0; H 1; CZ 0 1; H 0; H 1; X 0; X 1; CZ 0 1; X 0; X 1; H 0; H 1')))[3], 1);
    // Trasformata di Fourier su tre qubit: ampiezze e^{2πi jk/8}/√8.
    const F = 'H 2; CP(pi/2) 1 2; CP(pi/4) 0 2; H 1; CP(pi/2) 0 1; H 0; SWAP 2 0';
    for (let j = 0; j < 8; j++) {
        const s = finale(daTesto(3, F), j);
        for (let k = 0; k < 8; k++) {
            vicino(s.re[k], Math.cos((2 * Math.PI * j * k) / 8) / Math.sqrt(8));
            vicino(s.im[k], Math.sin((2 * Math.PI * j * k) / 8) / Math.sqrt(8));
        }
    }
    // Circuiti a caso: la norma resta 1, e l'inverso riporta allo stato di partenza.
    const r = caso(9),
        nomi = Object.keys(PORTE);
    for (let k = 0; k < 60; k++) {
        const n = 1 + (k % 8),
            porte = Array.from({ length: 12 }, () => {
                const q = [...Array(n).keys()].sort(() => r() - 0.5),
                    p = nomi[Math.floor(r() * nomi.length)],
                    con = n > 1 && r() < 0.4 ? [q[1]] : [];
                return { p, su: [q[0]], con, ...(CON_ANGOLO.includes(p) ? { a: r() * 6 - 3 } : {}) };
            }),
            C = circuito(n, porte),
            s = finale(C);
        vicino(
            probabilita(s).reduce((a, b) => a + b, 0),
            1
        );
        for (let q = 0; q < n; q++) assert.ok(Math.hypot(...bloch(s, q)) < 1 + 1e-9);
        let z = s;
        for (const g of [...C.porte].reverse())
            z = applica(z, {
                ...g,
                ...(g.a !== undefined ? { a: -g.a } : {}),
                p: { S: 'Sdg', Sdg: 'S', T: 'Tdg', Tdg: 'T', SX: 'SXdg', SXdg: 'SX' }[g.p] || g.p
            });
        vicino(z.re[0], 1, 'inverso', 1e-8);
    }
    assert.deepEqual(
        bloch(finale(daTesto(1, 'H 0; S 0')), 0).map(x => Math.round(x * 1e6) / 1e6 || 0),
        [0, 1, 0]
    );
    vicino(Math.hypot(...bloch(finale(daTesto(2, 'H 0; CNOT 0 1')), 0)), 0);
    const m = misura(finale(daTesto(2, 'H 0; CNOT 0 1')), 4000, 3);
    assert.equal(m[1] + m[2], 0);
    assert.ok(Math.abs(m[0] - 2000) < 160);
    assert.deepEqual(m, misura(finale(daTesto(2, 'H 0; CNOT 0 1')), 4000, 3));
    assert.equal(misura(base(2, 3), 50)[3], 50);
    assert.equal(stati(daTesto(2, 'H 0; H 1')).length, 3);
    assert.deepEqual(colonne(daTesto(3, 'H 0; H 1; CNOT 0 2; X 1')), [[0, 1], [2], [3]]);
    assert.match(qiskit(daTesto(2, 'RZ(3pi/4) 1; CCZ 0 1'.replace('; CCZ 0 1', ''))), /qc\.rz\(3\*pi\/4, 1\)/);
    assert.throws(() => circuito(9));
    assert.throws(() => daTesto(2, 'CNOT 0 0'));
    assert.throws(() => daTesto(1, 'RX 0'));
});
test('tracce: risultati giusti, pila coerente, righe del codice esistenti nelle due lingue di programmazione', () => {
    const attesi = {
        fattoriale: ({ n }) => [1, 1, 2, 6, 24, 120, 720, 5040, 40320][n],
        fibonacci: ({ n }) => [0, 1, 1, 2, 3, 5, 8, 13][n],
        potenza: ({ b, e }) => b ** e,
        mcd: ({ a, b }) => {
            while (b) [a, b] = [b, a % b];
            return a;
        },
        hanoi: ({ n }) => 2 ** n - 1,
        ricerca: ({ x }) => ALGORITMI.ricerca.dati.indexOf(x)
    };
    for (const [id, A] of Object.entries(ALGORITMI))
        for (let k = 0; k < 12; k++) {
            const v = Object.fromEntries(
                    A.parametri.map((p, i) => [
                        p.k,
                        k === 0 ? p.min : k === 1 ? p.max : p.min + ((k * 7 + i * 5) % (p.max - p.min + 1))
                    ])
                ),
                t = traccia(id, v);
            if (attesi[id]) assert.equal(t.risultato, attesi[id](v), id + JSON.stringify(v));
            else
                assert.deepEqual(
                    t.risultato,
                    A.dati.slice(0, v.n).sort((a, b) => a - b)
                );
            for (const m of t.mosse) {
                for (const l of ['python', 'cpp']) assert.ok(A.codice[l][m.riga], `${id} ${l} ${m.riga}`);
                m.pila.forEach((n, i) => assert.equal(t.nodi[n].padre, i ? m.pila[i - 1] : null));
                assert.ok(m.testo.length > 5);
            }
            assert.ok(t.nodi.every(n => n.valore !== null && n.chiuso > n.nato));
            assert.equal(t.profondita, Math.max(...t.mosse.map(m => m.pila.length)));
            const d = disponi(t.nodi),
                posti = new Set(t.nodi.map(n => n.profondita + '|' + d.x[n.id]));
            assert.equal(posti.size, t.nodi.length);
        }
    assert.equal(traccia('fibonacci', { n: 6 }).chiamate, 25);
    assert.equal(traccia('fibonacci', { n: 6 }).distinte, 7);
    assert.throws(() => traccia('fattoriale', { n: 99 }));
});
test('eliminazione: frazioni scritte a mano, mosse reversibili, lettura della matrice', async () => {
    const { leggiFrazione, esamina, mossa } = await import('../../src/frontiera/laboratori/gauss.js'),
        { daNumero, elimina, fr } = await import('../../src/frontiera/calcolo.js'),
        T = M => M.map(r => r.map(daNumero)),
        N = M => M.map(r => r.map(x => x.p / x.q));
    assert.deepEqual(
        ['3', '−2', '3/4', '-6/4', '0,5', ' 7 '].map(t => {
            const x = leggiFrazione(t);
            return x.p / x.q;
        }),
        [3, -2, 0.75, -1.5, 0.5, 7]
    );
    for (const t of ['', 'k', '1/0', '2/3/4', '1e5']) assert.equal(leggiFrazione(t), null, t);
    const M = T([
            [2, 1, 5],
            [1, -1, 1]
        ]),
        k = leggiFrazione('-1/2');
    let R = mossa(M, { op: 'somma', i: 1, j: 0, k });
    assert.deepEqual(N(R), [
        [2, 1, 5],
        [0, -1.5, -1.5]
    ]);
    R = mossa(R, { op: 'somma', i: 1, j: 0, k: leggiFrazione('1/2') });
    assert.deepEqual(N(R), N(M));
    assert.deepEqual(N(mossa(mossa(M, { op: 'scambia', i: 0, j: 1 }), { op: 'scambia', i: 0, j: 1 })), N(M));
    assert.deepEqual(N(mossa(M, { op: 'scala', i: 0, k: leggiFrazione('1/2') }))[0], [1, 0.5, 2.5]);
    const impossibile = esamina(
        T([
            [1, 2, 3],
            [0, 0, 5]
        ]),
        true
    );
    assert.ok(impossibile.impossibile && impossibile.scala);
    const libera = esamina(
        T([
            [1, 2, 3],
            [0, 0, 0]
        ]),
        true
    );
    assert.equal(libera.libere, 1);
    assert.ok(libera.ridotta);
    assert.equal(
        esamina(
            T([
                [0, 1],
                [1, 0]
            ]),
            false
        ).scala,
        false
    );
    // Matrici a caso: la forma ridotta conserva le soluzioni e le frazioni restano esatte.
    const r = caso(5);
    for (let g = 0; g < 40; g++) {
        const x = Array.from({ length: 3 }, () => Math.floor(r() * 9) - 4),
            A = Array.from({ length: 3 }, () => Array.from({ length: 3 }, () => Math.floor(r() * 9) - 4)),
            C = T(A.map(a => [...a, a.reduce((t, c, i) => t + c * x[i], 0)])),
            F = elimina(C).M;
        for (const q of F)
            assert.equal(
                q.slice(0, 3).reduce((t, c, i) => fr.piu(t, fr.per(c, daNumero(x[i]))), daNumero(0)).p * q[3].q -
                    q[3].p * q.slice(0, 3).reduce((t, c, i) => fr.piu(t, fr.per(c, daNumero(x[i]))), daNumero(0)).q,
                0
            );
        assert.ok(esamina(F, true).ridotta);
    }
});
test('valori singolari: prodotto, somma dei quadrati, immagini perpendicolari', async () => {
    const { singolari } = await import('../../src/frontiera/laboratori/trasformazioni.js'),
        { mat } = await import('../../src/frontiera/calcolo.js'),
        r = caso(3);
    for (let g = 0; g < 60; g++) {
        const A = [0, 1].map(() => [0, 1].map(() => Math.round(r() * 20 - 10) / 2)),
            { sigma, v } = singolari(A),
            [p, q] = v.map(x => mat.vettore(A, x));
        vicino(sigma[0] * sigma[1], Math.abs(mat.det(A)), '', 1e-6);
        vicino(
            sigma[0] ** 2 + sigma[1] ** 2,
            A.flat().reduce((t, x) => t + x * x, 0),
            '',
            1e-6
        );
        vicino(p[0] * q[0] + p[1] * q[1], 0, '', 1e-6);
        vicino(Math.hypot(...p), sigma[0], '', 1e-6);
    }
});

test('probabilità: Bayes, leggi e ripartizioni coincidono con i valori noti', async () => {
    const { bayes, LEGGI, fra, ripartizione, phi, lgamma } = await import('../../src/frontiera/probabilita.js'),
        B = bayes(0.01, 0.9, 0.05);
    vicino(B.segnale, 0.0585);
    vicino(B.dopo, 0.009 / 0.0585);
    vicino(B.senza, 0.001 / 0.9415);
    vicino(B.rapporto, 18);
    assert.equal(bayes(0, 0.9, 0.05).dopo, 0);
    assert.equal(bayes(1, 0.9, 0.05).dopo, 1);
    vicino(lgamma(6), Math.log(120));
    vicino(lgamma(0.5), Math.log(Math.PI) / 2);
    vicino(phi(1.96), 0.9750021048517795, 'phi', 1e-12);
    vicino(phi(-6), 9.865876450376981e-10, 'coda', 1e-20);
    vicino(phi(3) + phi(-3), 1, '', 1e-14);
    vicino(fra('binomiale', 0, 10, { n: 10, p: 0.3 }), 1);
    vicino(LEGGI.binomiale.f(3, { n: 10, p: 0.3 }), 0.266827932);
    vicino(1 - fra('poisson', 0, 3, { m: 3 }), 0.35276811121776874);
    vicino(fra('geometrica', 1, 2, { p: 0.5 }), 0.75);
    vicino(fra('esponenziale', 0, 10, { m: 10 }), 1 - Math.exp(-1));
    vicino(fra('uniforme', 3, 5, { a: 0, b: 10 }), 0.2);
    vicino(ripartizione('normale', 27, { m: 24, s: 2 }), 0.9331927987311419, '', 1e-12);
    assert.equal(fra('normale', 2, 1, { m: 0, s: 1 }), 0);
    for (const [k, q] of [
        ['binomiale', { n: 12, p: 0.35 }],
        ['geometrica', { p: 0.2 }],
        ['poisson', { m: 4.5 }]
    ]) {
        let m = 0,
            v = 0;
        for (let x = 0; x < 400; x++) {
            const f = LEGGI[k].f(x, q);
            m += x * f;
            v += x * x * f;
        }
        vicino(m, LEGGI[k].media(q), k);
        vicino(v - m * m, LEGGI[k].varianza(q), k, 1e-8);
    }
});

test('probabilità: estrazioni ripetibili, medie vicine al valore atteso, tabelle congiunte', async () => {
    const { generatore, corsa, medie, SORGENTI, congiunta, mutua } = await import('../../src/frontiera/probabilita.js'),
        a = generatore(3),
        b = generatore(3);
    for (let i = 0; i < 50; i++) {
        const x = a();
        assert.equal(x, b());
        assert.ok(x >= 0 && x < 1);
    }
    for (const k of ['moneta', 'dado', 'attesa', 'raro']) {
        const S = SORGENTI[k],
            M = medie(k, 100, 2000, 5),
            m = M.reduce((s, x) => s + x, 0) / 2000,
            d = Math.sqrt(M.reduce((s, x) => s + (x - m) ** 2, 0) / 2000);
        vicino(m, S.media, k, (5 * S.sigma) / Math.sqrt(2e5));
        vicino(d / (S.sigma / 10), 1, k, 0.08);
        assert.equal(corsa(k, 30, 1).length, 30);
    }
    const C = congiunta(
        [
            [50, 15, 5],
            [5, 10, 15]
        ],
        [0, 1],
        [0, 10, 20]
    );
    vicino(C.mx, 0.3);
    vicino(C.my, 6.5);
    vicino(C.cov, 2.05);
    assert.equal(C.indipendenti, false);
    const I = congiunta([
        [2, 4],
        [3, 6]
    ]);
    assert.equal(I.indipendenti, true);
    vicino(I.rho, 0);
    vicino(
        mutua([
            [2, 4],
            [3, 6]
        ]),
        0
    );
});

test('informazione: entropia, divergenza e codice di Huffman', async () => {
    const { entropia, incrociata, divergenza, normalizza, huffman, lunghezza, generatore } =
            await import('../../src/frontiera/probabilita.js'),
        h = p => entropia([p, 1 - p]);
    vicino(entropia(normalizza([4, 2, 1, 1])), 1.75);
    vicino(h(0.1), 0.4689955935892812);
    assert.equal(entropia([1, 0]), 0);
    assert.equal(incrociata([0.5, 0.5], [1, 0]), Infinity);
    vicino(divergenza([0.5, 0.5], [0.9, 0.1]), 0.7369655941662061);
    vicino(divergenza([0.2, 0.8], [0.2, 0.8]), 0);
    const r = generatore(11);
    for (let t = 0; t < 300; t++) {
        const p = normalizza(Array.from({ length: 2 + Math.floor(r() * 9) }, () => r() ** 3 + 1e-6)),
            q = normalizza(p.map(() => r() + 1e-6)),
            W = huffman(p),
            H = entropia(p),
            L = lunghezza(p, W);
        assert.ok(L >= H - 1e-9 && L < H + 1, 'Shannon');
        vicino(
            W.reduce((s, w) => s + 2 ** -w.length, 0),
            1,
            'Kraft'
        );
        for (const u of W) for (const w of W) assert.ok(u === w || !w.startsWith(u), 'prefisso');
        assert.ok(divergenza(p, q) > -1e-12, 'Gibbs');
        assert.ok(H <= Math.log2(p.length) + 1e-12);
    }
});
