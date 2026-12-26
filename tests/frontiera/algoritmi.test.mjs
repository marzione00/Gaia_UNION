// Il motore degli algoritmi (3.10.0): il piccolo Python confrontato con quello vero, strutture dati, ordinamenti, costi e
// tecniche di progetto confrontati con metodi più lenti e sicuri.
import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import {
    aggiungi,
    alberoRicorrenza,
    allunga,
    alPiuVicino,
    altezza,
    cammini,
    caso,
    cresci,
    CRESCITE,
    decisioni,
    distanza,
    eMucchio,
    eseguiPassi,
    esponente,
    fila,
    finoA,
    flussoMassimo,
    foglie,
    giriDiArchi,
    giroMigliore,
    goloso,
    impronta,
    inFila,
    inOrdineDiFrecce,
    inversioni,
    lungo,
    massimoCompatibili,
    minimoConfronti,
    mucchio,
    nodiDi,
    ORDINA,
    ordina,
    perAlbero,
    principale,
    profonditaMassima,
    raddrizza,
    ricercaMedia,
    risali,
    sorpasso,
    spargi,
    strada,
    unisci,
    zaino
} from '../../src/frontiera/algoritmi.js';

const vicino = (a, b, nota = '', e = 1e-9) => assert.ok(Math.abs(a - b) <= e, `${nota}: ${a} e ${b}`),
    interi = seme => {
        const r = caso(seme);
        return n => Math.floor(r() * n);
    };

const PROGRAMMI = [
    `a, b = 48, 18
while b:
    a, b = b, a % b
print(a)`,
    `def fatt(n):
    if n < 2:
        return 1
    return n * fatt(n - 1)
print(fatt(20), fatt(25))`,
    `v = [3, 1, 2]
w = v
w.append(9)
print(v, w is v, v == w, v[1:3], v[-1], v[:2], v[-2:], -7 // 2, -7 % 3, 7 // -2, 7 % -3, 7 / 2, 2 ** 10, 2 ** -1)
d = {'a': 1, 'b': [1, 2]}
d['c'] = (1, 'x')
for k, x in d.items():
    print(k, x)
print(d, len(d), 'a' in d, 'z' not in d, sorted([3, 1, 2]), max(3, 5), min([4, 2]), sum([1, 2.5]))
print([x * x for x in range(5) if x % 2 == 0], 0 <= 3 < 5, not True, None, 1 if v else 2)`,
    `def ordina(v):
    for i in range(1, len(v)):
        x = v[i]
        j = i - 1
        while j >= 0 and v[j] > x:
            v[j + 1] = v[j]
            j -= 1
        v[j + 1] = x
    return v
print(ordina([5, 2, 9, 1, 5]))`,
    `s = 'uno due  tre'
print(s.split(), ','.join(s.split()), s.upper(), 'a' * 3, 0.1 + 0.2, 1e20, 3.0, 1 / 3, round(2.5), round(3.5))
print(int('42'), float('1.5'), -0.0, 1e-5, 123456789.125, 2.5 // 1, -2.5 % 2)
for i, c in enumerate('ab'):
    if c == 'b':
        break
    else:
        continue
print(i, c, ord('a'), chr(98), list(zip([1, 2], 'xy')))
print("it's", ["it's", 'a\\nb'], {1: 2, 2.0: 3}, (1,), (), range(3), range(1, 9, 2), [True, 1 == 1.0])`,
    `t = [[0] * 3 for i in range(2)]
t[0][1] = 5
u = [[0]] * 2
u[0][0] = 7
print(t, t[1], u)
v = [5, 3, 8]
v.insert(1, 9); v.pop(0) if False else v.pop(0)`.split(';')[0],
    `def cambia(v, n):
    v += [n]
    n += 1
    return n
a = [1]
k = 5
r = cambia(a, k)
print(a, k, r)
b = a + [2]
a[0] = 'z'
print(a, b, a[0] == 'z' and b[0] == 1)`,
    `c = {}
for p in 'a b a c b a'.split():
    c[p] = c.get(p, 0) + 1
print(c, sorted(c.items()), [c[k] for k in sorted(c)])
i = 0
while True:
    i += 1
    if i == 3:
        continue
    if i > 5: break
    print(i)
assert i == 6`
];
test('il piccolo Python scrive ciò che scrive quello vero', () => {
    for (const p of PROGRAMMI) {
        const e = eseguiPassi(p);
        assert.equal(e.guasto, null, p);
        assert.equal(e.uscita, execFileSync('python3', ['-c', p]).toString(), p);
        assert.equal(e.passi.at(-1).uscita, e.uscita);
    }
});
test('gli sbagli dicono la riga e il motivo, i programmi senza fine si fermano', () => {
    const riga = p => eseguiPassi(p).guasto?.riga;
    assert.equal(riga('x = 1\nprint(y)'), 2);
    assert.equal(riga('v = [1]\nv[3]'), 2);
    assert.equal(riga('def f():\n    x = x + 1\n    return x\nx = 1\nf()'), 2);
    assert.equal(riga("a = 1\nb = 'x' + a"), 2);
    assert.equal(riga('a = 3\nassert a == 4'), 2);
    assert.equal(riga('def f(n):\n    return f(n + 1)\nf(1)'), 2);
    for (const p of ['if 1:\nx = 2', 'x = (1', 'x = 5 +', '1 = x', 'x = 3 $ 2', 'if True\n    x = 1', 'x = 1\n  y = 2'])
        assert.throws(() => eseguiPassi(p), p);
    const e = eseguiPassi('n = 0\nwhile True:\n    n += 1', { massimo: 90 });
    assert.ok(e.sospesa && e.passi.length === 90 && !e.guasto);
});
test('i passi portano variabili, oggetti condivisi, visite di ogni riga e la proprietà promessa', () => {
    const e = eseguiPassi('v = [1, 2]\nw = v\nw.append(3)'),
        fine = e.passi.at(-1),
        [[, v], [, w]] = fine.cornici[0].variabili.filter(([n]) => n !== 'print');
    assert.equal(v.id, w.id);
    assert.deepEqual(
        fine.oggetti[v.id].v.map(x => x.s),
        ['1', '2', '3']
    );
    const s = eseguiPassi('s = 0\ni = 0\nwhile i < 5:\n    s += i\n    i += 1', {
        invariante: { riga: 3, testo: 's == i * (i - 1) // 2' }
    });
    assert.deepEqual(s.conta, { 1: 1, 2: 1, 3: 6, 4: 5, 5: 5 });
    assert.deepEqual(
        s.passi.filter(p => p.riga === 3).map(p => p.vale),
        [true, true, true, true, true, true]
    );
    const f = eseguiPassi('def f(n):\n    return n if n < 2 else f(n - 1) + f(n - 2)\nf(5)');
    assert.equal(f.passi.filter(p => p.ritorno).length, 15);
    assert.equal(Math.max(...f.passi.map(p => p.cornici.length)), 6);
});

test('le tabelle hash tengono ogni chiave dove la si ritrova', () => {
    const k = interi(3);
    for (let giro = 0; giro < 30; giro++) {
        const chiavi = [...new Set(Array.from({ length: 9 }, () => k(200)))];
        for (const modo of ['liste', 'vicini']) {
            const fine = spargi(chiavi, { posti: 11, modo }).at(-1);
            assert.deepEqual(
                fine.tabella.flat().sort((a, b) => a - b),
                chiavi.toSorted((a, b) => a - b)
            );
            assert.ok(ricercaMedia(fine.tabella, modo) >= 1);
        }
    }
    assert.equal(spargi([1, 2, 3], { posti: 2, modo: 'vicini' }).at(-1).piena, true);
    assert.equal(impronta('ab'), 97 * 31 + 98);
});
test('gli alberi restano ordinati, e quelli bilanciati restano bassi', () => {
    const k = interi(5);
    for (let giro = 0; giro < 40; giro++) {
        const chiavi = Array.from({ length: 30 }, () => k(500)),
            libero = cresci(chiavi, false).at(-1).radice,
            pari = cresci(chiavi).at(-1).radice,
            ordinate = [...new Set(chiavi)].sort((a, b) => a - b);
        assert.deepEqual(inFila(libero), ordinate);
        assert.deepEqual(inFila(pari), ordinate);
        const regge = n => !n || (Math.abs(altezza(n.s) - altezza(n.d)) <= 1 && regge(n.s) && regge(n.d));
        assert.ok(regge(pari) && altezza(pari) <= altezza(libero));
        assert.ok(cammini(pari) <= cammini(libero));
    }
    const inOrdine = Array.from({ length: 15 }, (_, i) => i + 1);
    assert.deepEqual(
        [altezza(cresci(inOrdine, false).at(-1).radice), altezza(cresci(inOrdine).at(-1).radice)],
        [15, 4]
    );
    // un albero vecchio resta com'era
    const a = aggiungi(aggiungi(null, 2), 1);
    aggiungi(a, 3);
    assert.deepEqual(inFila(a), [1, 2]);
});
test('un mucchio restituisce le chiavi in ordine, i gruppi seguono i legami', () => {
    const k = interi(8);
    for (let giro = 0; giro < 30; giro++) {
        const v = Array.from({ length: 12 }, () => k(60)),
            passi = mucchio([...v, ...v.map(() => 'togli')]);
        assert.ok(passi.filter(p => p.fine).every(p => eMucchio(p.v)));
        assert.deepEqual(
            passi.filter(p => 'fuori' in p).map(p => p.fuori),
            v.toSorted((a, b) => a - b)
        );
        const coppie = Array.from({ length: 9 }, () => [k(10), k(10)]);
        const gruppi = Array.from({ length: 10 }, (_, i) => i);
        for (const [a, b] of coppie) {
            const [x, y] = [gruppi[a], gruppi[b]];
            gruppi.forEach((g, i) => g === y && (gruppi[i] = x));
        }
        const cima = (p, x) => (p[x] === x ? x : cima(p, p[x]));
        for (const opzioni of [{}, { basso: false, accorcia: false }]) {
            const { padre } = unisci(10, coppie, opzioni).at(-1);
            for (let a = 0; a < 10; a++)
                for (let b = 0; b < 10; b++) assert.equal(cima(padre, a) === cima(padre, b), gruppi[a] === gruppi[b]);
        }
    }
});

test('i sei algoritmi ordinano ogni disposizione; i conti sono quelli noti', () => {
    for (const disposizione of ['caso', 'ordinata', 'rovesciata', 'quasi', 'ripetuta'])
        for (const nome of Object.keys(ORDINA))
            for (const n of [0, 1, 2, 9, 40]) {
                const v = fila(n, disposizione, n + 1),
                    o = ordina(v, nome);
                assert.deepEqual(
                    o.v,
                    v.toSorted((a, b) => a - b),
                    `${nome}, ${disposizione}, ${n}`
                );
                assert.deepEqual(ordina(v, nome, { ricorda: false }).confronti, o.confronti);
            }
    const v = fila(30),
        conta = (w, a, o) => ordina(w, a, { ricorda: false, ...o }).confronti;
    assert.equal(conta(v, 'selezione'), 435);
    assert.equal(ordina(v, 'inserimento').spostamenti, 2 * inversioni(v));
    assert.equal(conta(fila(30, 'ordinata'), 'inserimento'), 29);
    assert.equal(conta(fila(30, 'ordinata'), 'rapido'), 435);
    assert.ok(conta(fila(30, 'ordinata'), 'rapido', { perno: 'mezzo' }) < 130);
    // in media il perno a caso fa circa 2(n+1)H(n) − 4n confronti
    let s = 0;
    for (let seme = 0; seme < 3000; seme++) s += conta(fila(30, 'ordinata'), 'rapido', { perno: 'caso', seme });
    const H = Array.from({ length: 30 }, (_, k) => 1 / (k + 1)).reduce((a, b) => a + b, 0);
    vicino(s / 3000, 2 * 31 * H - 120, 'confronti medi', 1.5);
});
test('l’albero dei confronti ha una foglia per ogni ordine', () => {
    for (const [n, quante, alto] of [
        [2, 2, 1],
        [3, 6, 3],
        [4, 24, 6]
    ]) {
        const D = decisioni(n);
        assert.equal(new Set(foglie(D).map(String)).size, quante);
        assert.equal(profonditaMassima(D), alto);
    }
    assert.deepEqual([3, 4, 5, 12].map(minimoConfronti), [3, 5, 7, 29]);
    const via = strada(decisioni(3), [30, 10, 20]);
    assert.deepEqual(via.at(-1).ordine, [1, 2, 0]);
});

test('crescite, ricorrenze, liste che raddoppiano', () => {
    for (const nome of Object.keys(CRESCITE)) {
        const n = finoA(nome, 1e6);
        if (n < 1e17) assert.ok(CRESCITE[nome].f(n) <= 1e6 && CRESCITE[nome].f(n + 1) > 1e6, nome);
    }
    assert.deepEqual([finoA('quadrato', 1e9), finoA('cubo', 1e9), finoA('esponenziale', 1e9)], [31622, 1000, 29]);
    assert.equal(sorpasso(['nlogn', 10], ['quadrato', 1]), 59);
    const T = (a, b, p, n) => (n <= 1 ? 1 : a * T(a === undefined ? 0 : a, b, p, n / b) + n ** p);
    for (const [a, b, p, atteso] of [
        [2, 2, 1, 'pari'],
        [3, 2, 1, 'foglie'],
        [2, 2, 2, 'radice'],
        [8, 2, 2, 'foglie'],
        [4, 2, 2, 'pari']
    ]) {
        vicino(alberoRicorrenza({ a, b, p, n: 64 }).totale, T(a, b, p, 64), `T con ${a}, ${b}, ${p}`);
        assert.equal(principale({ a, b, p }).caso, atteso);
    }
    const L = allunga(1000);
    assert.ok(L.every(x => x.medio < 3 && x.posti >= x.n && (x.posti < 2 * x.n || x.n === 1)));
    assert.ok(allunga(1000, 10).at(-1).medio > 45);
    vicino(esponente([10, 20, 40, 80].map(n => [n, 3 * n ** 2])).pendenza, 2);
});

test('golosi e tabelle, confrontati con la ricerca di tutti i casi', () => {
    const k = interi(12);
    let peggio = 0;
    for (let giro = 0; giro < 60; giro++) {
        const I = Array.from({ length: 9 }, (_, i) => {
                const a = k(20);
                return ['ABCDEFGHI'[i], a, a + 1 + k(8)];
            }),
            quanti = r => goloso(I, r).filter(x => x.preso).length,
            m = massimoCompatibili(I);
        assert.equal(quanti('fine'), m);
        if (quanti('inizio') < m) peggio++;
        const O = Array.from({ length: 8 }, (_, i) => [i, 1 + k(9), 1 + k(30)]),
            migliore = Math.max(
                ...Array.from({ length: 256 }, (_, s) => {
                    const dentro = O.filter((_, i) => (s >> i) & 1);
                    return dentro.reduce((a, o) => a + o[1], 0) <= 20 ? dentro.reduce((a, o) => a + o[2], 0) : 0;
                })
            ),
            Z = zaino(O, 20);
        assert.equal(Z.valore, migliore);
        assert.equal(
            Z.scelti.reduce((a, i) => a + O[i][2], 0),
            migliore
        );
    }
    assert.ok(peggio > 10);
    const lenta = (a, b) =>
        !a || !b
            ? a.length + b.length
            : a[0] === b[0]
              ? lenta(a.slice(1), b.slice(1))
              : 1 + Math.min(lenta(a.slice(1), b), lenta(a, b.slice(1)), lenta(a.slice(1), b.slice(1)));
    for (const [a, b] of [
        ['gatto', 'gelato'],
        ['treno', 'terno'],
        ['', 'abc'],
        ['casa', 'casa'],
        ['kitten', 'sitting']
    ]) {
        const T = distanza(a, b),
            via = risali(T);
        assert.equal(T.at(-1).at(-1).v, lenta(a, b), `${a}, ${b}`);
        assert.equal(via.filter(([i, j]) => ['cambia', 'togli', 'metti'].includes(T[i][j].da)).length, lenta(a, b));
    }
});
test('cammini con pesi negativi, frecce in ordine, flussi e tagli', () => {
    const k = interi(21);
    for (let giro = 0; giro < 60; giro++) {
        const archi = [];
        for (let a = 0; a < 6; a++)
            for (let b = 0; b < 6; b++) if (a !== b && k(10) < 4) archi.push(['ABCDEF'[a], 'ABCDEF'[b], k(12) - 2]);
        if (!archi.length || !nodiDi(archi).includes('A')) continue;
        const nodi = nodiDi(archi),
            D = Object.fromEntries(nodi.map(x => [x, Object.fromEntries(nodi.map(y => [y, x === y ? 0 : Infinity]))]));
        for (const [a, b, p] of archi) D[a][b] = Math.min(D[a][b], p);
        for (const m of nodi)
            for (const a of nodi) for (const b of nodi) D[a][b] = Math.min(D[a][b], D[a][m] + D[m][b]);
        const negativo = nodi.some(x => D[x][x] < 0 && D.A[x] < Infinity),
            B = giriDiArchi(archi, 'A');
        assert.equal(B.negativo, negativo);
        if (!negativo) assert.deepEqual(B.d, D.A);
        const O = inOrdineDiFrecce(archi),
            ciclo = nodi.some(x => archi.some(([a, b]) => a === x && raggiunge(archi, b, x)));
        assert.equal(O === null, ciclo);
        if (O) assert.ok(archi.every(([a, b]) => O.indexOf(a) < O.indexOf(b)));
        // il flusso massimo è il taglio più piccolo fra tutti
        const capaci = archi.map(([a, b, p]) => [a, b, Math.max(1, p)]);
        if (!nodi.includes('F')) continue;
        const F = flussoMassimo(capaci, 'A', 'F'),
            altri = nodi.filter(x => x !== 'A' && x !== 'F');
        let minimo = Infinity;
        for (let s = 0; s < 2 ** altri.length; s++) {
            const lato = new Set(['A', ...altri.filter((_, i) => (s >> i) & 1)]);
            minimo = Math.min(
                minimo,
                capaci.reduce((c, [a, b, p]) => c + (lato.has(a) && !lato.has(b) ? p : 0), 0)
            );
        }
        assert.equal(F.valore, minimo);
        assert.equal(
            F.taglio.reduce((c, i) => c + capaci[i][2], 0),
            minimo
        );
        for (const x of altri) {
            const bilancio = capaci.reduce((c, [a, b], i) => c + (b === x ? F.f[i] : 0) - (a === x ? F.f[i] : 0), 0);
            assert.equal(bilancio, 0);
        }
    }
});
function raggiunge(archi, a, x, visti = new Set()) {
    if (a === x) return true;
    if (visti.has(a)) return false;
    visti.add(a);
    return archi.some(([p, q]) => p === a && raggiunge(archi, q, x, visti));
}
test('un giro fra le città: il migliore, e quanto se ne allontanano le scorciatoie', () => {
    const k = interi(30);
    for (let giro = 0; giro < 15; giro++) {
        const P = Array.from({ length: 8 }, () => [k(100), k(100)]),
            m = lungo(giroMigliore(P), P);
        const tutti = (via, liberi) =>
            liberi.length
                ? Math.min(
                      ...liberi.map(x =>
                          tutti(
                              [...via, x],
                              liberi.filter(y => y !== x)
                          )
                      )
                  )
                : lungo(via, P);
        if (giro < 3) vicino(m, tutti([0], [1, 2, 3, 4, 5, 6, 7]), 'giro migliore', 1e-6);
        const v = alPiuVicino(P),
            R = raddrizza(v, P),
            A = perAlbero(P);
        for (const g of [v, R.at(-1), A.giro]) {
            assert.deepEqual(
                g.toSorted((a, b) => a - b),
                [0, 1, 2, 3, 4, 5, 6, 7]
            );
            assert.ok(lungo(g, P) >= m - 1e-9);
        }
        R.slice(1).forEach((g, i) => assert.ok(lungo(g, P) < lungo(R[i], P)));
        assert.ok(lungo(A.giro, P) <= 2 * m + 1e-9);
    }
});
