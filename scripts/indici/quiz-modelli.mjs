/** Checks the parametric templates of the questions (content/quiz-modelli/<unit>.json), measures the reserve of
 * each one and the coverage of the concepts of its unit, and writes docs/generati/QUIZ_MODELLI.md:
 *   node scripts/indici/quiz-modelli.mjs          writes the file
 *   node scripts/indici/quiz-modelli.mjs --check  exits with an error if it differs from the code
 * tests/quiz/quiz-modelli.test.mjs checks the templates and this file. The concepts come from the editorial card of
 * the unit, the same list the modules are tied to, so a template can carry no concept the unit does not declare
 * and a unit is complete only when every concept of its card has at least one template. */
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { checkTemplate, reserveOf, DIFFICULTIES } from '../../src/quiz/modelli.js';
import { splitModule } from '../../src/moduli/moduli.js';

const root = new URL('../../', import.meta.url),
    read = p => fs.readFileSync(new URL(p, root), 'utf8');
const DIR = 'content/quiz-modelli/';
export const DISCIPLINES = [
    ['math', 'Matematica'],
    ['physics', 'Fisica'],
    ['chemistry', 'Chimica'],
    ['biology', 'Biologia']
];

/** The concepts declared by the card of a unit. */
export function conceptsOf(unit) {
    const meta = splitModule(read('content/moduli/' + unit + '/carta.md')).meta;
    return meta.concetti
        .split(';')
        .map(s => s.trim())
        .filter(Boolean);
}
export function bankFiles() {
    // index.json is the register the site reads, not a bank (2.1.0).
    return fs.existsSync(new URL(DIR, root))
        ? fs
              .readdirSync(new URL(DIR, root))
              .filter(f => f.endsWith('.json') && f !== 'index.json')
              .sort()
        : [];
}
/** Reads a file of templates and checks it against the card of its unit. */
export function readTemplates(file) {
    const b = JSON.parse(read(DIR + file)),
        unit = file.slice(0, -5);
    if (b.schemaVersion !== 1) throw Error(file + ': schemaVersion deve valere 1');
    if (b.unit !== unit) throw Error(file + ": l'unità non corrisponde al nome del file");
    if (!['base', 'avanzato'].includes(b.livello)) throw Error(file + ': il livello deve valere «base» o «avanzato»');
    const concepts = conceptsOf(unit),
        ids = new Set();
    for (const t of b.templates) {
        checkTemplate(t, concepts);
        if (ids.has(t.id)) throw Error(file + ': modello ripetuto ' + t.id);
        ids.add(t.id);
    }
    const covered = new Set(b.templates.flatMap(t => t.concepts));
    return { file, unit, bank: b, concepts, covered, missing: concepts.filter(c => !covered.has(c)) };
}

export function document(banks) {
    const L = [],
        W = s => L.push(s),
        num = v => v.toLocaleString('it-IT');
    const units = fs
        .readdirSync(new URL('content/moduli/', root), { withFileTypes: true })
        .filter(d => d.isDirectory()).length;
    const all = banks.flatMap(b => b.bank.templates);
    const reserve = banks.map(b => b.bank.templates.reduce((t, x) => t + reserveOf(x).valid, 0));
    const total = reserve.reduce((a, b) => a + b, 0);
    const concepts = banks.reduce((a, b) => a + b.concepts.length, 0),
        covered = banks.reduce((a, b) => a + b.covered.size, 0);
    W('# Modelli parametrici dei quesiti');
    W('');
    W(
        'Questo file è generato da `node scripts/indici/quiz-modelli.mjs`; `tests/quiz/quiz-modelli.test.mjs` controlla che corrisponda ai modelli.'
    );
    W('');
    W(
        "Un modello dichiara i parametri con i loro intervalli, i vincoli che tengono i numeri puliti, la formula della risposta, una verifica indipendente che deve annullarsi su di essa e la formula di ciascun distrattore con l'errore da cui nasce. Un seme estrae i parametri e l'ordine delle cinque alternative, quindi due simulazioni non ripetono gli stessi numeri e la risposta corretta cade su ogni lettera con la stessa frequenza. I concetti di un modello vengono dalla carta editoriale della sua unità, la stessa a cui sono legati i moduli."
    );
    W('');
    W(
        `Finora i modelli sono ${all.length} su ${banks.length} unità delle ${units} con moduli, per una riserva di ${num(total)} quesiti concreti. I concetti coperti sono ${covered} dei ${concepts} dichiarati dalle carte di quelle unità.`
    );
    W('');
    W('| Unità | Modelli | Riserva | Concetti della carta | Coperti | Scoperti |');
    W('|---|---:|---:|---:|---:|---|');
    banks.forEach((b, i) =>
        W(
            `| ${b.unit} | ${b.bank.templates.length} | ${num(reserve[i])} | ${b.concepts.length} | ${b.covered.size} | ${b.missing.length ? b.missing.join('; ') : 'nessuno'} |`
        )
    );
    W('');
    for (const b of banks) {
        W(`## ${b.unit}`);
        W('');
        W('| Modello | Argomento | Difficoltà | Secondi | Riserva | Concetti |');
        W('|---|---|---|---:|---:|---|');
        for (const t of b.bank.templates)
            W(
                `| \`${t.id}\` | ${t.topic} | ${t.difficulty} | ${t.seconds} | ${num(reserveOf(t).valid)} | ${t.concepts.join('; ')} |`
            );
        W('');
        const byD = Object.fromEntries(
            DIFFICULTIES.map(d => [d, b.bank.templates.filter(t => t.difficulty === d).length])
        );
        W(`Difficoltà: ${DIFFICULTIES.map(d => `${byD[d]} ${d}`).join(', ')}.`);
        W('');
    }
    return L.join('\n');
}

/** The register the site reads to list the scopes of a simulation and load one bank at a time (2.1.0). */
export function index(banks) {
    return (
        JSON.stringify(
            {
                schemaVersion: 1,
                banche: banks.map(b => ({
                    unit: b.unit,
                    planet: b.bank.planet,
                    discipline: b.bank.discipline,
                    livello: b.bank.livello,
                    title: b.bank.title,
                    path: 'content/quiz-modelli/' + b.file,
                    modelli: b.bank.templates.length,
                    concetti: b.concepts.length,
                    riserva: b.bank.templates.reduce((t, x) => t + reserveOf(x).valid, 0)
                }))
            },
            null,
            1
        ) + '\n'
    );
}

export function build() {
    const banks = bankFiles().map(readTemplates);
    return { banks, doc: document(banks), register: index(banks) };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
    const { banks, doc, register } = build(),
        out = 'docs/generati/QUIZ_MODELLI.md',
        reg = 'content/quiz-modelli/index.json';
    if (process.argv.includes('--check')) {
        const old = fs.existsSync(new URL(out, root)) ? read(out) : '';
        if (old !== doc) {
            console.error(out + ' non corrisponde al codice');
            process.exit(1);
        }
        const oldReg = fs.existsSync(new URL(reg, root)) ? read(reg) : '';
        if (oldReg !== register) {
            console.error(reg + ' non corrisponde ai modelli');
            process.exit(1);
        }
        console.log('Modelli aggiornati.');
    } else {
        fs.writeFileSync(new URL(out, root), doc);
        fs.writeFileSync(new URL(reg, root), register);
        const miss = banks.filter(b => b.missing.length);
        console.log(`Modelli: ${banks.reduce((t, b) => t + b.bank.templates.length, 0)} su ${banks.length} unità.`);
        if (miss.length)
            console.log('Concetti scoperti: ' + miss.map(b => `${b.unit} (${b.missing.length})`).join(', '));
    }
}
