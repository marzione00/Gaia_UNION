/** The screen of a unit: lesson, laboratory, questions, sources and paths. Its methods live in course-ui/, by subject. */
import { compose } from '../compose.js';
import { recordMethods } from './course-ui/record.js';
import { layoutMethods } from './course-ui/layout.js';
import { pageMethods } from './course-ui/page.js';
import { quizMethods } from './course-ui/quiz.js';
import { labMethods } from './course-ui/lab.js';
import { sourcesMethods } from './course-ui/sources.js';
import { semanticMethods } from './course-ui/semantic.js';
import { descriptor } from '../models/curriculum.js';
import { displayText, fittedRows } from '../ui/text-rows.js';
import { palette } from '../ui/toolkit.js';
import { ActivityUI } from './activity-ui.js';
import { LEVELS, validateBundle } from './course-engine.js';
import { CourseScene } from './course-scene.js';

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
}

export const rLevel = r => (LEVELS.includes(r.level) ? r.level : 'base');

compose(CourseUI, recordMethods, layoutMethods, pageMethods, quizMethods, labMethods, sourcesMethods, semanticMethods);
