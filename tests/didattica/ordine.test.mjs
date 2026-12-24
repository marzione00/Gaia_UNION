// The order of the options shown to the student (1.105.0): the right option no longer sits always in the same place.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { optionOrder, orderedOptions } from '../../src/education/order.js';

const units = readdirSync(new URL('../../content/curriculum/', import.meta.url))
    .filter(f => /^(math|physics|chemistry|biology)-.*\.json$/.test(f))
    .map(f => JSON.parse(readFileSync(new URL('../../content/curriculum/' + f, import.meta.url), 'utf8')));

test('l’ordine è una permutazione stabile che porta la risposta giusta nel posto scelto dalla chiave', () => {
    for (const n of [2, 3, 4])
        for (let c = 0; c < n; c++)
            for (const key of ['a', 'math-c04-q1', 'p1:0', 'x'.repeat(40)]) {
                const o = optionOrder(key, n, c);
                assert.deepEqual([...o].sort(), [...Array(n).keys()]);
                assert.deepEqual(optionOrder(key, n, c), o);
                assert.equal(o.indexOf(c), optionOrder(key, n, 0).indexOf(0));
            }
});
test('nei quiz nessuna lettera porta la risposta giusta in più del 35% delle domande di una disciplina', () => {
    const by = {};
    for (const d of units)
        for (const q of d.questions || []) {
            const shown = orderedOptions(q),
                L = shown.find(o => o.id === q.correct).letter,
                s = d.id.split('-')[0];
            assert.deepEqual(
                shown.map(o => o.letter),
                'ABCD'.slice(0, q.options.length).split('')
            );
            (by[s] ||= { n: 0, L: {} }).n++;
            by[s].L[L] = (by[s].L[L] || 0) + 1;
        }
    for (const [s, { n, L }] of Object.entries(by))
        for (const [k, v] of Object.entries(L)) assert.ok(v / n <= 0.35, `${s}: ${k} ${v}/${n}`);
});
test('nelle attività a passi la risposta giusta è la prima opzione in meno della metà dei passi', () => {
    let n = 0,
        first = 0;
    for (const d of units)
        for (const pr of d.activity?.problems || [])
            pr.steps.forEach((st, i) => {
                n++;
                if (optionOrder(pr.id + ':' + i, st.options.length, st.correct)[0] === st.correct) first++;
            });
    assert.ok(n > 100 && first / n < 0.5, `${first}/${n}`);
});
