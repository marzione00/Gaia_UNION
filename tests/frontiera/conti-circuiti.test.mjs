// Le lezioni sui circuiti quantistici (3.17.0): ogni laboratorio si apre con dati sensati, e i numeri detti nel testo
// tornano, ricalcolati con matrici scritte qui e confrontati con il motore dei laboratori.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as Q from '../../src/frontiera/quantistica.js';
import { applica, daTesto, finale, probabilita } from '../../src/frontiera/circuiti.js';
import { completa, DI_CIRCUITI, REGOLE } from './aiuti-circuiti.mjs';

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
    gradi = g => (g * Math.PI) / 180;
/** Le configurazioni di un laboratorio, una per scelta, complete dei valori predefiniti. */
const varianti = (id, c) =>
        (c.scelte || [{}]).map(s => {
            const { scelte, ...comune } = c;
            assert.ok(!scelte || scelte.length > 1);
            return completa(id, { ...comune, ...s });
        }),
    esempi = (lezione, quale = 0) => {
        const [, id, riga] = [...testo(`${lezione}.md`).matchAll(LABORATORIO)].filter(([, id]) =>
            DI_CIRCUITI.includes(id)
        )[quale];
        return varianti(id, JSON.parse(riga));
    };

// Matrici 2×2 complesse, scritte come [re, im] per riga: un secondo conto, indipendente dalle quaterne del motore.
const per = ([a, b], [c, d]) => [a * c - b * d, a * d + b * c],
    piu = ([a, b], [c, d]) => [a + c, b + d],
    fase = g => [Math.cos(gradi(g)), Math.sin(gradi(g))],
    prodotto = (A, B) => [0, 1].map(i => [0, 1].map(j => piu(per(A[i][0], B[0][j]), per(A[i][1], B[1][j])))),
    // prima la prima porta della fila
    fila = (...M) => M.reduce((fatto, m) => prodotto(m, fatto)),
    r = Math.SQRT1_2,
    M = {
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
        H: [
            [
                [r, 0],
                [r, 0]
            ],
            [
                [r, 0],
                [-r, 0]
            ]
        ],
        SX: [
            [
                [0.5, 0.5],
                [0.5, -0.5]
            ],
            [
                [0.5, -0.5],
                [0.5, 0.5]
            ]
        ],
        P: g => [
            [
                [1, 0],
                [0, 0]
            ],
            [[0, 0], fase(g)]
        ],
        Ry: g => [
            [
                [Math.cos(gradi(g / 2)), 0],
                [-Math.sin(gradi(g / 2)), 0]
            ],
            [
                [Math.sin(gradi(g / 2)), 0],
                [Math.cos(gradi(g / 2)), 0]
            ]
        ]
    },
    /** L'angolo del giro, dal modulo della traccia: |tr U| = 2|cos θ/2|. */
    angolo = U => (2 * Math.acos(Math.min(1, Math.hypot(...piu(U[0][0], U[1][1])) / 2)) * 180) / Math.PI,
    esce1 = U => Math.hypot(...U[1][0]) ** 2,
    /** La distanza fra due porte, dalla traccia di V†U. */
    lontane = (U, V) => {
        let t = [0, 0];
        for (const i of [0, 1]) for (const j of [0, 1]) t = piu(t, per(U[i][j], [V[i][j][0], -V[i][j][1]]));
        return Math.sqrt(Math.max(0, 2 - Math.hypot(...t)));
    };

test('i laboratori sui circuiti si aprono con ogni loro configurazione, nelle due lingue', () => {
    let blocchi = 0;
    for (const c of cartelle)
        for (const f of fs.readdirSync(c).filter(f => f.endsWith('.md')))
            for (const [, id, riga] of testo(f, c).matchAll(LABORATORIO)) {
                if (!DI_CIRCUITI.includes(id)) continue;
                blocchi++;
                for (const v of varianti(id, JSON.parse(riga)))
                    try {
                        REGOLE[id](v);
                    } catch (errore) {
                        assert.fail(`${f}, ${id} ${JSON.stringify(v).slice(0, 160)}: ${errore.message}`);
                    }
            }
    assert.equal(blocchi, 2 * 17);
});

test('un qubit 1: la radice di X, e tre volte un terzo di mezzo giro', () => {
    vicini([esce1(M.SX), esce1(fila(M.SX, M.SX))], [0.5, 1], 1e-12);
    vicini(prodotto(M.SX, M.SX).flat(2), M.X.flat(2), 1e-12);
    const sesto = Q.giro([1, 0, 0], 60);
    vicini(
        [1, 2, 3].map(n => (1 - Q.porta(Q.catena(Array(n).fill(sesto)), [0, 0, 1])[2]) / 2),
        [0.25, 0.75, 1],
        1e-12
    );
    // dopo √X lo stato è |−i⟩, sull'equatore dalla parte opposta a |i⟩
    vicini(Q.porta(Q.nota('SX'), [0, 0, 1]), [0, -1, 0], 1e-12);
});

test('un qubit 2: gli angoli dalle tracce, con le matrici e con le quaterne', () => {
    const HT = fila(M.P(45), M.H),
        HTH = fila(M.H, M.P(45), M.H);
    vicino(angolo(M.SX), 90, 1e-9);
    vicino(angolo(M.H), 180, 1e-9);
    vicino(angolo(HT), 148.6, 0.05);
    vicino(angolo(HTH), 45, 1e-9);
    vicino(Math.hypot(...piu(HT[0][0], HT[1][1])), 0.541, 0.0005);
    vicino(Q.divario([1, 0, 0, 0], Q.catena([Q.nota('T'), Q.nota('H')])), angolo(HT), 1e-9);
    // un giro intero vale meno uno, due giri interi uno
    vicini(Q.giro([0, 0, 1], 360), [-1, 0, 0, 0], 1e-12);
    vicini(Q.giro([0, 0, 1], 720), [1, 0, 0, 0], 1e-12);
});

test('un qubit 3: i tre angoli di H e di √X, e due quarti di giro in due ordini', () => {
    const [{ meta }] = esempi('porte-a-un-qubit-3'),
        voluta = Q.giro(...meta),
        tre = Q.treGiri(voluta);
    vicino(Q.divario(voluta, Q.nota('H')), 0, 1e-5);
    vicini(tre, [180, 90, 0], 1e-4);
    vicino(angolo(fila(M.SX, M.P(90))), 120, 1e-9);
    vicini(
        Q.asseAngolo(Q.catena([Q.nota('SX'), Q.nota('S')])).asse,
        [1, 1, 1].map(v => v / Math.sqrt(3)),
        1e-9
    );
    vicini(
        Q.asseAngolo(Q.catena([Q.nota('S'), Q.nota('SX')])).asse,
        [1, -1, 1].map(v => v / Math.sqrt(3)),
        1e-9
    );
    // trenta gradi e trenta gradi attorno ad assi perpendicolari
    vicino(2 * (180 / Math.PI) * Math.acos(Math.cos(gradi(15)) ** 2), 42.2, 0.05);
});

test('un qubit 4: un colpo e tre colpi, le file che si accumulano, l’eco', () => {
    const uno = e => Math.sin((Math.PI * e) / 2) ** 2;
    for (const e of [0.05, 0.1, 0.2]) {
        vicino(Q.manca(Q.COLPI.uno, e), uno(e), 1e-12, 'un colpo');
        vicino(Q.manca(Q.COLPI.tre, e), uno(e) ** 2, 1e-12, 'tre colpi');
    }
    vicini([uno(0.05), uno(0.1), uno(0.1) ** 2], [0.0062, 0.0245, 0.0006], 5e-5);
    vicino(Math.sin(gradi(9)) ** 2, 0.0245, 5e-5, 'cento X con un millesimo di troppo');
    vicino(20 * uno(0.05), 0.12, 0.004, 'venti errori a caso');
    const scarti = [-70, -30, 10, 40, 80];
    vicino(scarti.reduce((s, g) => s + Math.cos(gradi(2 * g)), 0) / 5, -0.02, 0.003);
    vicino(Q.eco(scarti, false), scarti.reduce((s, g) => s + Math.cos(gradi(2 * g)), 0) / 5, 1e-9);
    vicino(Q.eco(scarti, true), 1, 1e-9);
});

test('più qubit 1 e 2: scambi e parità, chi cambia sotto un CNOT', () => {
    const tre = daTesto(2, 'CNOT 1 0; CNOT 0 1; CNOT 1 0');
    assert.deepEqual(Q.destini(tre), [0, 2, 1, 3]);
    const [, , somma] = esempi('porte-a-piu-qubit-1');
    assert.deepEqual(
        Q.destini(daTesto(3, somma.meta)).map(d => d & 1),
        [0, 1, 1, 0, 1, 0, 0, 1]
    );
    const [{ controllo, bersaglio }] = esempi('porte-a-piu-qubit-2'),
        prima = Q.coppiaDi(controllo, bersaglio),
        dopo = applica(prima, daTesto(2, 'CNOT 1 0').porte[0]);
    assert.deepEqual(
        [Q.nomiDi(prima), Q.nomiDi(dopo)],
        [
            ['+', '-'],
            ['-', '-']
        ]
    );
    // H su tutti e due i fili rovescia il CNOT
    assert.ok(Q.uguali(daTesto(2, 'H 1; H 0; CNOT 1 0; H 1; H 0'), daTesto(2, 'CNOT 0 1')));
    assert.ok(Q.uguali(daTesto(2, 'T 1; T 1; T 1; T 1'), daTesto(2, 'Z 1')));
});

test('più qubit 3 e 4: lo scarto dimenticato, le raccolte di valori, la prova dello scambio', () => {
    const letti = disfa => Q.soltanto(finale(Q.conScarto('entrambi', disfa)), [3, 2])[0];
    vicini([letti(false), letti(true)], [0.625, 0.25], 1e-12);
    vicino((3 / 4) ** 2 + (1 / 4) ** 2, 0.625, 1e-12);
    vicino((1 + Math.cos(gradi(20))) / 2, 0.97, 5e-4);
    vicino(8 * Array.from({ length: 8 }, (_, k) => 1 / (k + 1)).reduce((a, b) => a + b), 21.7, 0.05);
    vicino((2 ** 30 * (30 * Math.LN2 + 0.58)) / 1e9, 23, 0.2);
    vicino(Q.confronto(Math.cos(gradi(30))), 0.875, 1e-12);
    assert.equal(Math.ceil(Math.log(0.01) / Math.log(0.875)), 35);
    vicino(0.5 ** 5, 0.03, 0.002);
});

/** Le porte con al più t lettere T, trovate moltiplicando matrici: la chiave ignora la fase comune. */
function conteggio(massimo) {
    const chiave = U => {
            const v = U.flat(),
                k = v.findIndex(z => Math.hypot(...z) > 1e-6),
                m = Math.hypot(...v[k]),
                giu = [v[k][0] / m, -v[k][1] / m];
            return v.map(z => per(z, giu).map(x => Math.round(x * 1e4) + 0)).join();
        },
        una = [
            [
                [1, 0],
                [0, 0]
            ],
            [
                [0, 0],
                [1, 0]
            ]
        ],
        chiudi = partenze => {
            const visti = new Map(partenze.map(U => [chiave(U), U])),
                coda = [...visti.values()];
            for (const U of coda)
                for (const g of [M.H, M.P(90)]) {
                    const V = prodotto(g, U);
                    if (!visti.has(chiave(V))) {
                        visti.set(chiave(V), V);
                        coda.push(V);
                    }
                }
            return visti;
        };
    let tutte = chiudi([una]);
    const quante = [tutte.size];
    for (let t = 1; t <= massimo; t++) {
        tutte = chiudi([...tutte.values(), ...[...tutte.values()].map(U => prodotto(M.P(45), U))]);
        quante.push(tutte.size);
    }
    return { quante, tutte };
}
test('universalità 1: quante porte con poche T, e quanto manca al giro di trenta gradi', () => {
    const { quante, tutte } = conteggio(4);
    assert.deepEqual(quante, [24, 96, 240, 528, 1104]);
    assert.deepEqual(
        quante,
        [0, 1, 2, 3, 4].map(t => Q.quanteConT(t))
    );
    assert.equal(Q.quanteConT(10), 73680);
    const [{ angolo: voluto, lettere }] = esempi('universalita-e-compilazione-1'),
        meta = M.P(voluto),
        migliore = Math.min(...[...tutte.values()].map(U => lontane(U, meta)));
    vicino((4 * Math.asin(migliore / 2) * 180) / Math.PI, 15, 1e-6, 'al più quattro T');
    const trovate = Q.piuVicine(Q.giro([0, 0, 1], voluto), 7);
    vicini(
        trovate.map(x => x.divario),
        [30, 15, 15, 15, 15, 15, 15, 10.18],
        0.005
    );
    assert.equal(lettere, 4);
    // tre lettere T per ogni dimezzamento
    vicini(
        [1e-2, 1e-6, 1e-10].map(e => 3 * Math.log2(1 / e)),
        [20, 60, 100],
        0.5
    );
    vicino(Math.hypot(...piu(...[0, 1].map(i => fila(M.P(45), M.H)[i][i]))) ** 2, 1 - r, 1e-12);
});

test('universalità 2: tre pezzi e due CNOT, la Toffoli, quanti CNOT servono', () => {
    for (const nome of ['H', 'T', 'SX', 'S']) {
        const pezzi = Q.smonta(Q.nota(nome));
        vicino(Q.divario([1, 0, 0, 0], Q.rimonta(pezzi, false)), 0, 1e-5, nome + ' spenta');
        vicino(Q.divario(Q.nota(nome), Q.rimonta(pezzi, true)), 0, 1e-5, nome + ' accesa');
    }
    assert.ok(Q.uguali(daTesto(2, 'CNOT 1 0; RY(-pi/6) 0; CNOT 1 0; RY(pi/6) 0'), daTesto(2, 'CRY(pi/3) 1 0')));
    assert.ok(Q.uguali(daTesto(2, 'T 1; T 0; CNOT 1 0; Tdg 0; CNOT 1 0'), daTesto(2, 'CS 1 0')));
    const vera = daTesto(3, 'CCX 2 1 0'),
        { radici, sei, quasi } = Object.fromEntries(Object.entries(Q.TOFFOLI).map(([n, C]) => [n, daTesto(3, C)]));
    assert.ok(Q.uguali(radici, vera) && Q.uguali(sei, vera) && !Q.uguali(quasi, vera));
    const nomi = sei.porte.map(g => g.p);
    assert.equal(sei.porte.filter(g => g.con.length).length, 6);
    assert.equal(nomi.filter(p => /^T/.test(p)).length, 7);
    // quella con tre CNOT ha un segno meno su una riga sola
    const segni = Array.from({ length: 8 }, (_, i) => finale(quasi, i).re.find(x => Math.abs(x) > 0.5));
    assert.equal(segni.filter(s => s < 0).length, 1);
    assert.deepEqual(
        [2, 3, 5, 10, 20].map(n => Math.ceil((4 ** n - 3 * n - 1) / 4)),
        [3, 14, 252, 262137, 274877906929]
    );
    assert.deepEqual([60 * 6 + 100, 60 * 7], [460, 420]);
});

test('universalità 3: le mosse, la profondità, gli scambi', () => {
    const [otto, , dodici] = esempi('universalita-e-compilazione-3'),
        C = daTesto(2, otto.porte),
        mosse = Q.semplifica(C),
        fine = mosse.at(-1).dopo;
    assert.equal(mosse.length, 4);
    assert.ok(fine.porte.length === 1 && fine.porte[0].p === 'S' && Q.uguali(C, fine));
    assert.deepEqual(
        [C, ...mosse.map(m => m.dopo)].map(D => D.porte.length),
        [8, 7, 5, 3, 1]
    );
    const D = daTesto(2, dodici.porte);
    assert.ok(Q.uguali(D, Q.semplifica(D).at(-1).dopo));
    assert.ok(Q.uguali(daTesto(2, 'S 1; CNOT 1 0; X 0; S 1; X 0; CNOT 1 0'), daTesto(2, 'Z 1')));
    assert.ok(Q.uguali(daTesto(2, 'SWAP 1 0; CNOT 1 0'), daTesto(2, 'CNOT 1 0; CNOT 0 1')));
    assert.ok(
        Q.uguali(daTesto(2, 'X 1; CNOT 1 0; Z 0; H 0; CNOT 1 0'), daTesto(2, 'CNOT 1 0; H 0; CNOT 1 0; X 1; Z 1; Z 0'))
    );
    // la catena e il raddoppio, su otto qubit
    const catena = daTesto(8, Array.from({ length: 7 }, (_, k) => `CNOT ${k} ${k + 1}`).join('; ')),
        raddoppio = daTesto(8, 'CNOT 0 1; CNOT 0 2; CNOT 1 3; CNOT 0 4; CNOT 1 5; CNOT 2 6; CNOT 3 7');
    assert.deepEqual([catena, raddoppio].map(Q.profondita), [7, 3]);
    const LINEA = [
            [0, 1],
            [1, 2],
            [2, 3]
        ],
        STELLA = [
            [0, 1],
            [0, 2],
            [0, 3]
        ],
        scambi = esempi('universalita-e-compilazione-3', 1).map(c =>
            [LINEA, STELLA].map(m => Q.instrada(daTesto(4, c.porte), m).scambi)
        );
    assert.deepEqual(scambi, [
        [4, 1],
        [2, 0],
        [0, 3]
    ]);
    vicini(
        [100, 300, 60, 40, 200].map(n => 0.995 ** n),
        [0.61, 0.22, 0.74, 0.82, 0.37],
        0.005
    );
    vicini([1000 / 0.995 ** 60, 1000 / 0.995 ** 40], [1351, 1222], 0.5);
});

test('universalità 4: le righe, gli stati magici, il conto delle T', () => {
    const [senza, mezzo, orlo] = esempi('universalita-e-compilazione-4').map(c => Q.elenchi(daTesto(3, c.porte)));
    assert.equal(
        senza
            .at(-1)
            .map(x => Q.rigaDi(x, 3))
            .join(' '),
        '−XXY +ZZI +IZX'
    );
    assert.equal(mezzo.at(-1), null);
    assert.ok(orlo.at(-1));
    assert.equal(
        Q.elenchi(daTesto(2, 'H 1; CNOT 1 0; S 1'))
            .at(-1)
            .map(x => Q.rigaDi(x, 2))
            .join(' '),
        '+YX +ZZ'
    );
    assert.equal(50 * 51, 2550);
    vicino(35 * 1e-9, 3.5e-8, 1e-20);
    vicino((35 * 35e-9 ** 3) / 1e-21, 1.5, 0.01);
    vicini([448e3 / 1e6, 256e3 / 1e6], [0.45, 0.26], 0.005);
    assert.equal(String(2n ** 1000n).length, 302);
    // la porta T fatta con uno stato preparato a parte: i due esiti, corretti con una S
    const T = daTesto(1, 'RY(pi/3) 0; T 0'),
        dato = finale(T),
        due = finale(daTesto(2, 'RY(pi/3) 1; H 0; T 0; CNOT 1 0'));
    for (const esito of [0, 1]) {
        let [a, b] = [0, 2].map(k => [due.re[k + esito], due.im[k + esito]]);
        if (esito) b = per(b, [0, 1]);
        const n = Math.hypot(...a, ...b),
            sopra = piu(per([a[0], -a[1]], [dato.re[0], dato.im[0]]), per([b[0], -b[1]], [dato.re[1], dato.im[1]]));
        vicino(Math.hypot(...sopra) / n, 1, 1e-9, `esito ${esito}`);
    }
});

test('programmi 1: ciò che i tre programmi costruiscono, e i conti sulle porte', () => {
    const [ciclo, raddoppia, sbaglio] = esempi('programmazione-in-qiskit-e-q-1').map(
            c => Q.leggiQiskit(c.codice).circuito
        ),
        vive = C =>
            probabilita(finale(C))
                .map((p, i) => (p > 1e-9 ? i.toString(2).padStart(C.n, '0') : null))
                .filter(Boolean);
    assert.deepEqual([ciclo, raddoppia, sbaglio].map(vive), [
        ['000', '111'],
        ['00000', '11111'],
        ['000', '110']
    ]);
    const fasi = n =>
        Q.leggiQiskit([
            'qc = QuantumCircuit(' + n + ')',
            'for q in range(' + n + '):',
            '    for k in range(q):',
            '        qc.cp(pi / 2 ** (q - k), k, q)',
            '    qc.h(q)'
        ]).circuito;
    assert.deepEqual(
        [3, 8].map(n => fasi(n).porte.length),
        [6, 36]
    );
    assert.deepEqual(
        [10, 100].map(n => (n * (n + 1)) / 2),
        [55, 5050]
    );
    vicino((16 * 2 ** 30) / 1e9, 17, 0.2);
    assert.equal(1 + Math.ceil(Math.log2(20)), 6);
    // più uno: dal qubit più alto al più basso
    const uno = daTesto(3, 'CCX 1 0 2; CNOT 0 1; X 0');
    assert.deepEqual(Q.destini(uno), [1, 2, 3, 4, 5, 6, 7, 0]);
    // lo specchio che scambia due volte
    assert.deepEqual(Q.destini(daTesto(4, 'SWAP 0 3; SWAP 1 2; SWAP 2 1; SWAP 3 0')), [...Array(16).keys()]);
    assert.deepEqual(Q.destini(daTesto(4, 'CNOT 0 1; CNOT 1 2; CNOT 2 3'))[1], 15);
});

test('programmi 2: l’ordine delle cifre, le attese, i tentativi', () => {
    const C = daTesto(4, 'X 0; X 2');
    assert.equal(probabilita(finale(C)).indexOf(1).toString(2).padStart(4, '0'), '0101');
    vicino(1 - Math.exp(-0.015), 0.015, 2e-4);
    vicini([1 / 0.75, 1 / 0.625, 0.375 ** 3], [4 / 3, 1.6, 0.053], 5e-4);
    const [coppia, , controlli] = esempi('programmazione-in-qiskit-e-q-2').map(c => daTesto(c.qubit, c.porte));
    assert.match(Q.qsharp(coppia), /Adjoint S\(q\[0\]\);[\s\S]*Controlled R1\(\[q\[1\]\], \(PI\(\)\/4\.0, q\[0\]\)\);/);
    assert.match(Q.qasm(controlli), /cry\(pi\/2\) q\[2\], q\[1\];[\s\S]*cswap q\[2\], q\[1\], q\[0\];[\s\S]*ccx/);
    // la misura rimandata: lo stato trasportato arriva intatto anche con due controlli
    const s = finale(daTesto(3, 'RY(1.2) 0; H 1; CNOT 1 2; CNOT 0 1; H 0; CNOT 1 2; CZ 0 2; RY(-1.2) 2'));
    vicino(
        probabilita(s).reduce((t, p, i) => t + (i & 4 ? p : 0), 0),
        0,
        1e-12
    );
});

test('programmi 3: scarti, tempi, tentativi', () => {
    const N = (p, e) => (p * (1 - p)) / e ** 2;
    vicini(
        [Q.scartoTipico(0.5, 1000), Q.scartoTipico(0.3, 100), Q.scartoTipico(0.3, 400)],
        [0.016, 0.046, 0.023],
        5e-4
    );
    assert.equal(Math.ceil(N(0.5, 0.0075) - 1e-9), 4445);
    assert.deepEqual(
        [0.05, 0.01, 0.001, 0.0001].map(e => Q.quanteEsecuzioni(0.5, e)),
        [100, 2500, 250000, 25000000]
    );
    vicino((25e6 * 250e-6) / 3600, 1.75, 0.02);
    assert.equal(Math.ceil(Math.log(0.001) / Math.log(0.6)), 14);
    assert.equal(Math.ceil(Math.log(0.01) / Math.log(2 / 3)), 12);
    vicini([Math.hypot(0.5, 0.3) / 100, Math.sqrt(0.25 / 12500 + 0.09 / 7500)], [0.0058, 0.0057], 5e-5);
    vicini([0.995 ** 41, 0.995 ** 24], [0.81, 0.89], 0.005);
    vicino(Q.scartoTipico(0.2, 1600), 0.01, 1e-12);
    vicino((0.4 - 0.37) / Q.scartoTipico(0.37, 4000), 3.9, 0.05);
    vicino(1 - 0.05 ** (1 / 3000), 0.001, 5e-6);
    vicini(
        [2500, 10000, 1e6].map(n => Math.hypot(0.01, 0.5 / Math.sqrt(n))),
        [0.0141, 0.0112, 0.01],
        5e-5
    );
});

test('programmi 4: la somma con i guasti, la sua barra, le esecuzioni da ordinare', () => {
    const [c] = esempi('programmazione-in-qiskit-e-q-4'),
        S = (w, l) => 2 * Math.SQRT2 * w * (1 - 2 * l) ** 2,
        sigma = (s, n) => Math.sqrt((4 - s ** 2 / 4) / n),
        fatto = Q.esperimento(c);
    vicino(fatto.vero, S(c.intatte, c.lettura), 1e-9);
    vicino(S(0.95, 0.02), 2.476, 5e-4);
    assert.ok(Math.abs(fatto.S - fatto.vero) < 2 * fatto.errore);
    vicino(sigma(2.476, 1), 1.571, 5e-4);
    vicino((sigma(2.476, 1) / 0.0953) ** 2, 272, 1);
    vicino((5 * sigma(2.2, 1)) ** 2 / 0.04, 1744, 1);
    vicini([(1 - 2 * 0.0206) ** 2, S(1, 0.0206), 5000 * 0.0206 ** 2], [0.919, 2.6, 2.1], 0.03);
    vicino((1 - Math.sqrt(r / 0.95)) / 2, 0.069, 5e-4);
    assert.ok(S(0.95, 0.07) < 2 && S(0.95, 0.065) > 2);
    vicini([25 * (4 - 2.5 ** 2 / 4) * 4, 25 * (4 - 2.1 ** 2 / 4) * 100], [244, 7244], 0.5);
    vicini([(410 + 410 - 95 - 85) / 1000, Math.sqrt((1 - 0.64 ** 2) / 1000)], [0.64, 0.024], 5e-4);
    // sovrapposizione e mescolanza: XXX vale uno per la prima
    const s = probabilita(finale(daTesto(3, 'H 2; CNOT 2 1; CNOT 1 0; H 2; H 1; H 0')));
    vicino(
        s.reduce((t, p, i) => t + p * [1, -1, -1, 1, -1, 1, 1, -1][i], 0),
        1,
        1e-12
    );
    assert.equal(Math.ceil((5 * 0.6) ** 2 / 0.64), 15);
});
