// The console of the simulations (2.1.0): a buffer of lines, a command line and the state of the run.
// No drawing and no DOM here, so the whole behaviour of the terminal can be exercised in the tests.
import { COMANDI } from './terminale/comandi.js';
import { showQuestion } from './terminale/prova.js';
import { current, PROMPT, say } from './terminale/registro.js';

const LETTERS = ['A', 'B', 'C', 'D', 'E'];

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
    const esegui = COMANDI[cmd];
    if (!esegui) {
        say(t, `Comando sconosciuto: ${head}. HELP elenca i comandi.`, 'bad');
        return t;
    }
    return esegui({ t, banks, catalogo, rest, now, q, moduli, padronanza });
}

/** 2.2.0: la prova non ha scadenza, quindi fra un comando e l'altro non c'è niente da chiudere da sé. */
export function tick() {
    return false;
}
