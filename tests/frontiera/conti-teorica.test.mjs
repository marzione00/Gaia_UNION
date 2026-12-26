// Le lezioni di informatica teorica (3.11.0): ogni laboratorio si apre con dati sensati, e i numeri detti nel testo tornano,
// ricalcolati con il motore oppure con un conto diverso scritto qui.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { leggiEspressione } from '../../src/frontiera/algoritmi.js';
import { esegui, scritto } from '../../src/frontiera/automi.js';
import { binomiale } from '../../src/frontiera/discreta.js';
import { leggiMacchina, MACCHINE } from '../../src/frontiera/laboratori/turing/macchine.js';
import * as T from '../../src/frontiera/teorica.js';
import { DI_TEORICA, REGOLE } from './aiuti-teorica.mjs';

const cartelle = ['../../content/frontiera/lezioni/', '../../lingue/en/contenuti/frontiera/lezioni/'].map(
        c => new URL(c, import.meta.url)
    ),
    testo = (f, c = cartelle[0]) => fs.readFileSync(new URL(f, c), 'utf8'),
    vicino = (a, b, nota = '', e = 1e-9) => assert.ok(Math.abs(a - b) <= e, `${nota}: ${a} e ${b}`),
    LABORATORIO = /^::: laboratorio (\w+)\n(\{.*\})$/gm;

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
                if (DI_TEORICA.includes(id)) for (const v of varianti(JSON.parse(riga))) yield { f, id, v };
}
const parole = (alfabeto, n) => (n ? parole(alfabeto, n - 1).flatMap(p => [...alfabeto].map(a => p + a)) : ['']),
    quantiAlberi = (regole, parola) => {
        const G = T.leggiGrammatica(regole);
        return T.alberi(G, T.pezziDi(G, parola)).length;
    };

test('i laboratori di informatica teorica si aprono con ogni loro configurazione, nelle due lingue', () => {
    let quanti = 0;
    for (const { f, id, v } of tutte())
        try {
            REGOLE[id](v);
            quanti++;
        } catch (errore) {
            assert.fail(`${f}, ${id} ${JSON.stringify(v).slice(0, 160)}: ${errore.message}`);
        }
    assert.ok(quanti >= 130, `${quanti} configurazioni`);
});

test('grammatiche: derivazioni, alberi contati, tabelle e triangoli detti nelle lezioni', () => {
    const G = T.leggiGrammatica(['S -> ( S ) S | ε']);
    assert.equal(T.derivazione(T.alberi(G, [...'(()())'])[0]).length - 1, 7);
    const DUE = ['S -> ( S ) S | [ S ] S | ε'];
    assert.equal(parole('()[]', 4).filter(p => quantiAlberi(DUE, p)).length, 8);
    assert.equal(quantiAlberi(['E -> E + E | n'], 'n+n+n+n'), 5);
    assert.equal(quantiAlberi(['E -> E + E | E - E | 1 | 2 | 3 | 4 | 8'], '8-4-2+1-3'), 14);
    const valore = regole => {
        const X = T.leggiGrammatica(regole),
            A = T.alberi(X, T.pezziDi(X, '9-4-3-1'));
        assert.equal(A.length, 1);
        return T.valoreDi(A[0]);
    };
    assert.deepEqual(
        [valore(['E -> T - E | T', 'T -> 9 | 4 | 3 | 1']), valore(['E -> E - T | T', 'T -> 9 | 4 | 3 | 1'])],
        [7, 1]
    );
    // la lista: primi e seguenti dell'esercizio
    const L = T.tabellaPredittiva(T.leggiGrammatica(esempi('grammatiche-e-analizzatori-3')[3].regole));
    assert.deepEqual([...L.seguenti.C], [']']);
    assert.deepEqual([...L.seguenti.R], [']']);
    assert.deepEqual([...L.primi.C].sort(), ['[', 'n']);
    for (const [k, si] of [true, true, false, true].entries()) {
        const { regole, parola } = esempi('grammatiche-e-analizzatori-3')[k],
            X = T.leggiGrammatica(regole);
        assert.equal(T.analizza(X, T.pezziDi(X, parola)).accetta, si, parola);
    }
    // quante coppie (tratto, taglio) guarda il triangolo su cinque simboli
    let coppie = 0;
    for (let l = 2; l <= 5; l++) coppie += (6 - l) * (l - 1);
    assert.deepEqual([coppie, Number(binomiale(6, 3))], [20, 20]);
    for (const lingua of cartelle) {
        const c = varianti(
            JSON.parse([...testo('grammatiche-e-analizzatori-4.md', lingua).matchAll(LABORATORIO)][0][2])
        )[1];
        assert.equal(quantiAlberi(c.regole, c.parola), 2, `${c.parola}: due letture`);
    }
});

test('macchine di Turing: passi, trattini, castori e regole di caselle', () => {
    const fine = (M, parola) => {
        const { passi } = esegui(M, parola, 200);
        return { quanti: passi.length - 1, resta: scritto(passi.at(-1)) };
    };
    // aggiungere uno: n + k + 2 passi, con k uni in fondo
    for (const p of ['011', '1011', '1000', '0111']) {
        const k = /1*$/.exec(p)[0].length;
        const { quanti, resta } = fine(MACCHINE.incremento.m, p);
        assert.equal(quanti, p.length + k + 2, p);
        assert.equal(parseInt(resta, 2), parseInt(p, 2) + 1);
    }
    for (const [n, attesi] of Object.entries({ castoro2: [6, 4], castoro3: [21, 5], castoro4: [107, 13] })) {
        const { quanti, resta } = fine(MACCHINE[n].m, '');
        assert.deepEqual([quanti, resta.replaceAll('_', '').length], attesi, n);
    }
    assert.deepEqual(
        [1, 2, 3].map(n => (4 * (n + 1)) ** (2 * n)),
        [64, 20736, 16777216]
    );
    vicino((4 * 6) ** 10 / 6e13, 1.06, 'macchine a cinque stati', 0.01);
    const una = n => Array.from({ length: 2 * n + 1 }, (_, i) => Number(i === n));
    for (const t of [1, 2, 4, 8, 16]) {
        const riga = T.cellule(90, una(20), t).at(-1);
        assert.deepEqual(
            riga.flatMap((v, i) => (v ? [i - 20] : [])),
            [-t, t]
        );
    }
    const auto = T.cellule(184, [0, 1, 1, 0, 1, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], 8);
    assert.deepEqual(new Set(auto.map(r => r.reduce((s, x) => s + x, 0))), new Set([6]));
    // la somma di trattini, e la stessa macchina con un carattere cambiato
    const { regole, parola } = esempi('macchine-di-turing-3')[0],
        nastro = r => fine(leggiMacchina(r.join('\n')), parola).resta;
    assert.equal(nastro(regole), '11111');
    assert.equal(nastro(regole.map((r, k) => (k === 1 ? r.replace(': 1', ': _') : r))), '111_1');
});

test('indecidibilità: tessere, attese e diagonali', () => {
    const cerca = esempi('indecidibilita-e-riduzioni-3').map(({ tessere }) => T.cercaTessere(tessere, 100000));
    assert.equal(cerca[3].ordine.length, 66);
    const { tessere } = esempi('indecidibilita-e-riduzioni-3')[3];
    assert.ok(T.accosta(tessere, cerca[3].ordine).uguali);
    assert.ok(cerca[0].ordine && cerca[1].ordine && !cerca[2].ordine);
    const lente = tempo => T.conTempo(100, tempo).filter(x => x === null).length;
    assert.deepEqual([lente(50), lente(100)], [16, 15]);
    const { passi, cima } = T.collatz(27);
    assert.deepEqual([passi, cima, T.collatz(32).passi], [111, 9232, 5]);
    for (const l of [1, 2]) {
        const [{ righe }] = esempi(`indecidibilita-e-riduzioni-${l}`),
            M = righe.map(r => [...r].map(Number)),
            dove = T.doveDifferisce(M, T.contraria(M));
        assert.ok(dove.every((k, i) => k >= 0 && k <= i));
    }
    assert.deepEqual(T.contraria(['0110', '1101', '0011', '1010'].map(r => [...r].map(Number))), [1, 0, 0, 1]);
});

test('P e NP: somme, tre domande sullo stesso grafo, clausole e soglia', () => {
    const somme = esempi('p-np-e-np-completezza-1').map(
        ({ numeri, totale }) => T.sommeGiuste(numeri, totale).giuste.length
    );
    assert.ok(somme[0] >= 1 && somme[1] >= 1 && somme[2] === 0);
    assert.equal(
        [14, 23, 45, 68].reduce((a, b) => a + b),
        150
    );
    vicino(2 ** 60 / 1e9 / 3.156e7, 36.5, 'sessanta scontrini, in anni', 0.1);
    for (const { nodi, archi } of esempi('p-np-e-np-completezza-2')) {
        const N = Object.keys(nodi),
            E = archi.map(([a, b]) => [N.indexOf(a), N.indexOf(b)]),
            meglio = T.indipendenteMassimo(N.length, E),
            fuori = N.map((_, k) => k).filter(k => !meglio.includes(k));
        assert.equal(T.scoperti(E, fuori).length, 0, 'chi resta fuori copre ogni arco');
    }
    const ciclo = n => Array.from({ length: n }, (_, k) => [k, (k + 1) % n]);
    assert.deepEqual(
        [5, 6].map(n => T.indipendenteMassimo(n, ciclo(n)).length),
        [2, 3]
    );
    const vere = c => T.indipendenteMassimo(T.grafoDiClausole(c).nodi.length, T.grafoDiClausole(c).archi).length;
    const [tre, quattro, no] = esempi('p-np-e-np-completezza-3').map(({ clausole }) => clausole);
    assert.deepEqual([vere(tre), vere(quattro), vere(no)], [3, 4, 3]);
    const esercizio = T.grafoDiClausole([
        ['x', 'y', '!z'],
        ['!x', 'y', 'z'],
        ['x', '!y', 'z']
    ]);
    assert.deepEqual([esercizio.nodi.length, esercizio.archi.length], [9, 15]);
    // la somma fissata diventa una partizione aggiungendo 2s - T e s + T
    const partizione = v => {
        const s = v.reduce((a, b) => a + b);
        return s % 2 === 0 && T.sommeGiuste(v, s / 2).giuste.length > 0;
    };
    for (let t = 1; t <= 25; t++) {
        const v = [3, 5, 7, 10],
            s = 25;
        assert.equal(T.sommeGiuste(v, t).giuste.length > 0, partizione([...v, 2 * s - t, s + t]), `totale ${t}`);
    }
    vicino(Math.log(2) / Math.log(8 / 7), 5.19, 'limite dalla media', 5e-3);
    vicino(Number(binomiale(200, 12)) / 1e18, 6.1, 'gruppi di dodici sale', 0.05);
    vicino(Number(binomiale(1000, 20)) / 1e41, 3.4, 'gruppi di venti nodi', 0.05);
    const { variabili, prove } = esempi('p-np-e-np-completezza-4')[0],
        r = T.soglia({ variabili, prove, rapporti: [1, 3, 5, 8], seme: 1 });
    assert.ok(r[0].quota === 1 && r[1].quota > 0.9 && r[3].quota < 0.1);
    assert.ok(r[2].vicoli > r[0].vicoli && r[2].vicoli > r[1].vicoli && r[2].vicoli > r[3].vicoli);
});

test('spazio, casualità e ampiezze', () => {
    assert.deepEqual(
        esempi('spazio-casualita-e-bqp-1').map(c => T.gioco(c.formula, c.ordine).radice.vince),
        [false, true, true, false]
    );
    assert.equal(5 * 10 * 2 ** 10, 51200);
    vicino(2 ** 80 / 1e9 / 3.156e13, 38.3, 'ottanta variabili, in milioni di anni', 0.1);
    const contro = n => T.testimoni(n).filter(Boolean).length;
    assert.deepEqual([contro(91), contro(9), contro(97)], [72, 6, 0]);
    // nessun composto dispari fino a 341 scende sotto i tre quarti
    for (let n = 9; n <= 341; n += 2)
        if ([3, 5, 7, 11, 13, 17].some(d => n % d === 0 && n > d)) assert.ok(contro(n) >= 0.75 * (n - 1), `${n}`);
    const comuni = T.testimoni(91).filter((si, k) => si && ((k + 1) % 7 === 0 || (k + 1) % 13 === 0)).length;
    assert.equal(72 - comuni, 54);
    vicino(T.maggioranzaSbaglia(3, 1 / 4), 5 / 32);
    vicino(T.maggioranzaSbaglia(21, 1 / 3), 0.056, 'ventuno prove', 5e-4);
    for (const k of [1, 3, 9, 21])
        for (const p of [0.1, 0.25, 0.4]) assert.ok(T.maggioranzaSbaglia(k, p) <= (4 * p * (1 - p)) ** (k / 2) + 1e-12);
    assert.ok(10 * Math.log2(58) > 58 && 10 * Math.log2(59) < 59);
    const pesi = mosse => {
        const { cammini, probabilita } = T.cammini('qubit', mosse);
        return [0, 1].map(b => {
            const suoi = cammini.filter(c => c.stati.at(-1) === b);
            return [
                suoi.filter(c => c.peso > 0).length,
                suoi.filter(c => c.peso < 0).length,
                Math.round(probabilita[b])
            ];
        });
    };
    assert.deepEqual(pesi(['H', 'H', 'H', 'H']), [
        [6, 2, 1],
        [4, 4, 0]
    ]);
    assert.deepEqual(pesi(['H', 'X', 'H']), [
        [2, 0, 1],
        [1, 1, 0]
    ]);
    vicino(2 ** 64 / 1e9 / 3.156e7, 585, 'ricerca quantistica, in anni', 1);
});

test('lambda calcolo, tipi e prove: passi, forme e obblighi', () => {
    const passi = (t, strategia = 'fuori') => {
            const { passi: p, finito } = T.riduci(T.leggiTermine(t), { strategia });
            return finito ? p.length - 1 : Infinity;
        },
        esito = t => T.scriviTermine(T.riduci(T.leggiTermine(t)).passi.at(-1).t),
        numero = t => T.numeroDi(T.riduci(T.leggiTermine(t)).passi.at(-1).t);
    assert.deepEqual([passi('PER 2 3'), numero('PER 2 3'), numero('2 3'), numero('PIU 1 (PER 2 2)')], [7, 6, 9, 5]);
    assert.equal(esito('NON VERO'), esito('FALSO'));
    assert.deepEqual(
        ['fuori', 'dentro'].map(s => passi('K a OMEGA', s)),
        [2, Infinity]
    );
    assert.deepEqual(
        ['fuori', 'dentro'].map(s => passi('(\\x. x x) (I b)', s)),
        [3, 2]
    );
    assert.equal(esito('(\\x y. x y) y a'), 'y a');
    assert.deepEqual([passi('Y (\\g. a)'), esito('Y (\\g. a)')], [3, 'a']);
    assert.equal(passi('Y (\\g. a)', 'dentro'), Infinity);
    const tipo = t => {
        const { tipo: x } = T.deduci(T.leggiTermine(t));
        return x && T.tipoPulito(x);
    };
    for (const [t, x] of [
        ['\\f x. f (f x)', '(a → a) → a → a'],
        ['\\x y z. x z (y z)', '(a → b → c) → (a → b) → a → c'],
        ['\\f g x. f (g x)', '(a → b) → (c → a) → c → b'],
        ['\\x y. x', 'a → b → a'],
        ['\\x y. y', 'a → b → b'],
        ['\\x. succ (succ x)', 'Num → Num'],
        ['\\g. succ (g vero)', '(Bool → Num) → Num'],
        ['\\x. x (x zero)', '(Num → Num) → Num'],
        ['\\x f. f x', 'a → (a → b) → b'],
        ['pari (pari zero)', null],
        ['\\x. x x', null],
        ['Y', null]
    ])
        assert.equal(tipo(t), x, t);
    // i quattro programmi: tre prove che tengono, e una che si rompe all'uscita
    const rotte = esempi('lambda-calcolo-tipi-e-correttezza-4').map(({ codice, fine, proprieta, inizio }) => {
        const R = T.risaliProgramma(codice, fine, proprieta);
        return [{ nome: 'inizio', prima: leggiEspressione(inizio), dopo: R.inizio }, ...R.obblighi]
            .filter(o => T.controesempio(o.prima, o.dopo))
            .map(o => o.nome);
    });
    assert.deepEqual(rotte, [[], [], [], ['uscita']]);
    const forte = T.risaliProgramma(
        ['p = 1', 'k = 0', 'while k < n:', '    p = 2 * p', '    k = k + 1'],
        'p == 2 ** n',
        'p == 2 ** k and k <= n'
    );
    assert.ok(forte.obblighi.length === 2);
});
