/** Reads the banks of multiple choice questions of the units and of the disciplines
 * (content/quizzes/<unit>.json and content/quizzes/materia-<discipline>.json), checks them against the format and
 * writes the index content/quizzes/index.json and the list docs/generati/QUIZ.md:
 *   node scripts/indici/quiz.mjs          writes the two files
 *   node scripts/indici/quiz.mjs --check  exits with an error if they differ from the files on disk
 * tests/quiz/quiz.test.mjs checks the banks and that both files match the code.
 * content/quizzes/math-c08.json comes from the printed course and keeps four options, so it stays out of this
 * programme: `LEGACY` names it. */
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = new URL('../../', import.meta.url),
    read = p => fs.readFileSync(new URL(p, root), 'utf8');
const DIR = 'content/quizzes/';
/** The bank of the printed course, with its own format. */
export const LEGACY = 'math-c08.json';
/** Five options, one correct, and the marking of a test with a penalty for a wrong answer. */
export const OPTIONS = ['A', 'B', 'C', 'D', 'E'],
    SCORING = { corretta: 1, omessa: 0, errata: -0.25 };
export const DIFFICULTIES = ['base', 'media', 'alta'];
export const DISCIPLINES = [
    ['math', 'Matematica'],
    ['physics', 'Fisica'],
    ['chemistry', 'Chimica'],
    ['biology', 'Biologia']
];
/** Questions per bank: a unit has thirty, a discipline sixty. */
export const PER_UNIT = 30,
    PER_DISCIPLINE = 60;
const STYLE = [
    /—/,
    /\bnon (solo|soltanto)\b/i,
    /\bnon\b[^.;:\n]{0,80}\bma\b/i,
    /\bnon\b[^.;\n]{0,70}:/i,
    /, e non /i,
    /, non /i,
    /, ma non /i
];

const num = v => v.toLocaleString('it-IT');
const pct = (a, b) => ((a / b) * 100).toFixed(0).replace('.', ',') + '%';

/** Every bank file of the programme, by name, in the order of the index of the modules. */
export function bankFiles() {
    return fs
        .readdirSync(new URL(DIR, root))
        .filter(f => f.endsWith('.json') && f !== LEGACY && f !== 'index.json')
        .sort();
}
/** Reads a bank and checks it against the format, or throws with the first problem. */
export function readBank(file, units) {
    const b = JSON.parse(read(DIR + file)),
        where = file + ': ';
    const subject = file.startsWith('materia-');
    if (b.schemaVersion !== 2) throw Error(where + 'schemaVersion deve valere 2');
    if (subject) {
        const key = file.slice(8, -5);
        if (!DISCIPLINES.some(([p]) => p === key)) throw Error(where + 'disciplina sconosciuta');
        if (b.discipline !== DISCIPLINES.find(([p]) => p === key)[1])
            throw Error(where + 'la disciplina non corrisponde al nome del file');
        if (b.unit) throw Error(where + "una banca di materia non nomina un'unità");
    } else {
        const unit = file.slice(0, -5);
        if (!units[unit]) throw Error(where + 'unità sconosciuta');
        if (b.unit !== unit) throw Error(where + "l'unità non corrisponde al nome del file");
        if (b.planet !== units[unit].indice + 1)
            throw Error(where + "il pianeta non corrisponde all'indice dell'unità");
        if (b.discipline !== DISCIPLINES.find(([p]) => unit.startsWith(p + '-'))[1])
            throw Error(where + 'disciplina sbagliata');
    }
    for (const k of ['title', 'instructions'])
        if (typeof b[k] !== 'string' || !b[k].trim()) throw Error(where + `campo «${k}» mancante`);
    if (JSON.stringify(b.scoring) !== JSON.stringify(SCORING))
        throw Error(where + 'punteggio diverso da +1 / 0 / −0,25');
    const want = subject ? PER_DISCIPLINE : PER_UNIT;
    if (!Array.isArray(b.questions) || b.questions.length !== want)
        throw Error(`${where}${want} quesiti attesi, ${b.questions?.length} trovati`);
    const ids = new Set(),
        stem = file.slice(0, -5);
    b.questions.forEach((q, i) => {
        const w = `${file} quesito ${i + 1}: `;
        if (q.id !== `${stem}-${String(i + 1).padStart(2, '0')}`) throw Error(w + 'identificativo fuori sequenza');
        if (ids.has(q.id)) throw Error(w + 'identificativo ripetuto');
        ids.add(q.id);
        if (typeof q.prompt !== 'string' || q.prompt.length < 20) throw Error(w + 'consegna troppo breve');
        if (!Array.isArray(q.options) || q.options.length !== OPTIONS.length)
            throw Error(w + 'cinque alternative attese');
        q.options.forEach((o, k) => {
            if (o.id !== OPTIONS[k] || typeof o.text !== 'string' || !o.text.trim())
                throw Error(w + 'alternativa ' + OPTIONS[k] + ' non valida');
        });
        if (new Set(q.options.map(o => o.text.trim())).size !== OPTIONS.length)
            throw Error(w + 'due alternative con lo stesso testo');
        if (!OPTIONS.includes(q.correctOptionId)) throw Error(w + 'risposta corretta non valida');
        if (typeof q.explanation !== 'string' || q.explanation.length < 40) throw Error(w + 'spiegazione troppo breve');
        const wrong = OPTIONS.filter(o => o !== q.correctOptionId);
        if (
            Object.keys(q.distractors || {})
                .sort()
                .join('') !== wrong.sort().join('')
        )
            throw Error(w + 'una spiegazione per ogni distrattore');
        for (const [k, t] of Object.entries(q.distractors))
            if (typeof t !== 'string' || t.length < 20)
                throw Error(w + 'spiegazione del distrattore ' + k + ' troppo breve');
        if (!DIFFICULTIES.includes(q.difficulty)) throw Error(w + 'difficoltà non valida');
        if (!Number.isInteger(q.seconds) || q.seconds < 30 || q.seconds > 300)
            throw Error(w + 'tempo fuori da 30-300 secondi');
        if (typeof q.topic !== 'string' || !q.topic.trim()) throw Error(w + 'argomento mancante');
        if (subject && (!Array.isArray(q.units) || !q.units.length || q.units.some(u => !units[u])))
            throw Error(w + 'unità di riferimento mancanti o sconosciute');
        const text = [q.prompt, ...q.options.map(o => o.text), q.explanation, ...Object.values(q.distractors)].join(
            '\n'
        );
        for (const r of STYLE) if (r.test(text)) throw Error(w + 'stile vietato ' + r);
        if ((text.match(/\\\(/g) || []).length !== (text.match(/\\\)/g) || []).length)
            throw Error(w + 'formule non bilanciate');
        if (/\{\{|NaN|undefined|Infinity/.test(text)) throw Error(w + 'segnaposto o valore non risolto');
    });
    return b;
}
/** The measures of a bank: questions by difficulty, by position of the correct answer, and the time. */
export function bankStats(b) {
    const by = k => Object.fromEntries(k.map(v => [v, 0]));
    const difficulty = by(DIFFICULTIES),
        position = by(OPTIONS);
    for (const q of b.questions) {
        difficulty[q.difficulty]++;
        position[q.correctOptionId]++;
    }
    return {
        questions: b.questions.length,
        difficulty,
        position,
        seconds: b.questions.reduce((t, q) => t + q.seconds, 0),
        topics: new Set(b.questions.map(q => q.topic)).size
    };
}

export function document(banks, units) {
    const L = [],
        W = s => L.push(s);
    const all = banks.flatMap(b => b.bank.questions);
    const position = Object.fromEntries(OPTIONS.map(o => [o, all.filter(q => q.correctOptionId === o).length]));
    const difficulty = Object.fromEntries(DIFFICULTIES.map(d => [d, all.filter(q => q.difficulty === d).length]));
    W('# Quiz a risposta multipla');
    W('');
    W(
        'Questo file è generato da `node scripts/indici/quiz.mjs` a partire da `content/quizzes/`; `tests/quiz/quiz.test.mjs` controlla che corrisponda ai file delle banche. Il formato è descritto in `docs/didattica/GUIDA_QUIZ.md`.'
    );
    W('');
    W(
        `Ogni unità con moduli ha una banca di ${PER_UNIT} quesiti sul proprio argomento e ogni disciplina una banca di ${PER_DISCIPLINE} quesiti che attraversano le sue unità. I quesiti hanno cinque alternative con una sola risposta corretta, una spiegazione della risposta e una spiegazione per ciascun distrattore; il punteggio vale un punto per una risposta corretta, zero per una omessa e meno un quarto di punto per una errata, come nei test di ammissione.`
    );
    W('');
    W(
        `Finora le banche sono ${banks.length}, con ${num(all.length)} quesiti e ${num(Math.round(all.reduce((t, q) => t + q.seconds, 0) / 60))} minuti di lavoro suggeriti.`
    );
    W('');
    W('| Difficoltà | Quesiti | Quota |');
    W('|---|---:|---:|');
    for (const d of DIFFICULTIES)
        W(`| ${d[0].toUpperCase() + d.slice(1)} | ${difficulty[d]} | ${pct(difficulty[d], all.length)} |`);
    W('');
    W(
        'La posizione della risposta corretta resta distribuita fra le cinque alternative, così che nessuna lettera convenga più delle altre.'
    );
    W('');
    W('| Alternativa | Volte corretta | Quota |');
    W('|---|---:|---:|');
    for (const o of OPTIONS) W(`| ${o} | ${position[o]} | ${pct(position[o], all.length)} |`);
    W('');
    W('## Banche');
    W('');
    W('| Banca | Disciplina | Quesiti | Argomenti | Base / media / alta | Minuti |');
    W('|---|---|---:|---:|---|---:|');
    for (const { bank, stats } of banks) {
        const name = bank.unit ? `${bank.planet}. ${units[bank.unit].titolo}` : `Materia: ${bank.discipline}`;
        W(
            `| ${name} | ${bank.discipline} | ${stats.questions} | ${stats.topics} | ${DIFFICULTIES.map(d => stats.difficulty[d]).join(' / ')} | ${Math.round(stats.seconds / 60)} |`
        );
    }
    W('');
    return L.join('\n');
}

export function build() {
    const units = JSON.parse(read('content/moduli/index.json')).pianeti;
    const banks = bankFiles().map(file => {
        const bank = readBank(file, units);
        return { file, bank, stats: bankStats(bank) };
    });
    banks.sort((a, b) => (a.bank.planet || 1000) - (b.bank.planet || 1000) || a.file.localeCompare(b.file));
    const index = {
        schemaVersion: 2,
        nota: 'Generato da scripts/indici/quiz.mjs. Elenca le banche di quesiti a risposta multipla delle unità e delle discipline.',
        punteggio: SCORING,
        banche: banks.map(({ file, bank, stats }) => ({
            file: DIR + file,
            unita: bank.unit || null,
            disciplina: bank.discipline,
            pianeta: bank.planet || null,
            titolo: bank.title,
            quesiti: stats.questions,
            secondi: stats.seconds
        }))
    };
    return { banks, units, index, doc: document(banks, units) };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
    const { index, doc, banks } = build();
    const files = [
        [DIR + 'index.json', JSON.stringify(index, null, 1) + '\n'],
        ['docs/generati/QUIZ.md', doc]
    ];
    if (process.argv.includes('--check')) {
        for (const [p, text] of files) {
            const old = fs.existsSync(new URL(p, root)) ? read(p) : '';
            if (old !== text) {
                console.error(p + ' non corrisponde al codice');
                process.exit(1);
            }
        }
        console.log('Quiz aggiornati.');
    } else {
        for (const [p, text] of files) fs.writeFileSync(new URL(p, root), text);
        console.log(`Banche: ${banks.length}, quesiti: ${banks.reduce((t, b) => t + b.stats.questions, 0)}.`);
    }
}
