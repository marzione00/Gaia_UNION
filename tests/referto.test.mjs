import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { contenuto, avvolgi, impagina, pdf, nomeFile, stringaPdf, durata, collegamenti, PAGINA, FONT } from '../src/quiz/referto.js';
import { newTerminal, execute } from '../src/quiz/terminale.js';

const banks = ['math-c04.json', 'chemistry-23.json'].map(f => JSON.parse(fs.readFileSync('content/quiz-modelli/' + f, 'utf8')));
// Una misura finta: ogni carattere largo poco più di metà del corpo, come un carattere proporzionale medio.
const misura = (s, ruolo) => String(s).length * FONT[ruolo].size * .55;

function consegnata(n = 12, scope = 'math-c04') {
    const t = newTerminal();
    execute(t, `SIM ${scope} ${n}`, { banks, now: 0 });
    t.run.questions.forEach((q, i) => { if (i % 3 === 0) t.run.answers[q.id] = q.correctOptionId; else if (i % 3 === 1) t.run.answers[q.id] = q.correctOptionId === 'A' ? 'B' : 'A'; });
    execute(t, 'CONSEGNA', { banks, now: 754000 });
    return t;
}

test('referto: il contenuto porta la valutazione e ogni quesito con la sua correzione', () => {
    assert.equal(contenuto(newTerminal()), null, 'senza prova consegnata non c’è referto');
    const t = consegnata();
    const c = contenuto(t, { quando: new Date(2026, 11, 21, 5, 41), indirizzo: 'https://example.org/#/terminale?seme=1' });
    assert.equal(c.quesiti.length, 12);
    assert.equal(c.conti.esatte + c.conti.errate + c.conti.omesse, 12);
    assert.deepEqual(c.quesiti.map(q => q.stato).slice(0, 3), ['esatta', 'errata', 'omessa']);
    for (const q of c.quesiti) {
        assert.equal(q.opzioni.filter(o => o.esatta).length, 1, 'una sola risposta esatta');
        assert.ok(q.opzioni.filter(o => o.scelta).length <= 1);
        assert.equal(Boolean(q.perche), q.stato === 'errata', 'il motivo dell’errore accompagna soltanto le errate');
        assert.ok(q.spiegazione.length > 20);
        for (const s of [q.domanda, q.spiegazione, q.perche, ...q.opzioni.map(o => o.testo)]) assert.ok(!/\\[a-zA-Z]|\\\(|\{\{/.test(s), 'testo con comandi TeX: ' + s.slice(0, 60));
    }
    assert.match(c.meta.find(m => m[0] === 'Stampato il')[1], /^21 dicembre 2026, 05:41$/);
    assert.match(c.meta.find(m => m[0] === 'Punteggio')[1], /−0,25/);
    assert.equal(durata(754), '12:34');
    assert.equal(durata(3725), '1:02:05');
    assert.equal(nomeFile(c), `GAIA-referto-math-c04-seme-${c.seme}.pdf`);
});

test('referto: le righe stanno nella larghezza e le pagine nei margini', () => {
    const righe = avvolgi('una frase abbastanza lunga da andare a capo più volte nella colonna stretta, con unaparolalunghissimasenzaspazichenonci sta', 'testo', 120, misura);
    assert.ok(righe.length > 3);
    for (const r of righe) assert.ok(misura(r, 'testo') <= 120 + 1e-9, r);
    const t = consegnata(40, 'chemistry-23');
    const c = contenuto(t, { indirizzo: 'https://example.org/#/terminale?ambito=chemistry-23&seme=1&quesiti=40' });
    const pagine = impagina(c, misura);
    assert.ok(pagine.length >= 6, `${pagine.length} pagine per quaranta quesiti`);
    pagine.forEach((p, i) => {
        const testi = p.ops.filter(o => o.t === 'testo');
        assert.ok(testi.some(o => o.s === `pagina ${i + 1} di ${pagine.length}`), 'ogni pagina ha il suo numero');
        for (const o of testi) {
            assert.ok(o.y > 0 && o.y <= PAGINA.h - 20, `riga fuori pagina: ${o.y} «${o.s.slice(0, 40)}»`);
            const w = misura(o.s, o.f), x0 = o.align === 'right' ? o.x - w : o.align === 'center' ? o.x - w / 2 : o.x;
            assert.ok(x0 >= PAGINA.margine - 1 && x0 + w <= PAGINA.w - PAGINA.margine + 1, `riga fuori margine: «${o.s.slice(0, 50)}»`);
        }
    });
    // Ogni quesito compare, in ordine, con la sua intestazione.
    const teste = pagine.flatMap(p => p.ops.filter(o => o.t === 'testo' && /^Quesito \d+$/.test(o.s)).map(o => Number(o.s.slice(8))));
    assert.deepEqual(teste, Array.from({ length: 40 }, (_, i) => i + 1));
    assert.equal(collegamenti(pagine[0]).length, 1, 'l’indirizzo della prova è un collegamento');
});

test('referto: il file PDF ha intestazione, pagine e tabella dei riferimenti coerenti', () => {
    const jpeg = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 0, 16, 74, 70, 73, 70, 0, 1, 1, 0, 0, 1, 0, 1, 0, 0, 0xff, 0xd9]);
    const link = [{ x: 46, y: 300, w: 500, h: 12, uri: 'https://example.org/#/terminale?ambito=math-c04,math-c05&seme=12' }];
    const bytes = pdf([{ jpeg, larghezza: 1429, altezza: 2021, link }, { jpeg, larghezza: 1429, altezza: 2021 }], { titolo: 'Referto · è', quando: new Date(2026, 11, 21) });
    const testo = Buffer.from(bytes).toString('latin1');
    assert.ok(testo.startsWith('%PDF-1.4\n%'));
    assert.ok(testo.trimEnd().endsWith('%%EOF'));
    assert.equal((testo.match(/\/Type \/Page /g) || []).length, 2);
    assert.match(testo, /\/Count 2/);
    assert.match(testo, /\/Subtype \/Link .*\/URI \(https:\/\/example\.org\/#\/terminale\?ambito=math-c04,math-c05&seme=12\)/);
    // Ogni voce della tabella punta all'inizio del suo oggetto.
    const xref = Number(testo.match(/startxref\n(\d+)/)[1]);
    assert.ok(testo.slice(xref).startsWith('xref\n'));
    const voci = testo.slice(xref).split('\n').slice(3).filter(r => / 00000 n $/.test(r));
    voci.forEach((v, i) => assert.ok(testo.slice(Number(v.slice(0, 10))).startsWith(`${i + 1} 0 obj`), `oggetto ${i + 1}`));
    assert.equal(stringaPdf('è'), '<FEFF00E8>');
});
