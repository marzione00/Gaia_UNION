// Le lezioni su rumore e hardware (3.19.0): ogni laboratorio si apre con dati sensati, e i numeri detti nel testo tornano,
// ricalcolati qui con strade diverse da quelle del motore: matrici scritte per esteso, elenchi completi di errori, integrali.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as Q from '../../src/frontiera/quantistica.js';
import { completa, DI_RUMORE, REGOLE } from './aiuti-rumore.mjs';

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
    /** Lo scarto in proporzione, per i numeri molto grandi o molto piccoli. */
    circa = (a, b, quota = 0.02, nota = '') => vicino(a / b, 1, quota, nota),
    somma = v => v.reduce((s, x) => s + x, 0),
    bit = p => somma(p.map(q => (q > 0 ? -q * Math.log2(q) : 0))),
    /** La matrice densità di una ricetta con vettori reali: [[p00, p01], [p10, p11]]. */
    matrice = ricetta => [0, 1].map(i => [0, 1].map(j => somma(ricetta.map(([p, v]) => p * v[i] * v[j])))),
    punto = ([[a, b], [, d]]) => [2 * b, 0, a - d],
    gradi = g => [Math.cos((g * Math.PI) / 360), Math.sin((g * Math.PI) / 360)];

/** Le configurazioni di un laboratorio, una per scelta, complete dei valori predefiniti. */
const varianti = (id, c) =>
        (c.scelte || [{}]).map(({ nome, ...proprie }) => {
            const { scelte, ...comune } = c;
            assert.ok(!scelte || (scelte.length > 1 && nome));
            return completa(id, { ...comune, ...proprie });
        }),
    esempi = lezione => {
        const [, id, riga] = [...testo(`${lezione}.md`).matchAll(LABORATORIO)].find(([, id]) => DI_RUMORE.includes(id));
        return varianti(id, JSON.parse(riga));
    };

test('i laboratori su rumore, macchine e codici si aprono con ogni loro configurazione, nelle due lingue', () => {
    const visti = new Set();
    let blocchi = 0;
    for (const c of cartelle)
        for (const f of fs.readdirSync(c).filter(f => f.endsWith('.md')))
            for (const [, id, riga] of testo(f, c).matchAll(LABORATORIO)) {
                if (!DI_RUMORE.includes(id)) continue;
                blocchi++;
                for (const v of varianti(id, JSON.parse(riga)))
                    try {
                        REGOLE[id](v);
                        visti.add(`${id}/${v.vista}`);
                    } catch (errore) {
                        assert.fail(`${f}, ${id} ${JSON.stringify(v).slice(0, 160)}: ${errore.message}`);
                    }
            }
    assert.deepEqual([blocchi, visti.size], [2 * 12, 12]);
});

test('matrici densità 1: ricette, letture, purezza, entropia', () => {
    const zeroPiu = matrice([
        [0.5, gradi(0)],
        [0.5, gradi(90)]
    ]);
    vicini(zeroPiu.flat(), [0.75, 0.25, 0.25, 0.25], 1e-12);
    const l = Math.hypot(...punto(zeroPiu));
    vicini([(1 + l * l) / 2, (1 + l) / 2, bit([(1 + l) / 2, (1 - l) / 2])], [0.75, 0.854, 0.6], 0.001);
    vicino(Q.entropiaDi(punto(zeroPiu)), 0.6, 0.001);
    // le due corde della figura portano nello stesso punto
    const corda = matrice([
        [0.5, gradi(60)],
        [0.5, gradi(-60)]
    ]);
    vicini(corda.flat(), [0.75, 0, 0, 0.25], 1e-12);
    vicini(
        punto(
            matrice([
                [1 / 3, gradi(0)],
                [1 / 3, gradi(120)],
                [1 / 3, gradi(240)]
            ])
        ),
        [0, 0, 0],
        1e-12
    );
    vicino(Math.log2(3), 1.58, 0.006);
    // la sorgente difettosa, l'indovinello, gli esercizi
    vicino((1 + 0.94) / 2, 0.97, 1e-12);
    vicino(Q.siDistinguono([0, 0, 0], [1, 0, 0]), 0.75, 1e-12);
    const r = [0.6, 0, 0.2];
    vicini([(1 + r[0]) / 2, Q.purezza(r)], [0.8, 0.7], 1e-12);
    vicino((Math.acos(0.8) * 180) / Math.PI, 36.87, 0.01);
    const [, piuMeno, terza] = esempi('matrici-densita-e-canali-1').map(c =>
        Q.puntoDi([
            [c.peso, Q.sulBordo(c.primo)],
            [1 - c.peso, Q.sulBordo(c.secondo)]
        ])
    );
    vicini(piuMeno, [0, 0, 0], 1e-12);
    vicini(terza, punto(zeroPiu), 1e-12);
});

test('matrici densità 2: metà di una coppia, legame, chi sceglie da lontano', () => {
    const casi = [
        // ampiezze, diagonale e fuori, lunghezza, legame, entropia
        [[Math.sqrt(3) / 2, 0, 0, 1 / 2], [0.75, 0, 0.25], 0.5, Math.sqrt(3) / 2, 0.811],
        [[1, 1, 1, 0].map(x => x / Math.sqrt(3)), [2 / 3, 1 / 3, 1 / 3], Math.sqrt(5) / 3, 2 / 3, 0.55],
        [[2, 1, 1, 2].map(x => x / Math.sqrt(10)), [0.5, 0.4, 0.5], 0.8, 0.6, 0.469],
        [[Math.sqrt(0.9), 0, 0, Math.sqrt(0.1)], [0.9, 0, 0.1], 0.8, 0.6, 0.469]
    ];
    for (const [[a, b, c, d], attesa, lunga, legame, H] of casi) {
        const righe = [a * a + b * b, a * c + b * d, c * c + d * d],
            l = Math.hypot(2 * righe[1], righe[0] - righe[2]);
        vicini(righe, attesa, 1e-12);
        vicini([l, 2 * Math.abs(a * d - b * c), bit([(1 + l) / 2, (1 - l) / 2])], [lunga, legame, H], 0.001);
        vicino(l * l + legame * legame, 1, 1e-9);
        vicini(Q.metaDi([a, b, c, d]), [2 * righe[1], 0, righe[0] - righe[2]], 1e-12);
        // qualunque direzione scelga chi è lontano, la media non cambia
        for (const g of [0, 35, 90, 140]) {
            const R = Q.ricettaLontana([a, b, c, d], g);
            vicini(Q.puntoDi(R), [2 * righe[1], 0, righe[0] - righe[2]], 1e-12);
        }
    }
    // lo scarto lasciato in giro: ⟨s0|s1⟩ = 1/2 dimezza x
    vicino((1 + 0.5) / 2, 0.75, 1e-12);
    // la media di Page per dieci qubit su venti, dalla somma esatta
    const m = 1024;
    let H = 0;
    for (let k = m + 1; k <= m * m; k++) H += 1 / k;
    H -= (m - 1) / (2 * m);
    vicini([H / Math.LN2, 10 - H / Math.LN2], [9.28, 0.72], 0.002);
});

test('matrici densità 3: i rumori come somme di matrici, le fedeltà, l’ordine', () => {
    const per = (A, B) => A.map(r => B[0].map((_, j) => somma(r.map((x, k) => x * B[k][j])))),
        tras = A => A[0].map((_, j) => A.map(r => r[j])),
        canale = (K, R) =>
            K.map(k => per(per(k, R), tras(k))).reduce((A, B) => A.map((r, i) => r.map((x, j) => x + B[i][j]))),
        volte = (s, A) => A.map(r => r.map(x => s * x)),
        [I, X, Z] = [
            [
                [1, 0],
                [0, 1]
            ],
            [
                [0, 1],
                [1, 0]
            ],
            [
                [1, 0],
                [0, -1]
            ]
        ],
        scambio = p => [volte(Math.sqrt(1 - p), I), volte(Math.sqrt(p), X)],
        segno = p => [volte(Math.sqrt(1 - p), I), volte(Math.sqrt(p), Z)],
        caduta = g => [
            [
                [1, 0],
                [0, Math.sqrt(1 - g)]
            ],
            [
                [0, Math.sqrt(g)],
                [0, 0]
            ]
        ],
        stato = g => matrice([[1, gradi(g)]]);
    vicini(punto(canale(scambio(0.1), stato(60))), [0.866, 0, 0.4], 5e-4);
    vicino(Math.hypot(0.866, 0.4), 0.954, 5e-4);
    vicino(canale(scambio(0.1), stato(0))[0][0], 0.9, 1e-12);
    const obliquo = (Math.acos(0.8) * 180) / Math.PI;
    vicini(punto(canale(segno(0.15), stato(obliquo))), [0.42, 0, 0.8], 1e-9);
    vicini(
        [
            canale(caduta(0.2), canale(scambio(0.1), stato(180))),
            canale(scambio(0.1), canale(caduta(0.2), stato(180)))
        ].map(R => punto(R)[2]),
        [-0.44, -0.48],
        1e-9
    );
    // la fedeltà media, sommando su sei stati agli estremi dei tre assi
    const media = R => somma([0, 1, 2].map(i => 0.5 + R.k[i] / 2)) / 3;
    vicini(
        [media(Q.RUMORI.scambio(0.1)), media(Q.RUMORI.perdita(0.1)), media(Q.RUMORI.caduta(0.1))],
        [0.933, 0.95, 0.966],
        5e-4
    );
    vicino(media(Q.RUMORI.perdita(0.4 / 3)), media(Q.RUMORI.scambio(0.1)), 1e-12);
    vicino(Math.log(0.5) / Math.log(0.99), 69, 0.05);
    assert.deepEqual([4 ** 2 * (4 ** 2 - 1), 4 ** 3 * (4 ** 3 - 1)], [240, 4032]);
    // le quattro scelte del laboratorio schiacciano la palla come dice la lezione
    const lati = esempi('matrici-densita-e-canali-3').map(c => Q.RUMORI[c.rumore](c.p).k);
    assert.ok(lati[0][0] === 1 && lati[1][2] === 1 && new Set(lati[2]).size === 1 && lati[3][0] > lati[3][2]);
});

test('matrici densità 4: tempi, porte, echi', () => {
    const phi = (T1, T2) => 1 / (1 / T2 - 1 / (2 * T1));
    vicini([phi(68, 89), phi(80, 100)], [258, 267], 0.6);
    vicino(1 / (1 / 320 + 1 / phi(80, 100)), 145, 0.5);
    const errore = (t, T1, T2) => t / (6 * T1) + t / (3 * T2);
    circa(errore(0.025, 68, 89), 1.5e-4, 0.05);
    circa(errore(0.5, 68, 89), 3.1e-3);
    // la formula breve contro la fedeltà media del rumore vero
    circa(1 - Q.fedeltaMedia(Q.attesa(68, 89, 0.5)), errore(0.5, 68, 89), 0.01);
    vicini([Math.SQRT2 / 5, (Math.SQRT2 / 5 / (2 * Math.PI)) * 1000], [0.283, 45], 0.05);
    vicini([Math.exp(-50 / 68), Math.exp(-0.3), -100 * Math.log(0.9)], [0.48, 0.74, 10.5], 0.04);
    assert.ok(Math.exp(-50 / 68) ** 100 < 1e-31);
    vicino(Math.sqrt(2 * Math.LN2) / (2 * Math.PI * 0.01), 18.7, 0.05);
    // l'eco con la frequenza che si sposta: v = 1, δ0 = 0,7, T = 2; integrale a tratti
    const fase = tagli => {
        let s = 0;
        const N = 40000,
            T = 2;
        for (let i = 0; i < N; i++) {
            const t = ((i + 0.5) * T) / N,
                segno = (-1) ** tagli.filter(c => c * T < t).length;
            s += (segno * (0.7 + t) * T) / N;
        }
        return s;
    };
    vicino(Math.abs(fase([0.5])), (1 * 2 ** 2) / 4, 1e-3);
    vicino(fase([0.25, 0.75]), 0, 1e-3);
    vicini([Math.exp(-1), Math.exp(-3)], [0.37, 0.05], 0.003);
});

test('piattaforme 1: il calore, il pompaggio, la lettura', () => {
    // costanti scritte qui: h in joule per hertz, k in joule per kelvin
    const [h, k] = [6.62607015e-34, 1.380649e-23],
        x = (f, T) => (h * f * 1e9) / (k * T * 1e-3),
        p = (f, T) => 1 / (1 + Math.exp(x(f, T)));
    vicino(x(1, 1), 48, 0.01);
    vicini([1e6 * p(5, 20), 100 * p(28, 1000)], [6, 21], 0.4);
    vicino(100 * p(5, 50), 0.82, 0.005);
    vicino((1 - p(5, 50)) ** 100, 0.44, 0.005);
    circa(p(6, 30), 6.8e-5);
    vicino((48 * 5) / Math.log(99), 52, 0.3);
    vicini([Math.log(99), Math.log(99) / x(28, 1000)], [4.6, 3.4], 0.03);
    vicino((k * 300) / h / 1e12, 6.3, 0.06);
    vicino(Math.log(5e4) / Math.log(1.5), 26.7, 0.02);
    vicino(0.02 * 0.005 + 0.98 * 0.005, 0.005, 1e-12);
    const n = 1 / (Math.E - 1);
    vicini([n, 2 * n + 1, 100 / (2 * n + 1), 1 / (2 * n + 1), Math.tanh(0.5)], [0.582, 2.16, 46.2, 0.46, 0.46], 0.03);
    // le quattro scelte: fredde le prime e la luce, a metà lo ione nella stanza
    const quote = esempi('piattaforme-fisiche-1').map(c => p(c.frequenza, c.temperatura));
    assert.ok(quote[0] < 1e-5 && quote[1] < 1e-5 && quote[3] < 1e-10);
    vicino(quote[2], 0.5, 0.001);
});

test('piattaforme 2: i livelli del transmon con una matrice più grande, le fughe, i tempi', () => {
    // autovalori per bisezione del determinante a tre termini, su 81 cariche
    const livelli = (EJ, EC, ng) => {
            const sotto = x => {
                let q = 1,
                    n = 0;
                for (let c = -40; c <= 40; c++) {
                    q = 4 * EC * (c - ng) ** 2 - x - (c > -40 ? (EJ / 2) ** 2 / (q || 1e-300) : 0);
                    if (q < 0) n++;
                }
                return n;
            };
            return [0, 1, 2].map(k => {
                let [a, b] = [-EJ - 1, 20 * (EJ + EC)];
                for (let i = 0; i < 100; i++) {
                    const m = (a + b) / 2;
                    if (sotto(m) > k) b = m;
                    else a = m;
                }
                return a;
            });
        },
        riga = r => {
            const [E, M] = [0, 0.5].map(g => livelli(0.25 * r, 0.25, g));
            return [E[1] - E[0], 1000 * (E[2] - 2 * E[1] + E[0]), 1000 * Math.abs(M[1] - M[0] - E[1] + E[0])];
        };
    for (const [r, f, a, balla] of [
        [5, 1.41, -881, 268],
        [10, 1.98, -637, 63],
        [20, 2.89, -364, 4.4],
        [50, 4.74, -287, 0.01],
        [100, 6.81, -274, 6e-6]
    ]) {
        const [f01, an, b] = riga(r);
        vicino(f01, f, 0.006, `f01 con rapporto ${r}`);
        vicino(an, a, 0.6, `anarmonia con rapporto ${r}`);
        circa(b, balla, 0.06, `disturbo con rapporto ${r}`);
        circa(1000 * Q.transmon(0.25 * r, 0.25).balla, b, 0.02);
    }
    vicino(Math.sqrt(8 * 5 * 0.25) - 0.25, 2.91, 0.03);
    vicini([5.25 ** 2 / 2, 5.25 ** 2 / 2 / 0.25, 1000 / 287], [13.8, 55, 3.5], 0.2);
    // e²/2C = h·E_C; corrente critica 2e·E_J·2π
    const e = 1.602176634e-19;
    vicini([(e / (2 * 6.62607015e-34 * 0.25e9)) * e * 1e15, 2 * e * 13.78e9 * 2 * Math.PI * 1e9], [77, 28], 0.6);
    const fuga = (d, a) => Q.impulso(d, a)[2];
    vicino(fuga(5, -0.287), 0.062, 0.001);
    circa(fuga(8, -0.287), 1.5e-4, 0.06);
    circa(fuga(20, -0.287), 1.6e-5, 0.06);
    circa(fuga(10, -0.287), 2.7e-4, 0.03);
    circa(fuga(14, -0.205), 2.7e-4, 0.03);
    vicini(
        [268e-3, 10.4e-6, 6.2e-9].map((f, i) => [1, 1e-3, 1e-6][i] / (2 * Math.PI * f)),
        [0.6, 15.3, 25.7],
        0.8
    );
    vicini([Math.sqrt(32) - 0.2, 5.25 / Math.SQRT2 - 0.25], [5.46, 3.46], 0.005);
    vicino(20 / 2 - 0.25 + 19 + 18 + 17 + 16 + 15, 94.75, 1e-12);
});

test('piattaforme 3: blocco, ioni, tempi delle porte', () => {
    const C6 = 862690,
        V = r => C6 / r ** 6,
        R = o => (C6 / o) ** (1 / 6);
    vicini([R(2), R(1), R(8), R(4)], [8.7, 9.8, 6.9, 7.7], 0.05);
    vicini([V(5), V(4), V(8)], [55, 211, 3.3], 0.4);
    circa(2 ** 2 / (2 * V(5) ** 2), 6.6e-4);
    vicino(4 / Math.sqrt(0.002), 89, 0.5);
    vicini([(C6 / 89) ** (1 / 6), 4.6 / R(4)], [4.6, 0.6], 0.02);
    vicino(250 / Math.SQRT2, 177, 0.3);
    // l'equazione dei due atomi risolta a piccoli passi: ψ' = −2πi H ψ
    const corsa = (r, omega, T) => {
        const g = omega / Math.SQRT2,
            H = [
                [0, g, 0],
                [g, 0, g],
                [0, g, V(r)]
            ],
            N = 200000,
            h = T / N;
        let [re, im] = [
            [1, 0, 0],
            [0, 0, 0]
        ];
        const agisce = v => H.map(q => 2 * Math.PI * somma(q.map((x, k) => x * v[k])));
        for (let i = 0; i < N; i++) {
            const m = re.map((x, k) => x + (h / 2) * agisce(im)[k]);
            im = im.map((x, k) => x - h * agisce(m)[k]);
            re = m.map((x, k) => x + (h / 2) * agisce(im)[k]);
        }
        return re.map((x, k) => x * x + im[k] * im[k]);
    };
    const [, uno, due] = corsa(5, 2, 0.177);
    assert.ok(uno > 0.995 && due < 0.0014);
    vicini(Object.values(Q.coppiaAtomi(5, 2)(0.177)).slice(1), [uno, due], 1e-3);
    // due ioni di bario in una trappola da un megahertz
    const m = 137 * 1.66053907e-27,
        w = 2 * Math.PI * 1e6,
        d = ((2 * 2.30707755e-28) / (m * w * w)) ** (1 / 3);
    vicino(d * 1e6, 3.7, 0.03);
    circa(d ** 3, 5.1e-17, 0.01);
    const vicinanza = [];
    for (let a = -3; a <= 3; a++)
        for (let b = -3; b <= 3; b++) if ((a || b) && 4 * Math.hypot(a, b) < R(4)) vicinanza.push([a, b]);
    assert.equal(vicinanza.length, 8);
});

test('piattaforme 4: il conto degli errori, le prove con porte a caso, il volume', () => {
    const attesi = (q, s, u, d, l) => q * s * u + (q / 2) * s * d + q * l;
    vicini([attesi(40, 20, 2.5e-5, 7.9e-4, 4.8e-4), attesi(40, 20, 3.5e-4, 3.3e-3, 7.7e-3)], [0.355, 1.91], 0.003);
    vicini([Math.exp(-0.355), Math.exp(-1.91)], [0.7, 0.15], 0.003);
    vicini([Math.exp(-1), Math.exp(-3), Math.exp(-10) * 2e4], [0.37, 0.05, 0.91], 0.003);
    const f = (0.28 / 0.43) ** (1 / 150);
    vicini([0.28 / 0.43, f, 0.43 / f ** 50], [0.651, 0.99714, 0.496], 5e-4);
    circa((1 - f) / 2, 1.4e-3, 0.03);
    vicini([-Math.log(0.48), Math.sqrt(0.73 / 1.5 / 7.9e-4), Math.sqrt(0.73 / 1.5 / 3.3e-3)], [0.73, 24.8, 12.2], 0.06);
    vicini([0.99 ** 100, 0.9995 ** 100, Math.exp(-0.4), Math.exp(-1.4)], [0.37, 0.95, 0.67, 0.25], 0.005);
    const g = (0.33 / 0.47) ** (1 / 99);
    vicini([0.33 / 0.47, g, 0.5 + 0.33 * g ** 200], [0.702, 0.99643, 0.66], 0.002);
    vicini([1 / 0.15 ** 2, 1 / 0.007 ** 2 / 1000], [44, 20], 0.5);
    // le tre macchine del laboratorio, rifatte con un prodotto porta per porta
    for (const c of esempi('piattaforme-fisiche-4')) {
        let P = 1;
        for (let s = 0; s < c.strati; s++) {
            for (let q = 0; q < c.qubit; q++) P *= 1 - c.uno;
            for (let q = 0; q + 1 < c.qubit; q += 2) P *= 1 - c.due;
        }
        for (let q = 0; q < c.qubit; q++) P *= 1 - c.lettura;
        vicino(Q.senzaGuasti(c).tutto, P, 1e-9);
    }
});

test('correzione 1 e 2: tre e nove qubit, contando gli errori uno per uno', () => {
    const tre = p => 3 * p ** 2 * (1 - p) + p ** 3;
    circa(tre(0.01), 2.98e-4);
    vicini([tre(0.05), tre(0.1), 0.5 + (1 - 2 * tre(0.001)) ** 1000 / 2], [0.00725, 0.028, 0.997], 5e-4);
    vicino(0.5 + (1 - 2 * 0.001) ** 1000 / 2, 0.5675, 1e-4);
    // I, X, Y, Z su ogni qubit: quante coppie ingannano, e l'errore finale con tutte le combinazioni
    const inganna = Array(10).fill(0);
    let coppieX = 0,
        coppieZ = 0;
    for (let k = 0; k < 4 ** 9; k++) {
        const e = Array.from({ length: 9 }, (_, i) => (k >> (2 * i)) & 3),
            x = e.map(v => +(v === 1 || v === 2)),
            z = e.map(v => +(v >= 2)),
            peso = e.filter(Boolean).length;
        if (Q.correggiNove(x, z).giusto) continue;
        inganna[peso]++;
        if (peso === 2 && !somma(z)) coppieX++;
        if (peso === 2 && !somma(x)) coppieZ++;
    }
    assert.deepEqual([inganna[0], inganna[1], inganna[2], coppieX, coppieZ], [0, 0, 144, 9, 27]);
    const fine = p => somma(inganna.map((n, w) => n * (p / 3) ** w * (1 - p) ** (9 - w)));
    vicini([100 * fine(0.01), 0.001 / fine(0.001)], [0.16, 62], 1.5);
    assert.ok(fine(0.084) < 0.084 && fine(0.086) > 0.086);
    // quante sindromi servono
    assert.deepEqual(
        [3, 4, 5, 7].map(n => [2 * (1 + 3 * n), 2 ** n]),
        [
            [20, 8],
            [26, 16],
            [32, 32],
            [44, 128]
        ]
    );
    assert.equal(64 - 22, 42);
});

test('correzione 3 e 4: sette qubit, superfici, distanze', () => {
    // il codice di Steane: la somma binaria dei numeri colpiti è il qubit indicato
    const guasti = Array(8).fill(0);
    for (let k = 0; k < 128; k++) {
        const c = [1, 2, 3, 4, 5, 6, 7].filter(q => (k >> (q - 1)) & 1),
            s = c.reduce((a, b) => a ^ b, 0);
        if ((c.length + +(s > 0) * (c.includes(s) ? -1 : 1)) % 2) guasti[c.length]++;
    }
    assert.deepEqual(guasti, [0, 0, 21, 7, 28, 0, 7, 1]);
    const fine = p => somma(guasti.map((n, k) => n * p ** k * (1 - p) ** (7 - k)));
    circa(fine(0.001), 2.09e-5);
    vicini([0.01 / fine(0.01), 0.001 / fine(0.001)], [5, 48], 0.3);
    assert.ok(fine(0.064) < 0.064 && fine(0.065) > 0.065);

    const conta = (d, k) => {
        const S = Q.superficie(d),
            n = d * d;
        let male = 0,
            tutti = 0;
        const prova = (da, scelti) => {
            if (scelti.length === k) {
                const e = Array(n).fill(0);
                for (const q of scelti) e[q] = 1;
                tutti++;
                male += +!Q.correggiSuperficie(S, e).giusto;
                return;
            }
            for (let q = da; q < n; q++) prova(q + 1, [...scelti, q]);
        };
        prova(0, []);
        return [male, tutti];
    };
    assert.deepEqual([conta(3, 1), conta(3, 2), conta(5, 2), conta(5, 3)].map(String), [
        '0,9',
        '18,36',
        '0,300',
        '292,2300'
    ]);
    // le tre distanze della tabella, con molte prove
    for (const [p, ...attese] of [
        [0.05, 0.037, 0.025, 0.017],
        [0.1, 0.12, 0.124, 0.128],
        [0.15, 0.22, 0.26, 0.29]
    ])
        attese.forEach((a, i) =>
            vicino(
                Q.provaSuperficie(Q.superficie(3 + 2 * i), p, 12000, 5) / 12000,
                a,
                0.013,
                `${p}, distanza ${3 + 2 * i}`
            )
        );
    // la fila in diagonale della lezione: due luci, e un rimedio di due qubit che completa l'attraversamento
    const [c] = esempi('correzione-degli-errori-4'),
        esito = Q.correggiSuperficie(
            Q.superficie(5),
            Array.from({ length: 25 }, (_, k) => +c.errori.includes(k))
        );
    assert.deepEqual([esito.luci.length, somma(esito.rimedio), esito.giusto], [2, 2, false]);

    const passi = (volte, L) => Math.ceil(Math.log(volte) / Math.log(L));
    assert.deepEqual([passi(1430, 2.14), passi(1430, 4), passi(1.43e-3 / 6.93e-13, 4)], [10, 6, 16]);
    assert.deepEqual([Q.distanzaPer(1e-6), Q.distanzaPer(1e-6, { passo: 4 })], [27, 19]);
    assert.deepEqual([27, 19, 39, 9].map(Q.qubitSuperficie), [1457, 721, 3041, 161]);
    vicini([(6200 * 1457) / 1e6, 5.5e-4 / 3.8e-5, 3.8e-5 / 5e-6, 12 * (2 * 12 ** 2 - 1)], [9, 14.5, 7.6, 3444], 0.05);
});
