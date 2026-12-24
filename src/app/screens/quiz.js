/** The quiz of the unit on functions. */
import { clamp, color } from '../../renderer.js';
import { grade } from '../../store.js';
import { C } from '../../ui/toolkit.js';
import { questions, renderer, ui } from '../core/context.js';
import { say } from '../core/messages.js';
import { state, store } from '../core/state.js';
import { title } from '../frame/title.js';
import { openPDF } from '../navigation/routes.js';
import { documentView } from './documents.js';

export function quizList() {
    return state.quizFilter ? questions.filter(q => state.quizFilter.includes(q.id)) : questions;
}

export function quizUI() {
    const w = renderer.w,
        h = renderer.h,
        mobile = w < 850,
        qs = quizList();
    if (!qs.length) {
        state.quizFilter = null;
        say('Nessun errore controllato da ripassare.');
        return;
    }
    state.quizIndex = clamp(state.quizIndex, 0, qs.length - 1);
    const q = qs[state.quizIndex],
        answers = state.quizMode === 'exam' ? state.exam : store.data.quiz,
        answer = answers[q.id];
    title(
        'FUNZIONI / QUESITI DELLA DISPENSA',
        state.quizMode === 'exam' ? 'VERIFICA' : 'ALLENAMENTO',
        `Quesito ${q.id} · ${state.quizIndex + 1}/${qs.length} · ${state.quizMode === 'exam' ? 'correzione alla consegna' : 'spiegazione dopo il controllo'}`
    );
    const x = mobile ? 14 : 270,
        y = 243,
        ww = mobile ? w - 28 : Math.min(950, w - x - 50),
        hh = h - y - 167;
    ui.panel(x, y, ww, hh, C.cyan, 0.87);
    const shownSolution = state.quizSolution && (state.quizMode === 'training' ? answer?.checked : state.examSubmitted);
    documentView(q.id + (shownSolution ? '-solution' : '-question'), { x: x + 8, y: y + 8, w: ww - 24, h: hh - 16 });
    if (!shownSolution) {
        const doc = state.visibleDoc;
        for (const o of doc.variant.options) {
            const yy = doc.rect.y + o.y * doc.scale - state.scroll,
                oh = o.height * doc.scale,
                top = Math.max(doc.rect.y, yy),
                bottom = Math.min(doc.rect.y + doc.rect.h, yy + oh);
            if (bottom <= top) continue;
            const selectedAnswer = answer?.answer === o.id;
            renderer.roundRect(
                doc.rect.x,
                top,
                doc.rect.w,
                bottom - top,
                7,
                color('#50afa0', selectedAnswer ? 0.11 : 0),
                selectedAnswer ? C.lime : null,
                3
            );
            ui.buttons.push({
                id: 'answer-' + o.id,
                label: 'Risposta ' + o.id,
                x: doc.rect.x,
                y: top,
                w: doc.rect.w,
                h: bottom - top,
                disabled: state.quizMode === 'exam' && state.examSubmitted,
                action: () => {
                    answers[q.id] = { answer: o.id, checked: false };
                    state.quizSolution = false;
                    if (state.quizMode === 'training') store.save();
                }
            });
        }
    }
    const by = h - 148,
        bw = mobile ? (w - 48) / 3 : 158;
    ui.button(
        'quiz-prev',
        '◂',
        x,
        by,
        mobile ? 46 : 55,
        35,
        () => {
            state.quizIndex = Math.max(0, state.quizIndex - 1);
            state.scroll = 0;
            state.quizSolution = false;
        },
        { disabled: state.quizIndex === 0 }
    );
    ui.button(
        'quiz-next',
        '▸',
        x + (mobile ? 53 : 63),
        by,
        mobile ? 46 : 55,
        35,
        () => {
            state.quizIndex = Math.min(qs.length - 1, state.quizIndex + 1);
            state.scroll = 0;
            state.quizSolution = false;
        },
        { disabled: state.quizIndex >= qs.length - 1 }
    );
    if (state.quizMode === 'training')
        ui.button(
            'quiz-check',
            answer?.checked ? (state.quizSolution ? 'CONSEGNA' : 'SOLUZIONE') : 'CONTROLLA',
            x + (mobile ? 112 : 135),
            by,
            mobile ? ww - 116 : 170,
            35,
            () => {
                if (!answer?.answer) {
                    say('Seleziona prima una risposta.');
                    return;
                }
                if (!answer.checked) {
                    answer.checked = true;
                    store.save();
                    say(
                        answer.answer === q.correctOptionId
                            ? 'Risposta corretta. Leggi il ragionamento.'
                            : 'Risposta da rivedere. Consulta la spiegazione.'
                    );
                    state.quizSolution = true;
                } else state.quizSolution = !state.quizSolution;
                state.scroll = 0;
            }
        );
    else
        ui.button(
            'quiz-submit',
            state.examSubmitted ? 'SOLUZIONE' : 'CONSEGNA VERIFICA',
            x + (mobile ? 112 : 135),
            by,
            mobile ? ww - 116 : 210,
            35,
            () => {
                if (state.examSubmitted) {
                    state.quizSolution = !state.quizSolution;
                    state.scroll = 0;
                    return;
                }
                state.examSubmitted = true;
                for (const [id, a] of Object.entries(state.exam)) {
                    a.checked = true;
                    store.data.quiz[id] = a;
                }
                store.save();
                const g = grade(questions, state.exam);
                say(`${g.correct} corrette, ${g.wrong} errate, ${g.unanswered} non risposte.`);
            }
        );
    if (!mobile) {
        ui.tag('MODALITÀ', 33, 254);
        ui.button(
            'mode-training',
            'ALLENAMENTO',
            31,
            288,
            212,
            38,
            () => {
                state.quizMode = 'training';
                state.quizSolution = false;
                state.scroll = 0;
            },
            { active: state.quizMode === 'training' }
        );
        ui.button(
            'mode-exam',
            'NUOVA VERIFICA',
            31,
            337,
            212,
            38,
            () => {
                state.quizMode = 'exam';
                state.exam = {};
                state.examSubmitted = false;
                state.quizIndex = 0;
                state.quizFilter = null;
                state.quizSolution = false;
                state.scroll = 0;
            },
            { active: state.quizMode === 'exam' }
        );
        ui.button(
            'review-errors',
            'RIPASSA GLI ERRORI',
            31,
            386,
            212,
            38,
            () => {
                state.quizFilter = questions
                    .filter(v => store.data.quiz[v.id]?.checked && store.data.quiz[v.id].answer !== v.correctOptionId)
                    .map(v => v.id);
                state.quizMode = 'training';
                state.quizIndex = 0;
                state.scroll = 0;
                state.quizSolution = false;
            },
            { small: true }
        );
        ui.button(
            'all-questions',
            'TUTTI I QUESITI',
            31,
            435,
            212,
            38,
            () => {
                state.quizFilter = null;
                state.quizIndex = 0;
                state.scroll = 0;
                state.quizSolution = false;
            },
            { small: true }
        );
        let graded = state.quizMode === 'exam' ? state.examSubmitted : null;
        const g = grade(questions, answers);
        ui.tag('RISULTATI', 34, 506, C.muted);
        if (state.quizMode === 'training' || graded) {
            ui.text(g.correct + ' corrette', 34, 540, 'sub', C.lime);
            ui.text(g.wrong + ' errate', 34, 576, 'body', C.red);
            ui.text(g.unanswered + ' non risposte', 34, 608, 'body', C.muted);
        } else ui.text(40 - g.unanswered + ' / 40 risposte', 34, 540, 'body', C.pale);
        ui.button('quiz-source', 'FONTE ORIGINALE', 31, 670, 212, 37, () => openPDF(q.source.pdfPage));
    }
    if (mobile) {
        const mw = (w - 44) / 3;
        ui.button(
            'mode-training',
            'ALLENAMENTO',
            14,
            h - 68,
            mw,
            26,
            () => {
                state.quizMode = 'training';
                state.quizSolution = false;
                state.scroll = 0;
            },
            { active: state.quizMode === 'training', small: true }
        );
        ui.button(
            'mode-exam',
            'VERIFICA',
            22 + mw,
            h - 68,
            mw,
            26,
            () => {
                state.quizMode = 'exam';
                state.exam = {};
                state.examSubmitted = false;
                state.quizIndex = 0;
                state.quizFilter = null;
                state.quizSolution = false;
                state.scroll = 0;
            },
            { active: state.quizMode === 'exam', small: true }
        );
        ui.button(
            'review-errors',
            'ERRORI',
            30 + mw * 2,
            h - 68,
            mw,
            26,
            () => {
                state.quizFilter = questions
                    .filter(v => store.data.quiz[v.id]?.checked && store.data.quiz[v.id].answer !== v.correctOptionId)
                    .map(v => v.id);
                state.quizMode = 'training';
                state.quizIndex = 0;
                state.scroll = 0;
                state.quizSolution = false;
            },
            { small: true }
        );
    }
    ui.text(answer?.answer ? 'Scelta: ' + answer.answer : 'Nessuna scelta registrata', x, h - 92, 'mini', C.muted);
    if (state.quizMode === 'training' && answer?.checked)
        ui.text(
            answer.answer === q.correctOptionId ? 'CORRETTA' : 'DA RIVEDERE',
            x + 230,
            h - 92,
            'mini',
            answer.answer === q.correctOptionId ? C.lime : C.red
        );
}
