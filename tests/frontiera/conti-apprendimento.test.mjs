// Le lezioni di apprendimento automatico (3.14.0): ogni laboratorio si apre con dati sensati, e i numeri detti nel testo
// tornano, ricalcolati con il motore oppure con un conto diverso scritto qui.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as A from '../../src/frontiera/apprendimento.js';
import { IMPARATE, NUOVE } from '../../src/frontiera/apprendimento/cifre.js';
import * as V from '../../src/frontiera/apprendimento/vini.js';
import { NUVOLE } from '../../src/frontiera/laboratori/raggruppa/nuvole.js';
import { modello } from '../../src/frontiera/laboratori/indizi/nascosti.js';
import { RETI } from '../../src/frontiera/laboratori/indizi/reti.js';
import { RACCOLTE } from '../../src/frontiera/laboratori/zone.js';
import { generatore } from '../../src/frontiera/probabilita.js';
import { completa, DI_APPRENDIMENTO, REGOLE } from './aiuti-apprendimento.mjs';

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
    conta = (v, f) => v.filter(f).length,
    media = v => v.reduce((a, b) => a + b, 0) / v.length,
    { exp, log, sqrt } = Math;

/** Le configurazioni che un laboratorio apre, una per scelta: ciò che cambia da una all'altra non si eredita, come in
 * quadro.js. */
function varianti(c) {
    const scelte = (c.scelte || []).filter(s => typeof s === 'object'),
        proprie = new Set(scelte.flatMap(Object.keys)),
        comune = Object.fromEntries(Object.entries(c).filter(([voce]) => !proprie.has(voce)));
    return scelte.length ? scelte.map(s => ({ ...comune, ...s })) : [c];
}
/** Le scelte del laboratorio di una lezione, complete dei valori predefiniti. */
const esempi = (lezione, quale = 0) => {
    const [, id, riga] = [...testo(`${lezione}.md`).matchAll(LABORATORIO)][quale];
    return varianti(JSON.parse(riga)).map(c => completa(id, c));
};
const segni = y => y.map(v => (v ? 1 : -1)),
    impara = (D, opzioni) => A.vettoriDiSupporto(D.X, segni(D.y), opzioni);

test('i laboratori di apprendimento si aprono con ogni loro configurazione, nelle due lingue', () => {
    let quanti = 0;
    for (const c of cartelle)
        for (const f of fs.readdirSync(c).filter(f => f.endsWith('.md')))
            for (const [, id, riga] of testo(f, c).matchAll(LABORATORIO)) {
                if (!DI_APPRENDIMENTO.includes(id)) continue;
                for (const v of varianti(JSON.parse(riga)))
                    try {
                        REGOLE[id](v);
                        quanti++;
                    } catch (errore) {
                        assert.fail(`${f}, ${id} ${JSON.stringify(v).slice(0, 160)}: ${errore.message}`);
                    }
            }
    assert.equal(quanti, 2 * (30 + 2 + 3));
});

test('validazione: gradi, parti a rotazione, colonne scelte troppo presto', () => {
    const [{ curva, n, rumore, seme }] = esempi('impostazione-e-validazione-1'),
        nuovi = A.misure(curva, 200, rumore, 1000 + seme),
        erroreNuovo = (quanti, g) => {
            const D = A.misure(curva, quanti, rumore, seme);
            return A.erroreDi(A.polinomio(D.x, D.y, g).f, nuovi.x, nuovi.y);
        },
        dodici = Array.from({ length: 12 }, (_, g) => erroreNuovo(n, g));
    assert.equal(dodici.indexOf(Math.min(...dodici)), 3);
    vicini([dodici[3], dodici[9], erroreNuovo(60, 9)], [0.1, 1.09, 0.07]);
    assert.ok(dodici[11] / dodici[3] > 1000, 'migliaia di volte');

    const [c] = esempi('impostazione-e-validazione-3'),
        D = A.misure(c.curva, c.n, c.rumore, c.seme),
        N = A.misure(c.curva, 2000, c.rumore, 500 + c.seme),
        parte = A.parti(c.n, c.k, c.seme + 1),
        voto = g => A.aRotazione(D.x, D.y, parte, (x, y) => A.polinomio(x, y, g).f);
    vicini([voto(4).media, voto(4).incerto, voto(3).media], [0.161, 0.037, 0.197], 6e-4);
    vicini(
        [3, 4].map(g => A.erroreDi(A.polinomio(D.x, D.y, g).f, N.x, N.y)),
        [0.163, 0.187],
        6e-4
    );
    vicino(sqrt(log(100 / 0.05) / 2000), 0.062, 6e-4);
    vicino(sqrt(log(1 / 0.05) / 2000), 0.039, 6e-4);
    vicino(1 - 0.95 ** 14, 0.51);
    assert.ok(1 - 0.95 ** 100 > 0.99);
});

test('classificazione: vicini, logistica, soglie e dieci cifre', () => {
    const P = RACCOLTE.petali(),
        erroriVicini = k => Math.round(100 * A.erroreVicini(P.X, P.y, k));
    assert.deepEqual([1, 3, 5, 9, 15, 45].map(erroriVicini), [7, 6, 6, 6, 6, 9]);
    const suiNuovi = (nome, k) => {
        const R = RACCOLTE[nome]();
        return conta(R.nuovi.X, (x, i) => A.vicini(R.X, R.y, x, k).classe !== R.nuovi.y[i]) / R.nuovi.X.length;
    };
    vicini([suiNuovi('macchie', 1), suiNuovi('macchie', 15), suiNuovi('anelli', 1)], [0.169, 0.119, 0.011], 6e-4);
    vicino(suiNuovi('anelli', 45), 0.5, 1e-9);
    vicini(
        [1, 2, 10, 100].map(d => 0.01 ** (1 / d)),
        [0.01, 0.1, 0.63, 0.95],
        0.006
    );
    const M = A.logistica(
        P.X.map(x => [1, ...x]),
        P.y
    );
    vicini(M.b, [-45.3, 5.75, 10.4], 0.06);
    const dalla = P.X.map((x, i) => A.scalare(M.b, [1, ...x]) > 0 !== !!P.y[i]);
    assert.deepEqual([conta(dalla.slice(0, 50), Boolean), conta(dalla.slice(50), Boolean)], [3, 3]);
    // dieci cifre, con i toni fra 0 e 1 e le impostazioni del laboratorio
    const scala = c => c.toni.map(t => t / 16),
        pesi = A.piuClassi(
            IMPARATE.map(scala),
            IMPARATE.map(c => c.cifra),
            10,
            { freno: 0.0005, passo: 0.4, giri: 160 }
        ),
        voti = NUOVE.map(c => A.punteggiDi(pesi, scala(c))),
        a = temperatura => {
            const q = voti.map(z => A.morbide(z, temperatura));
            return [
                conta(q, (v, i) => v.indexOf(Math.max(...v)) === NUOVE[i].cifra),
                media(q.map(v => Math.max(...v))),
                media(q.map((v, i) => -log(v[NUOVE[i].cifra])))
            ];
        };
    for (const [temperatura, sicurezza, sorpresa] of [
        [0.5, 0.965, 0.202],
        [1, 0.906, 0.194],
        [2, 0.699, 0.434]
    ])
        vicini(a(temperatura), [189, sicurezza, sorpresa], 6e-4, `T = ${temperatura}`);
    vicino(a(0.7)[2], 0.179, 6e-4);
});

test('alberi: tagli, profondità, foreste e correzioni in fila', () => {
    const P = RACCOLTE.petali(),
        tutti = P.X.map((_, i) => i),
        sbagliati = (T, X, y) => conta(X, (x, i) => A.foglia(T, x).classe !== y[i]),
        senzaUno = d =>
            conta(tutti, i => {
                const T = A.cresci(P.X, P.y, { profondita: d, chi: tutti.filter(j => j !== i) });
                return A.foglia(T, P.X[i]).classe !== P.y[i];
            }),
        T = A.cresci(P.X, P.y, { profondita: 1 });
    assert.deepEqual([T.variabile, T.soglia], [1, 1.75]);
    assert.deepEqual(
        [T.si.conteggi, T.no.conteggi],
        [
            [49, 5],
            [1, 45]
        ]
    );
    const due = A.cresci(P.X, P.y, { profondita: 2 });
    assert.deepEqual(
        [due.si.variabile, due.si.soglia, due.si.si.conteggi, due.si.no.conteggi],
        [0, 4.95, [47, 1], [2, 4]]
    );
    assert.equal(sbagliati(A.cresci(P.X, P.y, { profondita: 3 }), P.X, P.y), 2);
    assert.deepEqual([senzaUno(1), senzaUno(3)], [7, 9]);

    const L = RACCOLTE.lune(),
        foresta = quante => {
            const F = A.foresta(L.X, L.y, { alberi: 100, quante, seme: 5 }),
                soli = F.alberi.map(a => sbagliati(a, L.nuovi.X, L.nuovi.y) / L.nuovi.X.length),
                insieme = conta(L.nuovi.X, (x, i) => {
                    const v = A.votiDi(F.alberi, x);
                    return +(v[1] > v[0]) !== L.nuovi.y[i];
                });
            return [media(soli), insieme / L.nuovi.X.length];
        };
    vicini([...foresta(2), ...foresta(1)], [0.176, 0.164, 0.183, 0.134], 6e-4);

    const [c] = esempi('alberi-ed-ensemble-4'),
        D = A.misure(c.curva, c.n, c.rumore, c.seme),
        N = A.misure(c.curva, 300, c.rumore, 700 + c.seme);
    for (const [quota, passo, minimo, alla] of [
        [1, 12, 0.114, 0.148],
        [0.3, 50, 0.098, 0.116],
        [0.1, 133, 0.101, 0.104],
        [0.05, 285, 0.102, 0.102]
    ]) {
        const S = A.spinta(D.x, D.y, { passi: 300, quota }),
            errori = Array.from({ length: 301 }, (_, k) => A.erroreDi(x => S.f(x, k), N.x, N.y));
        assert.equal(errori.indexOf(Math.min(...errori)), passo);
        vicini([errori[passo], errori[300]], [minimo, alla], 6e-4);
        if (quota === 0.3)
            vicino(
                A.erroreDi(x => S.f(x, 300), D.x, D.y),
                0.012,
                6e-4
            );
    }
});

test('margine: la strada, i suoi punti, il prezzo di un errore, le quattro perforazioni', () => {
    const [{ punti }] = esempi('metodi-kernel-1'),
        X = punti.flat(),
        y = punti.flatMap((g, k) => g.map(() => (k ? 1 : -1))),
        larga = senza => {
            const chi = X.map((_, i) => i).filter(i => i !== senza);
            return (
                2 *
                A.vettoriDiSupporto(
                    chi.map(i => X[i]),
                    chi.map(i => y[i]),
                    { C: 1e6, tolleranza: 1e-6 }
                ).margine
            );
        };
    // 5x + 4y = 22,6 e 37,8 sono i due bordi: la distanza si trova anche senza ottimizzare nulla
    vicino(larga(-1), 15.2 / sqrt(41), 1e-5);
    const quale = (a, b) => X.findIndex(p => p[0] === a && p[1] === b);
    vicini([larga(quale(5, 3.2)), larga(quale(2.6, 2.4)), larga(quale(3.4, 1.4))], [2.828, 2.404, 2.504], 6e-4);
    X.forEach((_, i) => assert.ok(larga(i) >= larga(-1) - 1e-6, 'togliere un punto non stringe mai la strada'));

    const D = RACCOLTE.petali();
    for (const [C, strada, supporto, errori] of [
        [0.1, 1.31, 50, 5],
        [1, 0.64, 24, 5],
        [10, 0.36, 15, 5],
        [100, 0.22, 12, 6]
    ]) {
        const M = impara(D, { C });
        vicino(2 * M.margine, strada, 0.006, `C = ${C}`);
        assert.deepEqual([M.supporto.length, M.sbagliati.length], [supporto, errori], `C = ${C}`);
    }

    const [g] = esempi('metodi-kernel-4'),
        processo = lunga =>
            A.processo(
                g.punti.map(p => p[0]),
                g.punti.map(p => p[1]),
                { lunga, alta: g.alta, rumore: g.rumore }
            ),
        fascia = (G, v) => [G.in(v).media, 1.96 * G.in(v).deviazione];
    vicini(fascia(processo(1.2), 2.5), [0.86, 0.39]);
    vicini(fascia(processo(1.2), 10), [0, 2.35], 0.05);
    for (const [lunga, m, d, credibile] of [
        [0.3, 0, 2.35, -5.3],
        [1.2, 0.14, 2, -4.88],
        [1.8, 0.23, 1.07, -4.65],
        [5, 0.66, 0.21, -19.8]
    ])
        vicini([...fascia(processo(lunga), 5), processo(lunga).credibile], [m, d, credibile], 0.051, `ℓ = ${lunga}`);
    assert.equal((68 * 67 * 66 * 65) / 24, 814385);
});

test('raggruppamento: partenze sfortunate, due campane di petali, fusioni e consigli', () => {
    const X = NUVOLE.tre(),
        prove = sparsi =>
            Array.from({ length: 200 }, (_, s) => A.kMedie(X, A.semina(X, 3, generatore(s + 1), { sparsi })).inerzia),
        buona = Math.min(...prove(true));
    vicino(buona, 112.6, 0.06);
    vicino(A.kMedieMigliore(NUVOLE.nessuno(), 1).inerzia, 402, 0.6);
    vicino(A.kMedieMigliore(NUVOLE.nessuno(), 3, { tentativi: 20, seme: 3 }).inerzia, 166, 0.6);

    assert.equal(
        conta(prove(false), v => v < buona + 0.1),
        180
    );
    assert.equal(
        conta(prove(true), v => v < buona + 0.1),
        198
    );
    const storte = prove(false).filter(v => v > buona + 0.1);
    vicini([Math.min(...storte), Math.max(...storte)], [392, 438], 0.6);

    const [m] = esempi('raggruppamento-2'),
        [a, b] = A.miscuglio(
            m.valori,
            m.inizio.map(v => ({ peso: 0.5, media: v, larga: 0.3 })),
            { giri: 2000, tolleranza: 1e-12 }
        ).at(-1).campane,
        densita = c => (c.peso / c.larga) * exp(-(((1.7 - c.media) / c.larga) ** 2) / 2);
    assert.deepEqual(
        m.valori,
        A.PETALI.flat()
            .map(p => p[1])
            .sort((u, v) => u - v)
    );
    vicino(densita(a) / (densita(a) + densita(b)), 0.32);
    vicini([a.media, b.media], [1.33, 2.03]);

    const gruppi = [
            { centro: [1.4, 1.5], larga: [0.4, 0.45], quanti: 6 },
            { centro: [4.6, 1.6], larga: [0.45, 0.4], quanti: 6 },
            { centro: [3, 4.8], larga: [0.5, 0.4], quanti: 6 }
        ],
        Y = [...A.macchie(gruppi, 12).flat(), [2.5, 1.5], [3.3, 1.7]],
        ultime = legame =>
            A.fusioni(Y, legame)
                .slice(-2)
                .map(f => f.altezza);
    vicini([...ultime('singolo'), ...ultime('completo')], [0.95, 2.58, 3.89, 5.03]);
    for (const [nome, sagome, scarti] of [
        ['tre', [0.47, 0.66, 0.55], [0.11, 0.15, 0.95, 0.72]],
        ['nessuno', [0.38, 0.35, 0.37], [0.52, 0.54, 0.37, 0.27]]
    ]) {
        const P = NUVOLE[nome]();
        vicini(
            [2, 3, 4].map(k => A.sagoma(P, A.kMedieMigliore(P, k, { tentativi: 8, seme: 3 }).gruppi).media),
            sagome
        );
        vicini(
            A.scartoDalCaso(P, 7, { riferimenti: 20, seme: 1 })
                .slice(0, 4)
                .map(v => v.scarto),
            scarti
        );
    }
});

test('componenti principali: petali, vini e cifre', () => {
    const M = A.componenti(A.PETALI.flat()),
        [u] = M.assi,
        segno = Math.sign(u[0]);
    vicini(
        [segno * u[0], segno * u[1], (Math.atan2(u[1], u[0]) * 180) / Math.PI, M.quote[0]],
        [0.91, 0.42, 24.5, 0.94],
        0.05
    );
    vicino(M.valori[0] + M.valori[1], 0.862, 6e-4);
    vicino(sqrt((M.valori[0] * M.valori[1]) / (100 * (M.valori[0] - M.valori[1]) ** 2)), 0.026, 6e-4);
    const S = A.covarianze(A.PETALI.flat());
    vicini([S[0][1] / S[0][0], S[1][1] / S[0][1], u[1] / u[0]], [0.42, 0.62, 0.46]);

    const W = A.componenti(V.VINI, { pari: true });
    vicini(W.valori.slice(0, 5), [4.71, 2.5, 1.45, 0.92, 0.85]);
    vicini(A.dalCaso(V.VINI).slice(0, 5), [1.58, 1.43, 1.34, 1.23, 1.17], 0.01);
    vicino(A.componenti(V.VINI).quote[0], 0.998, 6e-4);
    vicino(W.scale[12], 315, 0.6);

    const C = A.componenti(IMPARATE.map(c => c.toni));
    let raccolta = 0;
    const cumulo = C.quote.map(q => (raccolta += q));
    vicini(
        [2, 5, 10, 20, 40].map(k => cumulo[k - 1]),
        [0.285, 0.545, 0.741, 0.902, 0.99],
        6e-4
    );
    const riconosciute = k => {
        const noti = IMPARATE.map(c => A.punteggiIn(C, c.toni).slice(0, k));
        return conta(NUOVE, c => {
            const p = A.punteggiIn(C, c.toni).slice(0, k),
                d = noti.map(q => A.distanza(p, q));
            return IMPARATE[d.indexOf(Math.min(...d))].cifra === c.cifra;
        });
    };
    assert.deepEqual([2, 5, 10, 20].map(riconosciute), [111, 173, 193, 195]);

    const [striscia] = esempi('analisi-delle-componenti-principali-4'),
        R = A.rotolo(striscia.quanti, 0.03, 1),
        ordine = v =>
            Math.abs(
                A.ordineComune(
                    v,
                    R.map((_, i) => i)
                )
            );
    vicini(
        [3, 4, 5, 6, 7, 10].map(v => ordine(A.distendi(R, v).posti)),
        [1, 1, 1, 1, 0.71, 0.53]
    );
    vicino(ordine(A.componenti(R).punteggi.map(p => p[0])), 0.61);
});

test('reti bayesiane: il giardino, le due telefonate, la cura imposta e quella osservata', () => {
    const [G, L, C] = [RETI.giardino(), RETI.allarme(), RETI.cura()],
        p = (rete, nome, noti = {}) => A.elencando(rete, nome, noti)[1];
    for (const [noti, pioggia, irrigatore] of [
        [{}, 0.34, 0.31],
        [{ E: 1 }, 0.58, 0.51],
        [{ E: 1, S: 1 }, 0.96, 0.2]
    ])
        vicini([p(G, 'P', noti), p(G, 'I', noti)], [pioggia, irrigatore]);
    vicino(p(G, 'P', { E: 1, I: 1 }), 0.2);
    vicino(p(L, 'L', { V: 1, C: 1 }), 0.4657, 6e-4);
    // le due telefonate, sommando a mano sulle quattro notti possibili
    const chiama = a => a * 0.85 * 0.7 + (1 - a) * 0.03 * 0.01,
        insieme = l => 0.1 * chiama(l ? 0.97 : 0.2) + 0.9 * chiama(l ? 0.95 : 0.002);
    vicino(0.02 * insieme(1) + 0.98 * insieme(0), 0.024, 6e-4);
    vicino((0.02 * insieme(1)) / (0.02 * insieme(1) + 0.98 * insieme(0)), p(L, 'L', { V: 1, C: 1 }), 1e-9);
    const estrai = modo => A.estraendo(L, 'L', { V: 1, C: 1 }, { modo, quante: 30000, seme: 4 });
    vicini(
        ['scarta', 'pesa', 'cambia'].map(m => estrai(m).stime.at(-1)[1]),
        [0.492, 0.454, 0.471],
        6e-4
    );
    assert.equal(estrai('scarta').tenuti, 723);
    vicino(estrai('pesa').efficaci, 1258, 1);
    vicini(
        [1, 0].flatMap(t => [p(C, 'R', { T: t }), p(A.intervieni(C, 'T', t), 'R')]),
        [0.54, 0.675, 0.7, 0.55],
        1e-9
    );
    assert.equal(40 * 2 ** 3, 320);
    assert.equal(modello({ sei: 0.5, cambio: 0.08 }).inizio.length, 2);
});
