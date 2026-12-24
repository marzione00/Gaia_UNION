// Text checks added by the review of 1.105.0: corrupted apostrophes, words broken by an automatic substitution and
// numbers in JavaScript notation, in the files the student reads.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { caseLabel } from '../../src/ui/toolkit.js';

const read = p => readFileSync(new URL('../../' + p, import.meta.url), 'utf8');
const chapters = readdirSync(new URL('../../content/libro/', import.meta.url)).filter(f => f.endsWith('.md'));
const curriculum = readdirSync(new URL('../../content/curriculum/', import.meta.url)).filter(f =>
    /^(math|physics|chemistry|biology)-.*\.json$/.test(f)
);

test('nel libro nessun apostrofo è diventato una vocale accentata («dácqua», «lénergia»)', () => {
    const bad = [];
    for (const f of chapters)
        for (const m of read('content/libro/' + f).matchAll(
            /(?<![A-Za-zÀ-ÿ])(d|l|all|dall|dell|nell|sull|un)([áéíóú])[a-z]+/g
        ))
            if (!/^(dé|Dé)/.test(m[0])) bad.push(f + ': ' + m[0]);
    assert.deepEqual(bad, []);
});
test('nessuna parola spezzata dalla sostituzione dei nomi e nessun numero in notazione JavaScript nelle unità', () => {
    const files = [
        ...curriculum.map(f => 'content/curriculum/' + f),
        ...readdirSync(new URL('../../content/lessons/', import.meta.url)).map(f => 'content/lessons/' + f)
    ];
    const bad = [];
    for (const f of files) {
        const s = read(f);
        if (/[a-zà-ù]coordinatore scientifico|coordinatore scientifico[a-zà-ù]/.test(s)) bad.push(f + ': sostituzione');
        if (/"text": "[^"]*\d[eE][+-]\d/.test(s)) bad.push(f + ': notazione JavaScript');
    }
    assert.deepEqual(bad, []);
});
test('le etichette in maiuscolo diventano frasi con le parole brevi in minuscolo e conservano sigle e simboli', () => {
    assert.equal(caseLabel('ZERI, SEGNI E PUNTI ESCLUSI'), 'Zeri, segni e punti esclusi');
    assert.equal(caseLabel('LE CONOSCENZE SI COLLEGANO'), 'Le conoscenze si collegano');
    assert.equal(caseLabel('SÌ, È GARANTITA'), 'Sì, è garantita');
    assert.equal(caseLabel('CONSERVA A'), 'Conserva A');
    assert.equal(caseLabel('PDF E FONTI'), 'PDF e fonti');
    assert.equal(caseLabel('Atmosfere degli esopianeti e JWST'), 'Atmosfere degli esopianeti e JWST');
});
test('nel libro nessun titolo di sezione resta senza testo', () => {
    const bad = [];
    for (const f of chapters) {
        const L = read('content/libro/' + f).split('\n');
        L.forEach((l, i) => {
            const m = l.match(/^(#{2,3}) /);
            if (!m) return;
            let j = i + 1;
            while (j < L.length && !L[j].trim()) j++;
            const n = L[j]?.match(/^(#{2,3}) /);
            if (n && n[1].length <= m[1].length) bad.push(`${f}:${i + 1} ${l}`);
        });
    }
    assert.deepEqual(bad, []);
});
