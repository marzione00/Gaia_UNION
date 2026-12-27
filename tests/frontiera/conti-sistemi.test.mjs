// Le lezioni sui sistemi di calcolo (3.9.0): ogni laboratorio si apre con dati sensati, e i numeri detti nel testo tornano con il
// motore.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
    albero,
    AlberoB,
    arrotonda,
    bilancio,
    campi,
    chiavi,
    chiusura,
    conflitti,
    conSegno,
    controllo,
    dividi,
    esegui,
    FORMATI,
    griglia,
    imbusta,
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
    reteDi,
    RETI,
    righe,
    scomponi,
    segui,
    simula,
    somma,
    sostituisci,
    spedisci,
    tabella,
    tempoMedio,
    traduci,
    utf8,
    violazioni,
    virgola
} from '../../src/frontiera/sistemi.js';
import { DI_SISTEMI, REGOLE } from './aiuti-sistemi.mjs';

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
function esempi(lezione, quale = 0) {
    return varianti(JSON.parse([...testo(`${lezione}.md`).matchAll(LABORATORIO)][quale][2]));
}

test('i laboratori sui sistemi si aprono con ogni loro configurazione, nelle due lingue', () => {
    let quanti = 0;
    for (const c of cartelle)
        for (const f of fs.readdirSync(c).filter(f => f.endsWith('.md')))
            for (const [, id, riga] of testo(f, c).matchAll(LABORATORIO)) {
                if (!DI_SISTEMI.includes(id)) continue;
                for (const v of varianti(JSON.parse(riga)))
                    try {
                        REGOLE[id](v);
                        quanti++;
                    } catch (errore) {
                        assert.fail(`${f}, ${id} ${JSON.stringify(v).slice(0, 160)}: ${errore.message}`);
                    }
            }
    assert.ok(quanti >= 160, `${quanti} configurazioni`);
});

test('bit: interi, somme, virgola mobile e testi delle quattro lezioni', () => {
    assert.equal(conSegno('11011011'), -37);
    assert.equal(conSegno('10010110'), -106);
    const spie = (a, b) => (({ bit, riporto, traboccamento }) => [bit, Boolean(riporto), traboccamento])(somma(a, b));
    assert.deepEqual(spie('01111111', '00000001'), ['10000000', false, true]);
    assert.deepEqual(spie('11111111', '00000001'), ['00000000', true, false]);
    assert.deepEqual(spie('10000000', '10000000'), ['00000000', true, true]);
    const { mini, singola } = FORMATI;
    for (const [x, bit] of [
        [6.5, '01001101'],
        [0.1, '00011101'],
        [-0.375, '10101100'],
        [13, '01010101']
    ])
        assert.equal(arrotonda(x, mini), bit, String(x));
    assert.deepEqual([virgola('01000010', mini).valore, virgola('10111000', mini).valore], [2.5, -1]);
    for (const [x, y] of [
        [14.4, 14],
        [16.9, 16],
        [200, 192]
    ])
        assert.equal(virgola(arrotonda(x, mini), mini).valore, y);
    const tutti = griglia(mini).filter(x => x > 0);
    assert.deepEqual([Math.max(...tutti), Math.min(...tutti), 2 * tutti.length + 1], [240, 2 ** -9, 239]);
    assert.equal(virgola((0xc2c80000).toString(2), singola).valore, -100);
    const byte = s => utf8(s).flatMap(c => c.byte).length;
    assert.equal(byte('caffè ☕'), Buffer.byteLength('caffè ☕'));
});

test('porte: quattro NAND, sommatore, memorie, contatore', () => {
    assert.deepEqual(
        righe(RETI.nand).map(r => r.fuori[0]),
        [0, 1, 1, 0]
    );
    for (const { dentro, fuori } of righe(RETI.sommatore))
        assert.equal(2 * fuori[0] + fuori[1], dentro.a + dentro.b + dentro.c);
    const L = livelli(RETI.sommatore);
    assert.deepEqual([L.riporto, L.somma], [3, 2]);
    let q = propaga(RETI.ricorda, { s: 1, r: 0 }).fili;
    q = propaga(RETI.ricorda, { s: 0, r: 0 }, q).fili;
    assert.deepEqual([q.q, q.nq], [1, 0]);
    const [{ rete, segnali }] = esempi('logica-digitale-4'),
        conta = onda(RETI[rete], segnali).map(f => 4 * f.q2 + 2 * f.q1 + f.q0);
    assert.deepEqual(conta, [0, 1, 2, 2, 3, 4, 5, 6, 7, 0]);
    // l'uno che cammina di un posto a ogni colpo
    const fila = onda(RETI.scorrimento, { d: '10000' }).map(f => [f.q0, f.q1, f.q2, f.q3].join(''));
    assert.deepEqual(fila, ['0000', '1000', '0100', '0010', '0001']);
});

test('assembly: i programmi e gli esercizi delle quattro lezioni', () => {
    const rax = (codice, registri = {}) => BigInt.asIntN(64, esegui(codice, { registri }).finale.r.rax);
    assert.deepEqual(
        esempi('istruzioni-e-assembly-1').map(c => rax(c.codice, c.registri)),
        [17n, 7n, 77n]
    );
    assert.deepEqual(
        esempi('istruzioni-e-assembly-2').map(c => rax(c.codice)),
        [26n, 9n]
    );
    assert.deepEqual(
        esempi('istruzioni-e-assembly-3').map(c => rax(c.codice)),
        [36n, 24n]
    );
    assert.deepEqual(
        esempi('istruzioni-e-assembly-4').map(c => rax(c.codice, c.registri)),
        [202n, 12n, 5050n]
    );
    // la pila del fattoriale di quattro: sette valori nel punto più alto
    const pila = [];
    const corsa = esegui(esempi('istruzioni-e-assembly-3')[1].codice, {});
    for (const p of corsa.passi) pila.push(p.r?.rsp ?? p.dopo?.rsp ?? p.stato?.r?.rsp);
    if (pila.every(x => x !== undefined)) {
        const alto = pila.reduce((m, x) => (x > m ? x : m)),
            basso = pila.reduce((m, x) => (x < m ? x : m));
        assert.equal((alto - basso) / 8n, 7n);
    }
    // senza salvare n ogni chiamata trova l'uno lasciato dall'ultima
    const senza = esempi('istruzioni-e-assembly-3')[1].codice.filter(r => !/^(push|pop)/.test(r));
    assert.equal(rax(senza), 1n);
    const euclide = 'ciclo:\ncqo\nidiv rbx\nmov rax, rbx\nmov rbx, rdx\ncmp rbx, 0\njne ciclo';
    assert.equal(rax(euclide, { rax: 48, rbx: 18 }), 6n);
    assert.equal(rax('mov rax, rdi\nmov rdx, rdi\nneg rdx\ncmp rdi, 0\ncmovl rax, rdx', { rdi: -9 }), 9n);
});

test('cache: tabelle, tracce, passi sfortunati e tempi medi', () => {
    const manca = c =>
        bilancio(segui(tabella(c.ordine, c.lato, c.lato, c.byte, 4), { blocco: c.blocco, insiemi: 1, vie: c.blocchi }))
            .mancati;
    assert.deepEqual(esempi('memoria-e-cache-1').map(manca), [64, 256, 64]);
    assert.equal(manca({ ...esempi('memoria-e-cache-1')[1], blocchi: 16 }), 64);
    vicino(
        tempoMedio(
            [
                { tempo: 4, mancati: 0.05 },
                { tempo: 12, mancati: 0.2 },
                { tempo: 40, mancati: 0.5 }
            ],
            200
        ),
        6
    );
    const conta = c => {
        const b = bilancio(segui(c.indirizzi, c));
        return [b.preso, b.obbligatorio, b.capacita, b.conflitto];
    };
    const [dieci, due, giro] = esempi('memoria-e-cache-2');
    assert.deepEqual([dieci, due, giro].map(conta), [
        [3, 4, 0, 3],
        [0, 2, 0, 4],
        [3, 5, 2, 0]
    ]);
    assert.deepEqual(conta({ ...dieci, insiemi: 2, vie: 2 }), [6, 4, 0, 0]);
    assert.deepEqual(conta({ ...due, insiemi: 2, vie: 2 }), [4, 2, 0, 0]);
    assert.deepEqual(conta({ ...giro, insiemi: 1, vie: 4 }), [0, 5, 5, 0]);
    const sei = { indirizzi: [12, 44, 13, 108, 40, 15], blocco: 16 };
    assert.deepEqual([conta({ ...sei, insiemi: 4, vie: 1 })[0], conta({ ...sei, insiemi: 2, vie: 2 })[0]], [2, 1]);
    const parti = x => (({ etichetta, insieme, scarto }) => [etichetta, insieme, scarto])(scomponi(x, dieci));
    assert.deepEqual(
        [parti(68), parti(108), parti(44)],
        [
            [1, 0, 4],
            [1, 2, 12],
            [0, 2, 12]
        ]
    );
    assert.deepEqual(campi({ blocco: 64, insiemi: 64 }, 48), { etichetta: 36, insieme: 6, scarto: 6 });
    assert.deepEqual(
        esempi('memoria-e-cache-4').map(c => conta(c)[0]),
        [7, 4, 0]
    );
});

test('sistemi operativi: turni, traduzioni, pagine', () => {
    const medie = (P, o) => {
        const { attesa, risposta } = pianifica(
            P.map(([nome, arrivo, durata]) => ({ nome, arrivo, durata })),
            o
        ).medie;
        return [attesa, risposta].map(x => Math.round(100 * x) / 100);
    };
    assert.deepEqual(
        esempi('sistemi-operativi-1').map(c => medie(c.processi, c)),
        [
            [7, 7],
            [5.5, 5.5],
            [2.75, 0.25],
            [5, 2]
        ]
    );
    const tre = [
        ['A', 0, 5],
        ['B', 1, 3],
        ['C', 2, 1]
    ];
    assert.deepEqual(medie(tre, { politica: 'arrivo' }), [3.33, 3.33]);
    assert.deepEqual(medie(tre, { politica: 'resto' }), [1.67, 0]);
    assert.deepEqual(medie(tre, { politica: 'giro', quanto: 2 }), [3.33, 1]);
    const dove = ({ tabella: T, scarto }, x) => traduci(x, T, scarto).fisico,
        [casa] = esempi('sistemi-operativi-2');
    assert.deepEqual(
        [27, 37, 15, 16].map(x => dove(casa, x)),
        [43, null, 95, 32]
    );
    const belady = esempi('sistemi-operativi-3');
    assert.deepEqual(
        belady.map(c => mancate(c.richieste, c.quadri, c.regola)),
        [9, 10, 8, 10, 6]
    );
    const dieci = [1, 2, 3, 1, 4, 2, 5, 1, 2, 3];
    assert.deepEqual(
        ['fifo', 'lru', 'ottima'].map(r => mancate(dieci, 3, r)),
        [8, 8, 6]
    );
    assert.deepEqual(
        ['fifo', 'lru'].map(r => mancate([1, 2, 1, 3, 1, 2], 2, r)),
        [5, 4]
    );
    const orologio = sostituisci([1, 2, 3, 2, 4, 2, 5], 3, 'orologio');
    assert.deepEqual([orologio.at(-1).mancate, orologio[4].esce, orologio[6].esce], [5, 1, 3]);
});

test('reti: buste, prefissi, finestre, canali divisi', () => {
    assert.deepEqual(
        [1460, 1461, 5000, 1e6].map(n => imbusta(n).pezzi.length),
        [1, 2, 4, 685]
    );
    assert.equal(imbusta(5000).totale, 5232);
    const strada = esempi('reti-2'),
        T = strada[0].tabella.map(([rete]) => ({ rete }));
    assert.deepEqual(
        [...strada.map(c => c.ip), '10.1.47.255', '10.1.48.0', '10.200.1.1'].map(ip => instrada(ip, T).scelta),
        [3, 2, 0, 3, 2, 1]
    );
    assert.deepEqual([reteDi('172.16.0.0/12').quanti, reteDi('192.168.1.77/26').nome], [2 ** 20, '192.168.1.64/26']);
    const youtube = ['208.65.152.0/22', '208.65.153.0/24', '208.65.153.128/25'].map(rete => ({ rete }));
    assert.deepEqual(
        [1, 2, 3].map(k => instrada('208.65.153.238', youtube.slice(0, k)).scelta),
        [0, 1, 2]
    );
    const spediti = esempi('reti-3').map(c => spedisci(c).spediti);
    assert.deepEqual(spediti, [8, 8, 12, 9]);
    vicino(resa(1, 3), 1 / 7);
    assert.equal(resa(7, 3), 1);
    assert.equal(controllo([...Buffer.from('GAIA')]), 0x6f7d);
    const [{ partenze, capienza, giri }] = esempi('reti-4'),
        corsa = dividi(partenze, capienza, giri),
        differenza = ({ finestre: [a, b] }) => b - a;
    const cali = corsa.filter((x, k) => k && corsa[k - 1].pieno).map(differenza);
    assert.deepEqual(cali.slice(0, 5), [9, 4.5, 2.25, 1.125, 0.5625]);
});

test('basi di dati: interrogazioni, chiavi, alberi, transazioni', () => {
    const risposte = esempi('basi-di-dati-1').map(c => interroga(c.sql, c.base).passi.at(-1).righe);
    assert.deepEqual(risposte, [
        [
            ['Sirio', 8.6],
            ['Altair', 17],
            ['Vega', 25]
        ],
        [
            ['Rigel', 1, 'Ada'],
            ['Betelgeuse', 1, 'Bruno'],
            ['Betelgeuse', 2, 'Ada'],
            ['Rigel', 3, 'Bruno'],
            ['Betelgeuse', 3, 'Carla']
        ],
        [
            ['Betelgeuse', 3],
            ['Rigel', 2]
        ],
        [['Altair']]
    ]);
    const K = esempi('basi-di-dati-2').map(c => {
        const D = c.dipendenze.map(leggiDipendenza);
        return { chiavi: chiavi(c.colonne, D).map(k => k.join(' ')), difetti: violazioni(c.colonne, D).length };
    });
    assert.deepEqual(K, [
        { chiavi: ['matricola corso'], difetti: 2 },
        { chiavi: ['A D'], difetti: 3 },
        { chiavi: ['A B', 'B C', 'B D'], difetti: 2 }
    ]);
    const regole = ['A -> B', 'BC -> D', 'D -> E'].map(leggiDipendenza);
    assert.deepEqual(chiusura(['A'], regole).dentro, ['A', 'B']);
    assert.deepEqual(chiavi([...'ABCDE'], regole), [['A', 'C']]);
    const foglie = A => A.livelli().map(l => l.map(n => n.chiavi.join(' ')));
    assert.deepEqual(foglie(albero([10, 20, 30, 40, 50, 60, 70], 3)), [['30 50'], ['10 20', '30 40', '50 60 70']]);
    const [sparse, , larghi] = esempi('basi-di-dati-3'),
        A = new AlberoB(3);
    const divisi = sparse.chiavi.map(k => A.inserisci(k).divisi);
    assert.deepEqual([divisi.at(-1), A.livelli().length], [2, 3]);
    assert.equal(albero(larghi.chiavi, larghi.massimo).livelli().length, 2);
    assert.deepEqual(foglie(albero(sparse.chiavi.slice(0, -1), 3)), [
        ['12 20 30'],
        ['3 5 8', '12 15 18', '20 25 28', '30 33 40']
    ]);
    const storie = esempi('basi-di-dati-4').map(c => {
        const S = leggiStoria(c.storia);
        return [conflitti(S).ordine, simula(S, c.dati, c.quote).at(-1).dati];
    });
    assert.deepEqual(storie, [
        [null, { x: 70 }],
        [[1, 2], { x: 60, y: 150 }],
        [null, { x: 60, y: 160 }]
    ]);
    assert.deepEqual(conflitti(leggiStoria('r1(x) r2(y) w2(x) r3(x) w1(z) w3(y)')).ordine, [1, 2, 3]);
});
