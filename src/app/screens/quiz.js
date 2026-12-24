/** The quiz of the unit on functions. */
import { clamp, color } from '../../renderer/math.js';
import { grade } from '../../store.js';
import { palette } from '../../ui/toolkit.js';
import { questions, renderer, ui } from '../core/context.js';
import { say } from '../core/messages.js';
import { state, store } from '../core/state.js';
import { title } from '../frame/title.js';
import { openPDF } from '../navigation/routes.js';
import { documentView } from './documents.js';

export function quizList() {
    return state.quizFilter ? questions.filter(q => state.quizFilter.includes(q.id)) : questions;
}

/** Back to the first lines of a question, with its solution hidden. */
function showQuestion(index = state.quizIndex) {
    state.quizIndex = index;
    state.scroll = 0;
    state.quizSolution = false;
}

function startTraining() {
    state.quizMode = 'training';
    showQuestion();
}

function startExam() {
    state.quizMode = 'exam';
    state.exam = {};
    state.examSubmitted = false;
    state.quizFilter = null;
    showQuestion(0);
}

function reviewErrors() {
    const wrong = q => store.data.quiz[q.id]?.checked && store.data.quiz[q.id].answer !== q.correctOptionId;
    state.quizFilter = questions.filter(wrong).map(q => q.id);
    state.quizMode = 'training';
    showQuestion(0);
}

function showAll() {
    state.quizFilter = null;
    showQuestion(0);
}

/** Training: the first press checks the answer, the next ones show the question and its solution in turn. */
function checkAnswer(q, answer) {
    if (!answer?.answer) {
        say('Seleziona prima una risposta.');
        return;
    }
    if (answer.checked) state.quizSolution = !state.quizSolution;
    else {
        answer.checked = true;
        store.save();
        say(
            answer.answer === q.correctOptionId
                ? 'Risposta corretta. Leggi il ragionamento.'
                : 'Risposta da rivedere. Consulta la spiegazione.'
        );
        state.quizSolution = true;
    }
    state.scroll = 0;
}

/** Exam: the first press hands everything in, the next ones show the question and its solution in turn. */
function submitExam() {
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

/** The areas of the options over the image of the question, where a tap chooses an answer. */
function drawOptions(q, answers) {
    const { variant, rect, scale } = state.visibleDoc;
    for (const o of variant.options) {
        const y = rect.y + o.y * scale - state.scroll,
            top = Math.max(rect.y, y),
            bottom = Math.min(rect.y + rect.h, y + o.height * scale);
        if (bottom <= top) continue;
        const chosen = answers[q.id]?.answer === o.id;
        renderer.roundRect(
            rect.x,
            top,
            rect.w,
            bottom - top,
            7,
            color('#50afa0', chosen ? 0.11 : 0),
            chosen ? palette.lime : null,
            3
        );
        ui.buttons.push({
            id: 'answer-' + o.id,
            label: 'Risposta ' + o.id,
            x: rect.x,
            y: top,
            w: rect.w,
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

/** The arrows between the questions and the button that checks or hands in. */
function drawQuestionButtons(q, answer, last, { x, w }, mobile) {
    const y = renderer.h - 148,
        arrow = mobile ? 46 : 55,
        main = x + (mobile ? 112 : 135);
    ui.button('quiz-prev', '◂', x, y, arrow, 35, () => showQuestion(Math.max(0, state.quizIndex - 1)), {
        disabled: state.quizIndex === 0
    });
    ui.button(
        'quiz-next',
        '▸',
        x + arrow + (mobile ? 7 : 8),
        y,
        arrow,
        35,
        () => showQuestion(Math.min(last, state.quizIndex + 1)),
        {
            disabled: state.quizIndex >= last
        }
    );
    if (state.quizMode === 'training')
        ui.button(
            'quiz-check',
            answer?.checked ? (state.quizSolution ? 'CONSEGNA' : 'SOLUZIONE') : 'CONTROLLA',
            main,
            y,
            mobile ? w - 116 : 170,
            35,
            () => checkAnswer(q, answer)
        );
    else
        ui.button(
            'quiz-submit',
            state.examSubmitted ? 'SOLUZIONE' : 'CONSEGNA VERIFICA',
            main,
            y,
            mobile ? w - 116 : 210,
            35,
            submitExam
        );
}

/** Wide screens: modes and results in a column at the left. */
function drawModesColumn(q, answers) {
    const training = state.quizMode === 'training',
        g = grade(questions, answers);
    ui.tag('MODALITÀ', 33, 254);
    ui.button('mode-training', 'ALLENAMENTO', 31, 288, 212, 38, startTraining, { active: training });
    ui.button('mode-exam', 'NUOVA VERIFICA', 31, 337, 212, 38, startExam, { active: !training });
    ui.button('review-errors', 'RIPASSA GLI ERRORI', 31, 386, 212, 38, reviewErrors);
    ui.button('all-questions', 'TUTTI I QUESITI', 31, 435, 212, 38, showAll);
    ui.tag('RISULTATI', 34, 506, palette.muted);
    if (training || state.examSubmitted) {
        ui.text(g.correct + ' corrette', 34, 540, 'sub', palette.lime);
        ui.text(g.wrong + ' errate', 34, 576, 'body', palette.red);
        ui.text(g.unanswered + ' non risposte', 34, 608, 'body', palette.muted);
    } else ui.text(40 - g.unanswered + ' / 40 risposte', 34, 540, 'body', palette.pale);
    ui.button('quiz-source', 'FONTE ORIGINALE', 31, 670, 212, 37, () => openPDF(q.source.pdfPage));
}

/** Phones: the modes in a row at the bottom. */
function drawModesRow() {
    const y = renderer.h - 68,
        w = (renderer.w - 44) / 3,
        training = state.quizMode === 'training';
    ui.button('mode-training', 'ALLENAMENTO', 14, y, w, 26, startTraining, { active: training });
    ui.button('mode-exam', 'VERIFICA', 22 + w, y, w, 26, startExam, { active: !training });
    ui.button('review-errors', 'ERRORI', 30 + w * 2, y, w, 26, reviewErrors);
}

export function quizUI() {
    const w = renderer.w,
        h = renderer.h,
        mobile = w < 850,
        list = quizList(),
        exam = state.quizMode === 'exam';
    if (!list.length) {
        state.quizFilter = null;
        say('Nessun errore controllato da ripassare.');
        return;
    }
    state.quizIndex = clamp(state.quizIndex, 0, list.length - 1);
    const q = list[state.quizIndex],
        answers = exam ? state.exam : store.data.quiz,
        answer = answers[q.id];
    title(
        'FUNZIONI / QUESITI DELLA DISPENSA',
        exam ? 'VERIFICA' : 'ALLENAMENTO',
        `Quesito ${q.id} · ${state.quizIndex + 1}/${list.length} · ${exam ? 'correzione alla consegna' : 'spiegazione dopo il controllo'}`
    );
    const box = { x: mobile ? 14 : 270, y: 243, w: mobile ? w - 28 : Math.min(950, w - 270 - 50), h: h - 410 };
    ui.panel(box.x, box.y, box.w, box.h, palette.cyan, 0.87);
    const solution = state.quizSolution && (exam ? state.examSubmitted : answer?.checked);
    documentView(q.id + (solution ? '-solution' : '-question'), {
        x: box.x + 8,
        y: box.y + 8,
        w: box.w - 24,
        h: box.h - 16
    });
    if (!solution) drawOptions(q, answers);
    drawQuestionButtons(q, answer, list.length - 1, box, mobile);
    if (mobile) drawModesRow();
    else drawModesColumn(q, answers);
    ui.text(
        answer?.answer ? 'Scelta: ' + answer.answer : 'Nessuna scelta registrata',
        box.x,
        h - 92,
        'mini',
        palette.muted
    );
    if (!exam && answer?.checked) {
        const right = answer.answer === q.correctOptionId;
        ui.text(right ? 'CORRETTA' : 'DA RIVEDERE', box.x + 230, h - 92, 'mini', right ? palette.lime : palette.red);
    }
}
