/** The laboratory: graph, parameters, comparison, outcome. */
import { escapeHtml } from '../../book/markdown.js';
import { defaults, descriptor, probePoints, value } from '../../models/curriculum.js';
import { formulaTeX } from '../../models/formule.js';
import { clamp, color } from '../../renderer/math.js';
import { displayText } from '../../ui/text-rows.js';
import { DISCIPLINE, palette, theme } from '../../ui/toolkit.js';
import { completeCourse, experimentResult, predictCourse, PREDICTIONS } from '../course-engine.js';
import { formatNumber as num, SCHEMATIC_KINDS } from '../course-scene.js';

const names = { increases: 'CRESCE', decreases: 'DIMINUISCE', constant: 'UGUALE', undefined: 'NON DEFINITO' };

export const labMethods = {
    graphUI(U, l, state) {
        const r = l.plot,
            m = descriptor(this.id),
            y = value(this.id, this.time, this.record.parameters),
            hasSchema = SCHEMATIC_KINDS.has(m.kind),
            u = x => (x === '1' ? '' : ' ' + x);
        this.R.roundRect(r.x, r.y, r.w, r.h, 14, color('#000000', 0), color(theme.line, 0.9));
        this.txt(
            U,
            this.short(m.yLabel + ' [' + m.yUnit + ']', r.w - 28, 'mini'),
            r.x + 14,
            r.y + 12,
            'mini',
            palette.cyan
        );
        this.txt(
            U,
            this.short('in funzione di: ' + m.xLabel + ' [' + m.xUnit + ']', r.w - 28, 'micro'),
            r.x + 14,
            r.y + 32,
            'micro',
            palette.muted
        );
        const narrow = r.w < 360,
            gw = narrow ? 78 : 92,
            sw = narrow ? 92 : 110,
            rw = narrow ? 34 : 38;
        U.button('course-graph-mode', 'Grafico', r.x + 14, r.y + 50, gw, 30, () => (this.mode = 'graph'), {
            active: this.mode === 'graph'
        });
        if (hasSchema)
            U.button('course-schema-mode', 'Schema 3D', r.x + 20 + gw, r.y + 50, sw, 30, () => (this.mode = 'schema'), {
                active: this.mode === 'schema'
            });
        U.button('course-rotate-left', '◂', r.x + r.w - 14 - 2 * rw - 6, r.y + 50, rw, 30, () => (state.yaw -= 0.2), {
            aria: 'Ruota a sinistra'
        });
        U.button('course-rotate-right', '▸', r.x + r.w - 14 - rw, r.y + 50, rw, 30, () => (state.yaw += 0.2), {
            aria: 'Ruota a destra'
        });
        this.scene.drawLabels(U);
        const by = l.graph.y + l.graph.h + 8;
        this.txt(
            U,
            this.short(
                `${m.xLabel} ${num(this.time)}${u(m.xUnit)} · ${m.yLabel} ${num(y)}${u(m.yUnit)}`,
                r.w - 28,
                'micro'
            ),
            r.x + 14,
            by,
            'micro',
            palette.lime
        );
        const caption =
            this.mode === 'schema'
                ? this.scene.schematic?.caption || 'Schema illustrativo.'
                : `Linea azzurra: valori attuali. Linea ambra: configurazione A salvata.${m.discrete ? ' I valori sono calcolati solo nei punti interi.' : ''}`;
        const lines = this.rows([caption], r.w - 28, 'micro')
            .filter(Boolean)
            .slice(0, l.stacked && r.h < 250 ? 1 : 2);
        lines.forEach((s, i) => this.txt(U, s, r.x + 14, by + 19 + i * 17, 'micro', palette.muted));
    },

    /** La formula in basso, come la scrive il libro, e il pulsante che ripristina i valori. */
    formulaUI(p, state) {
        const { rect, x, w, m, U, bh } = p;
        if (rect.h >= 235) {
            const fg = this.api.fogli?.(),
                tex = formulaTeX(this.id);
            if (fg?.attivi && tex && rect.h >= 300)
                fg.mostra(
                    'formula',
                    { x, y: rect.y + rect.h - 112, w, h: 62 },
                    this.id,
                    () => `<span class="f">$\\displaystyle ${tex}$</span>`,
                    {
                        classe: 'f-formula',
                        scala: this.R.readingScale || 1,
                        etichetta: m.formula,
                        riserva: () => escapeHtml(displayText(m.formula))
                    }
                );
            else this.txt(U, this.short(m.formula, w - 130, 'micro'), x, rect.y + rect.h - 34, 'micro', palette.lime);
            U.button('course-reset', 'Ripristina', x + w - 116, rect.y + rect.h - 42, 116, bh, () => {
                this.setParameters(defaults(this.id));
                this.time = m.fixture[0];
                state.yaw = 0;
                state.pitch = 0.45;
            });
        }
    },

    /** Un comando per ogni parametro del modello, con i pulsanti per aumentarlo e diminuirlo. */
    parameterUI(p, sy, narrow) {
        const { m, U, w, x, r, u, bh } = p;
        m.controls.forEach((c, i) => {
            const yy = sy + 52 + i * (narrow ? 60 : 44),
                by = narrow ? yy + 20 : yy;
            this.txt(
                U,
                narrow ? this.short(c.label, w, 'mini') : this.short(c.label, w - 210, 'micro'),
                x,
                narrow ? yy : yy + 9,
                narrow ? 'mini' : 'micro',
                narrow ? palette.pale : palette.muted
            );
            this.txt(
                U,
                num(r.parameters[c.key]) + u(c.unit),
                x + w - 92,
                by + 8,
                'mini',
                narrow ? palette.cyan : palette.pale,
                { align: 'right' }
            );
            for (const [j, dir] of [-1, 1].entries()) {
                const xx = x + w - 82 + j * 44;
                U.button(
                    'course-param-' + c.key + '-' + dir,
                    dir < 0 ? '−' : '+',
                    xx,
                    by,
                    38,
                    bh,
                    () => {
                        const v = clamp(Number((r.parameters[c.key] + dir * c.step).toPrecision(12)), c.min, c.max);
                        this.setParameters({ [c.key]: v });
                    },
                    {
                        disabled: dir < 0 ? r.parameters[c.key] <= c.min : r.parameters[c.key] >= c.max,
                        aria: (dir < 0 ? 'Diminuisci ' : 'Aumenta ') + c.label
                    }
                );
            }
        });
    },

    /** La scheda «Regola»: la variabile indipendente e i parametri del modello. */
    ruleUI(p) {
        const { w, rect, m, y, U, x } = p;
        // In a narrow panel each parameter takes two lines: the name above, value and buttons below.
        const narrow = w < 320 && rect.h >= 176 + m.controls.length * 60,
            full = m.xLabel + ' [' + m.xUnit + ']',
            wrap =
                this.R.textWidth(displayText(full), 'mini') > w - 110 &&
                rect.h >= 194 + m.controls.length * (narrow ? 60 : 44),
            head = wrap
                ? this.rows([full], w - 60, 'mini')
                      .filter(Boolean)
                      .slice(0, 2)
                : [this.short(full, w - 110, 'mini')],
            sy = y + 44 + 18 * (head.length - 1);
        U.slider(
            'course-x',
            '',
            x,
            sy,
            w,
            this.time,
            m.domain[0],
            m.domain[1],
            m.discrete ? 1 : (m.domain[1] - m.domain[0]) / 200,
            v => (this.time = clamp(m.discrete ? Math.round(v) : v, ...m.domain)),
            num
        );
        head.forEach((t, i) => this.txt(U, t, x, y + 44 + 18 * i, 'mini', palette.cyan));
        U.buttons.at(-1).label = full;
        this.parameterUI(p, sy, narrow);
    },

    /** La scheda «A / B»: la previsione e le due misure da confrontare. */
    compareUI(p) {
        const { w, U, x, y, bh, r, rect } = p;
        // 1.107.0: the prompt names the quantities of the model and says that B needs a parameter changed in «Regola».
        const probes = probePoints(this.id),
            m = descriptor(this.id),
            xu = m.xUnit === '1' ? '' : ' ' + m.xUnit,
            low = t => (/^[A-ZÀ-Ý][a-zà-ÿ]/.test(t) ? t[0].toLowerCase() + t.slice(1) : t);
        this.rows(
            [
                `Prevedi come cambia ${low(m.yLabel)} quando ${low(m.xLabel)} passa da ${num(probes[0])}${xu} a ${num(probes[1])}${xu}. Salva A; poi cambia un parametro in «Regola», prevedi di nuovo e salva B.`
            ],
            w,
            'micro'
        )
            .filter(Boolean)
            .slice(0, 2)
            .forEach((t, i) => this.txt(U, t, x, y + 37 + i * 16, 'micro', palette.pale));
        const bw = (w - 6) / 2;
        PREDICTIONS.forEach((p, i) =>
            U.button(
                'course-predict-' + p,
                names[p],
                x + (i % 2) * (bw + 6),
                y + 72 + Math.floor(i / 2) * 38,
                bw,
                bh,
                () => {
                    predictCourse(this.id, r, p);
                    this.save();
                },
                { active: r.prediction?.choice === p }
            )
        );
        ['A', 'B'].forEach((s, i) =>
            U.button(
                'course-capture-' + s,
                `Salva ${s}${r.snapshots[s] ? ' ✓' : ''}`,
                x + i * (bw + 6),
                y + 150,
                bw,
                34,
                () => this.capture(s),
                { disabled: !r.prediction }
            )
        );
        if (rect.h >= 232) {
            const results = ['A', 'B'].map(s => {
                const q = experimentResult(this.id, r.snapshots[s]);
                return q
                    ? `${s}: ${q.points.map(p => num(p.y)).join(' → ')}; previsione ${q.predictionCorrect ? 'giusta' : 'da rivedere'}`
                    : `${s}: da registrare`;
            });
            results.forEach((t, i) =>
                this.txt(U, this.short(t, w, 'micro'), x, y + 194 + i * 18, 'micro', palette.muted)
            );
        }
    },

    /** La scheda «Esito»: che cosa manca, i limiti, la conclusione e i file da scaricare. */
    outcomeUI(p) {
        const { w, U, r, x, y, bh, rect } = p;
        const s = this.summary,
            bw = (w - 6) / 2;
        const ok = v => (v ? '✓' : '×');
        this.txt(
            U,
            this.short(
                `Per concludere: ${ok(s.experiments)} A e B · ${ok(s.correct === s.total)} quiz ${s.correct}/${s.total} · ${ok(s.reflectionRecorded)} diario · ${ok(r.acknowledgedLimits)} limiti`,
                w,
                'micro'
            ),
            x,
            y + 50,
            'micro',
            s.eligible ? palette.lime : palette.amber
        );
        U.button(
            'course-ack',
            r.acknowledgedLimits ? '✓ Limiti riconosciuti' : 'Riconosco i limiti',
            x,
            y + 72,
            w,
            34,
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
            x,
            y + 112,
            w,
            34,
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
        U.button('course-report', 'Scarica il rapporto', x, y + 154, bw, bh, () => this.exportReport(), {
            aria: 'Scarica il rapporto della missione in JSON, per il docente'
        });
        U.button('course-csv', 'Scarica i dati', x + bw + 6, y + 154, bw, bh, () => this.exportCSV(), {
            aria: 'Scarica le risposte e le misure in CSV, per il docente'
        });
        if (rect.h >= 216)
            this.rows(
                [
                    'Limiti: leggi nella tappa Interpreta che cosa il modello lascia fuori. Diario: almeno 60 caratteri, senza valutazione automatica.'
                ],
                w,
                'micro'
            )
                .filter(Boolean)
                .slice(0, rect.h >= 236 ? 2 : 1)
                .forEach((t, i) => this.txt(U, t, x, y + 196 + i * 18, 'micro', palette.muted));
    },

    controlsUI(U, rect, state) {
        U.panel(rect.x, rect.y, rect.w, rect.h, DISCIPLINE[this.definition.sector], 0.97);
        const x = rect.x + 14,
            w = rect.w - 28,
            y = rect.y + 10,
            r = this.record,
            m = descriptor(this.id),
            tabW = (w - 12) / 3,
            bh = 32,
            u = x => (x === '1' ? '' : ' ' + x);
        // Il pannello e le misure comuni alle sue tre schede.
        const p = { U, rect, x, w, y, r, m, bh, u };
        ['Regola', 'A / B', 'Esito'].forEach((t, i) =>
            U.button(
                'course-control-tab-' + i,
                t,
                x + i * (tabW + 6),
                y,
                tabW,
                bh,
                () => {
                    this.controlTab = i;
                },
                { active: this.controlTab === i }
            )
        );
        if (this.controlTab === 0) {
            this.ruleUI(p);
            this.formulaUI(p, state);
        } else if (this.controlTab === 1) {
            this.compareUI(p);
        } else {
            this.outcomeUI(p);
        }
    }
};
