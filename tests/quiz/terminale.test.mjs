import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { newTerminal, current, trascorso, PROMPT, BUFFER } from '../../src/quiz/terminale/registro.js';
import { execute, tick } from '../../src/quiz/terminale.js';
import { snapshot, resume } from '../../src/quiz/terminale/prova.js';

const banks = fs
    .readdirSync('content/quiz-modelli')
    .filter(f => f.endsWith('.json') && f !== 'index.json')
    .map(f => JSON.parse(fs.readFileSync('content/quiz-modelli/' + f, 'utf8')));
const T0 = 1_700_000_000_000;
const text = t => t.lines.map(l => l.text).join('\n');
const tones = (t, tone) => t.lines.filter(l => l.tone === tone).map(l => l.text);

test('terminale: apre con le istruzioni e risponde a HELP e SCOPES', () => {
    const t = newTerminal();
    assert.match(text(t), /TERMINALE DELLE SIMULAZIONI/);
    execute(t, 'HELP', { banks, now: T0 });
    assert.match(text(t), /SIM <ambito>/);
    assert.match(text(t), /SEED <n>/);
    execute(t, 'SCOPES', { banks, now: T0 });
    assert.match(text(t), /matematica · \d+ unità/);
    assert.match(text(t), /math-c04/);
    // 2.2.0: le due strade della prova, una unità oppure una disciplina intera.
    execute(t, 'UNITA', { banks, now: T0 });
    assert.match(text(t), /PROVA DI UNA SOLA UNITÀ/);
    assert.match(text(t), /SIM <codice unità>/);
    execute(t, 'DISCIPLINE', { banks, now: T0 });
    assert.match(text(t), /PROVA COMPLESSIVA DI UNA DISCIPLINA/);
    assert.match(text(t), /SIM matematica/);
    // 2.3.0: SCEGLI segna la richiesta, che la pagina trasforma nella scelta; durante una prova la rifiuta.
    execute(t, 'SCEGLI', { banks, now: T0 });
    assert.equal(t.scegli, true);
    t.scegli = false;
    execute(t, 'SIM math-c04 3', { banks, now: T0 });
    execute(t, 'SCEGLI', { banks, now: T0 });
    assert.ok(!t.scegli, 'la scelta non si apre sopra una prova in corso');
    assert.match(text(t), /prova in corso/);
});

test('terminale: ogni comando viene riscritto dopo il prompt', () => {
    const t = newTerminal();
    execute(t, 'HELP', { banks, now: T0 });
    assert.ok(tones(t, 'cmd').includes(`${PROMPT} HELP`));
});

test('terminale: SIM avvia la prova, stampa il quesito e le cinque alternative', () => {
    const t = newTerminal();
    execute(t, 'SIM math-c04 5', { banks, now: T0 });
    const q = current(t);
    assert.ok(q);
    assert.equal(t.run.questions.length, 5);
    assert.equal(t.run.scope, 'math-c04');
    assert.equal(trascorso(t, T0), 0);
    const opts = tones(t, 'opt');
    assert.equal(opts.length, 5);
    // La lettera sta nel marcatore della riga, non nel testo: la console la disegna come pastiglia.
    const lettere = t.lines.filter(l => l.tone === 'opt').map(l => l.answer);
    assert.deepEqual(lettere, ['A', 'B', 'C', 'D', 'E']);
    for (const o of opts) assert.ok(o.trim().length > 0, 'un’alternativa vuota');
});

test('terminale: una lettera registra la risposta e passa al quesito successivo', () => {
    const t = newTerminal();
    execute(t, 'SIM math-c04 4', { banks, now: T0 });
    const primo = current(t);
    execute(t, 'B', { banks, now: T0 + 1000 });
    assert.equal(t.run.answers[primo.id], 'B');
    assert.equal(t.run.index, 1);
    const secondo = current(t);
    assert.notEqual(secondo.id, primo.id);
    // La risposta si può cambiare tornando indietro.
    execute(t, 'BACK', { banks, now: T0 + 2000 });
    execute(t, 'C', { banks, now: T0 + 3000 });
    assert.equal(t.run.answers[primo.id], 'C');
});

test('terminale: SKIP e BACK scorrono la prova senza uscire dai margini', () => {
    const t = newTerminal();
    execute(t, 'SIM math-c04 3', { banks, now: T0 });
    execute(t, 'BACK', { banks, now: T0 });
    assert.equal(t.run.index, 0);
    assert.match(text(t), /primo quesito/);
    execute(t, 'SKIP', { banks, now: T0 });
    execute(t, 'SKIP', { banks, now: T0 });
    assert.equal(t.run.index, 2);
    execute(t, 'SKIP', { banks, now: T0 });
    assert.equal(t.run.index, 2);
    assert.match(text(t), /CONSEGNA chiude la prova/);
});

test('terminale: STOP consegna, calcola la valutazione e indica i concetti deboli', () => {
    const t = newTerminal();
    execute(t, 'SIM math-c04 6', { banks, now: T0 });
    for (let i = 0; i < 6; i++) {
        const q = current(t);
        execute(t, i < 4 ? q.correctOptionId : q.options.find(o => o.id !== q.correctOptionId).id, {
            banks,
            now: T0 + i * 1000
        });
    }
    execute(t, 'STOP', { banks, now: T0 + 60_000 });
    assert.ok(t.run.ended);
    assert.equal(t.report.correct, 4);
    assert.equal(t.report.wrong, 2);
    assert.equal(t.report.raw, 4 - 0.5);
    assert.equal(t.report.impiegato, 60);
    assert.match(text(t), /ESITO DELLA SIMULAZIONE/);
    assert.match(text(t), /Valutazione/);
    assert.match(text(t), /Concetti da riprendere/);
});

test('terminale: REVIEW ripercorre un errore per volta con la spiegazione', () => {
    const t = newTerminal();
    execute(t, 'SIM math-c04 4', { banks, now: T0 });
    for (let i = 0; i < 4; i++) {
        const q = current(t);
        execute(t, q.options.find(o => o.id !== q.correctOptionId).id, { banks, now: T0 + i * 1000 });
    }
    execute(t, 'STOP', { banks, now: T0 + 5000 });
    assert.equal(t.report.sbagliati, 4);
    execute(t, 'REVIEW', { banks, now: T0 + 6000 });
    assert.equal(t.review.queue.length, 3);
    assert.ok(tones(t, 'good').some(l => /^Esatta [A-E]\)/.test(l)));
    execute(t, 'REVIEW', { banks, now: T0 + 7000 });
    execute(t, 'REVIEW', { banks, now: T0 + 8000 });
    execute(t, 'REVIEW', { banks, now: T0 + 9000 });
    execute(t, 'REVIEW', { banks, now: T0 + 10_000 });
    assert.match(text(t), /Ripasso concluso/);
});

test('terminale: SEED ripete la stessa prova e LAST ristampa l’esito', () => {
    const t = newTerminal();
    execute(t, 'SIM math-c03 5', { banks, now: T0 });
    const seme = t.run.seed,
        consegne = t.run.questions.map(q => q.id);
    execute(t, 'STOP', { banks, now: T0 + 1000 });
    execute(t, 'LAST', { banks, now: T0 + 2000 });
    assert.equal(text(t).match(/ESITO DELLA SIMULAZIONE/g).length, 2);
    execute(t, `SEED ${seme} math-c03`, { banks, now: T0 + 3000 });
    assert.equal(t.run.seed, seme);
    // Lo stesso seme ricostruisce la stessa successione: una prova più lunga ne è il prolungamento.
    assert.deepEqual(
        t.run.questions.slice(0, consegne.length).map(q => q.id),
        consegne
    );
});

test('terminale: la prova non scade e il cronometro sale', () => {
    const t = newTerminal();
    execute(t, 'SIM math-c04 5', { banks, now: T0 });
    assert.equal(trascorso(t, T0 + 3600000), 3600);
    // 2.2.0: nessuna scadenza, quindi dopo ore la prova è ancora aperta e accetta le risposte.
    assert.equal(tick(t, T0 + 36000000), false);
    assert.ok(!t.run.ended);
    execute(t, 'A', { banks, now: T0 + 36000000 });
    assert.ok(!t.run.ended, 'la risposta è stata accettata');
    assert.equal(Object.keys(t.run.answers).length, 1);
    execute(t, 'TEMPO', { banks, now: T0 + 36000000 });
    assert.match(text(t), /Sei alla prova da/);
    execute(t, 'STOP', { banks, now: T0 + 36000000 });
    assert.ok(t.run.ended);
    assert.match(text(t), /tempo impiegato 10:00:00|tempo impiegato 600:00/);
});

test('terminale: la prova in corso si riprende dal seme senza salvare i quesiti', () => {
    const t = newTerminal();
    execute(t, 'SIM math-c05 7', { banks, now: T0 });
    execute(t, current(t).correctOptionId, { banks, now: T0 + 1000 });
    const foto = snapshot(t);
    assert.equal(foto.length, 7);
    assert.ok(!JSON.stringify(foto).includes('prompt'), 'la fotografia non deve portarsi dietro i quesiti');
    const altro = newTerminal();
    assert.equal(resume(altro, foto, banks, T0 + 2000), true);
    assert.equal(altro.run.index, t.run.index);
    assert.deepEqual(
        altro.run.questions.map(q => q.id),
        t.run.questions.map(q => q.id)
    );
    assert.deepEqual(altro.run.answers, t.run.answers);
    assert.equal(resume(newTerminal(), { scope: 'astrologia', seed: 1, length: 3 }, banks, T0), false);
    assert.equal(snapshot(newTerminal()), null);
});

test('terminale: i comandi sconosciuti e gli ambiti inesistenti non interrompono la console', () => {
    const t = newTerminal();
    execute(t, 'VOLA', { banks, now: T0 });
    assert.match(text(t), /Comando sconosciuto/);
    execute(t, 'SIM astrologia', { banks, now: T0 });
    assert.match(text(t), /Ambito sconosciuto/);
    execute(t, 'SEED', { banks, now: T0 });
    assert.match(text(t), /Indica il seme/);
    execute(t, 'A', { banks, now: T0 });
    assert.match(text(t), /Nessuna prova in corso/);
    execute(t, 'REVIEW', { banks, now: T0 });
    assert.match(text(t), /Nessun errore da ripassare/);
    execute(t, '', { banks, now: T0 });
    assert.equal(t.run, null);
});

test('terminale: CLEAR pulisce e il buffer resta limitato', () => {
    const t = newTerminal();
    // 2.5.0: il registro tiene una sessione intera, quindi il limite si raggiunge soltanto con migliaia di righe.
    for (let i = 0; i < BUFFER; i++) execute(t, 'VOLA', { banks, now: T0 });
    assert.ok(t.lines.length <= BUFFER);
    assert.ok(BUFFER >= 5000, 'una prova di sessanta quesiti con la sua correzione deve restare tutta nel registro');
    execute(t, 'CLEAR', { banks, now: T0 });
    assert.equal(t.lines.length, 0);
    assert.ok(t.history.length <= 50);
});

test('terminale: una prova di disciplina attraversa molte unità', () => {
    const t = newTerminal();
    execute(t, 'SIM Matematica', { banks, now: T0 });
    assert.ok(t.run.questions.length >= 30);
    assert.ok(new Set(t.run.questions.map(q => q.unita)).size >= 10);
});

test('terminale: VAI porta a un quesito qualunque e la mappa distingue i saltati', async () => {
    const { stati, conta } = await import('../../src/quiz/mappa.js');
    const t = newTerminal();
    assert.equal(stati(t), null, 'senza prova la mappa è vuota');
    execute(t, 'SIM math-c04 8', { banks, now: T0 });
    execute(t, 'A', { banks, now: T0 });
    execute(t, 'VAI 6', { banks, now: T0 });
    assert.equal(t.run.index, 5);
    let s = stati(t);
    assert.deepEqual(
        s.map(e => e.stato),
        ['data', 'saltata', 'saltata', 'saltata', 'saltata', 'corrente', 'nuova', 'nuova']
    );
    execute(t, 'VAI 2', { banks, now: T0 });
    s = stati(t);
    assert.equal(s[1].stato, 'corrente');
    assert.equal(s[5].stato, 'saltata', 'il punto più avanzato resta segnato');
    assert.equal(conta(s).risposte, 1);
    for (const sbagliato of ['VAI 0', 'VAI 9', 'VAI x']) {
        execute(t, sbagliato, { banks, now: T0 });
        assert.match(t.lines.at(-1).text, /da 1 a 8/);
    }
    assert.equal(t.run.index, 1);
    // Il punto raggiunto viaggia con la prova salvata.
    const { snapshot, resume } = await import('../../src/quiz/terminale/prova.js');
    const u = newTerminal();
    assert.ok(resume(u, snapshot(t), banks, T0));
    assert.equal(stati(u)[5].stato, 'saltata');
});

test('terminale: CORREZIONE riporta ogni quesito, PDF e MAPPA si chiedono alla pagina', () => {
    const t = newTerminal();
    execute(t, 'CORREZIONE', { banks, now: T0 });
    assert.match(t.lines.at(-1).text, /consegna/i);
    execute(t, 'PDF', { banks, now: T0 });
    assert.ok(!t.stampa, 'senza una prova consegnata non si stampa');
    execute(t, 'SIM math-c04 6', { banks, now: T0 });
    execute(t, 'CORREZIONE', { banks, now: T0 });
    assert.match(t.lines.at(-1).text, /dopo CONSEGNA/);
    execute(t, 'MAPPA', { banks, now: T0 });
    assert.equal(t.mappa, true);
    const q = t.run.questions;
    execute(t, q[0].correctOptionId, { banks, now: T0 });
    execute(t, q[1].correctOptionId === 'A' ? 'B' : 'A', { banks, now: T0 });
    execute(t, 'CONSEGNA', { banks, now: T0 + 5000 });
    assert.ok(t.lines.some(l => /CORREZIONE riporta ogni quesito/.test(l.text)));
    const prima = t.lines.length;
    execute(t, 'CORREZIONE', { banks, now: T0 });
    const nuove = t.lines.slice(prima);
    const teste = nuove.filter(l => l.head && l.correzione).map(l => l.text);
    assert.equal(teste.length, 6, 'un’intestazione per quesito');
    assert.match(teste[0], /^\[1\/6\].*ESATTA$/);
    assert.match(teste[1], /^\[2\/6\].*ERRATA$/);
    assert.ok(teste.slice(2).every(x => /OMESSA$/.test(x)));
    assert.ok(
        nuove.some(l => /^Perché è sbagliata: /.test(l.text)),
        'l’errore porta il suo motivo'
    );
    assert.ok(nuove.some(l => /^Hai risposto bene: /.test(l.text)));
    assert.equal(nuove.filter(l => /^Nessuna risposta data\.$/.test(l.text)).length, 4);
    // Il singolo quesito, anche dalla mappa con VAI a prova chiusa.
    const n0 = t.lines.length;
    execute(t, 'VAI 2', { banks, now: T0 });
    assert.ok(t.lines.slice(n0).some(l => /^\[2\/6\]/.test(l.text)));
    execute(t, 'CORREZIONE 9', { banks, now: T0 });
    assert.match(t.lines.at(-1).text, /da 1 a 6/);
    execute(t, 'STAMPA', { banks, now: T0 });
    assert.equal(t.stampa, true);
    for (const l of t.lines.filter(l => l.tone !== 'cmd'))
        assert.ok(!/\\[a-z]|\$/.test(l.text), 'la correzione resta senza comandi TeX: ' + l.text.slice(0, 60));
});
