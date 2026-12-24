// I conti delle lezioni (3.3.0, algebra lineare 3.5.0), rifatti con i motori dei laboratori: ciò che una lezione afferma e ciò
// che il laboratorio mostra devono coincidere.
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs';
import { mat, autovalori2, cx, elimina } from '../src/frontiera/calcolo.js';
import { traccia, ALGORITMI } from '../src/frontiera/tracce.js';
import { automa, accetta, leggi, determinizza, minimizza } from '../src/frontiera/automi.js';
import { daLezione, ESEMPI } from '../src/frontiera/laboratori/automi.js';
import { applica, bloch, daTesto, finale, probabilita, stati } from '../src/frontiera/circuiti.js';
import { GIRI, ASSI, ampiezze, angoli, probabilitaLungo, proietta, ruota, vettore } from '../src/frontiera/bloch.js';
import { CIRCUITI } from '../src/frontiera/laboratori/circuiti.js';
import { esamina } from '../src/frontiera/laboratori/gauss.js';
import { singolari, tipoForma } from '../src/frontiera/laboratori/trasformazioni.js';
import { migliore, scarti } from '../src/frontiera/laboratori/minimi.js';
const cartella = new URL('../content/frontiera/lezioni/', import.meta.url), lezioni = fs.readdirSync(cartella).filter(f => f.endsWith('.md')), testo = f => fs.readFileSync(new URL(f, cartella), 'utf8');
const vicino = (a, b, nota = '', e = 1e-9) => assert.ok(Math.abs(a - b) <= e, `${nota}: ${a} e ${b}`), stato = (A, w) => leggi(A, w).passi.map(p => p.stati.join('+')).join(' '), A = x => automa(daLezione(x));
const terzultimo = A({ alfabeto: '01', finali: ['q3'], delta: { q0: { 0: 'q0', 1: ['q0', 'q1'] }, q1: { 0: 'q2', 1: 'q2' }, q2: { 0: 'q3', 1: 'q3' }, q3: {} } });
const parole = (alfabeto, n) => { let l = [''], tutte = ['']; for (let k = 0; k < n; k++) { l = l.flatMap(w => [...alfabeto].map(a => w + a)); tutte.push(...l); } return tutte; };

const fine = M => elimina(M).M, ridotta = c => esamina(fine(c.matrice), c.termini !== false), ultima = M => fine(M).map(r => r.at(-1).p / r.at(-1).q);
const lab = (f, id, quale = 0) => JSON.parse([...testo(f).matchAll(new RegExp(`^::: laboratorio ${id}\\n(\\{.*\\})$`, 'gm'))][quale][1]);

test('ogni laboratorio di una lezione si apre con la sua configurazione', () => {
    let quanti = 0;
    for (const f of lezioni) for (const [, id, riga] of testo(f).matchAll(/^::: laboratorio (\w+)\n(\{.*\})$/gm)) {
        const c = JSON.parse(riga); quanti++;
        if (id === 'autovettori') { assert.ok(c.matrice.flat().every(Number.isFinite), f); assert.ok(c.matrice.flat().every(x => Math.abs(x) <= 4), f); }
        else if (id === 'ricorsione') { assert.ok(traccia(c.algoritmo, c.valori).chiamate > 1); for (const s of c.scelte || []) assert.ok(ALGORITMI[s], f); }
        else if (id === 'automi') { const X = c.automa ? A(c.automa) : automa(ESEMPI[c.esempio]); assert.equal(leggi(X, c.parola).estraneo, null, f); assert.ok(X.finali.length, f); }
        else if (id === 'circuiti') { assert.ok(c.porte !== undefined || CIRCUITI[c.esempio]); finale(daTesto(c.qubit || 2, c.porte || '')); }
        else if (id === 'bloch') assert.ok(c.theta >= 0 && c.theta <= 180 && c.phi >= 0 && c.phi < 360, f);
        else if (id === 'gauss') { assert.ok(c.matrice.every(r => r.length === c.matrice[0].length), f); assert.ok(ridotta(c).ridotta, f); }
        else if (id === 'trasformazioni') { assert.ok(!c.vista || ['griglia', 'composizione', 'base', 'assi', 'forma'].includes(c.vista), f); assert.ok(c.matrice.flat().every(x => Math.abs(x) <= 5), f); if (c.vista === 'forma') assert.equal(c.matrice[0][1], c.matrice[1][0], f); }
        else if (id === 'minimi') { if (c.vista === 'proiezione') assert.ok([...c.a, ...c.b].every(x => Math.abs(x) <= 6), f); else assert.ok(migliore(c.punti).retta, f); }
        else assert.fail(`${f}: laboratorio ${id}`);
    }
    assert.ok(quanti >= 20);
});
test('autovalori: matrici, equilibrio e successione delle lezioni 2, 3 e 4', () => {
    const valori = M => autovalori2(M).valori.map(z => z.re).sort((a, b) => b - a);
    valori([[4, -2], [1, 1]]).forEach((x, i) => vicino(x, [3, 2][i])); valori([[.9, .2], [.1, .8]]).forEach((x, i) => vicino(x, [1, .7][i])); valori([[1, 1], [1, 0]]).forEach((x, i) => vicino(x, [(1 + Math.sqrt(5)) / 2, (1 - Math.sqrt(5)) / 2][i]));
    let v = [600, 900]; for (let i = 0; i < 10; i++) v = mat.vettore([[.9, .2], [.1, .8]], v); vicino(v[0], 1000 - 400 * .7 ** 10, 'città dopo dieci anni', 1e-6); assert.equal(Math.round(v[0]), 989);
    assert.ok(.99 ** 1000 < 1 / 20000); vicino(.99 ** 100, .37, '', .005);
});
test('ricorsione: chiamate, livelli e sguardi delle lezioni', () => {
    const p = traccia('potenza', { b: 2, e: 13 }); assert.equal(p.chiamate, 5); assert.deepEqual(p.nodi.map(n => n.valore).reverse(), ['1', '2', '8', '64', '8192']);
    const r = traccia('ricerca', { x: 40 }), sguardi = []; let i = 0, j = 10; const d = ALGORITMI.ricerca.dati; while (i <= j) { const m = i + j >> 1; sguardi.push(d[m]); if (d[m] < 40) i = m + 1; else j = m - 1; }
    assert.deepEqual(sguardi, [31, 48, 37, 42]); assert.equal(r.chiamate, 5); assert.equal(r.nodi[0].valore, '-1');
    const f = traccia('fusione', { n: 8 }); assert.equal(f.profondita, 4); assert.equal(f.chiamate, 15); assert.equal(f.distinte, 15); assert.equal(traccia('fattoriale', { n: 4 }).nodi[0].valore, '24');
    const fib = n => { let a = 1, b = 1; for (let k = 2; k <= n; k++) [a, b] = [b, a + b + 1]; return b; }; assert.equal(fib(20), 21891); assert.equal(fib(40), 331160281);
    const cammini = (r, c) => r && c ? cammini(r - 1, c) + cammini(r, c - 1) : 1; assert.equal(cammini(3, 3), 20); assert.equal(3 * 4 ** 13, 201326592);
    assert.ok(3 * (4 / 3) ** 12 < 100 && 3 * (4 / 3) ** 13 > 100); let area = 1; for (let k = 1; k < 80; k++) area += 3 * 4 ** (k - 1) / 9 ** k; vicino(area, 8 / 5);
});
test('automi: letture e stati minimi delle lezioni 1, 2 e 3', () => {
    assert.equal(stato(automa(ESEMPI.tornello), '1100'), 'chiuso aperto aperto chiuso chiuso'); assert.equal(stato(automa(ESEMPI.tornello), '10110100'), 'chiuso aperto chiuso aperto aperto chiuso aperto chiuso chiuso');
    assert.equal(stato(automa(ESEMPI.tre), '1101'), 'r0 r1 r0 r0 r1'); const resti = m => A({ alfabeto: '01', finali: ['r0'], delta: Object.fromEntries(Array.from({ length: m }, (_, r) => ['r' + r, { 0: 'r' + 2 * r % m, 1: 'r' + (2 * r + 1) % m }])) });
    assert.equal(stato(resti(5), '11001'), 'r0 r1 r3 r1 r2 r0'); assert.equal(minimizza(resti(4)).stati.length, 3); assert.equal(minimizza(resti(5)).stati.length, 5);
    assert.equal(determinizza(terzultimo).stati.length, 8); assert.equal(minimizza(terzultimo).stati.length, 8); for (const w of parole('01', 9)) assert.equal(accetta(terzultimo, w), w.at(-3) === '1');
    const uguali = A({ alfabeto: 'ab', finali: ['I', 'aa', 'bb'], delta: { I: { a: 'aa', b: 'bb' }, aa: { a: 'aa', b: 'ab' }, ab: { a: 'aa', b: 'ab' }, bb: { a: 'ba', b: 'bb' }, ba: { a: 'ba', b: 'bb' } } }), conta = (w, p) => [...w].filter((_, i) => w.startsWith(p, i)).length;
    assert.equal(minimizza(uguali).stati.length, 5); assert.equal(stato(uguali, 'abbab'), 'I aa ab ab aa ab'); for (const w of parole('ab', 10)) assert.equal(accetta(uguali, w), conta(w, 'ab') === conta(w, 'ba'));
    const fermate = A({ alfabeto: 'ab', finali: ['ps'], delta: { pn: { a: 'dn', b: 'ps' }, ps: { a: 'dn', b: 'ps' }, dn: { a: 'pn', b: 'ds' }, ds: { a: 'pn', b: 'ds' } } }); assert.equal(minimizza(fermate).stati.length, 3);
    // Lo scambio degli stati finali in un automa non deterministico: la parola 1 resta accettata.
    const uno = f => A({ alfabeto: '01', finali: [f], delta: { p: { 0: 'p', 1: ['p', 'q'] }, q: {} } }); assert.ok(accetta(uno('q'), '1') && accetta(uno('p'), '1'));
});
test('automi al lavoro: ricerca, numeri, semaforo e orari della lezione 4', () => {
    const cerca = p => A({ alfabeto: 'ab', finali: ['q' + p.length], delta: Object.fromEntries(Array.from({ length: p.length + 1 }, (_, k) => ['q' + k, Object.fromEntries([...'ab'].map(c => { const t = p.slice(0, k) + c; let m = Math.min(p.length, k + 1); while (!t.endsWith(p.slice(0, m))) m--; return [c, 'q' + m]; }))])) });
    assert.equal(stato(cerca('aba'), 'ababa'), 'q0 q1 q2 q3 q2 q3'); assert.equal(stato(cerca('abab'), 'abababab'), 'q0 q1 q2 q3 q4 q3 q4 q3 q4'); assert.equal(stato(cerca('aab'), 'aaab'), 'q0 q1 q2 q2 q3'); assert.equal(stato(cerca('aaa'), 'aaaaa'), 'q0 q1 q2 q3 q3 q3');
    // L'automa scritto nella lezione è quello costruito qui.
    const nella = JSON.parse(/^::: laboratorio automi\n(\{.*\})$/m.exec(testo('automi-4.md'))[1]).automa; assert.deepEqual(A(nella), cerca('aba'));
    const numeri = A(JSON.parse([...testo('automi-4.md').matchAll(/^::: laboratorio automi\n(\{.*\})$/gm)][1][1]).automa); assert.deepEqual(['-9.9', '9.', '.9', '--9', '99', '-'].map(w => accetta(numeri, w)), [true, false, false, false, true, false]);
    const semaforo = A({ alfabeto: 'tp', finali: ['V'], delta: { V: { t: 'V', p: 'G' }, G: { t: 'R', p: 'G' }, R: { t: 'V', p: 'R' } } }); assert.equal(stato(semaforo, 'ttppt'), 'V V V G G R');
    const orario = /^([01][0-9]|2[0-3]):[0-5][0-9]$/; let n = 0; for (let a = 0; a < 10000; a++) { const s = String(a).padStart(4, '0'); if (orario.test(s.slice(0, 2) + ':' + s.slice(2))) n++; } assert.equal(n, 1440); assert.equal(Math.round(3e9 / 4 ** 10), 2861); assert.ok(4 ** 15 < 3e9 && 4 ** 16 > 3e9);
});
test('qubit: porte come rotazioni, proiezioni e circuiti delle quattro lezioni', () => {
    const da = (t, f) => { const [a, b] = ampiezze(t, f); return { n: 1, re: Float64Array.of(a.re, b.re), im: Float64Array.of(a.im, b.im) }; }, p0 = t => probabilita(finale(daTesto(1, t)))[0], g = Math.PI / 180;
    for (let k = 0; k < 60; k++) { const t = Math.PI * ((k * .618) % 1), f = 2 * Math.PI * ((k * .414) % 1), v = vettore(t, f); vicino(Math.hypot(...v), 1); assert.ok(Math.hypot(...proietta(v)) <= 1 + 1e-9); bloch(da(t, f), 0).forEach((x, i) => vicino(x, v[i], 'punto', 1e-12)); for (const [p, giro] of Object.entries(GIRI)) { const w = ruota(v, ...giro); bloch(applica(da(t, f), { p, su: [0], con: [] }), 0).forEach((x, i) => vicino(x, w[i], p, 1e-12)); const q = angoli(w); vettore(q.t, q.f).forEach((x, i) => vicino(x, w[i], 'andata e ritorno', 1e-7)); } }
    vicino(p0('H 0; H 0'), 1); vicino(p0('H 0; Z 0; H 0'), 0); vicino(p0('H 0; T 0; H 0'), Math.cos(Math.PI / 8) ** 2); vicino(p0('H 0; P(pi/3) 0; H 0'), .75); vicino(p0('H 0; P(pi/2) 0; H 0'), .5);
    assert.deepEqual(stati(daTesto(1, 'H 0; T 0; H 0')).map(s => bloch(s, 0).map(x => +x.toFixed(4) + 0)), [[0, 0, 1], [1, 0, 0], [.7071, .7071, 0], [0, -.7071, .7071]]);
    vicino(probabilitaLungo(vettore(60 * g, 0), ASSI.x.n), .933, 'lungo x', 5e-4); vicino(probabilitaLungo(vettore(60 * g, 0), ASSI.z.n), .75); vicino(probabilitaLungo(vettore(120 * g, 0), ASSI.z.n), .25);
    // Misurare lungo y con S† e H; la catena di misure; la tomografia.
    for (const [t, f] of [[1, 2], [.4, 5], [2.5, .3]]) vicino(probabilita(applica(applica(da(t, f), { p: 'Sdg', su: [0], con: [] }), { p: 'H', su: [0], con: [] }))[0], probabilitaLungo(vettore(t, f), ASSI.y.n));
    for (const [n, p] of [[1, 0], [2, .25], [3, 27 / 64], [90, .973]]) vicino(Math.cos(Math.PI / 2 / n) ** (2 * n), p, 'catena', 5e-4);
    const m = [810, 801, 752].map(k => 2 * k / 1000 - 1), l = Math.hypot(...m), q = angoli(m.map(x => x / l)); vicino(l, 1.0004, '', 5e-5); vicino(q.t / g, 59.7, 'θ', .06); vicino(q.f / g, 44.2, 'φ', .06);
    vicino(1e-3 / Math.PI, 3.2e-4, 'cesio', 2e-6); vicino(1e-3 / Math.PI / 9192631770, 3.5e-14, '', 5e-16); assert.equal(cx.modulo({ re: 0, im: .8 }) ** 2 < .6401, true);
});
test('algebra lineare: i sistemi delle lezioni, risolti dal laboratorio', () => {
    for (const [f, x] of [['sistemi-lineari-1.md', [2, 1]], ['sistemi-lineari-3.md', [3, 4, 2]], ['spazi-basi-e-dimensione-2.md', [8, 6, 1]], ['spazi-basi-e-dimensione-4.md', [2, -1, 2]]]) assert.deepEqual(ultima(lab(f, 'gauss').matrice), x, f);
    const M = fine(lab('matrici-e-determinanti-3.md', 'gauss').matrice).map(r => r.slice(2).map(x => x.p / x.q)); assert.deepEqual(M, [[3, -1], [-5, 2]]);
    const r = ridotta(lab('spazi-basi-e-dimensione-3.md', 'gauss')); assert.equal(r.rango, 2); assert.deepEqual(r.gradini.map(g => g.j), [0, 2]); assert.equal(ridotta(lab('sistemi-lineari-2.md', 'gauss')).libere, 2);
});
test('algebra lineare: determinanti, autovalori e valori singolari detti nelle lezioni', () => {
    const di = (f, k = 0) => lab(f + '.md', 'trasformazioni', k).matrice, circa = (l, m, e = .006) => l.forEach((x, i) => vicino(x, m[i], '', e)), valori = M => autovalori2(M).valori.map(z => z.re);
    assert.equal(mat.det(di('matrici-e-determinanti-4')), 11); assert.equal(mat.det([[4, 5], [1, 4]]), 11); assert.equal(mat.det(di('applicazioni-lineari-2')), 0);
    circa(singolari(di('decomposizione-ai-valori-singolari-1')).sigma, [(1 + Math.sqrt(5)) / 2, (Math.sqrt(5) - 1) / 2], 1e-9); circa(singolari(di('decomposizione-ai-valori-singolari-2')).sigma, [3.81, 1.57]); const s = singolari(di('decomposizione-ai-valori-singolari-4')).sigma; circa(s, [5.05, .05]); vicino(s[0] / s[1], 102, '', .05);
    circa(singolari([[3, 0], [4, 5]]).sigma, [3 * Math.sqrt(5), Math.sqrt(5)], 1e-9); circa(valori(di('teorema-spettrale-e-forme-quadratiche-2')), [6, 1], 1e-9); circa(valori(di('teorema-spettrale-e-forme-quadratiche-4')), [3, 1], 1e-9);
    assert.deepEqual([[[1, 2], [2, 1]], [[1, 1], [1, 1]], [[2, 1], [1, 3]], [[-1, 2], [2, -5]], [[-1, 1], [1, -1]], [[0, 0], [0, 0]]].map(tipoForma), ['indefinita', 'semipositiva', 'positiva', 'negativa', 'seminegativa', 'nulla']);
});
test('algebra lineare: rette dei minimi quadrati e proiezioni', () => {
    const quattro = lab('ortogonalita-e-minimi-quadrati-3.md', 'minimi').punti, m = migliore(quattro), S = l => scarti(quattro, l).reduce((t, x) => t + x * x, 0); vicino(m.retta[0], 0); vicino(m.retta[1], 1.1); vicino(S(m.retta), 2.7); vicino(S([-1 / 3, 4 / 3]), 3.22, '', .005); vicino(S([0, 1]), 3); vicino(S([2.75, 0]), 8.75);
    const e = migliore(lab('ortogonalita-e-minimi-quadrati-4.md', 'minimi').punti).retta; vicino(e[0], 2.6); vicino(e[1], .2); const t = migliore([[0, 2], [10, 12], [20, 21], [30, 33], [40, 42]]).retta; vicino(t[0], 1.8); vicino(t[1], 1.01);
    for (const [f, x] of [['ortogonalita-e-minimi-quadrati-1.md', 1], ['ortogonalita-e-minimi-quadrati-2.md', .84], ['decomposizione-ai-valori-singolari-3.md', 1]]) { const { a, b } = lab(f, 'minimi'); vicino((a[0] * b[0] + a[1] * b[1]) / (a[0] ** 2 + a[1] ** 2), x, f); }
    // La somma degli scarti e quella pesata con x si annullano insieme.
    const r = scarti(quattro, m.retta); vicino(r.reduce((a, x) => a + x, 0), 0); vicino(r.reduce((a, x, i) => a + x * quattro[i][0], 0), 0);
});
