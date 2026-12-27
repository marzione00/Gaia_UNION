// Le lezioni di logica e matematica discreta (3.8.0): ogni laboratorio si apre con dati sensati, e i numeri detti nel testo
// tornano con il motore.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
    assegnazioni,
    binomiale,
    cammino,
    chiusa,
    cinese,
    classi,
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
    inverso,
    inversoIn,
    kruskal,
    laterali,
    leggiFormula,
    leggiGrafo,
    lettere,
    natura,
    numeroCromatico,
    ordine,
    potenza,
    potenze,
    quantifica,
    ricorri,
    struttura,
    valuta,
    visita,
    zone
} from '../../src/frontiera/discreta.js';
import { elemento, posto } from '../../src/frontiera/laboratori/gruppi/simmetrie.js';
import { DI_DISCRETA, REGOLE } from './aiuti-discreta.mjs';

const cartella = new URL('../../content/frontiera/lezioni/', import.meta.url),
    lezioni = fs.readdirSync(cartella).filter(f => f.endsWith('.md')),
    testo = f => fs.readFileSync(new URL(f, cartella), 'utf8'),
    vicino = (a, b, nota = '', e = 1e-9) => assert.ok(Math.abs(a - b) <= e, `${nota}: ${a} e ${b}`),
    F = leggiFormula;

/** Le configurazioni che un laboratorio apre, una per scelta: ciò che cambia da una all'altra non si eredita, come in
 * quadro.js. */
function varianti(c) {
    const scelte = (c.scelte || []).filter(s => typeof s === 'object'),
        proprie = new Set(scelte.flatMap(Object.keys)),
        comune = Object.fromEntries(Object.entries(c).filter(([voce]) => !proprie.has(voce)));
    return scelte.length ? scelte.map(s => ({ ...comune, ...s })) : [c];
}
/** Le scelte del laboratorio di una lezione, per nome. */
function esempi(lezione, id, quale = 0) {
    const righe = [...testo(`${lezione}.md`).matchAll(new RegExp(`^::: laboratorio ${id}\\n(\\{.*\\})$`, 'gm'))];
    return varianti(JSON.parse(righe[quale][1]));
}

test('i laboratori di matematica discreta si aprono con ogni loro configurazione', () => {
    let quanti = 0;
    for (const f of lezioni)
        for (const [, id, riga] of testo(f).matchAll(/^::: laboratorio (\w+)\n(\{.*\})$/gm)) {
            if (!DI_DISCRETA.includes(id)) continue;
            for (const c of varianti(JSON.parse(riga)))
                try {
                    REGOLE[id](c);
                    quanti++;
                } catch (errore) {
                    assert.fail(`${f}, ${id} ${JSON.stringify(c).slice(0, 160)}: ${errore.message}`);
                }
        }
    assert.ok(quanti >= 90, `${quanti} configurazioni`);
});

test('logica: ragionamenti validi e no, tecniche equivalenti, isole di furfanti', () => {
    const segue = ({ formule }) => !controesempi(formule.slice(0, -1).map(F), F(formule.at(-1))).length;
    assert.deepEqual(esempi('logica-1', 'verita').map(segue), [true, false, true, false]);
    const uguali = ({ formule: [f, g] }) => !differenze(F(f), F(g)).length;
    assert.deepEqual(esempi('logica-3', 'verita').map(uguali), [true, true, true, false]);
    assert.deepEqual(esempi('insiemi-e-relazioni-1', 'verita').map(uguali), [true, true, false, true]);
    const [uno, stesso, furfante, tutte] = esempi('logica-4', 'verita').map(({ formule: [f] }) => F(f)),
        modelli = f => assegnazioni(lettere(f)).filter(v => valuta(f, v));
    assert.deepEqual(modelli(uno), [{ a: true, b: false }]);
    assert.ok(modelli(stesso).every(v => v.b));
    assert.equal(natura(furfante), false);
    assert.equal(modelli(tutte).length, 1);
    // tre esami in conflitto a due a due non stanno in due giornate
    assert.deepEqual(modelli(F('((m | f) & (!m | !f)) & ((f | i) & (!f | !i)) & ((m | i) & (!m | !i))')), []);
});

test('insiemi e relazioni: chiavi, classi, ordini, funzioni', () => {
    const [ciascuna, passe, chiusa1] = esempi('logica-2', 'relazioni').map(c => quantifica(daRighe(c.righe)));
    assert.deepEqual([ciascuna.ogniX.vera, ciascuna.unY.vera], [true, false]);
    assert.deepEqual([passe.ogniX.vera, passe.unY.vera], [true, true]);
    assert.equal(chiusa1.ogniX.vera, false);
    const [schede, resti, minore] = esempi('insiemi-e-relazioni-2', 'relazioni').map(c => daRighe(c.righe));
    assert.equal(diEquivalenza(schede), false);
    assert.ok(diEquivalenza(resti) && classi(resti).length === 3);
    assert.ok(diOrdine(minore));
    const f = esempi('insiemi-e-relazioni-2', 'relazioni', 1).map(c => frecce(daRighe(c.righe)));
    assert.deepEqual(
        f.map(x => [x.iniettiva, x.suriettiva]),
        [
            [false, false],
            [true, true],
            [false, true],
            [true, false]
        ]
    );
    // nessuna delle funzioni dalle parti copre tutte le parti: è il teorema di Cantor
    for (const c of esempi('insiemi-e-relazioni-3', 'relazioni').slice(1))
        assert.equal(frecce(daRighe(c.righe)).suriettiva, false);
    assert.ok(diOrdine(daRighe(esempi('insiemi-e-relazioni-4', 'relazioni')[1].righe)), 'i divisori di 12');
});

test('ricorrenze: i termini e le formule dette nelle lezioni', () => {
    const [due, tre, sole] = esempi('induzione-e-ricorrenze-2', 'ricorrenze').map(c => ricorri(c, 8));
    due.forEach((v, n) => assert.equal(v, 2 ** n + 3 ** n));
    tre.forEach((v, n) => assert.equal(v, 2 ** (n + 1)));
    sole.forEach((v, n) => assert.equal(v, 3 ** n));
    assert.deepEqual(ricorri({ p: 1, q: -1, inizio: [1, 1] }, 8), [1, 1, 0, -1, -1, 0, 1, 1]);
    ricorri({ p: 2, q: 8, inizio: [1, 8] }, 12).forEach((v, n) => vicino(v, (5 * 4 ** n - 2 * (-2) ** n) / 3));
    ricorri({ p: 6, q: -9, inizio: [1, 9] }, 10).forEach((v, n) => assert.equal(v, (1 + 2 * n) * 3 ** n));
    assert.deepEqual(ricorri({ p: 2, q: 1, inizio: [1, 2] }, 5), [1, 2, 5, 12, 29]);
    ricorri({ p: 1, q: 2, inizio: [1, 1] }, 11).forEach((v, n) => assert.equal(v, (2 ** (n + 1) + (-1) ** n) / 3));
    vicino(ricorri({ p: 0.8, c: 30, inizio: [50] }, 6).at(-1), 117.2, 'la vasca', 0.05);
    assert.ok(chiusa({ p: 1, q: 1, inizio: [0, 1] }));
});

test('contare: percorsi, primi fino a cento, linguaggi, password', () => {
    assert.equal(binomiale(12, 5), 792);
    assert.equal(binomiale(6, 2) * binomiale(6, 3), 300);
    assert.equal(binomiale(90, 2), 4005);
    const [A, B, C, AB, AC, BC, ABC] = esempi('combinatoria-3', 'contare')[1].quanti,
        z = zone({ A, B, C, AB, AC, BC, ABC });
    assert.ok(z.possibile);
    assert.equal(z.unione, z.soloA + z.soloB + z.soloC + z.soloAB + z.soloAC + z.soloBC + z.ABC);
    const cento = Array.from({ length: 100 }, (_, k) => k + 1);
    assert.equal(cento.filter(k => [2, 3, 5, 7].some(d => k % d === 0)).length, 78);
    assert.equal(cento.filter(k => k > 1 && cento.every(d => d === 1 || d >= k || k % d)).length, 25);
    const ammesse = 62 ** 8 - 2 * 36 ** 8 - 52 ** 8 + 10 ** 8 + 2 * 26 ** 8;
    vicino(ammesse / 62 ** 8, 0.73, 'password ammesse', 5e-3);
});

test('orologi: Euclide, inversi, potenze, Sunzi, RSA', () => {
    const alla = (a, k, n) => potenza(a, k, n).valore;
    const e = euclide(240, 46);
    assert.deepEqual([e.d, e.passi.length], [2, 5]);
    assert.equal(47 * 46 - 9 * 240, 2);
    assert.equal(inverso(17, 43), 38);
    assert.equal(alla(7, 222, 100), 49);
    assert.deepEqual([fi(12), fi(35), fi(1000), fi(100)], [4, 24, 400, 40]);
    const sunzi = [
            [2, 3],
            [3, 5],
            [2, 7]
        ],
        uova = [
            [1, 3],
            [2, 4],
            [3, 5]
        ];
    assert.deepEqual(cinese(sunzi), { x: 23, N: 105 });
    assert.deepEqual(cinese(uova), { x: 58, N: 60 });
    assert.deepEqual([inverso(3, 40), alla(7, 3, 55), alla(13, 27, 55)], [27, 13, 7]);
    assert.deepEqual([inverso(7, 20), alla(5, 7, 33), alla(14, 3, 33)], [3, 14, 5]);
    assert.deepEqual([ordine(5, 23), ordine(2, 23), ordine(3, 43), ordine(5, 97)], [22, 11, 42, 96]);
    assert.deepEqual([alla(5, 9, 23), alla(5, 14, 23), alla(11, 14, 23), alla(13, 9, 23)], [11, 13, 3, 3]);
});

test('gruppi: le mosse sul poligono sono le stesse del gruppo, e le tabelle dicono ciò che dice il testo', () => {
    for (const n of [3, 4, 6]) {
        let parole = [[]];
        for (let k = 0; k < 6; k++) parole = parole.flatMap(p => [p, [...p, 'r'], [...p, 's']]);
        const posti = {};
        for (const p of parole) {
            const dove = Array.from({ length: n }, (_, v) => posto(n, p, v)).join('');
            posti[elemento(n, p)] ??= dove;
            assert.equal(dove, posti[elemento(n, p)], `${p.join('')} nel poligono di ${n} lati`);
        }
        assert.equal(new Set(Object.values(posti)).size, 2 * n);
    }
    assert.equal(elemento(4, [...'rsrrsr']), 0);
    const D4 = struttura('D4'),
        sottogruppi = new Set(
            Array.from({ length: 64 }, (_, k) => [k % 8, k >> 3]).map(g =>
                [...generato(D4, g)].sort((a, b) => a - b).join(' ')
            )
        );
    assert.equal(sottogruppi.size, 10);
    assert.equal(laterali(D4, generato(D4, [4])).length, 4);
    const F8 = struttura('F8*');
    assert.deepEqual(
        potenze(F8, 1).map(k => F8.sigle[k]),
        ['010', '100', '011', '110', '111', '101', '001']
    );
    assert.equal(F8.sigle[inversoIn(F8, F8.sigle.indexOf('110'))], '011');
    assert.equal(ordine(2, 13), 12);
});

test('grafi: ponti, casetta, alberi, visite, colori, strade', () => {
    const G = (lezione, quale = 0) => esempi(lezione, 'grafi', quale).map(leggiGrafo),
        nomi = (g, l) => l.map(k => g.nomi[k]).join(''),
        archi = (g, l) => l.map(k => g.nomi[g.archi[k].a] + g.nomi[g.archi[k].b]).join(' ');
    const [sette, otto, casetta] = G('grafi-e-alberi-1');
    assert.deepEqual([gradi(sette), euleriano(sette).via], [[5, 3, 3, 3], null]);
    assert.equal(nomi(otto, euleriano(otto).dispari), 'AD');
    assert.equal(nomi(casetta, euleriano(casetta).dispari), 'PQ');
    assert.equal(euleriano(casetta).via.length, 9);
    const [sei, altri] = G('grafi-e-alberi-2').map(g => kruskal(g).at(-1));
    assert.deepEqual([sei.costo, sei.presi.length, sei.scartati.length], [13, 5, 1]);
    assert.deepEqual([altri.presi.length, altri.scartati.length], [5, 3]);
    const [citta, isole] = G('grafi-e-alberi-3');
    const larga = visita(citta, 0, 'ampiezza').at(-1);
    assert.equal(nomi(citta, larga.ordine), 'ABCDEFGH');
    assert.deepEqual(larga.distanza, [0, 1, 1, 2, 2, 2, 3, 3]);
    assert.equal(archi(citta, larga.albero), 'AB AC BD BE CF DG FH');
    assert.equal(visita(citta, 0, 'profondita').at(-1).albero.length, 7);
    assert.equal(componenti(isole).length, 2);
    const [esami, coppie] = G('grafi-e-alberi-3', 1),
        usati = (g, fila) => Math.max(...colora(g, fila).at(-1).colori) + 1,
        perGrado = g => g.nomi.map((_, k) => k).sort((a, b) => gradi(g)[b] - gradi(g)[a] || a - b);
    assert.deepEqual([usati(esami), usati(esami, perGrado(esami)), numeroCromatico(esami).quanti], [4, 3, 3]);
    assert.deepEqual([usati(coppie), usati(coppie, perGrado(coppie)), numeroCromatico(coppie).quanti], [3, 3, 2]);
    const viaggi = G('grafi-e-alberi-4').map(g => {
        const p = dijkstra(g, 0).at(-1);
        return [p.distanza[7], archi(g, cammino(g, p.padre, 7))];
    });
    assert.deepEqual(viaggi, [
        [23, 'AC CD DE EG GH'],
        [24, 'AC CD DF FH'],
        [31, 'AC CF FH']
    ]);
});
