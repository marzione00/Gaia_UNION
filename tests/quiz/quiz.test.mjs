import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
    bankFiles,
    readBank,
    bankStats,
    build,
    LEGACY,
    OPTIONS,
    SCORING,
    DIFFICULTIES,
    DISCIPLINES,
    PER_UNIT,
    PER_DISCIPLINE
} from '../../scripts/indici/quiz.mjs';
// The banks of multiple choice questions of the units and of the disciplines.
const read = p => fs.readFileSync(new URL('../../' + p, import.meta.url), 'utf8');
const units = JSON.parse(read('content/moduli/index.json')).pianeti;

test('quiz: ogni banca rispetta il formato, cinque alternative e una spiegazione per distrattore', () => {
    const files = bankFiles();
    assert.ok(files.length >= 1, 'nessuna banca');
    for (const f of files) {
        const b = readBank(f, units),
            s = bankStats(b);
        assert.equal(b.questions.length, f.startsWith('materia-') ? PER_DISCIPLINE : PER_UNIT, f);
        assert.deepEqual(b.scoring, SCORING, f);
        for (const q of b.questions) {
            assert.equal(q.options.length, 5, q.id);
            assert.equal(q.options.filter(o => o.id === q.correctOptionId).length, 1, q.id);
            assert.equal(Object.keys(q.distractors).length, 4, q.id);
            assert.ok(DIFFICULTIES.includes(q.difficulty), q.id);
            assert.ok(q.seconds >= 30 && q.seconds <= 300, q.id);
        }
        // The correct answer is spread over the five letters: no letter pays off more than the others.
        for (const o of OPTIONS)
            assert.ok(s.position[o] >= Math.floor(b.questions.length / 10), `${f} ${o} ${s.position[o]}`);
        assert.ok(
            Math.max(...OPTIONS.map(o => s.position[o])) - Math.min(...OPTIONS.map(o => s.position[o])) <=
                Math.ceil(b.questions.length / 6),
            f + ' posizioni sbilanciate'
        );
        // Every difficulty is present and the medium one is the most frequent.
        for (const d of DIFFICULTIES) assert.ok(s.difficulty[d] > 0, f + ' ' + d);
        assert.ok(
            s.difficulty.media >= s.difficulty.base && s.difficulty.media >= s.difficulty.alta,
            f + ' difficoltà'
        );
    }
});

test('quiz: il formato rifiuta le banche malformate', () => {
    const files = bankFiles(),
        one = files[0],
        good = JSON.parse(read('content/quizzes/' + one));
    // The copy takes the name of a unit without a bank, so that only the change under test is wrong.
    const prefix = good.unit.split('-')[0] + '-';
    const spare = Object.keys(units).find(u => u.startsWith(prefix) && !files.includes(u + '.json'));
    const tmp = 'content/quizzes/' + spare + '.json',
        write = o => fs.writeFileSync(new URL('../../' + tmp, import.meta.url), JSON.stringify(o));
    const broken = (change, re) => {
        const o = JSON.parse(JSON.stringify(good));
        o.unit = spare;
        o.planet = units[spare].indice + 1;
        o.questions.forEach((q, i) => {
            q.id = spare + '-' + String(i + 1).padStart(2, '0');
        });
        change(o);
        write(o);
        assert.throws(() => readBank(spare + '.json', units), re);
    };
    try {
        broken(o => {
            o.questions[0].options.pop();
        }, /cinque alternative/);
        broken(o => {
            o.questions[0].correctOptionId = 'F';
        }, /risposta corretta/);
        broken(o => {
            delete o.questions[0].distractors[o.questions[0].correctOptionId === 'A' ? 'B' : 'A'];
        }, /una spiegazione per ogni distrattore/);
        broken(o => {
            o.questions[0].difficulty = 'facile';
        }, /difficoltà/);
        broken(o => {
            o.questions[0].seconds = 5;
        }, /tempo fuori/);
        broken(o => {
            o.questions[0].prompt += ' Il risultato non è unico, ma dipende dai dati.';
        }, /stile vietato/);
        broken(o => {
            o.questions[0].prompt += ' \\(x=1';
        }, /formule non bilanciate/);
        broken(o => {
            o.questions[0].options[1].text = o.questions[0].options[0].text;
        }, /stesso testo/);
        broken(o => {
            o.scoring = { corretta: 1, omessa: 0, errata: 0 };
        }, /punteggio/);
        broken(o => {
            o.questions.pop();
        }, /quesiti attesi/);
    } finally {
        fs.rmSync(new URL('../../' + tmp, import.meta.url), { force: true });
    }
});

test('quiz: elenco e indice corrispondono alle banche', () => {
    const { index, doc, banks } = build();
    assert.equal(read('docs/generati/QUIZ.md'), doc, 'docs/generati/QUIZ.md non corrisponde al codice');
    assert.equal(
        read('content/quizzes/index.json'),
        JSON.stringify(index, null, 1) + '\n',
        'index.json non corrisponde al codice'
    );
    assert.ok(doc.startsWith('# Quiz a risposta multipla') && doc.includes('`node scripts/indici/quiz.mjs`'));
    const rows = [...doc.matchAll(/^\| (?:\d+\. |Materia: ).+$/gm)];
    assert.equal(rows.length, banks.length);
    // A bank names an existing unit, with the planet of the index and the discipline of its identifier.
    for (const { bank } of banks)
        if (bank.unit) {
            assert.ok(units[bank.unit], bank.unit);
            assert.equal(bank.planet, units[bank.unit].indice + 1, bank.unit);
            assert.equal(bank.discipline, DISCIPLINES.find(([p]) => bank.unit.startsWith(p + '-'))[1], bank.unit);
        }
    // No question repeated between banks, as for the modules.
    const seen = new Map();
    for (const { file, bank } of banks)
        for (const q of bank.questions) {
            const key = q.prompt.replace(/\s+/g, ' ').trim().toLowerCase();
            assert.ok(!seen.has(key), `quesito ripetuto fra ${seen.get(key)} e ${file}`);
            seen.set(key, file);
        }
});

test('quiz: la banca della dispensa resta fuori dal programma e invariata', () => {
    assert.equal(LEGACY, 'math-c08.json');
    assert.ok(!bankFiles().includes(LEGACY));
    const q = JSON.parse(read('content/quizzes/' + LEGACY)).questions;
    assert.equal(q.length, 40);
    assert.ok(
        q.every(x => x.options.length === 4),
        'la banca della dispensa ha quattro alternative'
    );
});

test('quiz: la guida del formato descrive le regole che il codice applica', () => {
    const g = read('docs/didattica/GUIDA_QUIZ.md');
    for (const r of [
        /—/,
        /\bnon (solo|soltanto)\b/i,
        /\bnon\b[^.;:\n]{0,80}\bma\b/i,
        /\bnon\b[^.;\n]{0,70}:/i,
        /, e non /i,
        /, non /i,
        /, ma non /i
    ])
        assert.ok(!r.test(g), 'GUIDA_QUIZ.md ' + r);
    assert.ok(g.startsWith('# Guida editoriale dei quiz'));
    for (const t of [String(PER_UNIT), String(PER_DISCIPLINE), 'cinque alternative', 'meno un quarto di punto'])
        assert.ok(g.includes(t), t);
    for (const d of DIFFICULTIES) assert.ok(g.includes(d), d);
});
