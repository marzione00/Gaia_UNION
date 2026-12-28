// I conti di rumore, macchine e codici correttori (3.19.0). Ogni formula si confronta con una strada diversa: matrici complesse
// scritte per esteso, equazioni integrate a piccoli passi, uno stato di nove qubit portato attraverso gli errori.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as Q from '../../src/frontiera/quantistica.js';
import { assiDi } from '../../src/frontiera/apprendimento/componenti.js';
import { generatore } from '../../src/frontiera/probabilita.js';

const vicino = (a, b, e = 1e-9, nota = '') => assert.ok(Math.abs(a - b) <= e, `${nota}: ${a}, atteso ${b}`),
    vicini = (a, b, e = 1e-9, nota = '') => {
        assert.equal(a.length, b.length, nota);
        [...a].forEach((x, i) => vicino(x, b[i], e, `${nota} ${i}`));
    },
    numeri = n => Array.from({ length: n }, (_, k) => k),
    // matrici 2 × 2 complesse: elenchi di coppie [parte reale, parte immaginaria]
    per = ([a, b], [c, d]) => [a * c - b * d, a * d + b * c],
    piu = ([a, b], [c, d]) => [a + c, b + d],
    mat = (A, B) => [0, 1].map(i => [0, 1].map(j => piu(per(A[i][0], B[0][j]), per(A[i][1], B[1][j])))),
    aggiunta = A => [0, 1].map(i => [0, 1].map(j => [A[j][i][0], -A[j][i][1]])),
    somma = (A, B) => A.map((r, i) => r.map((v, j) => piu(v, B[i][j]))),
    volte = (k, A) => A.map(r => r.map(([a, b]) => [k * a, k * b])),
    daPunto = ([x, y, z]) => [
        [
            [(1 + z) / 2, 0],
            [x / 2, -y / 2]
        ],
        [
            [x / 2, y / 2],
            [(1 - z) / 2, 0]
        ]
    ],
    aPunto = R => [2 * R[1][0][0], 2 * R[1][0][1], R[0][0][0] - R[1][1][0]],
    reale = (a, b, c, d) => [
        [
            [a, 0],
            [b, 0]
        ],
        [
            [c, 0],
            [d, 0]
        ]
    ],
    X = reale(0, 1, 1, 0),
    Z = reale(1, 0, 0, -1),
    I = reale(1, 0, 0, 1),
    Y = [
        [
            [0, 0],
            [0, -1]
        ],
        [
            [0, 1],
            [0, 0]
        ]
    ],
    sfera = caso => {
        const z = 2 * caso() - 1,
            f = 2 * Math.PI * caso(),
            s = Math.sqrt(1 - z * z);
        return [s * Math.cos(f), s * Math.sin(f), z];
    };

test('miscele: la ricetta diventa un punto, e il punto dà la matrice', () => {
    const caso = generatore(4);
    for (let k = 0; k < 40; k++) {
        const pesi = [caso(), caso(), caso()],
            tot = pesi[0] + pesi[1] + pesi[2],
            ricetta = pesi.map(p => [p / tot, sfera(caso)]),
            r = Q.puntoDi(ricetta),
            R = ricetta.map(([p, v]) => volte(p, daPunto(v))).reduce(somma),
            M = Q.tabellaDi(r);
        vicini(aPunto(R), r, 1e-12);
        vicini([M.zero, M.uno, M.re, M.im], [R[0][0][0], R[1][1][0], R[1][0][0], R[1][0][1]], 1e-12);
        const RR = mat(R, R);
        vicino(Q.purezza(r), RR[0][0][0] + RR[1][1][0], 1e-12);
        // autovalori da traccia e determinante
        const det = R[0][0][0] * R[1][1][0] - (R[1][0][0] ** 2 + R[1][0][1] ** 2),
            a = (1 + Math.sqrt(1 - 4 * det)) / 2;
        vicino(Q.entropiaDi(r), -a * Math.log2(a) - (1 - a) * Math.log2(1 - a), 1e-9);
    }
    // metà 0 e metà 1, oppure metà + e metà −: lo stesso punto
    vicini(Q.puntoDi([0, 180].map(g => [0.5, Q.sulBordo(g)])), [0, 0, 0], 1e-12);
    vicini(Q.puntoDi([90, 270].map(g => [0.5, Q.sulBordo(g)])), [0, 0, 0], 1e-12);
    vicino(Q.siDistinguono([0, 0, 1], [0, 0, -1]), 1);
    // due stati puri a 45° fra loro: il limite di Helstrom della lezione sulla misura
    vicino(Q.siDistinguono(Q.sulBordo(0), Q.sulBordo(90)), 1 - Q.minimo(45).errore, 1e-9);
});

test('miscele: la metà di una coppia, e chi è lontano sceglie soltanto la ricetta', () => {
    const caso = generatore(9);
    for (let k = 0; k < 40; k++) {
        const grezze = numeri(4).map(() => 2 * caso() - 1),
            n = Math.hypot(...grezze),
            s = grezze.map(x => x / n),
            // la traccia parziale, scritta come somma sulle due risposte dell'altro qubit
            R = numeri(2).map(i => numeri(2).map(j => s[2 * i] * s[2 * j] + s[2 * i + 1] * s[2 * j + 1])),
            r = Q.metaDi(s);
        vicini(r, [2 * R[0][1], 0, R[0][0] - R[1][1]], 1e-12);
        vicino(Q.lungo(r) ** 2 + Q.legame(s).quanto ** 2, 1, 1e-9, 'legame e lunghezza');
        for (const g of [0, 37, 90, 200]) {
            const ricetta = Q.ricettaLontana(s, g);
            vicino(ricetta[0][0] + ricetta[1][0], 1, 1e-12);
            vicini(Q.puntoDi(ricetta), r, 1e-12, `misura a ${g}°`);
            for (const [quota, v] of ricetta) if (quota > 1e-9) vicino(Q.lungo(v), 1, 1e-9);
        }
    }
});

test('rumori: ogni deformazione della palla è una somma di operazioni', () => {
    const p = 0.3,
        q = Math.sqrt(1 - p),
        u = Math.sqrt(p),
        FATTI = {
            scambio: [volte(q, I), volte(u, X)],
            segno: [volte(q, I), volte(u, Z)],
            perdita: [volte(Math.sqrt(1 - (3 * p) / 4), I), ...[X, Y, Z].map(P => volte(Math.sqrt(p / 4), P))],
            caduta: [reale(1, 0, 0, q), reale(0, u, 0, 0)]
        },
        caso = generatore(2),
        esce = (K, r) => aPunto(K.map(A => mat(mat(A, daPunto(r)), aggiunta(A))).reduce(somma));
    for (const [nome, K] of Object.entries(FATTI)) {
        const R = Q.RUMORI[nome](p);
        // Σ K†K = 1
        vicini(
            K.map(A => mat(aggiunta(A), A))
                .reduce(somma)
                .flat(2),
            I.flat(2),
            1e-12,
            nome
        );
        for (let k = 0; k < 12; k++) {
            const r = sfera(caso).map(x => x * caso());
            vicini(Q.passaPer(R, r), esce(K, r), 1e-12, nome);
        }
        // sei stati lungo gli assi bastano per la media sulla sfera
        const sei = [0, 1, 2].flatMap(i => [1, -1].map(s => numeri(3).map(j => (i === j ? s : 0))));
        const quota = v => (1 + v.reduce((t, x, j) => t + x * Q.passaPer(R, v)[j], 0)) / 2;
        vicino(Q.fedeltaMedia(R), sei.reduce((s, v) => s + quota(v), 0) / 6, 1e-12, nome);
    }
    vicini(Q.ripeti(Q.RUMORI.caduta(0.2), [0, 0, -1], 40), [0, 0, 1], 1e-3);
});

test('tempi: l’attesa risolve l’equazione dello smorzamento, l’eco riunisce le lancette', () => {
    const [T1, T2] = [60, 45],
        Ts = Q.soloSegno(T1, T2);
    vicino(1 / T2, 1 / (2 * T1) + 1 / Ts, 1e-12);
    vicino(Q.insieme(T1, Ts), T2, 1e-9);
    assert.equal(Q.soloSegno(50, 100), Infinity);
    let r = [0.6, 0.3, -0.7];
    const dt = 0.001,
        passo = ([x, y, z]) => [x - (dt * x) / T2, y - (dt * y) / T2, z + (dt * (1 - z)) / T1];
    for (let t = 0; t < 30000; t++) r = passo(r);
    vicini(Q.passaPer(Q.attesa(T1, T2, 30), [0.6, 0.3, -0.7]), r, 1e-4);
    const campana = Q.scarti(4001);
    vicino(
        campana.reduce((s, x) => s + x, 0),
        0,
        1e-6
    );
    vicino(campana.reduce((s, x) => s + x * x, 0) / 4001, 1, 2e-3);
    for (const [t, eco] of [
        [0.7, false],
        [1.4, false],
        [1.4, true],
        [2, true]
    ]) {
        const a = Q.ventaglio(campana, 1.3, t, 2, eco);
        vicino(a.reduce((s, x) => s + Math.cos(x), 0) / a.length, Q.contrasto(1.3, t, 2, eco), 1e-3, `${t} ${eco}`);
    }
    vicino(Q.contrasto(1.3, 2, 2, true), 1);
});

test('macchine: il calore, i livelli del transmon, un impulso su tre livelli', () => {
    // le costanti esatte del Sistema internazionale
    vicino(Q.saltoSuCalore(5, 20), (6.62607015e-34 * 5e9) / (1.380649e-23 * 0.02), 1e-6);
    vicino(Q.occupato(5, 20) / (1 - Q.occupato(5, 20)), Math.exp(-Q.saltoSuCalore(5, 20)), 1e-15);
    for (const [EJ, EC, ng] of [
        [12.5, 0.25, 0],
        [15, 0.3, 0.5],
        [2, 1, 0.2]
    ]) {
        const n = numeri(41).map(k => k - 20),
            H = n.map((k, i) =>
                n.map((_, j) => (i === j ? 4 * EC * (k - ng) ** 2 : Math.abs(i - j) === 1 ? -EJ / 2 : 0))
            ),
            E = assiDi(H)
                .map(a => a.valore)
                .sort((a, b) => a - b);
        vicini(Q.livelliTransmon(EJ, EC, ng), E.slice(0, 4), 1e-7, `${EJ}`);
    }
    const T = Q.transmon(12.5, 0.25);
    vicino(T.f01, Math.sqrt(8 * 12.5 * 0.25) - 0.25, 0.02, 'formula approssimata');
    assert.ok(T.anarmonia < -0.25 && T.anarmonia > -0.3);
    for (const d of [5, 10, 20])
        vicino(
            Q.impulso(d, -0.25).reduce((s, x) => s + x, 0),
            1,
            1e-6
        );
    // con il terzo livello lontanissimo resta un qubit, e l'impulso è un mezzo giro
    vicino(Q.impulso(10, -80, 60000)[1], 1, 1e-3);
    assert.ok(Q.impulso(4, -0.25)[2] > 0.2 && Q.impulso(20, -0.25)[2] < 1e-4);
});

test('macchine: due atomi vicini si bloccano, due lontani si ignorano', () => {
    for (const [r, omega] of [
        [4, 2],
        [7.5, 2],
        [40, 1]
    ]) {
        const f = Q.coppiaAtomi(r, omega),
            V = 2 * Math.PI * (Q.C6 / r ** 6),
            g = (2 * Math.PI * omega) / Math.SQRT2,
            dt = Math.min(2e-5, 0.02 / V);
        // la stessa evoluzione con piccoli passi, metà impulso alla volta
        let y = [1, 0, 0, 0, 0, 0],
            t = 0;
        const d = ([a, b, c, e, h, k]) => [g * e, -g * c, g * (b + k), -g * (a + h), g * e + V * k, -(g * c + V * h)];
        const fine = 0.11;
        while (t < fine - 1e-12) {
            const h = Math.min(dt, fine - t),
                k1 = d(y),
                k2 = d(y.map((v, i) => v + (h / 2) * k1[i])),
                k3 = d(y.map((v, i) => v + (h / 2) * k2[i])),
                k4 = d(y.map((v, i) => v + h * k3[i]));
            y = y.map((v, i) => v + (h / 6) * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]));
            t += h;
        }
        const e = f(fine);
        vicini(
            [e.nessuno, e.uno, e.due],
            [y[0] ** 2 + y[1] ** 2, y[2] ** 2 + y[3] ** 2, y[4] ** 2 + y[5] ** 2],
            1e-5,
            `a ${r} micrometri`
        );
        vicino(e.nessuno + e.uno + e.due, 1, 1e-9);
    }
    const sola = t => Math.sin(Math.PI * t) ** 2,
        lontani = Q.coppiaAtomi(200, 1)(0.3),
        vicinissimi = Q.coppiaAtomi(2, 1)(0.3);
    vicino(lontani.due, sola(0.3) ** 2, 1e-3);
    vicino(vicinissimi.uno, Math.sin(Math.PI * Math.SQRT2 * 0.3) ** 2, 1e-3);
    vicino(Q.raggioBlocco(1) ** 6, Q.C6, 1e-3);
    // forze in equilibrio su due ioni di bario
    const d = Q.distanzaIoni(136.906, 1) * 1e-6;
    vicino((136.906 * 1.66053907e-27 * (2 * Math.PI * 1e6) ** 2 * d) / 2 / (2.30707755e-28 / d ** 2), 1, 1e-6);
});

test('macchine: il conto degli errori', () => {
    const M = { ...Q.MACCHINE.helios, strati: 15 };
    let p = 1;
    for (let s = 0; s < 15; s++) {
        for (let k = 0; k < 98; k++) p *= 1 - 2.5e-5;
        for (let k = 0; k < 49; k++) p *= 1 - 7.9e-4;
    }
    for (let k = 0; k < 98; k++) p *= 1 - 4.8e-4;
    vicino(Q.senzaGuasti(M).tutto, p, 1e-12);
    assert.ok(p >= 0.5 && Q.senzaGuasti({ ...M, strati: 16 }).tutto < 0.5);
    assert.equal(Q.stratiFinoA(Q.MACCHINE.helios, 0.5), 15);
    assert.equal(Q.stratiFinoA(Q.MACCHINE.willow, 0.5), 0);
    // porte a caso con un errore medio r: la freccia si accorcia di 1 − 2r alla volta
    let z = 1;
    for (let k = 0; k < 30; k++) z *= 1 - 2 * 0.01;
    vicino(Q.ritorno(30, 0.01), (1 + z) / 2, 1e-12);
});

/** Un registro con ampiezze reali: basta per X, Z, H e CNOT. */
function registro(n) {
    const v = new Float64Array(1 << n),
        S = {
            v,
            x: q => numeri(1 << n).forEach(i => i & (1 << q) || ([v[i], v[i | (1 << q)]] = [v[i | (1 << q)], v[i]])),
            z: q => numeri(1 << n).forEach(i => i & (1 << q) && (v[i] = -v[i])),
            h: q =>
                numeri(1 << n).forEach(i => {
                    if (i & (1 << q)) return;
                    const [a, b] = [v[i], v[i | (1 << q)]];
                    v[i] = (a + b) * Math.SQRT1_2;
                    v[i | (1 << q)] = (a - b) * Math.SQRT1_2;
                }),
            cx: (c, t) =>
                numeri(1 << n).forEach(i => {
                    if (!(i & (1 << c)) || i & (1 << t)) return;
                    [v[i], v[i | (1 << t)]] = [v[i | (1 << t)], v[i]];
                }),
            /** Il valore di un prodotto di X (o di Z) sullo stato: ±1 se lo stato risponde in modo certo. */
            valore: (tipo, quali) => {
                const m = quali.reduce((s, q) => s | (1 << q), 0);
                let s = 0;
                for (let i = 0; i < 1 << n; i++)
                    s +=
                        tipo === 'X'
                            ? v[i] * v[i ^ m]
                            : v[i] * v[i] * ([...(i & m).toString(2)].filter(c => c === '1').length % 2 ? -1 : 1);
                return s;
            }
        };
    return S;
}

test('tre qubit: lo stato protetto torna com’era con una X sola, sbaglia con due', () => {
    vicino(Q.maggioranza(3, 0.1), 3 * 0.01 * 0.9 + 0.001, 1e-12);
    vicino(Q.maggioranza(5, 0.1), 10 * 0.001 * 0.81 + 5 * 1e-4 * 0.9 + 1e-5, 1e-12);
    for (let e = 0; e < 8; e++) {
        const errori = numeri(3).map(q => (e >> q) & 1),
            C = Q.correggiTre(errori),
            S = registro(3);
        S.v[0] = 0.6;
        S.v[7] = 0.8;
        errori.forEach((v, q) => v && S.x(q));
        Q.DOMANDE_TRE.forEach((d, k) => vicino(S.valore('Z', d), C.sindrome[k] ? -1 : 1));
        if (C.colpevole !== null) S.x(C.colpevole);
        vicini([S.v[0], S.v[7]], C.giusto ? [0.6, 0.8] : [0.8, 0.6], 1e-12);
        assert.equal(C.giusto, errori[0] + errori[1] + errori[2] < 2);
    }
});

test('nove qubit: le risposte e il rimedio, controllati sullo stato intero', () => {
    const caso = generatore(7),
        prove = [];
    for (let q = 0; q < 9; q++)
        for (const [x, z] of [
            [1, 0],
            [0, 1],
            [1, 1]
        ])
            prove.push([numeri(9).map(i => (i === q ? x : 0)), numeri(9).map(i => (i === q ? z : 0))]);
    for (let k = 0; k < 40; k++) prove.push([0, 1].map(() => numeri(9).map(() => +(caso() < 0.25))));
    prove.forEach(([X, Z], quale) => {
        const S = registro(9),
            C = Q.correggiNove(X, Z);
        // si scrive 0,6|0⟩ + 0,8|1⟩ nei nove qubit: il qubit 8 si copia sui capi dei blocchi, poi H e altre due copie
        S.v[0] = 0.6;
        S.v[1 << 8] = 0.8;
        S.cx(8, 5);
        S.cx(8, 2);
        for (const c of [8, 5, 2]) {
            S.h(c);
            S.cx(c, c - 1);
            S.cx(c, c - 2);
        }
        const prima = Float64Array.from(S.v);
        Z.forEach((v, q) => v && S.z(q));
        X.forEach((v, q) => v && S.x(q));
        [8, 5, 2].forEach((c, k) => {
            vicino(S.valore('Z', [c, c - 1]), C.dentro[k][0] ? -1 : 1);
            vicino(S.valore('Z', [c - 1, c - 2]), C.dentro[k][1] ? -1 : 1);
        });
        vicino(S.valore('X', [8, 7, 6, 5, 4, 3]), C.fuori[0] ? -1 : 1);
        vicino(S.valore('X', [5, 4, 3, 2, 1, 0]), C.fuori[1] ? -1 : 1);
        for (const q of C.colpiti) if (q !== null) S.x(q);
        if (C.blocco !== null) S.z(8 - 3 * C.blocco);
        // sullo stato protetto Z è una X su ciascun qubit di un blocco, X è una Z per ogni blocco
        if (C.resta === 'Z' || C.resta === 'Y') [8, 7, 6].forEach(q => S.x(q));
        if (C.resta === 'X' || C.resta === 'Y') [8, 5, 2].forEach(q => S.z(q));
        const prodotto = S.v.reduce((s, x, i) => s + x * prima[i], 0);
        vicino(Math.abs(prodotto), 1, 1e-9, `prova ${quale}, resta ${C.resta || 'nulla'}`);
        assert.equal(C.giusto, C.resta === '');
        if (quale < 27) assert.ok(C.giusto, 'un errore solo si corregge sempre');
    });
    // una Z oppure un'altra nello stesso blocco lasciano le stesse risposte
    const una = q =>
        Q.correggiNove(
            numeri(9).fill(0),
            numeri(9).map(i => +(i === q))
        );
    assert.deepEqual(una(8).fuori, una(7).fuori);
});

test('sette qubit: la sindrome è il numero del colpevole', () => {
    const uno = Q.DOMANDE_SETTE;
    for (const a of uno) for (const b of uno) assert.equal(a.filter(k => b.includes(k)).length % 2, 0);
    // lo zero protetto è la somma delle otto combinazioni pari di righe
    const parole = numeri(8).map(c =>
            uno.reduce((m, riga, k) => ((c >> k) & 1 ? riga.reduce((s, q) => s ^ (1 << (q - 1)), m) : m), 0)
        ),
        base = [0, 127].map(tutti => {
            const v = new Float64Array(128);
            for (const w of parole) v[w ^ tutti] = 1 / Math.sqrt(8);
            return v;
        });
    for (let e = 0; e < 128; e++) {
        const errori = numeri(7).map(k => (e >> k) & 1),
            C = Q.correggiSette(errori),
            S = registro(7);
        base[0].forEach((x, i) => (S.v[i] = 0.6 * x + 0.8 * base[1][i]));
        errori.forEach((v, q) => v && S.x(q));
        uno.forEach((d, k) =>
            vicino(
                S.valore(
                    'Z',
                    d.map(q => q - 1)
                ),
                C.sindrome[k] ? -1 : 1
            )
        );
        if (C.colpevole) S.x(C.colpevole - 1);
        const [a, b] = base.map(v => v.reduce((s, x, i) => s + x * S.v[i], 0));
        vicini([a, b], C.giusto ? [0.6, 0.8] : [0.8, 0.6], 1e-12);
        const peso = errori.reduce((s, v) => s + v, 0);
        if (peso === 1) assert.deepEqual([C.colpevole, C.giusto], [errori.indexOf(1) + 1, true]);
        if (peso === 2) assert.equal(C.giusto, false);
    }
});

test('superficie: domande compatibili, abbinamento minimo, distanza', () => {
    for (const d of [3, 5, 7]) {
        const S = Q.superficie(d);
        assert.deepEqual([S.domande.length, S.altre.length], [(d * d - 1) / 2, (d * d - 1) / 2]);
        for (const a of S.domande)
            for (const b of S.altre) assert.equal(a.vicini.filter(q => b.vicini.includes(q)).length % 2, 0);
        // una colonna di X sfugge a tutte le domande e cambia il qubit protetto
        const colonna = numeri(d * d).map(q => +(q % d === 1));
        assert.deepEqual(Q.accese(S, colonna), []);
        assert.equal(Q.correggiSuperficie(S, colonna).giusto, false);
    }
    const con = (d, quali) => numeri(d * d).map(q => +quali.includes(q)),
        S5 = Q.superficie(5),
        S3 = Q.superficie(3);
    for (let a = 0; a < 25; a++)
        for (let b = a; b < 25; b++) assert.ok(Q.correggiSuperficie(S5, con(5, [a, b])).giusto);
    // per ogni disegno di luci su nove qubit il rimedio è fra i più corti possibile
    const corto = new Map();
    for (let e = 0; e < 512; e++) {
        const errori = numeri(9).map(q => (e >> q) & 1),
            chiave = Q.accese(S3, errori).join(),
            peso = errori.reduce((s, v) => s + v, 0);
        corto.set(chiave, Math.min(corto.get(chiave) ?? 9, peso));
    }
    for (let e = 0; e < 512; e++) {
        const errori = numeri(9).map(q => (e >> q) & 1),
            C = Q.correggiSuperficie(S3, errori);
        assert.deepEqual(
            Q.accese(
                S3,
                errori.map((v, q) => v ^ C.rimedio[q])
            ),
            []
        );
        assert.equal(
            C.rimedio.reduce((s, v) => s + v, 0),
            corto.get(C.luci.join())
        );
    }
    // sotto la soglia crescere conviene, sopra peggiora
    const quota = (d, p) => Q.provaSuperficie(Q.superficie(d), p, 3000, 5) / 3000;
    assert.ok(quota(7, 0.05) < quota(5, 0.05) && quota(5, 0.05) < quota(3, 0.05));
    assert.ok(quota(7, 0.15) > quota(3, 0.15));
    vicino(Q.erroreA(9), 1.43e-3 / 2.14, 1e-12);
    assert.equal(Q.qubitSuperficie(7), 97);
    assert.equal(Q.distanzaPer(1e-6), 27);
});
