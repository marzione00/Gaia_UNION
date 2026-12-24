// Tests of the teaching modules of the planets (1.82.0): the format, the four pilot planets and their
// thresholds, the numbers and places filled in for every planet, the links to the book, the style of the
// prose, the absence of sentences repeated across planets and the generated index and list.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import {
    TYPES,
    FAMILIES,
    LEVELS,
    PLACE_PREFIXES,
    evaluate,
    calculate,
    formatNumber,
    fill,
    wordsOf,
    splitModule
} from '../../src/moduli/moduli.js';
import { moduleKey, splitKey } from '../../src/moduli/vista.js';
import { allModules, moduleIndex, modulesDoc } from '../../scripts/indici/moduli.mjs';
import { sorgente } from '../aiuti/sorgenti.mjs';

const read = p => readFileSync(new URL('../../' + p, import.meta.url), 'utf8');
// The four pilot planets of 1.82.0 and the planets added after them: every folder of content/moduli.
const PILOTS = ['biology-26', 'chemistry-21', 'math-c06', 'physics-16'];
const planets = allModules();
const UNITS = planets.map(P => P.unit);
const units = new Set(JSON.parse(read('content/catalogue.json')).modules.map(m => m.id));
const STYLE = [
    /—/,
    /\bnon (solo|soltanto)\b/i,
    /\bnon\b[^.;:\n]{0,80}\bma\b/i,
    /\bnon\b[^.;\n]{0,70}:/i,
    /, e non /i,
    /, non /i
];

test('moduli: 24 tipi in 6 famiglie, quattro per famiglia, e tre livelli', () => {
    assert.equal(Object.keys(TYPES).length, 24);
    assert.equal(Object.keys(FAMILIES).length, 6);
    for (const f of Object.keys(FAMILIES)) assert.equal(Object.values(TYPES).filter(t => t.family === f).length, 4, f);
    for (const t of Object.values(TYPES)) {
        assert.ok(t.name && t.about);
        assert.ok(t.family in FAMILIES);
    }
    assert.deepEqual(Object.keys(LEVELS), ['base', 'applica', 'approfondisci']);
    assert.deepEqual(PLACE_PREFIXES, ['sito', 'raro', 'minore']);
});

test('moduli: ogni pianeta con moduli rispetta il programma', () => {
    for (const u of PILOTS) assert.ok(UNITS.includes(u), u);
    assert.deepEqual(UNITS, [...UNITS].sort());
    for (const P of planets) {
        const M = P.modules,
            words = M.reduce((a, m) => a + m.words, 0),
            ex = M.reduce((a, m) => a + m.exercise, 0);
        assert.ok(M.length >= 17, P.unit);
        assert.ok(words >= 22000, `${P.unit} ${words}`);
        // Self-assessment is about 15 % of the text, between 12 and 18 %.
        assert.ok(ex / words >= 0.12 && ex / words <= 0.18, `${P.unit} ${(ex / words).toFixed(3)}`);
        assert.ok(new Set(M.map(m => m.type)).size >= 12, P.unit);
        assert.equal(new Set(M.map(m => m.family)).size, 6, P.unit);
        for (const l of Object.keys(LEVELS)) assert.ok(M.filter(m => m.level === l).length >= 3, P.unit + ' ' + l);
        assert.equal(M.filter(m => m.type === 'capitolo').length, 3, P.unit);
        assert.equal(M.filter(m => m.type === 'problemi').length, 1, P.unit);
        assert.equal(M.at(-1).type, 'problemi', P.unit);
        assert.ok(
            M.slice(0, 3).every(m => m.type === 'capitolo'),
            P.unit
        );
        for (const m of M.filter(m => m.type === 'capitolo'))
            assert.ok(m.words >= 1500, `${P.unit} ${m.id} ${m.words}`);
        assert.ok(M.find(m => m.type === 'problemi').exercises >= 12, P.unit);
    }
});

test('moduli: intestazioni complete, concetti della carta, numeri e nomi riempiti', () => {
    for (const P of planets) {
        assert.ok(P.card.angolo.length > 40 && P.card.voci.length >= 3 && P.card.filo.length >= 3, P.unit);
        assert.ok(P.names.pianeta && P.names.colonia, P.unit);
        const concepts = new Set(P.card.concetti);
        // The modules speak of this planet: most of them name it or its colony.
        assert.ok(
            P.modules.filter(m => m.text.includes(P.names.pianeta) || m.text.includes(P.names.colonia)).length >= 8,
            P.unit
        );
        for (const m of P.modules) {
            const where = P.unit + ' ' + m.id;
            assert.match(m.id, /^m\d{2}$/, where);
            assert.ok(m.title && m.subtitle, where);
            assert.ok(m.type in TYPES && m.level in LEVELS, where);
            assert.ok(m.minutes >= 10 && m.minutes <= 120, where);
            assert.ok(m.places.length >= 1 && m.concepts.length >= 1 && m.sources.length >= 1, where);
            for (const c of m.concepts) assert.ok(concepts.has(c), `${where}: concetto fuori dalla carta «${c}»`);
            const prose = m.text.replace(/\$\$[\s\S]*?\$\$|\$[^$]+\$/g, ' ');
            for (const bad of ['{{', '}}', 'NaN', 'undefined', 'Infinity'])
                assert.ok(!prose.includes(bad), `${where}: ${bad}`);
            for (const f of [m.title, m.subtitle, ...m.sources]) assert.ok(!/\{\{|\}\}/.test(f), `${where}: ${f}`);
            assert.ok(!/\{\{|NaN|undefined|Infinity/.test(m.text), where);
            assert.ok(m.sections.length >= 3, where);
        }
    }
});

test('moduli: ogni esercizio ha livello e soluzione', () => {
    for (const P of planets)
        for (const m of P.modules) {
            const src = read(m.file),
                heads = src.match(/^::: esercizio .*$/gm) || [];
            assert.ok(heads.length >= 1, P.unit + ' ' + m.id);
            assert.equal(heads.length, (src.match(/^>>> soluzione$/gm) || []).length, P.unit + ' ' + m.id);
            assert.equal(heads.length, m.exercises, P.unit + ' ' + m.id);
            for (const h of heads) assert.match(h, /\[(base|medio|avanzato)\]$/, P.unit + ' ' + m.id + ' ' + h);
            assert.ok(m.exercise > 0, P.unit + ' ' + m.id);
        }
});

test('moduli: luoghi validi, uno per modulo, sulle superfici del pianeta', () => {
    for (const P of planets) {
        const seen = new Set();
        for (const m of P.modules) {
            const a = P.anchors[m.id],
                where = P.unit + ' ' + m.id;
            for (const p of m.places)
                assert.ok(
                    p === 'base' || p === 'colonia' || p === 'villaggio' || PLACE_PREFIXES.includes(p.split(':')[0]),
                    where + ' ' + p
                );
            assert.ok(['settlement', 'site', 'rare', 'find', 'base'].includes(a.type) && a.name, where);
            // A module that asks for a place of the zone finds one: the base is reached only when it is asked for.
            if (!m.places.includes('base')) assert.notEqual(a.type, 'base', where);
            if (a.type !== 'base') {
                const k = a.type + ':' + a.index;
                assert.ok(!seen.has(k), where + ' ' + k);
                seen.add(k);
            }
        }
    }
});

test('moduli: i collegamenti portano a unità e paragrafi del libro', () => {
    const sections = new Map();
    const ids = u => {
        if (!sections.has(u))
            sections.set(u, new Set([...read('content/libro/' + u + '.md').matchAll(/\{#([\w-]+)\}/g)].map(x => x[1])));
        return sections.get(u);
    };
    let n = 0;
    for (const P of planets)
        for (const m of P.modules)
            for (const l of m.links) {
                assert.ok(l.startsWith('unit:'), P.unit + ' ' + m.id + ' ' + l);
                const [u, anchor] = l.slice(5).split('#');
                assert.ok(units.has(u), l);
                if (anchor) assert.ok(ids(u).has(anchor), P.unit + ' ' + m.id + ' ' + l);
                n++;
            }
    assert.ok(n >= 20, String(n));
});

test('moduli: prosa senza le costruzioni vietate', () => {
    for (const u of UNITS)
        for (const f of readdirSync(new URL('../../content/moduli/' + u, import.meta.url))) {
            const t = read('content/moduli/' + u + '/' + f);
            for (const r of STYLE) assert.ok(!r.test(t), `${u}/${f}: ${r} «${(t.match(r) || [''])[0]}»`);
            // TeX written through an escaping layer can turn \f, \t, \b into control characters (tabs too).
            const bad = t.match(/[\x00-\x09\x0b-\x1f\x7f]/);
            assert.ok(
                !bad,
                `${u}/${f}: carattere di controllo U+${bad ? bad[0].charCodeAt(0).toString(16).padStart(4, '0') : ''}`
            );
        }
});

test('moduli: nessuna frase ripetuta fra pianeti diversi', () => {
    const seen = new Map(),
        norm = s => s.toLowerCase().replace(/\s+/g, ' ').trim();
    for (const P of planets) {
        const texts = [...P.modules.map(m => m.text), P.card.filo.join('\n\n')];
        for (const t of texts)
            for (const line of t.replace(/\$\$[\s\S]*?\$\$|\$[^$]+\$/g, ' ').split('\n')) {
                if (/^\s*(#|\||:::|>>>)/.test(line)) continue;
                for (const s of line.split(/(?<=[.!?»])\s+/)) {
                    const n = norm(s);
                    if (n.length < 40) continue;
                    const u = seen.get(n);
                    assert.ok(!u || u === P.unit, `${u} e ${P.unit}: «${s}»`);
                    seen.set(n, P.unit);
                }
            }
    }
    assert.ok(seen.size > 4000, String(seen.size));
});

test('moduli: indice e documento corrispondono ai file dei moduli', () => {
    assert.equal(read('content/moduli/index.json'), moduleIndex(planets));
    assert.equal(read('docs/MODULI.md'), modulesDoc(planets));
    const j = JSON.parse(read('content/moduli/index.json'));
    assert.deepEqual(Object.keys(j.pianeti), UNITS);
    for (const [u, p] of Object.entries(j.pianeti)) {
        assert.equal(p.moduli.length, planets.find(P => P.unit === u).modules.length);
        for (const m of p.moduli) {
            assert.ok(m.file.startsWith('content/moduli/' + u + '/'));
            assert.ok(m.luogo && m.luogo.name);
            assert.ok(m.sezioni.length >= 3);
        }
    }
});

test('moduli: calcoli, numeri e segnaposti', () => {
    assert.equal(evaluate('2^3+ln(exp(2))*sqrt(9)'), 14);
    assert.equal(evaluate('g*2', { g: 4.5 }), 9);
    assert.throws(() => evaluate('x+1'), /Variabile sconosciuta/);
    assert.throws(() => calculate([['g', '1']], { g: 9.8 }), /variabile del pianeta/);
    assert.deepEqual(
        calculate(
            [
                ['a2', '3'],
                ['b2', 'a2*2']
            ],
            {}
        ),
        { a2: 3, b2: 6 }
    );
    assert.equal(formatNumber(12.0), '12');
    assert.equal(formatNumber(0.4), '0,4');
    assert.equal(formatNumber(3.14159, 2), '3,14');
    assert.match(formatNumber(3.3e-13), /^3,3 · 10⁻¹³$/);
    assert.equal(fill('A {{x|1}} su {{pianeta}}', { x: 2.25 }, { pianeta: 'C-21' }), 'A 2,3 su C-21');
    assert.equal(fill('$x = {{x|1}}$', { x: 2.25 }, {}), '$x = 2{,}3$');
    assert.throws(() => fill('{{y}}', {}, {}), /Segnaposto sconosciuto/);
    assert.equal(wordsOf('Tre parole qui $a+b=c$ e $$x^2$$ fine'), 5);
    const { meta, calc } = splitModule('---\nid: m01\nc-q: 2*3\n---\nTesto');
    assert.equal(meta.id, 'm01');
    assert.deepEqual(calc, [['q', '2*3']]);
    assert.deepEqual(splitKey(moduleKey('chemistry-21', 'm04')), { unit: 'chemistry-21', id: 'm04' });
});

test("moduli: la vista dell'app usa l'indice e i suoi pulsanti", () => {
    const app = sorgente('src/app'),
        view = sorgente('src/moduli/vista.js'),
        css = sorgente('src/book/reader.css'),
        store = sorgente('src/store.js');
    assert.ok(app.includes(/import \{ ModuleView, moduleKey, splitKey \} from '\.\/moduli\/vista\.js'/));
    for (const s of [
        "ui.button('modules'",
        "ui.button('explore-module'",
        "['explore-modules', 'MODULI'",
        'moduleShelf?.close()',
        'new ModuleView('
    ])
        assert.ok(app.includes(s), s);
    assert.ok(view.includes('content/moduli/index.json'));
    for (const s of ['.libro.moduli', '.moduli-elenco', '.moduli-voce', '.moduli-filtri'])
        assert.ok(css.includes(s), s);
    assert.ok(store.includes('.slice(0, 20000)'));
});

// 1.105.0: numbers and names as the student reads them, on every planet.
test('i calcoli non usano i nomi dei testi del pianeta e i numeri enormi restano leggibili', () => {
    assert.throws(() => calculate([['area', '2']], {}), /testo del pianeta/);
    assert.throws(() => calculate([['colonia', '2']], {}), /testo del pianeta/);
    assert.equal(formatNumber(3.834e25, 1), '3,83 · 10²⁵');
    assert.ok(!/e\+/.test(formatNumber(6.4e24 * 1e3, 2)));
    assert.equal(
        fill('Nella colonia {{colonia}}. La colonia {{colonia}} cresce.', {}, { colonia: 'Colonia Casol' }),
        'Nella Colonia Casol. La Colonia Casol cresce.'
    );
    assert.equal(fill('la colonia {{colonia}}', {}, { colonia: 'Portus Sepa' }), 'la colonia Portus Sepa');
});
test('nessun modulo mostra notazione JavaScript, numeri nulli in notazione scientifica o la colonia ripetuta', () => {
    const bad = [];
    for (const P of planets)
        for (const m of P.modules) {
            // Delle figure (2.7.0) si leggono le scritte: le coordinate dei loro punti restano fuori dallo schermo.
            const t = m.text
                .replace(/^\{"w":\d.*\}$/gm, j =>
                    JSON.parse(j)
                        .items.flatMap(i => [
                            i.s,
                            ...(Array.isArray(i.x) ? [i.x[1], i.y[1]] : []),
                            ...(i.xt || []).map(k => k[1]),
                            ...(i.yt || []).map(k => k[1])
                        ])
                        .filter(Boolean)
                        .join(' ')
                )
                .replace(/\$\$[\s\S]*?\$\$|\$[^$\n]+\$/g, ' ');
            for (const [why, re] of [
                ['notazione JavaScript', /\d[eE][+-]\d/],
                ['NaN', /\bNaN\b/],
                ['undefined', /\bundefined\b/],
                ['zero scientifico', /(^|[^\d,])0(,0+)? (·|×) 10/],
                ['colonia ripetuta', /colonia Colonia/i]
            ])
                if (re.test(t)) bad.push(`${P.unit}/${m.id}: ${why}`);
        }
    assert.deepEqual(bad, []);
});
test('la massa del pianeta M è già in chilogrammi: nessun calcolo la moltiplica per la massa terrestre', () => {
    const bad = [];
    for (const unit of UNITS)
        for (const f of readdirSync(new URL(`../../content/moduli/${unit}/`, import.meta.url)).filter(f =>
            /^\d{2}-.*\.md$/.test(f)
        )) {
            const { calc } = splitModule(read(`content/moduli/${unit}/${f}`));
            for (const [name, expr] of calc)
                if (/\bM\s*\*\s*(5\.97|3\.003e-6)/.test(expr)) bad.push(`${unit}/${f}: c-${name}`);
        }
    assert.deepEqual(bad, []);
});
