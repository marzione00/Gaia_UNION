// I conti dei fondamenti quantistici (3.16.0) confrontati con strade diverse: il simulatore dei circuiti, somme fatte punto per
// punto, simulazioni, elenchi completi.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as Q from '../../src/frontiera/quantistica.js';
import {
    ampiezza,
    applica,
    base,
    bloch,
    daTesto,
    finale,
    misura,
    PORTE,
    probabilita
} from '../../src/frontiera/circuiti.js';
import { vettore } from '../../src/frontiera/bloch.js';
import { autovalori2 } from '../../src/frontiera/calcolo.js';
import { generatore } from '../../src/frontiera/probabilita.js';

const circa = (a, b, e = 1e-9, nota = '') => assert.ok(Math.abs(a - b) <= e, `${nota} ${a} ≠ ${b}`),
    tutti = (v, w, e, nota = '') => {
        assert.equal(v.length, w.length, nota);
        v.forEach((x, i) => circa(x, w[i], e, `${nota}[${i}]`));
    },
    somma = v => v.reduce((a, b) => a + b, 0),
    gradi = g => (g * Math.PI) / 180;

test('fenditure: la formula è la somma delle ampiezze di tutti i punti delle aperture', () => {
    const A = Q.APPARATO,
        N = 400,
        da = (centro, x) => {
            // ogni punto y dell'apertura manda un'ampiezza con fase 2π·y·x/(λL)
            let [re, im] = [0, 0];
            for (let k = 0; k < N; k++) {
                const y = centro + A.larga * ((k + 0.5) / N - 0.5),
                    f = (2 * Math.PI * y * x) / (A.onda * A.lontano);
                re += Math.cos(f) / N;
                im += Math.sin(f) / N;
            }
            return [re, im];
        };
    for (const x of [0, 13, 22.05, 44, 70, 120]) {
        const [a, b] = [da(-A.distanza / 2, x), da(A.distanza / 2, x)];
        circa(Q.arrivo(A, x, { aperte: 'destra' }), b[0] ** 2 + b[1] ** 2, 1e-4, `una, ${x}`);
        circa(Q.arrivo(A, x), (a[0] + b[0]) ** 2 + (a[1] + b[1]) ** 2, 4e-4, `due, ${x}`);
        circa(Q.arrivo(A, x, { nitide: 0 }), 2 * Q.arrivo(A, x, { aperte: 'sinistra' }), 1e-12);
    }
    circa(Q.frangia(A), 44.1, 0.05);
    circa(Q.arrivo(A, Q.frangia(A) / 2), 0, 1e-12, 'il primo buio');
});

test('fenditure: la pioggia di arrivi segue la densità', () => {
    const A = Q.APPARATO,
        posti = Q.pioggia(A, 40000, { seme: 3 }),
        f = Q.frangia(A),
        vicino = (c, r) => posti.filter(x => Math.abs(x - c) < r).length,
        attesi = (c, r) => {
            const integra = (a, b) =>
                somma(Array.from({ length: 2000 }, (_, k) => Q.arrivo(A, a + ((b - a) * (k + 0.5)) / 2000))) * (b - a);
            return (40000 * integra(c - r, c + r)) / integra(-150, 150);
        };
    for (const c of [0, f / 2, f, 2 * f]) circa(vicino(c, 5) / attesi(c, 5), 1, 0.12, `attorno a ${c}`);
});

test('frecce: in fase danno 1, chiuse in cerchio danno 0', () => {
    circa(Q.frecce(5, 0).probabilita, 1);
    for (const n of [2, 3, 6]) circa(Q.frecce(n, (2 * Math.PI) / n).probabilita, 0, 1e-12);
    circa(Q.frecce(2, gradi(60)).probabilita, 0.75);
    const f = 0.7,
        n = 4;
    circa(Q.frecce(n, f).probabilita, (Math.sin((n * f) / 2) / (n * Math.sin(f / 2))) ** 2);
});

test('interferometro: due specchi e una fase sono H, P, H; una strada chiusa toglie metà della luce', () => {
    for (const f of [0, 0.4, 1.9, Math.PI]) {
        const p = probabilita(finale(daTesto(1, `H 0; P(${f}) 0; H 0`)));
        tutti(Q.interferometro(f).uscite, p, 1e-12);
    }
    const { uscite, persa } = Q.interferometro(Math.PI, { chiusa: 'bassa' });
    tutti([...uscite, persa], [0.25, 0.25, 0.5], 1e-12);
    for (const riflette of [0.1, 0.3, 0.8]) circa(Q.interferometro(1.1, { riflette }).persa, 0, 1e-12);
});

test('interrogare senza toccare: simulazione giro per giro', () => {
    circa(Q.interroga(1).trovato, 0, 1e-12);
    for (const n of [2, 6, 20]) {
        let vivo = 1,
            ampio = 1;
        for (let k = 0; k < n; k++) {
            ampio = Math.cos(Math.PI / (2 * n));
            vivo *= ampio * ampio;
        }
        circa(Q.interroga(n).trovato, vivo, 1e-12);
    }
    assert.ok(Q.interroga(200).trovato > 0.98);
    circa(Q.ondaDi(9.1093837e-31, 1.4527e7), 50.07, 0.02, 'elettroni da 600 eV');
});

test('misura di un qubit in un registro: probabilità, stati che restano, ordine indifferente', () => {
    const s = finale(daTesto(3, 'H 2; CNOT 2 1; RY(1.1) 0; CP(0.7) 1 0; H 1; RX(0.4) 2'));
    for (let q = 0; q < 3; q++) {
        const esiti = Q.misuraUno(s, q);
        circa(somma(esiti.map(e => e.p)), 1, 1e-12);
        circa(esiti[0].p - esiti[1].p, bloch(s, q)[2], 1e-12, 'altezza sulla sfera');
        for (const e of esiti) {
            circa(somma(probabilita(e.stato)), 1, 1e-12);
            circa(Q.misuraUno(e.stato, q)[e.esito].p, 1, 1e-12, 'ripetere la misura');
        }
    }
    // misurare tutti i qubit uno alla volta, in qualunque ordine, dà le probabilità della regola di Born
    for (const ordine of [
        [0, 1, 2],
        [2, 0, 1]
    ])
        probabilita(s).forEach((p, i) => {
            let [quota, qui] = [1, s];
            for (const q of ordine) {
                const e = Q.misuraUno(qui, q)[(i >> q) & 1];
                quota *= e.p;
                if (!e.stato) break;
                qui = e.stato;
            }
            circa(quota, p, 1e-12, `esito ${i}`);
        });
    const conta = new Array(8).fill(0);
    for (let k = 0; k < 6000; k++) conta[Q.inFila(s, [2, 1, 0], k).reduce((t, m) => 2 * t + m.esito, 0)]++;
    const vere = misura(s, 6000, 9);
    conta.forEach((n, i) => circa(n / 6000, vere[i] / 6000, 0.035, `frequenza ${i}`));
});

test('filtri: Malus, e un filtro in mezzo che fa passare dove prima era buio', () => {
    tutti(Q.proiezioni(30, 0), [0.75, 0.25], 1e-12);
    circa(Q.attraverso(0, [90]), 0, 1e-12);
    circa(Q.attraverso(0, [45, 90]), 0.25, 1e-12);
    circa(
        Q.attraverso(
            0,
            Array.from({ length: 90 }, (_, k) => k + 1)
        ),
        0.973,
        5e-4
    );
});

test('distinguere due stati: nessun asse fa meglio del limite, e l’asse indicato lo raggiunge', () => {
    for (const apertura of [10, 45, 70, 90])
        for (const quota of [0.5, 0.2, 0.75]) {
            const { errore, asse } = Q.minimo(apertura, quota);
            circa(Q.sbaglia(apertura, asse, quota), errore, 1e-12, `${apertura} ${quota}`);
            for (let g = -90; g < 90; g += 1.5) assert.ok(Q.sbaglia(apertura, g, quota) >= errore - 1e-12);
        }
    circa(Q.minimo(45).errore, (1 - Math.SQRT1_2) / 2, 1e-12);
    // rispondere «non so» costa: chi non sbaglia mai risponde meno spesso di quanto l'altro indovini
    for (const a of [20, 45, 80]) assert.ok(Q.senzaErrori(a) <= 1 - Q.minimo(a).errore);
});

test('copiare: il CNOT copia soltanto 0 e 1', () => {
    for (const g of [0, 90]) circa(Q.copia(g).somiglia, 1, 1e-12);
    circa(Q.copia(45).somiglia, 0.5, 1e-12);
    const { ottenuta } = Q.copia(25),
        s = finale(daTesto(2, `RY(${2 * gradi(25)}) 1; CNOT 1 0`));
    tutti(ottenuta, Array.from(s.re), 1e-12);
    assert.equal(Q.quanteProve(0.5, 0.01), 2500);
});

test('osservabili: valori e assi coincidono con autovalori e autovettori della matrice', () => {
    const r = generatore(4);
    for (let k = 0; k < 40; k++) {
        const [a, b, d] = [4 * r() - 2, 4 * r() - 2, 4 * r() - 2],
            A = Q.daMatrice(a, b, 0, d),
            veri = autovalori2([
                [a, b],
                [b, d]
            ])
                .valori.map(z => z.re)
                .sort((x, y) => y - x);
        tutti(Q.valoriDi(A).valori, veri, 1e-9);
    }
    const A = { m: 0.4, r: [0.3, -0.8, 0.5] },
        [t, f] = [1.1, 2.3],
        n = vettore(t, f),
        psi = [
            { re: Math.cos(t / 2), im: 0 },
            { re: Math.sin(t / 2) * Math.cos(f), im: Math.sin(t / 2) * Math.sin(f) }
        ],
        M = [
            [
                { re: A.m + A.r[2], im: 0 },
                { re: A.r[0], im: -A.r[1] }
            ],
            [
                { re: A.r[0], im: A.r[1] },
                { re: A.m - A.r[2], im: 0 }
            ]
        ],
        per = (x, y) => ({ re: x.re * y.re - x.im * y.im, im: x.re * y.im + x.im * y.re }),
        A1 = M.map(riga => riga.map((z, j) => per(z, psi[j])).reduce((x, y) => ({ re: x.re + y.re, im: x.im + y.im }))),
        media = psi.reduce((s, z, i) => s + z.re * A1[i].re + z.im * A1[i].im, 0),
        quadrato = somma(A1.map(z => z.re ** 2 + z.im ** 2)),
        L = Q.letture(A, n);
    circa(L.media, media, 1e-12);
    circa(L.devia, Math.sqrt(quadrato - media ** 2), 1e-12);
    circa(L.valori[0] * L.quote[0] + L.valori[1] * L.quote[1], media, 1e-12);
    const viste = Q.leggi(A, n, 20000, 2);
    circa(somma(viste) / 20000, media, 0.02);
});

test('incertezza: il limite regge su tutta la sfera e si raggiunge', () => {
    const [X, Y] = [
        { m: 0, r: [1, 0, 0] },
        { m: 0, r: [0, 1, 0] }
    ];
    let stretto = 9;
    for (let t = 0; t <= Math.PI; t += 0.1)
        for (let f = 0; f < 6.3; f += 0.1) {
            const { prodotto, limite } = Q.incertezza(X, Y, vettore(t, f));
            assert.ok(prodotto >= limite - 1e-9, `${t} ${f}`);
            stretto = Math.min(stretto, prodotto - limite);
        }
    circa(stretto, 0, 1e-9);
    // XY − YX = 2iZ, come dice il prodotto vettore
    tutti(Q.disaccordo(X, Y), [0, 0, 1], 1e-12);
    const XY = applica(applica(base(1, 0), { p: 'Y', su: [0], con: [] }), { p: 'X', su: [0], con: [] }),
        YX = applica(applica(base(1, 0), { p: 'X', su: [0], con: [] }), { p: 'Y', su: [0], con: [] });
    circa(ampiezza(XY, 0).im - ampiezza(YX, 0).im, 2, 1e-12);
    assert.ok('X' in PORTE);
});

test('strumenti in fila: le storie sommano a uno, e la terza misura può smentire la prima', () => {
    const z = [0, 0, 1],
        x = [1, 0, 0],
        s = Q.storie(vettore(gradi(60), 0), [z, x, z]);
    circa(somma(s.map(h => h.p)), 1, 1e-12);
    circa(somma(s.filter(h => h.storia[0] !== h.storia[2]).map(h => h.p)), 0.5, 1e-12);
    circa(
        somma(
            Q.storie(z, [z, z, z])
                .filter(h => h.storia === '+++')
                .map(h => h.p)
        ),
        1,
        1e-12
    );
});

test('evoluzione: girare attorno all’energia equivale a risolvere l’equazione a piccoli passi', () => {
    const h = [0.3, 0.2, 0.7],
        parte = vettore(0.8, 0.5);
    let n = parte;
    const passi = 40000,
        T = 1.7;
    for (let k = 0; k < passi; k++) {
        const v = Q.croce(h, n).map(c => (2 * c * T) / passi);
        n = n.map((c, j) => c + v[j]);
    }
    tutti(Q.evolvi(parte, h, T), n, 2e-4);
    // l'oscillazione di Rabi, dalla rotazione attorno a un asse inclinato
    for (const [spinta, scarto, t] of [
        [1, 0, 0.5],
        [1, 0.8, 0.3],
        [0.4, 1.5, 0.9]
    ]) {
        const fine = Q.evolvi(
            [0, 0, 1],
            [spinta / 2, 0, scarto / 2].map(v => 2 * Math.PI * v),
            t
        );
        circa(Q.spinto(spinta, scarto, t), (1 - fine[2]) / 2, 1e-12);
    }
    circa(Q.spinto(1, 0, 0.5), 1, 1e-12);
});

test('coppie: il legame è quello che manca alla sfera di Bloch, e i fattori ridanno la tabella', () => {
    const r = generatore(6);
    for (let k = 0; k < 40; k++) {
        const v = Array.from({ length: 4 }, () => 2 * r() - 1),
            l = Math.hypot(...v),
            s = v.map(x => x / l),
            stato = { n: 2, re: Float64Array.from(s), im: new Float64Array(4) },
            L = Q.legame(s);
        circa(L.lunghezza, Math.hypot(...bloch(stato, 0)), 1e-7);
        circa(L.lunghezza, Math.hypot(...bloch(stato, 1)), 1e-7);
        circa(somma(L.pesi), 1, 1e-12);
    }
    const { sinistra, destra } = Q.fattori([0.48, 0.64, -0.36, -0.48]);
    tutti(
        sinistra.flatMap(a => destra.map(b => a * b)),
        [0.48, 0.64, -0.36, -0.48],
        1e-12
    );
    assert.equal(Q.fattori(Q.COPPIA), null);
});

test('coppie misurate: correlazione, e nulla che si veda da una parte sola', () => {
    for (const [a, b] of [
        [0, 0],
        [0, 45],
        [20, 110],
        [90, -45]
    ]) {
        const p = Q.esitiCoppia(Q.COPPIA, a, b);
        circa(somma(p), 1, 1e-12);
        circa(Q.correlazione(p), Math.cos(gradi(a - b)), 1e-12);
        circa(p[0] + p[1], 0.5, 1e-12);
        // la stessa cosa con porte e misura abituale: RY(−angolo) porta l'asse sulla verticale
        const s = finale(daTesto(2, `H 1; CNOT 1 0; RY(${-gradi(a)}) 1; RY(${-gradi(b)}) 0`));
        tutti(p, probabilita(s), 1e-12);
    }
    const conti = Q.misuraCoppie(Q.esitiCoppia(Q.COPPIA, 0, 60), 20000, 5);
    circa(Q.correlazione(conti) / 20000, 0.5, 0.02);
});

test('il gioco: sedici accordi si fermano al 75%, la coppia arriva all’85%', () => {
    assert.equal(Q.STRATEGIE_GIOCO.length, 16);
    assert.equal(Math.max(...Q.STRATEGIE_GIOCO.map(s => s.vinte)), 3);
    assert.equal(Q.STRATEGIE_GIOCO.filter(s => s.vinte === 3).length, 8);
    const buona = Q.vinceConCoppia([0, 90, 45, -45]);
    tutti(buona, new Array(4).fill(Q.LIMITI_GIOCO[1]), 1e-12);
    circa(Q.LIMITI_GIOCO[1], (2 + Math.SQRT2) / 4, 1e-12);
    // nessuna scelta di angoli supera il limite
    const r = generatore(8);
    for (let k = 0; k < 4000; k++) {
        const v = Q.vinceConCoppia(Array.from({ length: 4 }, () => 360 * r()));
        assert.ok(somma(v) / 4 <= Q.LIMITI_GIOCO[1] + 1e-12);
    }
    // con le probabilità del simulatore
    [
        [0, 45],
        [0, -45],
        [90, 45],
        [90, -45]
    ].forEach(([a, b], k) => {
        const p = Q.esitiCoppia(Q.COPPIA, a, b);
        circa(k === 3 ? p[1] + p[2] : p[0] + p[3], buona[k], 1e-12);
    });
});

test('tre lontani: nessuna delle 64 liste rispetta tutte e quattro le prove, lo stato GHZ sì', () => {
    let massimo = 0;
    for (let k = 0; k < 64; k++) {
        const b = j => (k >> j) & 1,
            v = Q.rispetta([
                [b(0), b(1)],
                [b(2), b(3)],
                [b(4), b(5)]
            ]).filter(Boolean).length;
        massimo = Math.max(massimo, v);
    }
    assert.equal(massimo, 3);
    for (const prova of Q.PROVE_A_TRE) {
        const porte = [
                'H 2',
                'CNOT 2 1',
                'CNOT 1 0',
                ...prova.flatMap((i, j) => (i === 1 ? [`H ${2 - j}`] : [`Sdg ${2 - j}`, `H ${2 - j}`]))
            ],
            p = probabilita(finale(daTesto(3, porte.join('; ')))),
            ammessi = Q.esitiTre(prova).map(e => parseInt(e.join(''), 2));
        assert.equal(ammessi.length, 4);
        p.forEach((q, i) => circa(q, ammessi.includes(i) ? 0.25 : 0, 1e-12, `${prova} ${i}`));
    }
});
