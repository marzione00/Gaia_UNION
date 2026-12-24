/** The same page in words, for a screen reader. */
import { descriptor, parameterKey, value } from '../../models/curriculum.js';
import { clamp } from '../../renderer/math.js';
import { experimentResult } from '../course-engine.js';
import { formatNumber as num } from '../course-scene.js';
import { orderedOptions } from '../order.js';
import { PATH_NOTES } from './sources.js';

export const semanticMethods = {
    semanticPathsText() {
        const path = this.bundle.paths[this.pathIndex];
        return [
            'Percorsi delle unità. La navigazione non è bloccata dai prerequisiti.',
            path.title,
            ...(PATH_NOTES[path.id] ? [PATH_NOTES[path.id]] : []),
            ...path.units.map(id => this.byId.get(id).title),
            'Il completamento registra attività e autoverifica e resta distinto da una certificazione delle competenze.'
        ].join('\n\n');
    },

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
    },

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
};
