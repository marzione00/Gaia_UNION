import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { FORMULE, formulaTeX } from '../../src/models/formule.js';
import { descriptor } from '../../src/models/curriculum.js';
import { newTerminal } from '../../src/quiz/terminale/registro.js';
import { execute } from '../../src/quiz/terminale.js';
import { scheda, contenuto, chiave, premessa } from '../../src/quiz/scheda.js';
import { sezioni, elenco, quota, fatto } from '../../src/navigation/argomenti.js';
import { conti, quadro } from '../../src/navigation/studio.js';
import { AREAS } from '../../src/scene/layout.js';
import { sorgente } from '../aiuti/sorgenti.mjs';
const json = f => JSON.parse(fs.readFileSync(new URL('../../' + f, import.meta.url), 'utf8'));
const modules = json('content/catalogue.json').modules,
    app = sorgente('src/app');

test('ogni unità ha la sua relazione composta, con gli stessi numeri e le stesse lettere greche del modello', () => {
    const cifre = '⁰¹²³⁴⁵⁶⁷⁸⁹',
        sotto = '₀₁₂₃₄₅₆₇₈₉';
    const greche = {
        α: 'alpha',
        β: 'beta',
        γ: 'gamma',
        δ: 'delta',
        ε: 'varepsilon',
        η: 'eta',
        θ: 'theta',
        λ: 'lambda',
        μ: 'mu',
        ρ: 'rho',
        σ: 'sigma',
        τ: 'tau',
        ω: 'omega',
        Φ: 'Phi',
        Δ: 'Delta',
        π: 'pi'
    };
    assert.equal(Object.keys(FORMULE).length, modules.length);
    for (const m of modules) {
        const tex = FORMULE[m.id];
        assert.ok(tex, m.id);
        const piano = descriptor(m.id)
            .formula.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, c => ' ' + cifre.indexOf(c))
            .replace(/[₀-₉]/g, c => ' ' + sotto.indexOf(c));
        for (const n of piano.match(/\d+,\d+/g) || [])
            assert.ok(tex.includes(n.replace(',', '{,}')), `${m.id}: manca ${n}`);
        for (const [g, nome] of Object.entries(greche))
            if (piano.includes(g)) assert.ok(tex.includes('\\' + nome), `${m.id}: manca ${g}`);
        // Le graffe si chiudono e left e right vanno a coppie.
        let k = 0;
        for (const c of tex) {
            if (c === '{') k++;
            if (c === '}') k--;
            assert.ok(k >= 0, m.id);
        }
        assert.equal(k, 0, m.id);
        assert.equal((tex.match(/\\left/g) || []).length, (tex.match(/\\right(?!arrow)/g) || []).length, m.id);
        const en = formulaTeX(m.id, true);
        assert.ok(!/\{,\}/.test(en), m.id);
        assert.ok(
            !/flusso|tempo|resa|altezza|errore|giorni|occhio|teorica|catena|richiesto|fattore|Ampiezza|Assimilazione|attese|acqua|reazione|ammissibile|unità/.test(
                en
            ),
            `${m.id}: ${en}`
        );
    }
});

const banca = { ...json('content/quiz-modelli/math-c04.json') };
test('la scheda del quesito porta la consegna, cinque alternative e, a prova chiusa, la correzione', () => {
    const t = newTerminal(),
        ctx = { banks: [banca], now: 1e12 };
    assert.equal(scheda(t), '');
    execute(t, 'SIM math-c04 3', ctx);
    assert.equal(t.scheda.tipo, 'quesito');
    assert.equal(contenuto(t).quesiti[0].n, 1);
    const h = scheda(t);
    assert.equal((h.match(/data-azione="scelta"/g) || []).length, 5);
    assert.ok(h.includes('<span class="f">$'));
    assert.ok(!h.includes('\\('));
    assert.ok(premessa(t).length >= 3 && h.includes('class="premessa"'));
    assert.ok(!scheda(t, { formuleComposte: false }).includes('$'));
    const k = chiave(t);
    execute(t, 'A', ctx);
    assert.notEqual(chiave(t), k);
    assert.equal(contenuto(t).quesiti[0].n, 2);
    // Un comando che parla nel registro toglie la scheda; il quesito la riporta.
    execute(t, 'AIUTO', ctx);
    assert.equal(t.scheda, null);
    execute(t, 'VAI 1', ctx);
    assert.equal(t.scheda.tipo, 'quesito');
    assert.ok(scheda(t).includes('aria-pressed="true"'));
    execute(t, 'VAI 3', ctx);
    execute(t, 'B', ctx);
    assert.equal(contenuto(t).quesiti[0].n, 3);
    execute(t, 'CONSEGNA', ctx);
    assert.equal(t.scheda, null);
    execute(t, 'CORREZIONE 1', ctx);
    const c = scheda(t, { studia: () => ({ key: 'math-c04/m02', titolo: 'Prova' }) });
    assert.equal(t.scheda.tipo, 'correzione');
    assert.ok(c.includes('giusta') && !c.includes('data-azione="scelta"') && c.includes('Soluzione'));
    execute(t, 'CORREZIONE', ctx);
    assert.equal(contenuto(t).quesiti.length, 3);
});

test('l’elenco degli argomenti raccoglie tutte le unità per area e dice quanto è fatto', () => {
    const per = new Map(modules.map(m => [m.planetIndex, m])),
        voce = m => ({
            id: m.id,
            codice: m.code,
            titolo: m.title,
            stato: 'new',
            quota: 0.5,
            fatto: 'x',
            capitolo: true
        });
    const s = sezioni(AREAS, i => voce(per.get(i)));
    assert.equal(s.length, AREAS.length);
    assert.equal(
        s.reduce((a, x) => a + x.unita.length, 0),
        modules.length
    );
    assert.ok(s.every((x, i) => !i || x.settore >= s[i - 1].settore));
    const h = elenco(s, { discipline: ['Matematica', 'Fisica', 'Chimica', 'Biologia'], scelta: 'physics-05' });
    assert.equal((h.match(/data-azione="unita"/g) || []).length, modules.length);
    assert.equal((h.match(/class="scelta"/g) || []).length, 1);
    assert.equal(quota({ read: 9, total: 18 }, 'complete'), 0.75);
    assert.equal(quota(null, 'new'), 0);
    assert.match(fatto({ read: 2, total: 18 }, 'started'), /2 di 18 · percorso iniziato/);
    assert.match(elenco([], { discipline: [], vuoto: 'niente' }), /niente/);
});

test('il quadro dello studio conta unità, moduli e concetti di ogni disciplina', () => {
    const unita = [
        { id: 'a', planetIndex: 0 },
        { id: 'b', planetIndex: 1 }
    ];
    const c = conti(unita, {
        pianeti: [
            { read: 3, total: 18 },
            { read: 0, total: 18 }
        ],
        stato: u => (u.id === 'a' ? 'complete' : 'started'),
        sezioniLette: () => 1,
        sezioniTotali: () => 10,
        padronanza: [
            { unita: 'a', stato: 'debole' },
            { unita: 'z', stato: 'saldo' }
        ]
    });
    assert.deepEqual(c, {
        unita: 2,
        iniziate: 1,
        completate: 1,
        moduli: 3,
        moduliTotali: 36,
        sezioni: 2,
        sezioniTotali: 20,
        debole: 1,
        avviato: 0,
        saldo: 0
    });
    const h = quadro({
        riprendi: 'l’unità «X»',
        materie: [{ nome: 'Fisica', d: 1, c }],
        deboli: [{ nome: 'attrito', unita: 'X', esatti: 1, esiti: 3, modulo: 'physics-07/m02' }],
        prove: [{ scope: 'fisica', centesimi: 62.5, correct: 6, wrong: 2, unanswered: 2 }],
        nomeProva: s => s
    });
    for (const x of ['data-azione="riprendi"', '1 di 2', '3 di 36', 'physics-07/m02', '62,5'])
        assert.ok(h.includes(x), x);
});

test('i messaggi hanno la loro fascia, lontano da testi e pulsanti', () => {
    const f = app.slice(app.indexOf('function messageBand()'), app.indexOf('function messagePieces('));
    assert.ok(f.includes('mobile ? { x: 14, y: 55, w: w - 28, h: 41 } : { x: 14, y: h - 34, w: stop - 14, h: 32 }'));
    assert.ok(!app.includes('const ph = 62 + up'));
});
