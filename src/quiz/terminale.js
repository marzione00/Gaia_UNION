// The console of the simulations (2.1.0): a buffer of lines, a command line and the state of the run.
// No drawing and no DOM here, so the whole behaviour of the terminal can be exercised in the tests.
import {
    compose,
    score,
    mistakes,
    scopesOf,
    banksOf,
    defaultLength,
    scopeLabel,
    unitsOf,
    chiaveAmbito,
    SCORING,
    PER_UNIT,
    PER_DISCIPLINE
} from './simulazione.js';
import { plain } from './testo.js';
import { parola, avviso } from '../lingua.js';
import {
    AMBITO_RIPASSO,
    modelliDaRipassare,
    unitaDaRipassare,
    deboli as concettiDeboli,
    conta as contaPadronanza,
    moduloPer,
    nomeConcetto
} from './padronanza.js';

export const PROMPT = 'gaia:~$';
/**
 * The lines the buffer keeps: beyond this the oldest scroll away. 2.5.0: the register holds a whole session, a prova
 * of sixty questions with its full correction included, so the student can scroll back over everything done.
 */
export const BUFFER = 8000;
const LETTERS = ['A', 'B', 'C', 'D', 'E'];

/** A new console, with the opening lines. */
export function newTerminal() {
    const t = {
        lines: [],
        history: [],
        input: '',
        run: null,
        report: null,
        review: null,
        saved: null,
        avanzati: false
    };
    // L'avvio si scrive riga per riga, come l'accensione di una macchina (2.2.0).
    say(t, 'GAIA · TERMINALE DELLE SIMULAZIONI', 'title');
    say(t, '[ok] registro dei modelli parametrici', 'good');
    say(t, '[ok] generatore dei quesiti', 'good');
    say(t, '[ok] cronometro e registro delle risposte', 'good');
    say(t, '');
    say(t, 'Due prove: SIM <codice unità> su una sola unità, SIM <disciplina> su una materia intera.', 'note');
    say(t, 'SCEGLI apre la scelta delle unità; UNITA e DISCIPLINE spiegano le due strade, AIUTO i comandi.', 'note');
    say(t, 'Nessun limite di tempo; il cronometro conta e CONSEGNA chiude la prova quando vuoi.', 'note');
    return t;
}

export function say(t, text, tone = 'out', meta = null) {
    for (const line of String(text).split('\n'))
        t.lines.push(meta ? { text: line, tone, ...meta } : { text: line, tone });
    while (t.lines.length > BUFFER) t.lines.shift();
    return t;
}

/** The time spent on the run, in seconds. 2.2.0: the prova has no deadline, so the clock counts up. */
export function trascorso(t, now) {
    if (!t.run || t.run.ended) return 0;
    return Math.max(0, Math.round((now - t.run.startedAt) / 1000));
}

/** Un numero scritto all'italiana, con la virgola decimale. */
export const num = v => String(v).replace('.', ',');

function clock(seconds) {
    const tot = Math.abs(seconds),
        h = Math.floor(tot / 3600),
        m = Math.floor(tot / 60) % 60,
        s = tot % 60;
    // 2.2.0: senza scadenza una prova può durare ore, quindi oltre l'ora il conto le scrive.
    if (h) return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    return `${Math.floor(tot / 60)}:${String(s).padStart(2, '0')}`;
}

/** The question on screen, with its number, or nothing when the run is over. */
export function current(t) {
    if (!t.run || t.run.ended) return null;
    return t.run.questions[t.run.index] || null;
}

function showQuestion(t) {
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
function showReport(t) {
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
function correggi(t, n = null) {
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

function finish(t, now) {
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

function start(t, banks, scope, length, seed, now, avanzati = false, modelli = null) {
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

export function help(t) {
    say(t, '');
    say(t, 'COMANDI', 'title');
    for (const [c, d] of [
        ['SCEGLI', 'apre la scelta: una disciplina, e le sue unità una per una'],
        ['UNITA', 'come si fa la prova di una sola unità'],
        ['DISCIPLINE', 'come si fa la prova complessiva di una disciplina'],
        ['SIM <ambito> [n]', 'avvia la prova; l’ambito è un’unità, una disciplina o «tutto»'],
        ['A … E', 'registra la risposta e passa al quesito successivo'],
        ['SKIP / BACK', 'passa oltre senza rispondere, oppure torna al quesito precedente'],
        ['VAI <n>', 'porta al quesito n; la mappa della prova fa lo stesso con un tocco'],
        ['TIME', 'da quanto sei alla prova'],
        ['STOP', 'consegna la prova e mostra la valutazione'],
        ['REVIEW', 'ripercorre i quesiti sbagliati con la spiegazione'],
        ['STUDIA <n>', 'apre il modulo che spiega il concetto debole n'],
        ['PADRONANZA', 'i concetti da riprendere in tutte le prove fatte'],
        ['RECUPERO', 'una prova sui quesiti sbagliati in passato, con numeri nuovi'],
        ['CORREZIONE [n]', 'riporta ogni quesito con la soluzione, oppure il solo quesito n'],
        ['PDF', 'scarica il risultato della prova con risposte, soluzioni e spiegazioni'],
        ['MAPPA', 'apre la mappa dei quesiti, sul telefono; sullo schermo largo sta a destra'],
        ['SEED <n> [ambito]', 'ripete la prova di quel seme; un terzo numero fissa quanti quesiti'],
        ['LAST', 'ristampa l’ultima valutazione'],
        ['AVANZATI [SI|NO]', 'include o esclude gli argomenti avanzati, esclusi all’inizio'],
        ['SCOPES', 'elenca gli ambiti disponibili'],
        ['CLEAR', 'pulisce lo schermo']
    ])
        say(t, `  ${c.padEnd(18)} ${d}`);
    say(t, '');
    say(
        t,
        'Valgono anche le parole italiane: AIUTO, AMBITI, SALTA, INDIETRO, TEMPO, CONSEGNA, RIPASSA, ESITO, STAMPA.',
        'note'
    );
    say(t, 'La prova resta aperta finché vuoi; il cronometro dice quanto dura e STOP la consegna.', 'note');
    say(
        t,
        'La rotella, il trascinamento, ↑ ↓ e PagSu PagGiù scorrono il registro; Inizio e Fine vanno ai due capi.',
        'note'
    );
    return t;
}

/**
 * 2.2.0: due comandi dicono per esteso come si sceglie che cosa provare, perché la differenza fra la prova di una
 * sola unità e quella di una disciplina intera è la prima cosa che serve sapere.
 */
const ORDINE = ['matematica', 'fisica', 'chimica', 'biologia'];
/** Le discipline nell'ordine del programma, invece di quello in cui il registro le ha incontrate. */
const ordinate = elenco =>
    [...elenco].sort((a, b) => {
        const ia = ORDINE.indexOf(String(a.key).toLowerCase()),
            ib = ORDINE.indexOf(String(b.key).toLowerCase());
        return (ia < 0 ? ORDINE.length : ia) - (ib < 0 ? ORDINE.length : ib);
    });

function unita(t, banks, catalogo) {
    const s = catalogo || scopesOf(banks);
    const peso = u => {
        const i = ORDINE.indexOf(String(u.discipline || '').toLowerCase());
        return i < 0 ? ORDINE.length : i;
    };
    const elenco = [...s.units]
        .sort((a, b) => peso(a) - peso(b))
        .slice(0, 8)
        .map(u => u.key);
    say(t, '');
    say(t, 'PROVA DI UNA SOLA UNITÀ', 'title');
    say(t, `  SIM <codice unità> · ${PER_UNIT} quesiti su quella sola unità`);
    say(t, `  per esempio: SIM ${elenco[0] || 'math-c04'}`);
    say(t, `  codici: ${elenco.join(' ')}${s.units.length > elenco.length ? ' …' : ''}`, 'note');
    say(t, '  AMBITI elenca tutti i codici; la scheda di una unità ha il suo pulsante per la prova.', 'note');
    say(t, '  DISCIPLINE spiega invece la prova complessiva di una materia.', 'note');
    return t;
}

function discipline(t, banks, catalogo) {
    const s = catalogo || scopesOf(banks);
    say(t, '');
    say(t, 'PROVA COMPLESSIVA DI UNA DISCIPLINA', 'title');
    say(t, `  SIM <disciplina> · ${PER_DISCIPLINE} quesiti presi a turno da tutte le sue unità`);
    for (const d of ordinate(s.discipline))
        say(t, `  SIM ${parola(d.key.toLowerCase())} · ${d.unita} unità · ${d.templates} modelli`);
    say(t, `  SIM tutto · ${s.tutto.unita} unità di ogni disciplina`);
    say(t, '  UNITA spiega invece la prova di una sola unità.', 'note');
    return t;
}

function scopes(t, banks, catalogo) {
    const s = catalogo || scopesOf(banks);
    say(t, '');
    say(t, 'AMBITI', 'title');
    say(t, `  tutto · ${s.tutto.unita} unità · ${s.tutto.templates} modelli`);
    for (const d of ordinate(s.discipline))
        say(t, `  ${parola(d.key.toLowerCase())} · ${d.unita} unità · ${d.templates} modelli`);
    say(t, '  unità: ' + s.units.map(u => u.key).join(' '), 'note');
    say(
        t,
        t.avanzati
            ? '  Gli argomenti avanzati sono inclusi: AVANZATI NO li lascia fuori.'
            : '  Elenco senza gli argomenti avanzati; AVANZATI li aggiunge.',
        'note'
    );
    return t;
}

function reviewStep(t) {
    const list = t.review;
    if (!list || !list.queue.length) {
        say(t, 'Ripasso concluso.', 'note');
        t.review = null;
        return t;
    }
    const q = list.queue.shift();
    const given = list.answers[q.id];
    t.scheda = { tipo: 'ripasso', id: q.id, restano: list.queue.length };
    say(t, '');
    say(t, `${q.unita} · ${q.topic}`, 'note');
    say(t, plain(q.prompt), 'ask');
    say(t, `Hai risposto ${given}: ${plain(q.distractors[given] || 'risposta errata.')}`, 'bad');
    say(t, `Esatta ${q.correctOptionId}) ${plain(q.options.find(o => o.id === q.correctOptionId).text)}`, 'good');
    say(t, plain(q.explanation));
    say(
        t,
        list.queue.length
            ? `${list.queue.length === 1 ? 'Resta un quesito' : `Restano ${list.queue.length} quesiti`}; RIPASSA prosegue.`
            : 'Era l’ultimo.',
        'note'
    );
    return t;
}

/**
 * One line typed at the prompt. `ctx` carries the banks and the clock, so the terminal stays free of
 * globals: every command answers in the buffer, and nothing is thrown at the person.
 */
export function execute(
    t,
    input,
    { banks = [], catalogo = null, now = Date.now(), padronanza = null, moduli = null } = {}
) {
    const raw = String(input || '').trim();
    if (raw) {
        t.history.push(raw);
        if (t.history.length > 50) t.history.shift();
    }
    t.scheda = null;
    say(t, `${PROMPT} ${raw}`, 'cmd');
    if (!raw) return t;
    const [head, ...rest] = raw.split(/\s+/);
    const cmd = head.toUpperCase();
    const q = current(t);
    if (LETTERS.includes(cmd) && cmd.length === 1) {
        if (!q) {
            say(t, 'Nessuna prova in corso: avviala con SIM.', 'note');
            return t;
        }
        t.run.answers[q.id] = cmd;
        if (t.run.index + 1 >= t.run.questions.length) {
            t.scheda = { tipo: 'quesito', id: q.id };
            say(t, 'Ultimo quesito registrato; CONSEGNA chiude la prova.', 'note');
            return t;
        }
        t.run.index++;
        showQuestion(t);
        return t;
    }
    switch (cmd) {
        case 'HELP':
        case 'AIUTO':
            return help(t);
        case 'SCOPES':
        case 'AMBITI':
            return scopes(t, banks, catalogo);
        case 'UNITA':
        case 'UNITÀ':
        case 'UNIT':
            return unita(t, banks, catalogo);
        // 2.3.0: la scelta della prova si apre sulla pagina; qui la console segna soltanto la richiesta.
        case 'SCEGLI':
        case 'SCELTA':
        case 'CHOOSE':
            if (t.run && !t.run.ended) {
                say(t, 'C’è una prova in corso: CONSEGNA la chiude, poi SCEGLI apre la scelta.', 'note');
                return t;
            }
            t.scegli = true;
            return t;
        case 'DISCIPLINE':
        case 'DISCIPLINA':
            return discipline(t, banks, catalogo);
        case 'CLEAR':
            t.lines = [];
            return t;
        case 'AVANZATI':
        case 'ADVANCED': {
            // Gli argomenti avanzati restano fuori finché lo studente non li chiede; la scelta vale dalla prova seguente.
            const parola = (rest[0] || '').toUpperCase();
            t.avanzati = parola === 'NO' ? false : parola === 'SI' || parola === 'SÌ' ? true : !t.avanzati;
            say(
                t,
                t.avanzati
                    ? 'Argomenti avanzati inclusi nelle prove seguenti.'
                    : 'Argomenti avanzati esclusi: restano le unità di base.',
                'note'
            );
            if (t.run && !t.run.ended) say(t, 'La prova in corso resta com’è; la scelta vale dalla prossima.', 'note');
            return t;
        }
        case 'SIM': {
            if (!banks.length) {
                say(t, 'Nessuna banca di modelli caricata.', 'bad');
                return t;
            }
            const scope = chiaveAmbito(rest[0]) || 'tutto';
            const n = Number(rest[1]);
            if (!banksOf(banks, scope, t.avanzati).length) {
                say(
                    t,
                    unitsOf(scope)
                        ? `Fra le unità scritte ce n'è una sconosciuta: ${scope}. AMBITI elenca i codici.`
                        : `Ambito sconosciuto: ${scope}. AMBITI elenca quelli disponibili.`,
                    'bad'
                );
                return t;
            }
            const seed = Math.floor(now / 1000) % 100000;
            start(
                t,
                banks,
                scope,
                Number.isFinite(n) && n > 0 ? Math.floor(n) : defaultLength(banks, scope, t.avanzati),
                seed,
                now,
                t.avanzati
            );
            return t;
        }
        case 'SEED': {
            const seed = Number(rest[0]);
            if (!Number.isFinite(seed)) {
                say(t, 'Indica il seme: SEED 12345.', 'bad');
                return t;
            }
            const scope = chiaveAmbito(rest[1]) || t.report?.scope || t.run?.scope || 'tutto';
            if (scope === AMBITO_RIPASSO && t.run?.modelli) {
                start(t, banks, scope, t.run.modelli.length, Math.floor(seed), now, false, t.run.modelli);
                return t;
            }
            if (!banksOf(banks, scope, t.avanzati).length) {
                say(t, `Ambito sconosciuto: ${scope}.`, 'bad');
                return t;
            }
            // A third number repeats a prova of a given length, which is how a shared address reopens it (2.1.0).
            const quanti = Number(rest[2]);
            start(
                t,
                banks,
                scope,
                Number.isFinite(quanti) && quanti > 0 ? Math.floor(quanti) : defaultLength(banks, scope, t.avanzati),
                Math.floor(seed),
                now,
                t.avanzati
            );
            return t;
        }
        case 'SKIP':
        case 'SALTA':
            if (!q) {
                say(t, 'Nessuna prova in corso.', 'note');
                return t;
            }
            if (t.run.index + 1 >= t.run.questions.length) {
                say(t, 'Era l’ultimo quesito; CONSEGNA chiude la prova.', 'note');
                return t;
            }
            t.run.index++;
            showQuestion(t);
            return t;
        case 'BACK':
        case 'INDIETRO':
            if (!q) {
                say(t, 'Nessuna prova in corso.', 'note');
                return t;
            }
            if (!t.run.index) {
                say(t, 'Sei al primo quesito.', 'note');
                return t;
            }
            t.run.index--;
            showQuestion(t);
            return t;
        // 2.5.0: un quesito qualunque della prova, scelto dal numero o dalla mappa.
        case 'VAI':
        case 'GOTO':
        case 'QUESITO': {
            const n = Number(rest[0]);
            if (t.run?.ended && t.report) return correggi(t, Number.isFinite(n) ? Math.floor(n) : null);
            if (!q) {
                say(t, 'Nessuna prova in corso.', 'note');
                return t;
            }
            const tot = t.run.questions.length;
            if (!Number.isFinite(n) || n < 1 || n > tot) {
                say(t, `Indica il numero del quesito, da 1 a ${tot}: VAI 7.`, 'bad');
                return t;
            }
            t.run.index = Math.floor(n) - 1;
            showQuestion(t);
            return t;
        }
        case 'CORREZIONE':
        case 'CORREGGI':
        case 'RIVEDI':
        case 'SOLUZIONI': {
            const n = Number(rest[0]);
            return correggi(t, rest.length && Number.isFinite(n) ? Math.floor(n) : null);
        }
        // Il risultato in PDF si compone sulla pagina, che ha la tela per disegnarlo: qui si segna soltanto la richiesta.
        case 'PDF':
        case 'STAMPA':
        case 'RISULTATO':
        case 'REFERTO':
            if (!t.report || !t.run?.ended) {
                say(
                    t,
                    t.run && !t.run.ended
                        ? 'Il risultato si stampa dopo la consegna: CONSEGNA chiude la prova.'
                        : 'Nessuna prova consegnata da stampare.',
                    'note'
                );
                return t;
            }
            t.stampa = true;
            say(t, 'Composizione del risultato in PDF…', 'note');
            return t;
        case 'MAPPA':
        case 'MAP':
            if (!t.run) {
                say(t, 'La mappa compare con la prima prova.', 'note');
                return t;
            }
            t.mappa = true;
            return t;
        case 'TIME':
        case 'TEMPO':
            if (!t.run || t.run.ended) {
                say(t, 'Nessuna prova in corso.', 'note');
                return t;
            }
            say(
                t,
                `Sei alla prova da ${clock(trascorso(t, now))}; il tempo indicativo è ${clock(t.run.indicativo || 0)}.`
            );
            return t;
        case 'STOP':
        case 'CONSEGNA':
        case 'FINE':
            if (!t.run || t.run.ended) {
                say(t, 'Nessuna prova in corso.', 'note');
                return t;
            }
            finish(t, now);
            return t;
        case 'REVIEW':
        case 'RIPASSA': {
            if (t.review) return reviewStep(t);
            if (!t.report?.sbagliati) {
                say(t, 'Nessun errore da ripassare.', 'note');
                return t;
            }
            const run = t.run;
            t.review = { queue: mistakes(run.questions, run.answers), answers: run.answers };
            return reviewStep(t);
        }
        // 2.7.0: dall'errore allo studio. La pagina apre il modulo; qui si trova quale.
        case 'STUDIA':
        case 'STUDY': {
            const n = Number(rest[0] || 1),
                c = t.daStudiare?.[Math.floor(n) - 1];
            if (!c) {
                say(
                    t,
                    t.daStudiare?.length
                        ? `I concetti da riprendere vanno da 1 a ${t.daStudiare.length}.`
                        : 'Nessun concetto in elenco: arriva con CONSEGNA o con PADRONANZA.',
                    'note'
                );
                return t;
            }
            const m = moduloPer(moduli, c.unita, c.concetto);
            if (!m) {
                say(t, 'L’indice dei moduli è ancora in arrivo; riprova fra un momento.', 'note');
                return t;
            }
            t.studia = m.key;
            say(t, `${nomeConcetto(c.concetto)}: apro il modulo «${m.titolo}», ${m.minuti} minuti.`, 'good');
            return t;
        }
        case 'PADRONANZA':
        case 'CONCETTI': {
            const n = padronanza ? contaPadronanza(padronanza) : null,
                d = padronanza ? concettiDeboli(padronanza) : [];
            if (!n || !(n.debole + n.avviato + n.saldo)) {
                say(t, 'Nessuna prova nel diario: la padronanza si misura dalla prima consegna.', 'note');
                return t;
            }
            say(t, '');
            say(t, 'PADRONANZA DEI CONCETTI', 'title');
            say(
                t,
                `Da riprendere ${n.debole} · avviati ${n.avviato} · acquisiti ${n.saldo}; contano gli ultimi sei esiti di ciascuno.`
            );
            const elenco = (t.daStudiare = d.slice(0, 12).map(c => ({ unita: c.unita, concetto: c.concetto })));
            d.slice(0, 12).forEach((c, i) =>
                say(
                    t,
                    `  ${i + 1}. ${nomeConcetto(c.concetto)} · ${c.unita} · ${Math.round(c.quota * c.esiti)}/${c.esiti}`,
                    'bad',
                    { studia: i + 1, elenco }
                )
            );
            say(
                t,
                d.length ? 'STUDIA <n> apre il modulo; RECUPERO avvia la prova di ripasso.' : 'Nessun concetto debole.',
                'note'
            );
            return t;
        }
        case 'RECUPERO':
        case 'RECUPERA': {
            if (t.run && !t.run.ended) {
                say(t, 'C’è una prova in corso: CONSEGNA la chiude, poi RECUPERO avvia il ripasso.', 'note');
                return t;
            }
            if (!padronanza || !unitaDaRipassare(padronanza).length) {
                say(t, 'Nessun errore da recuperare.', 'good');
                return t;
            }
            const quali = modelliDaRipassare(padronanza, banks);
            if (!quali.length) {
                say(t, 'Banche del ripasso irraggiungibili.', 'bad');
                return t;
            }
            start(t, banks, AMBITO_RIPASSO, quali.length, Math.floor(now / 1000) % 100000, now, false, quali);
            return t;
        }
        case 'LAST':
        case 'ESITO':
            if (!t.report) {
                say(t, 'Nessuna valutazione in archivio.', 'note');
                return t;
            }
            showReport(t);
            return t;
        default:
            say(t, `Comando sconosciuto: ${head}. HELP elenca i comandi.`, 'bad');
            return t;
    }
}

/** 2.2.0: la prova non ha scadenza, quindi fra un comando e l'altro non c'è niente da chiudere da sé. */
export function tick() {
    return false;
}
