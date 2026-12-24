import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { store } from '../../src/quiz/banche.js';
import { compose } from '../../src/quiz/simulazione.js';
import { newTerminal } from '../../src/quiz/terminale/registro.js';
import { execute } from '../../src/quiz/terminale.js';
import { snapshot, resume } from '../../src/quiz/terminale/prova.js';
import { aggiorna, vuota } from '../../src/quiz/padronanza.js';
import { cleanRun, openStore, STORE_KEY } from '../../src/store.js';
import { ambitoBreve, impronta, indirizzo, leggi, matematica, quesito } from '../../src/leggera/prova.js';
import { semi, foglioTesto, foglioSoluzioni } from '../../src/leggera/docente.js';
import { matrice, qrSvg } from '../../src/leggera/qr.js';
import { resolveRoute } from '../../src/routing.js';

const registro = JSON.parse(fs.readFileSync('content/quiz-modelli/index.json', 'utf8'));
const read = async p => JSON.parse(fs.readFileSync(p, 'utf8'));
const testi = sim => sim.questions.map(q => q.id + q.prompt).join('|');

test('prova condivisa: lo stesso seme dà gli stessi quesiti qualunque sia l’ordine di arrivo delle banche', async () => {
    const a = store(read),
        b = store(read);
    const la = await a.need('fisica');
    await b.need('physics-23');
    await b.need('chemistry-04');
    await b.need('physics-05');
    const lb = await b.need('fisica');
    for (const seed of [1, 77, 999999])
        assert.equal(testi(compose(la, { scope: 'fisica', seed })), testi(compose(lb, { scope: 'fisica', seed })));
});
test('prova condivisa: una banca che manca viene nominata', async () => {
    const s = store(async p => {
        if (p.includes('physics-07')) throw Error('rete');
        return read(p);
    });
    await s.need('fisica');
    assert.deepEqual(s.manca('fisica'), ['physics-07']);
    assert.deepEqual(s.manca('physics-05'), []);
});
test('indirizzo: andata e ritorno, nella pagina leggera e nella console', () => {
    const p = { ambito: 'physics-05,math-c04', seme: 4321, quesiti: 12, avanzati: true, impronta: 'ab12' };
    const l = indirizzo('https://esempio.it/G/', p);
    assert.ok(l.startsWith('https://esempio.it/G/leggera.html#/prova?ambito=physics-05,math-c04&'));
    assert.deepEqual(leggi(new URLSearchParams(l.split('?')[1])), p);
    const c = indirizzo('https://esempio.it/G/', p, 'console'),
        r = resolveRoute(c.slice(c.indexOf('#')), [{ id: 'math-c01', planetIndex: 0 }], []);
    assert.equal(r.scene, 'terminale');
    assert.equal(r.ambito, p.ambito);
    assert.equal(Number(r.seme), 4321);
    assert.equal(Number(r.quesiti), 12);
    assert.ok(r.avanzati);
    for (const q of [
        'ambito=',
        'ambito=<b>',
        'ambito=a b',
        'ambito=' + Array.from({ length: 61 }, (_, i) => 'unit-' + i).join(',')
    ])
        assert.equal(leggi(new URLSearchParams(q)), null);
    assert.equal(leggi(new URLSearchParams('ambito=fisica&seme=-3&quesiti=9999')).seme, null);
});
test('ambito breve: la disciplina intera ha il suo nome, e nessuna unità presa si perde', () => {
    const di = (d, av) =>
        registro.banche.filter(b => b.discipline === d && (av || b.livello !== 'avanzato')).map(b => b.unit);
    assert.equal(ambitoBreve(registro, []), null);
    assert.equal(ambitoBreve(registro, di('Matematica', false)), 'matematica');
    assert.equal(ambitoBreve(registro, di('Matematica', true), true), 'matematica');
    // Tutte le unità, avanzate comprese, ma senza includere gli avanzati: il nome solo ne perderebbe dodici.
    assert.equal(ambitoBreve(registro, di('Matematica', true), false).split(',').length, 25);
    assert.equal(ambitoBreve(registro, di('Matematica', false), true).split(',').length, 13);
    assert.equal(
        ambitoBreve(
            registro,
            registro.banche.filter(b => b.livello !== 'avanzato').map(b => b.unit)
        ),
        'tutto'
    );
    assert.equal(ambitoBreve(registro, ['physics-09', 'physics-02']), 'physics-02,physics-09');
});
test('impronta: segue i quesiti, uno per uno', async () => {
    const l = await store(read).need('physics-05'),
        sim = seed => compose(l, { scope: 'physics-05', seed, length: 8 });
    assert.equal(impronta(sim(3)), impronta(sim(3)));
    assert.notEqual(impronta(sim(3)), impronta(sim(4)));
    const altra = sim(3);
    altra.questions[5].options[2].text += ' ';
    assert.notEqual(impronta(altra), impronta(sim(3)));
    assert.match(impronta(sim(3)), /^[a-z0-9]{1,8}$/);
});
test('quesiti in HTML: testo protetto, virgole decimali, esito e modulo', async () => {
    assert.equal(matematica('a < b \\(12,5\\ \\mathrm{m}\\)'), 'a &lt; b $12{,}5\\ \\mathrm{m}$');
    assert.equal(
        matematica('Per \\(\\textit{E. coli}\\) valgono \\(3\\) e \\textit{in vitro}'),
        'Per <em>E. coli</em> valgono $3$ e <em>in vitro</em>'
    );
    const l = await store(read).need('tutto', true);
    for (const unit of ['math-c04', 'physics-08', 'chemistry-08', 'biology-12'])
        for (const q of compose(l, { scope: unit, seed: 9, length: 30, avanzati: true }).questions) {
            const h = quesito(q, 0),
                c = quesito(q, 0, {
                    data: q.options.find(o => o.id !== q.correctOptionId).id,
                    corretto: true,
                    studia: { href: '#/x', titolo: 'T' }
                });
            assert.equal(h.split('type="radio"').length, 6);
            assert.ok(!h.includes('(esatta)') && !h.includes('class="esito'));
            assert.ok(!/\\\(|undefined|NaN/.test(h + c), q.template);
            assert.ok(c.includes('Risposta errata') && c.includes('(esatta)') && c.includes('Studia: T'));
            assert.equal((h.match(/\$/g) || []).length % 2, 0, q.template);
        }
});
test('fogli: ogni versione porta i suoi quesiti, e soltanto le soluzioni li risolvono', async () => {
    const l = await store(read).need('physics-05'),
        v = semi(999999, 3).map(x => ({ ...x, prova: compose(l, { scope: 'physics-05', seed: x.seme, length: 6 }) }));
    assert.deepEqual(
        v.map(x => x.seme),
        [999999, 0, 1]
    );
    const t = foglioTesto({ titolo: 'A & B <i>', versione: v[0], sola: false, prova: v[0].prova, link: '' });
    assert.ok(
        t.includes('A &amp; B &lt;i&gt; · versione A') && !t.includes('<svg class="qr"') && !/esatta<|soluzion/.test(t)
    );
    const s = foglioSoluzioni({ titolo: 'V', versioni: v });
    v.forEach(x =>
        x.prova.questions.forEach(q =>
            assert.ok(
                s.includes(
                    `<b>${q.correctOptionId}.</b> ${matematica(q.options.find(o => o.id === q.correctOptionId).text)}`
                )
            )
        )
    );
});
test('QR: misura per ogni lunghezza, cercatori e margine', () => {
    for (const [n, lato] of [
        [1, 21],
        [14, 21],
        [15, 25],
        [106, 41],
        [213, 57],
        [2331, 177]
    ]) {
        const m = matrice('a'.repeat(n));
        assert.equal(m.length, lato, `${n} byte`);
        for (const [x, y] of [
            [0, 0],
            [lato - 7, 0],
            [0, lato - 7]
        ]) {
            assert.ok(m[y][x] && m[y + 6][x + 6] && m[y + 3][x + 3] && !m[y + 1][x + 1]);
        }
    }
    assert.throws(() => matrice('a'.repeat(2332)), /lungo/);
    assert.match(qrSvg('x'), /viewBox="0 0 29 29"/);
});
test('diario: la prova di recupero si riapre con le sue banche, e le risposte lunghe restano', async () => {
    const s = store(read),
        l = await s.need('physics-10'),
        p = vuota(),
        sim = compose(l, { scope: 'physics-10', seed: 3, length: 12 });
    aggiorna(p, sim.questions, {}, '2026-12-22');
    const t = newTerminal();
    execute(t, 'RECUPERO', { banks: l, padronanza: p, now: 5e9 });
    execute(t, 'A', { banks: l, now: 5e9 });
    const salvata = cleanRun(JSON.parse(JSON.stringify(snapshot(t))));
    assert.deepEqual(salvata.unita, ['physics-10']);
    assert.equal(Object.keys(salvata.answers).length, 1);
    const u = newTerminal();
    assert.ok(resume(u, salvata, l, 5e9));
    assert.deepEqual(
        u.run.questions.map(q => q.id),
        t.run.questions.map(q => q.id)
    );
    assert.equal(
        resume(newTerminal(), { ...salvata, modelli: [...salvata.modelli, 'modello-scomparso'] }, l, 0),
        false,
        'un modello scomparso lascia chiusa la prova'
    );
    const lungo = 'pf10-conservazione-momento-angolare-996999009';
    assert.deepEqual(cleanRun({ scope: 'fisica', seed: 1, length: 5, answers: { [lungo]: 'B' } }).answers, {
        [lungo]: 'B'
    });
});
test('diario: una scheda rilegge quello che l’altra ha salvato', () => {
    const memoria = new Map(),
        storage = { getItem: k => memoria.get(k) ?? null, setItem: (k, v) => memoria.set(k, v) },
        ascolti = {},
        prima = globalThis.addEventListener;
    globalThis.addEventListener = (n, f) => {
        ascolti[n] = f;
    };
    try {
        const a = openStore(storage),
            b = openStore(storage);
        b.data.read.push('libro:physics-01#s1');
        b.save();
        ascolti.storage({ key: STORE_KEY, newValue: memoria.get(STORE_KEY) });
        ascolti.pageshow({ persisted: true });
        const c = openStore(storage);
        c.data.read.push('libro:physics-01#s2');
        c.save();
        ascolti.pageshow({ persisted: true });
        assert.equal(c.data.read.length, 2);
        ascolti.storage({ key: STORE_KEY, newValue: '{rotto' });
        assert.equal(c.data.read.length, 2);
        assert.ok(a);
    } finally {
        if (prima) globalThis.addEventListener = prima;
        else delete globalThis.addEventListener;
    }
});
