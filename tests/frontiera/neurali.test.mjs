// I conti delle reti neurali (3.15.0) confrontati con strade diverse: differenze finite, elenchi completi, casi di cui si
// conosce la risposta, e la bontà delle cinque reti addestrate con tools/neurali.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as N from '../../src/frontiera/neurali.js';
import { lune, TITANIC } from '../../src/frontiera/apprendimento.js';
import { IMPARATE, NUOVE } from '../../src/frontiera/apprendimento/cifre.js';
import { generatore } from '../../src/frontiera/probabilita.js';
import { media, somma } from '../../src/frontiera/statistica/descrivi.js';

const circa = (a, b, e = 1e-6, nota = '') => assert.ok(Math.abs(a - b) <= e, `${nota} ${a} ≠ ${b}`),
    tutti = (v, w, e, nota) => Array.from(v).forEach((x, i) => circa(x, w[i], e, `${nota ?? ''}[${i}]`)),
    toni = c => c.toni.map(t => t / 16),
    quota = f => NUOVE.filter(f).length / NUOVE.length;

test('reti dense: la retropropagazione dà le stesse derivate delle differenze finite', () => {
    for (const attivazione of ['tanh', 'relu', 'sigmoide', 'lineare'])
        for (const perdita of ['molte', 'numero']) {
            const rete = N.reteDensa([2, 5, 4, perdita === 'molte' ? 3 : 1], { seme: 3, attivazione }),
                x = [0.31, -0.72],
                y = perdita === 'molte' ? 1 : 0.2,
                L = (r, v) => N.PERDITE[perdita](N.uscite(r, v), y).perdita,
                { G, ingresso } = N.risali(rete, x, y, perdita),
                h = 1e-5;
            rete.strati.forEach(({ W, b }, k) => {
                for (const [v, g] of [
                    [W, G[k].W],
                    [b, G[k].b]
                ])
                    v.forEach((prima, i) => {
                        v[i] = prima + h;
                        const su = L(rete, x);
                        v[i] = prima - h;
                        const giu = L(rete, x);
                        v[i] = prima;
                        circa((su - giu) / (2 * h), g[i], 1e-6, `${attivazione} ${perdita} strato ${k}`);
                    });
            });
            x.forEach((v, i) => {
                const a = x.with(i, v + h),
                    b = x.with(i, v - h);
                circa((L(rete, a) - L(rete, b)) / (2 * h), ingresso[i], 1e-6, 'ingresso');
            });
        }
    assert.equal(N.quantiPesi(N.reteDensa([64, 32, 10])), 65 * 32 + 33 * 10);
});
test('reti dense: allenarsi abbassa la perdita, e senza attivazione il confine resta una retta', () => {
    const g = lune(45, 0.2, 4),
        X = g.flat(),
        y = g.flatMap((q, k) => q.map(() => k));
    for (const moto of ['semplice', 'inerzia', 'adam']) {
        const rete = N.reteDensa([2, 6, 1], { seme: 2 }),
            corsa = N.allena(rete, X, y, { moto, passo: moto === 'adam' ? 0.03 : 0.1 }),
            prima = corsa.avanza(1);
        assert.ok(corsa.avanza(300) < prima * 0.6, moto);
    }
    const dritta = N.reteDensa([2, 6, 6, 1], { seme: 5, attivazione: 'lineare' }),
        f = x => N.uscite(dritta, x)[0];
    circa(f([1, 2]) + f([3, -1]), f([4, 1]) + f([0, 0]), 1e-9);
});
test('grafo di un conto: derivate uguali alle differenze, e le strade doppie si sommano', () => {
    const conto = [
        { nome: 'w', valore: 0.7 },
        { nome: 'x', valore: -1.3 },
        { nome: 'p', op: '×', da: ['w', 'x'] },
        { nome: 't', op: 'tanh', da: ['p'] },
        { nome: 'e', op: 'exp', da: ['w'] },
        { nome: 'r', op: 'relu', da: ['e'] },
        { nome: 's', op: 'σ', da: ['r'] },
        { nome: 'd', op: '−', da: ['s', 't'] },
        { nome: 'q', op: '²', da: ['d'] },
        { nome: 'L', op: '+', da: ['q', 'w', 'w'] }
    ];
    const { derivata, valore } = N.calcola(conto),
        prova = N.perDifferenze(conto);
    circa(valore.L, (1 / (1 + Math.exp(-Math.exp(0.7))) - Math.tanh(-0.91)) ** 2 + 1.4, 1e-12);
    for (const n of ['w', 'x']) circa(derivata[n], prova[n], 1e-8, n);
});
test('movimenti: sulla valle il passo semplice rimpicciolisce ogni lato di un fattore fisso', () => {
    const via = N.scendi(N.VALLE.g, [-4, 0.6], { moto: 'semplice', passo: 0.02, passi: 10 });
    circa(via.at(-1)[0], -4 * 0.98 ** 10, 1e-9);
    circa(via.at(-1)[1], 0.6 * 0.28 ** 10, 1e-9);
    // con l'inerzia giusta ogni passo toglie un fattore vicino a sette noni, contro sessantatré sessantacinquesimi
    const fine = o => N.VALLE.f(N.scendi(N.VALLE.g, [-4, 0.6], { passi: 100, ...o }).at(-1));
    assert.ok(
        fine({ moto: 'inerzia', passo: 4 / 81, beta: 49 / 81 }) < 1e-6 * fine({ moto: 'semplice', passo: 2 / 65 })
    );
    const h = 1e-6,
        [a, b] = [0.4, -0.7];
    tutti(
        N.VALLE.g([a, b]),
        [
            (N.VALLE.f([a + h, b]) - N.VALLE.f([a - h, b])) / (2 * h),
            (N.VALLE.f([a, b + h]) - N.VALLE.f([a, b - h])) / (2 * h)
        ],
        1e-6
    );
});
test('strati in fila: scala piccola spegne, scala grande satura, le scorciatoie tengono', () => {
    const di = o => {
        const { avanti, indietro } = N.attraversa(o);
        return [avanti.at(-1), indietro[0]];
    };
    assert.ok(di({ scala: 0.5 })[1] < 1e-6);
    assert.ok(di({ scala: 1 })[1] > 0.05);
    assert.ok(di({ attivazione: 'sigmoide' })[1] < 1e-15);
    assert.ok(
        di({ attivazione: 'relu', scala: 1 })[1] < 1e-3 && di({ attivazione: 'relu', scala: Math.SQRT2 })[1] > 0.05
    );
    assert.ok(di({ scala: 0.5, scorciatoie: true }).every(v => v > 0.5 && v < 20));
});

test('le reti addestrate: quante cifre nuove riconoscono', () => {
    circa(
        quota(c => N.vince(N.uscite(N.reteDelleCifre(), toni(c))) === c.cifra),
        0.96,
        0.001
    );
    const densa = (dx, dy) =>
            quota(c => N.vince(N.uscite(N.reteDelFoglio(), N.posa(toni(c), dx, dy).flat())) === c.cifra),
        filtri = (dx, dy) => quota(c => N.vince(N.guardaFoglio(N.posa(toni(c), dx, dy)).punteggi) === c.cifra);
    assert.ok(densa(0, 0) > 0.94 && filtri(0, 0) > 0.94);
    assert.ok(densa(1, 0) < 0.4 && filtri(1, 0) > 0.94);
    assert.ok(densa(2, 2) < 0.1 && filtri(2, 2) > 0.94);
});
test('il codice di due numeri rifà una cifra nuova meglio della cifra media', () => {
    const medio = Array.from({ length: 64 }, (_, j) => media(IMPARATE.map(c => c.toni[j] / 16))),
        scarto = f => media(NUOVE.map(c => media(toni(c).map((t, j) => (t - f(c)[j]) ** 2))));
    const con = scarto(c => N.disegna(N.codifica(toni(c)))),
        senza = scarto(() => medio);
    circa(con, 0.0374, 0.0005);
    circa(senza, 0.0733, 0.0005);
});
test('la rete che continua: indovina dalla seconda volta, e guarda dove deve', () => {
    const pezzo = [3, 7, 1, 9, 4, 0, 6],
        s = [...pezzo, ...pezzo, ...pezzo].slice(0, 20),
        { quote, mappe } = N.continua(s);
    for (let i = 7; i < 20; i++) assert.equal(N.vince(quote[i]), pezzo[(i + 1) % 7], `posto ${i}`);
    for (let i = 8; i < 14; i++) assert.equal(N.vince(mappe[1][i]), i - 6, `sguardo ${i}`);
    quote.forEach(q => circa(somma(q), 1, 1e-9));
});

test('filtri: la formula delle misure e il conto a mano', () => {
    const I = Array.from({ length: 6 }, (_, r) => Array.from({ length: 7 }, (__, c) => (r * 7 + c * c) % 5)),
        F = [
            [1, 0, -1],
            [2, 0, -2],
            [1, 0, -1]
        ];
    for (const bordo of [0, 1])
        for (const passo of [1, 2]) {
            const M = N.scorri(I, F, { bordo, passo });
            assert.deepEqual(
                [M.length, M[0].length],
                [6, 7].map(n => N.resta(n, 3, { bordo, passo }))
            );
            const a = (r, c) => I[r]?.[c] ?? 0;
            let s = 0;
            for (let i = 0; i < 3; i++)
                for (let j = 0; j < 3; j++) s += F[i][j] * a(passo - bordo + i, passo - bordo + j);
            circa(M[1][1], s, 1e-12);
        }
    const strati = N.misura({ alto: 28, largo: 28, canali: 1 }, [
        { tipo: 'filtri', k: 5, quanti: 6, bordo: 2 },
        { tipo: 'riduci', k: 2 },
        { tipo: 'filtri', k: 5, quanti: 16 },
        { tipo: 'riduci', k: 2 },
        { tipo: 'densa', quanti: 120 }
    ]);
    // le misure della rete di LeCun e colleghi del 1998, con tutti i filtri collegati a tutte le mappe
    assert.deepEqual(
        strati.map(s => s.pesi),
        [156, 0, 2416, 0, 48120]
    );
});

test('parole: le fusioni si riuniscono nella parola, e le quote sommano a uno', () => {
    const testo = readFileSync(new URL('../../content/frontiera/testi/statistica.md', import.meta.url), 'utf8'),
        fusioni = N.fondi(testo, 120);
    for (const p of ['campionamento', 'mediana', 'zebra'])
        assert.equal(N.taglia(p, fusioni).join('').replace(/_$/, ''), p);
    assert.ok(fusioni.every((f, i) => !i || f.quante <= fusioni[i - 1].quante));
    assert.equal(fusioni[0].quante, (testo.toLowerCase().match(/a(?![\p{L}\d])/gu) ?? []).length);
    const M = N.seguiti(testo, 3),
        { voci } = N.dopo(M, ['la', 'media']);
    circa(somma(voci.map(v => v.p)), 1, 1e-9);
    assert.deepEqual(N.parole("L'attesa dell'autobus: 12 minuti."), [
        "l'",
        'attesa',
        "dell'",
        'autobus',
        '12',
        'minuti',
        '.'
    ]);
    const nuovo = 'quanto vale la media di un gruppo di misure';
    assert.ok(N.perplessita(M, N.parole(testo).slice(0, 2000)) < N.perplessita(M, N.parole(nuovo)));
});
test('scegliere la parola: temperatura, le prime k, la massa', () => {
    const p = [0.5, 0.25, 0.15, 0.1];
    tutti(N.filtra(p), p, 1e-12);
    tutti(N.filtra(p, { prime: 2 }), [2 / 3, 1 / 3, 0, 0], 1e-12);
    tutti(N.filtra(p, { massa: 0.7 }), [2 / 3, 1 / 3, 0, 0], 1e-12);
    const freddo = p.map(v => v ** 2);
    tutti(
        N.filtra(p, { temperatura: 0.5 }),
        freddo.map(v => v / somma(freddo)),
        1e-12
    );
    const r = generatore(4),
        conta = [0, 0, 0, 0];
    for (let k = 0; k < 20000; k++) conta[N.pesca(p, r)]++;
    tutti(
        conta.map(c => c / 20000),
        p,
        0.012
    );
});
test('attenzione: pesi che sommano a uno, sguardo soltanto indietro, un caso a mano', () => {
    const Q = [
            [1, 0],
            [0, 1]
        ],
        K = [
            [1, 0],
            [1, 1]
        ],
        V = [[10], [20]],
        { pesi, esce } = N.attenzione(Q, K, V, { scala: 1 });
    tutti(pesi[0], [0.5, 0.5], 1e-12);
    tutti(pesi[1], [1 / (1 + Math.E), Math.E / (1 + Math.E)], 1e-12);
    circa(esce[0][0], 15, 1e-12);
    tutti(N.attenzione(Q, K, V, { cieca: true }).pesi[0], [1, 0], 1e-12);
    // 768 numeri per parola e dodici blocchi: i pesi dei blocchi del modello GPT-2 più piccolo
    assert.equal(N.contaBlocco({ d: 768 }).totale, 7087872);
});

test('campane: il divario fra due campane ha una formula chiusa, e i due versi scelgono in modo diverso', () => {
    const a = N.miscela([[1, 0, 1]]),
        b = N.miscela([[1, 1, 2]]);
    circa(N.divario(a, b), Math.log(2) + (1 + 1) / 8 - 0.5, 1e-6);
    const due = [
        [0.5, -3, 0.6],
        [0.5, 3, 0.6]
    ];
    const copre = N.campanaMigliore(due),
        sceglie = N.campanaMigliore(due, 'sceglie');
    circa(copre.media, 0, 1e-12);
    circa(copre.larga, Math.sqrt(9.36), 1e-12);
    circa(Math.abs(sceglie.media), 3, 0.01);
    circa(sceglie.larga, 0.6, 0.01);
    circa(N.divario(N.miscela([[1, sceglie.media, sceglie.larga]]), N.miscela(due)), Math.log(2), 0.001);
});
test('dal rumore alla forma: senza alone si ritrovano gli esempi, con un alone si inventa', () => {
    const E = lune(40, 0.06, 2).flat(),
        fine = alone => N.partenze(60, 3).map(x => N.togliRumore(x, E, { alone, passi: 60 }).at(-1));
    assert.ok(media(N.novita(fine(0), E)) < 0.02);
    assert.ok(media(N.novita(fine(0.1), E)) > 0.05);
    circa(N.resto(0), 1, 1e-12);
    circa(N.resto(1), 0, 1e-12);
});

test('leve: chi esplora perde meno di chi si accontenta', () => {
    const fine = s => N.rimpiantoMedio([0.3, 0.5, 0.6], s, 1000, { partite: 200 }).at(-1);
    assert.ok(fine('credenza') < fine('epsilon') && fine('epsilon') < fine('avida'));
});
test('valori: ogni casella vale quanto la sua mossa migliore', () => {
    const M = N.mondo(['...+', '.#.-', 'P...'], { scivola: 0.2 }),
        storia = N.valori(M),
        V = storia.at(-1);
    tutti(V, N.aggiorna(M, V), 1e-8);
    // i valori del labirinto di Russell e Norvig, con lo stesso costo del passo
    circa(V[0], 0.812, 0.001);
    circa(V[8], 0.705, 0.001);
});
test('tentativi: sull’orlo una regola passa vicino, l’altra gira al largo', () => {
    const M = N.mondo(['............', '............', '............', 'P----------+'], {
        passo: -1,
        arrivo: 0,
        pericolo: -99,
        precipizio: true
    });
    for (const seme of [1, 2, 3]) {
        const passi = regola => N.segui(M, N.impara(M, { regola, seme, alfa: 0.2, episodi: 500 }).Q).length - 1;
        assert.equal(passi('migliore'), 13);
        assert.ok(passi('fatta') > 13);
    }
});
test('asta: la politica imparata tiene quasi sempre fino in fondo', () => {
    const storia = N.allenaAsta({ seme: 1 }),
        r = generatore(9),
        durate = Array.from({ length: 20 }, () => N.equilibra(storia.at(-1).pesi, r).durata);
    assert.ok(media(storia[1].durate) < 80);
    assert.ok(media(durate) > 400);
});

test('merito: i contributi sommano alla risposta e coincidono con la media di tutti gli arrivi', () => {
    const { modello, gioco, gruppi } = N.modelloTitanic();
    assert.equal(somma(gruppi.map(g => g.quanti)), 2201);
    assert.equal(somma(TITANIC.map(r => r[3])), 711);
    for (const x of [
        [0, 1, 0],
        [2, 0, 1],
        [3, 0, 0]
    ]) {
        const v = gioco(x),
            m = N.shapley(v, 3);
        circa(somma(m), modello(x) - v(0), 1e-12);
        const giri = N.ordini(3).map(o => N.arrivi(v, o));
        assert.equal(giri.length, 6);
        tutti(
            [0, 1, 2].map(j => media(giri.map(g => g[j]))),
            m,
            1e-12
        );
    }
    // tre soci: i primi due valgono solo insieme
    tutti(
        N.shapley(S => +((S & 3) === 3), 3),
        [0.5, 0.5, 0],
        1e-12
    );
});
test('importanza: una colonna ignorata vale zero', () => {
    const r = generatore(3),
        X = Array.from({ length: 300 }, () => [r(), r()]),
        y = X.map(([a]) => +(a > 0.5)),
        [prima, seconda] = N.importanza(([a]) => +(a > 0.5), X, y, { volte: 30 });
    circa(prima.media, 0.5, 0.05);
    assert.equal(seconda.media, 0);
});
test('inganno: a parità di forza il gradiente fa cadere la rete, il caso quasi no', () => {
    const rete = N.reteDelleCifre(),
        dopo = f => quota((c, i) => N.vince(N.uscite(rete, f(toni(c), c.cifra, i))) === c.cifra);
    circa(
        dopo((x, y) => N.inganna(rete, x, y, 0.1)),
        0.505,
        0.001
    );
    assert.ok(dopo((x, y) => N.inganna(rete, x, y, 0.1, { passi: 10 })) < 0.5);
    assert.ok(dopo((x, _, i) => N.disturba(x, 0.1, i + 1)) > 0.93);
    const x = toni(NUOVE[0]);
    assert.ok(
        N.inganna(rete, x, NUOVE[0].cifra, 0.1, { passi: 10 }).every((v, i) => Math.abs(v - x[i]) <= 0.1 + 1e-12)
    );
});
test('due gruppi: con la stessa soglia e lo stesso significato del punteggio, gli errori restano diversi', () => {
    const [A, B] = [N.fetta([2, 6]), N.fetta([3, 4])],
        [a, b] = [A, B].map(g => N.esiti(g, 0.4));
    circa(a.base, 0.25, 1e-4);
    circa(b.base, 3 / 7, 1e-4);
    assert.ok(b.falsi > 3 * a.falsi);
    circa(N.esiti(B, N.sogliaPer(B, 'falsi', a.falsi)).falsi, a.falsi, 0.002);
    // la relazione che lega precisione, richiamo, falsi allarmi e quota di base
    for (const e of [a, b])
        circa(e.falsi, (e.base / (1 - e.base)) * ((1 - e.precisione) / e.precisione) * e.richiamo, 1e-9);
});
