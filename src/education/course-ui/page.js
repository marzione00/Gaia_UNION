/** The page of a unit: title, stages, levels, footer. */
import { escapeHtml } from '../../book/markdown.js';
import { avviso } from '../../lingua.js';
import { descriptor } from '../../models/curriculum.js';
import { formulaTeX } from '../../models/formule.js';
import { scaledText } from '../../navigation/text.js';
import { clamp } from '../../renderer/math.js';
import { html } from '../../ui/html.js';
import { displayText } from '../../ui/text-rows.js';
import { caseLabel, DISCIPLINE, DISCIPLINE_HEX, palette } from '../../ui/toolkit.js';
import { LEVELS } from '../course-engine.js';

export const pageMethods = {
    /** Le sei tappe della lezione: in fila, o strette attorno a quella aperta. */
    stageTabs(p) {
        const { n, w, gap, d, U, pad, r, R } = p;
        if (!n.stacked) {
            const sw = (w - gap * 5) / 6;
            d.steps.forEach((s, i) => {
                U.button(
                    'course-stage-' + i,
                    `${i + 1}  ${caseLabel(s.label)}`,
                    pad + i * (sw + gap),
                    n.stepY,
                    sw,
                    n.rh,
                    () => this.setStage(i),
                    { active: r.stage === i, aria: `${i + 1}. ${caseLabel(s.label)}` }
                );
            });
        } else {
            const act = `${r.stage + 1} · ${caseLabel(d.steps[r.stage].label)}`,
                aw = Math.min(w * 0.42, R.textWidth(act, 'mini') + 28),
                ow = (w - aw - gap * 5) / 5;
            let x = pad;
            d.steps.forEach((s, i) => {
                const bw = i === r.stage ? aw : ow;
                U.button(
                    'course-stage-' + i,
                    i === r.stage ? act : ow >= 58 ? `${i + 1} ${caseLabel(s.label).slice(0, 3)}.` : String(i + 1),
                    x,
                    n.stepY,
                    bw,
                    n.rh,
                    () => this.setStage(i),
                    { active: r.stage === i, aria: `${i + 1}. ${caseLabel(s.label)}` }
                );
                x += bw + gap;
            });
        }
    },

    /** Il livello della spiegazione e le viste dell'unità. */
    levelTabs(p) {
        const { n, U, pad, r, R, w, gap, d } = p;
        const levels = ['Base', 'Applica', 'Approfondisci'];
        if (!n.stacked) {
            levels.forEach((t, i) =>
                U.button('course-level-' + i, t, pad + i * 156, n.rowY, 150, 36, () => this.setLevel(LEVELS[i]), {
                    active: r.level === LEVELS[i]
                })
            );
            U.button(
                'course-view-lesson',
                'Lezione',
                R.w - pad - 226,
                n.rowY,
                110,
                36,
                () => {
                    this.view = 'lesson';
                    this.page = 0;
                },
                { active: this.view !== 'sources' }
            );
            U.button(
                'course-view-sources',
                'Fonti',
                R.w - pad - 110,
                n.rowY,
                110,
                36,
                () => {
                    this.view = 'sources';
                    this.page = 0;
                },
                { active: this.view === 'sources' }
            );
        } else {
            const lw = (w - gap * 2) / 3;
            levels.forEach((t, i) =>
                U.button(
                    'course-level-' + i,
                    t,
                    pad + i * (lw + gap),
                    n.levelY,
                    lw,
                    n.rh,
                    () => this.setLevel(LEVELS[i]),
                    { active: r.level === LEVELS[i] }
                )
            );
            const vw = (w - gap * 3) / 4;
            (d.activity
                ? ['Lezione', 'Attività', 'Esito', 'Fonti']
                : ['Lezione', 'Lab 3D', R.w < 360 ? 'Prove' : 'Esperimento', 'Fonti']
            ).forEach((t, i) => {
                const v = ['lesson', 'lab', 'controls', 'sources'][i];
                U.button(
                    'course-view-' + v,
                    t,
                    pad + i * (vw + gap),
                    n.viewY,
                    vw,
                    n.rh,
                    () => {
                        this.view = v;
                        this.page = 0;
                    },
                    { active: this.view === v }
                );
            });
        }
    },

    /** In basso: l'unità precedente, il catalogo, il diario, l'unità seguente. */
    unitFooter(p) {
        const { n, w, U, pad } = p;
        const fY = n.nav,
            bw = (w - 18) / 4,
            idx = this.bundle.courses.findIndex(d => d.id === this.id);
        U.button(
            'course-unit-prev',
            '◂ Unità',
            pad,
            fY,
            bw,
            n.navH,
            () => this.goUnit(this.bundle.courses[idx - 1].id),
            { disabled: idx === 0 }
        );
        U.button('course-catalogue', 'Catalogo', pad + bw + 6, fY, bw, n.navH, () => this.api.route('catalogue'));
        U.button('course-journal', 'Diario', pad + 2 * (bw + 6), fY, bw, n.navH, () => this.openJournal());
        U.button(
            'course-unit-next',
            'Unità ▸',
            pad + 3 * (bw + 6),
            fY,
            bw,
            n.navH,
            () => this.goUnit(this.bundle.courses[idx + 1].id),
            { disabled: idx === this.bundle.courses.length - 1 }
        );

        return fY;
    },

    drawUI(U, state) {
        this.select(this.api.currentUnit?.() || this.id);
        const R = this.R,
            d = this.definition,
            r = this.record,
            l = this.layout(),
            n = l.nav,
            pad = n.pad,
            accent = DISCIPLINE[d.sector],
            w = R.w - pad * 2;
        const code = this.id.replace(/^(math|physics|chemistry|biology)-/, '').toUpperCase(),
            kind = d.activity
                ? 'attività'
                : d.editorialStatus === 'hand-written-draft'
                  ? 'laboratorio'
                  : 'nucleo guidato';
        let crumb = `${['Matematica', 'Fisica', 'Chimica', 'Biologia'][d.sector]} · ${code} · unità con ${kind}`;
        if (R.textWidth(crumb.toUpperCase(), 'micro', 0.7) > w)
            crumb = `${['Mat', 'Fis', 'Chi', 'Bio'][d.sector]} · ${code} · ${kind}`;
        if (avviso(d)) {
            const u = ' · testo in italiano';
            if (R.textWidth((crumb + u).toUpperCase(), 'micro', 0.7) <= w) crumb += u;
        }
        U.tag(crumb, pad, 104, accent);
        if (this.focusReading) {
            const rect = { x: pad, y: 130, w, h: R.h - 180 };
            U.panel(rect.x, rect.y, rect.w, rect.h, accent, 0.98);
            if (this.view === 'sources') this.sourcesUI(U, rect);
            else if (r.stage === 4) this.quizUI(U, rect);
            else
                this.readingUI(
                    U,
                    d.steps[r.stage].text[r.level],
                    rect,
                    `${r.stage + 1}. ${d.steps[r.stage].title}`,
                    0,
                    r.stage === 1 && !d.activity
                );
            return;
        }
        const big = !n.stacked;
        U.wrap(
            displayText(d.title),
            pad,
            124,
            w,
            palette.pale,
            big ? 32 : R.w < 600 ? 21 : 24,
            big ? 1 : 2,
            big ? 'head' : R.w < 600 ? 'body' : 'sub'
        );
        const gap = n.stacked ? 4 : 6;
        // La pagina e le misure comuni alle sue parti.
        const p = { U, R, d, r, n, pad, w, gap };
        this.stageTabs(p);
        this.levelTabs(p);
        if (!l.stacked || ['lesson', 'sources'].includes(this.view)) {
            U.panel(l.left.x, l.left.y, l.left.w, l.left.h, accent, 0.97);
            if (this.view === 'sources') this.sourcesUI(U, l.left);
            else if (r.stage === 4) this.quizUI(U, l.left);
            else {
                const t = [...d.steps[r.stage].text[r.level]];
                if (avviso(d) && !r.stage) t.unshift(avviso(d));
                if (r.stage === 5)
                    t.push(
                        d.activity
                            ? `Autoverifica: ${this.summary.correct}/${this.summary.total}. Attività: ${this.summary.activity.solved}/${this.summary.activity.goal}. Diario di almeno 60 caratteri: ${this.summary.reflectionRecorded ? 'presente' : 'da scrivere'}. Per concludere usa Esito.`
                            : `Autoverifica: ${this.summary.correct}/${this.summary.total}. Due configurazioni distinte: ${this.summary.experiments ? 'sì' : 'no'}. Diario di almeno 60 caratteri: ${this.summary.reflectionRecorded ? 'presente' : 'da scrivere'}. Per concludere usa Esperimento, poi Esito.`
                    );
                this.readingUI(
                    U,
                    t,
                    l.left,
                    `${r.stage + 1}. ${d.steps[r.stage].title}`,
                    0,
                    r.stage === 1 && !d.activity
                );
            }
        }
        if (d.activity) {
            const a = this.activityState,
                rt = l.right;
            if (!l.stacked) {
                this.activity.draw(U, { x: rt.x, y: rt.y, w: rt.w, h: rt.h - 134 }, a, state.paused, d.activity);
                this.completionUI(U, { x: rt.x, y: rt.y + rt.h - 126, w: rt.w, h: 126 });
            } else if (this.view === 'lab') this.activity.draw(U, l.body, a, state.paused, d.activity);
            else if (this.view === 'controls') this.completionUI(U, l.controls);
        } else {
            if (!l.stacked || this.view === 'lab') this.graphUI(U, l, state);
            if (!l.stacked || this.view === 'controls') this.controlsUI(U, l.controls, state);
        }
        const fY = this.unitFooter(p);
        if (!this.store.persistent)
            this.txt(U, 'Solo sessione: esporta il diario prima di chiudere.', pad, fY - 17, 'micro', palette.amber);
    },

    readingUI(U, paragraphs, rect, heading, reserve = 0, formula = false) {
        const accent = DISCIPLINE[this.definition.sector],
            scale = this.R.readingScale || 1,
            x = rect.x + 16,
            w = rect.w - 32,
            top = rect.y + 14,
            rows = this.rows(paragraphs, w / scale).slice(),
            line = 25 * scale;
        const hh = this.rows([heading], w, 'mini').filter(Boolean).slice(0, 2);
        hh.forEach((s, i) => this.txt(U, s, x, top + i * 20, 'mini', accent));
        const y = top + hh.length * 20 + 12,
            bh = 32,
            by = rect.y + rect.h - bh - 10 - reserve,
            cap = Math.max(1, Math.floor((by - 6 - y) / line));
        // 3.1.0: il testo sta in un foglio che scorre, senza pagine, e la tappa «Capisci» apre con la relazione dell'unità
        // composta; dove i fogli sono spenti il testo resta disegnato a pagine.
        const fogli = this.api.fogli?.();
        if (fogli?.attivi) {
            const tex = formula ? formulaTeX(this.id) : null,
                tinta = DISCIPLINE_HEX[this.definition.sector],
                legge = tex
                    ? html`
                          <div class="legge">
                              <small>La relazione dell’unità</small>
                              <span class="f">$\\displaystyle ${tex}$</span>
                          </div>
                      `
                    : '';
            const chiave = [this.id, formula ? 1 : 0, heading, paragraphs.join('\n')].join('|');
            fogli.mostra(
                'lezione',
                { x, y, w: rect.w - 20, h: by - 8 - y },
                chiave,
                () => legge + paragraphs.map(t => `<p>${escapeHtml(t)}</p>`).join(''),
                {
                    classe: 'f-lezione',
                    scala: scale,
                    tinta,
                    etichetta: heading,
                    riserva: () =>
                        (tex
                            ? html`
                                  <div class="legge">
                                      <small>La relazione dell’unità</small>
                                      ${escapeHtml(displayText(descriptor(this.id).formula))}
                                  </div>
                              `
                            : '') + paragraphs.map(t => `<p>${escapeHtml(t)}</p>`).join('')
                }
            );
            U.button('course-focus', this.focusReading ? 'Riduci' : 'Espandi', x, by, 96, bh, () => {
                this.focusReading = !this.focusReading;
                this.page = 0;
            });
            return;
        }
        // Blank rows at the end never make a page of their own (1.105.0).
        while (rows.length && !rows.at(-1)) rows.pop();
        const pages = Math.max(1, Math.ceil(rows.length / cap));
        this.page = clamp(this.page, 0, pages - 1);
        rows.slice(this.page * cap, (this.page + 1) * cap).forEach((t, i) =>
            scaledText(this.R, displayText(t), x, y + i * line, 'body', palette.pale, scale)
        );
        U.button('course-focus', this.focusReading ? 'Riduci' : 'Espandi', x, by, 96, bh, () => {
            this.focusReading = !this.focusReading;
            this.page = 0;
        });
        if (pages > 1) {
            U.button('course-page-prev', '◂', rect.x + rect.w - 16 - 132, by, 40, bh, () => this.page--, {
                disabled: this.page === 0,
                aria: 'Pagina precedente'
            });
            this.txt(U, `${this.page + 1} / ${pages}`, rect.x + rect.w - 16 - 66, by + 9, 'micro', palette.muted, {
                align: 'center'
            });
            U.button('course-page-next', '▸', rect.x + rect.w - 16 - 40, by, 40, bh, () => this.page++, {
                disabled: this.page === pages - 1,
                aria: 'Pagina successiva'
            });
        }
    }
};
