// Le lezioni di statistica (3.13.0): ogni laboratorio si apre con dati sensati, e i numeri detti nel testo tornano, ricalcolati
// con il motore oppure con un conto diverso scritto qui.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as S from '../../src/frontiera/statistica.js';
import { DI_STATISTICA, REGOLE } from './aiuti-statistica.mjs';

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
    { exp, log, sqrt } = Math;

/** Le configurazioni che un laboratorio apre, una per scelta: ciò che cambia da una all'altra non si eredita, come in
 * quadro.js. */
function varianti(c) {
    const scelte = (c.scelte || []).filter(s => typeof s === 'object'),
        proprie = new Set(scelte.flatMap(Object.keys)),
        comune = Object.fromEntries(Object.entries(c).filter(([voce]) => !proprie.has(voce)));
    return scelte.length ? scelte.map(s => ({ ...comune, ...s })) : [c];
}
/** Le scelte del laboratorio di una lezione. */
const esempi = (lezione, quale = 0) =>
    varianti(JSON.parse([...testo(`${lezione}.md`).matchAll(LABORATORIO)][quale][2]));
function* tutte() {
    for (const c of cartelle)
        for (const f of fs.readdirSync(c).filter(f => f.endsWith('.md')))
            for (const [, id, riga] of testo(f, c).matchAll(LABORATORIO))
                if (DI_STATISTICA.includes(id)) for (const v of varianti(JSON.parse(riga))) yield { f, id, v };
}
const xy = coppie => [0, 1].map(k => coppie.map(p => p[k])),
    adatta = (x, y) => S.adatta(S.colonneDi(x), y);

test('i laboratori di statistica si aprono con ogni loro configurazione, nelle due lingue', () => {
    let quanti = 0;
    for (const { f, id, v } of tutte())
        try {
            REGOLE[id](v);
            quanti++;
        } catch (errore) {
            assert.fail(`${f}, ${id} ${JSON.stringify(v).slice(0, 160)}: ${errore.message}`);
        }
    assert.equal(quanti, 92);
});

test('descrivere: tre sportelli, tre famiglie di animali, quaranta attese, quattro nuvole di punti', () => {
    const [A, B, C] = esempi('statistica-descrittiva-1').map(c => c.valori);
    for (const [v, mediana, deviazione] of [
        [A, 10, 1.15],
        [B, 5, 14.56],
        [C, 10, 7.53]
    ])
        vicini([S.media(v), S.mediana(v), S.deviazione(v)], [10, mediana, deviazione]);
    const carnivori = esempi('statistica-descrittiva-2')[0].gruppi[1].valori;
    vicini(
        [0.25, 0.5, 0.75].map(p => S.quantileDi(carnivori, p)),
        [4.5, 23, 152.5]
    );
    vicini([S.media(carnivori), exp(S.media(carnivori.map(log)))], [115, 13.4], 0.05);
    const w = esempi('statistica-descrittiva-3')[0].valori;
    vicini([S.media(w), S.quantileDi(w, 0.25), S.quantileDi(w, 0.75)], [69.55, 54.75, 80]);
    vicini([S.larghezza(w), S.finestra(w)], [14.8, 5.9], 0.05);
    assert.deepEqual(
        S.istogramma(w, 10, 0).map(c => c.quanti),
        [3, 10, 4, 12, 10, 1]
    );
    for (const { coppie } of esempi('statistica-descrittiva-4').slice(0, 4)) {
        const [x, y] = xy(coppie);
        vicini([S.media(x), S.media(y), S.correlazione(x, y)], [9, 7.5, 0.816]);
        vicini(S.retta(x, y), [3, 0.5]);
    }
});

test('stimare: numeri di serie, varianze, lampade ancora accese, opinioni che imparano', () => {
    // la legge del più grande fra quattro numeri di serie, contata senza simulare
    const scelte = S.scelteDi(100, 4),
        legge = Array.from({ length: 97 }, (_, k) => [k + 4, S.scelteDi(k + 3, 3) / scelte]),
        attesa = f => S.somma(legge.map(([m, p]) => p * f(m)));
    vicino(attesa(m => m) - 100, -19.2, 0.01, 'distorsione del massimo');
    vicini(
        [attesa(m => (m - 100) ** 2), attesa(m => (1.25 * m - 1 - 100) ** 2), (101 * 96) / 12].map(sqrt),
        [25, 20.1, 28.4],
        0.05
    );
    vicino(
        attesa(m => 1.25 * m - 1),
        100,
        1e-9,
        'il massimo allargato è centrato'
    );
    vicini([(101 * 96) / 24, (101 * 84) / 288].map(sqrt), [20.1, 5.4], 0.05);
    // la varianza divisa per n, per n − 1 e per n + 1: errore quadratico, con cinque dati normali
    const errore = k => (2 * 4 + 16) / k ** 2 - 8 / k + 1;
    vicini([4, 5, 6].map(errore), [0.5, 0.36, 1 / 3], 1e-9);
    vicini([5, 4].map(errore).map(sqrt), [0.6, 0.707]);
    const [moneta, lampade, arrivi] = esempi('stima-3');
    vicini(S.credibili('moneta', moneta.dati), [0.39, 0.92]);
    vicini(
        S.credibili(
            'moneta',
            [1, 2, 3, 4].flatMap(() => moneta.dati)
        ),
        [0.55, 0.83]
    );
    vicino(S.MODELLI.attese.stima(lampade.dati), 46 / 6, 1e-9);
    vicini(S.credibili('attese', lampade.dati), [3.8, 19.3], 0.05);
    vicino(S.erroreDaInformazione('attese', 46 / 6, 6), 3.1, 0.05);
    assert.equal(S.media(arrivi.dati), 3);
    vicini(
        [12, 12].map((t, k) => exp(-t / [3.78, 19.3][k])),
        [0.04, 0.54]
    );
    vicini(
        esempi('stima-4').map(c => S.aggiorna(c.prima, c.successi, c.prove).media),
        [0.8, 0.846, 0.909, 0.54]
    );
    vicini([S.aggiorna([1, 1], 7, 10).media, S.aggiorna([20, 20], 70, 100).media], [0.667, 0.643]);
    const quote = (p, q) => 2 * Math.abs(Math.asin(sqrt(p)) - Math.asin(sqrt(q)));
    vicini([quote(0.5, 0.6), quote(0.01, 0.11)], [0.2, 0.48]);
    vicini([(10 * 1000 + 22 * 500) / 1500, (10 * 1000 + 14 * 10000) / 11000], [14, 13.6], 0.05);
});

test('intervalli: tragitto, sonno, quote, differenze, ricampionamento, studi uniti', () => {
    const tragitto = [31, 28, 34, 30, 27, 33, 29, 36],
        sonno = [1.2, 2.4, 1.3, 1.3, 0, 1, 1.8, 0.8, 4.6, 1.4];
    vicini(S.intervalloMedia(tragitto), [28.4, 33.6], 0.05);
    vicini(S.intervalloPrevisione(tragitto), [23.2, 38.8], 0.05);
    vicini(S.intervalloMedia(sonno), [0.7, 2.46]);
    vicini(S.intervalloDeviazione(sonno), [0.85, 2.25]);
    vicini(S.intervalloPrevisione(sonno), [-1.3, 4.5], 0.05);
    vicini(
        [2, 4, 8, 20, 100].map(n => S.tDi(0.95, n - 1)),
        [12.71, 3.18, 2.36, 2.09, 1.98]
    );
    vicini(
        [2, 4, 8, 20, 100].map(n => 2 * S.student.F(1.96, n - 1) - 1),
        [0.7, 0.86, 0.91, 0.94, 0.95]
    );
    vicini([0.8, 0.9, 0.95, 0.99, 0.999].map(S.zDi), [1.28, 1.645, 1.96, 2.576, 3.29]);
    vicino(2 * S.normale.F(1.96 / Math.SQRT2) - 1, 0.834, 1e-3, 'una replica dentro l’intervallo');
    for (const [k, n, semplice, wilson, esatto] of [
        [0, 20, [0, 0], [0, 0.16], [0, 0.17]],
        [18, 20, [0.77, 1.03], [0.7, 0.97], [0.68, 0.99]],
        [520, 1000, [0.489, 0.551], [0.489, 0.551], [0.489, 0.551]]
    ]) {
        vicini(S.QUOTE.semplice(k, n), semplice);
        vicini(S.QUOTE.wilson(k, n), wilson);
        vicini(S.QUOTE.esatto(k, n), esatto);
    }
    vicini(
        [S.copertura('semplice', 20, 0.1), S.copertura('semplice', 10, 0.1), S.copertura('wilson', 20, 0.1)],
        [0.88, 0.65, 0.96]
    );
    const [prime, seconde] = [
        [0.7, -1.6, -0.2, -1.2, -0.1, 3.4, 3.7, 0.8, 0, 2],
        [1.9, 0.8, 1.1, 0.1, -0.1, 4.4, 5.5, 1.6, 4.6, 3.4]
    ];
    vicini(S.differenza(seconde, prime).intervallo, [-0.2, 3.4], 0.05);
    vicini(
        seconde.map((v, i) => v - prime[i]),
        sonno,
        1e-9
    );
    const { valori } = esempi('intervalli-di-confidenza-3', 1)[0];
    vicini([S.media(valori), S.mediana(valori), S.deviazione(valori)], [16.4, 10, 16.75]);
    const R = S.ricampiona(valori, S.mediana, { quante: 20000 });
    vicino(R.errore, 3.6, 0.1);
    assert.deepEqual(R.intervallo, [7, 20.5]);
    const [concordi, discordi] = esempi('intervalli-di-confidenza-4').map(c => c.studi);
    vicini(S.unisci(concordi).intervallo, [-3.1, -0.85]);
    assert.equal(concordi.filter(s => Math.abs(s.stima) > 1.96 * s.errore).length, 1);
    vicini(S.unisci(discordi).intervallo, [-3.4, -1.4], 0.05);
    vicini(S.unisci(discordi, { fra: true }).intervallo, [-5.5, 0], 0.05);
    vicino(S.unisci(discordi).Q, 28.7, 0.05);
    vicini(
        [(0.89 - 0.0009) / 1000, (0.73 - 0.0009) / 2000].map(v => 196 * sqrt(v)),
        [5.8, 3.7],
        0.05
    );
});

test('verificare: tazze, piante, potenza, Titanic, piselli, mais, molte prove', () => {
    const { gruppi } = esempi('test-di-ipotesi-1')[0],
        R = S.rimescola(...gruppi);
    assert.deepEqual([R.estreme, R.differenze.length], [16, 252]);
    assert.deepEqual(
        [0, 1, 2, 3, 4].map(k => S.scelteDi(4, k) * S.scelteDi(4, 4 - k)),
        [1, 16, 36, 16, 1]
    );
    vicino(2 * S.codaBinomiale(15, 20, 0.5), 0.041, 5e-4);
    vicino(S.STUDENT.uno([1.2, 2.4, 1.3, 1.3, 0, 1, 1.8, 0.8, 4.6, 1.4]).p, 0.0028, 5e-5);
    const forza = (effetto, n) => S.potenza({ effetto, n }).potenza;
    vicini([forza(0.5, 20), forza(0.2, 20), forza(0.6, 25)], [0.61, 0.15, 0.85]);
    assert.deepEqual(
        [0.2, 0.5, 0.8].map(effetto => S.numerosita({ effetto })),
        [197, 32, 13]
    );
    const [titanic, cure] = esempi('test-di-ipotesi-3').map(c => S.tabella(c.T));
    assert.deepEqual([titanic.totale, ...titanic.colonne], [2201, 711, 1490]);
    vicini([titanic.X, titanic.parti[0][0], titanic.attesi[0][0]], [190.4, 91.5, 105], 0.05);
    vicini(
        [
            cure.X,
            cure.p,
            S.tabella([
                [300, 200],
                [180, 320]
            ]).X
        ],
        [5.77, 0.016, 57.7],
        0.05
    );
    vicino(S.adattamento([315, 108, 101, 32], [9 / 16, 3 / 16, 3 / 16, 1 / 16]).X, 0.47, 5e-3);
    assert.ok(S.chi.F(41.6, 84) < 1e-4, 'l’accordo di Mendel');
    const mais = [6.125, -8.375, 1, 2, 0.75, 2.875, 3.5, 5.125, 1.75, 3.625, 7, 3, 9.375, 7.5, -6];
    vicini([S.media(mais), S.deviazione(mais), S.STUDENT.uno(mais).p], [2.62, 4.72, 0.05]);
    vicino(2 * S.codaBinomiale(13, 15, 0.5), 0.0074, 5e-5);
    assert.equal(S.segnati(mais).W, 96);
    vicino(S.segnati(mais).p, 0.041, 5e-4);
    vicini(
        [5.99, 7.81, 11.07].map((x, k) => 1 - S.chi.F(x, [2, 3, 5][k])),
        [0.05, 0.05, 0.05],
        1e-3
    );
    const quanti = p => Object.values(S.correggi(p)).map(v => v.length);
    assert.deepEqual(quanti([0.001, 0.008, 0.012, 0.03, 0.04, 0.2, 0.35, 0.5, 0.7, 0.9]), [5, 1, 1, 3]);
    assert.deepEqual(quanti([0.003, 0.012, 0.021, 0.04, 0.3]), [4, 1, 2, 4]);
    vicini(
        [0.8, 0.2].map(potenza => S.affidabili({ vere: 0.1, potenza, alfa: 0.05 })),
        [0.64, 0.31]
    );
    vicini(
        [100, 10, 1].map(passo => S.sbirciare({ n: 100, passo, quante: 6000 })),
        [0.05, 0.2, 0.37],
        0.02
    );
    vicino(S.codaBinomiale(13, 100, 0.05), 0.0015, 5e-5);
});

test('regressione: geyser, cinque punti, due campi, un punto che comanda, otto pianeti', () => {
    const [x, y] = xy(esempi('regressione-1')[0].coppie),
        M = adatta(x, y);
    vicini(M.b, [33.2, 11.03], 0.05);
    vicini([M.errori[1], M.t[1], M.s], [0.755, 14.6, 5.4], 0.05);
    const passo = S.tDi(0.95, 38) * M.errori[1];
    vicini([M.b[1] - passo, M.b[1] + passo], [9.5, 12.6], 0.05);
    for (const [dove, attesa, media, dato] of [
        [2, 55.3, 2.6, 11.3],
        [3, 66.3, 1.8, 11.1],
        [4.5, 82.8, 2.5, 11.2],
        [8, 121.4, 7.4, 13.2]
    ]) {
        const F = S.fascia(M, [1, dove]);
        vicini([F.y, F.media, F.dato], [attesa, media, dato], 0.06);
    }
    const fuori = x.filter((v, i) => Math.abs(y[i] - S.fascia(M, [1, v]).y) > S.fascia(M, [1, v]).dato);
    assert.deepEqual(fuori, [3.6]);
    const C = adatta([1, 2, 3, 4, 5], [2, 4, 5, 4, 5]);
    vicini([...C.b, C.errori[1], C.R2, C.F], [2.2, 0.6, 0.283, 0.6, 4.5]);
    const campi = esempi('regressione-3')[0].gruppi,
        dati = campi.flatMap((g, k) => g.coppie.map(([a, b]) => [a, k, b])),
        r = dati.map(d => d[2]);
    const sola = S.adatta(
            dati.map(([a]) => [1, a]),
            r
        ),
        doppia = S.adatta(
            dati.map(([a, k]) => [1, a, k]),
            r
        ),
        libera = S.adatta(
            dati.map(([a, k]) => [1, a, k, a * k]),
            r
        );
    vicini(doppia.b, [5.49, 0.63, -6.46]);
    vicini([sola.b[1], doppia.b[1] + doppia.b[2] / 6], [-0.45, -0.45]);
    vicini([sola.s, doppia.s, libera.s, libera.b[3]], [2.1, 0.14, 0.15, 0.02], 0.02);
    vicino(S.tDi(0.95, 6) * libera.errori[3], 0.17);
    const [px, py] = xy(esempi('regressione-4')[0].coppie),
        P = adatta(px, py),
        senza = adatta(px.slice(0, 5), py.slice(0, 5));
    vicini(P.residui, [-1.5, -0.8, 0.4, 0.8, 2, -1], 0.06);
    vicini([P.b[1], P.leve[5], P.cook[5], ...senza.b], [0.13, 0.89, 16.4, 1.05, 0.99], 0.01);
    vicini([P.residui[5] / (1 - P.leve[5]), py[5] - senza.b[0] - 12 * senza.b[1]], [-8.93, -8.93]);
    const d = [0.387, 0.723, 1, 1.524, 5.203, 9.537, 19.19, 30.07],
        anno = [0.2408, 0.6152, 1, 1.8808, 11.862, 29.447, 84.017, 164.79],
        K = adatta(d.map(log), anno.map(log));
    vicini([K.b[1], K.errori[1]], [1.4998, 0.0001], 1e-4);
});

test('varianza e ranghi: piante, denti, forni, posti in fila', () => {
    const { gruppi } = esempi('anova-e-test-non-parametrici-1')[0],
        A = S.anova(gruppi);
    vicini([...A.medie, A.fra.sq, A.dentro.sq, A.fra.F, A.fra.p], [5.03, 4.66, 5.53, 3.77, 10.49, 4.85, 0.016]);
    vicini(
        S.coppie(gruppi).map(c => c.corretto),
        [0.194, 0.175, 0.013],
        1e-3
    );
    const soglia = (a, b) => S.quantile(t => S.effe.F(t, a, b), 0.95, [0, 20]);
    vicini(
        [soglia(2, 27), soglia(2, 6), soglia(3, 16), soglia(3, 20), soglia(4, 35), soglia(2, 33), soglia(2, 117)],
        [3.35, 5.14, 3.24, 3.1, 2.64, 3.28, 3.07]
    );
    vicini(
        [
            S.anova([
                [4, 5, 6],
                [7, 8, 9],
                [7, 9, 11]
            ]).fra.F,
            S.anova([
                [4, 5, 6],
                [7, 8, 9]
            ]).fra.F
        ],
        [6.5, 13.5]
    );
    const D = S.dueFattori(esempi('anova-e-test-non-parametrici-3')[0].C);
    vicini([D.A.sq, D.B.sq, D.AB.sq, D.resto.sq], [205.4, 2426.4, 108.3, 712.1], 0.06);
    vicini([D.A.F, D.B.F, D.AB.F, D.AB.p], [15.6, 92, 4.1, 0.022], 0.05);
    vicini(
        D.celle[0].map((m, j) => m - D.celle[1][j]),
        [5.3, 5.9, -0.1],
        0.06
    );
    const forni = [
            [9.1, 10.2, 11],
            [7.3, 8.1, 9.3],
            [11.8, 12.6, 13.9],
            [8.2, 9.6, 10.1]
        ],
        B = S.blocchi(forni);
    vicini([B.trattamenti.F, B.blocchi.sq, B.resto.sq], [102.5, 33.7, 0.23], 0.06);
    vicino(S.anova([0, 1, 2].map(j => forni.map(f => f[j]))).fra.F, 1, 0.05);
    const E = S.dueFattori([
        [
            [8, 10, 12],
            [11, 13, 15]
        ],
        [
            [9, 11, 13],
            [20, 22, 24]
        ]
    ]);
    vicini([E.A.F, E.B.F, E.AB.F], [18.75, 36.75, 12], 1e-9);
    const [primo, secondo] = esempi('anova-e-test-non-parametrici-4')[0].gruppi,
        lontano = [...secondo.slice(0, 4), 60];
    assert.equal(S.mannWhitney(primo, secondo).U, 3);
    vicini(
        [secondo, lontano].map(v => S.mannWhitney(primo, v).p),
        [14 / 252, 14 / 252],
        1e-9
    );
    vicini(
        [secondo, lontano].map(v => S.STUDENT.gruppi(primo, v).p),
        [0.055, 0.29]
    );
    vicino(S.segnati([1.2, -0.4, 2.1, 0.9, 3, 0.7]).p, 0.0625, 1e-9);
    vicino(S.spearman([1, 2, 3, 4, 5], [2, 1, 4, 3, 5]).rho, 0.8, 1e-9);
});

test('serie: gas, memoria, passeggeri, coppie senza legame', () => {
    const gas = esempi('serie-temporali-1')[0].valori,
        G = S.scomponi(gas, 4),
        resto = G.resto.filter(v => v !== null);
    vicini(G.ciclo, [45.1, 10.9, -43.4, -12.6], 0.05);
    vicino(S.deviazione(resto), 4.4, 0.05);
    vicini([gas[29] - G.ciclo[1], gas[30] - G.ciclo[2]], [165.2, 155.5], 0.05);
    vicini(S.mobile([10, 14, 8, 12, 14, 18, 12, 16], 4).slice(2, 6), [11.5, 12.5, 13.5, 14.5], 1e-9);
    vicini([S.valgono(120, 0.8), S.valgono(400, 0.6), S.valgono(400, -0.6)], [13.3, 100, 1600], 0.05);
    const a = S.autocorrelazione([1, 3, 5, 3, 1, 3, 5, 3], 4);
    vicini([a[1], a[2], a[4]], [0, -0.75, 0.5], 1e-9);
    // un intervallo che ignora la memoria mantiene la promessa meno di una volta su due
    let presi = 0;
    for (let seme = 1; seme <= 2000; seme++) {
        const [da, fino] = S.intervalloMedia(S.genera({ memoria: 0.8, n: 120, seme: seme + 9000 }));
        presi += da <= 0 && fino >= 0;
    }
    vicino(presi / 2000, 0.47, 0.03);
    const { valori, periodo, inizio } = esempi('serie-temporali-3')[0],
        errore = metodo => S.mettiAllaProva(metodo, valori, inizio, { periodo, alfa: 0.5 }).errore;
    vicini(['ultimo', 'stesso', 'media', 'stagioni'].map(errore), [15.5, 28.4, 45.5, 9.1], 0.05);
    const C = S.continua({ deriva: 0, memoria: 0.8, scossa: 1 }, 4, 10);
    vicini([C[0].y, C[0].raggio, C[1].y, C[1].raggio, C[9].y, C[9].raggio], [3.2, 1.96, 2.56, 2.51, 0.43, 3.25]);
    const falsi = (memoria, n, voce = 'r') => {
        const V = S.senzaLegame({ memoria, n, quante: 3000, seme: 3 });
        return V.filter(v => S.pIngenuo(v[voce], n) < 0.05).length / V.length;
    };
    vicini([falsi(1, 100), falsi(1, 300), falsi(1, 100, 'variazioni')], [0.76, 0.86, 0.05], 0.025);
    vicini([falsi(0.5, 100), falsi(0.8, 100), falsi(0.9, 100)], [0.13, 0.36, 0.5], 0.03);
    vicino((100 * (1 - 0.81)) / (1 + 0.81), 10.5, 0.05);
});
