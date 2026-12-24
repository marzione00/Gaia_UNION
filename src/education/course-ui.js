import { escapeHtml } from '../book/markdown.js';
import { docOf, DOCUMENTS } from '../documents.js';
import { avviso } from '../lingua.js';
import { defaults, descriptor, parameterKey, probePoints, samples, value } from '../models/curriculum.js';
import { formulaTeX } from '../models/formule.js';
import { scaledText } from '../navigation/text.js';
import { clamp, color } from '../renderer.js';
import { html } from '../ui/html.js';
import { caseLabel, DISCIPLINE, DISCIPLINE_HEX, palette, theme } from '../ui/toolkit.js';
import { freshActivity } from './activities.js';
import { ActivityUI } from './activity-ui.js';
import {
    answerCourse,
    captureCourse,
    changeCourseParameters,
    completeCourse,
    courseProgress,
    experimentResult,
    freshCourse,
    LEVELS,
    predictCourse,
    PREDICTIONS,
    validateBundle
} from './course-engine.js';
import { CourseScene, formatNumber as num, SCHEMATIC_KINDS } from './course-scene.js';
import { orderedOptions } from './order.js';
const names = { increases: 'CRESCE', decreases: 'DIMINUISCE', constant: 'UGUALE', undefined: 'NON DEFINITO' };
/** Existing glyph atlas only: explicit fallbacks for the few characters it lacks, never missing squares.
 * Superscripts ⁰ to ⁹ with ⁺ and ⁻, σ, ′ and ⇌ are in the atlas since 1.9.0. */
export function displayText(s) {
    return String(s).replace(
        /[Åâôˣℏ∫]/g,
        c => ({ Å: 'angstrom', â: 'a', ô: 'o', ˣ: '^x', ℏ: 'h/(2pi)', '∫': 'integrale ' })[c]
    );
}
export function fittedRows(R, paragraphs, width, style = 'body') {
    const rows = [];
    for (const para of paragraphs) {
        let line = '';
        for (const word of displayText(para).split(/\s+/)) {
            if (R.textWidth(word, style) > width) {
                if (line) rows.push(line);
                let chunk = '';
                for (const ch of word) {
                    if (chunk && R.textWidth(chunk + ch, style) > width) {
                        rows.push(chunk);
                        chunk = '';
                    }
                    chunk += ch;
                }
                line = chunk;
                continue;
            }
            const next = line ? line + ' ' + word : word;
            if (line && R.textWidth(next, style) > width) {
                rows.push(line);
                line = word;
            } else line = next;
        }
        if (line) rows.push(line);
        rows.push('');
    }
    return rows;
}
export class CourseUI {
    constructor(R, store, bundle, api) {
        this.R = R;
        this.store = store;
        this.bundle = validateBundle(bundle);
        this.byId = new Map(bundle.courses.map(d => [d.id, d]));
        this.api = api;
        this.scene = new CourseScene(R);
        this.id = 'math-c08';
        this.page = 0;
        this.question = 0;
        this.feedback = false;
        this.view = 'lesson';
        this.controlTab = 0;
        this.sourceIndex = 0;
        this.time = descriptor(this.id).fixture[0];
        this.mode = 'graph';
        this.rowCache = new Map();
        this.focusReading = false;
        this.pathIndex = 0;
        this.pathPage = 0;
        this.activity = new ActivityUI(R, { say: t => this.api.say(t), save: () => this.save() });
    }
    select(id) {
        if (!this.byId.has(id)) throw Error('Percorso non disponibile: ' + id);
        if (this.id === id) return;
        this.id = id;
        this.page = 0;
        this.question = 0;
        this.feedback = false;
        this.view = 'lesson';
        this.controlTab = 0;
        this.sourceIndex = 0;
        this.time = descriptor(id).fixture[0];
        this.mode = 'graph';
        this.scene.dispose();
        this.rowCache.clear();
        this.focusReading = false;
        this.activity.reset();
    }
    get definition() {
        return this.byId.get(this.id);
    }
    get record() {
        this.store.data.courses ||= {};
        return (this.store.data.courses[this.id] ||= freshCourse(this.id));
    }
    get activityState() {
        const d = this.definition;
        if (!d.activity) return null;
        const r = this.record;
        if (!r.activity || r.activity.kind !== d.activity.kind) r.activity = freshActivity(d.activity.kind);
        return r.activity;
    }
    get noteKey() {
        return 'course:' + this.id;
    }
    get reflection() {
        return this.store.data.notes[this.noteKey] || '';
    }
    get summary() {
        return courseProgress(this.definition, this.record, this.reflection);
    }
    save() {
        this.store.save();
    }
    setStage(n) {
        this.focusReading = false;
        this.record.stage = clamp(n, 0, 5);
        this.page = 0;
        this.feedback = false;
        this.view = 'lesson';
        this.save();
    }
    setLevel(l) {
        if (LEVELS.includes(l)) {
            this.record.level = l;
            this.page = 0;
            this.save();
        }
    }
    setParameters(patch) {
        changeCourseParameters(this.id, this.record, patch);
        this.save();
    }
    capture(slot) {
        try {
            const r = captureCourse(this.id, this.record, slot);
            this.save();
            const s = this.record.snapshots,
                same = s.A && s.B && parameterKey(this.id, s.A.parameters) === parameterKey(this.id, s.B.parameters);
            // 1.107.0: A and B with the same parameters do not count as two experiments: the message says what to change.
            this.api.say(
                `${slot} registrato. Previsione ${r.predictionCorrect ? 'confermata' : 'da rivedere'} nei due punti scelti.${same ? ' A e B hanno gli stessi parametri: cambia un parametro in «Regola» e salva di nuovo B.' : ''}`
            );
        } catch (e) {
            this.api.say(e.message);
        }
    }
    answer(id, choice) {
        answerCourse(this.definition, this.record, id, choice);
        this.feedback = true;
        this.page = 0;
        this.save();
    }
    openJournal() {
        this.api.route('journal', { journalTab: this.noteKey });
        this.api.say(
            'Scrivi previsione, parametri, risultati e limiti: almeno 60 caratteri per registrare la riflessione.'
        );
    }
    goUnit(id) {
        this.api.openCourse(id);
    }
    exportReport() {
        const r = this.record,
            d = this.definition;
        this.api.download('GAIA_' + this.id + '_rapporto.json', {
            schemaVersion: 1,
            unitId: this.id,
            version: d.version,
            modelId: d.modelId,
            exportedAt: new Date().toISOString(),
            formula: descriptor(this.id).formula,
            parameters: { ...r.parameters },
            ...(d.activity
                ? { activity: { kind: d.activity.kind, solved: [...(r.activity?.solved || [])] } }
                : {
                      experiments: Object.fromEntries(
                          ['A', 'B'].map(s => [s, experimentResult(this.id, r.snapshots[s])])
                      )
                  }),
            answers: { ...r.answers },
            attempts: { ...r.attempts },
            reflection: this.reflection,
            progress: this.summary,
            scope: d.scope,
            editorialStatus: d.editorialStatus,
            narrativeStatus: d.narrativeStatus
        });
    }
    exportCSV() {
        if (this.definition.activity) {
            const a = this.activityState;
            this.api.download(
                'GAIA_' + this.id + '_attivita.csv',
                ['attività,elemento risolto', ...a.solved.map(id => `${a.kind},${id}`)].join('\n'),
                'text/csv;charset=utf-8'
            );
            return;
        }
        const m = descriptor(this.id),
            rows = [
                `x [${m.xUnit}],y [${m.yUnit}]`,
                ...samples(this.id, this.record.parameters, 401).map(p => `${p.x},${p.y === null ? '' : p.y}`)
            ];
        this.api.download('GAIA_' + this.id + '_campioni.csv', rows.join('\n'), 'text/csv;charset=utf-8');
    }
    /** Vertical rhythm of the unit screen: desktop, stacked (narrow or short) and compact (height under 700). */
    // 1.107.0: from 760 pixels of height a unit with a model keeps graph and controls side by side (laptops of 768 and
    // 800 pixels used to get tabs, with the controls in one and the graph in another). A unit with an activity keeps
    // the tabs below 820 pixels, where the activity has the whole height.
    navMetrics() {
        const R = this.R,
            stacked = R.w < 1050 || R.h < (this.definition?.activity ? 820 : 760),
            compact = R.h < 700,
            pad = R.w < 500 ? 14 : 24,
            rh = compact ? 32 : stacked ? 38 : 40,
            gap = compact ? 5 : 8;
        if (!stacked)
            return {
                stacked,
                compact,
                pad,
                rh,
                gap,
                stepY: 168,
                rowY: 168 + rh + gap,
                top: 168 + rh + gap + 36 + 14,
                nav: R.h - 82,
                navH: 40
            };
        const stepY = compact ? 166 : 176,
            levelY = stepY + rh + gap,
            viewY = levelY + rh + gap;
        return {
            stacked,
            compact,
            pad,
            rh,
            gap,
            stepY,
            levelY,
            viewY,
            top: viewY + rh + (compact ? 8 : 12),
            nav: compact ? R.h - 78 : R.h - 82,
            navH: compact ? 34 : 40
        };
    }
    layout() {
        const R = this.R,
            nav = this.navMetrics(),
            stacked = nav.stacked,
            pad = nav.pad,
            top = nav.top,
            bottom = R.h - 100,
            body = { x: pad, y: top, w: R.w - pad * 2, h: Math.max(130, bottom - top) };
        if (stacked)
            return {
                nav,
                stacked,
                body,
                left: body,
                right: body,
                plot: body,
                graph: { x: body.x + 6, y: body.y + 86, w: body.w - 12, h: Math.max(60, body.h - 150) },
                controls: body
            };
        const left = { ...body, w: Math.min(540, body.w * 0.4) },
            right = { x: body.x + left.w + 18, y: top, w: body.w - left.w - 18, h: body.h };
        // A wide column puts the controls beside the graph, so the plot keeps the full height;
        // a narrower one stacks them below it.
        let plot, controls;
        if (right.w >= 640) {
            const cw = clamp(right.w * 0.42, 300, 380);
            controls = { x: right.x + right.w - cw, y: right.y, w: cw, h: right.h };
            plot = { x: right.x, y: right.y, w: right.w - cw - 14, h: right.h };
        } else {
            const ch = 262;
            controls = { x: right.x, y: right.y + right.h - ch, w: right.w, h: ch };
            plot = { x: right.x, y: right.y, w: right.w, h: right.h - ch - 12 };
        }
        const graph = { x: plot.x + 6, y: plot.y + 86, w: plot.w - 12, h: Math.max(80, plot.h - 158) };
        return { nav, stacked, body, left, right, plot, graph, controls };
    }
    draw3D(state) {
        if (state.scene !== 'mission' || this.focusReading) {
            this.scene.rect = null;
            return;
        }
        this.select(this.api.currentUnit?.() || this.id);
        if (this.definition.activity) {
            this.scene.rect = null;
            return;
        }
        const l = this.layout();
        if (!l.stacked || this.view === 'lab')
            this.scene.draw(
                l.graph,
                this.id,
                this.record.parameters,
                this.record.snapshots.A?.parameters || null,
                this.time,
                state,
                this.mode
            );
        else this.scene.rect = null;
    }
    rows(text, width, style = 'body') {
        const key = JSON.stringify([text, width, style]);
        if (!this.rowCache.has(key)) {
            if (this.rowCache.size > 32) this.rowCache.clear();
            this.rowCache.set(key, fittedRows(this.R, text, width, style));
        }
        return this.rowCache.get(key);
    }
    txt(U, t, x, y, style = 'body', color = palette.pale, options = {}) {
        U.text(displayText(t), x, y, style, color, options);
    }
    short(t, width, style = 'micro') {
        t = displayText(t);
        while (t.length && this.R.textWidth(t, style) > width) t = t.slice(0, -1);
        return t;
    }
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
    }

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
    }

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
    }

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
    }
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
                () =>
                    legge +
                    paragraphs
                        .map(
                            t => html`
                                <p>${escapeHtml(t)}</p>
                            `
                        )
                        .join(''),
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
                            : '') +
                        paragraphs
                            .map(
                                t => html`
                                    <p>${escapeHtml(t)}</p>
                                `
                            )
                            .join('')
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
    }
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
    }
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
                    () => html`
                        <span class="f">$\\displaystyle ${tex}$</span>
                    `,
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
    }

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
    }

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
    }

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
    }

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
    }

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
    sourcesUI(U, rect) {
        const d = this.definition,
            list = [
                ...d.sources.map(id => this.bundle.sources.find(s => s.id === id)),
                ...(this.id === 'math-c08'
                    ? [{ id: 'pilot', title: 'Missione pilota: Il segnale di Simbiosi', route: 'pilot' }]
                    : [])
            ];
        this.sourceIndex = clamp(this.sourceIndex, 0, list.length - 1);
        const s = list[this.sourceIndex];
        // 1.106.0: the editorial state of the text is for the teacher's documents, not for the student's page.
        const paragraphs = [
            d.editorialStatus === 'hand-written-draft'
                ? `Copertura: ${d.scope}.`
                : `Copertura: ${d.scope}. È un nucleo guidato: per lo studio completo usa anche il capitolo del libro o la dispensa.`,
            ...d.objectives,
            ...d.glossary.map(g => g.term + ': ' + g.definition),
            `Riferimento di approfondimento ${this.sourceIndex + 1}/${list.length}: ${s.title}. ${s.route ? 'Il collegamento apre la missione pilota locale.' : 'Il collegamento apre un sito esterno; nessun testo o immagine è scaricato durante l’uso del laboratorio.'}`,
            `Prerequisiti consigliati: ${d.prerequisites.join(', ') || 'nessuno'}. Collegamento: ${d.connections.join(', ')}.`,
            ...(d.originalSource
                ? [
                      `Dispensa originale: ${DOCUMENTS[docOf(d.originalSource)].title}${d.originalSource.sections ? ', sezioni ' + d.originalSource.sections : ''}, pagine stampate ${d.originalSource.printedPages[0]}-${d.originalSource.printedPages[1]}. Il pulsante «Dispensa PDF» la apre alla prima pagina.`
                  ]
                : [])
        ];
        // 1.107.0: a unit with a laboratory of the site (labIds of the catalogue) leads to it.
        const labs = this.api.labsOf?.(this.id) || [],
            reserve = labs.length ? 124 : 84;
        this.readingUI(U, paragraphs, rect, 'Fonti, obiettivi e glossario', reserve);
        const x = rect.x + 16,
            w = rect.w - 32,
            y = rect.y + rect.h - reserve,
            bw = (w - 6) / 2,
            bh = 32;
        U.button(
            'course-source-prev',
            '◂ Fonte',
            x,
            y,
            84,
            bh,
            () => {
                this.sourceIndex--;
                this.page = 0;
            },
            { disabled: this.sourceIndex === 0 }
        );
        U.button('course-source-open', 'Apri', x + 90, y, w - 180, bh, () =>
            s.route ? this.api.route(s.route) : this.api.openExternal(s.url)
        );
        U.button(
            'course-source-next',
            'Fonte ▸',
            x + w - 84,
            y,
            84,
            bh,
            () => {
                this.sourceIndex++;
                this.page = 0;
            },
            { disabled: this.sourceIndex === list.length - 1 }
        );
        U.button('course-original', d.originalSource ? 'Dispensa PDF' : 'Testo locale', x, y + 40, bw, bh, () =>
            d.originalSource
                ? this.api.openPDF(d.originalSource.pdfPages[0], docOf(d.originalSource))
                : this.api.download(
                      'GAIA_' + this.id + '_testo.txt',
                      d.steps.map(s => s.title + '\n' + s.text[rLevel(this.record)].join('\n\n')).join('\n\n'),
                      'text/plain;charset=utf-8'
                  )
        );
        U.button('course-connection', 'Unità collegata', x + bw + 6, y + 40, bw, bh, () =>
            this.goUnit(d.connections[0])
        );
        labs.forEach((id, i) => {
            const lw = (w - 6 * (labs.length - 1)) / labs.length;
            U.button(
                'course-lab-' + id,
                labs.length > 1 ? this.api.labName(id) : 'Apri il laboratorio «' + this.api.labName(id) + '»',
                x + i * (lw + 6),
                y + 80,
                lw,
                bh,
                () => this.api.openLab(id),
                { aria: 'Apri il laboratorio ' + this.api.labName(id) }
            );
        });
    }
    /** The paths of the units (page PERCORSI): below the choice between the paths of the units and the thematic ones
     * (src/app.js, 1.92.0), from `top`; on short screens without the heading. */
    drawPathsUI(U, state, top = 104) {
        const R = this.R,
            pad = R.w < 500 ? 14 : 24,
            paths = this.bundle.paths,
            ww = R.w - pad * 2,
            compact = R.h < 600;
        this.pathIndex = clamp(this.pathIndex, 0, paths.length - 1);
        const path = paths[this.pathIndex];
        if (!compact) {
            U.tag('Le unità in sequenza · navigazione libera', pad, top, palette.lime);
            this.txt(U, 'Percorsi delle unità', pad, top + 24, R.w < 500 ? 'sub' : 'head', palette.pale);
        }
        // On short and wide screens (a phone held across) the seven paths share one row.
        const one = compact && R.w >= 640,
            ys = compact ? top : top + 70,
            yc = one ? ys : ys + 40,
            yl = one ? ys + 44 : ys + 85,
            y0 = one ? ys + 72 : ys + 118;
        const cw = one ? (ww - 30) / 7 : (ww - 15) / 4;
        ['MATEMATICA', 'FISICA', 'CHIMICA', 'BIOLOGIA'].forEach((name, i) =>
            U.button(
                'path-select-' + i,
                R.w < 400 || one ? ['MAT', 'FIS', 'CHI', 'BIO'][i] : name,
                pad + i * (cw + 5),
                ys,
                cw,
                34,
                () => {
                    this.pathIndex = i;
                    this.pathPage = 0;
                },
                { active: this.pathIndex === i }
            )
        );
        const tw = one ? cw : (ww - 10) / 3,
            tx = one ? pad + 4 * (cw + 5) : pad;
        ['CLIMA', 'MATERIA', 'POPOLAZIONI'].forEach((name, j) => {
            const i = j + 4;
            U.button(
                'path-select-' + i,
                name,
                tx + j * (tw + 5),
                yc,
                tw,
                34,
                () => {
                    this.pathIndex = i;
                    this.pathPage = 0;
                },
                { active: this.pathIndex === i }
            );
        });
        const complete = path.units.filter(id => {
            const r = this.store.data.courses?.[id];
            return r && courseProgress(this.byId.get(id), r, this.store.data.notes['course:' + id] || '').completed;
        }).length;
        this.txt(
            U,
            this.short(path.title + ' · ' + complete + ' di ' + path.units.length + ' unità completate', ww, 'mini'),
            pad,
            yl,
            'mini',
            palette.lime
        );
        const rows = Math.max(1, Math.floor((R.h - 106 - y0) / 68)),
            pages = Math.max(1, Math.ceil(path.units.length / rows));
        this.pathPage = clamp(this.pathPage, 0, pages - 1);
        path.units.slice(this.pathPage * rows, (this.pathPage + 1) * rows).forEach((id, i) => {
            const d = this.byId.get(id),
                r = this.store.data.courses?.[id],
                y = y0 + i * 68,
                s = r ? courseProgress(d, r, this.store.data.notes['course:' + id] || '') : null;
            // 3.1.0: the units are the stops of a route: a line joins them, and the mark of each fills with what has been done.
            const cx = pad + 13,
                cy = y + 30,
                q = s ? (s.completed ? 1 : s.total ? (s.correct / s.total) * 0.8 + 0.1 : 0.1) : 0,
                first = this.pathPage * rows + i === 0,
                last = this.pathPage * rows + i === path.units.length - 1,
                bx = pad + 34,
                bw = ww - 34;
            if (!first) R.line([cx, y - 7], [cx, cy - 11], color(theme.line, 1), 2);
            if (!last) R.line([cx, cy + 11], [cx, y + 61], color(theme.line, 1), 2);
            R.roundRect(
                cx - 10,
                cy - 10,
                20,
                20,
                10,
                s?.completed ? palette.lime : color(theme.raised, 1),
                q ? palette.lime : color('#4a5c7c', 1)
            );
            if (s?.completed) this.txt(U, '✓', cx, cy - 8, 'mini', color(theme.ink), { align: 'center' });
            else if (q) R.roundRect(cx - 5, cy - 5, 10, 10, 5, palette.lime);
            U.button('path-unit-' + id, '', bx, y, bw, 61, () => this.goUnit(id), {
                aria: d.title + (s?.completed ? ' — percorso registrato' : '')
            });
            this.txt(U, this.short(d.title, bw - 28, 'mini'), bx + 14, y + 9, 'mini', palette.pale);
            this.txt(
                U,
                s?.completed ? 'Attività registrate' : s ? 'Autoverifica ' + s.correct + '/' + s.total : 'Da iniziare',
                bx + 14,
                y + 30,
                'micro',
                s?.completed ? palette.lime : palette.muted
            );
            R.roundRect(bx + 14, y + 50, bw - 28, 3, 1.5, color(theme.line, 1));
            if (q) R.roundRect(bx + 14, y + 50, (bw - 28) * q, 3, 1.5, palette.lime);
        });
        if (!compact)
            this.txt(
                U,
                this.short(PATH_NOTES[path.id] || 'Il completamento non è una certificazione.', ww, 'micro'),
                pad,
                R.h - 111,
                'micro',
                palette.muted
            );
        const bw = (ww - 12) / 3,
            by = R.h - 82;
        U.button('paths-prev', '◂', pad, by, bw, 40, () => this.pathPage--, {
            disabled: this.pathPage === 0,
            aria: 'Pagina precedente'
        });
        U.button('paths-catalogue', 'Catalogo', pad + bw + 6, by, bw, 40, () => this.api.route('catalogue'));
        U.button('paths-next', '▸', pad + 2 * (bw + 6), by, bw, 40, () => this.pathPage++, {
            disabled: this.pathPage === pages - 1,
            aria: 'Pagina successiva'
        });
    }
    semanticPathsText() {
        const path = this.bundle.paths[this.pathIndex];
        return [
            'Percorsi delle unità. La navigazione non è bloccata dai prerequisiti.',
            path.title,
            ...(PATH_NOTES[path.id] ? [PATH_NOTES[path.id]] : []),
            ...path.units.map(id => this.byId.get(id).title),
            'Il completamento registra attività e autoverifica e resta distinto da una certificazione delle competenze.'
        ].join('\n\n');
    }
    semanticKey() {
        return [
            this.activity.key(),
            JSON.stringify(this.record.activity),
            this.id,
            this.record.stage,
            this.record.level,
            this.page,
            this.question,
            this.feedback,
            this.view,
            this.controlTab,
            this.sourceIndex,
            this.time,
            this.mode,
            this.focusReading,
            parameterKey(this.id, this.record.parameters),
            JSON.stringify(this.record.answers),
            JSON.stringify(this.record.snapshots),
            this.record.completedAt,
            this.record.acknowledgedLimits,
            this.reflection
        ].join('|');
    }
    semanticText() {
        const d = this.definition,
            r = this.record,
            m = descriptor(this.id),
            q = d.questions[clamp(this.question, 0, d.questions.length - 1)];
        if (d.activity)
            return [
                d.title,
                d.narrativeStatus,
                ...d.objectives,
                d.steps[r.stage].title,
                ...d.steps[r.stage].text[r.level],
                this.activity.semanticText(this.activityState, d.activity),
                ...(r.stage === 4
                    ? [
                          q.prompt,
                          ...orderedOptions(q).map(o => o.letter + '. ' + o.text),
                          q.options.find(o => o.id === r.answers[q.id])?.feedback || ''
                      ]
                    : []),
                ...d.glossary.map(g => g.term + ': ' + g.definition),
                ...d.sources.map(id => this.bundle.sources.find(s => s.id === id).title),
                `Autoverifica ${this.summary.correct}/${this.summary.total}.`
            ].join('\n\n');
        return [
            d.title,
            d.narrativeStatus,
            ...d.objectives,
            d.steps[r.stage].title,
            ...d.steps[r.stage].text[r.level],
            m.formula,
            `${m.xLabel}: ${num(this.time)} ${m.xUnit}. ${m.yLabel}: ${num(value(this.id, this.time, r.parameters))} ${m.yUnit}.`,
            ...['A', 'B'].map(s => {
                const e = experimentResult(this.id, r.snapshots[s]);
                return e ? `${s}: ` + JSON.stringify(e) : `${s} non registrato.`;
            }),
            ...(r.stage === 4
                ? [
                      q.prompt,
                      ...orderedOptions(q).map(o => o.letter + '. ' + o.text),
                      q.options.find(o => o.id === r.answers[q.id])?.feedback || ''
                  ]
                : []),
            ...d.glossary.map(g => g.term + ': ' + g.definition),
            ...d.sources.map(id => this.bundle.sources.find(s => s.id === id).title),
            `Autoverifica ${this.summary.correct}/${this.summary.total}. Il completamento non certifica competenze.`,
            this.mode === 'schema'
                ? this.scene.schematic?.caption || ''
                : 'Grafico con scale adattive; la profondità non è una variabile scientifica.'
        ].join('\n\n');
    }
}
// What a path of the units covers, where it differs from the school programme (1.109.0).
const PATH_NOTES = { 'sector-3': 'Percorso di astrobiologia, complementare al programma di scienze naturali.' };
const rLevel = r => (LEVELS.includes(r.level) ? r.level : 'base');
