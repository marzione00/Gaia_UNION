// L'edizione inglese (3.0.0): ogni testo dell'interfaccia ha la sua traduzione, i segnaposto e i segni si conservano,
// il codice tradotto resta valido, i contenuti mantengono struttura e codici, e ciò che manca lo dichiara.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { radice, sorgenti, testiDi, dizionario } from '../../scripts/lingua/estrai.mjs';
import { riscrivi } from '../../scripts/lingua/lettore.mjs';
import { codiceInglese, paginaInglese, costruisci } from '../../scripts/lingua/costruisci.mjs';
import { INTERNI, comune, dizionariDi, traduciValori } from '../../scripts/lingua/contenuti.mjs';
import { LINGUA, altraLingua, risorsa, avviso, parola } from '../../src/lingua.js';
import { caseLabel } from '../../src/ui/toolkit.js';
import { moduloPer } from '../../src/quiz/padronanza.js';
import { formatNumber, fill } from '../../src/moduli/moduli.js';
import { drawQuestion } from '../../src/quiz/modelli.js';

const leggi = p => fs.readFileSync(path.join(radice, p), 'utf8'),
    json = p => JSON.parse(leggi(p));
const cammina = d =>
    fs
        .readdirSync(d, { withFileTypes: true })
        .flatMap(e => (e.isDirectory() ? cammina(path.join(d, e.name)) : [path.join(d, e.name)]));
const glifi = json('assets/glyphs.json').styles.body.glyphs,
    segnaposto = t => (t.match(/\{\d+\}/g) || []).sort().join(),
    tag = t =>
        (
            t.match(
                /<\/?(a|p|h[1-6]|ul|ol|li|span|div|button|label|input|details|summary|strong|em|table|t[rhd]|section|header|footer|main|nav|form|select|option)\b/g
            ) || []
        )
            .sort()
            .join();
/** I dizionari del codice e dei contenuti, come [file, italiano, inglese]. */
const voci = ['codice', 'contenuti'].flatMap(g =>
    cammina(path.join(radice, 'lingue/en', g))
        .filter(f => f.endsWith('.json'))
        .flatMap(f =>
            Object.entries(JSON.parse(fs.readFileSync(f, 'utf8')))
                .filter(([, e]) => typeof e === 'string')
                .map(([i, e]) => [path.relative(radice, f), i, e])
        )
);
const dest = fs.mkdtempSync(path.join(os.tmpdir(), 'gaia-en-'));
let esito;
test.before(() => {
    esito = costruisci(dest);
});
test.after(() => fs.rmSync(dest, { recursive: true, force: true }));
const inglese = p => fs.readFileSync(path.join(dest, 'en', p), 'utf8'),
    jsonEn = p => JSON.parse(inglese(p));

test('il lettore del codice restituisce ogni sorgente identico quando nulla si traduce', () => {
    const f = sorgenti();
    assert.ok(f.length > 100, String(f.length));
    for (const x of f)
        assert.equal(
            riscrivi(leggi(x), () => null),
            leggi(x),
            x
        );
});
test('ogni testo dell’interfaccia ha la sua traduzione', () => {
    assert.deepEqual(esito.mancano, []);
    // Una voce rimasta nel dizionario dopo un ritocco del sorgente tradurrebbe il nulla.
    for (const f of sorgenti()) {
        const vive = testiDi(f);
        for (const k of Object.keys(dizionario(f)))
            if (!k.startsWith('!')) assert.ok(vive.has(k), `${f}: voce senza più il suo testo: ${k.slice(0, 80)}`);
    }
});
test('le formule scritte nel codice non contengono parole di una lingua sola', () => {
    // le formule in TeX si copiano come sono: una parola si mette in una costante a parte, che ha la sua traduzione
    const uguali = ['sgn', 'SWAP'];
    for (const f of sorgenti())
        for (const [, parola] of leggi(f).matchAll(
            /\\\\(?:text|operatorname|mathrm|mathit)\{([^{}$]*[a-z]{3}[^{}$]*)\}/gi
        ))
            assert.ok(uguali.includes(parola), `${f}: «${parola}» dentro una formula`);
});
test('le traduzioni conservano segnaposto e tag, e la grafia inglese', () => {
    assert.ok(voci.length > 11000, String(voci.length));
    for (const [f, it, en] of voci) {
        const dove = `${f}: ${en.slice(0, 90)}`;
        assert.equal(segnaposto(en), segnaposto(it), dove);
        assert.equal(tag(en), tag(it), dove);
        assert.ok(en.trim() || !it.trim(), dove);
        assert.ok(!/[«»]/.test(en), dove);
        assert.ok(!/—/.test(en) || /—/.test(it), dove);
        assert.ok(
            !/\b(della|delle|degli|dello|nella|nelle|questa|quella|perché|dalla|dalle)\b/.test(
                // gli indirizzi conservano le parole italiane dei file che aprono
                en.replace(/<[^>]*>|https:\S+/g, ' ')
            ),
            dove
        );
        // La virgola decimale diventa punto; restano le migliaia e i nomi come nylon-6,6 e 2,2-dimethylpropane.
        assert.ok(!/\{,\}/.test(en.replace(/(?<!\d)\d{2,3}(\{,\}\d{3})+(?!\d)/g, '')), dove);
        assert.ok(
            !/\d,\d(?!\d\d(?!\d))/.test(
                en
                    .replace(/nylon-6,6|\d(,\d)+-(?=di|tri|tetra)|1;24,51,10/gi, '')
                    .replace(/\\\(.*?\\\)|\\\[.*?\\\]/gs, ' ')
            ),
            dove
        );
    }
});
test('nelle unità i rimandi portano i titoli inglesi e i valori prendono la scrittura inglese', () => {
    const com = comune(),
        titoli = JSON.parse(leggi('content/curriculum/bundle.json'))
            .courses.map(c => c.title)
            .filter(t => t.length > 12);
    for (const [f, it, en] of voci)
        if (f.includes('/contenuti/curriculum/'))
            for (const t of titoli)
                if (it.includes('«' + t + '»'))
                    assert.ok(en.includes('“' + (com[t] ?? t)), `${f}: ${t} → ${com[t]}: ${en.slice(0, 90)}`);
    const v = o => traduciValori(o, {});
    assert.deepEqual(v({ text: '(−1,5; 0,25)', result: '10 000 m', formula: 'pow(2,3)*4', tex: '\\([0,4]\\)' }), {
        text: '(−1.5; 0.25)',
        result: '10,000 m',
        formula: 'pow(2,3)*4',
        tex: '\\([0,4]\\)'
    });
});
test('ogni segno dei testi dell’interfaccia ha il suo glifo', () => {
    for (const [f, , en] of voci)
        if (f.includes('/codice/') && !/leggera|book|vista|referto|qr|frontiera\//.test(f))
            for (const c of en.replace(/<[^>]*>/g, ''))
                assert.ok(c in glifi || c === '\n' || c === '\u00b5', `${f}: «${c}» in ${en.slice(0, 80)}`);
});
test('il codice inglese è valido e cambia lingua, cartella e parole', () => {
    const file = sorgenti();
    for (const f of file) execFileSync(process.execPath, ['--check', path.join(dest, 'en', f)], { stdio: 'pipe' });
    const l = inglese('src/lingua.js');
    assert.match(l, /LINGUA = 'en'/);
    assert.match(l, /SALITA = '\.\.\/'/);
    assert.match(l, /"erbivoro": "herbivore"/);
    assert.match(l, /only in Italian/);
    // I numeri seguono l'uso inglese in ogni file che li scrive.
    for (const f of file) assert.ok(!/toLocaleString\('it-IT'/.test(codiceInglese(f)), f);
});
test('le due lingue si trovano a vicenda e ricordano la vista', () => {
    assert.equal(LINGUA, 'it');
    assert.equal(altraLingua('index.html', '#/capitolo?unit=physics-05'), 'en/#/capitolo?unit=physics-05');
    assert.equal(altraLingua('leggera.html', '#/prova'), 'en/leggera.html#/prova');
    assert.equal(risorsa('assets/glyphs.json'), 'assets/glyphs.json');
    assert.equal(avviso({ italiano: true }), '');
    assert.equal(parola('erbivoro'), 'erbivoro');
    assert.equal(caseLabel('EN'), 'EN');
});
test('le pagine inglesi dichiarano la lingua e puntano alle risorse comuni', () => {
    for (const p of ['index.html', 'leggera.html']) {
        const s = paginaInglese(p);
        assert.match(s, /<html lang="en"/, p);
        assert.match(s, /hreflang="it"/, p);
        assert.match(leggi(p), /hreflang="en"/, p);
        assert.ok(!/(href|src)="(assets|materials|vendor)\//.test(s), p);
    }
});
test('i contenuti inglesi conservano struttura e codici, e ciò che manca porta il segno', () => {
    const confronta = (a, b, dove, chiave = '') => {
        if (Array.isArray(a)) {
            assert.equal(b.length, a.length, dove);
            a.forEach((x, i) => confronta(x, b[i], `${dove}[${i}]`, chiave));
        } else if (a && typeof a === 'object') {
            for (const k in a) {
                assert.ok(k in b, `${dove}.${k}`);
                confronta(a[k], b[k], `${dove}.${k}`, k);
            }
            for (const k in b) assert.ok(k in a || ['italiano', 'chiavi'].includes(k), `${dove}: campo nuovo ${k}`);
        } else if (dove.startsWith('content/artes/') && chiave === 'indirizzo') {
            // le pagine con un nome proprio in ciascuna lingua le verifica tests/frontiera/artes.test.mjs
            assert.ok(b.startsWith(a.split('/').slice(0, 4).join('/')), dove);
        } else if (typeof a !== 'string' || INTERNI.has(chiave)) assert.equal(b, a, dove);
        else if (/^(https?:|assets\/|content\/|materials\/)/.test(a)) assert.equal(b, a, dove);
    };
    for (const f of cammina(path.join(radice, 'content'))
        .map(x => path.relative(radice, x))
        .filter(x => x.endsWith('.json') && x !== 'content/moduli/ricerca.json'))
        confronta(json(f), jsonEn(f), f);
    // Un'unità senza segno è tradotta per intero.
    const com = comune(),
        note = { ...com, ...dizionariDi('curriculum') };
    for (const [i, c] of jsonEn('content/curriculum/bundle.json').courses.entries())
        if (!c.italiano)
            for (const s of json('content/curriculum/bundle.json').courses[i].steps)
                for (const t of Object.values(s.text).flat()) assert.ok(t in note, `${c.id}: ${t.slice(0, 60)}`);
    const moduli = Object.values(jsonEn('content/moduli/index.json').pianeti).flatMap(p => p.moduli);
    for (const m of moduli)
        assert.equal(!!m.italiano, !fs.existsSync(path.join(radice, 'lingue/en/contenuti', m.file.slice(8))), m.file);
    assert.ok(moduli.every(m => m.titolo && !/\b(della|delle|degli|nella|dalla)\b/.test(m.titolo)));
});
test('ogni quesito inglese ha i numeri e la risposta giusta del quesito italiano', async () => {
    const en = await import(pathToFileURL(path.join(dest, 'en/src/quiz/modelli.js'))),
        cifre = s => (s.match(/\d/g) || []).sort().join('');
    for (const b of jsonEn('content/quiz-modelli/index.json').banche) {
        const it = json(b.path),
            t = jsonEn(b.path);
        if (t.italiano) continue;
        it.templates.forEach((m, i) => {
            const p = drawQuestion(m, 1),
                q = en.drawQuestion(t.templates[i], 1);
            assert.equal(q.correctOptionId, p.correctOptionId, m.id);
            for (const [x, y] of [
                [p.prompt, q.prompt],
                [p.explanation, q.explanation],
                ...p.options.map((o, j) => [o.text, q.options[j].text])
            ])
                assert.equal(cifre(y), cifre(x), `${m.id}: ${y}`);
        });
    }
});
test('i capitoli e i moduli inglesi conservano ancore, figure, esercizi, rimandi, formule, calcoli e segnaposto', async () => {
    const { tradotti, differenze } = await import('../../scripts/lingua/capitoli.mjs'),
        testi = tradotti();
    assert.equal(testi.filter(f => f.startsWith('libro/')).length, 100);
    for (const f of testi) assert.deepEqual(differenze(f), [], f);
});
test('i titoli delle 125 unità, delle aree e dei 2.365 moduli sono tradotti', () => {
    const it = json('content/moduli/index.json').pianeti,
        com = { ...comune(), ...dizionariDi('moduli') };
    for (const m of json('content/catalogue.json').modules) {
        assert.ok(m.title in com, m.title);
        assert.ok(m.description in com, m.title);
    }
    let n = 0;
    for (const p of Object.values(it))
        for (const m of p.moduli) {
            n++;
            assert.ok(m.titolo in com, m.titolo);
            for (const c of m.concetti) assert.ok(c in com, c);
        }
    assert.equal(n, 2365);
});
test('un concetto del diario ritrova il suo modulo anche in inglese', () => {
    const it = json('content/moduli/index.json'),
        en = jsonEn('content/moduli/index.json');
    let n = 0;
    for (const [u, p] of Object.entries(it.pianeti))
        for (const c of new Set(p.moduli.flatMap(m => m.concetti))) {
            n++;
            assert.equal(moduloPer(en, u, c).key, moduloPer(it, u, c).key, `${u} ${c}`);
        }
    assert.ok(n > 2000, String(n));
});
test('le pagine disegnate delle lezioni inglesi corrispondono ai testi inglesi', () => {
    // tools/risorse/render_reader.py con GAIA_READER_LANG=en le disegna da dist/en: un testo ritoccato chiede di ridisegnarle.
    const en = json('assets/reader/en/index.json'),
        it = json('assets/reader/index.json');
    assert.deepEqual(Object.keys(en).sort(), Object.keys(it).sort());
    const senza = t =>
            t
                .replace(/<[^>]*>/g, ' ')
                .replace(/&lt;/g, '<')
                .replace(/&gt;/g, '>')
                .replace(/&quot;/g, '"')
                .replace(/&#x27;/g, "'")
                .replace(/&amp;/g, '&')
                .replace(/\s+/g, ' ')
                .trim(),
        n = t => senza(t),
        g = t => n(t.replace(/&/g, '&amp;').replace(/</g, '&lt;'));
    for (const l of ['math-c01', 'math-c03', 'math-c04', 'math-c08'])
        for (const s of jsonEn(`content/lessons/${l}.json`).sections)
            assert.ok(n(en[s.id].plainSource).includes(n(s.html)), s.id);
    for (const s of jsonEn('content/gaia.json').sections) assert.ok(n(en[s.id].plainSource).includes(n(s.html)), s.id);
    for (const q of jsonEn('content/quizzes/math-c08.json').questions) {
        assert.ok(n(en[q.id + '-question'].plainSource).includes(g(q.prompt)), q.id);
        assert.ok(n(en[q.id + '-solution'].plainSource).includes(g(q.explanation)), q.id);
    }
    assert.match(inglese('src/app/start/contents.js'), /assets\/reader\/en\/index\.json/);
});
test('un modulo inglese scrive i numeri e i nomi del pianeta all’inglese', () => {
    assert.equal(formatNumber(12345.678, 1, false, true), '12,345.7');
    assert.equal(formatNumber(12345.678, 1, true, true), '12{,}345.7');
    assert.equal(formatNumber(2.4e-5, null, false, true), '2.4 · 10⁻⁵');
    assert.equal(
        fill(
            'The colony {{colonia}} grows, and the colony {{colonia}} lasts {{x|1}} years.',
            { x: 2.5 },
            { colonia: 'Colonia Casol' },
            true
        ),
        'Colonia Casol grows, and Colonia Casol lasts 2.5 years.'
    );
    assert.equal(fill('the colony {{colonia}}', {}, { colonia: 'Portus Sepa' }, true), 'the colony Portus Sepa');
    const it = json('content/moduli/index.json').pianeti['math-a'].carta,
        en = jsonEn('content/moduli/index.json').pianeti['math-a'].carta;
    assert.equal(en.filo.length, it.filo.length);
    assert.match(en.filo[0], /0\.45 bar/);
    assert.ok(!/\{\{/.test(en.angolo + en.filo.join('')));
});
