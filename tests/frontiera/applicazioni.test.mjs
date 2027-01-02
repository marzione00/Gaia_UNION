// I motori delle applicazioni quantistiche (3.22.0): catene di spin, idrogeno, circuiti con parametri, codifiche dei dati. Ogni
// risultato si confronta con una strada diversa: matrici scritte per esteso, serie dell'esponenziale, valori pubblicati.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as Q from '../../src/frontiera/quantistica.js';
import { applica as passa, base, finale, probabilita } from '../../src/frontiera/circuiti.js';
import { assiDi } from '../../src/frontiera/apprendimento/componenti.js';
import { generatore } from '../../src/frontiera/probabilita.js';

const vicino = (a, b, e = 1e-9, nota = '') => assert.ok(Math.abs(a - b) <= e, `${nota}: ${a}, atteso ${b}`),
    vicini = (a, b, e = 1e-9, nota = '') => {
        assert.equal(a.length, b.length, nota);
        [...a].forEach((x, i) => vicino(x, b[i], e, `${nota} ${i}`));
    },
    numeri = n => Array.from({ length: n }, (_, k) => k),
    somma = v => [...v].reduce((s, x) => s + x, 0),
    // matrici complesse per esteso: ogni elemento è una coppia [parte reale, parte immaginaria]
    PAULI = {
        I: [
            [
                [1, 0],
                [0, 0]
            ],
            [
                [0, 0],
                [1, 0]
            ]
        ],
        X: [
            [
                [0, 0],
                [1, 0]
            ],
            [
                [1, 0],
                [0, 0]
            ]
        ],
        Y: [
            [
                [0, 0],
                [0, -1]
            ],
            [
                [0, 1],
                [0, 0]
            ]
        ],
        Z: [
            [
                [1, 0],
                [0, 0]
            ],
            [
                [0, 0],
                [-1, 0]
            ]
        ]
    },
    per = ([a, b], [c, d]) => [a * c - b * d, a * d + b * c],
    croce = (A, B) => A.flatMap(r => B.map(s => r.flatMap(x => s.map(y => per(x, y))))),
    matrice = parola => [...parola].map(l => PAULI[l]).reduce(croce),
    applica = (M, v) => M.map(r => r.reduce(([a, b], x, j) => [a + per(x, v[j])[0], b + per(x, v[j])[1]], [0, 0])),
    coppie = s => [...s.re].map((x, i) => [x, s.im[i]]),
    matriceDi = H =>
        H.map(({ a, parola }) => matrice(parola).map(r => r.map(([x, y]) => [a * x, a * y]))).reduce((A, B) =>
            A.map((r, i) => r.map(([x, y], j) => [x + B[i][j][0], y + B[i][j][1]]))
        ),
    /** e^(−iMt) v con la serie dell'esponenziale. */
    evolve = (M, t, v) => {
        let [termine, esce] = [v, v];
        for (let k = 1; k < 80; k++) {
            termine = applica(M, termine).map(([a, b]) => [(b * t) / k, (-a * t) / k]);
            esce = esce.map(([a, b], i) => [a + termine[i][0], b + termine[i][1]]);
        }
        return esce;
    },
    uguaglianza = (u, v) => {
        const [a, b] = u.reduce(
            ([s, t], [x, y], i) => [s + x * v[i][0] + y * v[i][1], t + x * v[i][1] - y * v[i][0]],
            [0, 0]
        );
        return a * a + b * b;
    },
    parole = n => (n ? parole(n - 1).flatMap(p => [...'IXYZ'].map(l => p + l)) : ['']),
    statoACaso = (n, caso) => {
        const v = numeri(2 ** n).map(() => [caso() - 0.5, caso() - 0.5]),
            l = Math.sqrt(somma(v.map(([a, b]) => a * a + b * b)));
        return { n, re: Float64Array.from(v, ([a]) => a / l), im: Float64Array.from(v, ([, b]) => b / l) };
    };

test('catene: le stringhe di Pauli agiscono come i prodotti di matrici', () => {
    const caso = generatore(3);
    for (const parola of parole(3)) {
        const s = statoACaso(3, caso),
            v = applica(matrice(parola), coppie(s)),
            esce = Q.conParola(parola, s);
        vicini(
            esce.re,
            v.map(([a]) => a),
            1e-12,
            parola
        );
        vicini(
            esce.im,
            v.map(([, b]) => b),
            1e-12,
            parola
        );
        const media = somma(coppie(s).map(([a, b], i) => a * v[i][0] + b * v[i][1]));
        vicino(Q.mediaDi(parola, s), media, 1e-12, parola);
    }
});

test('catene: la scala di CNOT realizza ogni stringa, con il numero di porte detto dalla legge', () => {
    const caso = generatore(5);
    for (const parola of parole(3)) {
        const theta = 6 * caso() - 3,
            lettere = [...parola].filter(l => l !== 'I').length,
            C = Q.circuitoParola(parola, theta),
            cnot = C.porte.filter(g => g.con.length === 1).length;
        assert.equal(cnot, 2 * Math.max(0, lettere - 1), parola);
        for (const inizio of [0, 5]) {
            const atteso = evolve(matrice(parola), theta / 2, coppie(base(3, inizio))),
                esce = coppie(C.porte.reduce(passa, base(3, inizio)));
            if (lettere) vicino(uguaglianza(atteso, esce), 1, 1e-10, parola);
        }
    }
});

test('catene: livelli, evoluzione e formula di Trotter', () => {
    for (const [n, J, h] of [
        [2, 1, 0.7],
        [4, 1, 0.5],
        [5, 1, 1.3]
    ]) {
        const M = matriceDi(Q.ising(n, J, h)).map(r => r.map(([a]) => a)),
            veri = assiDi(M)
                .map(a => a.valore)
                .sort((a, b) => a - b);
        vicini(
            Q.livelliDi(Q.ising(n, J, h), n).map(l => l.energia),
            veri,
            1e-7,
            `livelli ${n}`
        );
        // la scorciatoia di Pfeuty dà gli stessi primi livelli
        const pochi = Math.min(8, 2 ** n);
        vicini(Q.livelliBassi(n, J, h, pochi), veri.slice(0, pochi), 1e-6, `Pfeuty ${n}`);
    }
    const [n, J, h, t] = [4, 1, 0.7, 2],
        H = Q.ising(n, J, h),
        atteso = evolve(matriceDi(H), t, coppie(base(n, 0))),
        esatto = Q.evolutore(H, n, base(n, 0))(t);
    vicino(uguaglianza(atteso, coppie(esatto)), 1, 1e-8, 'evoluzione');
    const distanza = (ordine, passi) => {
        let s = base(n, 0);
        const C = Q.passoTrotter(n, { J, h }, t / passi, ordine);
        for (let k = 0; k < passi; k++) s = C.porte.reduce(passa, s);
        return Math.sqrt(Math.max(0, 2 - 2 * Math.sqrt(Q.somiglianza(s, esatto))));
    };
    for (const ordine of [1, 2]) {
        const [a, b] = [distanza(ordine, 10), distanza(ordine, 20)];
        vicino(a / b, 2 ** ordine, 0.25 * 2 ** ordine, `ordine ${ordine}`);
        for (const passi of [10, 20])
            assert.ok(distanza(ordine, passi) <= Q.limiteTrotter(n, { J, h }, t, passi, ordine), 'il limite vale');
    }
});

test('idrogeno: integrali del manuale di Szabo e Ostlund, energie pubblicate', () => {
    const { s, uno, salto, stesso, vicino: j, scambio, misto } = Q.integrali(1.4);
    // la somma di energia cinetica e attrazioni: 0,7600 − 1,2266 − 0,6538 e 0,2365 − 0,5974 − 0,5974
    vicini([s, uno, salto, stesso, j, scambio, misto], [0.6593, -1.1204, -0.9584, 0.7746, 0.5697, 0.297, 0.4441], 3e-4);
    const m = Q.idrogeno(1.4 * Q.BOHR);
    vicini([m.media, m.esatta], [-1.1167, -1.1373], 1e-4, 'energie a 1,4 raggi di Bohr');
    // minimo pubblicato per STO-3G a 0,735 Å
    vicino(Q.idrogeno(0.735).esatta, -1.137306, 2e-6);
    for (const d of [0.4, 0.75, 1.5, 3]) {
        const c = Q.idrogeno(d),
            t = Q.angoloMigliore(c),
            scale = numeri(3601).map(k => Q.energiaMolecola(c, (k * Math.PI) / 1800));
        vicino(Q.energiaMolecola(c, t), c.esatta, 1e-12, `minimo a ${d}`);
        vicino(Math.min(...scale), c.esatta, 1e-5, `ricerca a ${d}`);
        assert.ok(
            scale.every(e => e >= c.esatta - 1e-12),
            'principio variazionale'
        );
    }
    for (const x of [0, 0.3, 4, 29, 31]) {
        // la funzione di Boys come integrale fra 0 e 1
        const N = 20000,
            I = somma(numeri(N).map(k => Math.exp(-x * ((k + 0.5) / N) ** 2))) / N;
        vicino(Q.boys(x), I, 1e-8, `Boys ${x}`);
    }
});

test('circuiti con parametri: formula, regola dello spostamento, discesa', () => {
    const P = { J: 1, h: 0.7 },
        H = Q.ising(2, 1, 0.7),
        caso = generatore(8);
    for (let k = 0; k < 20; k++) {
        const v = [6 * caso() - 3, 6 * caso() - 3],
            d = 1e-5,
            numeriche = [0, 1].map(
                j =>
                    (Q.paesaggio(
                        P,
                        v.map((x, i) => (i === j ? x + d : x))
                    ) -
                        Q.paesaggio(
                            P,
                            v.map((x, i) => (i === j ? x - d : x))
                        )) /
                    (2 * d)
            );
        vicino(Q.energiaDi(H, finale(Q.circuitoDue(v))), Q.paesaggio(P, v), 1e-12);
        vicini(
            Q.derivate(Q.circuitoDue(v), Q.COMANDI_DUE, s => Q.energiaDi(H, s)),
            numeriche,
            1e-8
        );
    }
    const strada = Q.discesaDue(H, [2.4, 0.4], { quanti: 80 });
    vicino(Q.paesaggio(P, strada.at(-1)), -Math.hypot(1, 1.4), 1e-4, 'fondo della valle');
    // le stime con poche esecuzioni hanno la media giusta
    const s = finale(Q.circuitoDue([2.4, 0.4])),
        stime = numeri(400).map(() => Q.energiaStimata(H, s, 50, caso));
    vicino(somma(stime) / 400, Q.energiaDi(H, s), 0.03);
    // varianza delle derivate con angoli a caso, estratta
    for (const n of [2, 4]) {
        const prove = numeri(60000).map(() => {
                const a = numeri(n).map(() => 2 * Math.PI * caso());
                return [
                    (Math.sin(a[0]) / 2) * a.slice(1).reduce((p, x) => p * Math.cos(x / 2) ** 2, 1),
                    Math.sin(a[0]) / (2 * n)
                ];
            }),
            varianza = j => somma(prove.map(p => p[j] ** 2)) / prove.length,
            { insieme, unoPerUno } = Q.varianzaDerivata(n);
        vicino(varianza(0) / insieme, 1, 0.05);
        vicino(varianza(1) / unoPerUno, 1, 0.05);
    }
});

test('QAOA: tagli contati a mano, stato contro circuito, massimi noti', () => {
    const anello = n => numeri(n).map(k => [k, (k + 1) % n]),
        cubo = numeri(8).flatMap(a => [1, 2, 4].filter(b => !(a & b)).map(b => [a, a | b]));
    assert.equal(cubo.length, 12);
    assert.deepEqual([...Q.tagli(3, anello(3))], [0, 2, 2, 2, 2, 2, 2, 0]);
    // lo stesso stato con porte ordinarie: per ogni arco CNOT, giro, CNOT
    const [g, b] = [0.7, 0.35],
        porte = [
            ...numeri(4).map(q => ({ p: 'H', su: [q], con: [] })),
            ...anello(4).flatMap(([u, v]) => [
                { p: 'X', su: [v], con: [u] },
                { p: 'RZ', su: [v], con: [], a: -g },
                { p: 'X', su: [v], con: [u] }
            ]),
            ...numeri(4).map(q => ({ p: 'RX', su: [q], con: [], a: 2 * b }))
        ],
        T = Q.tagli(4, anello(4)),
        s = Q.statoQaoa(4, T, [g], [b]);
    vicini(
        [...s.re].map((x, i) => x * x + s.im[i] ** 2),
        probabilita(finale({ n: 4, porte })),
        1e-12
    );
    // un arco in un grafo senza triangoli con d vicini per nodo
    const formula = (d, c, m) => 0.5 + 0.5 * Math.sin(4 * m) * Math.sin(c) * Math.cos(c) ** (d - 1);
    for (const [n, archi, d] of [
        [6, anello(6), 2],
        [8, cubo, 3]
    ]) {
        const S = Q.tagli(n, archi);
        for (const [c, m] of [
            [0.4, 0.3],
            [1.1, 0.7]
        ])
            vicino(Q.taglioMedio(Q.statoQaoa(n, S, [c], [m]), S) / archi.length, formula(d, c, m), 1e-10);
    }
    for (const p of [1, 2, 3])
        vicino(Q.miglioraQaoa(8, anello(8), p).media / 8, (2 * p + 1) / (2 * p + 2), 1e-3, `strati ${p}`);
    vicino(Q.miglioraQaoa(8, cubo, 1).media / 12, 0.5 + 1 / (3 * Math.sqrt(3)), 1e-4);
});

test('mitigazione: pesi, polinomi esatti, smorzamento', () => {
    vicini(Q.pesiProlunga([1, 2, 3], 'retta'), [4 / 3, 1 / 3, -2 / 3], 1e-12);
    vicini(Q.pesiProlunga([1, 2, 3], 'parabola'), [3, -3, 1], 1e-12);
    vicini(Q.pesiProlunga([1, 1.5, 2], 'parabola'), [6, -8, 3], 1e-12);
    const f = x => 0.7 - 0.2 * x + 0.03 * x * x;
    vicino(
        Q.prolunga(
            [1, 2, 3].map(x => [x, f(x)]),
            'parabola'
        ),
        0.7,
        1e-12
    );
    vicino(
        Q.prolunga(
            [1, 2, 3].map(x => [x, 0.4 - 0.1 * x]),
            'retta'
        ),
        0.4,
        1e-12
    );
    for (const vero of [0.8, -0.6])
        vicino(
            Q.prolunga(
                [1, 2, 3].map(k => [k, Q.smorzato(vero, 0.005, 60, k)]),
                'esponenziale'
            ),
            vero,
            1e-9
        );
});

test('codifiche: somiglianze, serie di Fourier, concentrazione', () => {
    const caso = generatore(12),
        punto = n => numeri(n).map(() => 6 * caso() - 3);
    for (let k = 0; k < 20; k++) {
        const [a, b] = [punto(3), punto(3)],
            stato = p => finale({ n: 3, porte: p.map((x, q) => ({ p: 'RY', su: [q], con: [], a: 1.3 * x })) });
        vicino(Q.nucleoAngoli({ scala: 1.3 })(a, b), Q.somiglianza(stato(a), stato(b)), 1e-12);
    }
    // ogni tabella di somiglianze ha autovalori non negativi
    const X = numeri(12).map(() => punto(2));
    for (const k of [Q.nucleoAngoli(), Q.nucleoIncrociato({ scala: 0.5 })]) {
        const K = X.map(a => X.map(b => k(a, b)));
        K.forEach((r, i) => vicino(r[i], 1, 1e-12));
        assert.ok(Math.min(...assiDi(K).map(a => a.valore)) > -1e-9);
    }
    // con L ricariche le frequenze oltre L mancano
    for (const L of [1, 2, 3]) {
        const angoli = numeri(2 * L + 2).map(() => 6 * caso() - 3),
            { costante, coseni, seni } = Q.armonicheDi(x => Q.ricarica(angoli, x), 6);
        numeri(6).forEach(k => k >= L && vicini([coseni[k], seni[k]], [0, 0], 1e-12, `L ${L}, k ${k + 1}`));
        const x = 1.234,
            serie = costante + somma(coseni.map((c, k) => c * Math.cos((k + 1) * x) + seni[k] * Math.sin((k + 1) * x)));
        vicino(serie, Q.ricarica(angoli, x), 1e-12);
    }
    vicino(Q.addestraRicarica(Q.BERSAGLI.doppia, 2, { seme: 1 }).errore, 0, 1e-5);
    vicino(Math.sqrt(Q.addestraRicarica(Q.BERSAGLI.doppia, 1, { seme: 1 }).errore), 0.4 / Math.SQRT2, 1e-3);
    for (const n of [1, 3, 5]) {
        const s = Q.somiglianzeACaso(n, 40000, n),
            m = somma(s) / s.length,
            { media, varianza } = Q.mediaSomiglianza(n);
        vicino(m / media, 1, 0.05, `media ${n}`);
        vicino(somma(s.map(x => (x - m) ** 2)) / s.length / varianza, 1, 0.08, `varianza ${n}`);
    }
    assert.equal(Q.colpiPerSomiglianza(2 ** -10, 0.1), 102300);
    vicini(Q.ampiezzeDi([1, 2, 4, 2]).ampiezze, [0.2, 0.4, 0.8, 0.4], 1e-12);
});
