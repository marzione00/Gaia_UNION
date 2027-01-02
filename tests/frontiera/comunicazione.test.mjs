// I motori di comunicazione e sicurezza (3.24.0): coppie intrecciate, chiavi, reticoli, migrazione. Ogni risultato si confronta
// con una strada diversa: circuiti con tutti i qubit, somme per esteso, ricerche a forza, misure pubblicate dagli standard.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as Q from '../../src/frontiera/quantistica.js';
import { applica, base, bloch, circuito, finale, probabilita } from '../../src/frontiera/circuiti.js';
import { generatore } from '../../src/frontiera/probabilita.js';

const vicino = (a, b, e = 1e-9, nota = '') => assert.ok(Math.abs(a - b) <= e, `${nota}: ${a}, atteso ${b}`),
    vicini = (a, b, e = 1e-9, nota = '') => {
        assert.equal(a.length, b.length, nota);
        [...a].forEach((x, i) => vicino(x, b[i], e, `${nota} ${i}`));
    },
    numeri = n => Array.from({ length: n }, (_, k) => k),
    somma = v => [...v].reduce((s, x) => s + x, 0),
    h = p => (p <= 0 || p >= 1 ? 0 : -p * Math.log2(p) - (1 - p) * Math.log2(1 - p)),
    porta = (p, su, con = []) => ({ p, su: [su], con }),
    modulo = (a, q) => ((a % q) + q) % q;

test('codifica superdensa: quattro messaggi, quattro letture, e un qubit in viaggio che tace', () => {
    for (const m of ['00', '01', '10', '11']) {
        const stati = Q.superdensa(m);
        vicino(probabilita(stati.at(-1))[parseInt(m, 2)], 1);
        // prima delle due porte di Bruno il qubit di Ada, da solo, è sempre al centro della sfera
        vicini(bloch(stati.at(-3), 1), [0, 0, 0]);
    }
    // i bit con una coppia imperfetta, dall'informazione mutua fra messaggio e lettura
    for (const pesi of [Q.coppiaCon(0.9), Q.coppiaCon(0.7, 'fase'), [0.5, 0.2, 0.2, 0.1]]) {
        const riga = m => numeri(4).map(r => pesi[[0, 2, 1, 3].indexOf(m ^ r)]),
            T = numeri(4).map(m => riga(m).map(p => p / 4)),
            entro = T.flat().reduce((s, p) => (p ? s + p * Math.log2(p / (1 / 16)) : s), 0);
        vicino(Q.bitSuperdensi(pesi), entro, 1e-12);
    }
});

test('teletrasporto: ogni lettura vale un quarto, e lo stato arriva intero', () => {
    const caso = generatore(5);
    for (let k = 0; k < 20; k++) {
        const [t, f] = [Math.PI * caso(), 2 * Math.PI * caso()],
            v = [Math.sin(t) * Math.cos(f), Math.sin(t) * Math.sin(f), Math.cos(t)];
        for (const e of [
            [0, 0],
            [0, 1],
            [1, 0],
            [1, 1]
        ]) {
            const P = Q.teletrasporto(t, f, e),
                [m2, m1] = e;
            assert.equal(P.length, 7);
            vicino(P[4].p, 0.25);
            vicini(bloch(P[6].s, 0), v, 1e-9);
            // prima delle correzioni lo stato è X^m1 Z^m2 ψ: X rovescia y e z, Z rovescia x e y
            const [sx, sz] = [m2 ? -1 : 1, m1 ? -1 : 1];
            vicini(bloch(P[4].s, 0), [v[0] * sx, v[1] * sx * sz, v[2] * sz], 1e-9);
            for (const k2 of [1, 2, 3]) vicini(bloch(P[k2].s, 0), [0, 0, 0]);
        }
    }
});

test('coppie imperfette: la media sulla sfera è (2F + 1)/3, comunque sia fatto il difetto', () => {
    for (const d of ['bianco', 'fase', 'scambio'])
        for (const F of [0.25, 0.5, 0.8, 1]) {
            let [s, n] = [0, 0];
            // una griglia di punti con lo stesso peso: z a passi uguali, longitudine a passi uguali
            for (const i of numeri(60))
                for (const j of numeri(24)) {
                    const z = (2 * (i + 0.5)) / 60 - 1,
                        f = (2 * Math.PI * j) / 24,
                        r = Math.sqrt(1 - z * z);
                    s += Q.fedeltaDi(Q.coppiaCon(F, d), [r * Math.cos(f), r * Math.sin(f), z]);
                    n++;
                }
            vicino(s / n, Q.fedeltaTrasporto(F), 2e-4, `${d} ${F}`);
        }
});

test('distillazione: sedici casi provati su un circuito con quattro qubit', () => {
    // prima coppia sui qubit 3 (Ada) e 2 (Bruno), seconda su 1 e 0; l'errore sta sul qubit di Bruno
    const coppia = (s, a, b, [segno, cambio]) => {
            for (const g of [porta('H', a), porta('X', b, [a])]) s = applica(s, g);
            if (cambio) s = applica(s, porta('X', b));
            return segno ? applica(s, porta('Z', b)) : s;
        },
        casi = [
            [0, 0],
            [1, 0],
            [0, 1],
            [1, 1]
        ];
    for (const F of [0.6, 0.75, 0.9]) {
        const pesi = Q.coppiaCon(F);
        let [p, giuste] = [0, 0];
        for (const [i, a] of casi.entries())
            for (const [j, b] of casi.entries()) {
                let s = coppia(coppia(base(4), 3, 2, a), 1, 0, b);
                s = applica(applica(s, porta('X', 1, [3])), porta('X', 0, [2]));
                // si tengono le letture uguali sulla seconda coppia, e si chiede alla prima se è ancora Φ⁺
                for (const g of [porta('X', 2, [3]), porta('H', 3)]) s = applica(s, g);
                probabilita(s).forEach((v, x) => {
                    if (((x >> 1) & 1) !== (x & 1)) return;
                    p += pesi[i] * pesi[j] * v;
                    if (x >> 2 === 0) giuste += pesi[i] * pesi[j] * v;
                });
            }
        vicino(Q.distilla(F).p, p, 1e-12);
        vicino(Q.distilla(F).F, giuste / p, 1e-12);
    }
    for (const F of [0.25, 0.5, 1]) vicino(Q.distilla(F).F, F, 1e-12);
    const scala = Q.scalaDistilla(0.75, 0.96);
    assert.equal(scala.length, 8);
    assert.ok(scala.every((x, k) => !k || (x.F > scala[k - 1].F && x.coppie > 2 * scala[k - 1].coppie)));
});

test('catene: fedeltà per convoluzione dei difetti, attese sommate giro per giro', () => {
    for (const F of [0.9, 0.98])
        for (const n of [1, 2, 3, 5]) {
            // unire due coppie somma i difetti modulo 2, cifra per cifra
            let pesi = [1, 0, 0, 0];
            const g = (1 - F) / 3;
            for (let k = 0; k < n; k++)
                pesi = numeri(4).map(x => somma(numeri(4).map(y => pesi[y] * ((x ^ y) === 0 ? F : g))));
            vicino(Q.fedeltaCatena(F, n), pesi[0], 1e-12);
        }
    for (const [p, n] of [
        [0.1, 2],
        [0.3, 5],
        [0.02, 8]
    ]) {
        let attesi = 0;
        for (let k = 0; k < 6000; k++) attesi += 1 - (1 - (1 - p) ** k) ** n;
        vicino(Q.tentativi(p, n), attesi, 1e-6 * attesi);
    }
    vicino(Q.passaFibra(100), 0.01);
    const R = Q.ripetitori({ km: 400, n: 4, F: 0.95 });
    vicino(R.secondi, R.giri * (100 / 2e5), 1e-12);
    vicino(R.p, 0.01);
});

test('BB84: le quote di uno scambio seguono i conti, con Eva e senza', () => {
    const quote = o => {
        const f = Q.scambioBB84({ n: 60000, ...o }),
            t = f.filter(x => x.tenuto);
        return [
            t.length / f.length,
            t.filter(x => x.errore).length / t.length,
            t.filter(x => x.e === x.a).length / t.length
        ];
    };
    vicini(quote({}).slice(0, 2), [0.5, 0], 0.01);
    vicini(quote({ eva: 1 }), [0.5, 0.25, 0.75], 0.01);
    vicini(quote({ eva: 1, angolo: 22.5 }), [0.5, 0.25, Math.cos(Math.PI / 8) ** 2], 0.01);
    vicino(quote({ eva: 0.4 })[1], 0.1, 0.01);
    for (const t of [0, 7, 22.5, 31, 45]) {
        const E = Q.intercetta(t),
            a = (2 * t * Math.PI) / 180;
        vicino(E.errore, 0.25, 1e-12);
        vicini(E.errori, [Math.sin(a) ** 2 / 2, Math.cos(a) ** 2 / 2], 1e-12);
    }
    vicino(Q.intercetta(0).bit, 0.5);
    vicino(Q.scoperta(0.25, 3), 1 - 27 / 64);
});

test('riconciliazione: le parità contate di nuovo, gli errori che spariscono, la soglia', () => {
    for (const seme of [1, 2, 3, 4, 5]) {
        const K = Q.dueChiavi(256, 0.04, seme),
            R = Q.riconcilia(K, 16);
        // un blocco concorde costa una parità; uno discorde di sedici cifre quattro in più, uno di trentadue cinque
        assert.equal(
            R.dette,
            somma(R.passi.map(p => 1 + (p.diverso ? Math.log2(p.blocco.length) : 0))),
            `seme ${seme}`
        );
        const diverse = K.ada.filter((x, k) => x !== R.chiave[k]).length;
        assert.equal(R.passi.at(-1).errori, diverse);
        assert.ok(diverse <= K.ada.filter((x, k) => x !== K.bruno[k]).length);
        assert.equal(diverse % 2, 0);
    }
    vicino(h(Q.sogliaBB84()), 0.5, 1e-9);
    vicino(Q.resaBB84(0.05), 1 - 2 * h(0.05), 1e-12);
    assert.equal(Q.resaBB84(0.2), 0);
});

test('fibra: la quota rivelata è una somma di Poisson, e nessuna resa supera il limite', () => {
    const fatt = n => (n ? n * fatt(n - 1) : 1);
    for (const [km, mu] of [
        [20, 0.5],
        [100, 0.1]
    ]) {
        const eta = 10 ** (-0.02 * km) * 0.2,
            attesa = somma(numeri(25).map(n => (Math.exp(-mu) * mu ** n * (1 - (1 - eta) ** n)) / fatt(n)));
        vicino(Q.resaFibra({ km, mu }).Q, attesa + 1e-6, 1e-12);
    }
    for (const km of [5, 50, 120, 200]) {
        const [con, senza] = [Q.migliorMu({ km }), Q.migliorMu({ km, esca: false })];
        assert.ok(con.resa >= senza.resa && con.resa < Q.limitePlob(km));
    }
    assert.equal(Q.migliorMu({ km: 300 }).resa, 0);
    vicino(Q.limitePlob(500) / 1e-10, 1 / Math.LN2, 1e-4);
});

test('reticoli: la riduzione trova il vettore più corto, e il punto più vicino torna con la ricerca a forza', () => {
    const caso = generatore(3),
        a = () => Math.floor(caso() * 61) - 30;
    let quanti = 0;
    while (quanti < 40) {
        const [u, v] = [
            [a(), a()],
            [a(), a()]
        ];
        if (Q.maglia(u, v) < 3) continue;
        quanti++;
        const R = Q.riduci(u, v),
            fine = R.at(-1);
        for (const p of R) assert.equal(Q.maglia(p.u, p.v), Q.maglia(u, v));
        // a forza: tutti i punti interi entro la lunghezza trovata, da vedere se appartengono al reticolo
        const corto = Math.min(Q.lunghezzaDi(fine.u), Q.lunghezzaDi(fine.v)),
            d = u[0] * v[1] - u[1] * v[0],
            dentro = (x, y) => (x * v[1] - y * v[0]) % d === 0 && (u[0] * y - u[1] * x) % d === 0,
            m = Math.ceil(corto);
        for (let x = -m; x <= m; x++)
            for (let y = -m; y <= m; y++)
                if ((x || y) && dentro(x, y)) assert.ok(Math.hypot(x, y) >= corto - 1e-9, `${u} ${v}: ${x}, ${y}`);
        const t = [20 * caso() - 10, 20 * caso() - 10],
            N = Q.vicino(u, v, t),
            lontano = Math.hypot(N[0] - t[0], N[1] - t[1]);
        assert.ok(dentro(...N));
        for (let x = Math.floor(t[0] - lontano); x <= t[0] + lontano; x++)
            for (let y = Math.floor(t[1] - lontano); y <= t[1] + lontano; y++)
                if (dentro(x, y)) assert.ok(Math.hypot(x - t[0], y - t[1]) >= lontano - 1e-9);
    }
    assert.ok(Q.storta([3, 0], [0, 5]) === 1);
});

test('equazioni con errori: gli scarti del segreto sono gli errori, e il segreto regge sempre', () => {
    const E = Q.campioni({ q: 17, segreto: [5, 12], eta: 1, quanti: 30, seme: 9 });
    assert.deepEqual(
        Q.residui(E, [5, 12], 17),
        E.map(x => x.e)
    );
    assert.ok(E.every(x => Math.abs(x.e) <= 1));
    const G = Q.graduatoria(E.slice(0, 6), 17, 1);
    assert.equal(G.length, 289);
    assert.ok(G.find(g => g.s[0] === 5 && g.s[1] === 12).regge);
    assert.equal(Q.centrato(16, 17), -1);
});

test('cifrario di Regev: decifra, e la probabilità di sbagliare è quella contata', () => {
    for (const bit of [0, 1]) {
        const K = Q.chiaveRegev({ q: 97, n: 4, m: 12, eta: 2, seme: 4 }),
            caso = generatore(8);
        for (let k = 0; k < 200; k++) assert.equal(Q.decifraRegev(K, Q.cifraRegev(K, bit, caso)).bit, bit);
    }
    for (const [m, eta] of [
        [3, 1],
        [4, 2]
    ]) {
        // la legge della somma per esteso: ogni equazione manca, oppure porta 2·eta monete
        const lanci = 4 ** eta,
            conta = new Map([[0, 1]]),
            volta = new Map([[0, lanci]]);
        for (const x of numeri(lanci)) {
            const teste = y => y.toString(2).replaceAll('0', '').length,
                e = teste(x >> eta) - teste(x & (2 ** eta - 1));
            volta.set(e, (volta.get(e) ?? 0) + 1);
        }
        let L = conta;
        for (let i = 0; i < m; i++) {
            const nuova = new Map();
            for (const [x, p] of L) for (const [y, r] of volta) nuova.set(x + y, (nuova.get(x + y) ?? 0) + p * r);
            L = nuova;
        }
        const tutte = (2 * lanci) ** m;
        Q.leggeSomma(m, eta).forEach((p, k) => vicino(p, (L.get(k - m * eta) ?? 0) / tutte, 1e-12));
    }
    assert.equal(Q.guastoRegev({ q: 97, m: 20, eta: 1 }), 0);
});

test('polinomi con x alla n uguale a meno uno, e le misure di ML-KEM dello standard', () => {
    const caso = generatore(12),
        q = 97,
        a = numeri(8).map(() => Math.floor(caso() * q)),
        b = numeri(8).map(() => Math.floor(caso() * q)),
        // il prodotto come matrice: ogni colonna è la precedente spinta in giù
        M = Q.matriceDelPolinomio(a),
        perMatrice = M.map(r => modulo(somma(r.map(({ k, segno }, j) => segno * a[k] * b[j])), q));
    assert.deepEqual(Q.perPolinomi(a, b, q), perMatrice);
    assert.deepEqual(
        Q.perPolinomi(a, [0, 0, 0, 0, 0, 0, 0, 1], q).slice(0, 7),
        a.slice(1).map(x => modulo(-x, q))
    );
    assert.deepEqual(
        Q.MLKEM.map(t => Object.values(Q.misureMlkem(t)).slice(0, 3)),
        [
            [800, 1632, 768],
            [1184, 2400, 1088],
            [1568, 3168, 1568]
        ]
    );
});

test('migrazione: la quota esposta con una data certa è il quadrato di una differenza', () => {
    for (const [migra, segreto, q] of [
        [8, 10, 13],
        [6, 8, 11],
        [4, 10, 13],
        [8, 2, 13]
    ]) {
        const E = Q.esposti({ oggi: 0, migra, segreto, mediana: q, larghezza: 1e-4 }).quota;
        vicino(E, (Math.max(0, migra + segreto - q) / migra) ** 2, 0.006);
    }
    vicino(Q.porteQuantistiche(157, 64), 93);
    vicino(Q.porteQuantistiche(157, 96), 78.5);
    assert.deepEqual(
        [4, 16, 256].map(w => [Q.winternitz(32, w).catene, Q.winternitz(32, w).byte, Q.winternitz(32, w).calcoli]),
        [
            [133, 4256, 399],
            [67, 2144, 1005],
            [34, 1088, 8670]
        ]
    );
    // le firme di SLH-DSA, nell'ordine 128s, 128f, 192s, 192f, 256s, 256f dello standard FIPS 205
    assert.deepEqual(Q.SLHDSA.map(Q.firmaSlh), [7856, 17088, 16224, 35664, 29792, 49856]);
});

test('catene di impronte: con il controllo ogni messaggio diverso obbliga a risalire', () => {
    const tutti = numeri(64).map(x => [x >> 4, (x >> 2) & 3, x & 3]);
    let senza = 0;
    for (const a of tutti)
        for (const b of tutti) {
            if (a.join() === b.join()) continue;
            const [A, B] = [Q.conControllo(a, 4), Q.conControllo(b, 4)];
            assert.ok(Q.daRisalire(A.tutte, B.tutte).length > 0, `${a} ${b}`);
            senza += !Q.daRisalire(A.cifre, B.cifre).length;
        }
    // senza controllo sono falsificabili le coppie in cui ogni cifra sale: dieci coppie ordinate per cifra
    assert.equal(senza, 10 ** 3 - 64);
});

test('stretta di mano: byte, pacchetti, viaggi', () => {
    for (const scambio of Object.keys(Q.SCAMBI))
        for (const firma of Object.keys(Q.FIRME)) {
            const S = Q.stretta({ scambio, firma });
            assert.equal(S.giri, S.server <= 14600 ? 1 : S.server <= 14600 * 3 ? 2 : 3);
            assert.equal(S.pacchettiServer, Math.ceil(S.server / 1460));
        }
    assert.deepEqual(Q.SCAMBI.X25519MLKEM768, [1184 + 32, 1088 + 32]);
});

test('il circuito del teletrasporto con le correzioni controllate restituisce lo stesso stato', () => {
    const porte = [
            { p: 'RY', su: [2], a: 1.234 },
            porta('H', 1),
            porta('X', 0, [1]),
            porta('X', 1, [2]),
            porta('H', 2),
            porta('X', 0, [1]),
            porta('Z', 0, [2])
        ],
        s = finale(circuito(3, porte));
    vicini(bloch(s, 0), [Math.sin(1.234), 0, Math.cos(1.234)], 1e-9);
});
