/** The questions of the unit and what is left to finish. */
import { clamp, color } from '../../renderer/math.js';
import { DISCIPLINE, palette, theme } from '../../ui/toolkit.js';
import { completeCourse } from '../course-engine.js';
import { orderedOptions } from '../order.js';

export const quizMethods = {
    quizUI(U, rect) {
        const d = this.definition,
            r = this.record,
            total = d.questions.length;
        this.question = clamp(this.question, 0, total - 1);
        const q = d.questions[this.question],
            choice = r.answers[q.id],
            shown = orderedOptions(q),
            fb = shown.find(o => o.id === choice),
            accent = DISCIPLINE[d.sector],
            R = this.R;
        const x = rect.x + 16,
            w = rect.w - 32,
            bh = 32,
            ny = rect.y + rect.h - bh - 10,
            heading = `Domanda ${this.question + 1}/${total} · corrette ${this.summary.correct}`;
        U.button(
            'course-question-prev',
            '◂',
            x,
            ny,
            44,
            bh,
            () => {
                this.question--;
                this.feedback = false;
                this.page = 0;
            },
            { disabled: this.question === 0, aria: 'Domanda precedente' }
        );
        U.button(
            'course-feedback',
            this.feedback ? 'Rivedi le risposte' : 'Spiegazione',
            x + 50,
            ny,
            w - 100,
            bh,
            () => {
                this.feedback = !this.feedback;
                this.page = 0;
            },
            { disabled: !choice }
        );
        U.button(
            'course-question-next',
            '▸',
            x + w - 44,
            ny,
            44,
            bh,
            () => {
                this.question++;
                this.feedback = false;
                this.page = 0;
            },
            { disabled: this.question === total - 1, aria: 'Domanda successiva' }
        );
        if (this.feedback && fb) {
            const ok = choice === q.correct;
            this.readingUI(
                U,
                [q.prompt, `Risposta ${fb.letter}: ${fb.text}`, (ok ? 'Corretta. ' : 'Da rivedere. ') + fb.feedback],
                rect,
                heading,
                bh + 8
            );
            return;
        }
        const top = rect.y + 14,
            hh = this.rows([heading], w, 'mini').filter(Boolean).slice(0, 2),
            prompt = this.rows([q.prompt], w, 'body').filter(Boolean);
        const opt = shown.map(o => this.rows([o.text], w - 58, 'body').filter(Boolean)),
            optH = opt.map(rows => Math.max(46, rows.length * 23 + 22));
        let y = top + hh.length * 20 + 12;
        const need = prompt.length * 25 + 14 + optH.reduce((a, h) => a + h + 8, 0);
        if (need <= ny - 10 - y) {
            hh.forEach((t, i) => this.txt(U, t, x, top + i * 20, 'mini', accent));
            prompt.forEach((t, i) => this.txt(U, t, x, y + i * 25, 'body', palette.pale));
            y += prompt.length * 25 + 14;
            shown.forEach((o, i) => {
                const h = optH[i],
                    id = 'course-answer-' + o.id,
                    sel = choice === o.id,
                    right = o.id === q.correct,
                    hover = U.hover === id,
                    focus = U.focus === id;
                const mark = sel ? (right ? palette.lime : palette.red) : null;
                R.roundRect(
                    x,
                    y,
                    w,
                    h,
                    10,
                    sel ? color(right ? '#16382c' : '#3d1f22') : color(hover ? theme.hover : theme.raised),
                    mark
                );
                if (focus) R.roundRect(x - 3, y - 3, w + 6, h + 6, 12, color('#000000', 0), color('#ffffff', 0.85));
                R.roundRect(x + 10, y + (h - 28) / 2, 28, 28, 14, mark || color(theme.surface));
                this.txt(U, o.letter, x + 24, y + (h - 28) / 2 + 6, 'mini', sel ? color(theme.ink) : palette.pale, {
                    align: 'center'
                });
                opt[i].forEach((t, k) => this.txt(U, t, x + 48, y + 11 + k * 23, 'body', palette.pale));
                U.buttons.push({
                    id,
                    label: o.letter + '. ' + o.text,
                    x,
                    y,
                    w,
                    h,
                    action: () => this.answer(q.id, o.id),
                    disabled: false
                });
                y += h + 8;
            });
            return;
        }
        this.readingUI(U, [q.prompt, ...shown.map(o => `${o.letter}. ${o.text}`)], rect, heading, bh * 2 + 16);
        const n = shown.length,
            bw = (w - 6 * (n - 1)) / n,
            ay = ny - bh - 8;
        shown.forEach((o, i) => {
            U.button('course-answer-' + o.id, o.letter, x + i * (bw + 6), ay, bw, bh, () => this.answer(q.id, o.id), {
                active: choice === o.id,
                aria: o.letter + '. ' + o.text
            });
        });
    },

    completionUI(U, rect) {
        U.panel(rect.x, rect.y, rect.w, rect.h, DISCIPLINE[this.definition.sector], 0.97);
        const x = rect.x + 14,
            w = rect.w - 28,
            y = rect.y + 12,
            r = this.record,
            s = this.summary,
            bw = (w - 6) / 2,
            bh = 32;
        // 1.106.0: what is still missing, as a list of checks with ✓ and ×.
        const ok = v => (v ? '✓' : '×'),
            act = s.activity.solved >= s.activity.goal;
        this.txt(
            U,
            this.short(
                `Per concludere: ${ok(act)} attività ${s.activity.solved}/${s.activity.goal} · ${ok(s.correct === s.total)} quiz ${s.correct}/${s.total} · ${ok(s.reflectionRecorded)} diario · ${ok(r.acknowledgedLimits)} limiti`,
                w,
                'micro'
            ),
            x,
            y,
            'micro',
            s.eligible ? palette.lime : palette.amber
        );
        U.button(
            'course-ack',
            r.acknowledgedLimits ? '✓ Limiti riconosciuti' : 'Riconosco i limiti',
            x,
            y + 22,
            bw,
            bh,
            () => {
                r.acknowledgedLimits = !r.acknowledgedLimits;
                r.completedAt = null;
                this.save();
            },
            { active: r.acknowledgedLimits }
        );
        U.button(
            'course-complete',
            s.completed ? 'Percorso registrato' : 'Concludi il percorso',
            x + bw + 6,
            y + 22,
            bw,
            bh,
            () => {
                try {
                    completeCourse(this.definition, r, this.reflection);
                    this.save();
                    this.api.say('Percorso registrato: attività e autoverifica, non certificazione.');
                } catch (e) {
                    this.api.say(e.message);
                }
            },
            { disabled: !s.eligible, active: s.completed }
        );
        U.button('course-report', 'Scarica il rapporto', x, y + 60, bw, bh, () => this.exportReport(), {
            aria: 'Scarica il rapporto della missione in JSON, per il docente'
        });
        U.button('course-csv', 'Scarica i dati', x + bw + 6, y + 60, bw, bh, () => this.exportCSV(), {
            aria: 'Scarica le risposte e le misure in CSV, per il docente'
        });
        if (rect.h >= 124)
            this.txt(
                U,
                this.short('Limiti: leggili nella tappa Interpreta. Diario: almeno 60 caratteri.', w, 'micro'),
                x,
                y + 100,
                'micro',
                palette.muted
            );
    }
};
