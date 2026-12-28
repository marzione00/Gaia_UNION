// Le lezioni di reti neurali (3.15.0): ogni laboratorio si apre con dati sensati, e i numeri detti nel testo tornano,
// ricalcolati con il motore oppure con un conto diverso scritto qui.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as N from '../../src/frontiera/neurali.js';
import { morbide } from '../../src/frontiera/apprendimento.js';
import { NUOVE } from '../../src/frontiera/apprendimento/cifre.js';
import { allenata } from '../../src/frontiera/laboratori/agenti/asta.js';
import { confronto } from '../../src/frontiera/laboratori/agenti/leve.js';
import { PRECIPIZIO } from '../../src/frontiera/laboratori/agenti/tentativi.js';
import { testa } from '../../src/frontiera/laboratori/attenzione/confronto.js';
import { sequenza } from '../../src/frontiera/laboratori/attenzione/motivo.js';
import { dividi } from '../../src/frontiera/laboratori/attenzione/testo.js';
import { cifra, IMMAGINI } from '../../src/frontiera/laboratori/filtri/foglio.js';
import { GIUSTE } from '../../src/frontiera/laboratori/filtri/sposta.js';
import { ESEMPI } from '../../src/frontiera/laboratori/genera/diffusione.js';
import { chiedi } from '../../src/frontiera/laboratori/genera/guida.js';
import { giudica } from '../../src/frontiera/laboratori/lente/importa.js';
import { RESTANO, ritocca } from '../../src/frontiera/laboratori/lente/inganno.js';
import { merito } from '../../src/frontiera/laboratori/lente/merito.js';
import { CONTI } from '../../src/frontiera/laboratori/neuroni/grafo.js';
import { RACCOLTE } from '../../src/frontiera/laboratori/zone.js';
import { generatore } from '../../src/frontiera/probabilita.js';
import { completa, DI_NEURALI, REGOLE } from './aiuti-neurali.mjs';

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
    media = v => v.reduce((a, b) => a + b, 0) / v.length,
    quante = f => NUOVE.filter((c, i) => f(cifra(i), c.cifra, i)).length;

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

test('i laboratori di reti neurali si aprono con ogni loro configurazione, nelle due lingue', () => {
    let blocchi = 0;
    for (const c of cartelle)
        for (const f of fs.readdirSync(c).filter(f => f.endsWith('.md')))
            for (const [, id, riga] of testo(f, c).matchAll(LABORATORIO)) {
                if (!DI_NEURALI.includes(id)) continue;
                blocchi++;
                for (const v of varianti(JSON.parse(riga)))
                    try {
                        REGOLE[id](v);
                    } catch (errore) {
                        assert.fail(`${f}, ${id} ${JSON.stringify(v).slice(0, 160)}: ${errore.message}`);
                    }
            }
    assert.equal(blocchi, 2 * 28);
});

test('neuroni: la rete che chiude l’anello, le derivate di un conto, la valle, gli strati in fila', () => {
    const [anello] = esempi('gradiente-e-retropropagazione-1'),
        sbagli = neuroni => {
            const D = RACCOLTE[anello.dati](),
                rete = N.reteDensa([2, neuroni, 1], { attivazione: anello.attivazione, seme: anello.seme });
            N.allena(rete, D.X, D.y, { passo: anello.passo }).avanza(400);
            const male = (X, y) => X.filter((x, i) => +(N.uscite(rete, x)[0] > 0) !== y[i]).length;
            return [male(D.X, D.y), male(D.nuovi.X, D.nuovi.y) / D.nuovi.y.length, D.y.length];
        };
    const [visti, nuovi, tutti] = sbagli(3);
    assert.deepEqual([visti, tutti], [0, 90]);
    vicino(nuovi, 0.041, 6e-4);
    vicino(sbagli(2)[1], 0.174, 6e-4);

    const p = 1 / (1 + Math.exp(-1)),
        d = 2 * p * p * (1 - p);
    vicini([2 * d, d], [0.575, 0.287], 6e-4, 'neurone logistico');
    assert.deepEqual(Object.keys(CONTI), ['neurone', 'doppio', 'strati']);

    const [semplice, inerzia] = esempi('gradiente-e-retropropagazione-3'),
        arrivo = c => {
            const alte = N.scendi(N.VALLE.g, c.da, {
                moto: c.moto,
                passo: c.passo,
                passi: 400,
                beta: c.memoria
            }).map(N.VALLE.f);
            return alte.findLastIndex(v => v >= 1e-3) + 1;
        };
    assert.deepEqual([arrivo(semplice), arrivo(inerzia)], [223, 45]);

    const primo = o => N.attraversa({ strati: 30, seme: 1, ...o }).indietro[0];
    vicini([primo({ scala: 1 }), primo({ scala: 0.8 })], [0.16, 0.0007], 0.005);
    vicino(primo({ scala: 0.5 }) * 1e10, 8, 0.5);
    vicino(Math.log10(primo({ attivazione: 'sigmoide', scala: 1 })), -19, 0.5);
});

test('filtri: i bordi di un quadrato, le tabelle scritte nel disegno, le mappe che contano', () => {
    const mappa = N.scorri(IMMAGINI.quadrato(), N.FILTRI.verticali, {}).flat();
    vicini([Math.max(...mappa), Math.min(...mappa)], [4, -4], 1e-12);
    const obliqua = f => Math.max(...N.scorri(IMMAGINI.obliqua(), N.FILTRI[f], {}).flat().map(Math.abs));
    vicini([obliqua('verticali'), obliqua('orizzontali')], [3, 3], 1e-12);

    const densa = (x, dx, dy) => N.vince(N.uscite(N.reteDelFoglio(), N.posa(x, dx, dy).flat())),
        filtri = (x, dx, dy) => N.vince(N.guardaFoglio(N.posa(x, dx, dy)).punteggi),
        rifatta = chi =>
            [-2, -1, 0, 1, 2].map(dy => [-2, -1, 0, 1, 2].map(dx => quante((x, vera) => chi(x, dx, dy) === vera)));
    assert.deepEqual({ densa: rifatta(densa), filtri: rifatta(filtri) }, GIUSTE);

    const { fine } = N.reteDeiFiltri(),
        massimi = NUOVE.map((_, i) => Array.from(N.guardaFoglio(N.posa(cifra(i))).massimi)),
        senza = spente =>
            massimi.filter((v, i) => {
                const tenuti = v.map((t, k) => (spente.includes(k) ? 0 : t));
                return N.vince(N.uscite({ strati: [fine], attivazione: 'lineare' }, tenuti)) === NUOVE[i].cifra;
            }).length,
        una = Array.from({ length: 20 }, (_, k) => senza([k]));
    // cinque mappe scelte una dopo l'altra, ogni volta quella che fa il danno maggiore
    const via = [];
    for (let giro = 0; giro < 5; giro++) {
        const resta = una.map((_, k) => (via.includes(k) ? Infinity : senza([...via, k])));
        via.push(resta.indexOf(Math.min(...resta)));
    }
    assert.deepEqual([senza([]), Math.min(...una), Math.max(...una)], [189, 125, 191]);
    // nel disegno le mappe si contano da uno
    assert.deepEqual([una.indexOf(125) + 1, una.indexOf(191) + 1], [2, 12]);
    assert.equal(senza(via), 23);
});

test('parole: fusioni, contesti, perplessità sul testo tenuto da parte, nelle due lingue', () => {
    const leggi = u => dividi(fs.readFileSync(new URL(u, import.meta.url), 'utf8')),
        attesi = {
            '../../content/frontiera/testi/statistica.md': {
                pezzi: [5.4, 3.2, 2.1],
                nuovi: [343, 365, 372],
                visti: [29, 5.3, 2.5],
                maiVisti: [0.15, 0.59, 0.88]
            },
            '../../lingue/en/contenuti/frontiera/testi/statistica.md': {
                pezzi: [5.2, 3.1, 2.1],
                nuovi: [263, 275, 283],
                visti: [29, 6.1, 2.6],
                maiVisti: [0.12, 0.54, 0.84]
            }
        };
    for (const [dove, atteso] of Object.entries(attesi)) {
        const { visto, nuovo } = leggi(dove),
            F = N.fondi(visto, 400),
            P = N.parole(nuovo),
            distinte = new Map();
        for (const p of P) distinte.set(p, (distinte.get(p) ?? 0) + 1);
        const pezzi = k => [...distinte].reduce((s, [p, n]) => s + n * N.taglia(p, F.slice(0, k)).length, 0) / P.length;
        vicini([pezzi(0), pezzi(60), pezzi(400)], atteso.pezzi, 0.051, dove);
        assert.ok(F[0].quante > 3000 && F[59].quante < 200, dove);
        for (const c of [1, 2, 3]) {
            const M = N.seguiti(visto, c + 1);
            vicino(N.perplessita(M, P), atteso.nuovi[c - 1], 0.51, `${dove}, nuovo ${c}`);
            vicino(N.perplessita(M, N.parole(visto)), atteso.visti[c - 1], 0.51, `${dove}, visto ${c}`);
            const V = N.parole(visto),
                inizi = new Set(V.map((_, i) => V.slice(i, i + c).join(' '))),
                prove = P.slice(c).map((_, i) => P.slice(i, i + c).join(' '));
            vicino(prove.filter(p => !inizi.has(p)).length / prove.length, atteso.maiVisti[c - 1], 0.006, dove);
        }
    }
});

test('attenzione: a chi pensa «la», e il motivo che ricomincia', () => {
    const mela = forza => {
        const { pesi } = testa('oggetto', { forza });
        return pesi[6][4];
    };
    vicini([mela(1), mela(3), mela(0)], [0.65, 0.995, 0.125], 0.005);
    for (const lungo of [5, 7, 10])
        for (let seme = 1; seme <= 40; seme++) {
            const s = sequenza(lungo, seme),
                { quote } = N.continua(s);
            for (let i = lungo; i < s.length - 1; i++) assert.equal(N.vince(quote[i]), s[i + 1], `${lungo}, ${seme}`);
        }
});

test('generare: due campane, rumori che diventano esempi, l’insistenza che restringe', () => {
    const [c] = esempi('modelli-generativi-2'),
        copre = N.campanaMigliore(c.campane),
        sceglie = N.campanaMigliore(c.campane, 'sceglie'),
        vera = N.miscela(c.campane),
        stretta = N.miscela([[1, sceglie.media, sceglie.larga]]);
    vicini([copre.media, copre.larga, Math.abs(sceglie.media), sceglie.larga], [0, 2.09, 2, 0.6], 0.006);
    vicino(N.divario(stretta, vera), 0.69, 0.006);
    assert.ok(N.divario(vera, stretta) > 10);

    const scelte = esempi('modelli-generativi-3'),
        distanza = (nome, alone) => {
            const E = ESEMPI[nome]();
            return media(
                N.novita(
                    N.partenze(140, 1).map(x => N.togliRumore(x, E, { passi: 40, alone }).at(-1)),
                    E
                )
            );
        };
    assert.equal(ESEMPI.lune().length, 80);
    assert.deepEqual(
        scelte.map(s => s.esempi),
        ['lune', 'anello', 'pochi']
    );
    assert.ok(distanza('lune', 0) < 0.02, 'sopra gli esempi');
    vicino(distanza('lune', 0.1), 0.09, 0.006);

    const [g] = esempi('modelli-generativi-4'),
        [zero, uno, sei] = [0, 1, 6].map(w => chiedi(g.classe, w));
    vicini([zero.giusti, uno.giusti, sei.giusti], [0.369, 0.969, 1], 6e-4);
    vicini([uno.sparsi, sei.sparsi, sei.lontani], [0.75, 0.34, 0.094], 0.006);
});

test('agenti: il prezzo di imparare, i valori del labirinto, le due strade, i pesi dell’asta', () => {
    const [, gara] = [0, 1].map(k => esempi('apprendimento-per-rinforzo-1', k)),
        curve = confronto(gara[0].leve, gara[0].giri, gara[0].epsilon);
    vicini(
        gara.map(s => curve[s.strategia].at(-1)),
        [18.7, 38.7, 29.4, 13.8],
        0.051
    );
    const bloccate = Array.from({ length: 1000 }, (_, seme) => N.gioca([0.3, 0.5, 0.6], 'avida', 500, { seme })).filter(
        ({ scelte }) => scelte.slice(-100).filter(k => k === 2).length < 50
    );
    vicino(bloccate.length / 1000, 0.4, 0.01);

    const [{ mappa }] = esempi('apprendimento-per-rinforzo-2'),
        labirinto = (costo, scivola = 0.2) => N.mondo(mappa, { passo: -costo, scivola }),
        fermi = M => N.valori(M, 1, { giri: 60, tolleranza: 5e-4 }).at(-1),
        accanto = costo => {
            const M = labirinto(costo);
            return N.MOSSE[N.mosseMigliori(M, fermi(M), 1)[6]].segno;
        };
    vicini(
        [fermi(labirinto(0.04))[8], fermi(labirinto(0.04))[6], fermi(labirinto(0.04))[2]],
        [0.705, 0.66, 0.918],
        6e-4
    );
    assert.deepEqual([0.02, 0.04, 2].map(accanto), ['←', '↑', '→']);
    const V = fermi(labirinto(2));
    vicini([V[6], -2 + 0.8 * V[2] - 0.1 + 0.1 * V[6]], [-3.57, -3.84], 0.006, 'trappola oppure uscita');

    const P = PRECIPIZIO(),
        prova = (regola, epsilon) => {
            const { Q, raccolti } = N.impara(P, { regola, alfa: 0.2, epsilon, seme: 1, episodi: 500 });
            return [N.segui(P, Q).length - 1, media(raccolti.slice(-200))];
        };
    const [corta, larga] = [prova('migliore', 0.1), prova('fatta', 0.1)];
    assert.deepEqual([corta[0], larga[0]], [13, 17]);
    vicini([corta[1], larga[1]], [-47, -22], 0.6);
    assert.deepEqual([prova('migliore', 0), prova('fatta', 0)].flat(), [13, -13, 13, -13]);

    const { pesi } = allenata(1).at(-1),
        durata = w => {
            const r = generatore(5);
            return media(Array.from({ length: 60 }, () => N.equilibra(w, r).durata));
        };
    vicini(pesi, [1.9, -0.5, 4.2, 3.6], 0.05);
    vicini([durata([0, 0, pesi[2], pesi[3]]), durata([0, 0, 0, 0])], [413, 22], 6);
});

test('precipizio: quanto rendono le due strade con una mossa a caso su dieci, dalle equazioni', () => {
    const passi = [
            [-1, 0],
            [0, 1],
            [1, 0],
            [0, -1]
        ],
        rende = (scegli, epsilon) => {
            let V = new Array(48).fill(0);
            for (let giro = 0; giro < 4000; giro++)
                V = V.map((_, s) => {
                    const [y, x] = [Math.floor(s / 12), s % 12];
                    if (y === 3 && x) return 0;
                    return passi.reduce((somma, [dy, dx], a) => {
                        const [ny, nx] = [Math.min(3, Math.max(0, y + dy)), Math.min(11, Math.max(0, x + dx))],
                            cade = ny === 3 && nx > 0 && nx < 11,
                            poi = cade ? V[36] - 100 : V[12 * ny + nx] - 1;
                        return somma + (epsilon / 4 + (a === scegli(y, x) ? 1 - epsilon : 0)) * poi;
                    }, 0);
                });
            return V[36];
        },
        corta = (y, x) => (y === 3 ? 0 : x === 11 || y < 2 ? 2 : 1),
        larga = (y, x) => (x === 11 ? 2 : y ? 0 : 1);
    vicini([rende(corta, 0.1), rende(larga, 0.1)], [-51.8, -22.3], 0.06);
    vicini([rende(corta, 0), rende(larga, 0)], [-13, -17], 1e-9);
});

test('lente: misure gemelle, merito di ogni misura, due gruppi e una soglia', () => {
    const tre = giudica([6, 9, 12]),
        [, conGemelle] = [0, 1].map(k => esempi('spiegabilita-e-limiti-1', k)[0]),
        cinque = giudica(conGemelle.misure);
    assert.deepEqual([tre.giuste, tre.tutte], [58, 60]);
    vicino(tre.peso[0].media, 0.22, 0.001);
    vicini([cinque.peso[0].media, cinque.peso.at(-1).media], [0.046, 0.297], 6e-4);
    vicini([cinque.peso[3], cinque.peso[4]].map(x => [x.media, x.incerta]).flat(), [0.198, 0.033, 0.187, 0.034], 6e-4);

    const donna = merito([2, 1, 0]);
    vicini([donna.base, donna.risposta], [0.323, 0.449], 6e-4);
    vicini(donna.media, [-0.196, 0.328, -0.006], 6e-4);
    vicini(donna.perOrdine[2], [-0.3, 0.431, -0.005], 6e-4, 'sesso, classe, età');
    vicini(donna.perOrdine[5], [-0.093, 0.224, -0.005], 6e-4, 'classe, sesso, età');
    vicino(merito([2, 1, 1]).media[2], 0.167, 6e-4, 'bambina di terza classe');

    const [{ a, b, sogliaA, sogliaB }] = esempi('spiegabilita-e-limiti-4'),
        [A, B] = [N.fetta(a), N.fetta(b)],
        [E, F] = [N.esiti(A, sogliaA), N.esiti(B, sogliaB)];
    vicini([E.base, F.base, E.falsi, F.falsi, E.scelti, F.scelti], [0.25, 0.43, 0.11, 0.42, 0.16, 0.54], 0.006);
    vicino(N.sogliaPer(B, 'falsi', E.falsi), 0.59, 0.006);
    for (const [g, p] of [
        [E, E.base],
        [F, F.base]
    ])
        vicino(g.falsi, ((p / (1 - p)) * (1 - g.precisione) * g.richiamo) / g.precisione, 1e-9, 'identità');
});

test('lente: la tabella dei ritocchi, il passaggio a un’altra rete, la sicurezza davanti al rumore', () => {
    const rete = N.reteDelleCifre(),
        legge = x => N.vince(N.uscite(rete, x)),
        rifatta = modo =>
            RESTANO[modo].map((_, k) =>
                quante((x, vera, i) => legge(ritocca(modo, x, vera, 0.02 * k, i + 1)) === vera)
            );
    for (const modo of Object.keys(RESTANO)) assert.deepEqual(rifatta(modo), RESTANO[modo], modo);

    const altra = f => quante((x, vera, i) => N.vince(N.guardaFoglio(N.posa(f(x, vera, i))).punteggi) === vera);
    assert.deepEqual(
        [x => x, (x, vera) => N.inganna(rete, x, vera, 0.2), (x, vera, i) => N.disturba(x, 0.2, i + 1)].map(altra),
        [189, 103, 178]
    );
    const rapporto = media(
        NUOVE.map((c, i) => {
            const g = N.risali(rete, cifra(i), c.cifra, 'molte').ingresso;
            return g.reduce((s, v) => s + Math.abs(v), 0) / Math.hypot(...g);
        })
    );
    vicino(rapporto, 5.9, 0.06);

    const sicura = x => Math.max(...morbide(Array.from(N.uscite(rete, x)))),
        r = generatore(3),
        rumori = Array.from({ length: 1000 }, () => sicura(Array.from({ length: 64 }, () => r())));
    vicino(media(rumori), 0.83, 0.006);
    assert.equal(rumori.filter(v => v > 0.9).length, 528);
    const pieno = new Array(64).fill(1);
    assert.equal(legge(pieno), 7);
    assert.ok(sicura(pieno) > 0.9995);
    vicino(quante(x => sicura(x) > 0.9) / 200, 0.86, 0.006);
});
