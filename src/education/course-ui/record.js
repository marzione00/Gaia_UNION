/** The record of the unit: stage, level, parameters, measures, answers, exports. */
import { descriptor, parameterKey, samples } from '../../models/curriculum.js';
import { clamp } from '../../renderer/math.js';
import { freshActivity } from '../activities.js';
import {
    answerCourse,
    captureCourse,
    changeCourseParameters,
    courseProgress,
    experimentResult,
    freshCourse,
    LEVELS
} from '../course-engine.js';

export const recordMethods = {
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
    },

    get definition() {
        return this.byId.get(this.id);
    },

    get record() {
        this.store.data.courses ||= {};
        return (this.store.data.courses[this.id] ||= freshCourse(this.id));
    },

    get activityState() {
        const d = this.definition;
        if (!d.activity) return null;
        const r = this.record;
        if (!r.activity || r.activity.kind !== d.activity.kind) r.activity = freshActivity(d.activity.kind);
        return r.activity;
    },

    get noteKey() {
        return 'course:' + this.id;
    },

    get reflection() {
        return this.store.data.notes[this.noteKey] || '';
    },

    get summary() {
        return courseProgress(this.definition, this.record, this.reflection);
    },

    save() {
        this.store.save();
    },

    setStage(n) {
        this.focusReading = false;
        this.record.stage = clamp(n, 0, 5);
        this.page = 0;
        this.feedback = false;
        this.view = 'lesson';
        this.save();
    },

    setLevel(l) {
        if (LEVELS.includes(l)) {
            this.record.level = l;
            this.page = 0;
            this.save();
        }
    },

    setParameters(patch) {
        changeCourseParameters(this.id, this.record, patch);
        this.save();
    },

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
    },

    answer(id, choice) {
        answerCourse(this.definition, this.record, id, choice);
        this.feedback = true;
        this.page = 0;
        this.save();
    },

    openJournal() {
        this.api.route('journal', { journalTab: this.noteKey });
        this.api.say(
            'Scrivi previsione, parametri, risultati e limiti: almeno 60 caratteri per registrare la riflessione.'
        );
    },

    goUnit(id) {
        this.api.openCourse(id);
    },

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
    },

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
};
