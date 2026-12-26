// Il motore dell'informatica teorica (3.11.0): ogni parte confrontata con un metodo diverso, più lento e sicuro.
import test from 'node:test';
import assert from 'node:assert/strict';
import { eseguiPassi, leggiEspressione } from '../../src/frontiera/algoritmi.js';
import { caso } from '../../src/frontiera/algoritmi/ordina.js';
import { circuito, finale, probabilita } from '../../src/frontiera/circuiti.js';
import { assegnazioni, leggiFormula, soddisfa, valuta } from '../../src/frontiera/discreta/logica.js';
import * as T from '../../src/frontiera/teorica.js';

const interi = seme => {
        const r = caso(seme);
        return n => Math.floor(r() * n);
    },
    parole = (alfabeto, lunga) =>
        lunga ? parole(alfabeto, lunga - 1).flatMap(p => [...alfabeto].map(a => p + a)) : [''],
    finoA = (alfabeto, n) => Array.from({ length: n + 1 }, (_, k) => parole(alfabeto, k)).flat();

const CONTI = T.leggiGrammatica(['E -> E + E | E · E | ( E ) | 1 | 2 | 3']),
    BUONA = T.leggiGrammatica(['E -> T R', 'R -> + T R | ε', 'T -> F S', 'S -> * F S | ε', 'F -> ( E ) | n']);

test('grammatiche: quante letture ha una somma, e che ogni albero ricavi la sua parola', () => {
    // le coppie di parentesi possibili fra n+1 addendi sono i numeri di Catalan
    for (const [n, quanti] of [1, 1, 2, 5, 14, 42].entries()) {
        const p = Array.from({ length: n + 1 }, () => '1').join('+');
        assert.equal(T.alberi(CONTI, T.pezziDi(CONTI, p)).length, quanti);
    }
    const a = T.alberi(CONTI, T.pezziDi(CONTI, '1+2·3'));
    assert.deepEqual(a.map(T.valoreDi).sort(), [7, 9]);
    for (const x of a) {
        assert.deepEqual(T.foglieDi(x), ['1', '+', '2', '·', '3']);
        for (const verso of ['sinistra', 'destra'])
            assert.deepEqual(T.derivazione(x, verso).at(-1).simboli, T.foglieDi(x));
    }
    assert.throws(() => T.leggiGrammatica(['S a b']), /da rivedere/);
});
test('grammatiche: le parentesi in pari e le parole aⁿbⁿ, confrontate con un conteggio diretto', () => {
    const P = T.leggiGrammatica(['S -> S S | ( S ) | ε']),
        A = T.leggiGrammatica(['S -> a S b | ε']),
        inPari = p => {
            let n = 0;
            for (const c of p) if ((n += c === '(' ? 1 : -1) < 0) return false;
            return n === 0;
        };
    for (const p of finoA('()', 8)) assert.equal(T.alberi(P, [...p]).length > 0, inPari(p), p);
    for (const p of finoA('ab', 8))
        assert.equal(
            T.alberi(A, [...p]).length > 0,
            /^(a*)(b*)$/.test(p) && p.lastIndexOf('a') + 1 === p.length / 2,
            p
        );
});
test('analizzatore: la tabella delle espressioni e l’accordo con la ricerca di tutti gli alberi', () => {
    const { conflitti, primi, seguenti, spariscono } = T.tabellaPredittiva(BUONA);
    assert.equal(conflitti.length, 0);
    assert.deepEqual([...spariscono].sort(), ['R', 'S']);
    assert.deepEqual([...primi.E].sort(), ['(', 'n']);
    assert.deepEqual([...seguenti.T].sort(), ['$', ')', '+']);
    for (const p of finoA('n+*()', 5)) {
        const alberi = T.alberi(BUONA, [...p]),
            { accetta, passi } = T.analizza(BUONA, [...p]);
        assert.equal(accetta, alberi.length === 1, p);
        assert.ok(alberi.length < 2, 'la grammatica ha una lettura sola');
        if (accetta) assert.deepEqual(T.foglieDi(passi.at(-1).albero), [...p]);
    }
    assert.ok(T.tabellaPredittiva(CONTI).conflitti.length > 0);
    assert.throws(() => T.analizza(CONTI, ['1']), /non basta/);
});
test('triangolo: stesso verdetto della ricerca di tutti gli alberi', () => {
    const G = T.leggiGrammatica(['S -> A B | A C | S S', 'C -> S B', 'A -> a', 'B -> b']);
    assert.ok(T.aDuePezzi(G) && !T.aDuePezzi(BUONA));
    for (const p of finoA('ab', 8).filter(Boolean))
        assert.equal(T.triangolo(G, [...p]).accetta, T.alberi(G, [...p]).length > 0, p);
});

test('tessere: soluzioni note, soluzioni vere, certezza quando i resti finiscono', () => {
    const provate = [
        [
            [
                ['b', 'ca'],
                ['a', 'ab'],
                ['ca', 'a'],
                ['abc', 'c']
            ],
            5
        ],
        [
            [
                ['1', '111'],
                ['10111', '10'],
                ['10', '0']
            ],
            4
        ],
        [
            [
                ['10', '101'],
                ['011', '11'],
                ['101', '011']
            ],
            null
        ]
    ];
    for (const [tessere, lunga] of provate) {
        const { ordine, finita } = T.cercaTessere(tessere);
        assert.equal(ordine?.length ?? null, lunga);
        if (ordine) assert.ok(T.accosta(tessere, ordine).uguali);
        else assert.ok(finita);
    }
    // su tessere a caso: la ricerca con i resti contro tutte le file fino a sei tessere
    const a = interi(5),
        parola = () => Array.from({ length: 1 + a(3) }, () => 'ab'[a(2)]).join('');
    for (let k = 0; k < 40; k++) {
        const tessere = Array.from({ length: 3 }, () => [parola(), parola()]),
            { ordine } = T.cercaTessere(tessere, 4000);
        let corta = null;
        for (let n = 1; n <= 6 && corta === null; n++)
            if (parole('012', n).some(p => T.accosta(tessere, [...p].map(Number)).uguali)) corta = n;
        if (corta !== null || (ordine && ordine.length <= 6)) assert.equal(ordine?.length, corta);
    }
});
test('Collatz, tempo a scadenza, diagonale, caselle', () => {
    assert.deepEqual(T.collatz(6).via, [6, 3, 10, 5, 16, 8, 4, 2, 1]);
    assert.deepEqual([T.collatz(27).passi, T.collatz(27).cima], [111, 9232]);
    assert.equal(T.conTempo(30, 50)[26], null);
    assert.equal(T.conTempo(30, 200)[26], 111);
    const a = interi(3),
        tabella = Array.from({ length: 8 }, () => Array.from({ length: 8 }, () => a(2)));
    assert.ok(T.doveDifferisce(tabella, T.contraria(tabella)).every((d, k) => d >= 0 && d <= k));
    // la regola 90 è il triangolo di Tartaglia modulo 2
    const righe = T.cellule(
            90,
            Array.from({ length: 33 }, (_, k) => Number(k === 16)),
            15
        ),
        pari = (n, k) => (k < 0 || k > n ? 0 : (n & k) === k ? 1 : 0);
    righe.forEach((r, t) => r.forEach((v, i) => assert.equal(v, (i - 16 + t) % 2 ? 0 : pari(t, (i - 16 + t) / 2))));
});

test('somme: tutte le scelte, contate anche con una tabella', () => {
    const a = interi(9);
    for (let k = 0; k < 30; k++) {
        const numeri = Array.from({ length: 8 }, () => 1 + a(20)),
            totale = 10 + a(60),
            modi = [1, ...Array(totale).fill(0)];
        for (const n of numeri) for (let s = totale; s >= n; s--) modi[s] += modi[s - n];
        assert.equal(T.sommeGiuste(numeri, totale).giuste.length, modi[totale]);
    }
});
test('dalle clausole al grafo: un nodo per clausola senza archi in comune se e solo se c’è un’assegnazione', () => {
    const a = interi(21);
    let si = 0;
    for (let k = 0; k < 60; k++) {
        const clausole = Array.from({ length: 5 }, () => {
                const scelti = ['x', 'y', 'z'].toSorted(() => a(3) - 1).slice(0, 2);
                return scelti.map(n => (a(2) ? n : '!' + n));
            }),
            { nodi, archi } = T.grafoDiClausole(clausole),
            oggetti = clausole.map(c => Object.fromEntries(c.map(s => [s.replace('!', ''), !s.startsWith('!')]))),
            esiste = Boolean(soddisfa(oggetti).valori),
            provate = assegnazioni(['x', 'y', 'z']).some(v => T.soddisfatte(clausole, v).every(Boolean));
        assert.equal(T.indipendenteMassimo(nodi.length, archi).length === clausole.length, provate);
        assert.equal(esiste, provate);
        const numeri = clausole.map(c => c.map(s => (s.startsWith('!') ? -1 : 1) * ('xyz'.indexOf(s.at(-1)) + 1)));
        assert.equal(T.decidi(numeri).vero, provate);
        si += provate;
    }
    assert.ok(si > 5 && si < 55);
});
test('insiemi di nodi: senza archi in comune quando gli altri coprono tutti gli archi', () => {
    const archi = [
            [0, 1],
            [1, 2],
            [2, 3],
            [3, 0],
            [1, 3],
            [3, 4]
        ],
        tutti = [0, 1, 2, 3, 4];
    for (let m = 0; m < 32; m++) {
        const v = tutti.filter(k => (m >> k) & 1),
            altri = tutti.filter(k => !v.includes(k));
        assert.equal(!T.inConflitto(archi, v).length, !T.scoperti(archi, altri).length);
    }
});
test('soglia: poche clausole si soddisfano quasi sempre, molte quasi mai', () => {
    const v = T.soglia({ variabili: 20, rapporti: [2, 4.3, 8], prove: 30 });
    assert.equal(v[0].quota, 1);
    assert.ok(v[1].quota > 0.3 && v[1].quota < 0.95);
    assert.equal(v[2].quota, 0);
});

test('gioco: il vincitore con le regole del per ogni e dell’esiste', () => {
    const f = '(x | y) & (!x | z) & (y | !z)',
        F = leggiFormula(f),
        vale = (x, y, z) => valuta(F, { x, y, z }),
        due = [true, false];
    const { radice, foglie } = T.gioco(f, [
        ['E', 'x'],
        ['A', 'y'],
        ['E', 'z']
    ]);
    assert.equal(foglie, 8);
    assert.equal(
        radice.vince,
        due.some(x => due.every(y => due.some(z => vale(x, y, z))))
    );
    assert.equal(
        T.gioco(f, [
            ['A', 'x'],
            ['E', 'y'],
            ['E', 'z']
        ]).radice.vince,
        due.every(x => due.some(y => due.some(z => vale(x, y, z))))
    );
});
test('testimoni: mai contro un primo, almeno tre quarti contro un composto dispari', () => {
    const primo = n => {
        for (let d = 2; d * d <= n; d++) if (n % d === 0) return false;
        return true;
    };
    for (let n = 5; n < 700; n += 2) {
        const v = T.testimoni(n),
            quanti = v.filter(Boolean).length;
        if (primo(n)) assert.equal(quanti, 0, `${n}`);
        else assert.ok(quanti >= (3 / 4) * (n - 1) - 1e-9, `${n}: ${quanti} su ${n - 1}`);
    }
});
test('maggioranza: la formula contro tutte le file di esiti', () => {
    for (const k of [1, 3, 5, 9])
        for (const p of [0.1, 1 / 3, 0.45]) {
            let s = 0;
            for (let m = 0; m < 2 ** k; m++) {
                const sbagli = [...m.toString(2)].filter(c => c === '1').length;
                if (2 * sbagli > k) s += p ** sbagli * (1 - p) ** (k - sbagli);
            }
            assert.ok(Math.abs(s - T.maggioranzaSbaglia(k, p)) < 1e-12);
        }
});
test('cammini: le somme delle ampiezze danno le probabilità del simulatore di circuiti', () => {
    for (const mosse of [['H'], ['H', 'H'], ['H', 'Z', 'H'], ['H', 'X', 'H'], ['X', 'H', 'Z', 'H', 'H']]) {
        const vere = probabilita(
                finale(
                    circuito(
                        1,
                        mosse.map(p => ({ p, su: 0 }))
                    )
                )
            ),
            { probabilita: mie } = T.cammini('qubit', mosse);
        vere.forEach((p, k) => assert.ok(Math.abs(p - mie[k]) < 1e-12, `${mosse} ${p} ${mie[k]}`));
    }
    assert.deepEqual(T.cammini('moneta', ['lancia', 'lancia']).probabilita, [0.5, 0.5]);
});

const nonna = (t, strategia) => T.riduci(T.leggiTermine(t), { strategia, massimo: 300, largo: 3000 }),
    ultimo = r => r.passi.at(-1).t;
test('lambda: numeri, scelte e coppie danno i conti giusti', () => {
    for (let m = 0; m < 4; m++)
        for (let n = 0; n < 4; n++) {
            assert.equal(T.numeroDi(ultimo(nonna(`PIU ${m} ${n}`))), m + n);
            assert.equal(T.numeroDi(ultimo(nonna(`PER ${m} ${n}`))), m * n);
            if (m > 1) assert.equal(T.numeroDi(ultimo(nonna(`ALLA ${m} ${n + 1}`))), m ** (n + 1));
        }
    const uguale = (a, b) => assert.equal(T.senzaNomi(ultimo(nonna(a))), T.senzaNomi(T.leggiTermine(b)), a);
    uguale('NON VERO', 'FALSO');
    uguale('E VERO FALSO', 'FALSO');
    uguale('O FALSO VERO', 'VERO');
    uguale('EZERO 0', 'VERO');
    uguale('EZERO 3', 'FALSO');
    uguale('PRIMO (COPPIA a b)', 'a');
    uguale('S K K a', 'a');
});
test('lambda: nomi legati, catture evitate, scrittura che si rilegge', () => {
    assert.equal(T.scriviTermine(ultimo(nonna('(\\x y. x) y'))), 'λy′. y');
    assert.equal(T.scriviTermine(T.leggiTermine('(\\x. x) (\\y. y) (a b) c')), '(λx. x) (λy. y) (a b) c');
    assert.throws(() => T.leggiTermine('(\\x. x'), /parentesi/);
    assert.throws(() => T.leggiTermine('\\. x'), /nome/);
    const a = interi(13),
        termine = n =>
            n < 1
                ? { x: 'xyz'[a(3)] }
                : a(2)
                  ? { x: 'xyz'[a(3)], corpo: termine(n - 1) }
                  : { f: termine(n - 1), a: termine(n - 1) };
    let finiti = 0;
    for (let k = 0; k < 300; k++) {
        const t = termine(4),
            testo = T.scriviTermine(t);
        assert.equal(T.scriviTermine(T.leggiTermine(testo)), testo);
        const [fuori, dentro] = ['fuori', 'dentro'].map(strategia => T.riduci(t, { strategia, massimo: 80 }));
        // due strategie che finiscono arrivano allo stesso termine, a meno dei nomi; se finisce «dentro» finisce «fuori»
        if (dentro.finito) {
            assert.ok(fuori.finito, testo);
            assert.equal(T.senzaNomi(ultimo(fuori)), T.senzaNomi(ultimo(dentro)), testo);
            finiti++;
        }
    }
    assert.ok(finiti > 200);
    assert.ok(nonna('K a OMEGA').finito && !nonna('K a OMEGA', 'dentro').finito);
    assert.equal(nonna('\\x. (\\y. y) x', 'valore').passi.length, 1);
});
test('tipi: quelli noti, gli errori, e chi ha un tipo si ferma', () => {
    const tipo = s => {
        const { tipo } = T.deduci(T.leggiTermine(s, () => null));
        return tipo && T.tipoPulito(tipo);
    };
    for (const [s, t] of [
        ['\\x. x', 'a → a'],
        ['\\x y. x', 'a → b → a'],
        ['\\f g x. f (g x)', '(a → b) → (c → a) → c → b'],
        ['\\x y z. x z (y z)', '(a → b → c) → (a → b) → a → c'],
        ['\\f x. f (f x)', '(a → a) → a → a'],
        ['pari (succ zero)', 'Bool'],
        ['\\x. x x', null],
        ['succ vero', null]
    ])
        assert.equal(tipo(s), t, s);
    const a = interi(31),
        termine = (n, nomi) =>
            n < 1 || !a(4)
                ? nomi.length
                    ? { x: nomi[a(nomi.length)] }
                    : { x: 'x', corpo: { x: 'x' } }
                : a(2)
                  ? { x: 'xyzw'[nomi.length % 4], corpo: termine(n - 1, [...nomi, 'xyzw'[nomi.length % 4]]) }
                  : { f: termine(n - 1, nomi), a: termine(n - 1, nomi) };
    let conTipo = 0;
    for (let k = 0; k < 400; k++) {
        const t = termine(5, []),
            { tipo } = T.deduci(t);
        if (!tipo) continue;
        conTipo++;
        const r = T.riduci(t, { massimo: 400, largo: 5000 });
        assert.ok(r.finito, T.scriviTermine(t));
        // ridurre conserva il tipo, o ne ammette uno più generale: qui basta che resti un tipo
        assert.ok(T.deduci(ultimo(r)).tipo, T.scriviTermine(t));
    }
    assert.ok(conTipo > 100, `${conTipo}`);
});

test('prove: la condizione iniziale vale proprio quando, eseguendo, vale quella finale', () => {
    const a = interi(47),
        numero = () => a(7) - 3,
        conto = () => [`x + ${1 + a(3)}`, `y - x`, `2 * x - y`, `x * y`, `${numero()} - y`, `(x + 1) * (x - y)`][a(6)],
        confronto = () => `${conto()} ${['<', '<=', '==', '!=', '>', '>='][a(6)]} ${['x', 'y', numero()][a(3)]}`;
    for (let k = 0; k < 60; k++) {
        const assegna = rientro => `${rientro}${'xy'[a(2)]} = ${conto()}`,
            codice = [assegna(''), `if ${confronto()}:`, assegna('    '), 'else:', assegna('    '), assegna('')],
            fine = a(2) ? confronto() : `${confronto()} ${a(2) ? 'and' : 'or'} ${confronto()}`,
            { inizio, note } = T.risaliProgramma(codice, fine);
        assert.equal(T.scriviEspressione(inizio), T.scriviEspressione(note[1]));
        // la scritta si rilegge con lo stesso significato
        const riletta = /vero|falso/.test(T.scriviEspressione(inizio))
            ? inizio
            : leggiEspressione(T.scriviEspressione(inizio));
        for (let p = 0; p < 20; p++) {
            const valori = { x: BigInt(numero()), y: BigInt(numero()) },
                corsa = eseguiPassi(codice, { valori }),
                dopo = Object.fromEntries(corsa.passi.at(-1).cornici[0].variabili.map(([n, v]) => [n, BigInt(v.s)]));
            assert.equal(
                Boolean(T.calcola(inizio, valori)),
                Boolean(T.calcola(leggiEspressione(fine), dopo)),
                codice.join('\n')
            );
            assert.equal(Boolean(T.calcola(riletta, valori)), Boolean(T.calcola(inizio, valori)));
        }
    }
});
test('prove: gli obblighi di un ciclo, giusti e sbagliati', () => {
    const divisione = ['r = x', 'q = 0', 'while r >= y:', '    r = r - y', '    q = q + 1'],
        obblighi = (codice, fine, I) =>
            T.risaliProgramma(codice, fine, I).obblighi.map(o => T.controesempio(o.prima, o.dopo));
    assert.deepEqual(obblighi(divisione, 'x == q * y + r and r < y', 'x == q * y + r'), [null, null]);
    assert.equal(T.scriviEspressione(T.risaliProgramma(divisione, 'r < y', 'x == q * y + r').inizio), 'vero');
    // una proprietà troppo debole lascia passare un'uscita sbagliata; una falsa si rompe nel giro
    assert.ok(obblighi(divisione, 'x == q * y + r and r < y', 'r <= x')[1]);
    assert.ok(obblighi(divisione, 'r < y', 'q == 0')[0]);
    const gauss = ['while i < n:', '    i = i + 1', '    s = s + i'],
        fine = 's == n * (n + 1) // 2';
    assert.deepEqual(obblighi(gauss, fine, 's == i * (i + 1) // 2 and i <= n'), [null, null]);
    assert.ok(obblighi(gauss, fine, 's == i * (i + 1) // 2')[1], 'senza i ≤ n si può uscire oltre n');
    assert.throws(() => T.risaliProgramma(['while x > 0:', '    x = x - 1'], 'x == 0'), /serve una proprietà/);
    assert.throws(() => T.risaliProgramma(['for k in [1]:', '    x = k'], 'x == 1'), /accetta/);
});
