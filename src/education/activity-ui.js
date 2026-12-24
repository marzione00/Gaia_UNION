/** Canvas UI for the activities of the hand-written units. Everything is laid out in a flow that pages itself,
 * so the same activity fits a desktop column and a 320-pixel phone screen. */
import { compose } from '../compose.js';
import { orderMethods } from './activity-ui/order.js';
import { graphsMethods } from './activity-ui/graphs.js';
import { chemistryMethods } from './activity-ui/chemistry.js';
import { tablesMethods } from './activity-ui/tables.js';
import { descriptor } from '../models/curriculum.js';
import { palette } from '../ui/toolkit.js';
import { activityProgress, recordSolved } from './activities.js';
import { BISECTION_TASKS, formatNumber } from './activities/bisection.js';
import { fitData, fitError } from './activities/fit.js';
import { ion, IONIC_CHALLENGES, signed } from './activities/ions.js';
import { punnett } from './activities/heredity.js';
import { STATEMENTS, testValue } from './activities/logic.js';
import { VSEPR_CHALLENGES, vseprInfo } from './activities/molecules.js';
import { Flow, fmt, pct, stepOrder } from './activity-ui/flow.js';

export class ActivityUI {
    constructor(R, api) {
        this.R = R;
        this.api = api;
        this.reset();
    }
    reset() {
        this.pages = {};
        this.pageTokens = {};
        this.focusToken = undefined;
        this.mode = 0;
        this.x = 4;
        this.e = 0;
        this.challenge = 0;
        this.shape = null;
        this.revealed = false;
        this.message = '';
        this.spin = 0;
        this.last = 0;
        this.p1 = 'Aa';
        this.p2 = 'Aa';
        this.sowings = [];
        this.mystery = null;
        this.statement = 0;
        this.tested = null;
        this.verdict = null;
        this.round = 0;
        this.orders = {};
        this.fits = {};
        this.fitTries = {};
        this.task = 0;
        this.compound = 0;
        this.resetRound();
        this.startTask();
        this.startCompound();
    }
    resetRound() {
        this.card = 0;
        this.errors = 0;
        this.cardDone = false;
        this.choice = null;
        this.message = '';
        this.revealed = false;
    }
    startTask() {
        const t = BISECTION_TASKS[this.task % BISECTION_TASKS.length];
        this.phase = 'ask';
        this.ba = t.a;
        this.bb = t.b;
        this.halvings = 0;
        this.message = '';
        this.revealed = false;
    }
    startCompound() {
        const c = IONIC_CHALLENGES[this.compound % IONIC_CHALLENGES.length],
            C = ion(c.cation),
            A = ion(c.anion);
        this.qc = C.polyatomic ? C.charge : null;
        this.qa = A.polyatomic ? A.charge : null;
        this.n = 1;
        this.m = 1;
        this.message = '';
        this.revealed = false;
    }
    key() {
        return [
            this.mode,
            this.x,
            this.e,
            this.challenge,
            this.shape,
            this.revealed,
            this.message,
            this.p1,
            this.p2,
            this.sowings.length,
            this.mystery && this.mystery.viola + this.mystery.bianco,
            this.statement,
            this.tested,
            this.verdict,
            this.round,
            this.card,
            this.errors,
            this.cardDone,
            this.choice,
            JSON.stringify(this.orders),
            JSON.stringify(this.fits),
            this.task,
            this.phase,
            this.ba,
            this.bb,
            this.compound,
            this.qc,
            this.qa,
            this.n,
            this.m,
            JSON.stringify(this.pages)
        ].join('|');
    }
    solved(state, id) {
        recordSolved(state, id);
        this.api.save();
        const p = activityProgress(this.def || state.kind, state);
        this.api.say(
            p.done
                ? 'Attività completata: ' + p.solved + ' su ' + p.goal + '.'
                : 'Risolti ' + p.solved + ' su ' + p.goal + '.'
        );
    }
    /** def: the unit's activity object; the 'cards' rounds come from it. */
    draw(U, rect, state, paused, def = state.kind) {
        this.def = def;
        this.focusToken = undefined;
        U.panel(rect.x, rect.y, rect.w, rect.h, palette.lime, 0.96);
        const f = new Flow(this, U, rect),
            p = activityProgress(def, state);
        // 1.107.0: how many items the goal asks among how many there are («2 serie su 3»).
        const items = typeof def === 'object' ? (def.kind === 'steps' ? def.problems : def.rounds) : null,
            of = Array.isArray(items) && items.length > p.goal ? ` · ne bastano ${p.goal} su ${items.length}` : '';
        f.text(
            `Attività · risolti ${p.solved} di ${p.goal}${of}${p.done ? ' · completata' : ''}`,
            'mini',
            p.done ? palette.lime : palette.amber
        );
        const kind = state.kind;
        if (kind === 'vsepr') this.vsepr(f, state, paused);
        else if (kind === 'punnett') this.punnett(f, state);
        else if (kind === 'cards') this.cards(f, state, def);
        else if (kind === 'fit') this.fit(f, state, def);
        else if (kind === 'steps') this.steps(f, state, def);
        else if (kind === 'bisection') this.bisection(f, state);
        else if (kind === 'ionic') this.ionic(f, state);
        else this.logic(f, state);
        f.render(
            kind +
                ':' +
                (['cards', 'fit', 'steps'].includes(kind)
                    ? this.round
                    : kind === 'bisection'
                      ? this.task
                      : kind === 'ionic'
                        ? this.compound
                        : this.mode),
            this.focusToken
        );
    }
    /** Three-button header to move between the items of an activity. */
    pager(f, prefix, label, index, n, done, go, what) {
        const m = /^(Problema|Composto)/.test(what);
        f.buttons(
            [
                { id: `act-${prefix}-prev`, label: '◂', action: () => go(-1), aria: what + ' precedente' },
                {
                    id: `act-${prefix}-index`,
                    label: `${label} ${index + 1} / ${n}${done ? ' ✓' : ''}`,
                    action: () => {},
                    aria: `${what} ${index + 1} di ${n}${done ? (m ? ', risolto' : ', risolta') : ''}`
                },
                {
                    id: `act-${prefix}-next`,
                    label: '▸',
                    action: () => go(1),
                    aria: what + (m ? ' successivo' : ' successiva')
                }
            ],
            40
        );
    }
    semanticText(state, def = state.kind) {
        const p = activityProgress(def, state),
            head = `Attività: ${p.solved} su ${p.goal} risolti.`,
            num = x => formatNumber(x);
        if (state.kind === 'cards') {
            const r = def.rounds[this.round % def.rounds.length];
            if (r.type === 'classify') {
                const it = r.items[this.card];
                return `${head} Serie: ${r.title}. ${r.prompt} ${it ? `Carta ${this.card + 1} di ${r.items.length}: ${it.text}. Categorie: ${r.categories.map(c => c.label).join(', ')}.` : ''} Errori: ${this.errors}. ${this.message}`;
            }
            const byId = new Map(r.items.map(it => [it.id, it.text]));
            return `${head} Serie: ${r.title}. ${r.prompt} Ordine attuale: ${this.orderFor(r)
                .map((id, i) => `${i + 1}. ${byId.get(id)}`)
                .join('; ')}. ${this.message}`;
        }
        if (state.kind === 'fit') {
            const r = def.rounds[this.round % def.rounds.length],
                p = this.fitParams(r),
                m = descriptor(r.model);
            return `${head} Serie: ${r.title}. ${r.prompt} Punti misurati: ${fitData(r)
                .map(q => `(${num(q.x)}; ${num(q.y)})`)
                .join(
                    ', '
                )}. Parametri: ${m.controls.map(c => `${c.label} ${num(p[c.key])}`).join(', ')}. Scarto quadratico medio ${num(fitError(r, p))}. ${this.message}`;
        }
        if (state.kind === 'steps') {
            const pr = def.problems[this.round % def.problems.length],
                st = pr.steps[this.card];
            return `${head} Problema: ${pr.title}. ${pr.text} ${pr.steps
                .slice(0, this.card)
                .map(s => s.result)
                .join(' ')} ${
                st
                    ? `Passo ${this.card + 1}: ${st.prompt} ${stepOrder(pr, this.card, st)
                          .map((i, j) => 'ABCD'[j] + '. ' + st.options[i].text)
                          .join(' ')}`
                    : ''
            } ${this.message}`;
        }
        if (state.kind === 'bisection') {
            const t = BISECTION_TASKS[this.task % BISECTION_TASKS.length];
            return `${head} ${t.label} su [${num(t.a)}; ${num(t.b)}]. ${this.phase === 'halve' ? `Intervallo attuale [${num(this.ba)}; ${num(this.bb)}], punto medio ${num((this.ba + this.bb) / 2)}, f del punto medio ${num(t.f((this.ba + this.bb) / 2))}.` : ''} ${this.message}`;
        }
        if (state.kind === 'ionic') {
            const c = IONIC_CHALLENGES[this.compound % IONIC_CHALLENGES.length];
            return `${head} Composto: ${c.name}. Cariche scelte: catione ${this.qc ? signed(this.qc) : 'nessuna'}, anione ${this.qa ? signed(this.qa) : 'nessuna'}. Cationi ${this.n}, anioni ${this.m}. ${this.message}`;
        }
        if (state.kind === 'vsepr') {
            const i = vseprInfo(this.x, this.e);
            if (this.mode === 0)
                return `${head} Esplora: ${i.notation}, geometria elettronica ${i.electron}, forma ${i.shape}, angolo ${i.angle}.`;
            const c = VSEPR_CHALLENGES[this.challenge % VSEPR_CHALLENGES.length];
            return `${head} Sfida: ${c.formula}. ${c.hint} Domini impostati: ${i.notation}. Forma scelta: ${this.shape || 'nessuna'}. ${this.message}`;
        }
        if (state.kind === 'punnett') {
            if (this.mode === 0) {
                const t = punnett(this.p1, this.p2);
                return `${head} Incrocio ${this.p1} per ${this.p2}: attesi viola ${pct(t.phenotype.viola)}, bianchi ${pct(t.phenotype.bianco)}. ${this.sowings.map(s => `Semina di ${s.n}: viola ${s.viola}, bianchi ${s.bianco}.`).join(' ')}`;
            }
            const m = this.mystery;
            return `${head} Pianta misteriosa: figli viola ${m?.viola || 0}, bianchi ${m?.bianco || 0}. ${this.message}`;
        }
        const s = STATEMENTS[this.statement % STATEMENTS.length];
        return `${head} ${s.text} ${this.tested === null ? '' : `Valore provato ${fmt(this.tested)}: ${testValue(s, this.tested).holds ? 'vale' : 'non vale'}.`} ${this.message}`;
    }
}

compose(ActivityUI, orderMethods, graphsMethods, chemistryMethods, tablesMethods);
