import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { plain, wrapLines } from '../../src/quiz/testo.js';
import { drawQuestion } from '../../src/quiz/modelli.js';

const banks = fs
    .readdirSync('content/quiz-modelli')
    .filter(f => f.endsWith('.json') && f !== 'index.json')
    .map(f => JSON.parse(fs.readFileSync('content/quiz-modelli/' + f, 'utf8')));

test('testo: le formule diventano testo leggibile in una riga', () => {
    const casi = [
        ['\\(x^2+3x-4\\)', 'x²+3x-4'],
        ['\\(\\dfrac{3}{4}\\)', '3/4'],
        ['\\(\\dfrac{a+b}{2}\\)', '(a+b)/2'],
        ['\\(\\sqrt{17}\\)', '√17'],
        ['\\(\\sqrt[3]{8}\\)', '³√8'],
        ['\\(2\\cdot 5=10\\)', '2·5=10'],
        ['\\(x\\le 7\\)', 'x≤7'],
        ['\\(\\log_{2}32=5\\)', 'log₂32=5'],
        ['\\(\\mathbb{R}\\)', 'ℝ'],
        ['\\(\\alpha+\\beta\\)', 'α+β'],
        ['\\(e^{i\\pi}=-1\\)', 'e^(iπ)=-1'],
        ['\\(\\dbinom{10}{3}\\)', 'C(10;3)'],
        ['\\(30^\\circ\\)', '30°'],
        ['\\(x\\to+\\infty\\)', 'x→+∞'],
        ['\\(\\mathrm{p}K_a\\)', 'pK_a'],
        ['\\(90\\%\\)', '90%'],
        ['\\(\\sqrt{2}\\cdot\\sqrt{8}\\)', '√2·√8']
    ];
    for (const [tex, atteso] of casi) assert.equal(plain(tex), atteso, `«${tex}»`);
});

test('testo: il sistema di equazioni resta riconoscibile fra parentesi graffe', () => {
    const s = plain('\\(\\begin{cases}2x+y=5\\\\ x-y=1\\end{cases}\\)');
    assert.match(s, /^\{/);
    assert.match(s, /\}$/);
    assert.match(s, /2x\+y=5/);
    assert.match(s, /x-y=1/);
});

test('testo: nessun comando sopravvive nei testi delle banche', () => {
    let letti = 0;
    for (const b of banks)
        for (const t of b.templates)
            for (const seed of [1, 7, 23]) {
                const q = drawQuestion(t, seed);
                for (const s of [
                    q.prompt,
                    q.explanation,
                    ...q.options.map(o => o.text),
                    ...Object.values(q.distractors)
                ]) {
                    const p = plain(s);
                    letti++;
                    assert.ok(!p.includes('\\'), `${t.id}: comando residuo in «${p.slice(0, 80)}»`);
                    assert.ok(!p.includes('$'), `${t.id}: delimitatore residuo in «${p.slice(0, 80)}»`);
                    // Le sole graffe ammesse sono quelle di un sistema, che le usa come simbolo.
                    if (p.includes('{') || p.includes('}'))
                        assert.match(p, /\{[^{}]*\}/, `${t.id}: graffe spaiate in «${p.slice(0, 80)}»`);
                }
            }
    assert.ok(letti > 5000, `testi letti: ${letti}`);
});

test('testo: ogni comando delle banche diventa un simbolo invece del suo nome', () => {
    // 2.5.0: \simeq, \propto, \hbar e pochi altri restavano scritti per nome, come «Jsimeq» nelle spiegazioni.
    const funzioni = new Set([
        'log',
        'ln',
        'exp',
        'sin',
        'cos',
        'tan',
        'arcsin',
        'arccos',
        'arctan',
        'lim',
        'max',
        'min'
    ]);
    const comandi = new Set();
    for (const b of banks)
        for (const t of b.templates)
            for (const seed of [1, 7, 23]) {
                const q = drawQuestion(t, seed);
                for (const s of [
                    q.prompt,
                    q.explanation,
                    ...q.options.map(o => o.text),
                    ...Object.values(q.distractors)
                ])
                    for (const m of String(s).matchAll(/\\([A-Za-z]+)/g)) comandi.add(m[1]);
            }
    assert.ok(comandi.size > 40, `comandi trovati: ${comandi.size}`);
    // Un pedice o un esponente scritto con \mathrm senza graffe porta con sé il suo argomento e dà «pK_a».
    assert.equal(plain('\\(\\mathrm pK_\\mathrm a=7{,}2\\)'), 'pK_a=7,2');
    for (const b of banks)
        for (const t of b.templates) {
            const q = drawQuestion(t, 7);
            for (const s of [q.prompt, q.explanation, ...q.options.map(o => o.text), ...Object.values(q.distractors)])
                assert.ok(!/[_^](\s|$)/.test(plain(s)), `${t.id}: pedice vuoto in «${plain(s).slice(0, 80)}»`);
        }
    for (const c of comandi) {
        if (funzioni.has(c)) continue;
        for (const prova of [`\\(a\\${c} b\\)`, `\\(\\${c}{x}\\)`])
            assert.ok(!plain(prova).includes(c), `\\${c} resta scritto per nome: «${plain(prova)}»`);
    }
});

test('testo: le righe rispettano la larghezza e si spezzano sugli spazi', () => {
    const righe = wrapLines('alfa beta gamma delta epsilon zeta eta theta', 12);
    for (const r of righe) assert.ok(r.length <= 12, `riga lunga ${r.length}: «${r}»`);
    assert.equal(righe.join(' '), 'alfa beta gamma delta epsilon zeta eta theta');
    const lunga = wrapLines('x'.repeat(30), 10);
    assert.deepEqual(lunga, ['xxxxxxxxxx', 'xxxxxxxxxx', 'xxxxxxxxxx']);
    assert.deepEqual(wrapLines('', 10), ['']);
    assert.deepEqual(wrapLines('a\nb', 10), ['a', 'b']);
});

test('testo: ogni consegna delle banche sta in poche righe di console', () => {
    for (const b of banks)
        for (const t of b.templates) {
            const q = drawQuestion(t, 5);
            assert.ok(wrapLines(plain(q.prompt), 76).length <= 6, `${t.id}: consegna su troppe righe`);
            for (const o of q.options)
                assert.ok(wrapLines(plain(o.text), 72).length <= 4, `${t.id}: alternativa su troppe righe`);
        }
});
