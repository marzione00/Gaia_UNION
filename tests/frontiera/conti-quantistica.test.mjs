// Le lezioni sui fondamenti quantistici (3.16.0): ogni laboratorio si apre con dati sensati, e i numeri detti nel testo
// tornano, ricalcolati con il motore oppure con un conto diverso scritto qui.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as Q from '../../src/frontiera/quantistica.js';
import { vettore } from '../../src/frontiera/bloch.js';
import { daTesto, finale, probabilita } from '../../src/frontiera/circuiti.js';
import { ARRIVI, nitidezza } from '../../src/frontiera/laboratori/fenditure/schermo.js';
import { inPiano } from '../../src/frontiera/laboratori/grandezze/piatto.js';
import { completa, DI_QUANTISTICA, REGOLE } from './aiuti-quantistica.mjs';

const cartelle = ['../../content/frontiera/lezioni/', '../../lingue/en/contenuti/frontiera/lezioni/'].map(
        c => new URL(c, import.meta.url)
    ),
    testo = (f, c = cartelle[0]) => fs.readFileSync(new URL(f, c), 'utf8'),
    LABORATORIO = /^::: laboratorio (\w+)\n(\{.*\})$/gm,
    vicino = (a, b, e = 0.006, nota = '') => assert.ok(Math.abs(a - b) <= e, `${nota}: ${a}, atteso ${b}`),
    vicini = (a, b, e = 0.006, nota = '') => {
        assert.equal(a.length, b.length, nota);
        a.forEach((x, i) => vicino(x, b[i], e, `${nota} ${i}`));
    },
    gradi = g => (g * Math.PI) / 180,
    H = 6.62607015e-34,
    ELETTRONE = 9.1093837e-31,
    VOLT = 1.602176634e-19;
/** La configurazione del laboratorio di una lezione, completa dei valori predefiniti. */
const esempio = (lezione, quale = 0) => {
    const [, id, riga] = [...testo(`${lezione}.md`).matchAll(LABORATORIO)].filter(([, id]) =>
        DI_QUANTISTICA.includes(id)
    )[quale];
    return completa(id, JSON.parse(riga));
};

test('i laboratori sui fondamenti si aprono con ogni loro configurazione, nelle due lingue', () => {
    let blocchi = 0;
    for (const c of cartelle)
        for (const f of fs.readdirSync(c).filter(f => f.endsWith('.md')))
            for (const [, id, riga] of testo(f, c).matchAll(LABORATORIO)) {
                if (!DI_QUANTISTICA.includes(id)) continue;
                blocchi++;
                try {
                    REGOLE[id](JSON.parse(riga));
                } catch (errore) {
                    assert.fail(`${f}, ${id} ${riga.slice(0, 160)}: ${errore.message}`);
                }
            }
    assert.equal(blocchi, 2 * 18);
});

test('strade 1: le frange dell’esperimento, gli arrivi nel buio, un elettrone alla volta', () => {
    const { aperte, distanza, onda, seme } = esempio('doppia-fenditura-e-ampiezze-1'),
        A = { ...Q.APPARATO, distanza, onda };
    vicino(Q.frangia(A), 44.1, 0.05);
    vicino(Q.frangia({ ...A, onda: 100 }), 88.2, 0.05);
    vicino(Q.frangia({ ...A, distanza: 120 }), 100, 1e-9);
    vicini([Q.arrivo(A, 22, { aperte: 'sinistra' }), Q.arrivo(A, 22, { aperte })], [0.96, 0], 0.003);
    vicini([Q.arrivo(A, 0, { aperte: 'destra' }), Q.arrivo(A, 0, { aperte })], [1, 4], 1e-12);
    // gli arrivi a meno di tre micrometri dai due primi punti bui
    const buio = Q.frangia(A) / 2,
        nelBuio = come =>
            Q.pioggia(A, ARRIVI.at(-1), { meta: 150, seme, ...come }).filter(x => Math.abs(Math.abs(x) - buio) < 3)
                .length;
    assert.deepEqual([nelBuio({ aperte }), nelBuio({ aperte: 'destra' })], [12, 314]);
    const v = Math.sqrt((2 * 600 * VOLT) / ELETTRONE);
    vicini([v / 1e7, (H / (ELETTRONE * v)) * 1e12, (0.24 / v) * 1e9], [1.45, 50, 17], 0.5);
    vicino((H / (0.058 * 30)) * 1e34, 3.8, 0.05);
});

test('strade 2: frecce chiuse, la tabella dei massimi, la bolla, il disco', () => {
    const P = (n, g) => Q.frecce(n, gradi(g)).probabilita;
    vicini([P(3, 120), P(8, 45), P(4, 90), P(8, 90), P(2, 180)], [0, 0, 0, 0, 0], 1e-12);
    vicini([P(2, 45), P(2, 90), P(4, 45)], [0.854, 0.5, 0.427], 6e-4);
    assert.ok(esempio('doppia-fenditura-e-ampiezze-2').strade === 3);
    const torna = (e, onda) => 4 * 0.02 * Math.sin((2 * Math.PI * 1.33 * e) / onda) ** 2;
    vicini([torna(550 / 5.32, 550), torna(550 / 2.66, 550), torna(0, 550)], [0.08, 0, 0], 1e-12);
    vicini(
        [Math.asin(650 / 1600), Math.asin(450 / 1600)].map(a => (a * 180) / Math.PI),
        [24, 16],
        0.5
    );
    vicini([(2 * (3 / 4) * 1) / 4, Math.sin(gradi(60)) ** 2], [3 / 8, 3 / 4], 1e-12);
});

test('strade 3: uscite, ostacoli, il prezzo di sapere, un’onda che muove lo spazio', () => {
    const { fase } = esempio('doppia-fenditura-e-ampiezze-3');
    vicini(Q.interferometro(gradi(fase)).uscite, [1, 0], 1e-12);
    for (const chiusa of ['alta', 'bassa'])
        vicini(Q.interferometro(gradi(75), { chiusa }).uscite, [0.25, 0.25], 1e-12, chiusa);
    vicini(Q.interferometro(gradi(120)).uscite, [0.25, 0.75], 1e-12);
    vicini([nitidezza(0.6), nitidezza(0.8), nitidezza(0.5)], [0.8, 0.6, 0.866], 6e-4);
    // la conoscenza K è il vantaggio della misura migliore sui due segni
    for (const g of [30, 45, 80]) {
        const K = 1 - 2 * Q.minimo(g, 0.5).errore;
        vicino(K * K + Math.cos(gradi(g)) ** 2, 1, 1e-12, `segni a ${g}°`);
    }
    const onda = (2 * Math.PI * 300 * 4000 * 1e-21) / 1064e-9;
    vicini([onda * 1e9, 1 / onda ** 2 / 1e16], [7.1, 2], 0.06);
    vicini([(44 * 633e-9) / 0.1 / 1e-4, 50000 / 633, Math.log(2) / -Math.log(0.99)], [2.79, 79, 69], 0.06);
});

test('strade 4: oggetti trovati intatti, la gomma, le molecole', () => {
    const T = n => Q.interroga(n).trovato;
    vicini([T(6), T(24), T(60), T(20), T(4)], [0.66, 0.9, 0.96, 0.884, 0.53], 0.005);
    assert.ok(T(23) < 0.9 && T(24) > 0.9);
    for (const n of [2, 6, 50, 248]) assert.ok(1 - T(n) <= Math.PI ** 2 / (4 * n));
    assert.equal(esempio('doppia-fenditura-e-ampiezze-4').giri, 6);
    // un fotone, un detonatore buono: scoppio, A, B
    const { uscite, persa } = Q.interferometro(0, { chiusa: 'bassa' });
    vicini([persa, ...uscite], [0.5, 0.25, 0.25], 1e-12);
    vicino(uscite[1] / (uscite[1] + persa), 1 / 3, 1e-12);
    const u = 1.66053907e-27;
    vicini([Q.ondaDi(25000 * u, 300) * 1000, Q.ondaDi(720 * u, 220)], [53, 2.5], 0.3);
    vicino(0.999 ** 247, 0.78, 0.005);
});

test('misura 1: i due mucchi, gli ordini, i segni che restano', () => {
    const c = esempio('misura-e-regola-di-born-1'),
        stato = finale(daTesto(c.qubit, c.porte));
    vicini(probabilita(stato), [0.375, 0.125, 0.125, 0.375], 1e-9);
    const [, uno] = Q.misuraUno(stato, c.quale);
    vicino(uno.p, 0.5, 1e-9);
    vicino(Q.misuraUno(uno.stato, 0)[1].p, 0.75, 1e-9);
    // la risposta è stabile, e il mucchio conserva il segno
    vicino(Q.misuraUno(uno.stato, 1)[1].p, 1, 1e-9);
    const segni = finale(daTesto(2, 'H 1; H 0; CZ 1 0')),
        dopo = Q.misuraUno(segni, 1)[1].stato;
    vicino(dopo.re[2] * dopo.re[3], -0.5, 1e-9);
});

test('misura 2: filtri in fila, due basi, la parità', () => {
    const { stato, filtri } = esempio('misura-e-regola-di-born-2'),
        fine = f => Q.attraverso(stato, f);
    vicini([fine(filtri), fine([45, 90]), fine([90]), fine([20, 40, 60, 90])], [0.42, 0.25, 0, 0.516], 0.003);
    const pari = n => fine(Array.from({ length: n }, (_, k) => (90 * (k + 1)) / n));
    assert.ok(pari(23) < 0.9 && pari(24) > 0.9);
    vicini([1.4 ** 2 / 2, 0.2 ** 2 / 2, 9 / 10], [0.98, 0.02, 0.9], 1e-12);
});

test('misura 3: il limite, le risposte sicure, le copie insieme o una per volta', () => {
    const { apertura, asse } = esempio('misura-e-regola-di-born-3'),
        E = (g, q = 0.5) => Q.minimo(g, q).errore;
    vicino(Q.sbaglia(apertura, asse, 0.5), 0.25, 1e-12);
    vicini([E(20), E(45), E(60), E(30), E(45, 0.8)], [0.329, 0.146, 0.067, 0.25, 0.088], 6e-4);
    vicini([20, 45, 60, 30].map(Q.senzaErrori), [0.06, 0.293, 0.5, 0.134], 6e-4);
    const insieme = (g, n) => (1 - Math.sqrt(1 - Math.cos(gradi(g)) ** (2 * n))) / 2;
    vicino(insieme(45, 5), 0.008, 3e-4);
    assert.ok(insieme(20, 25) > 0.01 && insieme(20, 26) < 0.01);
    const p = E(45),
        voto = 10 * p ** 3 * (1 - p) ** 2 + 5 * p ** 4 * (1 - p) + p ** 5;
    vicino(voto, 0.025, 3e-4);
    vicino(1 - E(1), 0.509, 6e-4);
});

test('misura 4: la copia, il falsario, quante prove', () => {
    vicini([Q.copia(esempio('misura-e-regola-di-born-4').stato).somiglia, Q.copia(0).somiglia], [0.5, 1], 1e-12);
    vicino(Q.copia((Math.acos(0.6) * 180) / Math.PI).somiglia, 0.53, 0.001);
    vicino((5 / 8) ** 20 * 1e5, 8, 0.4);
    const vedere = (p, rischio) => Math.ceil(Math.log(rischio) / Math.log(1 - p));
    assert.deepEqual(
        [0.5, 0.25, 0.1, 0.01].map(p => vedere(p, 0.01)),
        [7, 17, 44, 459]
    );
    assert.deepEqual([vedere(0.25, 0.001), vedere(0.25, 1e-6), vedere(0.02, 0.05)], [25, 49, 149]);
    vicini(
        [0.5, 0.25, 0.1, 0.01].map(p => Q.quanteProve(p, 0.01)),
        [2500, 1875, 900, 99],
        1e-6
    );
});

test('grandezze 1 e 2: medie, deviazioni, la matrice del manuale', () => {
    const letture = (c, stato = c.stato) =>
        Q.letture({ m: c.m, r: inPiano(c.asse).map(v => c.scarto * v) }, inPiano(stato));
    const uno = letture(esempio('osservabili-e-autovalori-1'));
    vicini([uno.media, uno.quote[0], uno.devia], [0.5, 0.75, 0.866], 6e-4);
    vicini(
        [5, 20, 60].map(g => Math.sin(gradi(g)) ** 2),
        [0.0076, 0.117, 0.75],
        1e-4
    );
    const scomodo = Q.letture({ m: 2, r: [0, 0, 3] }, inPiano(20));
    vicini([scomodo.media, scomodo.devia, scomodo.quote[0]], [4.82, 1.03, 0.97], 0.005);

    const due = esempio('osservabili-e-autovalori-2'),
        manuale = Q.daMatrice(2, 1, 0, 0);
    vicini([manuale.m, ...manuale.r], [due.m, 1, 0, 1], 1e-12);
    vicini(
        [0, 180, 90].map(g => letture(due, g).media),
        [2, 0, 2],
        1e-9
    );
    vicini([...letture(due).valori, letture(due).quote[0], letture(due).devia], [2.414, -0.414, 0.854, 1], 6e-4);
    const complessa = Q.valoriDi(Q.daMatrice(1, 2, 1, 3)).valori;
    vicini(complessa, [4.449, -0.449], 6e-4);
});

test('grandezze 3: la terza risposta, il limite, i tre scarti', () => {
    const { stato, mezzo } = esempio('osservabili-e-autovalori-3'),
        smentita = (s, m) =>
            Q.storie(inPiano(s), [0, m, 0].map(inPiano))
                .filter(h => h.storia[0] !== h.storia[2])
                .reduce((t, h) => t + h.p, 0);
    vicini(
        [smentita(stato, mezzo), smentita(stato, 90), smentita(10, 45), smentita(80, 45)],
        [0.375, 0.5, 0.25, 0.25],
        1e-9
    );
    const [X, Y, Z] = [0, 1, 2].map(k => ({ m: 0, r: [0, 1, 2].map(j => +(j === k)) })),
        su = Q.incertezza(X, Y, [0, 0, 1]);
    vicini([su.prodotto, su.limite, Q.incertezza(X, Z, [0, 0, 1]).prodotto], [1, 1, 0], 1e-12);
    const n = vettore(1, 2);
    vicino(
        [X, Y, Z].reduce((s, G) => s + Q.letture(G, n).devia ** 2, 0),
        2,
        1e-12
    );
    const taglio = H / (4 * Math.PI),
        largo = 62e-9 / Math.sqrt(12);
    vicini([largo * 1e9, ((taglio / largo / (H / 50e-12)) * 0.24) / 1e-6], [17.9, 53], 0.5);
    vicino((taglio / 5e-11) ** 2 / (2 * ELETTRONE) / VOLT, 3.8, 0.05);
});

test('grandezze 4: spinte giuste e sbagliate, freddo, risonanza', () => {
    const { spinta, scarto, tempo } = esempio('osservabili-e-autovalori-4');
    vicino(spinta ** 2 / (spinta ** 2 + scarto ** 2), 0.31, 0.003);
    vicino(Q.spinto(spinta, scarto, tempo), 0.31, 0.005);
    vicini([Q.spinto(1, 0, 0.5), Q.spinto(1, 0, 1), Q.spinto(2, 0, 0.25 / 3)], [1, 0, 0.25], 1e-9);
    vicini([25 ** 2 / (25 ** 2 + 200 ** 2), Q.spinto(1, 0.8, 0.5)], [0.015, 0.5], 0.002);
    vicino(1 - Q.spinto(1, 0, 0.5 * 1.05), 0.006, 3e-4);
    const caldo = (H * 5e9) / 1.380649e-23;
    vicini([caldo, caldo / 0.02, Math.exp(-caldo / 0.02) * 1e6], [0.24, 12, 6], 0.2);
});

test('coppie 1 e 2: segni, fattori, legami, un filtro che concentra', () => {
    const norma = v => v.map(x => x / Math.hypot(...v)),
        L = v => Q.legame(norma(v));
    vicini([L([1, 1, 1, 1]).quanto, L([1, 1, 1, -1]).quanto, L([1, -1, 1, -1]).quanto], [0, 1, 0], 1e-12);
    const due = L(esempio('sistemi-composti-ed-entanglement-2').ampiezze);
    vicini([due.quanto, due.lunghezza, ...due.pesi], [0.857, 0.515, 0.758, 0.242], 6e-4);
    const { sinistra, destra } = Q.fattori(norma([2, 1, -2, -1]));
    vicini([Math.abs(sinistra[0] + sinistra[1]), Math.abs(destra[0] / destra[1])], [0, 2], 1e-9);
    vicino(L([2, 1, -1, -0.5]).quanto, 0, 1e-12);
    vicini([L([3, 0, 0, 1]).quanto, L([1, 2, 2, -4]).quanto, L([1, 2, 2, -4]).lunghezza], [0.6, 0.64, 0.768], 6e-4);
    vicini([L([1, 0, 0, 1]).quanto, 0.9 / 9 + 0.1], [1, 0.2], 1e-12);
});

test('coppie 3: l’accordo a sessanta gradi, tre angoli, una coppia meno legata', () => {
    const { stato, alfa, beta } = esempio('sistemi-composti-ed-entanglement-3'),
        uguali = (a, b, s = stato) => {
            const p = Q.esitiCoppia(s, a, b);
            return p[0] + p[3];
        };
    vicini([uguali(alfa, beta), uguali(20, 110), uguali(55, 145), uguali(0, 180)], [0.75, 0.5, 0.5, 0], 1e-9);
    vicini([1 - uguali(0, 90), 2 * (1 - uguali(0, 45))], [0.5, 0.293], 6e-4);
    assert.ok(1 - uguali(0, 120) > 2 * (1 - uguali(0, 60)));
    const piatta = [Math.sqrt(0.9), 0, 0, Math.sqrt(0.1)];
    vicini(
        [0, 90].map(g => Q.correlazione(Q.esitiCoppia(piatta, g, g))),
        [1, 0.6],
        1e-9
    );
    vicino((9 * 0.75 * 0.25) / (1 / 12) ** 2, 243, 1e-6);
});

test('coppie 4: il gioco, Delft, le tre luci', () => {
    const media = v => v.reduce((a, b) => a + +b, 0) / v.length,
        { angoli } = esempio('sistemi-composti-ed-entanglement-4');
    assert.ok(media(Q.vinceConCoppia(angoli)) < 0.75);
    vicini(Q.vinceConCoppia([0, 90, 45, -45]), [0.854, 0.854, 0.854, 0.854], 6e-4);
    vicini(Q.vinceConCoppia([0, 90, 0, 90]), [1, 0.5, 0.5, 0], 1e-12);
    assert.deepEqual(
        [1, 3].map(n => Q.STRATEGIE_GIOCO.filter(s => s.vinte === n).length),
        [8, 8]
    );
    assert.deepEqual(Q.vinceConAccordo([0, 0, 0, 1]), [true, false, true, true]);
    vicini([(4 + 2.42) / 8, (245 * (4 + 2.42)) / 8, Math.sqrt((245 * 3) / 16)], [0.803, 196.6, 6.8], 0.03);
    // le sessantaquattro liste di colori: una o tre prove, mai quattro
    const liste = Array.from({ length: 64 }, (_, k) =>
            Q.rispetta([0, 1, 2].map(j => [(k >> (2 * j)) & 1, (k >> (2 * j + 1)) & 1]))
        ),
        conta = liste.map(v => v.filter(Boolean).length);
    assert.deepEqual(
        [1, 2, 3, 4].map(n => conta.filter(c => c === n).length),
        [32, 0, 32, 0]
    );
    assert.equal(liste.filter(v => v[1] && v[2] && v[3]).length, 8);
});
