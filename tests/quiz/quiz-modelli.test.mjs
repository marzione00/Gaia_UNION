import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
    checkTemplate,
    drawQuestion,
    reserveOf,
    fill,
    frac,
    number,
    random,
    seedOf,
    OPTIONS,
    DIFFICULTIES,
    TRIES
} from '../../src/quiz/modelli.js';
import { evaluate } from '../../src/moduli/moduli.js';
import { conceptsOf, readTemplates, build } from '../../scripts/indici/quiz-modelli.mjs';
// The parametric templates of the questions (2.1.0): every draw is verified, so a wrong formula is caught here.
const root = new URL('../../', import.meta.url),
    read = p => fs.readFileSync(new URL(p, root), 'utf8');
const DIR = 'content/quiz-modelli/';
const files = fs.existsSync(new URL(DIR, root))
    ? fs
          .readdirSync(new URL(DIR, root))
          .filter(f => f.endsWith('.json') && f !== 'index.json')
          .sort()
    : [];
const banks = files.map(f => ({ file: f, bank: JSON.parse(read(DIR + f)) }));
const DRAWS = 200;
const STYLE = [
    /—/,
    /\bnon (solo|soltanto)\b/i,
    /\bnon\b[^.;:\n]{0,80}\bma\b/i,
    /\bnon\b[^.;\n]{0,70}:/i,
    /, e non /i,
    /, non /i,
    /, ma non /i
];

test('modelli: i segnaposti scrivono numeri, frazioni ridotte e segni espliciti', () => {
    assert.equal(fill('\\dfrac{{{a}}}{{{b}}}', { a: 3, b: 5 }), '\\dfrac{3}{5}');
    assert.equal(fill('x^2{{sign(-(p+s))}}x{{sign(p*s)}}=0', { p: 2, s: -7 }), 'x^2+5x-14=0');
    assert.equal(frac(16, 10), '\\dfrac{8}{5}');
    assert.equal(frac(4, 2), '2');
    assert.equal(frac(3, -6), '-\\dfrac{1}{2}');
    assert.equal(number(2.5), '2,5');
    assert.equal(number(7), '7');
    assert.throws(() => frac(1, 0), /denominatore/);
    assert.throws(() => fill('{{1/0}}', {}), /non finito/);
    // The article before a drawn number agrees with how the number is read.
    const p = x => fill('Il \\({{x|1}}\\%\\) e del \\({{x|1}}\\%\\)', { x });
    assert.equal(p(8), 'L’\\(8,0\\%\\) e dell’\\(8,0\\%\\)');
    assert.equal(p(11), 'L’\\(11,0\\%\\) e dell’\\(11,0\\%\\)');
    assert.equal(p(0.5), 'Lo \\(0,5\\%\\) e dello \\(0,5\\%\\)');
    assert.equal(p(18), 'Il \\(18,0\\%\\) e del \\(18,0\\%\\)');
    assert.equal(fill('nel \\({{y}}\\) e al \\({{z}}\\%\\)', { y: 1999, z: 1 }), 'nel \\(1999\\) e all’\\(1\\%\\)');
    assert.equal(fill('il \\(1\\,500\\) e il \\(11\\,000\\)', {}), 'il \\(1\\,500\\) e il \\(11\\,000\\)');
    // The same seed gives the same sequence, so a simulation can be reopened identical.
    const a = random(seedOf('t', 5)),
        b = random(seedOf('t', 5));
    assert.equal(a(), b());
    assert.notEqual(random(seedOf('t', 5))(), random(seedOf('t', 6))());
});

test('modelli: il formato rifiuta i modelli malformati', () => {
    const base = {
        id: 'prova-modello',
        topic: 'x',
        concepts: ['uno'],
        difficulty: 'base',
        seconds: 60,
        vars: [{ name: 'a', from: 1, to: 3 }],
        answer: 'a',
        check: 'risposta-a',
        explanation: 'Spiegazione abbastanza lunga da passare.',
        prompt: 'Quanto vale a nel caso proposto?',
        format: '\\({{valore}}\\)',
        distractors: Array.from({ length: 4 }, (_, i) => ({
            value: `a+${i + 1}`,
            why: 'Spiegazione del distrattore abbastanza lunga.'
        }))
    };
    assert.ok(checkTemplate(base));
    const bad = (change, re) => {
        const o = JSON.parse(JSON.stringify(base));
        change(o);
        assert.throws(() => checkTemplate(o), re);
    };
    bad(o => {
        o.id = 'X';
    }, /identificativo/);
    bad(o => {
        o.difficulty = 'facile';
    }, /difficoltà/);
    bad(o => {
        o.seconds = 10;
    }, /tempo/);
    bad(o => {
        o.vars = [];
    }, /nessun parametro/);
    bad(o => {
        delete o.concepts;
    }, /concetti mancanti/);
    assert.throws(() => checkTemplate(base, ['due']), /concetto estraneo/);
    bad(o => {
        o.vars = [{ name: 'a', from: 5, to: 1 }];
    }, /intervallo/);
    bad(o => {
        o.distractors.pop();
    }, /quattro distrattori/);
    bad(o => {
        delete o.format;
    }, /format/);
    bad(o => {
        o.choices = [{ text: 'a', correct: true }];
    }, /non servono/);
    bad(o => {
        delete o.format;
        delete o.distractors;
        o.choices = [
            { text: 'a', correct: true },
            { text: 'b', why: 'Spiegazione abbastanza lunga del distrattore.' }
        ];
    }, /cinque alternative/);
    // A wrong formula for the answer is caught by the independent verification, during the draw.
    const wrong = { ...base, answer: 'a+1' };
    assert.throws(() => drawQuestion(wrong, 1), /la verifica vale/);
});

test('modelli: ogni estrazione è verificata, con cinque alternative distinte', () => {
    assert.ok(banks.length >= 1, 'nessun file di modelli');
    for (const { file, bank } of banks) {
        assert.equal(bank.schemaVersion, 1, file);
        assert.ok(Array.isArray(bank.templates) && bank.templates.length >= 1, file);
        const ids = new Set();
        const concepts = conceptsOf(bank.unit);
        for (const t of bank.templates) {
            checkTemplate(t, concepts);
            assert.ok(!ids.has(t.id), 'modello ripetuto ' + t.id);
            ids.add(t.id);
            const text = [
                t.prompt,
                t.explanation,
                t.format || '',
                ...(t.choices || []).flatMap(c => [c.text, c.why || '']),
                ...(t.distractors || []).map(d => d.why)
            ].join('\n');
            for (const r of STYLE) assert.ok(!r.test(text), `${t.id} stile ${r}`);
            // Two hundred draws per template: the verification must vanish on every one of them.
            const letters = Object.fromEntries(OPTIONS.map(o => [o, 0]));
            for (let s = 1; s <= DRAWS; s++) {
                const q = drawQuestion(t, s * 7919);
                assert.equal(q.options.length, 5, t.id);
                assert.equal(new Set(q.options.map(o => o.text)).size, 5, `${t.id} alternative uguali al seme ${s}`);
                assert.ok(OPTIONS.includes(q.correctOptionId), t.id);
                assert.equal(Object.keys(q.distractors).length, 4, t.id);
                assert.ok(
                    !/\{\{|NaN|undefined|Infinity/.test(
                        [q.prompt, q.explanation, ...q.options.map(o => o.text), ...Object.values(q.distractors)].join(
                            ' '
                        )
                    ),
                    `${t.id} segnaposto al seme ${s}`
                );
                assert.equal(q.difficulty, t.difficulty);
                assert.equal(q.topic, t.topic);
                letters[q.correctOptionId]++;
            }
            // The drawn order spreads the correct answer over the five letters.
            for (const o of OPTIONS) assert.ok(letters[o] >= DRAWS / 20, `${t.id} lettera ${o} ${letters[o]}`);
        }
    }
});

test('modelli: la riserva di ogni modello è dichiarata e ampia', () => {
    for (const { file, bank } of banks) {
        let total = 0;
        for (const t of bank.templates) {
            const r = reserveOf(t);
            assert.ok(r.valid >= 20, `${t.id}: riserva di ${r.valid} varianti`);
            assert.ok(r.valid <= r.space, t.id);
            total += r.valid;
        }
        // A bank must hold enough variants that a simulation of thirty questions never repeats the numbers.
        assert.ok(total >= 30 * 30, `${file}: riserva complessiva di ${total}`);
        // No template is so sparse that a draw can fail: five hundred consecutive seeds must all succeed.
        for (const t of bank.templates)
            for (let s = 1; s <= 500; s++) assert.ok(drawQuestion(t, (s * 2654435761) % 1000003), `${t.id} seme ${s}`);
    }
});

test('modelli: i vincoli tengono i numeri puliti', () => {
    for (const { bank } of banks)
        for (const t of bank.templates) {
            for (let s = 1; s <= 40; s++) {
                const q = drawQuestion(t, s * 104729);
                // No option shows a long decimal tail: either whole numbers or fractions written as such.
                for (const o of q.options)
                    assert.ok(!/\d,\d{4,}/.test(o.text), `${t.id} numero poco leggibile «${o.text}»`);
                // Segni accostati: la consegna, la spiegazione e le alternative vanno lette tutte dallo studente.
                for (const text of [
                    q.prompt,
                    q.explanation,
                    ...q.options.map(o => o.text),
                    ...Object.values(q.distractors)
                ])
                    assert.ok(!/\+-|--|\+\+/.test(text), `${t.id} segni accostati in «${text}»`);
            }
        }
});

test('modelli: il quesito chiede e la spiegazione risponde', () => {
    for (const { file, bank } of banks)
        for (const t of bank.templates) {
            // Testo e spiegazione si scambiano con facilità, e lo scambio porterebbe la risposta dentro la domanda.
            assert.ok(
                !/\{\{\s*risposta\s*(\|[^}]*)?\}\}/.test(t.prompt),
                `${file} ${t.id}: la risposta compare nel testo del quesito`
            );
            assert.ok(
                /\{\{/.test(t.explanation) || t.choices,
                `${file} ${t.id}: la spiegazione non usa alcun segnaposto`
            );
            if (t.explanation.trim().endsWith('?'))
                assert.ok(t.prompt.trim().endsWith('?'), `${file} ${t.id}: la spiegazione è scritta come domanda`);
        }
});

test('modelli: le espressioni usano il motore dei moduli', () => {
    assert.equal(evaluate('2+3*4'), 14);
    assert.equal(evaluate('a*b', { a: 3, b: 4 }), 12);
    assert.equal(TRIES, 4000);
    assert.deepEqual(DIFFICULTIES, ['base', 'media', 'alta']);
});

test('modelli: ogni concetto della carta ha almeno un modello', () => {
    const { banks, doc } = build();
    assert.equal(read('docs/generati/QUIZ_MODELLI.md'), doc, 'docs/generati/QUIZ_MODELLI.md non corrisponde al codice');
    for (const b of banks) {
        // A template may carry no concept that the card of its unit does not declare.
        for (const t of b.bank.templates)
            for (const c of t.concepts) assert.ok(b.concepts.includes(c), `${t.id}: concetto estraneo «${c}»`);
        // A unit with templates is complete only when every concept of its card has one.
        assert.deepEqual(b.missing, [], `${b.unit}: concetti senza modello`);
        assert.ok(b.covered.size === b.concepts.length, b.unit);
    }
    // Reading a file of templates checks it against the card, so a stray concept is refused.
    const one = banks[0],
        copy = JSON.parse(JSON.stringify(one.bank));
    copy.templates[0].concepts = ['concetto inventato'];
    const tmp = new URL('../../content/quiz-modelli/.prova.json', import.meta.url);
    fs.writeFileSync(tmp, JSON.stringify(copy));
    try {
        assert.throws(() => readTemplates('.prova.json'), /unità non corrisponde|concetto estraneo/);
    } finally {
        fs.rmSync(tmp, { force: true });
    }
});

test('modelli: ogni banca sta sul pianeta della sua unità nel catalogo', () => {
    // 2.4.0: quarantuno banche portavano un numero scritto a mano e sbagliato; ora lo dà il catalogo.
    const posto = Object.fromEntries(
        JSON.parse(read('content/catalogue.json')).modules.map(m => [m.id, m.planetIndex])
    );
    for (const { file, bank } of banks) assert.equal(bank.planet, posto[bank.unit], file);
});
