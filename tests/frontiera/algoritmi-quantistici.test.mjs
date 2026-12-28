// I conti degli algoritmi quantistici (3.18.0): scatole da interrogare, ricerca, trasformata di Fourier, stima di fase,
// periodo. Ogni formula si confronta con una strada diversa: il simulatore porta per porta, elenchi completi, somme dirette.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as Q from '../../src/frontiera/quantistica.js';
import { applica, base, circuito, daTesto, finale, probabilita } from '../../src/frontiera/circuiti.js';
import { generatore } from '../../src/frontiera/probabilita.js';

const vicino = (a, b, e = 1e-9, nota = '') => assert.ok(Math.abs(a - b) <= e, `${nota}: ${a}, atteso ${b}`),
    vicini = (a, b, e = 1e-9, nota = '') => {
        assert.equal(a.length, b.length, nota);
        [...a].forEach((x, i) => vicino(x, b[i], e, `${nota} ${i}`));
    },
    numeri = n => Array.from({ length: n }, (_, k) => k),
    fili = numeri,
    h = q => ({ p: 'H', con: [], su: [q] });

test('oracoli: le quattro funzioni di un bit, con una domanda sola', () => {
    for (const a of [0, 1])
        for (const b of [0, 1]) {
            const C = Q.deutsch(a, b),
                p = probabilita(finale(C));
            vicino(p[2] + p[3], a ^ b, 1e-12, `f = ${a}${b}`);
            // la scatola calcola davvero f
            const dentro = circuito(2, C.porte.slice(...C.scatola));
            assert.deepEqual(Q.destini(dentro), [a, 1 - a, 2 + b, 3 - b]);
        }
});

test('oracoli: la somma dei segni è ciò che fa il circuito', () => {
    const caso = generatore(4);
    for (let giro = 0; giro < 12; giro++) {
        const f = numeri(8).map(() => (caso() < 0.5 ? 0 : 1)),
            porte = [
                ...fili(3).map(h),
                ...numeri(8).flatMap(x => (f[x] ? Q.segnaUna(fili(3), x) : [])),
                ...fili(3).map(h)
            ],
            s = finale(circuito(3, porte)),
            a = Q.dopoLeH(f);
        vicini(s.re, a, 1e-12, f.join(''));
        vicini(s.im, numeri(8).fill(0), 1e-12);
        if (Q.naturaDi(f) === 'bilanciata') vicino(a[0], 0, 1e-12);
        if (Q.naturaDi(f) === 'costante') vicino(Math.abs(a[0]), 1, 1e-12);
    }
    assert.equal(Q.domandeCerte(3), 5);
    // tre ingressi diversi con la stessa risposta, contati uno per uno
    const f = [0, 1, 1, 0, 1, 0, 0, 1];
    let [uguali, tutte] = [0, 0];
    for (const x of numeri(8))
        for (const y of numeri(8))
            for (const z of numeri(8)) {
                if (x === y || y === z || x === z) continue;
                tutte++;
                uguali += f[x] === f[y] && f[y] === f[z];
            }
    vicino(Q.tutteUguali(3, 3), uguali / tutte, 1e-12);
});

test('oracoli: il numero segreto si legge in un colpo, e i CNOT rovesciati lo copiano', () => {
    for (const s of [0, 5, 11, 15]) {
        const p = probabilita(finale(Q.circuitoSegreto(4, s)));
        vicino(p[2 * s] + p[2 * s + 1], 1, 1e-12);
        const [dritti, rovesci] = [false, true].map(v => Q.circuitoSegreto(4, s, v).porte.filter(g => g.con.length)),
            tutte = fili(5).map(h);
        assert.ok(Q.uguali(circuito(5, dritti), circuito(5, [...tutte, ...rovesci, ...tutte])));
    }
});

test('oracoli: il periodo di Simon, le letture ammesse, il sistema modulo 2', () => {
    for (const [n, a] of [
        [3, 5],
        [4, 9],
        [4, 6]
    ]) {
        const f = Q.conPeriodo(n, a, 3);
        for (const x of numeri(2 ** n))
            assert.deepEqual(
                numeri(2 ** n).filter(y => f[y] === f[x]),
                [x, x ^ a].sort((u, v) => u - v)
            );
        const y = Q.letturePossibili(n, a);
        assert.equal(y.length, 2 ** (n - 1));
        assert.deepEqual(Q.candidati(n, y), [a]);
        assert.equal(Q.aGradini(y).length, n - 1);
        // la distribuzione delle letture, dalle ampiezze: la somma dei due segni di x e x ⊕ a
        for (const z of numeri(2 ** n)) {
            const p = (((-1) ** Q.paritaDi(z, 0) + (-1) ** Q.paritaDi(z, a)) / 2) ** 2 / 2 ** (n - 1);
            vicino(p, y.includes(z) ? 2 / 2 ** n : 0, 1e-12);
        }
    }
    // tutte le terne di letture per n = 3
    const y = Q.letturePossibili(3, 6);
    for (const quante of [2, 3]) {
        let bene = 0;
        const tutte = y.length ** quante;
        for (const k of numeri(tutte)) {
            const righe = numeri(quante).map(j => y[Math.floor(k / y.length ** j) % y.length]);
            bene += Q.aGradini(righe).length === 2;
        }
        vicino(Q.bastano(3, quante), bene / tutte, 1e-12);
    }
    vicino(Q.lettureInMedia(3), 4 / 3 + 2, 1e-12);
    // la media è la somma delle code
    vicino(
        numeri(200).reduce((s, k) => s + 1 - Q.bastano(5, k), 0),
        Q.lettureInMedia(5),
        1e-9
    );
    // lo scontro fra ingressi: nessuna coppia in k domande, con i binomiali
    const binomiale = (n, k) => numeri(k).reduce((s, j) => (s * (n - j)) / (j + 1), 1),
        k = Q.scontro(6),
        senza = q => (binomiale(32, q) * 2 ** q) / binomiale(64, q);
    assert.ok(1 - senza(k) >= 0.5 && 1 - senza(k - 1) < 0.5);
});

test('ricerca: le ampiezze, la rotazione e il circuito raccontano la stessa storia', () => {
    for (const [n, buoni, k] of [
        [2, [3], 1],
        [3, [5], 2],
        [4, [0, 7, 9], 3],
        [4, [6], 5]
    ]) {
        const via = Q.ampiezzeRicerca(2 ** n, buoni, k),
            a = via.at(-1).ampiezze,
            s = finale(Q.circuitoRicerca(n, buoni, k)),
            segno = Math.sign(s.re[buoni[0]] * a[buoni[0]]);
        vicini(
            s.re.map(v => v * segno),
            a,
            1e-9
        );
        vicino(
            buoni.reduce((t, i) => t + a[i] ** 2, 0),
            Q.riuscita(2 ** n, buoni.length, k),
            1e-9
        );
        for (const { ampiezze } of via)
            vicino(
                ampiezze.reduce((t, v) => t + v * v, 0),
                1,
                1e-9
            );
    }
    assert.equal(Q.passiGiusti(4, 1), 1);
    vicino(Q.riuscita(4, 1, 1), 1, 1e-12);
    for (const N of [16, 64, 1024]) {
        const k = Q.passiGiusti(N, 1);
        assert.ok(Q.riuscita(N, 1, k) >= Q.riuscita(N, 1, k - 1) && Q.riuscita(N, 1, k) >= Q.riuscita(N, 1, k + 1));
    }
});

test('ricerca: con le soluzioni ignote la media calcolata è quella delle corse', () => {
    const prove = 6000;
    for (const buoni of [1, 7]) {
        let somma = 0;
        for (let seme = 1; seme <= prove; seme++)
            for (const { passi } of Q.corsaSenzaSapere(256, buoni, seme)) somma += passi + 1;
        vicino(somma / prove, Q.senzaSapere(256, buoni), Q.senzaSapere(256, buoni) * 0.05);
        assert.ok(Q.senzaSapere(256, buoni) < 4.5 * Math.sqrt(256 / buoni) + 3);
    }
});

test('ricerca: una formula diventa una scatola che restituisce puliti i suoi qubit', () => {
    const F = Q.leggiClausole(['a b', '¬a c', '¬b ¬c'], 3),
        C = Q.circuitoClausole(F, 3),
        buone = Q.soluzioniDi(F, 3);
    assert.deepEqual(
        buone,
        numeri(8).filter(
            x => ((x >> 2) & 1 || (x >> 1) & 1) && (!((x >> 2) & 1) || x & 1) && (!((x >> 1) & 1) || !(x & 1))
        )
    );
    for (const x of numeri(8)) {
        const s = finale(C, x << 3);
        vicino(s.re[x << 3], buone.includes(x) ? -1 : 1, 1e-9, `x = ${x}`);
    }
    const p = Q.pareggio(1e9, 1e3),
        t = Q.tempi(p.N, 1e9, 1e3);
    vicino(t.ordinario / t.quantistico, 1, 1e-9);
    vicino(t.ordinario / p.secondi, 1, 1e-9);
});

test('trasformata: la somma diretta, la divisione a metà e il circuito', () => {
    const caso = generatore(9);
    for (const N of [6, 8, 16]) {
        const re = numeri(N).map(() => caso() - 0.5),
            im = numeri(N).map(() => caso() - 0.5),
            T = Q.trasforma2(re, im);
        for (const y of numeri(N)) {
            let [a, b] = [0, 0];
            for (const x of numeri(N)) {
                const t = 2 * Math.PI * Q.faseTermine(N, x, y);
                a += re[x] * Math.cos(t) - im[x] * Math.sin(t);
                b += re[x] * Math.sin(t) + im[x] * Math.cos(t);
            }
            vicini([T.re[y], T.im[y]], [a / Math.sqrt(N), b / Math.sqrt(N)], 1e-9);
        }
        const giu = Q.trasforma2(T.re, T.im, true);
        vicini([...giu.re, ...giu.im], [...re, ...im], 1e-9);
    }
    for (const n of [1, 2, 3, 5])
        for (const x of [0, 1, 2 ** n - 1]) {
            const s = Q.fourierDi(n, x),
                T = Q.trasforma2(base(n, x).re);
            vicini(s.re, T.re, 1e-9, `n ${n}, x ${x}`);
            vicini(s.im, T.im, 1e-9);
            // un prodotto di qubit sull'equatore, ognuno con la sua lancetta
            for (const k of fili(n)) vicino(Q.lontanoDa(Q.direzione(s, k), Q.lancetta(n, x, k)), 0, 1e-9);
        }
    const conta = Q.circuitoFourier(6).porte;
    assert.deepEqual(Q.porteFourier(6), {
        h: conta.filter(g => g.p === 'H').length,
        giri: conta.filter(g => g.p === 'P').length,
        scambi: conta.filter(g => g.p === 'SWAP').length
    });
    assert.equal(Q.porteFourier(6, 3).giri, Q.circuitoFourier(6, { taglio: 3 }).porte.filter(g => g.p === 'P').length);
});

test('trasformata: tagliare gli angoli piccoli costa meno della somma degli angoli', () => {
    const n = 5;
    for (const taglio of [2, 3, 4]) {
        let peggio = 0;
        for (const x of numeri(2 ** n)) {
            const [a, b] = [Q.fourierDi(n, x), Q.fourierDi(n, x, { taglio })];
            peggio = Math.max(
                peggio,
                Math.hypot(...a.re.map((v, i) => v - b.re[i]), ...a.im.map((v, i) => v - b.im[i]))
            );
        }
        assert.ok(peggio <= Q.erroreTaglio(n, taglio) + 1e-9 && peggio > 0, `taglio ${taglio}: ${peggio}`);
    }
});

test('trasformata: un pettine diventa un pettine, e le fasi sanno sommare', () => {
    const p = Q.quoteDi(Q.trasforma2(Q.pettine(32, 4, 3)));
    vicini(
        p,
        numeri(32).map(y => (y % 8 ? 0 : 1 / 4)),
        1e-9
    );
    for (const [x, b] of [
        [5, 9],
        [13, 7],
        [0, 15]
    ]) {
        const { prima, giri, dopo, somma } = Q.sommaConLeFasi(4, x, b);
        vicino(probabilita(finale(Q.circuitoSomma(4, b), x))[somma], 1, 1e-9);
        dopo.forEach((v, k) => vicino(Q.lontanoDa(v, Q.lancetta(4, somma, k)), 0, 1e-9));
        assert.ok(prima.length === 4 && giri.length === 4);
    }
});

/** La stima di fase porta per porta: t controlli in alto, un qubit in |1⟩ su cui agisce P(2πφ). */
function stima(t, fase) {
    let s = base(t + 1, 1);
    for (const q of fili(t)) s = applica(s, h(q + 1));
    for (const q of fili(t)) s = applica(s, { p: 'P', con: [q + 1], su: [0], a: 2 * Math.PI * fase * 2 ** q });
    for (const g of Q.circuitoFourier(t, { inversa: true }).porte)
        s = applica(s, { ...g, con: g.con.map(q => q + 1), su: g.su.map(q => q + 1) });
    const p = probabilita(s);
    return numeri(2 ** t).map(y => p[2 * y] + p[2 * y + 1]);
}
test('fase: la distribuzione delle letture è quella del circuito', () => {
    for (const [t, f] of [
        [3, 0.3],
        [4, 0.6875],
        [5, 0.01],
        [6, 0.72]
    ]) {
        vicini(Q.leggiFase(t, f), stima(t, f), 1e-9, `t ${t}, φ ${f}`);
        vicino(
            Q.leggiFase(t, f).reduce((s, v) => s + v, 0),
            1,
            1e-9
        );
        // la lettura più vicina esce almeno 4/π² delle volte
        assert.ok(Math.max(...Q.leggiFase(t, f)) >= 4 / Math.PI ** 2);
    }
    for (const f of [0.1, 0.37, 0.9]) {
        const p = probabilita(finale(circuito(1, [h(0), { p: 'P', con: [], su: [0], a: 2 * Math.PI * f }, h(0)])));
        vicino(Q.leggeZero(f), p[0], 1e-12);
    }
});

test('fase: le cifre una alla volta danno la stessa distribuzione del registro intero', () => {
    const m = 4,
        f = 0.2834;
    // la probabilità di ogni fila di cifre è il prodotto delle probabilità dei suoi giri
    for (const y of [3, 4, 5, 11]) {
        const cifre = numeri(m).map(j => (y >> (m - 1 - j)) & 1);
        let p = 1;
        for (let j = m - 1; j >= 0; j--) {
            const nota = cifre.slice(j + 1).reduce((s, c, k) => s + c / 2 ** (k + 2), 0),
                p0 = Q.leggeZero(f * 2 ** j - nota);
            p *= cifre[j] ? 1 - p0 : p0;
        }
        vicino(p, Q.quotaFase(m, f, y), 1e-9, `y = ${y}`);
    }
    for (const y of [0, 6, 11, 13]) assert.equal(Q.cifraPerCifra(4, y / 16, y + 1).valore, y / 16);
});

test('fase: i qubit in più mantengono la promessa, e contare le soluzioni riesce', () => {
    for (const [m, rischio] of [
        [3, 0.1],
        [4, 0.25],
        [3, 0.02]
    ]) {
        const t = Q.qubitPerCifre(m, rischio);
        for (const f of numeri(23).map(k => k / 23 + 0.003))
            assert.ok(Q.entroErrore(t, f, 2 ** -m) >= 1 - rischio, `${m} ${rischio} ${f}`);
    }
    // il passo di Grover gira di ±2θ nel piano: le due fasi sono i suoi autovalori
    const [N, buoni] = [64, 5],
        [[f], [g]] = Q.livelliConteggio(N, buoni),
        teta = Q.angoloRicerca(N, buoni);
    vicino(f, (2 * teta) / (2 * Math.PI), 1e-12);
    vicino(f + g, 1, 1e-12);
    vicino(Q.soluzioniLette(N, 10, Math.round(f * 1024)), buoni, 0.1);
});

test('periodo: i picchi, le frazioni continue, i fattori', () => {
    for (const [Qx, r, da] of [
        [64, 4, 1],
        [64, 6, 2],
        [512, 6, 5]
    ])
        vicini(Q.quotePicchi(Qx, r, da), Q.quoteDi(Q.trasforma2(Q.pettine(Qx, r, da))), 1e-9, `${Qx} ${r} ${da}`);
    // le ridotte: determinante ±1, l'ultima è la frazione stessa
    for (const [y, D] of [
        [427, 512],
        [85, 512],
        [11, 64]
    ]) {
        const R = Q.ridotte(y, D);
        vicino(R.at(-1).p / R.at(-1).q, y / D, 1e-15);
        for (let k = 1; k < R.length; k++) assert.equal(Math.abs(R[k].p * R[k - 1].q - R[k - 1].p * R[k].q), 1);
    }
    // vicino a j·Q/r, con j primo con r, il denominatore è il periodo
    for (const [n, a] of [
        [15, 7],
        [21, 2],
        [33, 5],
        [35, 3]
    ]) {
        const { r } = Q.daPeriodo(n, a),
            D = 2 ** Math.ceil(2 * Math.log2(n));
        for (const j of numeri(r).filter(k => k && euclide(k, r) === 1))
            assert.equal(Q.candidatoDa(Math.round((j * D) / r), D, n, a).q, r, `${n} ${a} ${j}`);
    }
    assert.deepEqual(Q.daPeriodo(15, 7).fattori, [3, 5]);
    assert.equal(Q.daPeriodo(15, 14).motivo, 'menouno');
    assert.equal(Q.daPeriodo(21, 4).motivo, 'dispari');
    assert.deepEqual(Q.daPeriodo(21, 6).fattori, [3, 7]);
    for (const n of [15, 21, 33, 35, 77, 91]) {
        const { quota } = Q.basiBuone(n);
        assert.ok(quota >= 0.5, `${n}: ${quota}`);
        for (let a = 2; a < n; a++) {
            const { fattori } = Q.daPeriodo(n, a);
            if (fattori)
                assert.ok(
                    fattori.some(f => f > 1 && f < n && n % f === 0),
                    `${n} ${a} ${fattori}`
                );
        }
    }
    let riusciti = 0;
    for (let seme = 1; seme <= 200; seme++) riusciti += Boolean(Q.tentativo(21, 2, seme).esito);
    assert.ok(riusciti > 190, String(riusciti));
    function euclide(a, b) {
        return b ? euclide(b, a % b) : a;
    }
});

test('periodo: quanto cresce il lavoro', () => {
    const { qubit, toffoli } = Q.costoPeriodo(2048);
    vicino(qubit, 6189, 1);
    vicino(toffoli / 1e9, 2.62, 0.01);
    vicino(Q.costoCrivello(829), 1, 1e-12);
    assert.ok(Q.costoCrivello(2048) > 1e11 && Q.costoCrivello(2048) < 1e12);
    assert.ok(daTesto(1, 'H 0'));
});
