// Le lezioni su comunicazione e sicurezza (3.24.0): ogni laboratorio si apre con dati sensati, e i numeri detti nel testo tornano,
// ricalcolati qui con strade diverse da quelle dei programmi delle lezioni.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as Q from '../../src/frontiera/quantistica.js';
import { completa, DI_COMUNICAZIONE, REGOLE } from './aiuti-comunicazione.mjs';

const cartelle = ['../../content/frontiera/lezioni/', '../../lingue/en/contenuti/frontiera/lezioni/'].map(
        c => new URL(c, import.meta.url)
    ),
    testo = (f, c = cartelle[0]) => fs.readFileSync(new URL(f, c), 'utf8'),
    LABORATORIO = /^::: laboratorio (\w+)\n(\{.*\})$/gm,
    vicino = (a, b, e = 0.006, nota = '') => assert.ok(Math.abs(a - b) <= e, `${nota}: ${a}, atteso ${b}`),
    vicini = (a, b, e = 0.006, nota = '') => {
        assert.equal(a.length, b.length, nota);
        [...a].forEach((x, i) => vicino(x, b[i], e, `${nota} ${i}`));
    },
    /** Lo scarto in proporzione, per i numeri molto grandi o molto piccoli. */
    circa = (a, b, quota = 0.02, nota = '') => vicino(a / b, 1, quota, nota),
    numeri = n => Array.from({ length: n }, (_, k) => k),
    somma = v => [...v].reduce((s, x) => s + x, 0),
    modulo = (a, q) => ((a % q) + q) % q,
    h = p => -p * Math.log2(p) - (1 - p) * Math.log2(1 - p),
    ANNO = 365.25 * 86400,
    armonica = n => somma(numeri(n).map(k => 1 / (k + 1)));

/** Le configurazioni di un laboratorio, una per scelta, complete dei valori predefiniti. */
const varianti = (id, c) =>
    (c.scelte || [{}]).map(({ nome, ...proprie }) => {
        const { scelte, ...comune } = c;
        assert.ok(!scelte || (scelte.length > 1 && nome));
        return completa(id, { ...comune, ...proprie });
    });

test('i laboratori di comunicazione e sicurezza si aprono con ogni loro configurazione, nelle due lingue', () => {
    const visti = new Set();
    let blocchi = 0;
    for (const c of cartelle)
        for (const f of fs.readdirSync(c).filter(f => f.endsWith('.md')))
            for (const [, id, riga] of testo(f, c).matchAll(LABORATORIO)) {
                if (!DI_COMUNICAZIONE.includes(id)) continue;
                blocchi++;
                for (const v of varianti(id, JSON.parse(riga)))
                    try {
                        REGOLE[id](v);
                        visti.add(`${id}/${v.vista}`);
                    } catch (errore) {
                        assert.fail(`${f}, ${id} ${JSON.stringify(v).slice(0, 160)}: ${errore.message}`);
                    }
            }
    assert.deepEqual([blocchi, visti.size], [2 * 16, 16]);
});

test('codifica superdensa: bit trasmessi, pareggio, limiti', () => {
    const bit = pesi => 2 + somma(pesi.filter(Boolean).map(p => p * Math.log2(p)));
    vicino(bit([0.9, 0.1 / 3, 0.1 / 3, 0.1 / 3]), 1.3725, 5e-5);
    vicino(bit([0.8, 0.2]), 1.278, 0.0005);
    vicino(bit([0.8, 0.2 / 3, 0.2 / 3, 0.2 / 3]), 0.961, 0.0005);
    vicino(Q.bitSuperdensi(Q.coppiaCon(0.811)), 1, 0.002);
    vicino(Math.cos(Math.PI / 8) ** 2 / 2, 0.4268, 5e-5);
    vicino(Math.log2(9), 3.17, 0.005);
});

test('teletrasporto: la Luna, la cifra persa, la correzione dimenticata', () => {
    vicino(3.84e8 / 3e8, 1.28);
    // z² in media su una sfera: un terzo
    const media = somma(numeri(1000).map(k => ((2 * k + 1) / 1000 - 1) ** 2)) / 1000;
    vicino((1 + media) / 2, 2 / 3, 1e-4);
    for (const gradi of [0, 25, 90, 140]) {
        const t = (gradi * Math.PI) / 180,
            v = [Math.sin(t), 0, Math.cos(t)];
        vicino((1 + v[0] ** 2 + v[1] ** 2 + v[2] ** 2) / 4, 0.5, 1e-12);
    }
});

test('fedeltà e distillazione: la tabella, il costo, i punti fermi', () => {
    const giro = F => {
        const g = (1 - F) / 3;
        return [(F * F + g * g) / (F * F + 2 * F * g + 5 * g * g), F * F + 2 * F * g + 5 * g * g];
    };
    let [F, coppie] = [0.75, 1];
    const tabella = {
        1: [0.788, 2.8],
        2: [0.827, 7.3],
        3: [0.864, 18],
        5: [0.923, 101],
        7: [0.961, 482],
        9: [0.981, 2107]
    };
    for (let k = 1; k <= 9; k++) {
        const [dopo, p] = giro(F);
        [F, coppie] = [dopo, (2 * coppie) / p];
        if (!tabella[k]) continue;
        vicino(F, tabella[k][0], 0.00061, `giro ${k}`);
        circa(coppie, tabella[k][1], 0.025, `coppie al giro ${k}`);
    }
    vicini(giro(0.8), [0.8382, 0.7689], 1e-4);
    vicini(giro(0.75), [0.7885, 0.7222], 5e-5);
    vicini(giro(0.9), [0.9264, 0.8756], 5e-5);
    for (const x of [0.3, 0.4, 0.6, 0.95])
        assert.equal(Math.sign(giro(x)[0] - x), Math.sign((1 - x) * (2 * x - 1) * (4 * x - 1)));
    vicini([0.95, 0.6, 0.45].map(Q.fedeltaTrasporto), [0.967, 0.733, 0.633], 0.0006);
    vicino((3 * 0.99 - 1) / 2, 0.985, 1e-9);
    vicino(0.64 / 0.68, 0.941, 0.0005);
    // la ricetta che alterna cifre e segni: quattro giri da 0,75 a oltre 0,98, con una quarantina di coppie
    let [A, B, C, D, costo] = [0.75, 0.25 / 3, 0.25 / 3, 0.25 / 3, 1];
    for (let k = 0; k < 4; k++) {
        const N = (A + B) ** 2 + (C + D) ** 2;
        [A, B, C, D] = [(A * A + B * B) / N, (2 * C * D) / N, (C * C + D * D) / N, (2 * A * B) / N];
        costo *= 2 / N;
    }
    assert.ok(A > 0.98 && costo > 38 && costo < 42);
});

test('ripetitori: la tabella dei mille chilometri, i dadi, le catene', () => {
    const atteso = {
        1: [5e17, 0.98],
        2: [434 * 86400, 0.961],
        4: [260, 0.923],
        8: [0.54, 0.854],
        16: [0.018, 0.737],
        32: [0.0024, 0.566]
    };
    for (const [n, [secondi, F]] of Object.entries(atteso)) {
        const R = Q.ripetitori({ km: 1000, n: Number(n), F: 0.98 }),
            p = 10 ** (-20 / n);
        circa(R.secondi, secondi, 0.03, `${n} tratti`);
        vicino(R.F, F, 0.0006, `${n} tratti`);
        // per p piccola il numero dei giri è la somma armonica diviso p
        if (n <= 8) circa(R.giri, armonica(Number(n)) / p, 0.002);
    }
    circa(5e17 / ANNO, 16e9, 0.02);
    circa(6 ** 8, 1.68e6, 0.001);
    vicino(Q.tentativi(1 / 6, 8), 15.4, 0.05);
    vicino(Q.tentativi(0.1, 2), 14.7, 0.05);
    const l = (4 * 0.98 - 1) / 3;
    vicino(Math.log(3) / -Math.log(l), 40.6, 0.05);
    vicino((1 + 3 * (2.8 / 3) ** 4) / 4, 0.819, 0.0005);
    vicino(Math.log10(2) / 0.02, 15.05, 0.005);
    vicino(Math.log((4 * 0.9 - 1) / 3) / Math.log((4 * 0.995 - 1) / 3), 21.4, 0.05);
    vicino((859 - 40) * 0.000625, 0.51);
});

test('BB84: chiavi degli esempi, fotoni necessari, basi sbilanciate', () => {
    const vaglia = (cifre, A, B) => [...cifre].filter((_, k) => A[k] === B[k]).join('');
    assert.equal(vaglia('01101001', '+x x++x+x'.replace(' ', ''), '++xx+xxx'), '01101');
    assert.equal(vaglia('1001101011', 'x++x++xx+x', 'xx+++xx++x'), '101111');
    const somma2 = (a, b) => [...a].map((x, k) => (x === b[k] ? 0 : 1)).join('');
    assert.equal(somma2('10011', '01101'), '11110');
    assert.equal(somma2('010010', '101111'), '111101');
    vicino(256 / (0.1 * 0.5 * 0.8), 6400, 1e-6);
    vicino((0.01 * 0.5) / 0.82, 0.0061, 5e-5);
    circa(1e8 * 0.01 * 0.5 * 0.75, 3.75e5, 1e-9);
});

test('intercettazione: errori, confronti, informazione dell’attacco ottimo', () => {
    vicino(0.75 ** 20, 0.0032, 5e-5);
    circa(0.75 ** 72, 1e-9, 0.02);
    vicino(0.95 ** 100, 0.006, 0.0002);
    assert.equal(Math.ceil(6 / Math.log10(4 / 3)), 49);
    vicino(Math.log(0.01) / Math.log(1 - 0.1 / 4), 180, 3);
    vicino(0.9875 ** 20, 0.78, 0.005);
    const ottimo = D => {
        const z = 2 * Math.sqrt(D * (1 - D));
        return [0.5 + z / 2, ((1 + z) * Math.log2(1 + z) + (1 - z) * Math.log2(1 - z)) / 2];
    };
    vicini(ottimo(0.25), [0.93, 0.65], 0.006);
    vicini(ottimo(0.05), [0.72, 0.14], 0.006);
    vicini([0.01, 0.05, 0.03].map(h), [0.081, 0.286, 0.194], 0.0005);
    vicino(1 - h(Math.sin(Math.PI / 8) ** 2), 0.399, 0.0005);
    for (const D of [0.01, 0.05, 0.11]) assert.ok(ottimo(D)[1] < h(D));
});

test('riconciliazione e riservatezza: rese, parità di venti cifre, blocchi con errori nascosti', () => {
    const rese = {
        0.01: 0.838,
        0.03: 0.611,
        0.05: 0.427,
        0.08: 0.196,
        0.1: 0.062,
        0.11: 0,
        0.02: 0.717,
        0.06: 0.345,
        0.04: 0.515
    };
    for (const [q, r] of Object.entries(rese)) vicino(1 - 2 * h(Number(q)), r, 0.0008, q);
    // la parità di m cifre indovinate nove volte su dieci, contando gli sbagli pari con i binomiali
    const pari = m => {
        let [s, c] = [0, 1];
        for (let k = 0; k <= m; c = (c * (m - k)) / (k + 1), k++) if (k % 2 === 0) s += c * 0.1 ** k * 0.9 ** (m - k);
        return s;
    };
    vicino(pari(20), 0.506, 0.0005);
    assert.ok(pari(58) - 0.5 > 1e-6 && pari(59) - 0.5 < 1e-6);
    vicini([0.96 ** 16, (1 - 0.92 ** 16) / 2, 1 - 0.96 ** 16 - (1 - 0.92 ** 16) / 2], [0.52, 0.368, 0.111], 0.0006);
    assert.equal(Math.round(1e4 * h(0.03)), 1944);
    assert.equal(1e4 - Math.round(1.16 * 1944) - 1944 - 100, 5701);
    vicino(1000 * h(0.04), 242, 0.5);
});

test('impulsi deboli: Poisson, esche, distanza del buio, limite della fibra', () => {
    const P = mu => [Math.exp(-mu), mu * Math.exp(-mu), 1 - Math.exp(-mu) * (1 + mu)];
    vicini(P(0.5), [0.61, 0.3, 0.09], 0.006);
    vicino(P(0.5)[2] / (1 - P(0.5)[0]), 0.23, 0.005);
    vicini(P(0.1), [0.9048, 0.0905, 0.0047], 5e-5);
    const [m, n, eta] = [0.5, 0.1, 0.02],
        Y1 = (a, b) => (m / (m * n - n * n)) * (b * Math.exp(n) - a * Math.exp(m) * (n / m) ** 2),
        [qm, qn] = [1 - Math.exp(-eta * m), 1 - Math.exp(-eta * n)],
        eva = (qm / P(m)[2]) * P(n)[2];
    vicini([qm, qn, Y1(qm, qn), eva], [0.00995, 0.002, 0.0194, 0.00052], 5e-5);
    assert.ok(Y1(qm, eva) < 0);
    vicino(Math.log10(0.1 / 3.545e-6) / 0.02, 222, 1);
    vicino(0.5e-6 / (1e-6 + 3.545e-6), 0.11, 0.0005);
    // oltre quale distanza muoiono le due rese, con i rivelatori comuni
    const ultima = esca =>
        numeri(300)
            .filter(km => Q.migliorMu({ km, esca }).resa > 0)
            .at(-1);
    vicino(ultima(true), 207, 1.5);
    vicino(ultima(false), 88, 1.5);
    assert.ok(Q.migliorMu({ km: 400, buio: 1e-10 }).resa > 0);
    circa(Q.migliorMu({ km: 100 }).resa, 2.5e-4, 0.03);
    circa((Math.exp(-1) * eta) / (eta ** 2 / 2), 37, 0.01);
    circa(1 / (Q.limitePlob(500) * 1e9), 7, 0.02);
    circa(256 / (Q.limitePlob(500) * 1e9), 1775, 0.005);
});

test('reticoli e basi: riduzioni, arrotondamenti, spostamento tollerato', () => {
    const det = (a, b) => a[0] * b[1] - a[1] * b[0];
    assert.equal(Math.abs(det([31, 59], [37, 70])), 13);
    assert.equal(Math.abs(det([3, -1], [1, 4])), 13);
    assert.equal(det([10, 5], [7, 4]), det([3, 1], [1, 2]));
    const fine = Q.riduci([31, 59], [37, 70]).at(-1);
    vicini([Q.lunghezzaDi(fine.u), Q.lunghezzaDi(fine.v)], [3.16, 4.12], 0.005);
    const quadrato = Q.riduci([12, 5], [7, 4]).at(-1);
    vicini(
        [Q.lunghezzaDi(quadrato.u), Q.lunghezzaDi(quadrato.v), Q.storta(quadrato.u, quadrato.v)],
        [Math.sqrt(13), Math.sqrt(13), 1],
        1e-9
    );
    const lontano = (u, v) => {
        const { p } = Q.arrotonda(u, v, [6.4, 3.2]);
        return [...p, Math.hypot(p[0] - 6.4, p[1] - 3.2)];
    };
    vicini(lontano([4, 1], [1, 3]), [5, 4, 1.61]);
    vicini(lontano([9, 5], [5, 4]), [9, 5, 3.16]);
    // lo spostamento tollerato: metà della distanza fra le rette su cui cambia una coordinata
    const tolto = (u, v) => Math.abs(det(u, v)) / (2 * Math.max(Q.lunghezzaDi(u), Q.lunghezzaDi(v)));
    vicino(tolto([4, 1], [1, 3]), 1.33);
    vicino(tolto([9, 5], [5, 4]), 0.53);
    assert.equal(String(5n ** 500n).length, 350);
    circa(2 ** 29.2, 6e8, 0.05);
    circa(2 ** 25.7, 5e7, 0.1);
    vicino((0.292 * 400) / 0.257, 454, 0.6);
});

test('apprendimento con errori: le tre equazioni, quante ne servono', () => {
    const E = [
            [12, 5, 2],
            [14, 10, 3],
            [13, 1, 8],
            [7, 14, 15]
        ],
        scarto = ([a, b, c], [x, y]) => Q.centrato(c - a * x - b * y, 17),
        reggono = n =>
            numeri(289)
                .map(k => [k % 17, Math.floor(k / 17)])
                .filter(s => E.slice(0, n).every(e => Math.abs(scarto(e, s)) <= 1));
    assert.deepEqual(reggono(3).map(String).sort(), ['0,7', '5,12']);
    assert.deepEqual(reggono(4), [[5, 12]]);
    assert.deepEqual(
        E.map(e => scarto(e, [5, 12])),
        [1, 0, -1, -1]
    );
    assert.equal(scarto(E[3], [0, 7]), 2);
    assert.ok([E[0], E[1]].every(e => modulo(e[0] * 12 + e[1] * 9, 17) === e[2]));
    vicino(289 * (3 / 17) ** 4, 0.3, 0.02);
    vicino((512 * Math.log(3329)) / Math.log(3329 / 7), 673.6, 0.1);
    assert.equal(Math.ceil((4 * Math.log(97)) / Math.log(97 / 5)), 7);
    const F = [
        [3, 8, 4],
        [11, 2, 9],
        [6, 5, 12]
    ];
    assert.deepEqual(
        F.map(e => scarto(e, [5, 3])),
        [-1, -1, 1]
    );
    assert.equal(scarto(F[1], [2, 4]), -4);
});

test('cifrario di Regev: la chiave di quattro equazioni, la tabella del tremito', () => {
    const s = [23, 51],
        chiave = [
            [10, 37, 81],
            [64, 5, 77],
            [8, 90, 21],
            [71, 42, 90]
        ],
        resta = ([a, b, v]) => modulo(v - a * s[0] - b * s[1], 97),
        cifra = (quali, bit) =>
            [0, 1, 2].map(j => modulo(somma(quali.map(k => chiave[k][j])) + (j === 2 ? 48 * bit : 0), 97));
    assert.deepEqual(
        chiave.map(k => Q.centrato(resta(k), 97)),
        [1, -1, 0, 1]
    );
    assert.deepEqual(cifra([0, 2, 3], 1), [89, 72, 46]);
    assert.equal(resta([89, 72, 46]), 50);
    const [x, y] = [cifra([0, 1], 1), cifra([1, 2, 3], 1)];
    assert.deepEqual(
        [x, y],
        [
            [74, 42, 12],
            [46, 40, 42]
        ]
    );
    assert.equal(Q.centrato(resta(x.map((v, k) => modulo(v + y[k], 97))), 97), -1);
    assert.deepEqual([resta([74, 42, 61]), resta([38, 47, 22])], [0, 49]);
    for (const [m, eta, tremito, guasto] of [
        [20, 4, 4.5, 3.9e-7],
        [40, 4, 6.3, 1.6e-4],
        [80, 6, 11, 0.026]
    ]) {
        vicino(Math.sqrt(m * eta) / 2, tremito, 0.05);
        circa(Q.guastoRegev({ q: 97, m, eta }), guasto, 0.03);
        // la stessa larghezza dalla legge esatta
        const L = Q.leggeSomma(m, eta);
        vicino(Math.sqrt(somma(L.map((p, k) => p * (k - m * eta) ** 2))), Math.sqrt(m * eta) / 2, 1e-6);
    }
    vicino(513 * Math.log2(3329), 6003, 1);
    circa(6003 * 513 * 1.5, 4.6e6, 0.01);
    vicino((97 / 4 / 4 / (Math.sqrt(20) / 2)) ** 2, 7.35, 0.05);
});

test('moduli e ML-KEM: lo scambio in miniatura, le operazioni', () => {
    const q = 97,
        piu = (a, b) => a.map((x, k) => modulo(x + b[k], q)),
        // il prodotto con x⁴ = −1, termine per termine
        per = (a, b) => {
            const r = [0, 0, 0, 0];
            a.forEach((x, i) => b.forEach((y, j) => (r[(i + j) % 4] += i + j < 4 ? x * y : -x * y)));
            return r.map(v => modulo(v, q));
        },
        [a, s, e, r, e1, e2] = [
            [35, 80, 12, 61],
            [1, 0, -1, 1],
            [0, 1, 0, -1],
            [0, 1, 1, -1],
            [1, 0, 0, -1],
            [0, -1, 1, 0]
        ],
        t = piu(per(a, s), e),
        u = piu(per(a, r), e1),
        v = piu(piu(per(t, r), e2), [48, 0, 48, 48]);
    assert.deepEqual(
        [t, u, v],
        [
            [64, 33, 13, 15],
            [8, 83, 79, 56],
            [53, 61, 64, 30]
        ]
    );
    assert.deepEqual(
        piu(
            v,
            per(u, s).map(x => -x)
        ),
        [49, 1, 49, 49]
    );
    assert.deepEqual(Q.perPolinomi([1, 2, 3, 4], [1, 1, 0, 0], 17), [14, 3, 5, 7]);
    assert.deepEqual(Q.perPolinomi([2, 0, 1, 5], [0, 0, 1, 0], 17), [16, 12, 2, 0]);
    assert.equal((3 * 256 * 8) / 2 + 512, 3584);
    assert.equal(768 * 768 * 1.5, 884736);
    assert.ok(numeri(57).every(k => k < 2 || 3329 % k) && 3329 === 13 * 256 + 1);
});

test('tempi di migrazione: quote esposte, due archivi, la coda esponenziale', () => {
    const E = (m, s, q) => Math.min(1, Math.max(0, (m + s - q) / m)) ** 2;
    vicini([E(8, 10, 13), E(4, 10, 13), E(6, 8, 11), E(8, 30, 13)], [0.39, 0.06, 0.25, 1], 0.005);
    vicino(E(5.56, 7, 12), 0.01, 0.0005);
    vicino(Math.exp(-0.75), 0.47, 0.005);
    const quota = (migra, segreto, mediana) => Q.esposti({ oggi: 2027, migra, segreto, mediana, larghezza: 3 }).quota;
    vicini(
        [quota(8, 30, 2050), quota(6, 15, 2040), quota(8, 10, 2040), quota(4, 3, 2035), quota(2, 0, 2035)],
        [0.96, 0.78, 0.47, 0.23, 0.08],
        0.006
    );
});

test('livelli di sicurezza: profondità, macchine, pareggi', () => {
    circa((2 ** 64 * 1e-6) / ANNO, 585000, 0.01);
    const D = Math.log2((10 * ANNO) / 1e-6);
    vicini([D, 157 - D, 157 - 2 * D], [48.16, 108.84, 60.67], 0.006);
    circa(2 ** 60.67, 1.8e18, 0.05);
    vicino(157 - 2 * Math.log2((10 * ANNO) / 1e-9), 40.74, 0.005);
    vicini(
        [40, 64, 96].map(d => Q.porteQuantistiche(221, d)),
        [181, 157, 125],
        1e-9
    );
    assert.deepEqual([157 - 143, 157 + 20 - 143], [14, 34]);
    // a pari lavoro: p macchine in un tempo diviso per la radice di p
    for (const p of [4, 100]) vicino((p * (1 / Math.sqrt(p))) / 1, Math.sqrt(p), 1e-12);
});

test('firme di impronte: cifre di controllo, falsi possibili, alberi', () => {
    const tutti = numeri(512).map(x => [x >> 6, (x >> 3) & 7, x & 7]),
        C = m => Q.conControllo(m, 8);
    assert.deepEqual(
        [C([6, 1, 4]).controllo, C([7, 1, 4]).controllo, C([2, 1, 4]).controllo],
        [
            [1, 2],
            [1, 1],
            [1, 6]
        ]
    );
    assert.equal(tutti.filter(m => !Q.daRisalire([6, 1, 4], m).length).length, 56);
    assert.equal(tutti.filter(m => !Q.daRisalire(C([6, 1, 4]).tutte, C(m).tutte).length).length, 1);
    // dopo due firme con le stesse catene il falsario tiene il punto più arretrato di ciascuna
    const minimi = C([6, 1, 4]).tutte.map((x, k) => Math.min(x, C([2, 5, 4]).tutte[k]));
    assert.deepEqual(minimi, [2, 1, 4, 1, 2]);
    assert.equal(Q.daRisalire(minimi, C([2, 1, 4]).tutte).length, 0);
    assert.deepEqual(Q.conControllo([3, 15, 0, 9], 16).controllo, [2, 1]);
    assert.equal(somma([3, 15, 0, 9, 2, 1].map(c => 15 - c)), 60);
    assert.equal(2144 + 20 * 32, 2784);
    circa(1005 * 2 ** 20, 1e9, 0.06);
    vicino(1 - Math.exp(-1e6 / 2 ** 21), 0.38, 0.005);
});

test('scambio ibrido: byte, viaggi, rischi', () => {
    const S = (scambio, firma) => Q.stretta({ scambio, firma });
    assert.deepEqual(
        [
            S('X25519', 'ECDSA P-256'),
            S('X25519MLKEM768', 'ECDSA P-256'),
            S('X25519MLKEM768', 'ML-DSA-44'),
            S('X25519MLKEM768', 'SLH-DSA-128s')
        ].map(x => [x.server, x.giri]),
        [
            [1480, 1],
            [2568, 1],
            [16844, 2],
            [41464, 2]
        ]
    );
    assert.equal(S('X25519MLKEM768', 'ECDSA P-256').cliente, 1466);
    vicino((2272 * 8) / 1e7, 0.0018, 5e-5);
    vicino((2336 * 8) / 5000, 3.7, 0.05);
    assert.equal(Math.floor((14600 - 1000 - 1120 - 2 * 1312) / 2420), 4);
    assert.equal(1000 + 1120 + 1312 + 2420 + 700, 6552);
});
