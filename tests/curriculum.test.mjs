import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
    MODEL_IDS,
    MODELS,
    descriptor,
    defaults,
    parameters,
    value,
    samples,
    probePoints,
    trend,
    validParameters
} from '../src/models/curriculum.js';
import {
    freshCourse,
    cleanCourseRecords,
    validateBundle,
    changeCourseParameters,
    predictCourse,
    captureCourse,
    experimentResult,
    answerCourse,
    courseProgress,
    completeCourse
} from '../src/education/course-engine.js';
import { graphGeometry, schematicGeometry, SCHEMATIC_KINDS } from '../src/education/course-scene.js';
import { displayText } from '../src/education/course-ui.js';
import { fresh, cleanState, openStore } from '../src/store.js';
import { resolveRoute } from '../src/routing.js';
const root = new URL('../', import.meta.url),
    json = p => JSON.parse(fs.readFileSync(new URL(p, root), 'utf8')),
    bundle = json('content/curriculum/bundle.json'),
    catalog = json('content/catalogue.json'),
    authored = json('content/curriculum/authored.json');
const near = (a, b, tol = 1e-8) => assert.ok(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b)), `${a} != ${b}`);
for (const id of MODEL_IDS)
    test(id + ': fixture, domini, limiti dei parametri e geometria finita', () => {
        const m = descriptor(id),
            p = defaults(id);
        assert.ok(validParameters(id, p));
        near(value(id, m.fixture[0], p), m.fixture[1]);
        assert.equal(value(id, NaN, p), null);
        assert.equal(value(id, m.domain[1] + 1, p), null);
        if (m.discrete) assert.equal(value(id, m.domain[0] + 0.5, p), null);
        const variants = [
            p,
            ...m.controls.flatMap(c => [
                { ...p, [c.key]: c.min },
                { ...p, [c.key]: c.max }
            ])
        ];
        for (const v of variants) {
            const pts = samples(id, v);
            assert.ok(pts.length <= 122);
            assert.ok(pts.every(q => q.y === null || Number.isFinite(q.y)));
            assert.ok(['increases', 'decreases', 'constant', 'undefined'].includes(trend(id, v)));
        }
        const g = graphGeometry(id, p);
        for (const key of ['grid', 'axes', 'curve', 'comparison']) {
            assert.ok(g[key].v.every(Number.isFinite));
            assert.ok(g[key].i.every(i => i < g[key].v.length / 12));
        }
        if (SCHEMATIC_KINDS.has(m.kind)) {
            const s = schematicGeometry(id, p, m.fixture[0]);
            assert.ok(s.mesh.v.every(Number.isFinite));
            assert.ok(s.points.every(q => q.p.every(Number.isFinite) && q.r > 0));
        }
        for (const c of m.controls) {
            assert.throws(() => parameters(id, { ...p, [c.key]: NaN }));
            assert.throws(() => parameters(id, { ...p, [c.key]: c.max + 1 }));
        }
    });
test('125 unità uniche, 4 domande generate o 6 domande nelle unità scritte, con spiegazioni estese, fonti e rimandi esistenti', () => {
    validateBundle(bundle);
    assert.equal(bundle.courses.length, 125);
    assert.equal(MODEL_IDS.length, 125);
    assert.equal(new Set(bundle.courses.map(d => d.title)).size, 125);
    assert.equal(catalog.modules.filter(m => m.status === 'planned').length, 0);
    const seen = new Set();
    for (const d of bundle.courses) {
        assert.equal(json(`content/curriculum/${d.id}.json`).title, d.title);
        assert.equal(catalog.modules.find(m => m.id === d.id).curriculum.modelId, d.id);
        const written = d.editorialStatus === 'hand-written-draft',
            options = written ? 4 : 3;
        assert.equal(d.questions.length, written ? 6 : 4);
        for (const q of d.questions) {
            assert.ok(!seen.has(q.id));
            seen.add(q.id);
            assert.equal(new Set(q.options.map(o => o.text)).size, options, q.id);
            assert.ok(q.options.every(o => o.feedback.length > 30));
            if (q.numeric) near(value(d.id, q.numeric.x, q.numeric.parameters), q.numeric.expected, 1e-6);
        }
        assert.ok(d.sources.length);
        assert.ok(d.objectives.length >= 3);
    }
    assert.equal(
        seen.size,
        bundle.courses.reduce((n, d) => n + (d.editorialStatus === 'hand-written-draft' ? 6 : 4), 0)
    );
    assert.ok(
        bundle.courses
            .filter(d => d.activity)
            .every(d => d.editorialStatus === 'hand-written-draft' && d.coverage === 'guided-activity')
    );
    assert.ok(
        bundle.courses
            .filter(d => d.editorialStatus === 'hand-written-draft' && !d.activity)
            .every(d => d.coverage === 'guided-lab')
    );
    for (const d of bundle.courses.filter(d => d.editorialStatus === 'hand-written-draft'))
        for (const s of d.steps)
            for (const l of ['base', 'intermediate', 'advanced'])
                assert.ok(
                    s.text[l].join(' ').length >= (s.label === 'VERIFICA' ? 250 : 400),
                    d.id + ' ' + s.label + ' ' + l
                );
    [25, 40, 25, 35].forEach((n, s) => assert.equal(bundle.courses.filter(d => d.sector === s).length, n));
});
test('Testi sostanziali distinti: scenari, spiegazioni, derivazioni, esempi e limiti', () => {
    for (const key of ['story', 'concept', 'derivation', 'example', 'misconception', 'limit', 'extension']) {
        assert.equal(new Set(authored.courses.map(d => d[key])).size, 125, key);
        for (const d of authored.courses) assert.ok(d[key].length >= 70, d.unitId + ' ' + key);
    }
});
test('Nessuna immagine aggiunta nei contenuti; caratteri nuovi convertiti esplicitamente', () => {
    const s = JSON.stringify(bundle);
    assert.doesNotMatch(s, /<img|data:image|\.(?:png|webp|jpg)\b/i);
    const glyphs = json('assets/glyphs.json').styles.body.glyphs;
    const texts = bundle.courses.flatMap(d => [
        d.title,
        ...d.steps.flatMap(s => Object.values(s.text).flat()),
        ...d.questions.flatMap(q => [q.prompt, ...q.options.flatMap(o => [o.text, o.feedback])]),
        descriptor(d.id).formula
    ]);
    const missing = [...new Set([...displayText(texts.join(''))].filter(c => !Object.hasOwn(glyphs, c)))];
    assert.deepEqual(missing, []);
});
test('Binomiale: probabilità normalizzate anche agli estremi p=0 e p=1', () => {
    for (const p of [0, 0.2, 0.5, 1])
        near(
            Array.from({ length: 11 }, (_, x) => value('math-c10', x, { a: 10, b: p })).reduce((a, b) => a + b),
            1
        );
});
test('Dominio radicali, degenerazioni lineari e volumi di diluizione', () => {
    assert.equal(value('math-c03', 0, { a: 1 }), null);
    assert.equal(value('math-c03', 1, { a: 1 }), 0);
    near(value('math-c04', 3, { a: -1, b: 4 }), 0);
    assert.equal(value('chemistry-12', 0.1, { a: 1, b: 0.2 }), null);
});
test('Bisezione dimezza e Newton converge alla radice', () => {
    near(value('math-b', 4, { a: 2 }), 0.125);
    near(value('math-p05', 8, { a: 2, b: 1 }), Math.SQRT2);
});
test('Meccanica: energia, attrito limite, pressione e Archimede', () => {
    near(value('physics-08', 4, { a: 3 }), 24);
    near(value('physics-07', 20, { a: 0.4 }), 8);
    near(value('physics-14', 3, { a: 1000 }), 29430);
    near(value('physics-15', 0.002, { a: 1000 }), 19.62);
});
test('Solubilità: forma numericamente stabile con ione comune', () => {
    const s = value('chemistry-13', -12, { a: 0.01 });
    near(s * (s + 0.01), 1e-12, 1e-15);
    assert.ok(s > 0 && s < 1e-6);
});
test('Acido forte diluito: contributo dell’acqua e limite di neutralità', () => {
    const pH = value('chemistry-21', 9, { a: 14 });
    assert.ok(pH < 7 && pH > 6.99);
    near(value('chemistry-22', 1, { a: 4.8 }), 4.8);
});
test('Cinetica, equilibrio, genetica e decadimenti: invarianti', () => {
    near(value('chemistry-19', 1, { a: 2 }), 1);
    near(value('biology-08', 2, { a: 10, b: 2 }), 5);
    near(value('biology-13', 0.3, { a: 0 }), 0.3);
    assert.equal(value('biology-15', 0, { a: 100 }), 0);
    near(value('biology-21', 0, { a: 100, b: 0.3 }), 10);
    near(value('biology-27', 300, { a: 10, b: 300 }), 10 / Math.E);
    near(value('biology-16', 1, { a: 1.25 }), 1.25);
    near(value('biology-01', 101.325, { a: 40.7 }), 100);
});
test('Residui molto piccoli non vengono dichiarati costanti per soglia assoluta', () => {
    assert.equal(trend('chemistry-18', { a: 1e5, b: 80 }), 'increases');
    assert.equal(trend('biology-04', { a: 10 }), 'increases');
});
test('ID ereditati dal prototipo e parametri interi sono rifiutati', () => {
    assert.throws(() => descriptor('constructor'));
    assert.throws(() => descriptor('__proto__'));
    assert.throws(() => parameters('math-c10', { a: 4.1, b: 0.5 }));
    assert.throws(() => parameters('chemistry-04', { a: 1.3 }));
});
function evidence(id = 'physics-08') {
    const d = bundle.courses.find(x => x.id === id),
        r = freshCourse(id);
    predictCourse(id, r, trend(id, r.parameters));
    captureCourse(id, r, 'A');
    const c = descriptor(id).controls[0];
    changeCourseParameters(id, r, { [c.key]: c.min });
    predictCourse(id, r, trend(id, r.parameters));
    captureCourse(id, r, 'B');
    for (const q of d.questions) answerCourse(d, r, q.id, q.correct);
    r.acknowledgedLimits = true;
    const note =
        'Ho confrontato i due esperimenti e le unità. Il modello è ideale; i risultati non sono osservazioni del pianeta.';
    return { d, r, note };
}
test('Previsioni obbligatorie, snapshot indipendenti e risultati ricalcolati', () => {
    const r = freshCourse('physics-08');
    assert.throws(() => captureCourse('physics-08', r, 'A'));
    predictCourse('physics-08', r, 'increases');
    captureCourse('physics-08', r, 'A');
    changeCourseParameters('physics-08', r, { a: 5 });
    assert.equal(r.snapshots.A.parameters.a, 2);
    assert.throws(() => captureCourse('physics-08', r, 'B'));
    const e = experimentResult('physics-08', { ...r.snapshots.A, points: [{ y: 999 }] });
    assert.notEqual(e.points[0].y, 999);
});
test('Completamento richiede evidenze e non sopravvive a risposte o riflessioni modificate', () => {
    const { d, r, note } = evidence();
    assert.equal(courseProgress(d, r, '').eligible, false);
    completeCourse(d, r, note);
    assert.ok(courseProgress(d, r, note).completed);
    assert.equal(courseProgress(d, r, note + ' altro').completed, false);
    answerCourse(d, r, d.questions[0].id, 'ABC'.replace(d.questions[0].correct, '')[0]);
    assert.equal(r.completedAt, null);
});
test('Due salvataggi uguali non sono due esperimenti distinti', () => {
    const { d, r, note } = evidence();
    r.snapshots.B = structuredClone(r.snapshots.A);
    assert.equal(courseProgress(d, r, note).experiments, false);
    assert.throws(() => completeCourse(d, r, note));
});
test('125 archivi indipendenti, migrazione del diario e import/export', () => {
    const a = fresh();
    a.notes.general = 'Preservato';
    a.missions = {};
    for (const id of MODEL_IDS) a.courses[id] = freshCourse(id);
    a.courses['physics-01'].stage = 4;
    assert.equal(a.courses['physics-02'].stage, 0);
    const c = cleanState(JSON.parse(JSON.stringify(a)));
    assert.deepEqual(c.courses, a.courses);
    assert.equal(c.notes.general, 'Preservato');
    delete a.courses;
    assert.deepEqual(cleanState(a).courses, {});
});
test('Importazione non fidata: chiavi, numeri, risposte e falsi completamenti', () => {
    const records = JSON.parse(
        '{"__proto__":{"polluted":1},"constructor":{},"biology-01":{"parameters":{"a":-999},"answers":{"fake":"A"},"completedAt":"2026-11-15T12:00:00Z","completionSignature":"ffffffff"}}'
    );
    const cleaned = cleanCourseRecords(records);
    assert.deepEqual(Object.keys(cleaned), ['biology-01']);
    assert.equal(cleaned['biology-01'].parameters.a, 40.7);
    assert.deepEqual(cleaned['biology-01'].answers, {});
    assert.equal({}.polluted, undefined);
    assert.equal(
        courseProgress(
            bundle.courses.find(d => d.id === 'biology-01'),
            cleaned['biology-01'],
            'test'
        ).completed,
        false
    );
});
test('Storage negato mantiene il lavoro in sessione e permette esportazione', () => {
    const s = openStore({
        getItem() {
            throw Error('blocked');
        },
        setItem() {
            throw Error('blocked');
        }
    });
    s.data.courses['math-c01'] = freshCourse('math-c01');
    assert.equal(s.save(), false);
    assert.equal(s.persistent, false);
    assert.ok(JSON.parse(s.export()).courses['math-c01']);
});
test('Permalink di tutti i moduli e compatibilità con il pilota', () => {
    for (const m of catalog.modules) {
        const r = resolveRoute('#/mission?unit=' + m.id, catalog.modules, ['math-c08']);
        assert.equal(r.scene, 'mission');
        assert.equal(r.selected, m.planetIndex);
    }
    assert.equal(resolveRoute('#/pilot?unit=biology-01', catalog.modules, ['math-c08']).selected, 7);
    assert.equal(resolveRoute('#/theory?unit=physics-01', catalog.modules, ['math-c08']).scene, 'mission');
    assert.equal(resolveRoute('#/study/math-c02', catalog.modules, ['math-c08']).scene, 'pdf');
});

test('Deep link: verifica di ogni disciplina arriva alla propria autoverifica', () => {
    for (const m of catalog.modules.filter(m => m.id !== 'math-c08')) {
        const r = resolveRoute('#/quiz?unit=' + m.id, catalog.modules, ['math-c08']);
        assert.equal(r.scene, 'mission');
        assert.equal(r.selected, m.planetIndex);
        assert.equal(r.courseStage, 4);
    }
    const old = resolveRoute('#/quiz?unit=math-c08', catalog.modules, ['math-c08']);
    assert.equal(old.scene, 'quiz');
});
