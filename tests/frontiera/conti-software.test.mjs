// Le lezioni di ingegneria del software (3.12.0): ogni laboratorio si apre con dati sensati, e i numeri detti nel testo
// tornano, ricalcolati con il motore oppure con un conto diverso scritto qui.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { leggiProgramma } from '../../src/frontiera/algoritmi.js';
import * as S from '../../src/frontiera/software.js';
import { DI_SOFTWARE, REGOLE } from './aiuti-software.mjs';

const cartelle = ['../../content/frontiera/lezioni/', '../../lingue/en/contenuti/frontiera/lezioni/'].map(
        c => new URL(c, import.meta.url)
    ),
    testo = (f, c = cartelle[0]) => fs.readFileSync(new URL(f, c), 'utf8'),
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
const esempi = lezione => varianti(JSON.parse([...testo(`${lezione}.md`).matchAll(LABORATORIO)][0][2]));
function* tutte() {
    for (const c of cartelle)
        for (const f of fs.readdirSync(c).filter(f => f.endsWith('.md')))
            for (const [, id, riga] of testo(f, c).matchAll(LABORATORIO))
                if (DI_SOFTWARE.includes(id)) for (const v of varianti(JSON.parse(riga))) yield { f, id, v };
}
const tre = codice => S.treIndirizzi(leggiProgramma(codice.join('\n'))),
    finali = (comuni, fili) => {
        const E = S.esplora(S.leggiFili({ comuni, fili }));
        return {
            intrecci: Number(E.intrecci),
            esiti: Object.fromEntries(
                E.esiti.map(e => [e.stallo ? 'stallo' : Object.values(e.comuni).join('/'), Number(e.quanti)])
            )
        };
    };

test('i laboratori di ingegneria del software si aprono con ogni loro configurazione, nelle due lingue', () => {
    let quanti = 0;
    for (const { f, id, v } of tutte())
        try {
            REGOLE[id](v);
            quanti++;
        } catch (errore) {
            assert.fail(`${f}, ${id} ${JSON.stringify(v).slice(0, 160)}: ${errore.message}`);
        }
    assert.equal(quanti, 104);
});

test('oggetti: strade che rompono una promessa, chi risponde, elementi calcolati, file riaperti', () => {
    const strade = esempi('oggetti-e-funzioni-1').map(c => S.raggiunti(S.leggiOggetto(c)).rotto?.strada);
    assert.equal(strade[0], undefined);
    assert.deepEqual(strade[1], ['stringi', 'stringi', 'stringi', 'stringi']);
    assert.equal(strade[2].length, 3);
    const chi = esempi('oggetti-e-funzioni-2').map(({ classi, oggetto, metodo }) =>
        S.chiamate(classi, oggetto, metodo).passi.map(p => p.trovata)
    );
    assert.deepEqual(chi, [
        ['Figura', 'Quadrato'],
        ['ContoEstero', 'ContoEstero', 'Conto', 'ContoCasa', 'Conto'],
        ['Strumento', null]
    ]);
    const { valori, stadi } = esempi('oggetti-e-funzioni-3')[0],
        [tutti, pigra] = [false, true].map(p => S.catena(valori, stadi, p));
    assert.deepEqual(
        [tutti.risultato, pigra.risultato],
        [
            [64, 144],
            [64, 144]
        ]
    );
    // otto prove e quattro quadrati, contro quattro prove e due quadrati
    assert.deepEqual([tutti.calcoli, pigra.calcoli], [12, 6]);
    const conta = stile => S.cresciuto(stile, { tipi: 3, operazioni: 4 }, 'TTOT').riaperti;
    assert.deepEqual([conta('classi'), conta('funzioni')], [5, 13]);
});

test('fili: alternanze, finali e stalli contati nelle lezioni', () => {
    const incremento = (f, k) => Array.from({ length: k }, () => [`${f} = x`, `x = ${f} + 1`]).flat();
    assert.deepEqual(
        esempi('concorrenza-1').map(({ comuni, fili }) => finali(comuni, fili)),
        [
            { intrecci: 20, esiti: { 2: 2, 1: 18 } },
            { intrecci: 20, esiti: { '20/80': 2, '20/160': 18 } },
            { intrecci: 20, esiti: { '0/1': 8, '-1/2': 12 } },
            { intrecci: 90, esiti: { 3: 6, 2: 36, 1: 48 } }
        ]
    );
    assert.deepEqual(finali({ x: 0 }, [incremento('a', 1), incremento('b', 1)]), {
        intrecci: 6,
        esiti: { 2: 2, 1: 4 }
    });
    assert.deepEqual(finali({ x: 0 }, [incremento('a', 2), incremento('b', 2)]), {
        intrecci: 70,
        esiti: { 4: 6, 3: 32, 2: 32 }
    });
    assert.deepEqual(
        finali({ x: 3 }, [
            ['a = x', 'a = a + 1', 'x = a'],
            ['b = x', 'b = 2 * b', 'x = b']
        ]).esiti,
        { 8: 1, 6: 9, 4: 9, 7: 1 }
    );
    const una = f => ['prendi L', ...incremento(f, 1), 'lascia L'];
    assert.deepEqual(finali({ x: 0 }, [una('a'), una('b')]), { intrecci: 2, esiti: { 2: 2 } });
    const [opposti, stesso] = esempi('concorrenza-2').map(({ fili }) => finali({}, fili));
    assert.deepEqual([opposti.intrecci, opposti.esiti.stallo], [6, 2]);
    assert.deepEqual([stesso.intrecci, stesso.esiti.stallo], [2, undefined]);
});

test('code e lavori: tempi con più posti e con più mani, limiti di Amdahl e somme ad albero', () => {
    const [raffiche, veloce, difficili] = esempi('concorrenza-3').map(({ produce, consuma }) =>
        [0, 1, 2, 3, 4].map(posti => S.coda({ produce, consuma, posti }).fine)
    );
    assert.deepEqual(raffiche.slice(0, 3), [27, 23, 22]);
    assert.deepEqual(veloce, [17, 17, 17, 17, 17]);
    assert.deepEqual(difficili.slice(0, 3), [14, 11, 10]);
    assert.deepEqual(
        [0, 1].map(posti => S.coda({ produce: [1, 1, 4], consuma: [2, 2, 2], posti }).fine),
        [9, 8]
    );
    const [progetto, dividere, catena] = esempi('concorrenza-4').map(({ lavori }) => {
        const v = [1, 2, 3, 4].map(m => S.pianifica(lavori, m));
        return { lavoro: v[0].lavoro, cammino: v[0].cammino, tempi: v.map(r => r.fine) };
    });
    assert.deepEqual(progetto, { lavoro: 19, cammino: 10, tempi: [19, 11, 10, 10] });
    assert.deepEqual([dividere.lavoro, dividere.cammino, dividere.tempi[1]], [14, 5, 8]);
    assert.deepEqual([catena.lavoro, catena.cammino], [14, 12]);
    assert.deepEqual(
        [2, 8, 64, 1024].map(p => S.amdahl(0.1, p).toFixed(2)),
        ['1.82', '4.71', '8.77', '9.91']
    );
    // sommare 1024 numeri a coppie con 32 mani: ogni livello dell'albero chiede ⌈coppie / 32⌉ passi
    let passi = 0;
    for (let coppie = 512; coppie >= 1; coppie /= 2) passi += Math.ceil(coppie / 32);
    assert.equal(passi, 36);
});

test('compilatore: altezze della pila, istruzioni eseguite, passate e registri', () => {
    const alta = riga => S.giraPila(S.perPila(leggiProgramma(riga)), { a: 1, b: 2, c: 3, d: 4 }).massima;
    assert.deepEqual(['y = (a + b) * (c + d)', 'y = a + (b + (c + d))', 'y = ((a + b) + c) + d'].map(alta), [3, 4, 2]);
    const giri = esempi('compilatori-2').map(({ codice, valori }) => {
        const C = S.perPila(leggiProgramma(codice.join('\n')));
        return { scritte: C.length, eseguite: v => S.giraPila(C, v).passi.length - 1, valori };
    });
    assert.deepEqual([giri[2].scritte, giri[2].eseguite(giri[2].valori)], [11, 8]);
    assert.equal(giri[3].scritte, 19);
    for (let n = 0; n < 8; n++) assert.equal(giri[3].eseguite({ n }), 8 + 15 * n);
    const passate = esempi('compilatori-3').map(({ codice, escono }) => {
        const T = tre(codice),
            fine = S.finoInFondo(T, escono);
        return [S.operazioni(T), S.operazioni(fine), fine.map(S.scriviRiga)];
    });
    assert.deepEqual(passate[0], [7, 3, ['a = x * 3600', 't1 = a + a', 'y = a + t1']]);
    assert.deepEqual(passate[1].slice(1), [0, ['y = n']]);
    assert.deepEqual(passate[2].slice(0, 2), [5, 4]);
    const [sette, catena, folla] = esempi('compilatori-4').map(({ codice, escono }) =>
            S.interferenze(tre(codice), escono)
        ),
        fuori = (I, k) => S.registri(I, k).inMemoria;
    assert.deepEqual([fuori(sette, 3), fuori(sette, 2).length > 0], [[], true]);
    assert.deepEqual(fuori(catena, 1), []);
    assert.equal(Math.max(...folla.vivi.map(v => v.size)), 5);
    assert.deepEqual([fuori(folla, 5), fuori(folla, 4)], [[], ['c']]);
});

test('prove: mutanti scoperti da ogni gruppo di prove, e i tre casi ridotti', () => {
    const [prezzo, bisestile, sconto] = esempi('test-versioni-e-progettazione-1').map(c => c.codice),
        quanti = (codice, prove) => {
            const M = S.scoperti(codice, prove);
            return [M.filter(m => m.prova !== null).length, M.length];
        };
    assert.deepEqual(
        [['30, 2'], ['30, 2', '4, 2'], ['30, 2', '4, 2', '70, 2'], ['5, 2', '6, 2', '64, 9', '65, 2', '30, 10']].map(
            p => quanti(prezzo, p)
        ),
        [
            [1, 10],
            [2, 10],
            [4, 10],
            [10, 10]
        ]
    );
    const anni = ['2024', '2023', '1900', '2000'];
    assert.deepEqual(
        anni.map((_, k) => quanti(bisestile, anni.slice(0, k + 1))[0]),
        [5, 6, 9, 11]
    );
    // due mutanti dello sconto danno lo stesso risultato su ogni ingresso
    const innocui = S.mutanti(sconto).filter(m => {
        const suo = sconto.map((r, k) => (k + 1 === m.riga ? m.testo : r));
        return Array.from({ length: 40 }, (_, k) => `${k >> 1}, ${k % 2 ? 'True' : 'False'}`).every(
            p => S.esegui(suo, p).esito === S.esegui(sconto, p).esito
        );
    });
    assert.equal(innocui.length, 2);
    const ridotti = esempi('test-versioni-e-progettazione-2').map(({ codice, proprieta, seme }) => {
        const { trovato, provati } = S.cerca(codice, proprieta, { seme });
        const R = S.riduci(v => S.fallisce(codice, proprieta, v), trovato);
        return [provati.length, R.minimo, R.tentativi.length];
    });
    assert.deepEqual(ridotti[0], [2, [1, 0], 20]);
    assert.deepEqual(ridotti[1].slice(0, 2), [13, [-1]]);
    assert.deepEqual(ridotti[2], [2, [-3, 0, -3], 25]);
});

test('versioni e dipendenze: conflitti, coppie che si raggiungono, piani dopo il taglio', () => {
    assert.deepEqual(
        esempi('test-versioni-e-progettazione-3').map(({ base, a, b }) => S.unione(base, a, b).conflitti),
        [0, 1, 0]
    );
    const [{ usa }] = esempi('test-versioni-e-progettazione-4'),
        senza = { ...usa, archivio: [] };
    assert.deepEqual([S.propagazione(usa).coppie, S.propagazione(senza).coppie, S.piani(usa)], [21, 14, null]);
    assert.equal(new Set(Object.values(S.piani(senza))).size, 4);
});
