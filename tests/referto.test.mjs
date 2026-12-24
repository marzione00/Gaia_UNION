import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { contenuto, durata } from '../src/quiz/referto/contenuto.js';
import { avvolgi, impagina } from '../src/quiz/referto/blocchi.js';
import { pdf, nomeFile, stringaPdf } from '../src/quiz/referto/pdf.js';
import { collegamenti } from '../src/quiz/referto/pdf.js';
import { misura, pezzi, PAGINA } from '../src/quiz/referto/misure.js';
import { plain } from '../src/quiz/testo.js';
import { drawQuestion } from '../src/quiz/modelli.js';
import { newTerminal } from '../src/quiz/terminale/registro.js';
import { execute } from '../src/quiz/terminale.js';

const banks = ['math-c04.json', 'chemistry-23.json'].map(f =>
    JSON.parse(fs.readFileSync('content/quiz-modelli/' + f, 'utf8'))
);

function consegnata(n = 12, scope = 'math-c04') {
    const t = newTerminal();
    execute(t, `SIM ${scope} ${n}`, { banks, now: 0 });
    t.run.questions.forEach((q, i) => {
        if (i % 3 === 0) t.run.answers[q.id] = q.correctOptionId;
        else if (i % 3 === 1) t.run.answers[q.id] = q.correctOptionId === 'A' ? 'B' : 'A';
    });
    execute(t, 'CONSEGNA', { banks, now: 754000 });
    return t;
}

test('referto: il contenuto porta la valutazione e ogni quesito con la sua correzione', () => {
    assert.equal(contenuto(newTerminal()), null, 'senza prova consegnata non c’è risultato');
    const t = consegnata();
    const c = contenuto(t, {
        quando: new Date(2026, 11, 21, 5, 41),
        indirizzo: 'https://example.org/#/terminale?seme=1'
    });
    assert.equal(c.quesiti.length, 12);
    assert.equal(c.conti.esatte + c.conti.errate + c.conti.omesse, 12);
    assert.deepEqual(c.quesiti.map(q => q.stato).slice(0, 3), ['esatta', 'errata', 'omessa']);
    for (const q of c.quesiti) {
        assert.equal(q.opzioni.filter(o => o.esatta).length, 1, 'una sola risposta esatta');
        assert.ok(q.opzioni.filter(o => o.scelta).length <= 1);
        assert.equal(Boolean(q.perche), q.stato === 'errata', 'il motivo dell’errore accompagna soltanto le errate');
        assert.ok(q.spiegazione.length > 20);
        for (const s of [q.domanda, q.spiegazione, q.perche, ...q.opzioni.map(o => o.testo)])
            assert.ok(!/\\[a-zA-Z]|\\\(|\{\{/.test(s), 'testo con comandi TeX: ' + s.slice(0, 60));
    }
    assert.match(c.meta.find(m => m[0] === 'Stampato il')[1], /^21 dicembre 2026, 05:41$/);
    assert.match(c.meta.find(m => m[0] === 'Punteggio')[1], /−0,25/);
    assert.equal(durata(754), '12:34');
    assert.equal(durata(3725), '1:02:05');
    assert.equal(nomeFile(c), `GAIA-risultato-math-c04-seme-${c.seme}.pdf`);
});

test('referto: le righe stanno nella larghezza e le pagine nei margini', () => {
    const righe = avvolgi(
        'una frase abbastanza lunga da andare a capo più volte nella colonna stretta, con unaparolalunghissimasenzaspazichenonci sta',
        'testo',
        120,
        misura
    );
    assert.ok(righe.length > 3);
    for (const r of righe) assert.ok(misura(r, 'testo') <= 120 + 1e-9, r);
    const t = consegnata(40, 'chemistry-23');
    const c = contenuto(t, { indirizzo: 'https://example.org/#/terminale?ambito=chemistry-23&seme=1&quesiti=40' });
    const pagine = impagina(c, misura);
    assert.ok(pagine.length >= 6, `${pagine.length} pagine per quaranta quesiti`);
    pagine.forEach((p, i) => {
        const testi = p.ops.filter(o => o.t === 'testo');
        assert.ok(
            testi.some(o => o.s === `pagina ${i + 1} di ${pagine.length}`),
            'ogni pagina ha il suo numero'
        );
        for (const o of testi) {
            assert.ok(o.y > 0 && o.y <= PAGINA.h - 20, `riga fuori pagina: ${o.y} «${o.s.slice(0, 40)}»`);
            const w = misura(o.s, o.f),
                x0 = o.align === 'right' ? o.x - w : o.align === 'center' ? o.x - w / 2 : o.x;
            assert.ok(
                x0 >= PAGINA.margine - 1 && x0 + w <= PAGINA.w - PAGINA.margine + 1,
                `riga fuori margine: «${o.s.slice(0, 50)}»`
            );
        }
    });
    // Ogni quesito compare, in ordine, con la sua intestazione.
    const teste = pagine.flatMap(p =>
        p.ops.filter(o => o.t === 'testo' && /^Quesito \d+$/.test(o.s)).map(o => Number(o.s.slice(8)))
    );
    assert.deepEqual(
        teste,
        Array.from({ length: 40 }, (_, i) => i + 1)
    );
    assert.equal(collegamenti(pagine[0]).length, 1, 'l’indirizzo della prova è un collegamento');
});

test('referto: i caratteri standard scrivono ogni simbolo delle banche', () => {
    // Helvetica per il testo, Symbol per greco e matematica, esponenti e pedici ricomposti in corpo minore.
    const [d, g] = pezzi('ΔG');
    assert.equal(d.font, 'F3');
    assert.equal(g.font, 'F1');
    const esponente = pezzi('10⁻³').at(-1);
    assert.equal(esponente.scala < 1 && esponente.alza > 0, true);
    assert.deepEqual(
        pezzi('10⁻³')
            .slice(1)
            .map(p => p.alza),
        [0.36, 0.36],
        'il meno e il tre stanno alla stessa altezza'
    );
    assert.equal(pezzi('H₂O')[1].alza < 0, true);
    assert.deepEqual(pezzi('è’«', 'grassetto')[0].byte, [0xe8, 0x92, 0xab]);
    assert.equal(pezzi('è', 'grassetto')[0].font, 'F2');
    assert.ok(misura('Quesito 12', 'forte') > misura('Quesito 12', 'testo'), 'il grassetto è più largo');
    // Nessun carattere delle banche cade sul punto interrogativo di riserva.
    const tutte = fs
        .readdirSync('content/quiz-modelli')
        .filter(f => f !== 'index.json')
        .map(f => JSON.parse(fs.readFileSync('content/quiz-modelli/' + f, 'utf8')));
    const visti = new Set();
    for (const b of tutte)
        for (const t of b.templates)
            for (const seed of [1, 7]) {
                const q = drawQuestion(t, seed);
                for (const x of [
                    q.prompt,
                    q.explanation,
                    q.topic,
                    ...q.options.map(o => o.text),
                    ...Object.values(q.distractors)
                ])
                    for (const ch of plain(x)) visti.add(ch);
            }
    assert.ok(visti.size > 120, `caratteri visti: ${visti.size}`);
    for (const ch of visti)
        if (ch !== '?')
            assert.ok(
                !pezzi(ch).some(p => p.byte.includes(63)),
                `«${ch}» (U+${ch.codePointAt(0).toString(16)}) senza glifo nei caratteri standard`
            );
});

test('referto: il file PDF è vettoriale e il suo testo si legge nei flussi delle pagine', async () => {
    const t = consegnata(8);
    const c = contenuto(t, { indirizzo: 'https://example.org/#/terminale?ambito=math-c04&seme=12&quesiti=8' });
    const pagine = impagina(c, misura);
    const bytes = await pdf(pagine, { titolo: 'Risultato · è', quando: new Date(2026, 11, 21) });
    const testo = Buffer.from(bytes).toString('latin1');
    assert.ok(testo.startsWith('%PDF-1.4\n%'));
    assert.ok(testo.trimEnd().endsWith('%%EOF'));
    assert.equal((testo.match(/\/Type \/Page /g) || []).length, pagine.length);
    assert.match(testo, new RegExp(`/Count ${pagine.length}`));
    for (const f of ['Helvetica', 'Helvetica-Bold', 'Symbol']) assert.match(testo, new RegExp(`/BaseFont /${f}[ >]`));
    assert.ok(!/FontFile|\/Image/.test(testo), 'nessun carattere incorporato e nessuna immagine');
    assert.match(
        testo,
        /\/Subtype \/Link .*\/URI \(https:\/\/example\.org\/#\/terminale\?ambito=math-c04&seme=12&quesiti=8\)/
    );
    assert.ok(bytes.length < 60000, `risultato di ${bytes.length} byte`);
    // Ogni voce della tabella punta all'inizio del suo oggetto.
    const xref = Number(testo.match(/startxref\n(\d+)/)[1]);
    assert.ok(testo.slice(xref).startsWith('xref\n'));
    const voci = testo
        .slice(xref)
        .split('\n')
        .slice(3)
        .filter(r => / 00000 n $/.test(r));
    voci.forEach((v, i) =>
        assert.ok(testo.slice(Number(v.slice(0, 10))).startsWith(`${i + 1} 0 obj`), `oggetto ${i + 1}`)
    );
    // I flussi delle pagine scrivono il testo in chiaro, una volta decompressi: intestazioni, alternative, spiegazioni.
    const flussi = [...testo.matchAll(/\/Filter \/FlateDecode >>\nstream\n/g)]
        .map(m => {
            const da = m.index + m[0].length,
                a = testo.indexOf('\nendstream', da);
            return zlib.inflateSync(Buffer.from(testo.slice(da, a), 'latin1')).toString('latin1');
        })
        .join('\n');
    for (let n = 1; n <= 8; n++) assert.ok(flussi.includes(`(Quesito ${n}) Tj`), `manca il quesito ${n}`);
    assert.ok(flussi.includes('(Spiegazione: '));
    assert.ok(flussi.includes('(RISPOSTA ESATTA) Tj'));
    assert.equal(stringaPdf('è'), '<FEFF00E8>');
});
