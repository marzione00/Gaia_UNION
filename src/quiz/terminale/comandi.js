/** I comandi della console, una funzione ciascuno. */
import {
    AMBITO_RIPASSO,
    conta as contaPadronanza,
    deboli as concettiDeboli,
    modelliDaRipassare,
    moduloPer,
    nomeConcetto,
    unitaDaRipassare
} from '../padronanza.js';
import { banksOf, chiaveAmbito, defaultLength, mistakes, unitsOf } from '../simulazione.js';
import { plain } from '../testo.js';
import { discipline, help, scopes, unita } from './elenchi.js';
import { correggi, finish, showQuestion, showReport, start } from './prova.js';
import { clock, say, trascorso } from './registro.js';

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

function aiuto({ t }) {
    return help(t);
}

function elencaAmbiti({ t, banks, catalogo }) {
    return scopes(t, banks, catalogo);
}

function elencaUnita({ t, banks, catalogo }) {
    return unita(t, banks, catalogo);
}

function apriScelta({ t }) {
    if (t.run && !t.run.ended) {
        say(t, 'C’è una prova in corso: CONSEGNA la chiude, poi SCEGLI apre la scelta.', 'note');
        return t;
    }
    t.scegli = true;
    return t;
}

function elencaDiscipline({ t, banks, catalogo }) {
    return discipline(t, banks, catalogo);
}

function pulisci({ t }) {
    t.lines = [];
    return t;
}

function cambiaAvanzati({ rest, t }) {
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

function simulazione({ banks, t, rest, now }) {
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

function ripetiConSeme({ rest, t, banks, now }) {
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

function salta({ q, t }) {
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
}

function indietro({ q, t }) {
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
}

function vaiAlQuesito({ rest, t, q }) {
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

function mostraCorrezione({ rest, t }) {
    const n = Number(rest[0]);
    return correggi(t, rest.length && Number.isFinite(n) ? Math.floor(n) : null);
}

function stampa({ t }) {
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
}

function apriMappa({ t }) {
    if (!t.run) {
        say(t, 'La mappa compare con la prima prova.', 'note');
        return t;
    }
    t.mappa = true;
    return t;
}

function tempo({ t, now }) {
    if (!t.run || t.run.ended) {
        say(t, 'Nessuna prova in corso.', 'note');
        return t;
    }
    say(t, `Sei alla prova da ${clock(trascorso(t, now))}; il tempo indicativo è ${clock(t.run.indicativo || 0)}.`);
    return t;
}

function consegna({ t, now }) {
    if (!t.run || t.run.ended) {
        say(t, 'Nessuna prova in corso.', 'note');
        return t;
    }
    finish(t, now);
    return t;
}

function ripassaErrori({ t }) {
    if (t.review) return reviewStep(t);
    if (!t.report?.sbagliati) {
        say(t, 'Nessun errore da ripassare.', 'note');
        return t;
    }
    const run = t.run;
    t.review = { queue: mistakes(run.questions, run.answers), answers: run.answers };
    return reviewStep(t);
}

function studia({ rest, t, moduli }) {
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

function mostraPadronanza({ padronanza, t }) {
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

function recupero({ t, padronanza, banks, now }) {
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

function ultimoEsito({ t }) {
    if (!t.report) {
        say(t, 'Nessuna valutazione in archivio.', 'note');
        return t;
    }
    showReport(t);
    return t;
}

/** I comandi della console, in italiano e in inglese. Ognuno riceve la console `t`, le parole che seguono il comando
 * (`rest`), il quesito in corso (`q`) e ciò che la pagina ha caricato; scrive nel registro e restituisce `t`. */
export const COMANDI = {
    HELP: aiuto,
    AIUTO: aiuto,
    SCOPES: elencaAmbiti,
    AMBITI: elencaAmbiti,
    UNITA: elencaUnita,
    UNITÀ: elencaUnita,
    UNIT: elencaUnita,
    SCEGLI: apriScelta,
    SCELTA: apriScelta,
    CHOOSE: apriScelta,
    DISCIPLINE: elencaDiscipline,
    DISCIPLINA: elencaDiscipline,
    CLEAR: pulisci,
    AVANZATI: cambiaAvanzati,
    ADVANCED: cambiaAvanzati,
    SIM: simulazione,
    SEED: ripetiConSeme,
    SKIP: salta,
    SALTA: salta,
    BACK: indietro,
    INDIETRO: indietro,
    VAI: vaiAlQuesito,
    GOTO: vaiAlQuesito,
    QUESITO: vaiAlQuesito,
    CORREZIONE: mostraCorrezione,
    CORREGGI: mostraCorrezione,
    RIVEDI: mostraCorrezione,
    SOLUZIONI: mostraCorrezione,
    PDF: stampa,
    STAMPA: stampa,
    RISULTATO: stampa,
    REFERTO: stampa,
    MAPPA: apriMappa,
    MAP: apriMappa,
    TIME: tempo,
    TEMPO: tempo,
    STOP: consegna,
    CONSEGNA: consegna,
    FINE: consegna,
    REVIEW: ripassaErrori,
    RIPASSA: ripassaErrori,
    STUDIA: studia,
    STUDY: studia,
    PADRONANZA: mostraPadronanza,
    CONCETTI: mostraPadronanza,
    RECUPERO: recupero,
    RECUPERA: recupero,
    LAST: ultimoEsito,
    ESITO: ultimoEsito
};
