/** La prova: si apre, si percorre, si consegna, si valuta e si corregge; si salva e si riprende. */
import { avviso, parola } from '../../lingua.js';
import { nomeConcetto } from '../padronanza.js';
import { compose, mistakes, scopeLabel, score, SCORING } from '../simulazione.js';
import { plain } from '../testo.js';
import { clock, current, num, say, trascorso } from './registro.js';

export function showQuestion(t) {
    const q = current(t);
    if (!q) return;
    const n = t.run.index + 1,
        tot = t.run.questions.length;
    // 2.5.0: il punto più avanzato raggiunto distingue nella mappa i quesiti saltati da quelli ancora da vedere.
    t.run.massimo = Math.max(t.run.massimo || 0, t.run.index);
    // 3.1.0: la scheda che la pagina compone con le formule; ogni altro comando la toglie e torna il registro.
    t.scheda = { tipo: 'quesito', id: q.id };
    say(t, '');
    say(t, `[${n}/${tot}] ${q.unita} · ${q.topic} · ${parola(q.difficulty)}`, 'note', { question: q.id, head: true });
    say(t, plain(q.prompt), 'ask', { question: q.id });
    // 2.7.0: la figura sta accanto al registro; qui la sua descrizione, per chi la ascolta.
    if (q.figura) say(t, `[figura] ${plain(q.figura.alt)}`, 'note', { question: q.id, figura: true });
    // Each alternative carries its letter and its question, so the page can turn the line into a button (2.1.0).
    for (const o of q.options) say(t, `${plain(o.text)}`, 'opt', { answer: o.id, question: q.id });
    const given = t.run.answers[q.id];
    if (given)
        say(t, `Risposta registrata: ${given}. Scrivi un’altra lettera per cambiarla.`, 'note', { question: q.id });
}

/** The report of a finished run: the grade, where it stands and what went wrong. */
export function showReport(t) {
    const r = t.report;
    if (!r) return;
    say(t, '');
    say(t, 'ESITO DELLA SIMULAZIONE', 'title', { esito: true });
    say(t, `Ambito: ${scopeLabel(r.scope)} · ${r.total} quesiti · seme ${r.seed}`, 'out', { esito: true });
    say(t, `Corrette ${r.correct} · errate ${r.wrong} · omesse ${r.unanswered}`, 'out', { esito: true });
    say(
        t,
        `Punteggio grezzo ${num(r.raw)} su ${r.total} (${num(SCORING.corretta)} / ${num(SCORING.omessa)} / ${num(SCORING.errata)})`,
        r.centesimi >= 60 ? 'good' : 'bad',
        { esito: true }
    );
    say(
        t,
        `Valutazione ${num(r.centesimi)} su 100 · tempo impiegato ${clock(r.impiegato)}`,
        r.centesimi >= 60 ? 'good' : 'bad',
        { esito: true }
    );
    if (r.difficolta.length)
        say(t, 'Per difficoltà: ' + r.difficolta.map(d => `${parola(d.livello)} ${d.correct}/${d.total}`).join(' · '));
    const deboli = r.concetti.filter(c => c.correct < c.total).slice(0, 6);
    if (deboli.length) {
        say(t, 'Concetti da riprendere:');
        const elenco = (t.daStudiare = deboli.map(c => ({ unita: c.unita, concetto: c.concetto })));
        deboli.forEach((c, i) =>
            say(t, `  ${i + 1}. ${nomeConcetto(c.concetto)} · ${c.correct}/${c.total}`, 'bad', {
                studia: i + 1,
                elenco
            })
        );
        say(t, 'STUDIA <n> apre il modulo che spiega il concetto n; un tocco sulla riga fa lo stesso.', 'note');
    } else {
        t.daStudiare = [];
        say(t, 'Nessun concetto lasciato indietro.', 'good');
    }
    say(
        t,
        r.sbagliati
            ? `RIPASSA ripercorre ${r.sbagliati === 1 ? 'il quesito sbagliato' : `i ${r.sbagliati} quesiti sbagliati`}; SEED ${r.seed} ripete la stessa prova.`
            : `SEED ${r.seed} ripete la stessa prova.`,
        'note'
    );
    // 2.5.0: la correzione completa e il referto stampabile.
    say(
        t,
        'CORREZIONE riporta ogni quesito con la soluzione; PDF scarica il risultato con risposte e correzioni.',
        'note'
    );
}

/** Lo stato di un quesito a prova chiusa: esatta, errata oppure omessa. */
export function esito(q, answers) {
    const data = answers[q.id] || null;
    return !data ? 'omessa' : data === q.correctOptionId ? 'esatta' : 'errata';
}

const ESITO = { esatta: 'ESATTA', errata: 'ERRATA', omessa: 'OMESSA' };

/**
 * La correzione di un quesito nel registro (2.5.0): il testo, la risposta data con il motivo dell'errore, quella
 * esatta e la spiegazione. Serve alla correzione completa e a quella del singolo quesito scelto nella mappa.
 */
function correzione(t, q, n) {
    const run = t.run,
        data = run.answers[q.id] || null,
        stato = esito(q, run.answers),
        tot = run.questions.length;
    const esatta = q.options.find(o => o.id === q.correctOptionId);
    say(t, '');
    say(
        t,
        `[${n}/${tot}] ${q.unita} · ${q.topic} · ${parola(q.difficulty)} · ${ESITO[stato]}`,
        stato === 'esatta' ? 'good' : stato === 'errata' ? 'bad' : 'note',
        { question: q.id, head: true, correzione: true }
    );
    say(t, plain(q.prompt), 'ask', { question: q.id, correzione: true });
    if (stato === 'errata') {
        const scelta = q.options.find(o => o.id === data);
        say(t, `Hai risposto ${data}) ${plain(scelta?.text || '')}`, 'bad', { question: q.id, correzione: true });
        say(t, `Perché è sbagliata: ${plain(q.distractors[data] || 'risposta errata.')}`, 'bad', {
            question: q.id,
            correzione: true
        });
    } else if (stato === 'omessa') say(t, 'Nessuna risposta data.', 'note', { question: q.id, correzione: true });
    say(
        t,
        `${stato === 'esatta' ? 'Hai risposto bene: ' : 'Esatta '}${q.correctOptionId}) ${plain(esatta.text)}`,
        'good',
        { question: q.id, correzione: true }
    );
    say(t, plain(q.explanation), 'out', { question: q.id, correzione: true });
}

/** La correzione di tutta la prova, oppure del solo quesito `n`, contato da uno. */
export function correggi(t, n = null) {
    const run = t.run;
    if (run && !run.ended) {
        say(t, 'C’è una prova in corso: la correzione arriva dopo CONSEGNA.', 'note');
        return t;
    }
    if (!run || !t.report) {
        say(t, 'Nessuna prova consegnata: la correzione arriva con CONSEGNA.', 'note');
        return t;
    }
    const tot = run.questions.length;
    if (n !== null) {
        if (!(n >= 1 && n <= tot)) {
            say(t, `I quesiti vanno da 1 a ${tot}.`, 'bad');
            return t;
        }
        correzione(t, run.questions[n - 1], n);
        t.scheda = { tipo: 'correzione', id: run.questions[n - 1].id };
        return t;
    }
    say(t, '');
    say(t, `CORREZIONE DELLA PROVA · ${scopeLabel(t.report.scope)} · seme ${t.report.seed}`, 'title');
    say(
        t,
        `Corrette ${t.report.correct} · errate ${t.report.wrong} · omesse ${t.report.unanswered}; scorri all’indietro per rileggere tutto.`,
        'note'
    );
    run.questions.forEach((q, i) => correzione(t, q, i + 1));
    say(t, '');
    t.scheda = { tipo: 'correzioni' };
    say(t, 'Fine della correzione; PDF scarica lo stesso contenuto in un risultato stampabile.', 'note');
    return t;
}

export function finish(t, now) {
    const run = t.run;
    run.ended = true;
    const g = score(run.questions, run.answers);
    const wrong = mistakes(run.questions, run.answers);
    t.report = {
        ...g,
        scope: run.scope,
        seed: run.seed,
        avanzati: !!run.avanzati,
        impiegato: Math.max(0, Math.round((now - run.startedAt) / 1000)),
        sbagliati: wrong.length,
        elenco: wrong.map(q => q.id)
    };
    t.review = null;
    t.saved = null;
    say(t, '');
    say(t, 'Prova consegnata.', 'note');
    showReport(t);
}

/** The run in progress, in the few fields that rebuild it from the seed. */
export function snapshot(t) {
    if (!t.run || t.run.ended) return null;
    const r = t.run;
    return {
        scope: r.scope,
        seed: r.seed,
        avanzati: !!r.avanzati,
        ...(r.modelli ? { modelli: r.modelli, unita: [...new Set(r.questions.map(q => q.unita))] } : {}),
        length: r.questions.length,
        index: r.index,
        massimo: r.massimo || r.index,
        answers: r.answers,
        startedAt: r.startedAt,
        indicativo: r.indicativo
    };
}

/** A run rebuilt from a snapshot: the seed gives back the same questions. */
export function resume(t, saved, banks, now) {
    if (!saved || !banks?.length) return false;
    try {
        const avanzati = !!saved.avanzati;
        const sim = compose(banks, {
            scope: saved.scope,
            length: saved.length,
            seed: saved.seed,
            avanzati,
            modelli: saved.modelli || null
        });
        // Una banca arrivata a metà cambierebbe i quesiti sotto le risposte già date: meglio lasciar chiusa la prova.
        if (saved.modelli && sim.questions.length !== saved.modelli.length) return false;
        t.avanzati = avanzati || t.avanzati;
        t.run = {
            scope: saved.scope,
            seed: saved.seed,
            avanzati,
            modelli: saved.modelli || null,
            questions: sim.questions,
            index: Math.min(saved.index || 0, sim.questions.length - 1),
            massimo: Math.min(Math.max(saved.massimo || 0, saved.index || 0), sim.questions.length - 1),
            answers: { ...(saved.answers || {}) },
            startedAt: saved.startedAt,
            indicativo: saved.indicativo || sim.secondi,
            ended: false
        };
        say(
            t,
            `Ripresa della prova su ${scopeLabel(saved.scope)}, seme ${saved.seed}: ne hai già fatti ${clock(trascorso(t, now))}.`,
            'note'
        );
        showQuestion(t);
        return true;
    } catch {
        return false;
    }
}

export function start(t, banks, scope, length, seed, now, avanzati = false, modelli = null) {
    const sim = compose(banks, { scope, length, seed, avanzati, modelli });
    t.run = {
        scope,
        seed,
        avanzati,
        modelli,
        questions: sim.questions,
        index: 0,
        massimo: 0,
        answers: {},
        startedAt: now,
        indicativo: sim.secondi,
        ended: false
    };
    t.report = null;
    t.review = null;
    say(
        t,
        `Simulazione su ${scopeLabel(scope)}: ${sim.questions.length} quesiti da ${sim.unita.length} unità, seme ${seed}.`,
        'title'
    );
    say(
        t,
        `Nessun limite di tempo; a un test di ammissione serviresti ${clock(sim.secondi)}, e il cronometro conta quanto ne impieghi.`,
        'note'
    );
    if (banks.some(b => avviso(b) && sim.unita.includes(b.unit)))
        say(t, 'I quesiti di questa prova per ora esistono soltanto in italiano.', 'note');
    if (modelli) say(t, 'Sono i quesiti che hai sbagliato e i concetti deboli, con numeri nuovi.', 'note');
    else
        say(
            t,
            avanzati
                ? 'Argomenti avanzati inclusi.'
                : 'Soltanto gli argomenti di base; AVANZATI include anche gli altri.',
            'note'
        );
    say(
        t,
        'Rispondi con una lettera. SALTA passa oltre, INDIETRO torna al quesito prima, VAI <n> salta al quesito n, CONSEGNA chiude la prova.',
        'note'
    );
    showQuestion(t);
}
