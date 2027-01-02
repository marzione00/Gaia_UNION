// I conti delle lezioni (3.3.0, algebra lineare 3.5.0), rifatti con i motori dei laboratori: ciò che una lezione afferma e ciò
// che il laboratorio mostra devono coincidere.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { mat, autovalori2, cx, elimina } from '../../src/frontiera/calcolo.js';
import { traccia, ALGORITMI } from '../../src/frontiera/tracce.js';
import { automa, accetta, leggi, determinizza, minimizza } from '../../src/frontiera/automi.js';
import { daLezione, ESEMPI } from '../../src/frontiera/laboratori/automi.js';
import { applica, bloch, daTesto, finale, probabilita, stati } from '../../src/frontiera/circuiti.js';
import { GIRI, ASSI, ampiezze, angoli, probabilitaLungo, proietta, ruota, vettore } from '../../src/frontiera/bloch.js';
import { CIRCUITI } from '../../src/frontiera/laboratori/circuiti.js';
import { esamina } from '../../src/frontiera/laboratori/gauss.js';
import { singolari, tipoForma } from '../../src/frontiera/laboratori/trasformazioni.js';
import { migliore, scarti } from '../../src/frontiera/laboratori/minimi.js';
import {
    bayes,
    LEGGI,
    fra,
    SORGENTI,
    congiunta,
    entropia,
    incrociata,
    divergenza,
    normalizza,
    mutua,
    huffman,
    lunghezza
} from '../../src/frontiera/probabilita.js';
import { DI_ALGORITMI } from './aiuti-algoritmi.mjs';
import { DI_ANALISI } from './aiuti-analisi.mjs';
import { DI_DISCRETA } from './aiuti-discreta.mjs';
import { DI_SISTEMI } from './aiuti-sistemi.mjs';
import { DI_SOFTWARE } from './aiuti-software.mjs';
import { DI_APPRENDIMENTO } from './aiuti-apprendimento.mjs';
import { DI_NEURALI } from './aiuti-neurali.mjs';
import { DI_QUANTISTICA } from './aiuti-quantistica.mjs';
import { DI_CIRCUITI } from './aiuti-circuiti.mjs';
import { DI_ALGORITMI_QUANTISTICI } from './aiuti-algoritmi-quantistici.mjs';
import { DI_APPLICAZIONI } from './aiuti-applicazioni.mjs';
import { DI_COMUNICAZIONE } from './aiuti-comunicazione.mjs';
import { DI_RUMORE } from './aiuti-rumore.mjs';
import { DI_STATISTICA } from './aiuti-statistica.mjs';
import { DI_TEORICA } from './aiuti-teorica.mjs';
const cartella = new URL('../../content/frontiera/lezioni/', import.meta.url),
    lezioni = fs.readdirSync(cartella).filter(f => f.endsWith('.md')),
    testo = f => fs.readFileSync(new URL(f, cartella), 'utf8');
const vicino = (a, b, nota = '', e = 1e-9) => assert.ok(Math.abs(a - b) <= e, `${nota}: ${a} e ${b}`),
    stato = (A, w) =>
        leggi(A, w)
            .passi.map(p => p.stati.join('+'))
            .join(' '),
    A = x => automa(daLezione(x));
const terzultimo = A({
    alfabeto: '01',
    finali: ['q3'],
    delta: { q0: { 0: 'q0', 1: ['q0', 'q1'] }, q1: { 0: 'q2', 1: 'q2' }, q2: { 0: 'q3', 1: 'q3' }, q3: {} }
});
const parole = (alfabeto, n) => {
    const tutte = [''];
    let l = [''];
    for (let k = 0; k < n; k++) {
        l = l.flatMap(w => [...alfabeto].map(a => w + a));
        tutte.push(...l);
    }
    return tutte;
};

const fine = M => elimina(M).M,
    ridotta = c => esamina(fine(c.matrice), c.termini !== false),
    ultima = M => fine(M).map(r => r.at(-1).p / r.at(-1).q);
const lab = (f, id, quale = 0) =>
    JSON.parse([...testo(f).matchAll(new RegExp(`^::: laboratorio ${id}\\n(\\{.*\\})$`, 'gm'))][quale][1]);

test('ogni laboratorio di una lezione si apre con la sua configurazione', () => {
    let quanti = 0;
    for (const f of lezioni)
        for (const [, id, riga] of testo(f).matchAll(/^::: laboratorio (\w+)\n(\{.*\})$/gm)) {
            const c = JSON.parse(riga);
            quanti++;
            if (id === 'autovettori') {
                assert.ok(c.matrice.flat().every(Number.isFinite), f);
                assert.ok(
                    c.matrice.flat().every(x => Math.abs(x) <= 4),
                    f
                );
            } else if (id === 'ricorsione') {
                assert.ok(traccia(c.algoritmo, c.valori).chiamate > 1);
                for (const s of c.scelte || []) assert.ok(ALGORITMI[s], f);
            } else if (id === 'automi') {
                const X = c.automa ? A(c.automa) : automa(ESEMPI[c.esempio]);
                assert.equal(leggi(X, c.parola).estraneo, null, f);
                assert.ok(X.finali.length, f);
            } else if (id === 'circuiti') {
                assert.ok(c.porte !== undefined || CIRCUITI[c.esempio]);
                finale(daTesto(c.qubit || 2, c.porte || ''));
            } else if (id === 'bloch') assert.ok(c.theta >= 0 && c.theta <= 180 && c.phi >= 0 && c.phi < 360, f);
            else if (id === 'gauss') {
                assert.ok(
                    c.matrice.every(r => r.length === c.matrice[0].length),
                    f
                );
                assert.ok(ridotta(c).ridotta, f);
            } else if (id === 'trasformazioni') {
                assert.ok(!c.vista || ['griglia', 'composizione', 'base', 'assi', 'forma'].includes(c.vista), f);
                assert.ok(
                    c.matrice.flat().every(x => Math.abs(x) <= 5),
                    f
                );
                if (c.vista === 'forma') assert.equal(c.matrice[0][1], c.matrice[1][0], f);
            } else if (id === 'minimi') {
                if (c.vista === 'proiezione')
                    assert.ok(
                        [...c.a, ...c.b].every(x => Math.abs(x) <= 6),
                        f
                    );
                else assert.ok(migliore(c.punti).retta, f);
            } else if (id === 'bayes') {
                assert.ok(['esame', 'posta', 'allarme'].includes(c.storia), f);
                assert.ok(
                    [c.prima, c.vero, c.falso].every(x => x > 0 && x < 100),
                    f
                );
            } else if (id === 'leggi') {
                const { legge, intervallo, scelte = [], cumulata, ...q } = c;
                for (const k of [legge, ...scelte]) assert.ok(LEGGI[k], f);
                assert.deepEqual(Object.keys(q).sort(), Object.keys(LEGGI[legge].parametri).sort(), f);
                const P = fra(legge, ...intervallo, q);
                assert.ok(P > 0 && P <= 1, f);
            } else if (id === 'congiunte') {
                if (c.vista === 'nuvola') assert.ok(Math.abs(c.rho) < 1, f);
                else {
                    assert.equal(c.pesi.length, c.righe.length, f);
                    assert.ok(
                        c.pesi.every(r => r.length === c.colonne.length),
                        f
                    );
                    assert.ok(congiunta(c.pesi, c.righe, c.colonne).vx > 0, f);
                }
            } else if (id === 'campioni') {
                assert.ok(SORGENTI[c.sorgente], f);
                assert.ok(
                    (c.vista === 'corse'
                        ? [10, 30, 100, 300, 1000, 3000, 10000]
                        : [1, 2, 3, 5, 10, 20, 30, 50, 100, 200]
                    ).includes(c.n),
                    f
                );
            } else if (id === 'entropia') {
                assert.ok(c.p.length <= 8 && c.p.every(x => x > 0), f);
                if (c.q) assert.equal(c.q.length, c.p.length, f);
            } else
                assert.ok(
                    [
                        ...DI_ANALISI,
                        ...DI_DISCRETA,
                        ...DI_SISTEMI,
                        ...DI_ALGORITMI,
                        ...DI_TEORICA,
                        ...DI_SOFTWARE,
                        ...DI_STATISTICA,
                        ...DI_APPRENDIMENTO,
                        ...DI_NEURALI,
                        ...DI_QUANTISTICA,
                        ...DI_CIRCUITI,
                        ...DI_ALGORITMI_QUANTISTICI,
                        ...DI_RUMORE,
                        ...DI_APPLICAZIONI,
                        ...DI_COMUNICAZIONE
                    ].includes(id),
                    `${f}: laboratorio ${id}`
                );
        }
    assert.ok(quanti >= 20);
});
test('autovalori: matrici, equilibrio e successione delle lezioni 2, 3 e 4', () => {
    const valori = M =>
        autovalori2(M)
            .valori.map(z => z.re)
            .sort((a, b) => b - a);
    valori([
        [4, -2],
        [1, 1]
    ]).forEach((x, i) => vicino(x, [3, 2][i]));
    valori([
        [0.9, 0.2],
        [0.1, 0.8]
    ]).forEach((x, i) => vicino(x, [1, 0.7][i]));
    valori([
        [1, 1],
        [1, 0]
    ]).forEach((x, i) => vicino(x, [(1 + Math.sqrt(5)) / 2, (1 - Math.sqrt(5)) / 2][i]));
    let v = [600, 900];
    for (let i = 0; i < 10; i++)
        v = mat.vettore(
            [
                [0.9, 0.2],
                [0.1, 0.8]
            ],
            v
        );
    vicino(v[0], 1000 - 400 * 0.7 ** 10, 'città dopo dieci anni', 1e-6);
    assert.equal(Math.round(v[0]), 989);
    assert.ok(0.99 ** 1000 < 1 / 20000);
    vicino(0.99 ** 100, 0.37, '', 0.005);
});
test('ricorsione: chiamate, livelli e sguardi delle lezioni', () => {
    const p = traccia('potenza', { b: 2, e: 13 });
    assert.equal(p.chiamate, 5);
    assert.deepEqual(p.nodi.map(n => n.valore).reverse(), ['1', '2', '8', '64', '8192']);
    const r = traccia('ricerca', { x: 40 }),
        sguardi = [];
    let i = 0,
        j = 10;
    const d = ALGORITMI.ricerca.dati;
    while (i <= j) {
        const m = (i + j) >> 1;
        sguardi.push(d[m]);
        if (d[m] < 40) i = m + 1;
        else j = m - 1;
    }
    assert.deepEqual(sguardi, [31, 48, 37, 42]);
    assert.equal(r.chiamate, 5);
    assert.equal(r.nodi[0].valore, '-1');
    const f = traccia('fusione', { n: 8 });
    assert.equal(f.profondita, 4);
    assert.equal(f.chiamate, 15);
    assert.equal(f.distinte, 15);
    assert.equal(traccia('fattoriale', { n: 4 }).nodi[0].valore, '24');
    const fib = n => {
        let a = 1,
            b = 1;
        for (let k = 2; k <= n; k++) [a, b] = [b, a + b + 1];
        return b;
    };
    assert.equal(fib(20), 21891);
    assert.equal(fib(40), 331160281);
    const cammini = (r, c) => (r && c ? cammini(r - 1, c) + cammini(r, c - 1) : 1);
    assert.equal(cammini(3, 3), 20);
    assert.equal(3 * 4 ** 13, 201326592);
    assert.ok(3 * (4 / 3) ** 12 < 100 && 3 * (4 / 3) ** 13 > 100);
    let area = 1;
    for (let k = 1; k < 80; k++) area += (3 * 4 ** (k - 1)) / 9 ** k;
    vicino(area, 8 / 5);
});
test('automi: letture e stati minimi delle lezioni 1, 2 e 3', () => {
    assert.equal(stato(automa(ESEMPI.tornello), '1100'), 'chiuso aperto aperto chiuso chiuso');
    assert.equal(
        stato(automa(ESEMPI.tornello), '10110100'),
        'chiuso aperto chiuso aperto aperto chiuso aperto chiuso chiuso'
    );
    assert.equal(stato(automa(ESEMPI.tre), '1101'), 'r0 r1 r0 r0 r1');
    const resti = m =>
        A({
            alfabeto: '01',
            finali: ['r0'],
            delta: Object.fromEntries(
                Array.from({ length: m }, (_, r) => ['r' + r, { 0: 'r' + ((2 * r) % m), 1: 'r' + ((2 * r + 1) % m) }])
            )
        });
    assert.equal(stato(resti(5), '11001'), 'r0 r1 r3 r1 r2 r0');
    assert.equal(minimizza(resti(4)).stati.length, 3);
    assert.equal(minimizza(resti(5)).stati.length, 5);
    assert.equal(determinizza(terzultimo).stati.length, 8);
    assert.equal(minimizza(terzultimo).stati.length, 8);
    for (const w of parole('01', 9)) assert.equal(accetta(terzultimo, w), w.at(-3) === '1');
    const uguali = A({
            alfabeto: 'ab',
            finali: ['I', 'aa', 'bb'],
            delta: {
                I: { a: 'aa', b: 'bb' },
                aa: { a: 'aa', b: 'ab' },
                ab: { a: 'aa', b: 'ab' },
                bb: { a: 'ba', b: 'bb' },
                ba: { a: 'ba', b: 'bb' }
            }
        }),
        conta = (w, p) => [...w].filter((_, i) => w.startsWith(p, i)).length;
    assert.equal(minimizza(uguali).stati.length, 5);
    assert.equal(stato(uguali, 'abbab'), 'I aa ab ab aa ab');
    for (const w of parole('ab', 10)) assert.equal(accetta(uguali, w), conta(w, 'ab') === conta(w, 'ba'));
    const fermate = A({
        alfabeto: 'ab',
        finali: ['ps'],
        delta: {
            pn: { a: 'dn', b: 'ps' },
            ps: { a: 'dn', b: 'ps' },
            dn: { a: 'pn', b: 'ds' },
            ds: { a: 'pn', b: 'ds' }
        }
    });
    assert.equal(minimizza(fermate).stati.length, 3);
    // Lo scambio degli stati finali in un automa non deterministico: la parola 1 resta accettata.
    const uno = f => A({ alfabeto: '01', finali: [f], delta: { p: { 0: 'p', 1: ['p', 'q'] }, q: {} } });
    assert.ok(accetta(uno('q'), '1') && accetta(uno('p'), '1'));
});
test('automi al lavoro: ricerca, numeri, semaforo e orari della lezione 4', () => {
    const cerca = p =>
        A({
            alfabeto: 'ab',
            finali: ['q' + p.length],
            delta: Object.fromEntries(
                Array.from({ length: p.length + 1 }, (_, k) => [
                    'q' + k,
                    Object.fromEntries(
                        [...'ab'].map(c => {
                            const t = p.slice(0, k) + c;
                            let m = Math.min(p.length, k + 1);
                            while (!t.endsWith(p.slice(0, m))) m--;
                            return [c, 'q' + m];
                        })
                    )
                ])
            )
        });
    assert.equal(stato(cerca('aba'), 'ababa'), 'q0 q1 q2 q3 q2 q3');
    assert.equal(stato(cerca('abab'), 'abababab'), 'q0 q1 q2 q3 q4 q3 q4 q3 q4');
    assert.equal(stato(cerca('aab'), 'aaab'), 'q0 q1 q2 q2 q3');
    assert.equal(stato(cerca('aaa'), 'aaaaa'), 'q0 q1 q2 q3 q3 q3');
    // L'automa scritto nella lezione è quello costruito qui.
    const nella = JSON.parse(/^::: laboratorio automi\n(\{.*\})$/m.exec(testo('automi-4.md'))[1]).automa;
    assert.deepEqual(A(nella), cerca('aba'));
    const numeri = A(
        JSON.parse([...testo('automi-4.md').matchAll(/^::: laboratorio automi\n(\{.*\})$/gm)][1][1]).automa
    );
    assert.deepEqual(
        ['-9.9', '9.', '.9', '--9', '99', '-'].map(w => accetta(numeri, w)),
        [true, false, false, false, true, false]
    );
    const semaforo = A({
        alfabeto: 'tp',
        finali: ['V'],
        delta: { V: { t: 'V', p: 'G' }, G: { t: 'R', p: 'G' }, R: { t: 'V', p: 'R' } }
    });
    assert.equal(stato(semaforo, 'ttppt'), 'V V V G G R');
    const orario = /^([01][0-9]|2[0-3]):[0-5][0-9]$/;
    let n = 0;
    for (let a = 0; a < 10000; a++) {
        const s = String(a).padStart(4, '0');
        if (orario.test(s.slice(0, 2) + ':' + s.slice(2))) n++;
    }
    assert.equal(n, 1440);
    assert.equal(Math.round(3e9 / 4 ** 10), 2861);
    assert.ok(4 ** 15 < 3e9 && 4 ** 16 > 3e9);
});
test('qubit: porte come rotazioni, proiezioni e circuiti delle quattro lezioni', () => {
    const da = (t, f) => {
            const [a, b] = ampiezze(t, f);
            return { n: 1, re: Float64Array.of(a.re, b.re), im: Float64Array.of(a.im, b.im) };
        },
        p0 = t => probabilita(finale(daTesto(1, t)))[0],
        g = Math.PI / 180;
    for (let k = 0; k < 60; k++) {
        const t = Math.PI * ((k * 0.618) % 1),
            f = 2 * Math.PI * ((k * 0.414) % 1),
            v = vettore(t, f);
        vicino(Math.hypot(...v), 1);
        assert.ok(Math.hypot(...proietta(v)) <= 1 + 1e-9);
        bloch(da(t, f), 0).forEach((x, i) => vicino(x, v[i], 'punto', 1e-12));
        for (const [p, giro] of Object.entries(GIRI)) {
            const w = ruota(v, ...giro);
            bloch(applica(da(t, f), { p, su: [0], con: [] }), 0).forEach((x, i) => vicino(x, w[i], p, 1e-12));
            const q = angoli(w);
            vettore(q.t, q.f).forEach((x, i) => vicino(x, w[i], 'andata e ritorno', 1e-7));
        }
    }
    vicino(p0('H 0; H 0'), 1);
    vicino(p0('H 0; Z 0; H 0'), 0);
    vicino(p0('H 0; T 0; H 0'), Math.cos(Math.PI / 8) ** 2);
    vicino(p0('H 0; P(pi/3) 0; H 0'), 0.75);
    vicino(p0('H 0; P(pi/2) 0; H 0'), 0.5);
    assert.deepEqual(
        stati(daTesto(1, 'H 0; T 0; H 0')).map(s => bloch(s, 0).map(x => +x.toFixed(4) + 0)),
        [
            [0, 0, 1],
            [1, 0, 0],
            [0.7071, 0.7071, 0],
            [0, -0.7071, 0.7071]
        ]
    );
    vicino(probabilitaLungo(vettore(60 * g, 0), ASSI.x.n), 0.933, 'lungo x', 5e-4);
    vicino(probabilitaLungo(vettore(60 * g, 0), ASSI.z.n), 0.75);
    vicino(probabilitaLungo(vettore(120 * g, 0), ASSI.z.n), 0.25);
    // Misurare lungo y con S† e H; la catena di misure; la tomografia.
    for (const [t, f] of [
        [1, 2],
        [0.4, 5],
        [2.5, 0.3]
    ])
        vicino(
            probabilita(applica(applica(da(t, f), { p: 'Sdg', su: [0], con: [] }), { p: 'H', su: [0], con: [] }))[0],
            probabilitaLungo(vettore(t, f), ASSI.y.n)
        );
    for (const [n, p] of [
        [1, 0],
        [2, 0.25],
        [3, 27 / 64],
        [90, 0.973]
    ])
        vicino(Math.cos(Math.PI / 2 / n) ** (2 * n), p, 'catena', 5e-4);
    const m = [810, 801, 752].map(k => (2 * k) / 1000 - 1),
        l = Math.hypot(...m),
        q = angoli(m.map(x => x / l));
    vicino(l, 1.0004, '', 5e-5);
    vicino(q.t / g, 59.7, 'θ', 0.06);
    vicino(q.f / g, 44.2, 'φ', 0.06);
    vicino(1e-3 / Math.PI, 3.2e-4, 'cesio', 2e-6);
    vicino(1e-3 / Math.PI / 9192631770, 3.5e-14, '', 5e-16);
    assert.equal(cx.modulo({ re: 0, im: 0.8 }) ** 2 < 0.6401, true);
});
test('algebra lineare: i sistemi delle lezioni, risolti dal laboratorio', () => {
    for (const [f, x] of [
        ['sistemi-lineari-1.md', [2, 1]],
        ['sistemi-lineari-3.md', [3, 4, 2]],
        ['spazi-basi-e-dimensione-2.md', [8, 6, 1]],
        ['spazi-basi-e-dimensione-4.md', [2, -1, 2]]
    ])
        assert.deepEqual(ultima(lab(f, 'gauss').matrice), x, f);
    const M = fine(lab('matrici-e-determinanti-3.md', 'gauss').matrice).map(r => r.slice(2).map(x => x.p / x.q));
    assert.deepEqual(M, [
        [3, -1],
        [-5, 2]
    ]);
    const r = ridotta(lab('spazi-basi-e-dimensione-3.md', 'gauss'));
    assert.equal(r.rango, 2);
    assert.deepEqual(
        r.gradini.map(g => g.j),
        [0, 2]
    );
    assert.equal(ridotta(lab('sistemi-lineari-2.md', 'gauss')).libere, 2);
});
test('algebra lineare: determinanti, autovalori e valori singolari detti nelle lezioni', () => {
    const di = (f, k = 0) => lab(f + '.md', 'trasformazioni', k).matrice,
        circa = (l, m, e = 0.006) => l.forEach((x, i) => vicino(x, m[i], '', e)),
        valori = M => autovalori2(M).valori.map(z => z.re);
    assert.equal(mat.det(di('matrici-e-determinanti-4')), 11);
    assert.equal(
        mat.det([
            [4, 5],
            [1, 4]
        ]),
        11
    );
    assert.equal(mat.det(di('applicazioni-lineari-2')), 0);
    circa(
        singolari(di('decomposizione-ai-valori-singolari-1')).sigma,
        [(1 + Math.sqrt(5)) / 2, (Math.sqrt(5) - 1) / 2],
        1e-9
    );
    circa(singolari(di('decomposizione-ai-valori-singolari-2')).sigma, [3.81, 1.57]);
    const s = singolari(di('decomposizione-ai-valori-singolari-4')).sigma;
    circa(s, [5.05, 0.05]);
    vicino(s[0] / s[1], 102, '', 0.05);
    circa(
        singolari([
            [3, 0],
            [4, 5]
        ]).sigma,
        [3 * Math.sqrt(5), Math.sqrt(5)],
        1e-9
    );
    circa(valori(di('teorema-spettrale-e-forme-quadratiche-2')), [6, 1], 1e-9);
    circa(valori(di('teorema-spettrale-e-forme-quadratiche-4')), [3, 1], 1e-9);
    assert.deepEqual(
        [
            [
                [1, 2],
                [2, 1]
            ],
            [
                [1, 1],
                [1, 1]
            ],
            [
                [2, 1],
                [1, 3]
            ],
            [
                [-1, 2],
                [2, -5]
            ],
            [
                [-1, 1],
                [1, -1]
            ],
            [
                [0, 0],
                [0, 0]
            ]
        ].map(tipoForma),
        ['indefinita', 'semipositiva', 'positiva', 'negativa', 'seminegativa', 'nulla']
    );
});
test('algebra lineare: rette dei minimi quadrati e proiezioni', () => {
    const quattro = lab('ortogonalita-e-minimi-quadrati-3.md', 'minimi').punti,
        m = migliore(quattro),
        S = l => scarti(quattro, l).reduce((t, x) => t + x * x, 0);
    vicino(m.retta[0], 0);
    vicino(m.retta[1], 1.1);
    vicino(S(m.retta), 2.7);
    vicino(S([-1 / 3, 4 / 3]), 3.22, '', 0.005);
    vicino(S([0, 1]), 3);
    vicino(S([2.75, 0]), 8.75);
    const e = migliore(lab('ortogonalita-e-minimi-quadrati-4.md', 'minimi').punti).retta;
    vicino(e[0], 2.6);
    vicino(e[1], 0.2);
    const t = migliore([
        [0, 2],
        [10, 12],
        [20, 21],
        [30, 33],
        [40, 42]
    ]).retta;
    vicino(t[0], 1.8);
    vicino(t[1], 1.01);
    for (const [f, x] of [
        ['ortogonalita-e-minimi-quadrati-1.md', 1],
        ['ortogonalita-e-minimi-quadrati-2.md', 0.84],
        ['decomposizione-ai-valori-singolari-3.md', 1]
    ]) {
        const { a, b } = lab(f, 'minimi');
        vicino((a[0] * b[0] + a[1] * b[1]) / (a[0] ** 2 + a[1] ** 2), x, f);
    }
    // La somma degli scarti e quella pesata con x si annullano insieme.
    const r = scarti(quattro, m.retta);
    vicino(
        r.reduce((a, x) => a + x, 0),
        0
    );
    vicino(
        r.reduce((a, x, i) => a + x * quattro[i][0], 0),
        0
    );
});

test('probabilità: Bayes, conteggi e attese detti nelle lezioni', () => {
    const E = lab('probabilita-e-teorema-di-bayes-1.md', 'bayes'),
        B = bayes(E.prima / 100, E.vero / 100, E.falso / 100);
    vicino(B.dopo, 0.154, '', 0.001);
    vicino(bayes(B.dopo, 0.9, 0.05).dopo, 0.766, '', 0.001);
    vicino(B.senza, 0.001, '', 0.0001);
    vicino(1 - 0.8 ** 3, 0.488);
    vicino(fra('binomiale', 1, 4, { n: 4, p: 1 / 6 }), 0.518, '', 0.001);
    vicino(1 - fra('poisson', 0, 3, { m: 3 }), 0.353, '', 0.001);
    vicino(fra('esponenziale', 0, 10, { m: 10 }), 0.632, '', 0.001);
    const T = lab('variabili-congiunte-2.md', 'congiunte'),
        C = congiunta(T.pesi, T.righe, T.colonne);
    vicino(C.px[1], 0.3);
    vicino(C.py[2], 0.2);
    vicino(C.P[1][2] / C.py[2], 0.75);
    vicino(C.P[1][2] / C.px[1], 0.5);
});

test('teoremi limite: errori, correzione di continuità e copertura degli intervalli', () => {
    const M = { n: 100, p: 0.5 },
        N = (a, b) => fra('normale', a, b, { m: 0, s: 1 });
    vicino(fra('binomiale', 60, 100, M), 0.0284, '', 5e-5);
    vicino(N(2, 40), 0.0228, '', 5e-5);
    vicino(N(1.9, 40), 0.0287, '', 5e-5);
    vicino(fra('binomiale', 45, 55, M), 0.7287, '', 5e-5);
    vicino(N(-1.1, 1.1), 0.7287, '', 5e-5);
    const copertura = (n, p) => {
        let t = 0;
        for (let k = 0; k <= n; k++) {
            const q = k / n,
                r = 1.96 * Math.sqrt((q * (1 - q)) / n);
            if (q - r <= p && p <= q + r) t += LEGGI.binomiale.f(k, { n, p });
        }
        return t;
    };
    for (const [n, p, c] of [
        [100, 0.5, 0.943],
        [100, 0.1, 0.932],
        [100, 0.02, 0.866]
    ])
        vicino(copertura(n, p), c, `${n}, ${p}`, 0.0006);
    vicino(0.99 ** 300, 0.049, '', 0.0005);
    vicino(((1.96 * 0.5) / 0.03) ** 2, 1067.1, '', 0.1);
    vicino(Math.log(40) / 0.0018, 2050, '', 1);
    vicino(fra('poisson', 0, 4, { m: 1 }), 0.996, '', 0.0005);
});

test('entropia: i numeri delle quattro lezioni', () => {
    const h = p => entropia([p, 1 - p]),
        H = x => entropia(normalizza(x)),
        media = p => {
            const a = normalizza(p);
            return lunghezza(a, huffman(a));
        };
    vicino(H(lab('entropia-e-informazione-1.md', 'entropia').p), 1.75);
    vicino(entropia([1 / 2, 1 / 4, 1 / 8, 1 / 16, 1 / 64, 1 / 64, 1 / 64, 1 / 64]), 2);
    const T = [
        [50, 15, 5],
        [5, 10, 15]
    ];
    vicino(mutua(T), 0.235, '', 0.0005);
    vicino(H([5, 10, 15]), 1.459, '', 0.0005);
    vicino(H([50, 15, 5]), 1.095, '', 0.0005);
    vicino(incrociata([0.9, 0.1], [0.9999, 0.0001]), 1.33, '', 0.002);
    vicino(divergenza([0.9, 0.1], [0.5, 0.5]), 0.531, '', 0.0005);
    const C = lab('entropia-e-informazione-3.md', 'entropia').p;
    vicino(media(C), 2.2);
    vicino(H(C), 2.122, '', 0.0005);
    [
        [1, 1],
        [2, 0.645],
        [3, 0.533],
        [4, 0.493]
    ].forEach(([n, x]) => {
        let b = [1];
        for (let k = 0; k < n; k++) b = b.flatMap(q => [q * 0.9, q * 0.1]);
        vicino(media(b) / n, x, `blocchi ${n}`, 0.0006);
    });
    const D = lab('entropia-e-informazione-4.md', 'entropia');
    vicino(incrociata(normalizza(D.p), normalizza(D.q)), 1.28, '', 0.0005);
    vicino(H(D.p), 1.157, '', 0.0005);
    [
        [0.01, 0.919],
        [0.05, 0.714],
        [0.11, 0.5]
    ].forEach(([p, c]) => vicino(1 - h(p), c, '', 0.0005));
    vicino(8 * Math.log2(94), 52.4, '', 0.05);
    vicino(5 * Math.log2(7776), 64.6, '', 0.05);
});
