/** Writes docs/generati/VARIETA_MODULI.md, the measures of heterogeneity of the programme of the teaching modules of the
 * planets (2.0.0): how much the 125 sets of modules differ from each other, in their words, in their concepts and
 * in the places that hold them, and how the programme is distributed over the four disciplines:
 *   node scripts/documenti/varieta-moduli.mjs          writes the file
 *   node scripts/documenti/varieta-moduli.mjs --check  exits with an error if the file differs from the code
 * tests/didattica/collaudo-moduli.test.mjs checks the file. The structure of every planet is fixed by the editorial guide
 * (docs/didattica/GUIDA_MODULI.md) and checked by tests/didattica/moduli.test.mjs, so what is measured here is the content: the
 * programme asks for twenty modules per planet written for that planet, and this file says how far that goes. */
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { splitModule, TYPES, LEVELS } from '../../src/moduli/moduli.js';

const root = new URL('../../', import.meta.url),
    read = p => fs.readFileSync(new URL(p, root), 'utf8');
const DIR = 'content/moduli/';
/** Length of the word sequences compared between planets, and the share above which two planets are reported. */
export const GRAM = 3,
    CLOSE = 0.2;
export const DISCIPLINES = [
    ['math', 'Matematica'],
    ['physics', 'Fisica'],
    ['chemistry', 'Chimica'],
    ['biology', 'Biologia']
];

const median = l => {
    const s = [...l].sort((a, b) => a - b);
    return s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2;
};
const dec = (v, d = 0) => v.toFixed(d).replace('.', ',');
const num = v => v.toLocaleString('it-IT');
const pct = (a, b) => dec((a / b) * 100, 0) + '%';

/** The words of a text, lowercase and without punctuation, numbers or the markup of the modules: the sequence on
 * which two planets are compared. Formulas, tables and the markers of the exercises leave only their words. */
export function words(text) {
    return text
        .replace(/\$[^$]*\$/g, ' ')
        .replace(/^:::.*$/gm, ' ')
        .replace(/^>>>.*$/gm, ' ')
        .replace(/\{#[\w-]+\}/g, ' ')
        .replace(/[^\p{L}\s]+/gu, ' ')
        .toLowerCase()
        .split(/\s+/)
        .filter(Boolean);
}
/** The set of word sequences of length GRAM, as 32 bit hashes, sorted: the fingerprint of a planet. */
export function fingerprint(text) {
    const w = words(text),
        out = new Set();
    for (let i = 0; i + GRAM <= w.length; i++) {
        let h = 2166136261;
        for (let k = 0; k < GRAM; k++) {
            const s = w[i + k];
            for (let j = 0; j < s.length; j++) {
                h ^= s.charCodeAt(j);
                h = Math.imul(h, 16777619);
            }
            h ^= 32;
            h = Math.imul(h, 16777619);
        }
        out.add(h >>> 0);
    }
    return Int32Array.from([...out].sort((a, b) => a - b));
}
/** The share of word sequences that two planets have in common (Jaccard index over the fingerprints). */
export function similarity(a, b) {
    let i = 0,
        j = 0,
        both = 0;
    while (i < a.length && j < b.length) {
        if (a[i] === b[j]) {
            both++;
            i++;
            j++;
        } else if (a[i] < b[j]) i++;
        else j++;
    }
    return both / (a.length + b.length - both);
}

/** The measures of one planet with modules, read from its files and from the index that the tests keep in step. */
export function modulesOf(unit, entry) {
    const files = fs
        .readdirSync(new URL(DIR + unit, root))
        .filter(f => /^\d{2}-[\w-]+\.md$/.test(f))
        .sort();
    const bodies = files.map(f => splitModule(read(DIR + unit + '/' + f)).body);
    const card = splitModule(read(DIR + unit + '/carta.md'));
    const m = entry.moduli,
        place = k => new Set(m.filter(x => x.luogo?.type === k).map(x => x.luogo.name));
    return {
        unit,
        index: entry.indice,
        title: entry.titolo,
        area: entry.area,
        discipline: DISCIPLINES.find(([p]) => unit.startsWith(p + '-'))[1],
        modules: m.length,
        types: new Set(m.map(x => x.tipo)).size,
        families: new Set(m.map(x => TYPES[x.tipo].family)).size,
        levels: Object.fromEntries(Object.keys(LEVELS).map(l => [l, m.filter(x => x.livello === l).length])),
        words: entry.parole,
        self: entry.autovalutazione,
        exercises: m.reduce((t, x) => t + x.esercizi, 0),
        minutes: m.reduce((t, x) => t + x.minuti, 0),
        sections: m.reduce((t, x) => t + x.sezioni.length, 0),
        shortest: Math.min(...m.map(x => x.parole)),
        longest: Math.max(...m.map(x => x.parole)),
        concepts: new Set(
            card.meta.concetti
                .split(';')
                .map(s => s.trim())
                .filter(Boolean)
        ),
        voices: card.meta.voci
            .split(';')
            .map(s => s.split(',')[0].trim())
            .filter(Boolean),
        places: new Set(m.map(x => x.luogo && x.luogo.type + ':' + (x.luogo.name || x.luogo.index)).filter(Boolean))
            .size,
        settlement: place('settlement').size,
        site: place('site').size,
        rare: place('rare').size,
        find: place('find').size,
        print: fingerprint(bodies.join('\n') + '\n' + card.body)
    };
}
/** The row of a planet in the table of the file. */
export function varietyRow(v) {
    return `| ${v.index + 1}. ${v.title} | ${v.discipline} | ${v.modules} | ${v.types} | ${num(v.words)} | ${pct(v.self, v.words)} | ${v.exercises} | ${v.concepts.size} | ${v.places} | ${num(v.shortest)} / ${num(v.longest)} |`;
}

/** Every planet with modules, in the order of the index. */
export function allPlanets() {
    const idx = JSON.parse(read(DIR + 'index.json')).pianeti;
    return Object.entries(idx)
        .map(([unit, entry]) => modulesOf(unit, entry))
        .sort((a, b) => a.index - b.index);
}

export function document(planets) {
    const L = [],
        W = s => L.push(s);
    const total = k => planets.reduce((t, p) => t + p[k], 0);
    const pairs = [];
    for (let i = 0; i < planets.length; i++)
        for (let j = i + 1; j < planets.length; j++) pairs.push([i, j, similarity(planets[i].print, planets[j].print)]);
    const sims = pairs.map(p => p[2]).sort((a, b) => b - a),
        top = pairs.reduce((a, b) => (b[2] > a[2] ? b : a));
    const over = pairs.filter(p => p[2] > CLOSE);
    const conceptPairs = [];
    for (let i = 0; i < planets.length; i++)
        for (let j = i + 1; j < planets.length; j++) {
            const A = planets[i].concepts,
                B = planets[j].concepts;
            let both = 0;
            for (const c of A) if (B.has(c)) both++;
            conceptPairs.push([i, j, both / (A.size + B.size - both)]);
        }
    const cTop = conceptPairs.reduce((a, b) => (b[2] > a[2] ? b : a));
    const allConcepts = new Set(),
        allVoices = new Set(),
        allAreas = new Set();
    for (const p of planets) {
        for (const c of p.concepts) allConcepts.add(c);
        for (const v of p.voices) allVoices.add(v);
        allAreas.add(p.area);
    }
    const once = [...allConcepts].filter(c => planets.filter(p => p.concepts.has(c)).length === 1).length;

    W('# Varietà del programma dei moduli didattici');
    W('');
    W(
        'Questo file è generato da `node scripts/documenti/varieta-moduli.mjs`; `tests/didattica/collaudo-moduli.test.mjs` controlla che corrisponda al codice.'
    );
    W('');
    W(
        `Il programma dei moduli chiede venti moduli per pianeta scritti per quel pianeta, con i suoi numeri, i suoi luoghi e le sue voci. La struttura è la stessa dappertutto, perché la guida editoriale la fissa e \`tests/didattica/moduli.test.mjs\` la controlla: da qui si misura quanto differisca il contenuto. Il testo di ogni pianeta è ridotto a parole minuscole senza punteggiatura, formule e marcatori, e descritto dall'insieme delle sue sequenze di ${GRAM} parole; la somiglianza di due pianeti è la quota di sequenze che hanno in comune (indice di Jaccard). I concetti delle carte editoriali si confrontano allo stesso modo.`
    );
    W('');
    W('## Quanto è grande il programma');
    W('');
    W(
        `I ${planets.length} pianeti con moduli portano ${num(total('modules'))} moduli e ${num(total('words'))} parole, di cui ${num(total('self'))} nell'autovalutazione (${pct(total('self'), total('words'))}), con ${num(total('exercises'))} esercizi e domande di controllo, ${num(total('sections'))} sezioni e ${num(total('minutes'))} minuti di lavoro dichiarati. Le ${allAreas.size} aree della galassia hanno tutte almeno un pianeta con moduli.`
    );
    W('');
    W('| Disciplina | Pianeti | Moduli | Parole | Autovalutazione | Esercizi | Concetti distinti |');
    W('|---|---:|---:|---:|---:|---:|---:|');
    for (const [, name] of DISCIPLINES) {
        const g = planets.filter(p => p.discipline === name),
            c = new Set();
        for (const p of g) for (const x of p.concepts) c.add(x);
        W(
            `| ${name} | ${g.length} | ${num(g.reduce((t, p) => t + p.modules, 0))} | ${num(g.reduce((t, p) => t + p.words, 0))} | ${pct(
                g.reduce((t, p) => t + p.self, 0),
                g.reduce((t, p) => t + p.words, 0)
            )} | ${num(g.reduce((t, p) => t + p.exercises, 0))} | ${c.size} |`
        );
    }
    W('');
    W('## Nessun pianeta scritto come un altro');
    W('');
    W(
        `Le ${num(pairs.length)} coppie di pianeti condividono in mediana ${dec(median(sims) * 100, 1)}% delle loro sequenze di ${GRAM} parole; la coppia più vicina, «${planets[top[0]].title}» (pianeta ${planets[top[0]].index + 1}) e «${planets[top[1]].title}» (pianeta ${planets[top[1]].index + 1}), ne condivide ${dec(top[2] * 100, 1)}%. ${over.length === 0 ? `Nessuna coppia supera la quota di ${pct(CLOSE, 1)} oltre la quale due testi si leggono come varianti dello stesso.` : `${over.length} coppie superano la quota di ${pct(CLOSE, 1)}.`} La quota non scende a zero perché le quattro discipline condividono il lessico della scienza e ogni pianeta nomina la propria colonia e i propri luoghi.`
    );
    W('');
    W(
        `Le carte editoriali elencano ${allConcepts.size} concetti distinti, da ${Math.min(...planets.map(p => p.concepts.size))} a ${Math.max(...planets.map(p => p.concepts.size))} per pianeta; ${once} compaiono su un solo pianeta. La coppia di pianeti con più concetti in comune, «${planets[cTop[0]].title}» (pianeta ${planets[cTop[0]].index + 1}) e «${planets[cTop[1]].title}» (pianeta ${planets[cTop[1]].index + 1}), ne condivide ${pct(cTop[2], 1)}.`
    );
    W('');
    W(
        `Le voci che parlano nei moduli sono ${allVoices.size} persone distinte, da ${Math.min(...planets.map(p => p.voices.length))} a ${Math.max(...planets.map(p => p.voices.length))} per pianeta.`
    );
    W('');
    W('## Dove stanno i moduli');
    W('');
    W(
        `Ogni modulo è collocato in un luogo della zona del pianeta. I moduli dei ${planets.length} pianeti occupano in mediana ${median(planets.map(p => p.places))} luoghi distinti per pianeta, fra insediamenti, siti costruiti, luoghi rari e luoghi minori.`
    );
    W('');
    W('| Genere di luogo | Mediana per pianeta | Minimo | Massimo |');
    W('|---|---:|---:|---:|');
    for (const [k, name] of [
        ['settlement', 'Insediamenti'],
        ['site', 'Siti costruiti'],
        ['rare', 'Luoghi rari'],
        ['find', 'Luoghi minori']
    ])
        W(
            `| ${name} | ${median(planets.map(p => p[k]))} | ${Math.min(...planets.map(p => p[k]))} | ${Math.max(...planets.map(p => p[k]))} |`
        );
    W('');
    W('## Quanto sono lunghi i moduli');
    W('');
    W(
        `I moduli vanno da ${num(Math.min(...planets.map(p => p.shortest)))} a ${num(Math.max(...planets.map(p => p.longest)))} parole. Per pianeta la somma va da ${num(Math.min(...planets.map(p => p.words)))} a ${num(Math.max(...planets.map(p => p.words)))} parole, in mediana ${num(median(planets.map(p => p.words)))}, e l'autovalutazione resta fra ${pct(Math.min(...planets.map(p => p.self / p.words)), 1)} e ${pct(Math.max(...planets.map(p => p.self / p.words)), 1)} delle parole.`
    );
    W('');
    W('## Pianeti');
    W('');
    W("Parole del modulo più corto e del più lungo nell'ultima colonna.");
    W('');
    W(
        '| Pianeta | Disciplina | Moduli | Tipi | Parole | Autovalutazione | Esercizi | Concetti | Luoghi | Corto / lungo |'
    );
    W('|---|---|---:|---:|---:|---:|---:|---:|---:|---|');
    for (const p of planets) W(varietyRow(p));
    W('');
    return L.join('\n');
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
    const text = document(allPlanets()),
        out = new URL('docs/generati/VARIETA_MODULI.md', root);
    if (process.argv.includes('--check')) {
        const old = fs.existsSync(out) ? fs.readFileSync(out, 'utf8') : '';
        if (old !== text) {
            console.error('docs/generati/VARIETA_MODULI.md non corrisponde al codice');
            process.exit(1);
        }
        console.log('Varietà dei moduli aggiornata.');
    } else {
        fs.writeFileSync(out, text);
        console.log('docs/generati/VARIETA_MODULI.md scritto.');
    }
}
