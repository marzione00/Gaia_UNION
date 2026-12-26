// Le lezioni sugli algoritmi (3.10.0): ogni laboratorio si apre con dati sensati, i programmi dei laboratori scrivono ciò che
// scrive Python, e i numeri detti nel testo tornano con il motore.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { spawnSync } from 'node:child_process';
import {
    allunga,
    alberoRicorrenza,
    altezza,
    alPiuVicino,
    cammini,
    cresci,
    distanza,
    eMucchio,
    eseguiPassi,
    fila,
    finoA,
    flussoMassimo,
    giriDiArchi,
    giroMigliore,
    goloso,
    impronta,
    inOrdineDiFrecce,
    inversioni,
    lungo,
    massimoCompatibili,
    minimoConfronti,
    mucchio,
    ordina,
    perAlbero,
    principale,
    profondita,
    raddrizza,
    ricercaMedia,
    sorpasso,
    spargi,
    unisci,
    zaino
} from '../../src/frontiera/algoritmi.js';
import { DI_ALGORITMI, REGOLE } from './aiuti-algoritmi.mjs';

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
/** Ogni configurazione dei laboratori sugli algoritmi, con il file da cui viene. */
function* tutte() {
    for (const c of cartelle)
        for (const f of fs.readdirSync(c).filter(f => f.endsWith('.md')))
            for (const [, id, riga] of testo(f, c).matchAll(LABORATORIO))
                if (DI_ALGORITMI.includes(id)) for (const v of varianti(JSON.parse(riga))) yield { f, id, v };
}

test('i laboratori sugli algoritmi si aprono con ogni loro configurazione, nelle due lingue', () => {
    let quanti = 0;
    for (const { f, id, v } of tutte())
        try {
            REGOLE[id](v);
            quanti++;
        } catch (errore) {
            assert.fail(`${f}, ${id} ${JSON.stringify(v).slice(0, 160)}: ${errore.message}`);
        }
    assert.ok(quanti >= 100, `${quanti} configurazioni`);
});
const haPython = spawnSync('python3', ['--version']).status === 0;
test('i programmi dei laboratori scrivono ciò che scrive Python', { skip: !haPython }, () => {
    const programmi = [...tutte()].filter(x => x.id === 'programma').map(x => x.v.codice.join('\n'));
    assert.ok(programmi.length >= 34, `${programmi.length} programmi`);
    for (const p of new Set(programmi)) {
        const r = spawnSync('python3', ['-I', '-'], { input: p, encoding: 'utf8' });
        assert.equal(r.status, 0, p + r.stderr);
        assert.equal(eseguiPassi(p).uscita, r.stdout, p);
    }
});

test('fondamenti di programmazione: promesse, nomi condivisi, dogane', () => {
    const vale = ({ codice, invariante }) =>
            eseguiPassi(codice.join('\n'), { invariante })
                .passi.filter(p => p.riga === invariante.riga)
                .map(p => p.vale),
        [mantenuta, tradita, divisione] = esempi('fondamenti-di-programmazione-2');
    assert.ok(vale(mantenuta).every(Boolean) && vale(mantenuta).length === 7);
    // la frase sbagliata regge soltanto al primo controllo, quando i e s valgono zero
    assert.deepEqual(vale(tradita).slice(0, 2), [true, false]);
    assert.ok(vale(divisione).every(Boolean) && vale(divisione).length === 5);
    const uscite = l => esempi(l).map(c => eseguiPassi(c.codice.join('\n')).uscita.trim().split('\n'));
    assert.deepEqual(uscite('fondamenti-di-programmazione-3'), [['1 2'], ['2 1'], ['[3, 5, 8] [3, 5, 8] [9, 5]']]);
    const [soldi, dogana, parole] = uscite('fondamenti-di-programmazione-4');
    assert.deepEqual(soldi, ['0.9999999999999999 False', '100 True']);
    assert.deepEqual(dogana, ["[12, 40] ['', '-3', '400']"]);
    assert.match(parole[0], /'il': 3.*'e': 2/);
    // la cifra di controllo: gli scambi di vicini che sfuggono sono dieci su novanta
    const cifre = [...Array(10).keys()],
        sfuggono = cifre.flatMap(a => cifre.filter(b => a !== b && (a + 3 * b - b - 3 * a) % 10 === 0));
    assert.equal(sfuggono.length, 10);
    assert.equal((69 * 365 + 17 + 181 + 19) % 7, 6);
});

test('strutture dati: pile, tabelle, alberi, mucchi e gruppi', () => {
    const [parentesi, coda, biglietti] = esempi('strutture-dati-1').map(c => eseguiPassi(c.codice.join('\n')).uscita);
    assert.equal(parentesi, ') True\n] True\nTrue\n');
    assert.equal(coda, 'C 3\n');
    assert.equal(biglietti, 'A\nD\nB\nC\n');
    // gli ordini che un binario morto permette: i numeri di Catalan
    const ordini = (entra, dentro, fuori) =>
        !entra.length && !dentro.length
            ? [fuori.join('')]
            : [
                  ...(entra.length ? ordini(entra.slice(1), [...dentro, entra[0]], fuori) : []),
                  ...(dentro.length ? ordini(entra, dentro.slice(0, -1), [...fuori, dentro.at(-1)]) : [])
              ];
    assert.deepEqual(
        [2, 3, 4].map(n => ordini([1, 2, 3, 4].slice(0, n), [], []).length),
        [2, 5, 14]
    );
    assert.equal(ordini([1, 2, 3], [], []).includes('312'), false);

    const chiavi = [27, 14, 35, 6, 20],
        ultima = modo => spargi(chiavi, { posti: 7, modo }).at(-1).tabella;
    vicino(ricercaMedia(ultima('liste'), 'liste'), 1.8, 'liste');
    vicino(ricercaMedia(ultima('vicini'), 'vicini'), 2.6, 'vicini');
    const [liste] = esempi('strutture-dati-2'),
        case_ = liste.chiavi.map(k => impronta(k) % liste.posti);
    assert.ok(new Set(case_).size < case_.length, 'una coppia si scontra');

    const [storto, dritto] = esempi('strutture-dati-3').map(c => cresci(c.chiavi, c.pari));
    assert.deepEqual([altezza(storto.at(-1).radice), altezza(dritto.at(-1).radice)], [7, 3]);
    assert.deepEqual(
        dritto.filter(p => p.giri.length).map(p => p.chiave),
        [30, 50, 60, 70]
    );
    assert.equal(cresci([1, 2, 3, 4, 5, 6]).filter(p => p.giri.length).length, 3);
    // la media dei nodi letti in un albero a caso sta sotto 2 ln n + 1
    const { radice } = cresci(fila(2000, 'caso', 5), false).at(-1);
    assert.ok(cammini(radice) / 2000 < 2 * Math.log(2000) + 1);

    const [andirivieni, salita, ordine] = esempi('strutture-dati-4').map(c => mucchio(c.mosse));
    assert.deepEqual(
        andirivieni.filter(p => 'fuori' in p).map(p => p.fuori),
        [2, 3]
    );
    assert.deepEqual(
        ordine.filter(p => 'fuori' in p).map(p => p.fuori),
        [1, 2, 3, 4]
    );
    assert.ok(eMucchio(salita.at(-1).v) && salita.at(-1).v[0] === 1);
    assert.deepEqual(
        [
            [2, 4, 3, 7, 5, 9],
            [2, 6, 3, 7, 5, 9],
            [1, 1, 1],
            [1, 5, 2, 9, 6, 3]
        ].map(eMucchio),
        [true, false, true, true]
    );
    const lontano = ({ nomi, legami, basso, accorcia }) => {
        const { padre } = unisci(
            nomi.length,
            legami.map(l => [...l].map(x => nomi.indexOf(x))),
            { basso, accorcia }
        ).at(-1);
        return Math.max(...padre.map((_, x) => profondita(padre, x)));
    };
    assert.deepEqual(esempi('strutture-dati-4', 1).map(lontano).slice(0, 2), [7, 3]);
});

test('ordinamento e ricerca: confronti, limiti, perni', () => {
    const conti = esempi('ordinamento-e-ricerca-1').map(c => {
        const r = ordina(c.dati, c.algoritmo);
        return [r.confronti, r.spostamenti, inversioni(c.dati)];
    });
    assert.deepEqual(conti, [
        [15, 6, 9],
        [12, 18, 9],
        [6, 2, 1],
        [15, 30, 15]
    ]);
    assert.equal(inversioni([2, 1, 4, 5, 3]), 3);
    assert.deepEqual([3, 4, 5, 10, 12, 1000].map(minimoConfronti), [3, 5, 7, 22, 29, 8530]);
    const perni = esempi('ordinamento-e-ricerca-3').map(c => ordina(c.dati, 'rapido', { perno: c.perno }).confronti);
    assert.deepEqual(perni.slice(1), [21, 10]);
    const gara = esempi('ordinamento-e-ricerca-3', 1).map(c =>
        ordina(fila(c.quanti, c.disposizione), 'rapido', { perno: c.perno })
    );
    assert.equal(gara[1].confronti, (256 * 255) / 2);
    assert.ok(gara[2].confronti < 3500);
    assert.equal(ordina(fila(256), 'conteggio').confronti, 0);
    const [dita] = esempi('ordinamento-e-ricerca-4').map(c => eseguiPassi(c.codice.join('\n')));
    assert.equal(dita.uscita, '[5, 12, 19]\n');
});

test('costo degli algoritmi: crescite, liste che si allargano, livelli', () => {
    assert.deepEqual(
        ['lineare', 'quadrato', 'cubo', 'esponenziale'].map(c => finoA(c, 1e12)),
        [1e12, 1e6, 1e4, 39]
    );
    vicino(finoA('nlogn', 1e9) / 4e7, 1, 'n log n in un secondo', 0.02);
    // il pareggio fra n² e 100 n log n: alla lezione basta «circa mille»
    vicino(sorpasso(['nlogn', 100], ['quadrato', 1], 2000), 997, 'sorpasso', 1);
    assert.equal(
        allunga(1025).reduce((s, x) => s + x.copiati, 0),
        2047
    );
    const [doppio, otto, uno] = esempi('costo-degli-algoritmi-2').map(c => allunga(c.quanti, c.crescita).at(-1).medio);
    assert.ok(doppio < 3 && otto > doppio && uno > 6 * otto);
    const [fusione, foglie, radice, scuola, strassen] = esempi('costo-degli-algoritmi-3');
    assert.deepEqual(
        [fusione, foglie, radice, scuola, strassen].map(c => principale(c).caso),
        ['pari', 'foglie', 'radice', 'foglie', 'foglie']
    );
    vicino(principale(strassen).c, 2.807, 'Strassen', 1e-3);
    assert.deepEqual(
        alberoRicorrenza({ a: 3, b: 2, p: 1, n: 8 }).livelli.map(l => l.lavoro),
        [8, 12, 18, 27]
    );
    const [coppie, dizionario, nascosto] = esempi('costo-degli-algoritmi-4').map(c => eseguiPassi(c.codice.join('\n')));
    assert.deepEqual([coppie.uscita, dizionario.uscita, nascosto.uscita], ['1\n', '1\n', '28\n']);
    assert.equal(coppie.conta[5], 28);
});

test('progettazione di algoritmi: golosi, tabelle, cammini, flussi, giri', () => {
    const scelti = esempi('progettazione-di-algoritmi-1').map(c => goloso(c.impegni, c.regola).at(-1).scelti);
    assert.deepEqual(
        scelti.map(s => s.length),
        [3, 2, 2]
    );
    assert.deepEqual(scelti[0], ['B', 'D', 'E']);
    // «meno sovrapposizioni» perde con undici impegni: quattro di fila, uno di mezzo, tre copie sui due confini
    const fitti = [
        ['a', 0, 4],
        ['b', 4, 8],
        ['c', 8, 12],
        ['d', 12, 16],
        ['m', 7, 9],
        ...['x', 'y', 'z'].map(n => [n, 3, 5]),
        ...['u', 'v', 'w'].map(n => [n, 11, 13])
    ];
    const urta = ([, a, b], [, c, d]) => a < d && c < b,
        liberi = [...fitti],
        presi = [];
    while (liberi.length) {
        const quanti = x => liberi.filter(y => y !== x && urta(x, y)).length,
            x = liberi.toSorted((p, q) => quanti(p) - quanti(q))[0];
        presi.push(x);
        for (let k = liberi.length - 1; k >= 0; k--) if (liberi[k] === x || urta(x, liberi[k])) liberi.splice(k, 1);
    }
    assert.deepEqual([fitti.length, presi.length, massimoCompatibili(fitti)], [11, 3, 4]);

    assert.deepEqual(
        distanza('gatto', 'gelato').map(r => r.map(x => x.v).join('')),
        ['0123456', '1012345', '2112234', '3222323', '4333333', '5444443']
    );
    assert.equal(distanza('kitten', 'sitting').at(-1).at(-1).v, 3);
    const [, sacco] = esempi('progettazione-di-algoritmi-2');
    assert.deepEqual(
        zaino(sacco.oggetti, sacco.capienza).T.map(r => r.at(-1).v),
        [0, 10, 17, 18, 18]
    );

    const [negativo, monete] = esempi('progettazione-di-algoritmi-3').map(c => giriDiArchi(c.archi, c.da));
    assert.deepEqual([negativo.d, negativo.negativo], [{ A: 0, B: 3, C: 2, D: 0, E: 2 }, false]);
    assert.deepEqual([...new Set(negativo.passi.map(p => p.d.D))], [Infinity, 1, 0]);
    assert.ok(monete.negativo);
    const [tubi] = esempi('progettazione-di-algoritmi-3', 1),
        F = flussoMassimo(tubi.archi, tubi.da, tubi.a);
    assert.deepEqual(
        [F.passi.map(p => p.valore), F.taglio.map(k => tubi.archi[k].slice(0, 2).join(''))],
        [
            [0, 5, 8, 9, 10],
            ['AC', 'DT']
        ]
    );
    assert.equal(F.passi[3].cammino.filter(x => !x.avanti).length, 1);
    const acquedotto = [
        ['S', 'A', 7],
        ['S', 'B', 5],
        ['A', 'B', 3],
        ['A', 'T', 4],
        ['B', 'T', 6]
    ];
    assert.equal(flussoMassimo(acquedotto, 'S', 'T').valore, 10);
    acquedotto[4][2] = 8;
    assert.equal(flussoMassimo(acquedotto, 'S', 'T').valore, 12);
    assert.equal(inOrdineDiFrecce(['AF', 'BF', 'BS', 'FM', 'SD', 'MB'].map(x => [...x])), null);

    const { citta } = esempi('progettazione-di-algoritmi-4')[0],
        ottimo = lungo(giroMigliore(citta), citta),
        inPiu = giro => raddrizza(giro, citta).map(g => 100 * (lungo(g, citta) / ottimo - 1)),
        [vicina, albero] = [inPiu(alPiuVicino(citta)), inPiu(perAlbero(citta).giro)];
    vicino(vicina[0], 28.4, 'la più vicina', 0.1);
    vicino(vicina.at(-1), 1.4, 'minimo locale', 0.1);
    vicino(albero.at(-1), 0, 'dall’albero si arriva in fondo', 1e-9);
});
