// Le lezioni sugli algoritmi quantistici (3.18.0): ogni laboratorio si apre con dati sensati, e i numeri detti nel testo
// tornano, ricalcolati qui con strade diverse da quelle del motore: somme di segni, prodotti, elenchi completi.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as Q from '../../src/frontiera/quantistica.js';
import { finale, probabilita } from '../../src/frontiera/circuiti.js';
import { completa, DI_ALGORITMI_QUANTISTICI, REGOLE } from './aiuti-algoritmi-quantistici.mjs';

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
    mcd = (a, b) => (b ? mcd(b, a % b) : a),
    potenze = (a, n) => {
        const P = [1 % n];
        for (let x = a % n; x !== 1; x = (x * a) % n) P.push(x);
        return P;
    },
    somma = v => v.reduce((s, x) => s + x, 0);

/** Le configurazioni di un laboratorio, una per scelta, complete dei valori predefiniti: le voci di una scelta stanno
 * accanto al suo nome, come le legge quadro.js. */
const varianti = (id, c) =>
        (c.scelte || [{}]).map(({ nome, ...proprie }) => {
            const { scelte, ...comune } = c;
            assert.ok(!scelte || (scelte.length > 1 && nome));
            return completa(id, { ...comune, ...proprie });
        }),
    esempi = lezione => {
        const [, id, riga] = [...testo(`${lezione}.md`).matchAll(LABORATORIO)].find(([, id]) =>
            DI_ALGORITMI_QUANTISTICI.includes(id)
        );
        return varianti(id, JSON.parse(riga));
    };

test('i laboratori sugli algoritmi quantistici si aprono con ogni loro configurazione, nelle due lingue', () => {
    const visti = new Set();
    let blocchi = 0;
    for (const c of cartelle)
        for (const f of fs.readdirSync(c).filter(f => f.endsWith('.md')))
            for (const [, id, riga] of testo(f, c).matchAll(LABORATORIO)) {
                if (!DI_ALGORITMI_QUANTISTICI.includes(id)) continue;
                blocchi++;
                for (const v of varianti(id, JSON.parse(riga)))
                    try {
                        REGOLE[id](v);
                        visti.add(`${id}/${v.vista}`);
                    } catch (errore) {
                        assert.fail(`${f}, ${id} ${JSON.stringify(v).slice(0, 160)}: ${errore.message}`);
                    }
            }
    assert.deepEqual([blocchi, visti.size], [2 * 20, 20]);
});

test('Deutsch e Jozsa: le quattro scatole, i segni che si cancellano, il rischio di chi tira monete', () => {
    for (const [a, b] of [
        [0, 0],
        [0, 1],
        [1, 0],
        [1, 1]
    ])
        vicino(somma([2, 3].map(i => probabilita(finale(Q.deutsch(a, b)))[i])), a ^ b, 1e-12);
    // con l'uscita a zero una bilanciata dà 1 metà delle volte: (|00⟩ + |10⟩ + |01⟩ − |11⟩)/2
    vicino(2 * 0.5 ** 2, 0.5, 1e-12);
    vicino(3 * 0.2 ** 2 * 0.8 + 0.2 ** 3, 0.104, 1e-12);
    const segni = f =>
        f.map((_, y) => somma(f.map((v, x) => (-1) ** (v + [...(x & y).toString(2)].filter(c => c > 0).length))));
    assert.deepEqual(segni([0, 1, 1, 0]), [0, 0, 0, 4]);
    assert.deepEqual(segni([0, 0, 0, 1]), [2, 2, 2, -2]);
    const [{ valori }] = esempi('deutsch-jozsa-e-bernstein-vazirani-2');
    vicini(
        Q.dopoLeH(valori),
        segni(valori).map(s => s / 8),
        1e-12
    );
    vicini(
        [(7 - 1) / 8, (5 - 3) / 8].map(m => m * m),
        [9 / 16, 1 / 16],
        1e-12
    );
    assert.equal(2 ** 19 + 1, 524289);
    vicino(2 ** -30 * 1e9, 0.93, 0.002);
    assert.ok(2 ** (1 - 8) < 0.01 && 2 ** (1 - 7) > 0.01);
});

test('Bernstein, Vazirani e Simon: il segreto, le equazioni, quante letture', () => {
    const [{ segreto }] = esempi('deutsch-jozsa-e-bernstein-vazirani-3'),
        C = Q.circuitoSegreto(4, segreto);
    vicino(somma([0, 1].map(u => probabilita(finale(C))[2 * segreto + u])), 1, 1e-12);
    // tre equazioni modulo 2: i segreti d'accordo con tutte le risposte
    assert.deepEqual(
        Q.candidatiSegreto(3, [
            [0b110, 1],
            [0b011, 1],
            [0b111, 0]
        ]),
        [0b101]
    );
    // senza la H sull'uscita: lo zero metà delle volte, il segreto l'altra metà
    const N = 16,
        f = Array.from({ length: N }, (_, x) => Q.paritaDi(x, segreto)),
        letta = Array.from({ length: N }, (_, y) =>
            somma([0, 1].map(u => (somma(f.map((v, x) => (v === u ? (-1) ** Q.paritaDi(x, y) : 0))) / N) ** 2))
        );
    vicini([letta[0], letta[segreto]], [0.5, 0.5], 1e-12);
    assert.equal(101 + 100 + 1 + 50, 252);

    assert.deepEqual(Q.candidati(3, [0b101, 0b111]), [0b101]);
    assert.deepEqual(Q.candidati(4, [0b0110, 0b1001, 0b1111, 0, 0b0010]), [0b1001]);
    assert.deepEqual(Q.candidati(4, [0b1100, 0b0110, 0b0011]), [0b1111]);
    vicino(Q.lettureInMedia(4), 4.48, 0.005);
    vicino(Q.lettureInMedia(100), 99 + 1.607, 0.001);
    vicino(Q.bastano(4, 3), (7 / 8) * (6 / 8) * (4 / 8), 1e-12);
    vicino(
        Array.from({ length: 50 }, (_, i) => 1 - 2 ** -(i + 1)).reduce((a, b) => a * b),
        0.289,
        0.0005
    );
    vicino(2 ** 50 / 1e9 / 86400, 13, 0.05);
    vicino(2 ** 100 / 1e9 / 3.156e7 / 1e13, 4, 0.02);
});

test('Grover 1 e 2: ampiezze a mano, angoli, numeri di passi', () => {
    // il passo scritto qui: segno alla soluzione, poi 2m − a
    const passo = a => {
            const s = a.map((v, i) => (i ? v : -v)),
                m = somma(s) / s.length;
            return s.map(v => 2 * m - v);
        },
        dopo = (N, k) => {
            let a = new Array(N).fill(1 / Math.sqrt(N));
            for (let j = 0; j < k; j++) a = passo(a);
            return a[0] ** 2;
        };
    vicini([dopo(4, 1), dopo(8, 1), dopo(8, 2), dopo(8, 3)], [1, 25 / 32, 121 / 128, 169 / 512], 1e-12);
    vicini([dopo(16, 3), dopo(16, 6)], [0.961, 0.0204], 5e-4);
    vicini([dopo(64, 6), dopo(64, 12)], [0.997, 0], 5e-4);
    for (const [N, M] of [
        [64, 1],
        [64, 4],
        [64, 16],
        [1024, 1],
        [4096, 3]
    ]) {
        const k = Q.passiGiusti(N, M);
        assert.ok(Q.riuscita(N, M, k) >= Math.max(Q.riuscita(N, M, k + 1), 1 - M / N) - 1e-12);
    }
    assert.deepEqual([Q.passiGiusti(64, 1), Q.passiGiusti(64, 4), Q.passiGiusti(1024, 1)], [6, 3, 25]);
    vicino(Q.riuscita(1024, 4, 25), 0.0023, 5e-5);
    vicini([Q.riuscita(5, 1, 1), Q.riuscita(5, 1, 2)], [0.97, 0.54], 0.003);
    vicini([Q.riuscita(10, 9, 1), Q.riuscita(20, 9, 1)], [0.32, 0.65], 0.005);
    vicini(
        [3, 2, 1].map(M => (Math.PI / 4) * Math.sqrt(4096 / M)),
        [29, 36, 50],
        0.5
    );
    vicino((Math.PI / 4) * 1000, 785, 0.5);
    // fermarsi prima: il costo medio φ/2/sin²φ è minimo dove tan φ = 2φ
    const costo = f => f / 2 / Math.sin(f) ** 2,
        f = (66.8 * Math.PI) / 180;
    vicino(Math.tan(f), 2 * f, 0.01);
    assert.ok(costo(f) < costo(f + 0.05) && costo(f) < costo(f - 0.05));
    vicino(costo(f), 0.69, 0.001);
});

test('Grover 3 e 4: la formula, lo scarto dimenticato, il pareggio', () => {
    const [riunione, piu, meno] = esempi('algoritmo-di-grover-3').map(v => {
        const F = Q.leggiClausole(v.clausole, v.lettere);
        return Q.soluzioniDi(F, v.lettere);
    });
    assert.deepEqual(riunione, [0b010, 0b101]);
    assert.deepEqual([piu, meno.length], [[0b101], 4]);
    vicini([Q.riuscita(8, 1, 1), Q.riuscita(8, 4, 1)], [25 / 32, 1 / 2], 1e-12);
    // due gruppi che non si mescolano: 9/16 + 1/16
    const ribalta = a => a.map(v => (2 * somma(a)) / a.length - v);
    vicino(ribalta([0.5, 0.5, 0.5, 0])[3] ** 2 + ribalta([0, 0, 0, -0.5])[3] ** 2, 5 / 8, 1e-12);
    // quattro colleghi in cerchio: due soluzioni su sedici
    const turni = Array.from({ length: 16 }, (_, x) => [0, 1, 2, 3].map(i => (x >> i) & 1)).filter(b =>
        b.every((v, i) => v !== b[(i + 1) % 4])
    );
    assert.equal(turni.length, 2);
    vicino(Q.riuscita(16, 2, 2), 121 / 128, 1e-12);
    vicino((1600 * (Math.PI / 4) * 2 ** 25) / 1e10, 4.2, 0.05);
    assert.equal(Math.ceil(Math.log(1000) / Math.log(4 / 3)), 25);
    // la media dei seni e il limite di Boyer e degli altri, provato con il conto esatto
    for (const [K, t] of [
        [5, 0.3],
        [12, 0.07]
    ])
        vicino(
            somma(Array.from({ length: K }, (_, k) => Math.sin((2 * k + 1) * t) ** 2)) / K,
            0.5 - Math.sin(4 * K * t) / (4 * K * Math.sin(2 * t)),
            1e-12
        );
    for (const M of [1, 4, 16, 200, 700])
        assert.ok(Q.senzaSapere(1024, M) < 4.5 / Math.sin(2 * Q.angoloRicerca(1024, M)) + 2, `${M} soluzioni`);
    vicino(Q.senzaSapere(1024, 1) / ((Math.PI / 4) * 32), 2, 0.1);

    const anni = p => ((Math.PI / 4) * 2 ** 64) / Math.sqrt(p) / 1e6 / 3.156e7;
    vicini([anni(1) / 1e3, anni(1e6)], [460, 460], 1.5);
    const { N, secondi } = Q.pareggio(1e12, 1e4);
    vicini([N / 1e16, Math.log2(N), secondi / 3600], [2.47, 54.45, 3.43], 0.01);
    vicino(Q.pareggio(1e9, 1e3).secondi, 1234, 1);
    vicini([Q.passiGiusti(100, 1), Q.passiGiusti(100, 4)], [7, 3], 0);
    vicini([Q.riuscita(100, 1, 7), Q.riuscita(100, 4, 3)], [0.995, 0.97], 0.005);
    vicino((((Math.PI / 4) * 2 ** 30) / 1e4 / 3600) ** 2, 549, 1);
});

test('la trasformata: pettini, lancette, circuito tagliato, somme', () => {
    // una trasformata scritta come somma diretta, per confronto con il motore
    const dft = a => {
        const N = a.length;
        return a.map((_, y) => {
            const [c, s] = a.reduce(
                ([c, s], v, x) => [
                    c + v * Math.cos((2 * Math.PI * x * y) / N),
                    s + v * Math.sin((2 * Math.PI * x * y) / N)
                ],
                [0, 0]
            );
            return (c * c + s * s) / N;
        });
    };
    const quattro = dft(Q.pettine(16, 4, 3));
    vicini(
        quattro,
        quattro.map((_, y) => (y % 4 ? 0 : 0.25)),
        1e-12
    );
    vicini(Q.quoteDi(Q.trasforma2(Q.pettine(64, 6, 5))), dft(Q.pettine(64, 6, 5)), 1e-12);
    const buone = r => Array.from({ length: r }, (_, k) => k).filter(k => mcd(k, r) === 1).length / r;
    vicini([7, 12, 16].map(buone), [6 / 7, 4 / 12, 1 / 2], 1e-12);
    assert.equal([96, 160, 32, 256].reduce(mcd), 32);

    // le lancette di 3 e di 11 su quattro qubit
    vicini(
        [0, 1, 2, 3].map(k => Q.lancetta(4, 3, k)),
        [3 / 16, 3 / 8, 3 / 4, 1 / 2],
        1e-12
    );
    vicini(
        [0, 1, 2, 3].map(k => Q.lancetta(4, 11, k)),
        [11 / 16, 3 / 8, 3 / 4, 1 / 2],
        1e-12
    );
    const { re, im } = Q.fourierDi(4, 3);
    for (let y = 0; y < 16; y++) {
        const fase = 2 * Math.PI * somma([0, 1, 2, 3].map(k => ((y >> k) & 1) * Q.lancetta(4, 3, k)));
        vicini([re[y], im[y]], [Math.cos(fase) / 4, Math.sin(fase) / 4], 1e-9);
    }
    const g = Q.porteFourier(30);
    assert.deepEqual([g.h + g.giri, g.scambi], [465, 15]);
    assert.deepEqual([Q.porteFourier(4096).giri, Q.porteFourier(4096, 25).giri], [8386560, 98004]);
    assert.equal(Q.porteFourier(20, 14).giri, 169);
    vicino((2 * Math.PI * 4096) / 2 ** 25, 7.7e-4, 1e-5);
    for (let c = 1; c < 8; c++) assert.ok(Q.erroreTaglio(8, c) <= (2 * Math.PI * 8) / 2 ** c);

    for (const [x, b, atteso] of [
        [5, 6, 11],
        [12, 7, 3],
        [11, 11, 6]
    ])
        vicino(probabilita(finale(Q.circuitoSomma(4, b), x))[atteso], 1, 1e-9);
    // le frazioni riconosciute da una lettura, con il denominatore limitato
    const vicine = (y, N, R) =>
        Array.from({ length: R }, (_, k) => k + 1).filter(d => {
            const p = Math.round((y / N) * d);
            return mcd(p, d) === 1 && Math.abs(p / d - y / N) <= 1 / (2 * N);
        });
    assert.deepEqual([vicine(53, 64, 8), vicine(98, 256, 16), vicine(118, 256, 16)], [[6], [13], [13]]);
});

test('la stima di fase: probabilità, cifre, qubit in più, conteggi', () => {
    vicini([Q.leggeZero(1 / 8), Q.leggeZero(1 / 8, true), Q.leggeZero(5 / 6, true)], [0.854, 0.854, 0.067], 5e-4);
    vicini([(1000 / (2 * Math.PI)) ** 2, (1000 / (32 * Math.PI)) ** 2], [25330, 99], 1);
    vicino((4096 / (2 * Math.PI)) ** 2 / 1000, 425, 0.1);
    for (const seme of [1, 2, 3]) assert.deepEqual(Q.cifraPerCifra(4, 11 / 16, seme).cifre, [1, 0, 1, 1]);

    // la somma geometrica rifatta con le lancette
    const quota = (N, f, y) => {
        const a = Array.from({ length: N }, (_, j) => 2 * Math.PI * j * (f - y / N));
        return (somma(a.map(Math.cos)) ** 2 + somma(a.map(Math.sin)) ** 2) / N ** 2;
    };
    vicini([quota(8, 1 / 3, 3), quota(8, 1 / 3, 2)], [0.688, 0.175], 5e-4);
    vicini(
        [5, 6].map(y => Q.quotaFase(4, 0.34, y)),
        [5, 6].map(y => quota(16, 0.34, y)),
        1e-12
    );
    vicino(Q.quotaFase(10, 0.5 / 1024, 0), 4 / Math.PI ** 2, 1e-5);
    vicini(
        [1, 3, 5].map(k => 4 / (k * Math.PI) ** 2),
        [0.405, 0.045, 0.016],
        5e-4
    );
    assert.deepEqual([Q.qubitPerCifre(10, 0.01), Q.qubitPerCifre(8, 0.05), Q.qubitPerCifre(8, 0.001)], [16, 12, 17]);
    const binomiale = (n, k) => (k ? (binomiale(n, k - 1) * (n - k + 1)) / k : 1),
        mediana = n =>
            somma(
                Array.from({ length: n + 1 }, (_, k) => (2 * k > n ? binomiale(n, k) * 0.19 ** k * 0.81 ** (n - k) : 0))
            );
    vicino(mediana(15), 0.003, 1e-4);

    // due aghi magnetici: i livelli dal polinomio (E² − 1)(E² − 2), i pesi in |++⟩
    const c = Math.SQRT2 - 1;
    vicino((1 + c) ** 2 / (2 * (1 + c * c)), 0.8536, 5e-5);
    vicino(64 * (Math.SQRT2 / 4), 22.6, 0.05);
    vicini(
        [Q.soluzioniLette(64, 7, 12), Q.soluzioniLette(1024, 8, 8), Q.soluzioniLette(1024, 8, 1)],
        [5.4, 9.8, 0.15],
        0.05
    );
    vicini(
        [5, 7, 9].map(t => (2 * Math.PI * Math.sqrt(5 * 59)) / 2 ** t + (Math.PI ** 2 * 64) / 4 ** t),
        [3.99, 0.88, 0.21],
        0.005
    );
    assert.equal(Math.ceil(Math.log(0.01) / Math.log(0.9)), 44);
});

test('Shor: periodi per elenco, fattori, letture, frazioni continue', () => {
    for (const [n, a, r, p, q] of [
        [15, 7, 4, 3, 5],
        [21, 2, 6, 7, 3],
        [391, 2, 88, 23, 17],
        [35, 8, 4, 7, 5]
    ]) {
        const P = potenze(a, n),
            b = P[r / 2];
        assert.equal(P.length, r);
        assert.deepEqual([mcd(b - 1, n), mcd(b + 1, n)], [p, q]);
        assert.deepEqual(Q.daPeriodo(n, a).fattori, [p, q]);
    }
    assert.deepEqual([potenze(4, 21).length, potenze(5, 21)[3]], [3, 20]);
    const buone = n =>
        Array.from({ length: n - 1 }, (_, k) => k + 1)
            .filter(a => mcd(a, n) === 1)
            .map(a => potenze(a, n))
            .map(P => P.length % 2 === 0 && P[P.length / 2] !== n - 1);
    for (const [n, b, t] of [
        [15, 6, 8],
        [21, 6, 12],
        [35, 18, 24],
        [391, 330, 352]
    ]) {
        const v = buone(n);
        assert.deepEqual([v.filter(Boolean).length, v.length], [b, t]);
    }
    // leggere un messaggio con il periodo del testo cifrato
    for (const [n, e, c, r, d, m] of [
        [391, 3, 189, 88, 59, 42],
        [55, 3, 13, 20, 7, 7]
    ]) {
        assert.equal(potenze(c, n).length, r);
        assert.equal((e * d) % r, 1);
        assert.equal(potenze(c, n)[d], m);
        assert.equal(m ** e % n, c);
    }
    assert.deepEqual(
        Array.from({ length: 9 }, (_, k) => Q.eleva(2, 2 ** k, 21)),
        [2, 4, 16, 4, 16, 4, 16, 4, 16]
    );
    assert.deepEqual(
        [0, 1, 2, 3, 4, 5].map(k => Math.round((k * 512) / 6)),
        [0, 85, 171, 256, 341, 427]
    );
    vicino(somma([0, 85, 171, 256, 341, 427].map(y => Q.quotaPicco(512, 6, y, 1))), 0.79, 0.005);

    const quozienti = (a, b) => (b ? [Math.floor(a / b), ...quozienti(b, a % b)] : []),
        Qi = 2 ** 18;
    assert.deepEqual(quozienti(427, 512), [0, 1, 5, 42, 2]);
    assert.deepEqual(quozienti(110220, Qi).slice(0, 8), [0, 2, 2, 1, 1, 1, 4, 92]);
    assert.deepEqual(
        [427, 85, 171, 341].map(y => Q.candidatoDa(y, 512, 21, 2).q),
        [6, 6, 3, 3]
    );
    assert.equal(Q.candidatoDa(110220, Qi, 391, 2).q, 88);
    let insieme = 0;
    for (let k = 0; k < 6; k++)
        for (let h = 0; h < 6; h++) {
            const [u, v] = [k, h].map(j => 6 / mcd(j, 6));
            insieme += (u * v) / mcd(u, v) === 6;
        }
    assert.equal(insieme, 24);
    // il caso peggiore per numeri di seicento cifre: il prodotto dei primi primi
    vicino(Math.exp(-0.5772) / Math.log(600 * Math.LN10), 1 / 12.9, 0.001);
});

test('Shor 4: il conto delle risorse e i numeri della tabella', () => {
    const { qubit, toffoli } = Q.costoPeriodo(2048);
    vicini([qubit, toffoli / 1e9, toffoli / 1e5 / 3600], [6189, 2.62, 7.3], 0.6);
    vicino(Q.costoPeriodo(4096).toffoli / toffoli, 8, 0.02);
    vicino(Q.costoCrivello(4096) / Q.costoCrivello(2048) / 1e12, 0.84, 0.01);
    vicino(Q.costoCrivello(2048) / Q.costoCrivello(1024) / 1e9, 1.17, 0.01);
    vicino((0.3 * 3072 ** 3) / 1e9, 8.7, 0.01);
    vicino((Math.LN2 / (1400 * 6.5e9)) * 1e14, 7.6, 0.02);
    // il logaritmo modulo 23: la coppia (3, 4) e il controllo
    const x = Array.from({ length: 22 }, (_, x) => x).filter(x => (3 * x + 4) % 22 === 0);
    assert.deepEqual(x, [6]);
    assert.equal(5 ** 6 % 23, 8);
    assert.equal(potenze(2, 11).indexOf(9), 6);
});
