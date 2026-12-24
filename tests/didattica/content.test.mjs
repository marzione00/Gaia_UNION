import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { RESEARCH } from '../../src/scene/world/constants.js';
const root = fileURLToPath(new URL('../../', import.meta.url));
const json = p => JSON.parse(readFileSync(path.join(root, p)));
const catalog = json('content/catalogue.json'),
    index = json('assets/reader/index.json'),
    pdf = json('assets/pdf/index.json');
const digest = p =>
    createHash('sha256')
        .update(readFileSync(path.join(root, p)))
        .digest('hex');
test('Catalogo: 125 unità distinte, 25 originali e 100 nuclei scientifici; 40 unità di fisica e 35 di biologia', () => {
    assert.equal(catalog.modules.length, 125);
    assert.equal(new Set(catalog.modules.map(m => m.id)).size, 125);
    assert.equal(catalog.modules.filter(m => m.status === 'guided').length, 100);
    assert.equal(catalog.modules.filter(m => m.curriculum).length, 125);
    [25, 40, 25, 35].forEach((n, s) => assert.equal(catalog.modules.filter(m => m.sector === s).length, n));
    assert.deepEqual(
        catalog.modules.map(m => m.planetIndex),
        catalog.modules.map((m, i) => i)
    );
});
test('Catalogo: ordine e titoli della matematica preservati, pagine secondo l’edizione nella cartella', () => {
    const old = json('sources/v7/catalogue.json');
    const etichetta = id =>
        id === 'math-a'
            ? 'A'
            : id === 'math-b'
              ? 'B'
              : id.startsWith('math-p')
                ? id.slice(5).toUpperCase()
                : String(Number(id.slice(6)));
    let ultimo = 0;
    for (let i = 0; i < 25; i++) {
        const a = old.modules[i],
            b = catalog.modules[i];
        assert.equal(a.id, b.id);
        assert.equal(a.title, b.title);
        assert.equal(a.source.id, b.source.id);
        assert.equal(a.source.file, b.source.file);
        // Le pagine seguono la dispensa che il sito distribuisce: la prima pagina dell'unità porta il titolo del suo capitolo.
        const [p0, p1] = b.source.pdfPages;
        assert.ok(p0 > ultimo && p0 <= p1 && p1 <= pdf.length, b.id);
        ultimo = p1;
        assert.deepEqual(b.source.printedPages, [p0 - 12, p1 - 12], b.id);
        const testa = pdf[p0 - 1].text.replace(/\s+/g, ' ').trim();
        assert.ok(
            testa.startsWith(etichetta(b.id) + ' '),
            `${b.id}: la pagina ${p0} non apre il capitolo ${etichetta(b.id)} (${testa.slice(0, 40)})`
        );
    }
});
test('Catalogo: i nuclei scientifici non dichiarano lezioni legacy; le dispense dichiarate esistono', () => {
    for (const m of catalog.modules.filter(m => m.status === 'guided')) {
        assert.ok(!m.lesson);
        assert.ok(!m.quiz);
        if (m.source) {
            assert.equal(m.source.doc, 'fis');
            assert.ok(existsSync(path.join(root, m.source.file)));
            assert.ok(
                m.source.pdfPages[0] >= 1 && m.source.pdfPages[0] <= m.source.pdfPages[1] && m.source.pdfPages[1] <= 726
            );
        }
    }
});
test('Reader: tutte le 39 sezioni narrative e gli 80 documenti quiz/soluzioni', () => {
    const docs = Object.values(index);
    assert.equal(docs.filter(d => d.type === 'lesson').length, 39);
    assert.equal(docs.filter(d => d.type === 'question').length, 40);
    assert.equal(docs.filter(d => d.type === 'solution').length, 40);
});
test('Reader: ogni tessera desktop/mobile presente e con ordine continuo', () => {
    for (const doc of Object.values(index))
        for (const v of Object.values(doc.variants)) {
            let total = 0;
            for (const t of v.tiles) {
                assert.equal(t.top, total);
                assert.ok(existsSync(path.join(root, t.file)), t.file);
                total += t.height;
            }
            assert.equal(total, v.height);
            assert.ok(v.width > 0);
        }
});
test('Quiz: quaranta identificativi, quattro alternative, una soluzione e rimandi', () => {
    const q = json('content/quizzes/math-c08.json').questions;
    assert.equal(q.length, 40);
    q.forEach((q, i) => {
        assert.equal(q.id, '08.' + String(i + 1).padStart(2, '0'));
        assert.equal(q.options.length, 4);
        assert.equal(q.options.filter(o => o.id === q.correctOptionId).length, 1);
        assert.equal(Object.keys(q.distractors).length, 3);
        assert.equal(q.source.pdfPage, q.source.printedPage + 12);
        assert.equal(q.source.solutionPdfPage, q.source.solutionPrintedPage + 12);
        assert.equal(index[q.id + '-question'].variants.desktop.options.length, 4);
    });
});
test('Quiz: quesiti identici alla V7, pagine verificate sulla dispensa', () => {
    const a = json('sources/v7/quizzes/math-c08.json').questions,
        b = json('content/quizzes/math-c08.json').questions;
    assert.equal(a.length, b.length);
    const senzaFonte = q => JSON.stringify({ ...q, source: undefined });
    a.forEach((q, i) => {
        assert.equal(senzaFonte(q), senzaFonte(b[i]), q.id);
        // La dispensa distribuita porta quel quesito e quella soluzione proprio su quelle pagine.
        assert.match(pdf[b[i].source.pdfPage - 1].text, new RegExp('Quesito ' + q.id.replace('..', '\\.')), q.id);
        assert.match(
            pdf[b[i].source.solutionPdfPage - 1].text,
            new RegExp('Soluzione ' + q.id.replace('..', '\\.')),
            q.id
        );
    });
});
test('Lezioni: sezioni e notazione LaTeX conservate, pagine verificate sulla dispensa', () => {
    for (const id of ['math-c01', 'math-c03', 'math-c04', 'math-c08']) {
        const a = json(`sources/v7/lessons/${id}.json`),
            b = json(`content/lessons/${id}.json`);
        assert.equal(a.sections.length, b.sections.length);
        a.sections.forEach((s, i) => {
            const t = b.sections[i];
            assert.equal(s.id, t.id);
            assert.equal(s.sourceSection, t.sourceSection);
            // La pagina dichiarata porta davvero il numero di quella sezione nella dispensa distribuita.
            const sezione = t.sourceSection.replace('–', '-').split('-')[0],
                testo = pdf[t.printedPage + 12 - 1].text;
            assert.match(
                testo,
                new RegExp(`(?<![0-9])${sezione.replace('..', '\\.')}(?![0-9])`),
                `${id} ${sezione}: la pagina stampata ${t.printedPage} non la contiene`
            );
            const math = x => x.match(/\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]/g) || [];
            assert.deepEqual(math(s.html), math(t.html));
        });
    }
});
test('PDF: 793 immagini in ordine con testo ricercabile', () => {
    assert.equal(pdf.length, 793);
    pdf.forEach(p => {
        assert.ok(existsSync(path.join(root, p.file)));
        assert.ok(p.width > 0 && p.height > 0);
        assert.equal(typeof p.text, 'string');
    });
    assert.ok(existsSync(path.join(root, 'materials/matematica-di-base.pdf')));
});
test('Rete: ogni nodo apre un modulo esistente, Gaia o laboratorio', () => {
    const ids = new Set(catalog.modules.map(m => m.id));
    for (const n of RESEARCH) {
        assert.ok(n.lab || n.module === 'gaia' || ids.has(n.module), n.module);
    }
});
test('Texture: manifest e SHA256 combaciano con i file distribuiti', () => {
    const files = json('assets/planets/manifest.json');
    for (const p of files) {
        assert.ok(existsSync(path.join(root, p.path)));
        if (p.sha256) assert.equal(digest(p.path), p.sha256);
    }
});
test('Nessun file di font distribuito', () => {
    const scan = dir =>
        readdirSync(dir, { withFileTypes: true }).flatMap(e =>
            e.isDirectory() && !['dist', '.git'].includes(e.name)
                ? scan(path.join(dir, e.name))
                : e.isFile()
                  ? [path.join(dir, e.name)]
                  : []
        );
    assert.equal(scan(root).filter(p => /\.(woff2?|ttf|otf|eot)$/i.test(p)).length, 0);
});
