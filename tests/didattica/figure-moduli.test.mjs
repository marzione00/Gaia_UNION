import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { parseChapter } from '../../src/book/markdown.js';

const base = 'content/moduli/',
    unita = fs.readdirSync(base).filter(u => fs.statSync(base + u).isDirectory());
const moduli = unita.flatMap(u =>
    fs
        .readdirSync(base + u)
        .filter(f => /^\d\d-/.test(f))
        .map(f => ({ u, f, testo: fs.readFileSync(`${base}${u}/${f}`, 'utf8') }))
);
const mie = m =>
    [
        ...m.testo.matchAll(/^::: figura ((?:libro|calcolo)-[\w-]+)$|^!\[.*\]\(\.\.\/\.\.\/libro\/(fig\/[\w-]+\.svg)/gm)
    ].map(x => x[1] || x[2]);

test('figure nei moduli: le scelte salvate e i calcoli danno i file che si pubblicano', () => {
    for (const t of ['figure_moduli', 'figure_matematica'])
        execFileSync('python3', [`tools/${t}.py`, '--check'], { stdio: 'pipe' });
});
test('figure nei moduli: ognuna si disegna, ha una didascalia e un SVG che esiste', () => {
    let quante = 0;
    for (const m of moduli) {
        const nomi = mie(m);
        if (!nomi.length) continue;
        quante += nomi.length;
        assert.ok(nomi.length <= 2, `${m.u}/${m.f}: troppe figure`);
        assert.equal(new Set(nomi).size, nomi.length, `${m.u}/${m.f}: figura ripetuta`);
        const c = parseChapter(m.testo);
        assert.ok(c.figures.length >= nomi.length, m.u + '/' + m.f);
        assert.ok(!/NaN|undefined/.test(c.html), m.u + '/' + m.f);
        for (const src of c.images) assert.ok(fs.existsSync(`${base}${m.u}/${src}`), `${m.u}/${m.f}: manca ${src}`);
        for (const x of c.html.matchAll(/<figcaption>([\s\S]*?)<\/figcaption>/g))
            assert.ok(x[1].replace(/<[^>]+>/g, '').length > 30, `${m.u}/${m.f}: didascalia breve`);
    }
    assert.ok(quante > 400, String(quante));
});
test('figure nei moduli: ogni unità di matematica ne ha una', () => {
    for (const u of unita.filter(x => x.startsWith('math-')))
        assert.equal(moduli.filter(m => m.u === u && m.testo.includes('::: figura calcolo-' + u + '\n')).length, 1, u);
});
test('figure nei moduli: il percorso di un SVG porta soltanto alle figure del libro', () => {
    const html = p => parseChapter(`## A\n![Una didascalia](${p})\n`);
    assert.equal(html('../../../libro/fig/scala.svg').images[0], '../../../libro/fig/scala.svg');
    for (const p of [
        '../../libro/fig/a.svg',
        '../../../../fig/a.svg',
        '../../../libro/a.svg',
        'https://x.it/fig/a.svg',
        '../../../libro/a.svg'
    ])
        assert.equal(html(p).images.length, 0, p);
});
