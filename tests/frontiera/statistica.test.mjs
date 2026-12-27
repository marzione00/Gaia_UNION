// Il motore della statistica (3.13.0), confrontato con metodi diversi: aree sommate striscia per striscia, tutte le
// divisioni elencate una per una, simulazioni, e alcuni valori calcolati una volta con SciPy 1.18.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as S from '../../src/frontiera/statistica.js';

const vicino = (a, b, tolleranza = 1e-8, nota = '') =>
        assert.ok(Math.abs(a - b) <= tolleranza, `${nota} ${a} invece di ${b}`),
    vicini = (v, w, tolleranza, nota) => {
        assert.equal(v.length, w.length);
        v.forEach((x, i) => vicino(x, w[i], tolleranza, `${nota ?? ''} [${i}]`));
    },
    /** Regola di Simpson. */
    area = (f, a, b, n = 4000) => {
        const h = (b - a) / n;
        let s = f(a) + f(b);
        for (let k = 1; k < n; k++) s += f(a + k * h) * (k % 2 ? 4 : 2);
        return (s * h) / 3;
    },
    A = [5.1, 4.9, 6.2, 5.8, 6.0, 5.5, 6.7],
    B = [4.8, 5.0, 5.2, 4.7, 5.9, 5.1],
    C = [6.1, 6.6, 7.0, 6.4, 7.3],
    PARI = [4.8, 5.0, 5.2, 4.7, 5.9, 5.1, 5.5, 5.8];

test('leggi: la ripartizione è l’area sotto la densità, e i quantili la invertono', () => {
    for (const g of [1, 2, 5, 9, 30])
        for (const t of [0.3, 1, 2.5]) {
            vicino(S.student.F(t, g), 0.5 + area(x => S.student.f(x, g), 0, t), 1e-9, `student ${g}`);
            vicino(S.student.F(-t, g), 1 - S.student.F(t, g), 1e-12);
        }
    for (const g of [3, 4, 7, 40])
        for (const x of [2, 9, 45])
            vicino(
                S.chi.F(x, g),
                area(y => S.chi.f(y, g), 0, x, 60000),
                2e-6,
                `chi ${g}`
            );
    for (const [g, h] of [
        [4, 10],
        [5, 7],
        [12, 40]
    ])
        for (const x of [0.5, 1.7, 4])
            vicino(
                S.effe.F(x, g, h),
                area(y => S.effe.f(y, g, h), 0, x, 20000),
                1e-6
            );
    const attesi = [2.7764451051977934, 14.067140449340169, 3.490294819497605, 2.5758293035489004];
    vicini(
        [
            S.quantile(t => S.student.F(t, 4), 0.975),
            S.quantile(x => S.chi.F(x, 7), 0.95, [0, 10]),
            S.quantile(x => S.effe.F(x, 3, 12), 0.95, [0, 10]),
            S.quantile(S.normale.F, 0.995)
        ],
        attesi,
        1e-7
    );
    vicini(
        [S.student.F(-1.3, 2.7), 1 - S.chi.F(30, 8), 1 - S.effe.F(6.2, 2, 17)],
        [0.14672632185192266, 0.00021137850346676174, 0.009503061135859761],
        1e-9
    );
});

test('riassunti: quantili, scatola, istogramma, densità', () => {
    vicini(
        [0.1, 0.25, 0.6].map(p => S.quantileDi(A, p)),
        [5.02, 5.3, 5.92],
        1e-12
    );
    vicino(S.scartoMediano(A), 0.4, 1e-12);
    vicino(S.asimmetria(A), 0.0799962900991847, 1e-12);
    vicino(S.densita(A, 0.3)(5.5), 0.4689270972485622, 1e-12);
    const r = S.generatore(4),
        v = S.campione(r, 300, S.FORME.storta);
    // la mediana rende minima la somma delle distanze, la media quella dei quadrati
    const costo = (c, e) => S.somma(v.map(x => Math.abs(x - c) ** e));
    for (const passo of [-0.01, 0.01]) {
        assert.ok(costo(S.mediana(v), 1) <= costo(S.mediana(v) + passo, 1));
        assert.ok(costo(S.media(v), 2) < costo(S.media(v) + passo, 2));
    }
    assert.ok(Math.abs(S.media(v) - S.mediana(v)) <= S.deviazione(v, 0));
    const I = S.istogramma(v, 0.25, 0.1);
    assert.equal(S.somma(I.map(c => c.quanti)), 300);
    for (const c of I) assert.equal(c.quanti, v.filter(x => x >= c.da - 1e-12 && x < c.a - 1e-12).length);
    vicino(area(S.densita(v, S.finestra(v)), -6, 14), 1, 1e-6);
    const s = S.scatola([1, 2, 3, 4, 5, 6, 7, 30]);
    assert.deepEqual([s.q1, s.q2, s.q3, s.baffi, s.oltre], [2.75, 4.5, 6.25, [1, 7], [30]]);
});

test('stimatori: distorsione e deviazione vicine alle formule', () => {
    const [massimo, doppio, allargato] = S.provaStimatori('numeri', { n: 5, vero: 100, quante: 20000 });
    // E(max) = n(N + 1)/(n + 1), Var(2m − 1) = (N + 1)(N − n)/(3n)
    vicino(massimo.distorsione, (5 * 101) / 6 - 100, 0.4);
    vicino(doppio.distorsione, 0, 0.6);
    vicino(doppio.deviazione, Math.sqrt((101 * 95) / 15), 0.5);
    vicino(allargato.distorsione, 0, 0.5);
    vicino(allargato.deviazione, Math.sqrt((101 * 95) / (5 * 7)), 0.5);
    const [media, mediana] = S.provaStimatori('centro', { n: 25, forma: 'campana', quante: 20000 });
    vicino(media.deviazione, 0.2, 0.004);
    vicino(mediana.deviazione, 0.2 * Math.sqrt(Math.PI / 2), 0.012);
    const [conN, conMeno] = S.provaStimatori('varianza', { n: 5, quante: 20000 });
    vicino(conN.distorsione, -0.2, 0.02);
    vicino(conMeno.distorsione, 0, 0.02);
    assert.ok(conN.errore < conMeno.errore, 'dividere per n sbaglia in media di meno');
});

test('verosimiglianza: la stima è il massimo, la curvatura è l’informazione', () => {
    const dati = {
        moneta: [1, 1, 0, 1, 1, 0, 1, 1, 1, 0],
        arrivi: [2, 0, 3, 1, 4, 2],
        attese: [3, 5, -8, 1, 12, -8],
        campana: [4.2, 5.1, 3.3]
    };
    for (const [m, v] of Object.entries(dati)) {
        const q = S.MODELLI[m].stima(v),
            l = x => S.logVerosimiglianza(m, v, x);
        for (const d of [-0.01, 0.01]) assert.ok(l(q) > l(q * (1 + d)), m);
        const [a, b] = S.credibili(m, v);
        vicini([l(a), l(b)], [l(q) - 1.920729, l(q) - 1.920729], 1e-6, m);
        // meno la derivata seconda nel massimo; con le durate interrotte contano soltanto quelle finite
        const h = q * 1e-4,
            curva = -(l(q + h) - 2 * l(q) + l(q - h)) / h ** 2,
            n = m === 'attese' ? 4 : v.length;
        vicino(curva / (n * S.MODELLI[m].informazione(q)), 1, 1e-4, m);
    }
    const O = S.aggiorna([2, 3], 7, 10);
    assert.deepEqual(O.dopo, [9, 6]);
    vicino(area(O.densita, 0, 1), 1, 1e-9);
    vicino(area(O.densita, ...O.intervallo), 0.95, 1e-8);
    vicino(O.oltre(0.5), area(O.densita, 0.5, 1), 1e-9);
});

test('intervalli: quote, coperture, reti, studi uniti', () => {
    vicini(S.QUOTE.wilson(7, 20), [0.1811918241010821, 0.5671457233147637], 1e-9);
    vicini(S.QUOTE.esatto(7, 20), [0.15390920478454118, 0.592188534532828], 1e-9);
    // l'esatto copre sempre almeno quanto promette; il semplice molto meno, vicino ai bordi
    for (let p = 0.02; p < 1; p += 0.06) assert.ok(S.copertura('esatto', 15, p) >= 0.95 - 1e-9);
    assert.ok(S.copertura('semplice', 20, 0.05) < 0.7);
    vicino(S.copertura('wilson', 1000, 0.5), 0.95, 0.01);
    const presi = v => v.filter(x => x.presa).length / v.length;
    vicino(presi(S.reti({ n: 5, quante: 20000 })), 0.95, 0.006);
    // con cinque dati la campana promette 95 e mantiene P(|t| < 1,96) con 4 gradi
    vicino(presi(S.reti({ n: 5, quante: 20000, moltiplicatore: 'campana' })), 1 - 2 * S.student.F(-1.959964, 4), 0.008);
    const r = S.generatore(9);
    let dentro = 0,
        nuovi = 0;
    for (let k = 0; k < 4000; k++) {
        const v = S.campione(r, 8, S.FORME.campana),
            [a, b] = S.intervalloDeviazione(v),
            [c, d] = S.intervalloPrevisione(v),
            x = S.estraiNormale(r);
        dentro += a <= 1 && 1 <= b;
        nuovi += c <= x && x <= d;
    }
    vicino(dentro / 4000, 0.95, 0.012);
    vicino(nuovi / 4000, 0.95, 0.012);
    const v = S.campione(S.generatore(3), 40, S.FORME.storta),
        R = S.ricampiona(v, S.media, { quante: 8000 });
    vicino(R.errore, S.deviazione(v, 0) / Math.sqrt(40), 0.004);
    const U = S.unisci([
        { stima: 1, errore: 0.5 },
        { stima: 2, errore: 1 }
    ]);
    vicini([U.stima, U.errore, ...U.pesi], [1.2, Math.sqrt(0.2), 0.8, 0.2], 1e-12);
    assert.equal(U.tau2, 0);
});

test('verifiche: Student, rimescolamento, tabelle, Fisher contro valori e metodi indipendenti', () => {
    const uno = S.STUDENT.uno(A, 5.2),
        W = S.STUDENT.gruppi(A, B),
        U = S.STUDENT.uguali(A, B);
    vicini([uno.t, uno.p], [2.281826191722491, 0.06264256091895454], 1e-9);
    vicini([W.t, W.p, W.gradi], [2.1244939902289093, 0.05823152303167399, 10.52285027574405], 1e-8);
    vicini([U.t, U.p], [2.059475394428093, 0.06392318140574305], 1e-9);
    const T = S.tabella([
        [20, 30, 15],
        [35, 20, 25]
    ]);
    vicini([T.X, T.p], [7.115329982517479, 0.028505307206877415], 1e-9);
    // con dati 0 e 1 rimescolare le etichette è il test esatto di Fisher
    const F = S.fisher([
            [8, 2],
            [1, 5]
        ]),
        zeri = (k, n) => Array.from({ length: n }, (_, i) => +(i < k)),
        P = S.rimescola(zeri(8, 10), zeri(1, 6));
    vicino(F.p, 0.034965034965034975, 1e-12);
    assert.ok(P.esatto && P.differenze.length === S.scelteDi(16, 10));
    vicino(P.p, F.p, 1e-12);
    const caso = S.rimescola(A, B, { tutte: 10, quante: 20000 }),
        intero = S.rimescola(A, B);
    vicino(caso.p, intero.p, 0.006);
    vicino(S.adattamento([18, 22, 20, 25, 15, 20], new Array(6).fill(1 / 6)).X, 2.9, 1e-12);
});

test('potenza, correzioni e sbirciate: formule e simulazioni', () => {
    vicino(S.potenza({ effetto: 0.5, n: 20 }).potenza, 0.6087794846454567, 1e-9);
    assert.equal(S.numerosita({ effetto: 0.5 }), 32);
    assert.ok(S.potenza({ effetto: 0.5, n: 31 }).potenza < 0.8 && S.potenza({ effetto: 0.5, n: 32 }).potenza >= 0.8);
    vicino(S.potenza({ effetto: 0, n: 50 }).potenza, 0.05, 1e-9);
    const visti = S.moltiTest({ quanti: 20000, veri: 20000, effetto: 0.5, n: 20 }).filter(p => p <= 0.05).length;
    vicino(visti / 20000, 0.60878, 0.01);
    const p = [0.001, 0.2, 0.012, 0.6, 0.02, 0.011, 0.9, 0.039, 0.3, 0.5],
        C = S.correggi(p);
    assert.deepEqual(C.nessuna, [0, 5, 2, 4, 7]);
    assert.deepEqual([C.bonferroni, C.holm], [[0], [0]]);
    // le soglie di Benjamini e Hochberg sono 0,005 0,01 0,015 0,02: il quarto p ci sta esattamente, il quinto no
    assert.deepEqual(C.benjamini, [0, 5, 2, 4]);
    // con ipotesi tutte false Holm e Bonferroni sbagliano, anche una volta sola, in meno di un gruppo su venti
    let sbagli = 0,
        falsi = 0;
    for (let seme = 1; seme <= 3000; seme++) {
        const X = S.correggi(S.moltiTest({ quanti: 20, veri: 0, effetto: 0, n: 1, seme }));
        sbagli += X.holm.length > 0;
        falsi += X.nessuna.length > 0;
    }
    assert.ok(sbagli / 3000 < 0.062);
    vicino(falsi / 3000, 1 - 0.95 ** 20, 0.03);
    vicino(S.sbirciare({ n: 50, passo: 50, quante: 6000 }), 0.05, 0.01);
    assert.ok(S.sbirciare({ n: 200, passo: 10 }) > 0.2);
});

test('modello lineare: coefficienti, errori, leve e distanze di Cook, anche togliendo i dati uno per uno', () => {
    const X = [1, 2, 3, 4, 5, 6, 7, 8].map((x, i) => [1, x, [2, 1, 4, 3, 6, 5, 8, 9][i]]),
        y = [3.1, 3.9, 6.2, 6.8, 9.9, 9.1, 13.0, 14.2],
        M = S.adatta(X, y);
    vicini(M.b, [1.094117647058825, 0.8382352941176472, 0.7176470588235297], 1e-10);
    vicini(M.errori, [0.33453646768659795, 0.18273994354423806, 0.15896870634281798], 1e-10);
    vicini(M.p, [0.022185104352365558, 0.005909500302034106, 0.006315343339852982], 1e-9);
    vicino(S.somma(M.leve), 3, 1e-10);
    X.forEach((riga, i) => {
        const senza = S.adatta(X.toSpliced(i, 1), y.toSpliced(i, 1)),
            spostamento = S.somma(X.map((r, k) => (M.attesi[k] - S.somma(r.map((x, j) => x * senza.b[j]))) ** 2));
        vicino(M.cook[i], spostamento / (3 * M.s ** 2), 1e-9, 'Cook');
        vicino(y[i] - S.somma(riga.map((x, j) => x * senza.b[j])), M.residui[i] / (1 - M.leve[i]), 1e-9);
    });
    const [a, b] = S.retta(
            X.map(r => r[1]),
            y
        ),
        R = S.adatta(S.colonneDi(X.map(r => r[1])), y);
    vicini(R.b, [a, b], 1e-10);
    vicino(R.t[1] ** 2, R.F, 1e-8);
    vicino(
        R.R2,
        S.correlazione(
            X.map(r => r[1]),
            y
        ) ** 2,
        1e-12
    );
    assert.equal(
        S.adatta(
            X.map(r => [...r, r[1] - r[2]]),
            y
        ),
        null
    );
    // la gonfiatura è il rapporto fra la varianza con e senza le altre colonne, a parità di s
    vicino(S.gonfiature(X)[0], (M.errori[1] / M.s) ** 2 / (R.errori[1] / R.s) ** 2, 1e-9);
    // le fasce mantengono la promessa
    const r = S.generatore(5),
        x = [1, 2, 4, 7, 8];
    let media = 0,
        dato = 0;
    for (let k = 0; k < 4000; k++) {
        const Q = S.adatta(
                S.colonneDi(x),
                x.map(v => 2 + v + S.estraiNormale(r))
            ),
            f = S.fascia(Q, [1, 5]);
        media += Math.abs(f.y - 7) <= f.media;
        dato += Math.abs(f.y - 7 - S.estraiNormale(r)) <= f.dato;
    }
    vicini([media / 4000, dato / 4000], [0.95, 0.95], 0.012);
});

test('analisi della varianza: valori noti e uguaglianza con il modello lineare', () => {
    const V = S.anova([A, B, C]);
    vicini([V.fra.F, V.fra.p], [11.975687859827618, 0.0007794054437692396], 1e-9);
    vicino(V.fra.sq + V.dentro.sq, V.totale, 1e-10);
    const due = S.anova([A, B]);
    vicino(due.fra.F, S.STUDENT.uguali(A, B).t ** 2, 1e-9);
    const M = S.adatta(
        [A, B, C].flatMap((g, i) => g.map(() => [1, +(i === 1), +(i === 2)])),
        [...A, ...B, ...C]
    );
    vicino(M.F, V.fra.F, 1e-8);
    const r = S.generatore(8),
        celle = [0, 1].map(i => [0, 1, 2].map(j => S.campione(r, 4, q => S.estraiNormale(q, i + j + i * j)))),
        D = S.dueFattori(celle),
        righe = celle.flatMap((R, i) =>
            R.flatMap((v, j) =>
                v.map(y => ({ y, u: 1 - 2 * i, v: [+(j === 0) - +(j === 2), +(j === 1) - +(j === 2)] }))
            )
        ),
        modello = f =>
            S.adatta(
                righe.map(f),
                righe.map(q => q.y)
            ).sqe,
        senzaIncroci = modello(q => [1, q.u, ...q.v]),
        pieno = modello(q => [1, q.u, ...q.v, ...q.v.map(x => x * q.u)]);
    vicini(
        [D.resto.sq, D.AB.sq, D.A.sq, D.B.sq],
        [pieno, senzaIncroci - pieno, modello(q => [1, ...q.v]) - senzaIncroci, modello(q => [1, q.u]) - senzaIncroci],
        1e-8
    );
    // due trattamenti in blocchi sono un test sulle coppie
    const a = A.slice(0, 6),
        K = S.blocchi(a.map((x, i) => [x, B[i]]));
    vicino(K.trattamenti.F, S.STUDENT.coppie(a, B).t ** 2, 1e-8);
    vicino(K.trattamenti.p, S.STUDENT.coppie(a, B).p, 1e-9);
    const P = S.coppie([A, B, C]);
    assert.equal(P.length, 3);
    const inFila = [...P].sort((x, y) => x.p - y.p);
    vicino(inFila[0].corretto, 3 * inFila[0].p, 1e-12);
    assert.ok(P.every(x => x.corretto >= x.p));
});

test('ranghi: probabilità esatte uguali a quelle di tutti gli ordini elencati', () => {
    assert.deepEqual(S.ranghi([3, 1, 3, 9]), [2.5, 1, 2.5, 4]);
    const n = S.generatore(6);
    for (let giro = 0; giro < 30; giro++) {
        const tutti = S.campione(n, 9, r => r()),
            a = tutti.slice(0, 4),
            b = tutti.slice(4),
            M = S.mannWhitney(a, b),
            O = S.ordinati(tutti);
        let estreme = 0,
            totale = 0;
        for (let maschera = 0; maschera < 512; maschera++) {
            const presi = O.filter((_, i) => maschera & (1 << i));
            if (presi.length !== 4) continue;
            totale++;
            const altri = O.filter((_, i) => !(maschera & (1 << i))),
                U = S.somma(presi.map(x => altri.filter(y => x > y).length));
            estreme += Math.abs(U - 10) >= Math.abs(M.U - 10);
        }
        assert.ok(M.esatto);
        vicino(M.p, estreme / totale, 1e-12);
    }
    vicini([S.mannWhitney(A, PARI).U, S.mannWhitney(A, PARI).p], [41.5, 0.13142565448903754], 1e-9);
    const d = [1.2, -0.4, 0.9, 2.1, -0.7, 1.6, 0.3, 1.1],
        W = S.segnati(d);
    let estremi = 0;
    for (let m = 0; m < 256; m++) {
        const w = S.somma(S.ranghi(d.map(Math.abs)).filter((_, i) => m & (1 << i)));
        estremi += Math.abs(w - 18) >= Math.abs(W.W - 18);
    }
    vicini([W.W, W.p, estremi / 256], [31, 0.078125, 0.078125], 1e-12);
    const K = S.kruskal([A, PARI, C]);
    vicini([K.H, K.p], [10.44445177091182, 0.005395306416734373], 1e-9);
    const R = S.spearman([1, 2, 3, 4, 5, 6, 7, 8], [2.1, 1.9, 3.5, 3.0, 5.2, 4.1, 4.1, 7.5]);
    vicini([R.rho, R.p], [0.8742671711966791, 0.004512385603651025], 1e-9);
});

test('serie: parti ritrovate, memoria stimata, fasce mantenute, previsioni provate un passo alla volta', () => {
    const ciclo = [3, -1, -4, 2],
        y = Array.from({ length: 40 }, (_, i) => 10 + 0.5 * i + ciclo[i % 4]),
        D = S.scomponi(y, 4);
    vicini(D.ciclo, ciclo, 1e-10);
    D.resto.forEach((e, i) => (i < 2 || i > 37 ? assert.equal(e, null) : vicino(e, 0, 1e-10)));
    assert.deepEqual(S.mobile([1, 2, 6, 3, 5], 3), [null, 3, 11 / 3, 14 / 3, null]);
    const x = S.genera({ memoria: 0.7, n: 20000, deriva: 1.5, seme: 2 }),
        ro = S.autocorrelazione(x, 3),
        M = S.adattaMemoria(x);
    vicini(ro, [1, 0.7, 0.49, 0.343], 0.035);
    vicini([M.memoria, M.deriva, M.scossa], [0.7, 1.5, 1], 0.08);
    // le medie di molte serie vagano quanto dice il numero di osservazioni equivalenti
    const medie = Array.from({ length: 3000 }, (_, k) => S.media(S.genera({ memoria: 0.7, n: 200, seme: k + 1 })));
    vicino(S.deviazione(medie) / (1 / Math.sqrt(0.51) / Math.sqrt(S.valgono(200, 0.7))), 1, 0.04);
    // la fascia a cinque passi contiene il futuro nel 95% dei casi
    const vera = { memoria: 0.7, deriva: 1.5, scossa: 1 };
    let dentro = 0;
    for (let k = 0; k < 4000; k++) {
        const s = S.genera({ ...vera, n: 6, partenza: 9, seme: 50000 + k }),
            f = S.continua(vera, 9, 5).at(-1);
        dentro += Math.abs(s.at(-1) - f.y) <= f.raggio;
    }
    vicino(dentro / 4000, 0.95, 0.012);
    // un errore costante per chi ripete l'ultimo, nullo per chi conosce il ciclo e la pendenza
    vicino(S.mettiAllaProva('stagioni', y, 12, { alfa: 0.3, periodo: 4 }).errore, 0, 1.2);
    vicino(S.mettiAllaProva('stesso', y, 12, { periodo: 4 }).errore, 2, 1e-10);
    assert.equal(S.METODI.liscio([4, 8], 1, { alfa: 0.25 })[0], 5);
    const forti = memoria =>
        S.senzaLegame({ memoria, n: 100, quante: 400 }).filter(c => Math.abs(c.r) > 0.5).length / 400;
    assert.ok(forti(1) > 0.25 && forti(0) < 0.01);
});
