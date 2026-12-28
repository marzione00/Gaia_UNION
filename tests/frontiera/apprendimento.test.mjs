// I conti dell'apprendimento automatico (3.14.0) confrontati con strade diverse: elenchi completi, simulazioni, condizioni di
// ottimo, e alcuni valori calcolati una volta con scikit-learn 1.9 e SciPy 1.18.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as A from '../../src/frontiera/apprendimento.js';
import { VINI, VITIGNO } from '../../src/frontiera/apprendimento/vini.js';
import { IMPARATE, NUOVE } from '../../src/frontiera/apprendimento/cifre.js';
import { generatore } from '../../src/frontiera/probabilita.js';
import { media, somma } from '../../src/frontiera/statistica/descrivi.js';

const circa = (a, b, e = 1e-5, nota = '') => assert.ok(Math.abs(a - b) <= e, `${nota} ${a} ≠ ${b}`),
    tutti = (v, w, e, nota) => v.forEach((x, i) => circa(x, w[i], e, `${nota ?? ''}[${i}]`));
const X = PETALI(),
    y = X.map((_, i) => +(i >= 50));
function PETALI() {
    return A.PETALI.flat();
}

test('dati: quanti sono e come tornano i totali', () => {
    assert.deepEqual([VINI.length, VINI[0].length, IMPARATE.length, NUOVE.length], [178, 13, 300, 200]);
    assert.ok([...IMPARATE, ...NUOVE].every(c => c.toni.length === 64 && c.toni.every(t => t >= 0 && t <= 16)));
    assert.deepEqual(
        [3, 4].map(k => somma(A.TITANIC.map(r => r[k]))),
        [711, 1490]
    );
    assert.deepEqual(
        [0, 1, 2, 3].map(c => somma(A.TITANIC.filter(r => r[0] === c).map(r => r[3]))),
        [203, 118, 178, 212]
    );
});

test('validazione: polinomi, parti a rotazione, distorsione e varianza', () => {
    const { x, y: v } = A.misure('onda', 12, 0.2, 3);
    // con tanti coefficienti quanti punti la curva passa per tutti
    circa(A.erroreDi(A.polinomio(x, v, 11).f, x, v), 0, 1e-6);
    const errori = [1, 3, 5, 7].map(g => A.erroreDi(A.polinomio(x, v, g).f, x, v));
    assert.ok(
        errori.every((e, i) => !i || e <= errori[i - 1] + 1e-12),
        'sui dati visti l’errore scende sempre'
    );
    // un freno enorme lascia la media
    circa(A.polinomio(x, v, 5, { freno: 1e9 }).f(0.3), media(v), 1e-4);
    const parte = A.parti(23, 5, 7);
    assert.deepEqual(
        [0, 1, 2, 3, 4].map(p => parte.filter(q => q === p).length),
        [5, 5, 5, 4, 4]
    );
    // lasciando fuori un punto alla volta c'è una scorciatoia esatta: il residuo diviso per uno meno la leva
    const L = A.aRotazione(x, v, A.parti(12, 12, 1), (a, b) => A.polinomio(a, b, 2).f),
        diretto = media(
            x.map((q, i) => {
                const f = A.polinomio(x.toSpliced(i, 1), v.toSpliced(i, 1), 2).f;
                return (v[i] - f(q)) ** 2;
            })
        );
    circa(L.media, diretto, 1e-9);
    const posti = Array.from({ length: 12 }, (_, k) => k / 11),
        S = g => A.scomponi({ vera: A.CURVE.onda, x: posti, rumore: 0.3, grado: g, volte: 400, seme: 5 });
    const [uno, tre, nove] = [S(1), S(3), S(9)];
    assert.ok(uno.distorsione > 10 * tre.distorsione && nove.varianza > 3 * uno.varianza);
    assert.ok(tre.totale < uno.totale && tre.totale < nove.totale);
    circa(A.scartoPossibile(1, 1000), Math.sqrt(Math.log(40) / 2000), 1e-12);
});

test('scegliere le colonne guardando la risposta inventa un segnale', () => {
    const G = Array.from({ length: 12 }, (_, s) => A.guarda({ n: 50, colonne: 1000, tenute: 20, seme: s + 1 }));
    assert.ok(media(G.map(g => g.furba)) > 0.9, String(media(G.map(g => g.furba))));
    assert.ok(Math.abs(media(G.map(g => g.onesta)) - 0.5) < 0.08);
});

test('vicini: errori lasciando fuori un fiore alla volta', () => {
    for (const [k, e] of [
        [1, 0.06],
        [5, 0.06],
        [15, 0.06],
        [45, 0.09]
    ])
        circa(A.erroreVicini(X, y, k), e, 0.0201, `k=${k}`);
    const V = A.vicini(X, y, [4.9, 1.65], 7);
    assert.equal(somma(V.voti), 7);
});

test('logistica: coefficienti, sorpresa, area sotto la curva', () => {
    const R = X.map(p => [1, ...p]),
        M = A.logistica(R, y),
        q = R.map(M.p);
    tutti(M.b, [-45.272344, 5.754532, 10.4467], 1e-4);
    circa(M.sorpresa, 0.102818);
    assert.equal(q.filter((p, i) => p >= 0.5 !== !!y[i]).length, 6);
    circa(A.area(q, y), 0.994, 1e-9);
    circa(
        A.area(
            X.map(p => p[1]),
            y
        ),
        0.9804,
        1e-9
    );
    tutti(A.logistica(R, y, { freno: 1 }).b, [-17.547159, 2.777448, 2.385477], 1e-4);
    // all'ottimo la probabilità media dichiarata coincide con la quota vera
    circa(media(q), 0.5, 1e-8);
    // l'area è quella sotto la spezzata
    const C = A.curvaRoc(q, y);
    circa(somma(C.slice(1).map(([a, b], i) => ((a - C[i][0]) * (b + C[i][1])) / 2)), 0.994, 1e-9);
    const separate = A.logistica(
        [
            [1, 0],
            [1, 1],
            [1, 3],
            [1, 4]
        ],
        [0, 0, 1, 1],
        { giri: 12 }
    );
    assert.ok(!separate.fermo && separate.b[1] > 5, 'classi separate: i coefficienti crescono');
});

test('soglia: caselle e costi', () => {
    const p = [0.9, 0.8, 0.7, 0.6, 0.55, 0.4, 0.3, 0.2],
        v = [1, 1, 0, 1, 0, 0, 1, 0],
        C = A.caselle(p, v, 0.5);
    assert.deepEqual([C.VP, C.FP, C.FN, C.VN], [3, 2, 1, 2]);
    tutti([C.precisione, C.richiamo, C.falsi, C.giuste, C.F1], [0.6, 0.75, 0.5, 0.625, 2 / 3], 1e-12);
    for (const costi of [
        { allarme: 1, mancato: 1 },
        { allarme: 1, mancato: 10 },
        { allarme: 10, mancato: 1 }
    ]) {
        const s = A.sogliaMigliore(p, v, costi);
        assert.ok([...p, 2].every(t => A.costo(p, v, s, costi) <= A.costo(p, v, t, costi) + 1e-12));
    }
});

test('dieci cifre: un modello lineare ne riconosce nove su dieci', () => {
    const scala = c => c.toni.map(t => t / 16),
        W = A.piuClassi(
            IMPARATE.map(scala),
            IMPARATE.map(c => c.cifra),
            10,
            { freno: 0.001, passo: 0.4, giri: 120 }
        ),
        P = NUOVE.map(c => A.morbide(A.punteggiDi(W, scala(c)))),
        dette = P.map(p => p.indexOf(Math.max(...p))),
        giuste = dette.map((d, i) => d === NUOVE[i].cifra);
    assert.ok(media(giuste.map(Number)) > 0.88, String(media(giuste.map(Number))));
    const T = A.confusione(
        NUOVE.map(c => c.cifra),
        dette,
        10
    );
    assert.equal(somma(T.map((r, k) => r[k])), giuste.filter(Boolean).length);
    assert.ok(P.every(p => Math.abs(somma(p) - 1) < 1e-12));
    const F = A.taratura(
        P.map(p => Math.max(...p)),
        giuste
    );
    assert.equal(somma(F.fasce.map(f => f.quanti)), 200);
    assert.ok(F.scarto >= 0 && F.scarto < 0.3);
});

test('alberi: tagli, foglie, potatura', () => {
    for (const [d, n, e] of [
        [1, 2, 6],
        [2, 4, 4],
        [3, 6, 2]
    ]) {
        const T = A.cresci(X, y, { profondita: d });
        assert.equal(X.filter((x, i) => A.foglia(T, x).classe !== y[i]).length, e, `profondità ${d}`);
        assert.ok(A.foglie(T).length <= n && A.altezzaDi(T) <= d);
        assert.equal(T.variabile, 1);
        circa(T.soglia, 1.75, 1e-9);
    }
    circa(A.guadagno([49, 5], [1, 45]), 0.5 - (0.54 * 0.16803841 + 0.46 * 0.0425331), 1e-6);
    // il taglio scelto è il migliore di tutti, provati uno per uno
    const r = generatore(4);
    for (let g = 0; g < 20; g++) {
        const U = Array.from({ length: 14 }, () => [Math.round(9 * r()), Math.round(9 * r())]),
            v = U.map(() => +(r() < 0.5)),
            chi = U.map((_, i) => i),
            T = A.taglioMigliore(U, v, chi, { classi: 2, misura: 'entropia' });
        let massimo = 0;
        for (const j of [0, 1])
            for (let s = 0.5; s < 9; s++) {
                const conta = lato => [0, 1].map(c => chi.filter(i => U[i][j] <= s === lato && v[i] === c).length),
                    [a, b] = [conta(true), conta(false)];
                if (somma(a) && somma(b)) massimo = Math.max(massimo, A.guadagno(a, b, 'entropia'));
            }
        circa(T?.guadagno ?? 0, massimo, 1e-9);
    }
    const intero = A.cresci(X, y),
        fila = A.pota(intero),
        errori = T => somma(A.foglie(T).map(A.sbagliati));
    assert.equal(A.foglie(fila.at(-1).albero).length, 1);
    fila.forEach((f, i) => {
        if (!i) return;
        assert.ok(f.prezzo >= fila[i - 1].prezzo - 1e-9);
        assert.ok(A.foglie(f.albero).length < A.foglie(fila[i - 1].albero).length);
        assert.ok(errori(f.albero) >= errori(fila[i - 1].albero));
    });
});

test('foresta e spinta', () => {
    const F = A.foresta(X, y, { alberi: 80, quante: 1, seme: 3 });
    assert.ok(F.fuori.at(-1) < 0.1);
    circa(somma(A.votiDi(F.alberi, [4.9, 1.7])), 1, 1e-12);
    const x = [-1.5, -1, 0.2, 1.1, 2],
        v = [-0.6, 0.1, 0.9, 0.4, -0.7],
        S = A.scalino(x, v, 2);
    tutti(x.map(S.f), [-0.6, 1.4 / 3, 1.4 / 3, 1.4 / 3, -0.7], 1e-9);
    const D = A.misure('onda', 40, 0.15, 2),
        G = A.spinta(D.x, D.y, { passi: 60, quota: 0.3 }),
        errore = k => A.erroreDi(q => G.f(q, k), D.x, D.y);
    [1, 5, 20, 60].reduce((prima, k) => {
        assert.ok(errore(k) < prima);
        return errore(k);
    }, errore(0));
    // il resto conservato a ogni passo è davvero ciò che manca
    G.pezzi[7].resto.forEach((e, i) => circa(e, D.y[i] - G.f(D.x[i], 7), 1e-9));
});

test('vettori di supporto: gli stessi pesi, e le condizioni di ottimo', () => {
    const s = y.map(v => (v ? 1 : -1));
    for (const [C, w, b, e] of [
        [1, [2.182925, 2.253656], -14.414868, 5],
        [1000, [3.999632, 7.997118], -32.594616, 6]
    ]) {
        const M = A.vettoriDiSupporto(X, s, { C, tolleranza: 1e-7, giri: 2e6 });
        tutti(A.pesiDi(X, s, M), w, 0.01 * w[1], `C=${C}`);
        circa(M.b, b, 0.15);
        assert.equal(M.sbagliati.length, e);
        circa(M.margine, 1 / Math.hypot(...w), 0.002);
        circa(somma(M.a.map((v, i) => v * s[i])), 0, 1e-6);
        X.forEach((x, i) => {
            const m = s[i] * M.f(x);
            if (M.a[i] < 1e-9) assert.ok(m >= 1 - 1e-3);
            else if (M.a[i] > C - 1e-9) assert.ok(m <= 1 + 1e-3);
            else circa(m, 1, 1e-3);
        });
    }
    const R = A.vettoriDiSupporto(X, s, { C: 10, kernel: A.KERNEL.gauss({ gamma: 0.5 }), tolleranza: 1e-7 });
    tutti([R.f([4.8, 1.6]), R.f([5, 2])], [-0.266681, 2.150628], 1e-3);
    assert.equal(R.sbagliati.length, 5);
    // un kernel è un prodotto scalare in un altro spazio
    const salita = ([a, b]) => [1, Math.SQRT2 * a, Math.SQRT2 * b, a * a, Math.SQRT2 * a * b, b * b];
    circa(A.KERNEL.polinomio()([1.2, -0.4], [0.7, 2]), A.scalare(salita([1.2, -0.4]), salita([0.7, 2])), 1e-12);
});

test('processi gaussiani', () => {
    const x = [-1.5, -1, 0.2, 1.1, 2],
        v = [-0.6, 0.1, 0.9, 0.4, -0.7],
        G = A.processo(x, v, { lunga: 0.8, alta: 1.2, rumore: 0.2 });
    tutti([G.in(0.5).media, G.in(3).media], [0.838006, -0.456662], 1e-5);
    tutti([G.in(0.5).deviazione, G.in(3).deviazione], [0.240442, 1.034676], 1e-5);
    circa(G.credibile, -5.466783, 1e-5);
    circa(G.in(40).deviazione, 1.2, 1e-9, 'lontano dai dati si torna alla partenza');
});

test('gruppi: le medie calano sempre e su pochi punti il migliore tentativo è l’ottimo', () => {
    const r = generatore(9);
    for (let g = 0; g < 8; g++) {
        const P = Array.from({ length: 9 }, () => [r(), r()]),
            K = A.kMedie(P, P.slice(0, 3));
        K.passi.forEach((p, i) => assert.ok(!i || p.inerzia <= K.passi[i - 1].inerzia + 1e-12));
        let ottimo = Infinity;
        for (let c = 0; c < 3 ** 8; c++) {
            const h = P.map((_, i) => (i ? Math.floor(c / 3 ** (i - 1)) % 3 : 0)),
                C = [0, 1, 2].map(m => P.filter((_, i) => h[i] === m));
            if (C.some(q => !q.length)) continue;
            const centri = C.map(q => [0, 1].map(j => media(q.map(p => p[j]))));
            ottimo = Math.min(ottimo, A.inerzia(P, centri, h));
        }
        circa(A.kMedieMigliore(P, 3, { tentativi: 40, seme: g + 1 }).inerzia, ottimo, 1e-9);
    }
    const m = VINI[0].map((_, j) => media(VINI.map(v => v[j]))),
        d = m.map((c, j) => Math.sqrt(somma(VINI.map(v => (v[j] - c) ** 2)) / 177)),
        Z = VINI.map(v => v.map((x, j) => (x - m[j]) / d[j])),
        K = A.kMedieMigliore(Z, 3, { seme: 2 });
    circa(K.inerzia, 1270.749115, 1e-4);
    circa(A.accordo(K.gruppi, VITIGNO), 0.897495, 1e-5);
    circa(A.sagoma(Z, K.gruppi).media, 0.284859, 1e-5);
    const G = A.kMedieMigliore(VINI, 3, { seme: 2 });
    circa(G.inerzia / 2370689.686783, 1, 1e-8);
    circa(A.accordo(G.gruppi, VITIGNO), 0.371114, 1e-5);
});

test('fusioni, densità, miscugli', () => {
    const P = X.slice(0, 30);
    for (const [l, h, n] of [
        ['singolo', [0.282843, 0.316228, 0.316228], [26, 3, 1]],
        ['completo', [0.8, 0.824621, 1.838478], [15, 10, 5]],
        ['medio', [0.476983, 0.599403, 0.887579], [19, 7, 4]]
    ]) {
        const F = A.fusioni(P, l);
        tutti(
            F.slice(-3).map(f => f.altezza),
            h,
            1e-5,
            l
        );
        assert.deepEqual(
            [...A.ordineDi(30, F)].sort((a, b) => a - b),
            P.map((_, i) => i)
        );
        const g = A.taglia(30, F, (F.at(-3).altezza + F.at(-2).altezza) / 2 + 1e-9);
        if (l !== 'singolo')
            assert.deepEqual(
                [0, 1, 2].map(k => g.filter(v => v === k).length).sort((a, b) => b - a),
                n
            );
    }
    const D = A.densita(X, 0.21, 4),
        quanti = k => D.gruppi.filter(v => v === k).length;
    assert.deepEqual([D.quanti, quanti(-1), quanti(0), quanti(1), quanti(2)], [3, 12, 64, 18, 6]);
    const M = A.miscuglio(
        [1, 1.2, 0.8, 1.1, 5, 5.3, 4.8, 5.1, 5.2],
        [
            { peso: 0.5, media: 0, larga: 2 },
            { peso: 0.5, media: 6, larga: 2 }
        ]
    );
    M.forEach((p, i) => assert.ok(!i || p.credibile >= M[i - 1].credibile - 1e-9));
    tutti(
        M.at(-1).campane.map(c => c.media),
        [1.025, 5.08],
        1e-6
    );
    tutti(
        M.at(-1).campane.map(c => c.peso),
        [4 / 9, 5 / 9],
        1e-6
    );
    const tre = A.macchie(
            [0, 1, 2].map(k => ({ centro: [4 * k, (k % 2) * 4], larga: [0.5, 0.5], quanti: 25 })),
            3
        ).flat(),
        caso = A.macchie([{ centro: [0, 0], larga: [1, 1], quanti: 75 }], 5).flat();
    assert.equal(A.quantiGruppi(A.scartoDalCaso(tre, 5)), 3);
    assert.equal(A.quantiGruppi(A.scartoDalCaso(caso, 5)), 1);
});

test('componenti principali: autovalori, assi, ricostruzione', () => {
    const G = A.componenti(VINI),
        Z = A.componenti(VINI, { pari: true });
    tutti(G.quote.slice(0, 3), [0.998091, 0.001736, 0.000095], 1e-6);
    tutti(Z.valori.slice(0, 5), [4.70585, 2.496974, 1.446072, 0.918974, 0.853228], 1e-5);
    tutti(
        Z.assi[0].map(Math.abs).slice(0, 7),
        [0.144329, 0.245188, 0.002051, 0.23932, 0.141992, 0.394661, 0.422934],
        1e-5
    );
    circa(somma(Z.valori), 13, 1e-9);
    Z.assi.forEach((a, i) => Z.assi.forEach((b, j) => circa(A.scalare(a, b), +(i === j), 1e-9)));
    tutti(A.ricostruisci(Z, Z.punteggi[5], 13), VINI[5], 1e-8);
    // l'errore medio di una ricostruzione è la somma degli autovalori lasciati fuori
    const errore = k =>
        somma(
            VINI.map((v, i) => {
                const q = A.ricostruisci(Z, Z.punteggi[i], k);
                return somma(v.map((x, j) => ((x - q[j]) / Z.scale[j]) ** 2));
            })
        ) / 177;
    for (const k of [1, 2, 5]) circa(errore(k), somma(Z.valori.slice(k)), 1e-8);
    const P = VINI.map(v => [v[0], v[9]]),
        C = A.componenti(P),
        angolo = (Math.atan2(C.assi[0][1], C.assi[0][0]) * 180) / Math.PI;
    circa(A.varianzaLungo(P, angolo), C.valori[0], 1e-9);
    for (const g of [0, 30, 77, 120]) assert.ok(A.varianzaLungo(P, g) <= C.valori[0] + 1e-9);
    const caso = A.dalCaso(VINI, { volte: 40 });
    assert.equal(Z.valori.filter((v, i) => v > caso[i]).length, 3);
});

const RETE = [
    { nome: 'P', genitori: [], tabella: { '': 0.2 } },
    { nome: 'I', genitori: ['P'], tabella: { 0: 0.4, 1: 0.01 } },
    { nome: 'E', genitori: ['P', 'I'], tabella: { '00': 0, '01': 0.9, 10: 0.8, 11: 0.99 } }
];
/** Una rete a caso: cinque o sei nodi, al più tre genitori ciascuno. */
function aCaso(r, quanti) {
    const nomi = [...'ABCDEF'].slice(0, quanti);
    return nomi.map((nome, i) => {
        const genitori = nomi
            .slice(0, i)
            .filter(() => r() < 0.45)
            .slice(0, 3);
        return {
            nome,
            genitori,
            tabella: Object.fromEntries(
                Array.from({ length: 2 ** genitori.length }, (_, k) => [
                    genitori.length ? k.toString(2).padStart(genitori.length, '0') : '',
                    0.05 + 0.9 * r()
                ])
            )
        };
    });
}
test('reti: eliminare e sommare tutto danno la stessa risposta', () => {
    circa(A.elencando(RETE, 'P', { E: 1 })[1], 0.16038 / 0.44838, 1e-9);
    const r = generatore(21);
    for (let g = 0; g < 30; g++) {
        const R = aCaso(r, 6),
            indizi = { F: +(r() < 0.5), C: +(r() < 0.5) };
        for (const nome of ['A', 'B', 'E'])
            tutti(A.eliminando(R, nome, indizi).p, A.elencando(R, nome, indizi), 1e-10, nome);
        const ordine = ['E', 'D', 'B', 'A'];
        tutti(A.eliminando(R, 'A', indizi, ordine).p, A.elencando(R, 'A', indizi), 1e-10);
    }
});
test('cammini: chiusi vuol dire indipendenti, in ogni rete a caso', () => {
    const r = generatore(5);
    let chiusi = 0,
        aperti = 0;
    for (let g = 0; g < 60; g++) {
        const R = aCaso(r, 5),
            noti = ['B', 'C', 'D'].filter(() => r() < 0.4),
            differenza = Math.max(
                ...A.combinazioni(R, noti).map(c =>
                    Math.abs(A.elencando(R, 'E', { ...c, A: 0 })[1] - A.elencando(R, 'E', { ...c, A: 1 })[1])
                )
            );
        if (A.separati(R, 'A', 'E', noti)) {
            chiusi++;
            circa(differenza, 0, 1e-12);
        } else {
            aperti++;
            assert.ok(differenza > 1e-9);
        }
    }
    assert.ok(chiusi > 8 && aperti > 8, `${chiusi} chiusi, ${aperti} aperti`);
});
test('reti: estrazioni e interventi', () => {
    const vero = A.elencando(RETE, 'P', { E: 1 })[1];
    for (const modo of ['scarta', 'pesa', 'cambia']) {
        const E = A.estraendo(RETE, 'P', { E: 1 }, { modo, quante: 40000, seme: 6 });
        circa(E.stime.at(-1)[1], vero, 0.02, modo);
        if (modo === 'scarta') circa(E.tenuti / 40000, 0.44838, 0.01);
    }
    // accendere l'irrigatore con le proprie mani non dice nulla sulla pioggia
    circa(A.elencando(A.intervieni(RETE, 'I', 1), 'P')[1], 0.2, 1e-12);
    assert.ok(A.elencando(RETE, 'P', { I: 1 })[1] < 0.01);
});
test('stati nascosti: confronto con tutte le file possibili', () => {
    const M = {
            inizio: [0.6, 0.4],
            passa: [
                [0.8, 0.2],
                [0.3, 0.7]
            ],
            mostra: [
                [0.7, 0.2, 0.1],
                [0.1, 0.3, 0.6]
            ]
        },
        segni = [0, 2, 1, 2, 2, 0, 1],
        n = segni.length,
        file = Array.from({ length: 2 ** n }, (_, k) => {
            const s = Array.from({ length: n }, (__, t) => (k >> t) & 1),
                p = s.reduce((q, v, t) => q * (t ? M.passa[s[t - 1]][v] : M.inizio[v]) * M.mostra[v][segni[t]], 1);
            return { s, p };
        }),
        tot = somma(file.map(f => f.p)),
        H = A.nascosti(M, segni);
    circa(H.credibile, Math.log(tot), 1e-10);
    for (let t = 0; t < n; t++) circa(H.tutti[t][1], somma(file.filter(f => f.s[t]).map(f => f.p)) / tot, 1e-10);
    circa(H.finora[n - 1][1], H.tutti[n - 1][1], 1e-12);
    assert.deepEqual(H.strada, file.reduce((a, b) => (b.p > a.p ? b : a)).s);
});
test('una striscia arrotolata: la strada fra vicini ritrova l’ordine, l’ombra più lunga no', () => {
    const P = A.rotolo(120, 0.03, 1),
        vero = P.map((_, i) => i),
        D = A.distendi(P, 5),
        ombra = A.componenti(P).punteggi.map(s => s[0]);
    assert.ok(Math.abs(A.ordineComune(D.posti, vero)) > 0.99);
    assert.ok(Math.abs(A.ordineComune(ombra, vero)) < 0.8);
    // Troppi vicini aprono scorciatoie fra un giro e l'altro, troppo pochi lasciano la striscia a pezzi.
    assert.ok(Math.abs(A.ordineComune(A.distendi(P, 14).posti, vero)) < 0.9);
    assert.equal(A.distendi(P, 1).posti, null);
    assert.equal(
        A.distendi(
            [
                [0, 0],
                [0, 1],
                [1, 0],
                [50, 50],
                [50, 51],
                [51, 50]
            ],
            2
        ).posti,
        null
    );
    assert.equal(A.ordineComune([1, 2, 3], [10, 20, 30]), 1);
    assert.equal(A.ordineComune([1, 2, 3], [3, 2, 1]), -1);
});
