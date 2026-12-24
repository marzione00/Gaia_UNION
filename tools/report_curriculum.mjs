import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { descriptor } from '../src/models/curriculum.js';
import { SCHEMATIC_KINDS } from '../src/education/course-scene.js';
const root = fileURLToPath(new URL('../', import.meta.url)),
    load = p => JSON.parse(fs.readFileSync(root + p, 'utf8'));
const b = load('content/curriculum/bundle.json'),
    a = load('content/curriculum/authored.json');
const csv = s => '"' + String(s).replaceAll('"', '""') + '"';
const fields = [
    'id',
    'disciplina',
    'titolo',
    'copertura',
    'formula',
    'dominio',
    'parametri',
    'visualizzazione',
    'quesiti',
    'revisione'
];
const rows = b.courses.map(d => {
    const m = descriptor(d.id);
    return [
        d.id,
        ['Matematica', 'Fisica', 'Chimica', 'Biologia'][d.sector],
        d.title,
        d.scope,
        m.formula,
        m.domain.join(' .. '),
        m.controls.map(c => `${c.key}: ${c.label} [${c.unit}] ${c.min}..${c.max}`).join('; '),
        SCHEMATIC_KINDS.has(m.kind) ? 'Grafico 3D + schema illustrativo 3D' : 'Grafico quantitativo 3D',
        d.questions.length,
        'Bozza originale; revisione umana da completare'
    ];
});
fs.writeFileSync(
    root + 'docs/CURRICULUM_COVERAGE.csv',
    [fields, ...rows].map(r => r.map(csv).join(',')).join('\n') + '\n'
);
fs.writeFileSync(
    root + 'docs/CURRICULUM_COVERAGE.md',
    '# Copertura dei 100 nuclei guidati\n\nOgni riga è un percorso funzionante, non un manuale integrale o una certificazione scientifica. Gli schemi 3D, quando presenti, sono dichiarati illustrativi. I risultati dei grafici derivano dal modello indicato.\n\n| Unità | Disciplina | Titolo | Modello e copertura | Quesiti |\n|---|---|---|---|---|\n' +
        rows
            .map(
                r =>
                    `| ${r[0]} | ${r[1]} | ${r[2]} | ${r[3].replaceAll('|', '/')} · ${r[4].replaceAll('|', '/')} | ${r[8]} |`
            )
            .join('\n') +
        '\n'
);
const words = s => (s.match(/\S+/g) || []).length,
    seven = ['story', 'concept', 'derivation', 'example', 'misconception', 'limit', 'extension'];
const stats = {
    units: b.courses.length,
    unitsByDiscipline: [0, 1, 2, 3].map(s => b.courses.filter(d => d.sector === s).length),
    questions: b.courses.reduce((n, d) => n + d.questions.length, 0),
    models: b.courses.length,
    levels: 3,
    stagesPerUnit: 6,
    studyPaths: b.paths.length,
    sourceReferences: b.sources.length,
    uniqueNarrativeFields: 700,
    wordsInSevenAuthoredFields: a.courses.reduce((n, d) => n + seven.reduce((m, k) => m + words(d[k]), 0), 0),
    authoredRecordWords: a.courses.reduce(
        (n, d) =>
            n +
            Object.values(d)
                .filter(v => typeof v === 'string')
                .reduce((m, t) => m + words(t), 0),
        0
    ),
    schematicModules: b.courses.filter(d => SCHEMATIC_KINDS.has(descriptor(d.id).kind)).length,
    bundleBytes: fs.statSync(root + 'content/curriculum/bundle.json').size,
    graphicAssetsAdded: 0,
    editorialStatus: 'original draft; human scientific review not certified'
};
fs.writeFileSync(root + 'docs/CURRICULUM_STATS.json', JSON.stringify(stats, null, 2) + '\n');
console.log(stats);
