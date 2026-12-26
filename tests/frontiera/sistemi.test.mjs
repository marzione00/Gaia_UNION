// Il motore dei sistemi di calcolo (3.9.0): ogni parte è confrontata con chi quel mestiere lo fa davvero, cioè i numeri di
// JavaScript, il processore della macchina, SQLite, oppure con un conto fatto per un'altra strada.
import test from 'node:test';
import assert from 'node:assert/strict';
import {
    aBit,
    albero,
    AlberoB,
    arrotonda,
    bilancio,
    chiavi,
    chiusura,
    conflitti,
    conSegno,
    controllo,
    dividi,
    esadecimale,
    esegui,
    FORMATI,
    griglia,
    imbusta,
    indici,
    instrada,
    interroga,
    leggiDipendenza,
    leggiStoria,
    livelli,
    mancate,
    onda,
    pianifica,
    propaga,
    resa,
    RETI,
    reteDi,
    righe,
    segui,
    simula,
    somma,
    spedisci,
    tabella,
    tempoMedio,
    traduci,
    utf8,
    violazioni,
    virgola
} from '../../src/frontiera/sistemi.js';
import { haNativo, nativo } from './aiuti-asm.mjs';

/** Numeri a caso sempre uguali. */
function caso(seme) {
    let s = seme;
    return n => ((s = (s * 1103515245 + 12345) & 0x7fffffff) >> 8) % n;
}

test('interi: con e senza segno, esadecimale, somma con i due errori', () => {
    assert.equal(aBit(-5, 8), '11111011');
    for (let a = 0; a < 256; a += 7)
        for (let b = 0; b < 256; b += 5) {
            const [x, y] = [aBit(a, 8), aBit(b, 8)],
                s = somma(x, y),
                [p, q] = [conSegno(x) + conSegno(y), a + b];
            assert.equal(parseInt(s.bit, 2), q % 256);
            assert.equal(s.riporto, q > 255);
            assert.equal(s.traboccamento, p > 127 || p < -128);
        }
    assert.equal(esadecimale('1011111011101111'), 'BEEF');
});

test('virgola mobile: gli stessi bit del formato a 32, e la griglia del formato a 8', () => {
    const f = new Float32Array(1),
        u = new Uint32Array(f.buffer),
        k = caso(3);
    const prova = x => {
        f[0] = x;
        const bit = arrotonda(x, FORMATI.singola);
        assert.equal(parseInt(bit, 2), u[0], `${x}`);
        assert.ok(Object.is(virgola(bit, FORMATI.singola).valore, f[0]), `${x}`);
    };
    [0, -0, 1, 0.1, -2.5, 1 / 3, 1e-45, 1e-40, 3.4e38, 3.5e38, Infinity, 16777217, 0.5 + 2 ** -25].forEach(prova);
    for (let i = 0; i < 4000; i++) prova((k(2e6) - 1e6) * 2 ** (k(300) - 160));
    const G = griglia(FORMATI.mini);
    assert.ok(G.every((v, i) => !i || v > G[i - 1]));
    assert.deepEqual([G.length, G[1], G.at(-1)], [120, 2 ** -9, 240]);
});

test('UTF-8: gli stessi byte del browser', () => {
    const testo = 'aè€😀Ωñ一\n~';
    const byte = utf8(testo).flatMap(c => c.byte.map(b => parseInt(b.bit, 2)));
    assert.deepEqual(byte, [...new TextEncoder().encode(testo)]);
});

test('porte: tavole, ritardi, memoria, contatore', () => {
    const colonna = r => righe(r).map(x => x.fuori.join(''));
    assert.deepEqual(colonna(RETI.sommatore), ['00', '01', '01', '10', '01', '10', '10', '11']);
    assert.deepEqual(colonna(RETI.nand), ['0', '1', '1', '0']);
    assert.deepEqual(colonna(RETI.scelta), ['0', '0', '1', '1', '0', '1', '0', '1']);
    assert.deepEqual(colonna(RETI.decodificatore), ['1000', '0100', '0010', '0001']);
    assert.equal(livelli(RETI.sommatore).riporto, 3);
    let fili = {};
    const q = (d, k) => (fili = propaga(RETI.chiavistello, { d, k }, fili).fili).q;
    assert.deepEqual([q(1, 1), q(0, 0), q(0, 1), q(1, 0)], [1, 1, 0, 0]);
    const conta = onda(RETI.contatore, { on: '1'.repeat(10) }).map(f => 4 * f.q2 + 2 * f.q1 + f.q0);
    assert.deepEqual(conta, [0, 1, 2, 3, 4, 5, 6, 7, 0, 1]);
    // un anello con una negazione sola non si ferma mai
    const anello = { ingressi: [], porte: [{ nome: 'x', tipo: 'non', da: ['x'] }], uscite: ['x'] };
    assert.equal(propaga(anello, {}).stabile, false);
});

test('il processore ridotto dà gli stessi registri e segnalatori di quello vero', { skip: !haNativo }, () => {
    const k = caso(12345),
        R = 'rax rbx rcx rdx rsi r8 r9 r12'.split(' '),
        meta = { rax: 'eax', rbx: 'ebx', rcx: 'ecx', rdx: 'edx', rsi: 'esi', r8: 'r8d', r9: 'r9d', r12: 'r12d' },
        byte = { rax: 'al', rbx: 'bl', rcx: 'cl', rdx: 'dl', rsi: 'sil', r8: 'r8b', r9: 'r9b', r12: 'r12b' },
        C = 'e ne l ge le g b ae be a s ns'.split(' '),
        r = () => R[k(8)],
        fra = l => l[k(l.length)];
    for (let giro = 0; giro < 25; giro++) {
        const L = ['.data', 'dati: .quad 5, -7, 1000000007, 3', '.text'];
        for (let j = 0; j < 45; j++) {
            const T = k(3) === 1 ? x => meta[x] : x => x,
                [a, b] = [T(r()), T(r())];
            fra([
                () => L.push(`${fra(['add', 'sub', 'and', 'or', 'xor', 'cmp', 'test'])} ${a}, ${b}`),
                () => L.push(`${fra(['add', 'sub', 'cmp'])} ${a}, ${b}`),
                () => L.push(`imul ${a}, ${b}`, `test ${a}, ${a}`),
                () => L.push(`mov ${a}, ${k(1000) - 500}`),
                () => L.push(`${fra(['inc', 'dec', 'neg', 'not'])} ${a}`),
                () => L.push(`${fra(['shl', 'shr', 'sar'])} ${a}, 1`),
                () => L.push(`lea ${r()}, [${r()} + ${r()}*4 - 12]`),
                () => L.push('lea r10, [rip + dati]', `mov rdi, ${k(4)}`, `mov ${r()}, [r10 + rdi*8]`),
                () => L.push('lea r10, [rip + dati]', `add qword ptr [r10 + ${8 * k(4)}], ${r()}`),
                () => L.push(`cmov${fra(C)} ${r()}, ${r()}`, `set${fra(C)} ${byte[r()]}`),
                () => L.push(`cmp ${a}, ${b}`, `j${fra(C)} v${j}`, `add ${r()}, 77`, `v${j}:`),
                () => L.push(`push ${r()}`, `pop ${r()}`, `mov ${byte[r()]}, ${byte[r()]}`),
                () => L.push(`movzx ${r()}, ${byte[r()]}`, `movsx ${r()}, ${byte[r()]}`)
            ])();
        }
        const programma = L.join('\n'),
            registri = Object.fromEntries(R.map(x => [x, k(1e6) - 5e5])),
            vero = nativo(programma, registri),
            { finale, guasto } = esegui(programma, { registri });
        assert.equal(guasto, null);
        for (const x of R) assert.equal(finale.r[x], vero.r[x], `${giro}: ${x}`);
        assert.deepEqual(finale.f, vero.f, `${giro}: segnalatori`);
    }
});
test('il processore ridotto: chiamate, pila, scrittura a video, errori con la riga', () => {
    const fattoriale = `mov rdi, 5
call fatt
ret
fatt:
cmp rdi, 1
jg altro
mov rax, 1
ret
altro:
push rdi
dec rdi
call fatt
pop rdi
imul rax, rdi
ret`;
    const e = esegui(fattoriale);
    assert.equal(e.finale.r.rax, 120n);
    assert.equal(Math.max(...e.passi.map(p => p.pila.length)), 9);
    const ciao = esegui(
        `.data\nm: .ascii "ciao"\n.text\nmov rax, 1\nmov rdi, 1\nlea rsi, [rip + m]\nmov rdx, 4\nsyscall`
    );
    assert.equal(ciao.finale.uscita, 'ciao');
    assert.throws(() => esegui('mov rax, 1\nsposta rax, 2'), /riga 2, istruzione sconosciuta, sposta/);
    assert.throws(() => esegui('mov [rax], 2'), /misura mancante/);
    assert.match(esegui('xor rcx, rcx\nxor rdx, rdx\ndiv rcx').guasto, /riga 3, divisione per zero/);
    assert.ok(esegui('qui:\njmp qui', { massimo: 20 }).sospeso);
});

test('cache: righe e colonne, conflitti, tempo medio', () => {
    const K = { blocco: 16, insiemi: 4, vie: 1 },
        quota = (ordine, c) => bilancio(segui(tabella(ordine, 8, 8, 4), c)).quota;
    assert.deepEqual([quota('righe', K), quota('colonne', K), quota('quadretti', K)], [0.25, 1, 0.25]);
    const salta = [0, 64, 0, 64, 0, 64];
    assert.equal(bilancio(segui(salta, K)).conflitto, 4);
    assert.equal(bilancio(segui(salta, { blocco: 16, insiemi: 2, vie: 2 })).mancati, 2);
    assert.equal(
        tempoMedio(
            [
                { tempo: 1, mancati: 0.05 },
                { tempo: 10, mancati: 0.2 }
            ],
            100
        ),
        2.5
    );
});

test('processi: quattro regole, e nessuna fa aspettare meno del lavoro più breve', () => {
    const P = [
        ['A', 0, 8],
        ['B', 1, 4],
        ['C', 2, 2],
        ['D', 3, 1]
    ].map(([nome, arrivo, durata]) => ({ nome, arrivo, durata }));
    const attesa = (politica, altro) => pianifica(P, { politica, ...altro }).medie.attesa;
    assert.deepEqual(
        ['arrivo', 'breve', 'resto', 'giro'].map(p => attesa(p)),
        [7, 5.5, 2.75, 5]
    );
    const k = caso(9);
    for (let giro = 0; giro < 60; giro++) {
        const Q = Array.from({ length: 2 + k(5) }, (_, i) => ({ nome: 'p' + i, arrivo: k(10), durata: 1 + k(8) })),
            minimo = pianifica(Q, { politica: 'resto' }).medie.attesa;
        for (const politica of ['arrivo', 'breve', 'giro']) {
            const { medie, tratti, esiti } = pianifica(Q, { politica, quanto: 1 + k(3) });
            assert.ok(medie.attesa >= minimo - 1e-9);
            for (const e of esiti) {
                const lavoro = tratti.filter(t => t.nome === e.nome).reduce((s, t) => s + t.a - t.da, 0);
                assert.equal(lavoro, e.durata);
            }
        }
    }
});

test('pagine: traduzione, tabella a quattro livelli, anomalia di Belady, la regola ottima', () => {
    assert.equal(traduci(0x1234, [5, 3], 12).fisico, 0x3234);
    assert.equal(traduci(0x2000, [5, 3], 12).fisico, null);
    assert.deepEqual(indici(0x7fffe123, [9, 9, 9, 9], 12), { indici: [0, 1, 511, 510], scarto: 0x123 });
    const R = [1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5];
    assert.deepEqual([mancate(R, 3, 'fifo'), mancate(R, 4, 'fifo')], [9, 10]);
    const k = caso(5);
    for (let giro = 0; giro < 80; giro++) {
        const X = Array.from({ length: 25 }, () => k(7));
        for (const n of [2, 3, 4]) {
            const m = mancate(X, n, 'ottima');
            for (const r of ['fifo', 'lru', 'orologio']) assert.ok(mancate(X, n, r) >= m);
            // con il meno usato di recente un quadro in più non fa mai danni
            assert.ok(mancate(X, n + 1, 'lru') <= mancate(X, n, 'lru'));
        }
    }
});

test('rete: indirizzi, somma di controllo, buste, spedizioni con perdite, canale diviso', () => {
    assert.equal(reteDi('192.168.10.77/26').nome, '192.168.10.64/26');
    const T = ['0.0.0.0/0', '10.0.0.0/8', '10.1.0.0/16'].map(rete => ({ rete }));
    assert.deepEqual(
        [instrada('10.1.2.3', T).scelta, instrada('10.9.9.9', T).scelta, instrada('8.8.8.8', T).scelta],
        [2, 1, 0]
    );
    const testata = [0x45, 0, 0, 0x73, 0, 0, 0x40, 0, 0x40, 0x11, 0, 0, 0xc0, 0xa8, 0, 1, 0xc0, 0xa8, 0, 0xc7];
    assert.equal(controllo(testata), 0xb861);
    assert.equal(imbusta(10000).pezzi.length, 7);
    const k = caso(7);
    for (const modo of ['indietro', 'singolo'])
        for (let giro = 0; giro < 40; giro++) {
            const perde = Array.from({ length: 4 }, () => k(14)),
                x = spedisci({
                    pacchetti: 8,
                    finestra: 1 + k(5),
                    ritardo: 1 + k(4),
                    perde,
                    perdeConferme: [k(8)],
                    modo
                });
            assert.ok(x.fine < 400, `${modo} non finisce`);
            assert.ok(x.spediti >= 8);
        }
    assert.equal(spedisci({ pacchetti: 4, finestra: 1, ritardo: 3 }).fine, 28);
    // la quota di canale della formula è quella che si misura su un flusso lungo
    for (let finestra = 1; finestra <= 8; finestra++)
        for (let ritardo = 1; ritardo <= 4; ritardo++) {
            const giro = 1 + 2 * ritardo,
                partenze = spedisci({ pacchetti: 80, finestra, ritardo }).eventi.filter(
                    e => e.tipo === 'dati' && e.da < 8 * giro
                );
            assert.equal(
                partenze.length / (8 * giro),
                resa(finestra, ritardo),
                `finestra ${finestra}, ritardo ${ritardo}`
            );
        }
    assert.equal(resa(1, 3), 1 / 7);
    const fine = dividi([1, 9], 12, 200).at(-1).finestre;
    assert.ok(Math.abs(fine[0] - fine[1]) < 1e-6, 'le due finestre diventano uguali');
});

const BASE = {
    studenti: {
        colonne: ['matricola', 'nome', 'corso'],
        righe: [
            [101, 'Ada', 'fisica'],
            [102, 'Bruno', 'informatica'],
            [103, 'Clara', 'fisica'],
            [104, 'Dario', 'matematica'],
            [105, 'Elsa', null]
        ]
    },
    esami: {
        colonne: ['matricola', 'materia', 'voto'],
        righe: [
            [101, 'analisi', 28],
            [101, 'algebra', 30],
            [102, 'analisi', 24],
            [103, 'algebra', 30],
            [103, 'reti', null],
            [103, 'analisi', 26],
            [102, 'reti', 27]
        ]
    }
};
test('le interrogazioni danno le stesse righe di SQLite', async t => {
    const sqlite = await import('node:sqlite').catch(() => null);
    if (!sqlite) return t.skip('manca node:sqlite');
    const db = new sqlite.DatabaseSync(':memory:');
    for (const [nome, { colonne, righe: R }] of Object.entries(BASE)) {
        db.exec(`create table ${nome}(${colonne.join(',')})`);
        for (const r of R) db.prepare(`insert into ${nome} values(${r.map(() => '?')})`).run(...r);
    }
    for (const q of [
        'SELECT * FROM studenti',
        "SELECT nome, corso FROM studenti WHERE corso = 'fisica'",
        'SELECT nome, materia, voto FROM studenti JOIN esami ON studenti.matricola = esami.matricola WHERE voto >= 26 ORDER BY voto DESC, nome',
        'SELECT s.nome, COUNT(*) AS n, AVG(voto) AS m FROM studenti s JOIN esami e ON s.matricola = e.matricola GROUP BY s.nome HAVING COUNT(*) > 1 ORDER BY m DESC',
        'SELECT s.nome, COUNT(e.voto) AS n FROM studenti AS s LEFT JOIN esami e ON s.matricola = e.matricola GROUP BY s.matricola ORDER BY n, nome',
        'SELECT DISTINCT corso FROM studenti ORDER BY corso',
        'SELECT COUNT(*), COUNT(voto), SUM(voto), MIN(voto), MAX(voto) FROM esami',
        "SELECT nome FROM studenti WHERE NOT (corso = 'fisica' OR corso IS NULL)",
        'SELECT materia, voto + 1 AS piu FROM esami WHERE voto IN (24, 30) ORDER BY materia LIMIT 2',
        "SELECT nome FROM studenti WHERE corso NOT IN ('fisica', 'matematica')",
        'SELECT materia, COUNT(DISTINCT voto) FROM esami GROUP BY materia ORDER BY materia',
        'SELECT COUNT(*) FROM esami WHERE voto > 40',
        'SELECT a.nome AS uno, b.nome AS altro FROM studenti a JOIN studenti b ON a.corso = b.corso AND a.matricola < b.matricola'
    ])
        assert.deepEqual(
            interroga(q, BASE).righe,
            db
                .prepare(q)
                .all()
                .map(r => Object.values(r)),
            q
        );
    assert.throws(() => interroga('SELECT nome FROM studenti WHERE COUNT(*) > 1', BASE), /HAVING/);
    assert.throws(() => interroga('SELECT eta FROM studenti', BASE), /colonna sconosciuta, eta/);
});

test('basi di dati: chiavi, forme normali, alberi, transazioni', () => {
    const D = ['AB -> C', 'C -> D', 'D -> A'].map(leggiDipendenza);
    assert.deepEqual(
        chiavi([...'ABCD'], D).map(k => k.join('')),
        ['AB', 'BC', 'BD']
    );
    assert.ok(violazioni([...'ABCD'], D).every(v => !v.terza));
    assert.deepEqual(chiusura(['C'], D).dentro, ['C', 'D', 'A']);
    const k = caso(21);
    for (let giro = 0; giro < 60; giro++) {
        const A = new AlberoB(2 + (giro % 4)),
            messe = new Set();
        for (let i = 0; i < 50; i++) {
            const x = k(100);
            messe.add(x);
            A.inserisci(x);
        }
        const ordinate = [...messe].sort((a, b) => a - b);
        assert.deepEqual(
            A.foglie().flatMap(n => n.chiavi),
            ordinate
        );
        for (const n of A.livelli().flat()) {
            assert.ok(n.chiavi.length <= A.massimo);
            if (n.figli) assert.equal(n.figli.length, n.chiavi.length + 1);
        }
        assert.deepEqual(
            A.fra(20, 50).chiavi,
            ordinate.filter(x => x >= 20 && x <= 50)
        );
    }
    assert.equal(albero([5, 12, 20, 8, 15, 30, 25, 3, 18], 3).livelli().length, 2);
    const persa = leggiStoria('r1(x) r2(x) w1(x) w2(x)');
    assert.equal(conflitti(persa).ordine, null);
    assert.equal(simula(persa, { x: 100 }, { 1: { x: 50 }, 2: { x: -30 } }).at(-1).dati.x, 70);
    assert.deepEqual(conflitti(leggiStoria('r1(x) w1(x) r2(x) w2(x) r1(y) w1(y) r2(y) w2(y)')).ordine, [1, 2]);
});
