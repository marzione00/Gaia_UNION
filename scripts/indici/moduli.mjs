/** Builds the index of the teaching modules of the planets (1.82.0), content/moduli/index.json, the subtitles for
 * the search of the library of the modules (1.91.0), content/moduli/ricerca.json, and the list
 * docs/generati/MODULI.md from the files of content/moduli/<unit>/: the editorial card of each planet (carta.md) and its
 * modules. Every module is read with the numbers of its planet, its sections are counted as the reader shows
 * them and its place in the zone is chosen by anchorModules (src/moduli/moduli.js). Usage:
 *   node scripts/indici/moduli.mjs        writes the three files
 *   node scripts/indici/moduli.mjs --check   exits with an error if they differ from the files on disk
 * tests/didattica/moduli.test.mjs checks the modules and that both files match the code. */
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import {
    readModule,
    moduleChapter,
    planetVars,
    anchorModules,
    splitModule,
    calculate,
    fill,
    TYPES,
    FAMILIES,
    LEVELS
} from '../../src/moduli/moduli.js';
import { parseChapter } from '../../src/book/markdown.js';
import { planetSurface } from '../../src/worlds/surface.js';
import { prepareZone } from '../../src/worlds/lander.js';

const root = new URL('../../', import.meta.url),
    read = p => fs.readFileSync(new URL(p, root), 'utf8');
const DIR = 'content/moduli/';
const catalogue = () => JSON.parse(read('content/catalogue.json')).modules;

/** The editorial card of a planet: its angle, its voices, its concepts and the paragraphs of its thread, with the
 * numbers and names of the planet filled in as in the modules. */
export function readCard(source, vars) {
    const { meta, calc, body: raw } = splitModule(source),
        values = calculate(calc, vars.num),
        body = fill(raw, values, vars.text);
    for (const k of ['angolo', 'voci', 'concetti']) if (!meta[k]) throw Error(`Carta senza «${k}»`);
    return {
        angolo: fill(meta.angolo, values, vars.text),
        voci: meta.voci
            .split(';')
            .map(s => s.trim())
            .filter(Boolean),
        concetti: meta.concetti
            .split(';')
            .map(s => s.trim())
            .filter(Boolean),
        filo: body
            .split(/\n\s*\n/)
            .map(p => p.replace(/\s+/g, ' ').trim())
            .filter(Boolean)
    };
}
/** All the planets with modules: unit, planet, names, card and modules read with their numbers and places. */
export function allModules() {
    const units = fs
            .readdirSync(new URL(DIR, root), { withFileTypes: true })
            .filter(d => d.isDirectory())
            .map(d => d.name)
            .sort(),
        cat = catalogue();
    return units.map(unit => {
        const entry = cat.find(m => m.id === unit);
        if (!entry) throw Error('Unità sconosciuta: ' + unit);
        const index = entry.planetIndex,
            s = prepareZone(planetSurface(index)),
            settlement = kind => (s.settlements || []).find(t => t.kind === kind)?.name || '';
        const names = { pianeta: entry.planetName, colonia: settlement('colonia'), villaggio: settlement('villaggio') },
            vars = planetVars(index, names);
        const files = fs
            .readdirSync(new URL(DIR + unit, root))
            .filter(f => /^\d{2}-[\w-]+\.md$/.test(f))
            .sort();
        const modules = files.map(f => {
            const source = read(DIR + unit + '/' + f),
                m = readModule(source, vars);
            if (f.slice(0, 2) !== m.id.slice(1))
                throw Error(`${unit}/${f}: l’identificativo ${m.id} non corrisponde al nome del file`);
            const ch = parseChapter(moduleChapter(source, vars));
            return {
                ...m,
                file: DIR + unit + '/' + f,
                sections: ch.toc.filter(t => t.level === 2).map(t => t.id),
                exercises: ch.exercises.length,
                figures: ch.figures.length,
                links: ch.links
            };
        });
        const ids = modules.map(m => m.id);
        if (new Set(ids).size !== ids.length) throw Error(unit + ': identificativi ripetuti');
        return {
            unit,
            index,
            title: entry.title,
            area: vars.text.area,
            names,
            card: readCard(read(DIR + unit + '/carta.md'), vars),
            modules,
            anchors: anchorModules(s, modules)
        };
    });
}
/** content/moduli/index.json: what the app needs to list the modules and open them. */
export function moduleIndex(planets = allModules()) {
    const pianeti = {};
    for (const P of planets)
        pianeti[P.unit] = {
            indice: P.index,
            titolo: P.title,
            area: P.area,
            pianeta: P.names.pianeta,
            colonia: P.names.colonia,
            villaggio: P.names.villaggio,
            carta: { angolo: P.card.angolo, filo: P.card.filo },
            parole: P.modules.reduce((a, m) => a + m.words, 0),
            autovalutazione: P.modules.reduce((a, m) => a + m.exercise, 0),
            moduli: P.modules.map(m => ({
                id: m.id,
                file: m.file,
                titolo: m.title,
                tipo: m.type,
                livello: m.level,
                minuti: m.minutes,
                parole: m.words,
                autovalutazione: m.exercise,
                esercizi: m.exercises,
                sezioni: m.sections,
                luogo: P.anchors[m.id],
                concetti: m.concepts
            }))
        };
    return (
        JSON.stringify(
            {
                schemaVersion: 1,
                nota: 'Generato da node scripts/indici/moduli.mjs a partire da content/moduli/: non modificare a mano.',
                pianeti
            },
            null,
            1
        ) + '\n'
    );
}
/** content/moduli/ricerca.json (1.91.0): the subtitle of every module, «unit/mNN», which the search of the library
 * reads together with the titles and concepts of the index; fetched only when the library is opened. */
export function moduleSearch(planets = allModules()) {
    const sottotitoli = {};
    for (const P of planets) for (const m of P.modules) sottotitoli[P.unit + '/' + m.id] = m.subtitle;
    return (
        JSON.stringify({
            schemaVersion: 1,
            nota: 'Generato da node scripts/indici/moduli.mjs: sottotitoli dei moduli per la ricerca della biblioteca.',
            sottotitoli
        }) + '\n'
    );
}
const pct = x => Math.round(x * 100) + '%',
    it = n => n.toLocaleString('it-IT');
/** docs/generati/MODULI.md: the modules of every planet, with kinds, levels, words and places. */
export function modulesDoc(planets = allModules()) {
    const all = planets.flatMap(P => P.modules),
        words = all.reduce((a, m) => a + m.words, 0),
        ex = all.reduce((a, m) => a + m.exercise, 0);
    const lines = [
        `# Moduli didattici dei pianeti`,
        '',
        'Questo file è generato da `node scripts/indici/moduli.mjs` a partire da `content/moduli/`; `tests/didattica/moduli.test.mjs` controlla che corrisponda ai file dei moduli. La guida editoriale è in `docs/didattica/GUIDA_MODULI.md`.',
        '',
        `Dalla versione 1.82.0 i pianeti ospitano moduli didattici di ${Object.keys(TYPES).length} tipi in ${Object.keys(FAMILIES).length} famiglie. Finora ${planets.length} pianeti hanno i loro moduli: ${all.length} moduli di ${new Set(all.map(m => m.type)).size} tipi, ${it(words)} parole, di cui ${it(ex)} negli esercizi e nelle domande di autovalutazione (${pct(ex / words)}).`,
        ''
    ];
    lines.push(
        '| Pianeta | Moduli | Tipi | Famiglie | Parole | Autovalutazione | Esercizi | Minuti |',
        '|---|---:|---:|---:|---:|---:|---:|---:|'
    );
    for (const P of planets) {
        const w = P.modules.reduce((a, m) => a + m.words, 0),
            e = P.modules.reduce((a, m) => a + m.exercise, 0);
        lines.push(
            `| ${P.index + 1}. ${P.title} | ${P.modules.length} | ${new Set(P.modules.map(m => m.type)).size} | ${new Set(P.modules.map(m => m.family)).size} | ${it(w)} | ${pct(e / w)} | ${P.modules.reduce((a, m) => a + m.exercises, 0)} | ${P.modules.reduce((a, m) => a + m.minutes, 0)} |`
        );
    }
    for (const P of planets) {
        lines.push(
            '',
            `## ${P.index + 1}. ${P.title}`,
            '',
            `*${P.card.angolo}* Pianeta ${P.names.pianeta}, area «${P.area}». Voci: ${P.card.voci.join('; ')}.`,
            '',
            `Concetti: ${P.card.concetti.join('; ')}.`,
            '',
            '| N. | Titolo | Tipo | Livello | Minuti | Parole | Autovalutazione | Luogo |',
            '|---:|---|---|---|---:|---:|---:|---|'
        );
        for (const m of P.modules) {
            const a = P.anchors[m.id];
            lines.push(
                `| ${m.id.slice(1)} | ${m.title} | ${TYPES[m.type].name} | ${LEVELS[m.level]} | ${m.minutes} | ${it(m.words)} | ${it(m.exercise)} | ${a.type === 'base' ? 'base delle stazioni' : a.name} |`
            );
        }
    }
    return lines.join('\n') + '\n';
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
    const planets = allModules(),
        files = [
            ['content/moduli/index.json', moduleIndex(planets)],
            ['content/moduli/ricerca.json', moduleSearch(planets)],
            ['docs/generati/MODULI.md', modulesDoc(planets)]
        ];
    if (process.argv.includes('--check')) {
        const bad = files.filter(([p, s]) => !fs.existsSync(new URL(p, root)) || read(p) !== s).map(([p]) => p);
        if (bad.length) {
            console.error('Da rigenerare: ' + bad.join(', '));
            process.exit(1);
        }
        console.log('Moduli aggiornati.');
    } else {
        for (const [p, s] of files) fs.writeFileSync(new URL(p, root), s);
        console.log(`${planets.length} pianeti, ${planets.reduce((a, P) => a + P.modules.length, 0)} moduli`);
    }
}
