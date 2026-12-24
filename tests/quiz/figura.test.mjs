import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { risolvi, tratti, trattini, svg, controlla } from '../../src/quiz/figura.js';
import { fill, drawQuestion } from '../../src/quiz/modelli.js';
import { newTerminal } from '../../src/quiz/terminale/registro.js';
import { execute } from '../../src/quiz/terminale.js';
import { contenuto } from '../../src/quiz/referto/contenuto.js';
import { impagina } from '../../src/quiz/referto/blocchi.js';
import { misura } from '../../src/quiz/referto/misure.js';
import { flusso } from '../../src/quiz/referto/pdf.js';
const json = f => JSON.parse(readFileSync(new URL('../../' + f, import.meta.url), 'utf8'));
const banche = json('content/quiz-modelli/index.json').banche.map(b => json(b.path));
const conFigura = banche.flatMap(b => b.templates.filter(t => t.figura));

test('figure: i parametri entrano nei numeri, nei testi e nelle curve', () => {
    const f = risolvi(
        {
            w: 100,
            h: 80,
            alt: 'Una curva con il valore {{a}} segnato.',
            items: [
                { t: 'text', p: ['=a*2', 10], s: '{{a}} m' },
                { t: 'curva', o: [0, 80], sx: 1, sy: 1, f: 'a*u', da: 0, a: 10, max: 15, n: 10 }
            ]
        },
        { a: 3 },
        fill
    );
    assert.deepEqual(f.items[0].p, [6, 10]);
    assert.equal(f.items[0].s, '3 m');
    assert.match(f.alt, /valore 3/);
    assert.ok(f.items[1].pts.every(([u, y]) => y === 3 * u && y <= 15));
    assert.throws(
        () => risolvi({ w: 1, h: 1, alt: 'x', items: [{ t: 'text', p: ['=1/0', 1], s: 'a' }] }, {}, fill),
        /finito/
    );
    assert.throws(() => controlla({ w: 100, h: 100, items: [{}], alt: 'corta' }), /descrizione/);
});
test('figure: ogni figura delle banche si disegna in più estrazioni e resta nel suo riquadro', () => {
    assert.ok(conFigura.length >= 50, String(conFigura.length));
    for (const t of conFigura)
        for (let s = 1; s <= 25; s++) {
            const f = drawQuestion(t, s).figura;
            for (const o of tratti(f))
                for (const [x, y] of o.pts || [[o.x, o.y]])
                    assert.ok(x > -12 && y > -12 && x < f.w + 12 && y < f.h + 12, `${t.id} seme ${s}: ${x},${y}`);
            assert.match(svg(f), /^<svg[^>]+role="img" aria-label="[^"]{20,}"/);
        }
});
test('figure: il tratteggio conserva gli estremi e lascia dei vuoti', () => {
    const p = trattini([
        [0, 0],
        [30, 0]
    ]);
    assert.deepEqual(p[0], [
        [0, 0],
        [6, 0]
    ]);
    assert.ok(p.length === 3);
});
test('figure: la console ne scrive la descrizione e il risultato in PDF la disegna', () => {
    const b = banche.find(x => x.unit === 'physics-04'),
        solo = { ...b, templates: b.templates.filter(t => t.figura) },
        t = newTerminal();
    execute(t, 'SEED 2 physics-04 1', { banks: [solo], now: 1e6 });
    assert.ok(t.lines.some(l => l.text.startsWith('[figura] Grafico')));
    execute(t, 'CONSEGNA', { banks: [solo], now: 2e6 });
    const pagine = impagina(contenuto(t), misura);
    assert.ok(pagine.flatMap(p => p.ops).filter(o => o.t === 'via').length > 6);
    assert.match(flusso(pagine[0]), / l .*S/);
});
test('figure: la fisica chiede anche concetti', () => {
    const f = banche.filter(b => b.discipline === 'Fisica').flatMap(b => b.templates);
    assert.ok(f.filter(t => t.choices).length >= 150);
});
