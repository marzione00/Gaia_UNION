/** Il registro della console: le righe scritte, la prova aperta, i numeri e i tempi. */

export const PROMPT = 'gaia:~$';

/**
 * The lines the buffer keeps: beyond this the oldest scroll away. 2.5.0: the register holds a whole session, a prova
 * of sixty questions with its full correction included, so the student can scroll back over everything done.
 */
export const BUFFER = 8000;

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

export function clock(seconds) {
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
