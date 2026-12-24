/** The console of the simulations: opening, banks of questions and saving of the run. */
import { knownScope, store as bankStore } from '../../../quiz/banche.js';
import { aggiorna as aggiornaPadronanza } from '../../../quiz/padronanza.js';
import { newTerminal } from '../../../quiz/terminale/registro.js';
import { resume as termResume, snapshot as termSnapshot } from '../../../quiz/terminale/prova.js';
import { say } from '../../core/messages.js';
import { json } from '../../core/resources.js';
import { state, store } from '../../core/state.js';
import { startEdit } from '../../input/editing.js';
import { route } from '../../navigation/routes.js';

/** The console of the simulations (2.1.0): the register arrives first, the banks of the chosen scope afterwards, and
 * the typed line passes through the hidden editor so a telephone opens its own keyboard on it. The commands and the
 * marking live in src/quiz/terminale.js, which knows nothing of the canvas. */
export const banche = bankStore(json);

export function openTerminal() {
    if (state.terminal) {
        startEdit('terminale');
        return;
    }
    state.terminal = newTerminal();
    // La scelta sugli argomenti avanzati resta quella dell'ultima volta (2.1.0).
    state.terminal.avanzati = !!store.data.preferences.avanzati;
    state.termInput = '';
    state.termScroll = 0;
    banche
        .register()
        .then(() => {
            const saved = store.data.simulazione;
            if (!saved || (!saved.modelli && !knownScope(banche.registerData, saved.scope))) return;
            return banche.need(saved.modelli ? saved.unita.join(',') : saved.scope, !!saved.avanzati).then(banks => {
                if (!saved.modelli && banche.manca(saved.scope, !!saved.avanzati).length)
                    throw Error('banche mancanti');
                if (termResume(state.terminal, saved, banks, Date.now()))
                    say('Simulazione ripresa dove l’avevi lasciata.');
            });
        })
        .catch(() => say('Registro delle simulazioni irraggiungibile. Riprova più tardi.'));
    startEdit('terminale');
}

/** Keeps the open run and the short history of the results in the diary; the questions are rebuilt from the seed. */
export function saveRun() {
    const t = state.terminal;
    if (!t) return;
    store.data.simulazione = t.run && !t.run.ended ? termSnapshot(t) : null;
    store.data.preferences.avanzati = !!t.avanzati;
    const r = t.report;
    // 2.7.0: la prova consegnata entra una volta sola nella padronanza dei concetti e nella storia degli esiti.
    if (r && t.run?.ended && !r.registrata) {
        r.registrata = true;
        aggiornaPadronanza(
            store.data.padronanza,
            t.run.questions,
            t.run.answers,
            new Date().toISOString().slice(0, 10)
        );
        store.data.simulazioni = [
            ...store.data.simulazioni,
            {
                scope: r.scope,
                centesimi: r.centesimi,
                total: r.total,
                correct: r.correct,
                wrong: r.wrong,
                unanswered: r.unanswered,
                seed: r.seed,
                at: new Date().toISOString().slice(0, 10)
            }
        ].slice(-60);
    }
    store.save();
}

/** Opens the console on a scope: the unit of a page, a discipline, or everything (2.1.0). */
export function openSimulation(scope) {
    state.termQueue = 'SIM ' + scope;
    route('terminale');
}
