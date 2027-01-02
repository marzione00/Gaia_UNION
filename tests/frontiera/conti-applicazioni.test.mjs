// Le lezioni sulle applicazioni quantistiche (3.22.0): ogni laboratorio si apre con dati sensati, e i numeri detti nel testo
// tornano, ricalcolati qui con strade diverse da quelle dei programmi delle lezioni.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as Q from '../../src/frontiera/quantistica.js';
import { KERNEL, vettoriDiSupporto } from '../../src/frontiera/apprendimento.js';
import { applica as passa, base, bloch, finale, probabilita } from '../../src/frontiera/circuiti.js';
import { DATI } from '../../src/frontiera/laboratori/codifiche/angoli.js';
import { completa, DI_APPLICAZIONI, REGOLE } from './aiuti-applicazioni.mjs';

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
    gradi = Math.PI / 180,
    // due spin scritti per esteso: autovalori della matrice −ZZ − h(X₁ + X₀) nei quattro stati di Bell
    coppia = h => [-Math.sqrt(1 + 4 * h * h), -1, 1, Math.sqrt(1 + 4 * h * h)];

/** Le configurazioni di un laboratorio, una per scelta, complete dei valori predefiniti. */
const varianti = (id, c) =>
    (c.scelte || [{}]).map(({ nome, ...proprie }) => {
        const { scelte, ...comune } = c;
        assert.ok(!scelte || (scelte.length > 1 && nome));
        return completa(id, { ...comune, ...proprie });
    });

test('i laboratori sulle applicazioni si aprono con ogni loro configurazione, nelle due lingue', () => {
    const visti = new Set();
    let blocchi = 0;
    for (const c of cartelle)
        for (const f of fs.readdirSync(c).filter(f => f.endsWith('.md')))
            for (const [, id, riga] of testo(f, c).matchAll(LABORATORIO)) {
                if (!DI_APPLICAZIONI.includes(id)) continue;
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

test('simulazione 1: livelli, salti, memoria', () => {
    vicini(coppia(0.7), [-1.72, -1, 1, 1.72], 0.0005);
    vicini(
        Q.livelliDi(Q.ising(2, 1, 0.7), 2).map(l => l.energia),
        coppia(0.7),
        1e-9
    );
    const phi = Math.atan(1.4) / 2;
    vicini(
        [
            (2 * phi) / gradi,
            Math.cos(phi) / Math.SQRT2,
            Math.sin(phi) / Math.SQRT2,
            Math.cos(2 * phi),
            Math.sin(2 * phi)
        ],
        [54.5, 0.629, 0.324, 0.581, 0.814],
        0.05
    );
    const livelli = (n, h) => Q.livelliBassi(n, 1, h, 2),
        salto = (n, h) => livelli(n, h)[1] - livelli(n, h)[0];
    vicini(
        [salto(4, 0.5), salto(8, 0.5), livelli(4, 0.5)[0], livelli(4, 2)[0]],
        [0.095, 0.006, -3.427, -8.377],
        0.0006
    );
    vicini(
        [0.1, 10].map(h => -1 - coppia(h)[0]),
        [0.0198, 19.02],
        0.005
    );
    vicini(
        [30, 40, 50].map(n => 16 * 2 ** n * 1000 ** -[3, 4, 5][(n - 30) / 10]),
        [17.2, 17.6, 18],
        0.05
    );
    // tre spin senza campo: energie delle otto configurazioni, contate
    const conta = {};
    for (const x of numeri(8)) {
        const e = [0, 1].reduce((s, q) => s + (((x >> q) ^ (x >> (q + 1))) & 1 ? 1 : -1), 0);
        conta[e] = (conta[e] || 0) + 1;
    }
    assert.deepEqual(conta, { '-2': 2, 0: 4, 2: 2 });
});

test('simulazione 2: passi, garanzie, tempi', () => {
    const simile = (passi, ordine) => {
        let s = base(4, 0);
        const C = Q.passoTrotter(4, { J: 1, h: 0.7 }, 4 / passi, ordine);
        for (const _ of numeri(passi)) s = C.porte.reduce(passa, s);
        return Q.somiglianza(s, Q.evolutore(Q.ising(4, 1, 0.7), 4, base(4, 0))(4));
    };
    vicini([simile(16, 1), simile(32, 1), simile(8, 1), simile(8, 2)], [0.949, 0.99, 0.69, 0.93], 0.006);
    // garanzie scritte a mano: ‖[A,B]‖ ≤ 4Jh(n − 1)
    const comm = 4 * 0.7 * 3,
        secondo = 64 * ((16 * 0.49 * 3) / 12 + (0.7 * (16 * 2 + 8)) / 24);
    vicini([comm, (16 / 2) * comm, secondo], [8.4, 67.2, 200.1], 0.06);
    assert.deepEqual(
        [Math.ceil(67.2 / 0.1), Math.ceil(Math.sqrt(secondo / 0.1)), 672 * 6, 45 * 6],
        [672, 45, 4032, 270]
    );
    vicino(secondo / 256, 0.78, 0.005);
    vicini([100 * Math.sqrt(8), 10 ** 1.5, 10 ** 2.5, 2000 ** (1 / 3)], [283, 32, 316, 12.6], 0.5);
    vicini([0.026 + 2 / 169, 0.08 + 2 / 1600], [0.038, 0.081], 0.0005);
});

test('simulazione 3: conti di CNOT, circuito di YX, scala condivisa', () => {
    const cnot = p => 2 * ([...p].filter(l => l !== 'I').length - 1);
    assert.equal(somma(['ZIIZ', 'IYYI', 'XXXX'].map(cnot)), 10);
    assert.deepEqual([19 * 2 * 50, 4 * 50, (4 * 3 + 4 * 3) * 2], [1900, 200, 48]);
    vicini([200 * 0.07, 0.999 ** 1900], [14, 0.15], 0.005);
    // il circuito dell'esercizio, porta per porta, contro quello del motore
    const theta = 0.9,
        g = (p, q, a) => ({ p, su: [q], con: [], ...(a === undefined ? {} : { a }) }),
        cx = { p: 'X', su: [0], con: [1] },
        mano = [g('Sdg', 1), g('H', 1), g('H', 0), cx, g('RZ', 0, theta), cx, g('H', 1), g('S', 1), g('H', 0)];
    for (const inizio of numeri(4))
        vicino(
            Q.somiglianza(
                mano.reduce(passa, base(2, inizio)),
                Q.circuitoParola('YX', theta).porte.reduce(passa, base(2, inizio))
            ),
            1,
            1e-12
        );
    // ZZI e ZZZ con quattro CNOT
    const c = (a, b) => ({ p: 'X', su: [b], con: [a] }),
        insieme = [c(2, 1), g('RZ', 1, 0.4), c(1, 0), g('RZ', 0, 1.1), c(1, 0), c(2, 1)],
        uniforme = numeri(3).map(q => g('H', q)),
        separate = [...Q.circuitoParola('ZZI', 0.4).porte, ...Q.circuitoParola('ZZZ', 1.1).porte];
    assert.equal(separate.filter(p => p.con.length).length, 6);
    vicino(
        Q.somiglianza(
            [...uniforme, ...insieme].reduce(passa, base(3, 0)),
            [...uniforme, ...separate].reduce(passa, base(3, 0))
        ),
        1,
        1e-12
    );
});

test('simulazione 4: costi, distanze, reti di tensori', () => {
    const passi = (n, t, e) => Math.ceil(Math.sqrt((t ** 3 * ((16 * (n - 1)) / 12 + (16 * (n - 2) + 8) / 24)) / e)),
        cnot = n => 2 * (n - 1) * passi(n, 10, 0.01);
    assert.equal(cnot(50), 306348);
    vicino(1.25 ** 1.5, 1.4, 0.005);
    vicino((2 * Math.SQRT2 * (50 * 10) ** 1.5) / Math.sqrt(0.01) / cnot(50), 1.03, 0.01);
    vicini([862690 / 8 ** 6, 862690 / 10 ** 6, 8 * 2 ** (1 / 6)], [3.29, 0.86, 8.98], 0.005);
    circa(Math.LN2 / 306000, 2.3e-6);
    assert.ok(0.999 ** 306000 < 1e-100);
    vicini([Math.log2(5e15 / 16), 5e15 / 16 / 1e14], [48.2, 3.1], 0.06);
    assert.deepEqual([2 * 60 * 64 ** 2, 2 ** 20], [491520, 1048576]);
    circa(2 * 60 * 2 ** 32, 5.2e11);
    circa(2 ** 60, 1.15e18, 0.005);
    // il cono di una misura locale: nove strati di porte su cinquanta spin, guardati all'indietro
    const visti = new Set([25]);
    let contati = 0;
    for (const _ of numeri(3))
        for (const turno of [1, 0])
            for (let q = turno; q < 49; q += 2)
                if (visti.has(q) || visti.has(q + 1)) {
                    visti.add(q);
                    visti.add(q + 1);
                    contati += 2;
                }
    assert.ok(Math.max(...visti) <= 31 && Math.min(...visti) >= 19 && contati <= 72);
    assert.equal(49 * 2 * 3, 294);
});

test('metodi variazionali 1: idrogeno, letture, limiti', () => {
    const m = Q.idrogeno(0.75);
    vicini([m.m, m.z, m.x], [-0.3387, -0.7775, 0.1818], 5e-5);
    const t = Math.atan2(-0.1818, 0.7775),
        [c, s] = [Math.cos(t), Math.sin(t)];
    vicini([t / gradi, Math.hypot(0.7775, 0.1818), 1 - c * c, 1 - s * s], [-13.2, 0.7985, 0.0518, 0.9482], 0.05);
    const varianza = 2 * (0.7775 ** 2 * (1 - c * c) + 0.1818 ** 2 * (1 - s * s));
    vicino(varianza, 0.125, 0.0005);
    circa(varianza / 0.0016 ** 2, 49000, 0.005);
    circa(varianza / 0.0005 ** 2, 500000, 0.01);
    vicini(
        [0.75, 3].map(d => 1000 * (Q.idrogeno(d).media - Q.idrogeno(d).esatta)),
        [21, 278],
        0.5
    );
    vicino(Q.angoloMigliore(Q.idrogeno(3)) / gradi, -86, 0.5);
    // un angolo sbagliato di uno, due, cinque gradi
    const salto = 2 * Math.hypot(m.z, m.x),
        costa = g => 1000 * (Q.energiaMolecola(m, Q.angoloMigliore(m) + g * gradi) - m.esatta);
    vicini([costa(1), costa(2), costa(5), salto], [0.12, 0.49, 3, 1.597], 0.05);
    vicini([(1.1373 - 0.9332) * 27.21, (1.1371 - 1.12) / 1.597], [5.6, 0.0107], 0.05);
    // il minimo della curva vera
    const migliore = numeri(400).reduce(
        (a, k) => (Q.idrogeno(0.5 + k / 1000).esatta < Q.idrogeno(a).esatta ? 0.5 + k / 1000 : a),
        0.5
    );
    vicino(migliore, 0.735, 0.0011);
});

test('metodi variazionali 2: pendenze, onde, altopiani', () => {
    const E = (a, b) => -(Math.cos(b) ** 2) - Math.sin(a) * Math.sin(b) ** 2 - 1.4 * Math.cos(a) * Math.sin(b),
        [a, b, q] = [2.4, 0.4, Math.PI / 2];
    vicini([E(a + q, b), E(a - q, b), (E(a + q, b) - E(a - q, b)) / 2], [-0.3683, -1.3284, 0.4801], 5e-5);
    vicini(
        [-Math.hypot(1, 1.4), (3 + 2 * Math.cos(2 * q - Math.PI / 3) - 3 - 2 * Math.cos(-Math.PI / 3)) / 2],
        [-1.7205, -1],
        5e-5
    );
    // tre misure fissano un'onda
    const [A, B] = [(1 - 3) / 2, (1 + 3) / 2],
        C = -2 - A;
    vicini([A, B, C, A - Math.hypot(B, C)], [-1, 2, -1, -3.24], 0.005);
    const globale = n => 8 * (8 / 3) ** (n - 1),
        locale = n => 8 * n * n;
    vicini([2, 3, 4, 5].map(globale), [21, 57, 152, 405], 0.5);
    circa(globale(10), 55000);
    circa(globale(20), 1e9);
    assert.deepEqual([2, 3, 4, 5, 10, 20].map(locale), [32, 72, 128, 200, 800, 3200]);
    assert.equal(8 * 2 * 4 * 2 * 2 * 1000, 256000);
    // la discesa del laboratorio, con misure ideali e con dieci esecuzioni
    const H = Q.ising(2, 1, 0.7);
    for (const colpi of [0, 10]) {
        const fine = Q.discesaDue(H, [2.4, 0.4], { passo: 0.2, quanti: 40, colpi, seme: 7 }).at(-1);
        assert.ok(E(...fine) < -0.99 * Math.hypot(1, 1.4), `${colpi} esecuzioni`);
    }
    assert.ok(E(...Q.discesaDue(H, [2.4, 0.4], { passo: 1.5, quanti: 40 }).at(-1)) > -1.6, 'passo troppo lungo');
});

test('metodi variazionali 3: tagli, letture, guasti', () => {
    const anello = n => numeri(n).map(k => [k, (k + 1) % n]),
        casa = [
            [0, 1],
            [1, 2],
            [2, 3],
            [3, 0],
            [2, 4],
            [3, 4]
        ],
        taglio = (archi, x) => archi.filter(([a, b]) => ((x >> a) ^ (x >> b)) & 1).length;
    assert.equal(taglio(casa, 0b00101), 5);
    assert.equal(Math.max(...numeri(32).map(x => taglio(casa, x))), 5);
    const letture = (n, archi, strati) => {
        const T = Q.tagli(n, archi),
            r = Q.miglioraQaoa(n, archi, strati),
            s = Q.statoQaoa(n, T, r.gamma, r.beta),
            alto = Math.max(...T);
        return [r.media, somma([...T].map((v, x) => (v === alto ? s.re[x] ** 2 + s.im[x] ** 2 : 0)))];
    };
    vicini(
        [1, 2, 3].map(p => letture(6, anello(6), p)[0]),
        [4.5, 5, 6],
        0.002
    );
    vicino(letture(6, anello(6), 1)[1], 0.285, 0.0005);
    const cubo = numeri(8).flatMap(a => [1, 2, 4].filter(b => !(a & b)).map(b => [a, a | b])),
        [uno, tre] = [1, 3].map(p => letture(8, cubo, p));
    vicini([uno[0], uno[1], tre[1]], [8.31, 0.186, 0.872], 0.002);
    assert.deepEqual(
        [Math.ceil(Math.log(0.01) / Math.log(0.715)), Math.ceil(Math.log(0.01) / Math.log(62 / 64))],
        [14, 146]
    );
    const g = Math.atan(1 / Math.SQRT2);
    vicini([g / gradi, 0.5 + 0.5 * Math.sin(g) * Math.cos(g) ** 2], [35.3, 0.692], 0.05);
    const resa = (porte, p) => 0.995 ** porte * p + ((1 - 0.995 ** porte) * 2) / 256;
    vicini(
        [0.995 ** 24, 0.995 ** 72, resa(24, 0.186), resa(72, 0.872), 0.95 ** 72],
        [0.887, 0.697, 0.166, 0.61, 0.025],
        0.001
    );
});

test('metodi variazionali 4: curve, letture corrette, costi', () => {
    const y = [1, 2, 3].map(k => 0.8 * 0.995 ** (60 * k));
    vicini(y, [0.592, 0.438, 0.325], 0.0006);
    const stime = {
        retta: (4 * y[0] + y[1] - 2 * y[2]) / 3,
        parabola: 3 * y[0] - 3 * y[1] + y[2],
        esponenziale: Math.exp((4 * Math.log(y[0]) + Math.log(y[1]) - 2 * Math.log(y[2])) / 3)
    };
    vicini(Object.values(stime), [0.719, 0.786, 0.8], 0.0005);
    const incertezza = (pesi, N) => Math.sqrt(somma(pesi.map((w, i) => (w * w * (1 - y[i] ** 2)) / N))),
        sbaglia = (nome, pesi, N) => Math.hypot(stime[nome] - 0.8, incertezza(pesi, N)),
        [R, P] = [
            [4 / 3, 1 / 3, -2 / 3],
            [3, -3, 1]
        ];
    vicini([incertezza(R, 1000), incertezza(P, 1000)], [0.041, 0.118], 0.0006);
    vicini([sbaglia('retta', R, 1000), sbaglia('parabola', P, 1000)], [0.09, 0.12], 0.002);
    assert.ok(
        sbaglia('retta', R, 1900) < sbaglia('parabola', P, 1900) &&
            sbaglia('retta', R, 2100) > sbaglia('parabola', P, 2100)
    );
    vicini([(0.62 - 0.02) / 0.96, (0.3 - 0.03) / 0.93, 1 / 0.88], [0.625, 0.29, 1.14], 0.004);
    const fattore = (p, m) => (1 / (1 - 2 * p)) ** (2 * m);
    vicini([fattore(0.005, 60), fattore(0.001, 1000), fattore(0.002, 200)], [3.3, 55, 5], 0.2);
    circa(fattore(0.001, 5000), 5e8);
    circa(fattore(0.002, 2000), 9.2e6);
    vicino(fattore(0.002, 2000) / 60 / 24 / 365, 17.4, 0.1);
    // la lettura con due errori diversi, contata sulle quattro possibilità
    const [a, b, z] = [0.01, 0.03, 0.4],
        p0 = (1 + z) / 2;
    vicino((1 - a) * p0 + b * (1 - p0) - a * p0 - (1 - b) * (1 - p0), (1 - a - b) * z + (b - a), 1e-12);
});

test('apprendimento quantistico 1: scale, ampiezze, un solo parametro', () => {
    const giuste = (dati, w, f) =>
            DATI[dati].x.filter((x, i) => +(Math.cos(w * x - f * gradi) > 0) === DATI[dati].y[i]).length,
        riesce = (dati, w) => numeri(73).some(k => giuste(dati, w, 5 * k - 180) === 10);
    assert.equal(giuste('alterni', 2.4, 0), 10);
    assert.deepEqual(
        [0.5, 1, 2, 2.1, 2.8, 2.9].map(w => riesce('alterni', w)),
        [false, false, false, true, true, false]
    );
    // tre giri scrivono quattro numeri: si ricostruiscono dalle probabilità condizionate
    const giri = ([a, b, c, d]) =>
        [Math.hypot(c, d) / Math.hypot(a, b), b / a, d / c].map(t => (2 * Math.atan(t)) / gradi);
    vicini(giri([1, 2, 4, 2]), [126.9, 126.9, 53.1], 0.05);
    vicini(giri([3, 1, 1, 5]), [116.4, 36.9, 157.4], 0.05);
    const cos2 = (u, v) => somma(u.map((x, i) => x * v[i])) ** 2 / somma(u.map(x => x * x)) / somma(v.map(x => x * x));
    vicini(
        [cos2([1, 2, 1], [10, 20, 1]), cos2([1, 2, 10], [10, 20, 10]), Math.cos(0.5) ** 2],
        [0.865, 0.357, 0.77],
        0.0006
    );
    vicini([0.999 ** 1000, 20 + 2 * Math.PI, 20 + 4 * Math.PI, 1 + 4 * Math.PI], [0.37, 26.28, 32.57, 13.57], 0.006);
    // un parametro solo riproduce ogni etichetta di cinque punti
    for (const c of numeri(32).map(k => numeri(5).map(j => (k >> j) & 1))) {
        const w = 1 + somma(c.map((v, i) => (1 - v) * 10 ** (i + 1)));
        c.forEach((v, j) => assert.equal(+(Math.sin(Math.PI * ((w / 10 ** (j + 1)) % 2)) > 0), v));
    }
});

test('apprendimento quantistico 2: tabelle, coppie, confronto con la campana', async () => {
    const { RACCOLTE } = await import('../../src/frontiera/laboratori/zone.js'),
        k = (x, y) => Math.cos((x - y) / 2) ** 2,
        [a, b, c] = [k(0, Math.PI / 3), k(0, Math.PI), k(Math.PI / 3, Math.PI)];
    vicini([a, b, c, 1 - a * a, 1 - c * c - a * a], [0.75, 0, 0.25, 0.4375, 0.375], 1e-12);
    vicini(
        [0.5, 1, 2].flatMap(u => [Math.cos(u / 2) ** 2, Math.exp((-u * u) / 4)]),
        [0.9388, 0.9394, 0.7702, 0.7788, 0.2919, 0.3679],
        5e-5
    );
    assert.deepEqual([(40 * 39) / 2, (200 * 199) / 2, Math.round((9 * 0.5) / 0.02 ** 2)], [780, 19900, 11250]);
    vicino((((40000 * 39999) / 2) * 1000) / 1e4 / 86400 / 365, 2.54, 0.01);
    // gli stessi punti del laboratorio: venti per classe, a intervalli regolari
    const D = RACCOLTE.anelli(),
        classe = z => {
            const suoi = D.X.filter((_, i) => D.y[i] === z);
            return numeri(20).map(i => suoi[Math.floor((i * suoi.length) / 20)]);
        },
        X = [...classe(0), ...classe(1)],
        y = X.map((_, i) => (i < 20 ? -1 : 1)),
        nuovi = D.nuovi.X.map((x, i) => [x, D.nuovi.y[i]]).filter((_, i) => i % 4 === 0),
        sbaglia = kernel => {
            const M = vettoriDiSupporto(X, y, { C: 10, kernel, tolleranza: 1e-3, giri: 20000 });
            return nuovi.filter(([x, z]) => +(M.f(x) > 0) !== z).length / nuovi.length;
        };
    vicini([sbaglia(Q.nucleoAngoli()), sbaglia(KERNEL.gauss({ gamma: 1 }))], [0.016, 0.016], 0.0005);
    assert.ok(sbaglia(Q.nucleoAngoli({ scala: 4 })) > 0.4);
});

test('apprendimento quantistico 3: frequenze, errori minimi, scale', () => {
    // una ricarica: la formula dell'esempio contro la freccia del qubit
    const [a, b, x] = [0.7, -1.1, 2.3],
        g = (p, v) => ({ p, su: [0], con: [], a: v }),
        z = bloch(finale({ n: 1, porte: [g('RY', a), g('RX', x), g('RY', b)] }), 0)[2];
    vicino(z, Math.cos(a) * Math.cos(b) * Math.cos(x) - Math.sin(a) * Math.sin(b), 1e-12);
    vicini([0.4 / Math.SQRT2, 0.5 / Math.SQRT2], [0.283, 0.354], 0.0005);
    const onda = 8 / Math.PI ** 2;
    vicini([onda, Math.sqrt(1 - onda), onda / 9, Math.sqrt(1 - onda - onda / 9)], [0.811, 0.435, 0.09, 0.315], 0.0005);
    // gli angoli dell'esercizio esistono
    const [d, s] = [Math.acos(0.2), Math.acos(0.8)],
        [u, v] = [(s + d) / 2, (s - d) / 2];
    vicini([Math.cos(u) * Math.cos(v), Math.sin(u) * Math.sin(v)], [0.5, -0.3], 1e-12);
    // scale 1, 3, 9: ogni frequenza fino a tredici, in un solo modo
    const somme = [1, 3, 9].reduce((t, w) => t.flatMap(q => [q - w, q, q + w]), [0]);
    assert.deepEqual(
        [...new Set(somme)].sort((p, q) => p - q),
        numeri(27).map(k => k - 13)
    );
    assert.equal((3 ** 4 - 1) / 2, 40);
    for (const j of numeri(8)) vicino(Math.cos((5 * 2 * Math.PI * j) / 8), Math.cos((3 * 2 * Math.PI * j) / 8), 1e-12);
});

test('apprendimento quantistico 4: concentrazione, scala ridotta, due copie', () => {
    vicini([1 / 256, Math.sqrt((3 / 8) ** 8 - (1 / 4) ** 8)], [0.0039, 0.0194], 5e-5);
    const servono = n => (1 - 2 ** -n) / (2 ** -n * 0.01);
    circa(servono(10), 1e5, 0.03);
    circa(servono(20), 1.05e8, 0.005);
    vicini([servono(20) / 1e4 / 3600, (4950 * servono(20)) / 1e4 / 86400 / 365], [2.9, 1.65], 0.03);
    vicini([Math.cos(0.5) ** 40, Math.cos(0.5 / Math.sqrt(20)) ** 40, Math.exp(-0.25)], [0.0054, 0.778, 0.779], 0.0005);
    assert.deepEqual(
        [13, 14, 23, 24].map(n => 100 * 2 ** n <= (n < 20 ? 1e6 : 1e9)),
        [true, false, true, false]
    );
    // gli stati di Bell hanno valori sicuri di XX, YY, ZZ
    const r = Math.SQRT1_2,
        bell = [
            [r, 0, 0, r],
            [r, 0, 0, -r],
            [0, r, r, 0],
            [0, r, -r, 0]
        ].map(v => ({ n: 2, re: Float64Array.from(v), im: new Float64Array(4) }));
    assert.deepEqual(
        bell.map(s => ['XX', 'YY', 'ZZ'].map(p => Math.round(Q.mediaDi(p, s)))),
        [
            [1, -1, 1],
            [-1, 1, 1],
            [1, 1, -1],
            [-1, -1, -1]
        ]
    );
    // il singoletto non esce mai da due copie uguali di uno stato puro
    const [c, s] = [Math.cos(0.4), Math.sin(0.4)],
        due = { n: 2, re: Float64Array.from([c * c, c * s, s * c, s * s]), im: new Float64Array(4) };
    vicino(Q.somiglianza(bell[3], due), 0, 1e-15);
    vicino(somma(probabilita(due)), 1, 1e-12);
});
