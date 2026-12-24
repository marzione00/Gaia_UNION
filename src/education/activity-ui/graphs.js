/** Activities on a graph: fit of a curve, steps, bisection. */
import { descriptor, samples } from '../../models/curriculum.js';
import { clamp, color } from '../../renderer/math.js';
import { palette } from '../../ui/toolkit.js';
import { BISECTION_TASKS, bisectionStep, checkGuarantee, formatNumber, signWord } from '../activities/bisection.js';
import { checkFit, fitData, fitError, fitStart, fitStep } from '../activities/fit.js';
import { checkStep } from '../activities/steps.js';
import { fittedRows } from '../../ui/text-rows.js';
import { LINE, stepOrder } from './flow.js';

export const graphsMethods = {
    // ---------- Fit: model and data ----------
    fitParams(r) {
        if (!this.fits[r.id]) this.fits[r.id] = fitStart(r);
        return this.fits[r.id];
    },

    fit(f, state, def) {
        const n = def.rounds.length,
            r = def.rounds[this.round % n],
            go = k => {
                this.round = (this.round + k + n) % n;
                this.resetRound();
            },
            m = descriptor(r.model),
            p = this.fitParams(r),
            num = x => formatNumber(x, 4);
        this.pager(f, 'round', 'SERIE', this.round % n, n, state.solved.includes(r.id), go, 'Serie di dati');
        f.text(r.title, 'body', palette.pale);
        f.text(r.prompt, 'mini', palette.muted);
        this.focusToken = 'fit:' + r.id;
        f.mark().begin();
        // The graph gives up the rows of the message, so the group never grows past the page after VERIFICA (1.105.0).
        const msgRows = this.message ? fittedRows(this.R, [this.message], f.w, 'mini').filter(Boolean).length : 0;
        f.canvas(clamp(f.rect.h * 0.28 - msgRows * LINE.mini, 90, 220), (x, y, w, h) =>
            this.fitPlot(x, y, w, h, r, p, m)
        );
        for (const key of r.fit) {
            const c = m.controls.find(c => c.key === key),
                unit = c.unit === '1' ? '' : ' ' + c.unit,
                set = d => {
                    this.fits[r.id] = fitStep(r, p, key, d);
                    this.message = '';
                    this.revealed = false;
                };
            f.row(`${c.label}: ${num(p[key])}${unit}`, [
                {
                    id: `act-fit-${key}-minus`,
                    label: '−',
                    disabled: p[key] <= c.min,
                    action: () => set(-1),
                    aria: c.label + ': diminuisci'
                },
                {
                    id: `act-fit-${key}-plus`,
                    label: '+',
                    disabled: p[key] >= c.max,
                    action: () => set(1),
                    aria: c.label + ': aumenta'
                }
            ]);
        }
        f.text(
            `Scarto quadratico medio: ${formatNumber(fitError(r, p), 3)} ${m.yUnit === '1' ? '' : m.yUnit}`,
            'mini',
            palette.pale
        );
        f.buttons(
            [
                {
                    id: 'act-check',
                    label: 'VERIFICA',
                    action: () => {
                        const t = this.fitTries[r.id] || 0,
                            res = checkFit(r, p, t);
                        this.fitTries[r.id] = t + 1;
                        this.message = res.message;
                        this.revealed = res.ok;
                        if (res.ok) this.solved(state, r.id);
                    }
                }
            ],
            100
        );
        if (this.message) f.text(this.message, 'mini', this.revealed ? palette.lime : palette.amber);
        f.end();
        const fixed = m.controls.filter(c => !r.fit.includes(c.key));
        if (fixed.length) {
            const t =
                'Fissati: ' +
                fixed.map(c => `${c.label} ${num(p[c.key])}${c.unit === '1' ? '' : ' ' + c.unit}`).join('; ');
            f.text(t.endsWith('.') ? t : t + '.', 'micro', palette.muted);
        }
    },

    fitPlot(x0, y0, w, h, r, p, m) {
        const R = this.R,
            pad = 10,
            data = fitData(r),
            xs = data.map(q => q.x),
            span = Math.max(...xs) - Math.min(...xs) || 1;
        const lo = Math.max(m.domain[0], Math.min(...xs) - span * 0.08),
            hi = Math.min(m.domain[1], Math.max(...xs) + span * 0.08);
        const curve = samples(r.model, p, m.discrete ? 121 : 161).filter(
                q => q.y !== null && q.x >= lo - 1e-12 && q.x <= hi + 1e-12
            ),
            ys = [...data.map(q => q.y), ...curve.map(q => q.y)];
        let ylo = Math.min(...ys),
            yhi = Math.max(...ys);
        const dy = yhi - ylo || Math.abs(yhi) || 1;
        ylo -= dy * 0.08;
        yhi += dy * 0.08;
        const top = 18,
            bottom = 18,
            X = v => x0 + pad + ((v - lo) / (hi - lo || 1)) * (w - 2 * pad),
            Y = v => y0 + h - bottom - ((v - ylo) / (yhi - ylo)) * (h - top - bottom),
            unit = u => (u === '1' ? '' : ` [${u}]`);
        R.rect(x0, y0, w, h, color('#0d2a33', 0.5));
        if (ylo < 0 && yhi > 0) R.line([x0 + pad, Y(0)], [x0 + w - pad, Y(0)], color('#9fb4b9', 0.5), 1);
        if (m.discrete) for (const q of curve) R.roundRect(X(q.x) - 3, Y(q.y) - 3, 6, 6, 3, palette.cyan);
        else
            for (let i = 1; i < curve.length; i++)
                R.line([X(curve[i - 1].x), Y(curve[i - 1].y)], [X(curve[i].x), Y(curve[i].y)], palette.cyan, 2);
        for (const q of data) R.roundRect(X(q.x) - 5, Y(q.y) - 5, 10, 10, 2, color('#e4c18b', 0.9), palette.amber);
        this.R.text(m.xLabel + unit(m.xUnit), x0 + w - pad, y0 + h - 14, 'micro', palette.muted, { align: 'right' });
        this.R.text(m.yLabel + unit(m.yUnit), x0 + pad, y0 + 3, 'micro', palette.muted);
        // 1.107.0: values at the ends of the axes, so that the points can be read and not only matched by trying.
        const t = v => formatNumber(v, 3);
        this.R.text(t(lo), x0 + pad, y0 + h - 14, 'micro', palette.dim);
        this.R.text(t((lo + hi) / 2), X((lo + hi) / 2), y0 + h - 14, 'micro', palette.dim, { align: 'center' });
        this.R.text(t(yhi), x0 + w - pad, y0 + 3, 'micro', palette.dim, { align: 'right' });
        this.R.text(t(ylo), x0 + w - pad, Y(ylo) - 15, 'micro', palette.dim, { align: 'right' });
    },

    // ---------- Steps: guided problems ----------
    steps(f, state, def) {
        const n = def.problems.length,
            pr = def.problems[this.round % n],
            go = k => {
                this.round = (this.round + k + n) % n;
                this.resetRound();
            },
            total = pr.steps.length;
        this.pager(f, 'round', 'PROBLEMA', this.round % n, n, state.solved.includes(pr.id), go, 'Problema');
        f.text(pr.title, 'body', palette.pale);
        f.text(pr.text, 'mini', palette.pale);
        for (let i = 0; i < Math.min(this.card, total); i++) f.text('✓ ' + pr.steps[i].result, 'mini', palette.lime);
        if (this.card >= total) {
            const ok = this.errors <= pr.maxErrors;
            f.text(
                ok
                    ? `Problema risolto con ${this.errors} ${this.errors === 1 ? 'errore' : 'errori'}. ${pr.explain}`
                    : `Problema concluso con ${this.errors} errori: per superarlo ne servono al massimo ${pr.maxErrors}. Rileggi i commenti e ricomincia.`,
                'mini',
                ok ? palette.lime : palette.amber
            );
            f.buttons(
                [{ id: 'act-round-restart', label: 'RICOMINCIA IL PROBLEMA', action: () => this.resetRound() }],
                150
            );
            return;
        }
        const st = pr.steps[this.card];
        this.focusToken = `${this.round}:${this.card}`;
        f.mark();
        f.text(
            `Passo ${this.card + 1} di ${total} · errori ${this.errors}, al massimo ${pr.maxErrors}`,
            'micro',
            palette.muted
        );
        f.text(st.prompt, 'mini', palette.amber);
        // Feedback and the next step come before the options, so they stay on the page the student is reading.
        if (this.message) f.text(this.message, 'mini', this.revealed ? palette.lime : palette.amber);
        if (this.cardDone)
            f.buttons(
                [
                    {
                        id: 'act-step-next',
                        label: this.card + 1 < total ? 'PASSO SUCCESSIVO' : 'CONCLUDI IL PROBLEMA',
                        action: () => {
                            this.card++;
                            this.cardDone = false;
                            this.choice = null;
                            this.message = '';
                            this.revealed = false;
                            if (this.card >= total && this.errors <= pr.maxErrors) this.solved(state, pr.id);
                        }
                    }
                ],
                150
            );
        // The options in the order shown (src/education/order.js); the buttons keep the index of the file. Once the step
        // is solved only the right option stays, so the button of the next step never pushes an option to the next page.
        stepOrder(pr, this.card, st).forEach((i, j) => {
            if (this.cardDone && i !== this.choice) return;
            const o = st.options[i],
                L = 'ABCD'[j];
            f.row(`${L}. ${o.text}`, [
                {
                    id: 'act-option-' + i,
                    label: L,
                    active: this.choice === i,
                    disabled: this.cardDone,
                    aria: `Risposta ${L}: ${o.text}`,
                    action: () => {
                        const res = checkStep(pr, this.card, i);
                        this.choice = i;
                        this.message = res.message;
                        this.revealed = res.ok;
                        if (res.ok) this.cardDone = true;
                        else this.errors++;
                    }
                }
            ]);
        });
    },

    // ---------- Bisection ----------
    bisection(f, state) {
        const n = BISECTION_TASKS.length,
            t = BISECTION_TASKS[this.task % n],
            go = k => {
                this.task = (this.task + k + n) % n;
                this.startTask();
            },
            num = x => formatNumber(x);
        this.pager(f, 'task', 'FUNZIONE', this.task % n, n, state.solved.includes(t.id), go, 'Funzione');
        f.text(`${t.label} su [${num(t.a)}; ${num(t.b)}]`, 'body', palette.pale);
        f.canvas(clamp(f.rect.h * 0.3, 96, 190), (x, y, w, h) => this.plot(x, y, w, h, t));
        if (this.phase === 'ask') {
            f.text(
                `f(${num(t.a)}) = ${num(t.f(t.a))} e f(${num(t.b)}) = ${num(t.f(t.b))}. Il teorema degli zeri garantisce almeno una radice nell’intervallo?`,
                'mini',
                palette.pale
            );
            f.buttons(
                [
                    { id: 'act-guarantee-yes', label: 'SÌ, È GARANTITA', action: () => this.guarantee(state, t, true) },
                    {
                        id: 'act-guarantee-no',
                        label: 'NO, NON È GARANTITA',
                        action: () => this.guarantee(state, t, false)
                    }
                ],
                130
            );
        } else if (this.phase === 'halve') {
            const a = this.ba,
                b = this.bb,
                m = (a + b) / 2;
            f.text(
                `Dimezzamento ${this.halvings + 1} di ${t.steps}. Intervallo [${num(a)}; ${num(b)}], ampiezza ${num(b - a)}.`,
                'mini',
                palette.pale
            );
            f.text(
                `f(${num(a)}) è ${signWord(t.f(a))}, f(${num(b)}) è ${signWord(t.f(b))}. Punto medio m = ${num(m)}: f(m) = ${num(t.f(m))}.`,
                'mini',
                palette.lime
            );
            f.buttons(
                [
                    {
                        id: 'act-keep-left',
                        label: `TIENI [${num(a)}; ${num(m)}]`,
                        action: () => this.halve(state, t, 'left'),
                        aria: 'Tieni la metà sinistra'
                    },
                    {
                        id: 'act-keep-right',
                        label: `TIENI [${num(m)}; ${num(b)}]`,
                        action: () => this.halve(state, t, 'right'),
                        aria: 'Tieni la metà destra'
                    }
                ],
                130
            );
        }
        if (this.message) f.text(this.message, 'mini', this.revealed ? palette.lime : palette.amber);
        if (this.phase === 'done')
            f.buttons([{ id: 'act-next', label: 'FUNZIONE SUCCESSIVA', action: () => go(1) }], 140);
    },

    guarantee(state, t, answer) {
        const r = checkGuarantee(t, answer);
        this.message = r.message;
        this.revealed = r.ok;
        if (!r.ok) return;
        if (t.guaranteed) this.phase = 'halve';
        else {
            this.phase = 'done';
            this.solved(state, t.id);
        }
    },

    halve(state, t, side) {
        const r = bisectionStep(t, this.ba, this.bb, side),
            num = x => formatNumber(x);
        this.message = r.message;
        this.revealed = r.ok;
        if (!r.ok) return;
        this.ba = r.a;
        this.bb = r.b;
        this.halvings++;
        if (this.halvings >= t.steps || r.exact) {
            this.phase = 'done';
            this.message += ` Stima finale: ${num((r.a + r.b) / 2)}, con errore al massimo ${num((r.b - r.a) / 2)}. ${t.note}`;
            this.solved(state, t.id);
        }
    },

    plot(x0, y0, w, h, t) {
        const R = this.R,
            pad = 8,
            X = v => x0 + pad + ((v - t.a) / (t.b - t.a)) * (w - 2 * pad),
            pts = [];
        for (let i = 0; i <= 120; i++) {
            const v = t.a + ((t.b - t.a) * i) / 120,
                y = t.f(v);
            pts.push({ v, y: Number.isFinite(y) && Math.abs(y) < 1e6 ? y : null });
        }
        const ys = pts.filter(p => p.y !== null).map(p => p.y),
            lo = Math.max(Math.min(0, ...ys), -3),
            hi = Math.min(Math.max(0, ...ys), 3),
            Y = v => y0 + h - pad - ((clamp(v, lo, hi) - lo) / (hi - lo || 1)) * (h - 2 * pad);
        R.rect(X(this.ba), y0 + 2, Math.max(2, X(this.bb) - X(this.ba)), h - 4, color('#b6e36b', 0.16));
        R.line([x0 + pad, Y(0)], [x0 + w - pad, Y(0)], color('#9fb4b9', 0.6), 1);
        for (let i = 1; i < pts.length; i++) {
            const p = pts[i - 1],
                q = pts[i];
            if (p.y === null || q.y === null || (Math.sign(p.v) !== Math.sign(q.v) && t.id === 'reciproco')) continue;
            R.line([X(p.v), Y(p.y)], [X(q.v), Y(q.y)], palette.cyan, 2);
        }
        if (this.phase === 'halve') {
            const m = (this.ba + this.bb) / 2;
            R.line([X(m), y0 + 4], [X(m), y0 + h - 4], color('#e4c18b', 0.8), 1);
        }
        this.centre(formatNumber(t.a), x0 + pad + 10, y0 + h - pad - 12, 'micro', palette.muted);
        this.centre(formatNumber(t.b), x0 + w - pad - 10, y0 + h - pad - 12, 'micro', palette.muted);
    }
};
