// Il motore dell'ingegneria del software (3.12.0): ogni parte confrontata con un metodo diverso, più lento e sicuro.
import test from 'node:test';
import assert from 'node:assert/strict';
import { leggiProgramma } from '../../src/frontiera/algoritmi.js';
import { caso } from '../../src/frontiera/algoritmi/ordina.js';
import * as S from '../../src/frontiera/software.js';

const interi = seme => {
        const r = caso(seme);
        return n => Math.floor(r() * n);
    },
    /** Le file di `n` passi del filo 0 e `m` del filo 1, tutte. */
    file = (n, m) =>
        n + m === 0
            ? [[]]
            : [...(n ? file(n - 1, m).map(f => [0, ...f]) : []), ...(m ? file(n, m - 1).map(f => [1, ...f]) : [])],
    conta = v => v.reduce((m, x) => m.set(x, (m.get(x) ?? 0) + 1), new Map());

test('oggetti: gli stati raggiunti sono quelli di una ricerca scritta a mano, e la strada più breve rompe la promessa', () => {
    const buono = {
            campi: { a: 2, b: 5 },
            promessa: 'a <= b',
            metodi: { sali: ['a = a + 1', 'b = b + 1'], apri: ['b = b + 1'], chiudi: ['if a < b: b = b - 1'] }
        },
        O = S.leggiOggetto(buono),
        { visti, rotto } = S.raggiunti(O, O.campi, 8);
    assert.equal(rotto, null);
    let mie = 0;
    for (let a = 2; a <= 8; a++) for (let b = a; b <= 8; b++) mie++;
    assert.equal(visti.size, mie);
    const scaffale = S.leggiOggetto({
        campi: { c: 3, p: 1 },
        promessa: '0 <= p <= c',
        metodi: {
            presta: ['if p < c: p = p + 1'],
            rientra: ['if p > 0: p = p - 1'],
            compra: ['c = c + 1'],
            scarta: ['if c > 0: c = c - 1']
        }
    });
    const rompe = S.raggiunti(scaffale).rotto;
    let v = scaffale.campi;
    for (const m of rompe.strada) {
        assert.ok(scaffale.mantiene(v));
        v = scaffale.dopo(v, m);
    }
    assert.ok(!scaffale.mantiene(v));
    // nessuna strada più corta la rompe
    for (let n = 0, ora = [scaffale.campi]; n < rompe.strada.length; n++) {
        assert.ok(ora.every(scaffale.mantiene));
        ora = ora.flatMap(s => scaffale.metodi.map(m => scaffale.dopo(s, m)));
    }
});

test('chi risponde: la stessa scelta delle classi vere di JavaScript, su alberi di classi a sorte', () => {
    const n = interi(5),
        NOMI = ['f', 'g', 'h'];
    for (let giro = 0; giro < 200; giro++) {
        const classi = Array.from({ length: 2 + n(4) }, (_, k) => ({
            nome: 'C' + k,
            padre: k ? 'C' + n(k) : null,
            metodi: Object.fromEntries(
                NOMI.filter(() => n(2)).map(m => [
                    m,
                    // una chiamata va soltanto verso nomi che seguono, così si finisce sempre
                    [
                        ...(k && n(3) === 0 ? ['super.' + m] : []),
                        ...NOMI.slice(NOMI.indexOf(m) + 1).filter(() => n(3) === 0)
                    ]
                ])
            )
        }));
        const vere = {},
            detti = [];
        for (const c of classi) {
            const prototipo = (vere[c.nome] = Object.create(c.padre ? vere[c.padre] : Object.prototype));
            for (const [m, chiama] of Object.entries(c.metodi))
                prototipo[m] = function () {
                    detti.push(`${c.nome}.${m}`);
                    for (const x of chiama)
                        x.startsWith('super.') ? Object.getPrototypeOf(prototipo)[x.slice(6)].call(this) : this[x]();
                };
        }
        const chi = classi[n(classi.length)].nome,
            m = NOMI[n(3)];
        detti.length = 0;
        let completa = true;
        try {
            Object.create(vere[chi])[m]();
        } catch (e) {
            assert.ok(e instanceof TypeError);
            completa = false;
        }
        const C = S.chiamate(classi, chi, m);
        assert.equal(C.completa, completa);
        assert.deepEqual(
            C.passi.filter(p => p.trovata).map(p => `${p.trovata}.${p.metodo}`),
            detti
        );
    }
    const due = [
        { nome: 'A', padre: null, metodi: { d: ['a'], a: [] } },
        { nome: 'B', padre: 'A', metodi: { a: [] } }
    ];
    assert.equal(S.chiamate(due, 'B', 'd').passi.at(-1).trovata, 'B');
    assert.equal(S.chiamate(due, 'B', 'd', true).passi.at(-1).trovata, 'A');
});

test('catene: lo stesso risultato di filter, map e slice nei due ordini, e la pigra non lavora mai di più', () => {
    const n = interi(8),
        MAPPE = [
            ['x + 1', x => x + 1],
            ['x * x', x => x * x],
            ['2 * x - 3', x => 2 * x - 3]
        ],
        FILTRI = [
            ['x % 2 == 0', x => x % 2 === 0],
            ['x > 4', x => x > 4],
            ['x % 3 != 1', x => ((x % 3) + 3) % 3 !== 1]
        ];
    for (let giro = 0; giro < 150; giro++) {
        const valori = Array.from({ length: 1 + n(10) }, () => n(20));
        let atteso = valori;
        const stadi = Array.from({ length: 1 + n(4) }, () => {
            const t = n(3);
            if (t === 0) {
                const [con, f] = MAPPE[n(3)];
                atteso = atteso.map(f);
                return { fa: 'trasforma', con };
            }
            if (t === 1) {
                const [con, f] = FILTRI[n(3)];
                atteso = atteso.filter(f);
                return { fa: 'filtra', con };
            }
            const k = 1 + n(4);
            atteso = atteso.slice(0, k);
            return { fa: 'prendi', con: k };
        });
        const [tutti, pigra] = [false, true].map(p => S.catena(valori, stadi, p));
        assert.deepEqual(tutti.risultato, atteso);
        assert.deepEqual(pigra.risultato, atteso);
        assert.ok(pigra.calcoli <= tutti.calcoli && pigra.memoria <= Math.max(1, tutti.memoria));
    }
});

test('crescita: i file riaperti stanno fra i due limiti dimostrati, e i due stili si scambiano le parti', () => {
    const n = interi(3);
    for (let giro = 0; giro < 100; giro++) {
        const partenza = { tipi: 1 + n(5), operazioni: 1 + n(5) },
            storia = Array.from({ length: n(9) }, () => 'TO'[n(2)]).join(''),
            [p, q] = ['T', 'O'].map(c => [...storia].filter(x => x === c).length),
            C = S.cresciuto('classi', partenza, storia),
            F = S.cresciuto('funzioni', partenza, storia);
        assert.ok(C.riaperti >= q * partenza.tipi && C.riaperti <= q * (partenza.tipi + p));
        assert.ok(F.riaperti >= p * partenza.operazioni && F.riaperti <= p * (partenza.operazioni + q));
        assert.deepEqual([C.nuovi, F.nuovi], [p, q]);
        const rovescio = [...storia].map(c => (c === 'T' ? 'O' : 'T')).join('');
        const S2 = S.cresciuto('funzioni', { tipi: partenza.operazioni, operazioni: partenza.tipi }, rovescio);
        assert.deepEqual([S2.nuovi, S2.riaperti], [C.nuovi, C.riaperti]);
    }
});

test('fili: gli stati esplorati danno gli stessi finali di tutte le alternanze provate una per una', () => {
    const PASSI = [
            ['L', (m, s) => (s.a = m.x)],
            ['+', (m, s) => (s.a = s.a + 1)],
            ['*', (m, s) => (s.a = 2 * s.a)],
            ['S', (m, s) => (m.x = s.a)]
        ],
        RIGHE = { L: 'a = x', '+': 'a = a + 1', '*': 'a = 2 * a', S: 'x = a' },
        n = interi(2);
    for (let giro = 0; giro < 40; giro++) {
        const fili = [0, 1].map(() => ['L', ...Array.from({ length: 1 + n(3) }, () => 'L+*S'[n(4)])]),
            mie = conta(
                file(fili[0].length, fili[1].length).map(f => {
                    const m = { x: 3 },
                        s = [{}, {}],
                        k = [0, 0];
                    for (const c of f) PASSI.find(([p]) => p === fili[c][k[c]])[1](m, s[c], k[c]++);
                    return m.x;
                })
            ),
            E = S.esplora(S.leggiFili({ comuni: { x: 3 }, fili: fili.map(f => f.map(p => RIGHE[p])) }));
        assert.deepEqual(
            new Map(E.esiti.map(e => [e.comuni.x, Number(e.quanti)])),
            new Map(E.esiti.map(e => [e.comuni.x, mie.get(e.comuni.x)]))
        );
        assert.equal(E.esiti.length, mie.size);
        assert.equal(Number(E.intrecci), file(fili[0].length, fili[1].length).length);
        // la strada indicata porta davvero a quel finale
        for (const e of E.esiti) {
            const M = S.leggiFili({ comuni: { x: 3 }, fili: fili.map(f => f.map(p => RIGHE[p])) });
            let s = S.inizioDi(M);
            for (const k of e.strada) s = S.avanza(M, s, k);
            assert.ok(S.finito(M, s));
            assert.deepEqual(s.comuni, e.comuni);
        }
    }
    const protetti = ['prendi L', 'a = x', 'x = a + 1', 'lascia L'],
        P = S.esplora(S.leggiFili({ comuni: { x: 0 }, fili: [protetti, protetti] }));
    assert.deepEqual([P.esiti.length, P.esiti[0].comuni.x], [1, 2]);
});

test('serrature: la mappa trova uno stallo esattamente quando lo trova l’esplorazione, e l’ordine crescente lo evita', () => {
    const n = interi(11),
        mescola = v =>
            v
                .map(x => [n(1000), x])
                .sort((a, b) => a[0] - b[0])
                .map(([, x]) => x),
        filo = ordine => [...ordine.map(L => `prendi ${L}`), ...mescola(ordine).map(L => `lascia ${L}`)];
    let stalli = 0;
    for (let giro = 0; giro < 120; giro++) {
        const ordini = [0, 1].map(() => mescola(['A', 'B', 'C']).slice(0, 2 + n(2))),
            M = S.leggiFili({ fili: ordini.map(filo) }),
            G = S.griglia(M).flat(),
            E = S.esplora(M);
        assert.equal(
            G.some(c => c.stallo),
            E.esiti.some(e => e.stallo)
        );
        assert.equal(G.filter(c => c.raggiunta && !c.vietata).length, E.stati);
        stalli += E.esiti.some(e => e.stallo);
        const O = S.esplora(S.leggiFili({ fili: ordini.map(o => filo([...o].sort())) }));
        assert.ok(O.esiti.every(e => !e.stallo));
    }
    assert.ok(stalli > 20 && stalli < 110);
});

test('coda: la formula dei massimi e una simulazione secondo per secondo dicono gli stessi tempi', () => {
    /** Un istante alla volta: prima chi consuma si libera, poi i pezzi si spostano finché possono. */
    function simula(produce, consuma, posti) {
        const coda = [];
        let fatti = 0,
            pronto = null,
            resta = produce[0],
            inMano = null,
            manca = 0,
            finiti = 0;
        for (let t = 0; ; t++) {
            for (let mosso = true; mosso;) {
                mosso = false;
                if (inMano !== null && manca === 0) {
                    inMano = null;
                    finiti++;
                    mosso = true;
                }
                if (pronto === null && fatti < produce.length && resta === 0) {
                    pronto = fatti;
                    mosso = true;
                }
                if (pronto !== null && (posti ? coda.length < posti : inMano === null && !coda.length)) {
                    coda.push(pronto);
                    pronto = null;
                    resta = produce[++fatti];
                    mosso = true;
                }
                if (inMano === null && coda.length) {
                    inMano = coda.shift();
                    manca = consuma[inMano];
                    mosso = true;
                }
            }
            if (finiti === produce.length) return t;
            if (pronto === null && fatti < produce.length) resta--;
            if (inMano !== null) manca--;
        }
    }
    const n = interi(21);
    for (let giro = 0; giro < 200; giro++) {
        const quanti = 1 + n(8),
            produce = Array.from({ length: quanti }, () => 1 + n(5)),
            consuma = Array.from({ length: quanti }, () => 1 + n(5)),
            tempi = [0, 1, 2, 3, 8].map(posti => {
                const C = S.coda({ produce, consuma, posti });
                assert.equal(C.fine, simula(produce, consuma, posti), JSON.stringify([produce, consuma, posti]));
                assert.ok(C.massimo <= posti);
                return C.fine;
            }),
            somma = v => v.reduce((a, b) => a + b, 0);
        assert.ok(
            tempi.every((t, k) => !k || t <= tempi[k - 1]),
            'più posti, mai più lenti'
        );
        assert.ok(tempi.at(-1) >= Math.max(somma(produce) + consuma.at(-1), produce[0] + somma(consuma)));
    }
});

test('lavori: ogni piano rispetta precedenze e mani, e sta fra i due limiti', () => {
    const n = interi(31);
    for (let giro = 0; giro < 150; giro++) {
        const nomi = [...'ABCDEFGH'].slice(0, 2 + n(7)),
            lavori = Object.fromEntries(
                nomi.map((x, k) => [x, { dura: 1 + n(6), dopo: nomi.slice(0, k).filter(() => n(3) === 0) }])
            );
        for (const mani of [1, 2, 3, 8]) {
            const R = S.pianifica(lavori, mani),
                P = Object.fromEntries(R.piano.map(p => [p.nome, p]));
            for (const x of nomi) {
                assert.equal(P[x].a - P[x].da, lavori[x].dura);
                for (const d of lavori[x].dopo) assert.ok(P[d].a <= P[x].da, 'una precedenza violata');
                for (const y of nomi)
                    if (x < y && P[x].mano === P[y].mano) assert.ok(P[x].a <= P[y].da || P[y].a <= P[x].da);
            }
            assert.ok(R.fine >= Math.max(R.lavoro / mani, R.cammino) && R.fine <= R.lavoro / mani + R.cammino);
            if (mani === 1) assert.equal(R.fine, R.lavoro);
            if (mani === 8) assert.equal(R.fine, R.cammino);
            assert.equal(
                R.critico.reduce((s, x) => s + lavori[x].dura, 0),
                R.cammino
            );
        }
    }
});

/** Un'espressione a sorte con i nomi dati. */
const espressione = (n, nomi, livelli) =>
    !livelli || n(4) === 0
        ? n(2)
            ? nomi[n(nomi.length)]
            : String(n(9))
        : `(${espressione(n, nomi, livelli - 1)} ${'+-*'[n(3)]} ${espressione(n, nomi, livelli - 1)})`;
test('compilatore: pila, tre indirizzi e interprete danno gli stessi valori su programmi a sorte', () => {
    const n = interi(41),
        nomi = ['a', 'b', 'c'],
        valori = { a: 7, b: -2, c: 5 },
        uguali = (v, w, nota) => {
            for (const k of Object.keys(w)) assert.equal(BigInt(v[k]), BigInt(w[k]), `${nota}: ${k}`);
        };
    for (let giro = 0; giro < 150; giro++) {
        const righe = Array.from({ length: 1 + n(4) }, () => `${nomi[n(3)]} = ${espressione(n, nomi, 2)}`),
            testo = [
                ...righe,
                'i = 0',
                'while i < 3:',
                `    if ${nomi[n(3)]} > ${nomi[n(3)]}:`,
                `        a = a - ${n(5)}`,
                '    else:',
                `        b += ${1 + n(4)}`,
                '    i = i + 1'
            ].join('\n'),
            A = leggiProgramma(testo),
            G = S.giraPila(S.perPila(A), valori);
        uguali(G.nomi, S.interpreta(A, valori), testo);
        assert.equal(G.passi.at(-1).pila.length, 0, 'la pila torna vuota');
        const dritto = leggiProgramma(righe.join('\n'));
        uguali(S.eseguiTratto(S.treIndirizzi(dritto), valori), S.interpreta(dritto, valori), righe.join('; '));
    }
    for (const [testo, fase] of [
        ['x = 3 $ 4', 'pezzi'],
        ['x = (3 + 4', 'albero'],
        ['x = 3 + * 4', 'albero'],
        ['x = y + 1', 'nomi'],
        ['', 'pezzi']
    ])
        assert.equal(S.compila(testo).guasto?.fase, fase, testo);
});

test('passate: ognuna conserva ciò che si legge alla fine, e tutte insieme non aggiungono operazioni', () => {
    const n = interi(51),
        nomi = ['a', 'b', 'c', 'd', 'x', 'y'];
    for (let giro = 0; giro < 400; giro++) {
        const posto = () => (n(3) ? { n: nomi[n(6)] } : { v: n(4) }),
            righe = Array.from({ length: 2 + n(9) }, () =>
                n(5)
                    ? { d: nomi[n(6)], segno: '+-*'[n(3)], a: posto(), b: posto() }
                    : { d: nomi[n(6)], segno: null, a: posto() }
            ),
            escono = nomi.filter(() => n(3) === 0),
            valori = [1, 2, 3].map(() => Object.fromEntries(nomi.map(x => [x, n(11) - 5]))),
            finali = r => valori.map(v => escono.map(x => S.eseguiTratto(r, v)[x] + 0)),
            prima = finali(righe);
        for (const nome of Object.keys(S.PASSATE))
            assert.deepEqual(finali(S.passata(nome, righe, escono)), prima, `${nome}: ${righe.map(S.scriviRiga)}`);
        const fine = S.finoInFondo(righe, escono);
        assert.deepEqual(finali(fine), prima);
        assert.ok(fine.length <= righe.length && S.operazioni(fine) <= S.operazioni(righe));
        assert.deepEqual(S.finoInFondo(fine, escono), fine);
    }
    // una divisione per zero resta dov'è
    const zero = [{ d: 'y', segno: '//', a: { v: 1 }, b: { v: 0 } }];
    assert.deepEqual(S.passata('piega', zero, ['y']), zero);
});

test('registri: colori sempre diversi fra chi è vivo insieme, e nei tratti senza salti bastano i vivi del punto più affollato', () => {
    const n = interi(61);
    for (let giro = 0; giro < 250; giro++) {
        const righe = Array.from({ length: 2 + n(8) }, (_, k) => {
                const noti = ['p', 'q', ...Array.from({ length: k }, (_, j) => 't' + j)],
                    uno = () => ({ n: noti[n(noti.length)] });
                return { d: 't' + k, segno: '+', a: uno(), b: uno() };
            }),
            I = S.interferenze(righe, [righe.at(-1).d]),
            folla = Math.max(...I.vivi.map(v => v.size));
        for (let k = 1; k <= folla + 1; k++) {
            const { colore, inMemoria } = S.registri(I, k);
            for (const [a, b] of I.archi)
                if (colore[a] !== null && colore[b] !== null) assert.notEqual(colore[a], colore[b]);
            for (const v of I.vivi) assert.ok([...v].filter(x => colore[x] !== null).length <= k);
            // un nome scritto e mai letto occupa comunque un posto accanto ai vivi
            if (k > folla) assert.equal(inMemoria.length, 0);
            if (k < folla) assert.ok(inMemoria.length > 0);
        }
    }
    // quattro in cerchio con due colori: nessuno ha meno di due vicini, e la speranza basta
    const giro = { nomi: [...'abcd'], archi: ['ab', 'bc', 'cd', 'da'].map(x => [...x]) },
        Q = S.registri(giro, 2);
    assert.ok(Q.passi[0].sperando && !Q.inMemoria.length);
    assert.equal(
        S.registri({ nomi: [...'abcde'], archi: ['ab', 'bc', 'cd', 'de', 'ea'].map(x => [...x]) }, 2).inMemoria.length,
        1
    );
});

test('prove: righe e uscite contate a mano, mutanti scoperti, e un caso ridotto che nessun passo riduce ancora', () => {
    const cod = [
            'def f(a, b):',
            '    while a > 0:',
            '        a = a - b',
            '        if a == 3:',
            '            return 1',
            '    return a'
        ],
        K = S.copertura(cod, ['0, 1']);
    assert.deepEqual([K.fatte, K.prese], [[2, 6], ['2 -']]);
    const T = S.copertura(cod, ['5, 1', '4, 2']);
    assert.deepEqual([T.fatte.length, T.prese.sort()], [5, ['2 +', '2 -', '4 +', '4 -']]);
    assert.equal(S.esegui(cod, '1, 0', 200).esito, 'non finisce');
    assert.match(S.esegui(cod, '1').esito, /si ferma/);
    const M = S.scoperti(cod, ['5, 1', '4, 2']);
    assert.equal(M.length, S.mutanti(cod).length);
    for (const m of M) {
        const suo = cod.map((r, k) => (k + 1 === m.riga ? m.testo : r));
        assert.equal(
            m.prova !== null,
            ['5, 1', '4, 2'].some(p => S.esegui(suo, p).esito !== S.esegui(cod, p).esito)
        );
    }
    const tondo = ['def ordina(v):', '    return sorted(v)[:4]'],
        proprieta = 'len(esito) == len(v)';
    for (let seme = 1; seme < 9; seme++) {
        const { trovato } = S.cerca(tondo, proprieta, { seme });
        const { minimo, tentativi } = S.riduci(v => S.fallisce(tondo, proprieta, v), trovato);
        assert.deepEqual(minimo, [0, 0, 0, 0, 0]);
        assert.ok(tentativi.every(t => !t.male || S.fallisce(tondo, proprieta, t.v)));
    }
    assert.throws(() => S.fallisce(tondo, 'nome == 3', [1]), /proprietà/);
    assert.equal(S.cerca(['def f(v):', '    return list(v)'], 'result == v', { quanti: 30 }).trovato, null);
});

test('versioni: l’unione è simmetrica, ritrova i cambiamenti di una parte sola e mette insieme quelli lontani', () => {
    const n = interi(71),
        testo = U => U.pezzi.flatMap(p => p.righe);
    for (let giro = 0; giro < 200; giro++) {
        const base = Array.from({ length: 6 + n(6) }, (_, k) => 'r' + k),
            meta = 3 + n(base.length - 5),
            cambia = (v, da, a) =>
                v.flatMap((r, k) => (k < da || k > a ? [r] : [[r], [], [r + '!'], [r, 'nuova' + n(99)]][n(4)])),
            a = cambia(base, 0, meta - 2),
            b = cambia(base, meta, base.length),
            U = S.unione(base, a, b),
            V = S.unione(base, b, a);
        assert.equal(U.conflitti, 0);
        // le due modifiche sono separate dalla riga meta - 1, intatta
        const [taglioA, taglioB] = [a, b].map(v => v.indexOf(base[meta - 1]));
        assert.deepEqual(testo(U), [...a.slice(0, taglioA), ...b.slice(taglioB)]);
        assert.deepEqual(testo(V), testo(U));
        assert.deepEqual(testo(S.unione(base, a, base)), a);
        assert.deepEqual(testo(S.unione(base, a, a)), a);
    }
    assert.equal(S.unione(['x'], ['y'], ['z']).conflitti, 1);
    const storia = { A: [], B: ['A'], C: ['A'], D: ['B', 'C'], E: ['C'], F: ['D'] };
    assert.deepEqual(
        [S.basi(storia, 'B', 'E'), S.basi(storia, 'F', 'E'), S.basi(storia, 'D', 'B')],
        [['A'], ['C'], ['B']]
    );
    // due antenati comuni, nessuno superato dall'altro
    const incrocio = { A: [], B: ['A'], C: ['A'], D: ['B', 'C'], E: ['C', 'B'] };
    assert.deepEqual(S.basi(incrocio, 'D', 'E').sort(), ['B', 'C']);
});

test('dipendenze: piani solo senza cicli, e ogni freccia scende di almeno un piano', () => {
    const n = interi(81);
    for (let giro = 0; giro < 200; giro++) {
        const nomi = [...'ABCDEF'].slice(0, 2 + n(5)),
            usa = Object.fromEntries(nomi.map(a => [a, nomi.filter(b => a !== b && n(5) === 0)])),
            // chiusura con il metodo di Warshall
            R = Object.fromEntries(nomi.map(a => [a, new Set(usa[a])]));
        for (const k of nomi) for (const a of nomi) if (R[a].has(k)) R[k].forEach(b => R[a].add(b));
        for (const a of nomi) assert.deepEqual([...S.raggiunge(usa, a)].sort(), [...R[a]].sort());
        const inGiro = nomi.filter(a => R[a].has(a)),
            P = S.piani(usa);
        assert.deepEqual(S.cicli(usa).flat().sort(), inGiro);
        assert.equal(P === null, inGiro.length > 0);
        if (P) for (const a of nomi) for (const b of usa[a]) assert.ok(P[a] > P[b]);
        assert.equal(
            S.propagazione(usa).coppie,
            nomi.reduce((s, a) => s + new Set([a, ...R[a]]).size, 0)
        );
    }
    assert.ok(S.primaVersione('2.9.0', '2.10.0') < 0 && S.primaVersione('1.0.0', '1.0.0') === 0);
    assert.deepEqual(
        ['2.4.0', '2.4.7', '2.9.0', '3.0.0'].map(v => S.compatibile('^2.4.1', v)),
        [false, true, true, false]
    );
});
