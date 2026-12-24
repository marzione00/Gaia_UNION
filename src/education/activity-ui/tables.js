/** Activities on tables: Punnett squares and truth tables. */
import { palette } from '../../ui/toolkit.js';
import { checkStatement, STATEMENTS, testValue } from '../activities/logic.js';
import {
    chiSquare,
    EVIDENCE_SEEDS,
    GENOTYPES,
    judgeMystery,
    newMystery,
    punnett,
    sow,
    testcross
} from '../activities/heredity.js';
import { fmt, pct } from './flow.js';

export const tablesMethods = {
    // ---------- Punnett ----------
    punnett(f, state) {
        f.buttons(
            [
                {
                    id: 'act-mode-0',
                    label: 'INCROCI',
                    active: this.mode === 0,
                    action: () => {
                        this.mode = 0;
                        this.message = '';
                    }
                },
                {
                    id: 'act-mode-1',
                    label: 'PIANTE MISTERIOSE',
                    active: this.mode === 1,
                    action: () => {
                        this.mode = 1;
                        this.message = '';
                        if (!this.mystery) this.mystery = newMystery();
                    }
                }
            ],
            100
        );
        if (this.mode === 0) {
            for (const [k, label] of [
                ['p1', 'GENITORE 1'],
                ['p2', 'GENITORE 2']
            ])
                f.buttons(
                    GENOTYPES.map(g => ({
                        id: `act-${k}-${g}`,
                        label: `${label.slice(-1)}: ${g}`,
                        active: this[k] === g,
                        action: () => {
                            this[k] = g;
                            this.sowings = [];
                        },
                        aria: `${label}: genotipo ${g}`
                    })),
                    60
                );
            const t = punnett(this.p1, this.p2);
            f.canvas(Math.min(150, Math.max(104, f.rect.h * 0.3)), (x, y, w, h) => this.grid(x, y, w, h, t));
            f.text(
                `Attesi: fiori viola ${pct(t.phenotype.viola)}, bianchi ${pct(t.phenotype.bianco)}. Genotipi: AA ${pct(t.genotype.AA)}, Aa ${pct(t.genotype.Aa)}, aa ${pct(t.genotype.aa)}.`,
                'mini',
                palette.pale
            );
            f.buttons(
                [20, 100, 1000].map(n => ({
                    id: 'act-sow-' + n,
                    label: 'SEMINA ' + n,
                    action: () => {
                        const s = sow(this.p1, this.p2, n);
                        const exp = { viola: n * t.phenotype.viola, bianco: n * t.phenotype.bianco };
                        s.chi = chiSquare({ viola: s.viola, bianco: s.bianco }, exp);
                        this.sowings = [s, ...this.sowings].slice(0, 4);
                    },
                    aria: `Semina ${n} semi e conta i fiori`
                })),
                80
            );
            for (const [i, s] of this.sowings.entries()) {
                const e = s.n * t.phenotype.bianco;
                f.text(
                    `${i === 0 ? 'Ultima semina' : 'Semina precedente'} (${s.n}): viola ${s.viola}, bianchi ${s.bianco}; attesi ${fmt(Math.round(e * 10) / 10)} bianchi${s.chi === null ? '' : `; chi quadro ${fmt(Math.round(s.chi * 100) / 100)}${s.chi > 3.84 ? ' (scarto grande)' : ''}`}.`,
                    'mini',
                    i === 0 ? palette.lime : palette.muted
                );
            }
            return;
        }
        const m = this.mystery || (this.mystery = newMystery()),
            n = state.solved.length + 1,
            total = m.viola + m.bianco;
        f.text(`Pianta misteriosa ${Math.min(n, 3)} di 3: fiori viola, genotipo AA oppure Aa.`, 'body', palette.pale);
        f.text('Incrociala con una pianta bianca aa e osserva i figli.', 'mini', palette.muted);
        f.buttons(
            [
                {
                    id: 'act-cross-1',
                    label: 'INCROCIA: 1 SEME',
                    action: () => {
                        testcross(m, 1);
                        this.message = '';
                    }
                },
                {
                    id: 'act-cross-10',
                    label: 'INCROCIA: 10 SEMI',
                    action: () => {
                        testcross(m, 10);
                        this.message = '';
                    }
                }
            ],
            110
        );
        f.text(`Figli finora: ${total} (viola ${m.viola}, bianchi ${m.bianco}).`, 'mini', palette.lime);
        f.buttons(
            [
                { id: 'act-answer-AA', label: 'È AA', action: () => this.answer(state, 'AA'), disabled: !total },
                { id: 'act-answer-Aa', label: 'È Aa', action: () => this.answer(state, 'Aa'), disabled: !total }
            ],
            80
        );
        if (this.message) f.text(this.message, 'mini', this.revealed ? palette.lime : palette.amber);
        if (this.revealed)
            f.buttons(
                [
                    {
                        id: 'act-new-mystery',
                        label: 'NUOVA PIANTA',
                        action: () => {
                            this.mystery = newMystery();
                            this.revealed = false;
                            this.message = '';
                        }
                    }
                ],
                100
            );
        f.text(
            `Regola della serra: decidi «AA» solo dopo almeno ${EVIDENCE_SEEDS} figli tutti viola.`,
            'micro',
            palette.muted
        );
    },

    answer(state, g) {
        const m = this.mystery,
            r = judgeMystery(m, g);
        this.message = r.message;
        this.revealed = r.ok;
        const total = m.viola + m.bianco;
        if (r.ok) this.solved(state, 'mistero-' + Math.min(9, state.solved.length + 1));
        else if (total >= EVIDENCE_SEEDS && (g === 'AA') === (m.hidden === 'Aa') && !(g === 'Aa' && m.bianco === 0)) {
            this.revealed = true;
            this.message += ' La pianta era ' + m.hidden + '. Prova con una nuova pianta.';
        }
    },

    // ---------- Quantifiers ----------
    logic(f, state) {
        const n = STATEMENTS.length,
            s = STATEMENTS[this.statement % n],
            done = state.solved.includes(s.id),
            go = k => {
                this.statement = (this.statement + k + n) % n;
                this.tested = null;
                this.verdict = null;
                this.message = '';
                this.revealed = false;
            };
        f.buttons(
            [
                { id: 'act-statement-prev', label: '◂', action: () => go(-1), aria: 'Proposizione precedente' },
                {
                    id: 'act-statement-index',
                    label: `${(this.statement % n) + 1} / ${n}${done ? ' ✓' : ''}`,
                    action: () => {},
                    aria: `Proposizione ${(this.statement % n) + 1} di ${n}`
                },
                { id: 'act-statement-next', label: '▸', action: () => go(1), aria: 'Proposizione successiva' }
            ],
            40
        );
        f.text(s.text, 'body', palette.pale);
        f.text(
            s.kind === 'all'
                ? 'Proposizione universale: prova alcuni valori.'
                : 'Proposizione esistenziale: prova alcuni valori.',
            'mini',
            palette.muted
        );
        f.buttons(
            s.values.map(v => ({
                id: 'act-value-' + String(v).replace('.', '_').replace('-', 'm'),
                label: fmt(v),
                active: this.tested === v,
                action: () => {
                    this.tested = v;
                    this.message = '';
                },
                aria: 'Prova il valore ' + fmt(v)
            })),
            44
        );
        if (this.tested !== null) {
            const r = testValue(s, this.tested);
            f.text(
                `${s.kind === 'all' ? 'n' : 'Valore'} = ${fmt(this.tested)}: ${r.text}. L’enunciato ${r.holds ? 'vale' : 'non vale'} per questo valore.`,
                'mini',
                r.holds ? palette.lime : palette.amber
            );
        }
        f.buttons(
            [
                {
                    id: 'act-verdict-true',
                    label: 'È VERA',
                    active: this.verdict === 'vera',
                    action: () => {
                        this.verdict = 'vera';
                        this.message = '';
                    }
                },
                {
                    id: 'act-verdict-false',
                    label: 'È FALSA',
                    active: this.verdict === 'falsa',
                    action: () => {
                        this.verdict = 'falsa';
                        this.message = '';
                    }
                }
            ],
            80
        );
        if (this.verdict === 'falsa' && s.kind === 'all')
            f.text(
                this.tested === null
                    ? 'Per una proposizione «per ogni» falsa scegli un controesempio tra i valori.'
                    : `Controesempio proposto: ${fmt(this.tested)}.`,
                'mini',
                palette.muted
            );
        f.buttons(
            [
                {
                    id: 'act-check',
                    label: 'VERIFICA',
                    disabled: !this.verdict,
                    action: () => {
                        const r = checkStatement(
                            s,
                            this.verdict,
                            s.kind === 'all' && this.verdict === 'falsa' ? this.tested : null
                        );
                        this.message = r.message;
                        this.revealed = r.ok;
                        if (r.ok) this.solved(state, s.id);
                    }
                }
            ],
            100
        );
        if (this.message) f.text(this.message, 'mini', this.revealed ? palette.lime : palette.amber);
    }
};
